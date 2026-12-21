import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { before, test } from "node:test";
import { callTool, request } from "./mcp-july.mjs";
import { cases as scalars } from "./scalars.cases.mjs";
import { cases as statistics } from "./statistics.cases.mjs";
import { cases as matrices } from "./matrices.cases.mjs";
import { cases as numerics } from "./numerics.cases.mjs";

const families = { scalars, statistics, matrices, numerics };
const original = [
    "solve_linear", "det", "solve_nonlinear", "find_root", "polynomial_roots", "eigenvalues",
    "matrix_decompose", "minimize", "integrate", "solve_ode", "fft", "interpolate", "info",
];
const ids = [...original, ...Object.values(families).flatMap(Object.keys)];
const names = ids.map((id) => "octave." + id).sort();
let tools, catalog;

before(async () => {
    ({ tools } = await request("tools/list"));
    catalog = new Map(tools.map((tool) => [tool.name, tool]));
});

test("each Octave binding is listed once with both translations and typed schemas", () => {
    assert.equal(new Set(names).size, names.length, "Duplicate tool in the test families");
    assert.equal(catalog.size, tools.length, "Duplicate name in tools/list");
    assert.deepEqual([...catalog.keys()].sort(), names);
    const grammars = ["en", "fr"].map((locale) => {
        const path = new URL("../../grammars/default/" + locale + ".json", import.meta.url);
        const words = JSON.parse(readFileSync(path, "utf8")).tools;
        assert.deepEqual(Object.keys(words).sort(), names, locale + " grammar");
        return words;
    });
    const active = grammars.find((words) => words["octave.det"].title === catalog.get("octave.det").title);
    assert.ok(active, "Unrecognized catalog locale");
    for (const { name, title, description, inputSchema, outputSchema, annotations, _meta } of tools) {
        for (const schema of [inputSchema, outputSchema]) {
            assert.equal(schema.$schema, "https://json-schema.org/draft/2020-12/schema", name);
            assert.equal(schema.type, "object", name);
            assert.equal(schema.additionalProperties, false, name);
            assert.ok(Array.isArray(schema.required) && schema.properties, name);
            for (const key of schema.required) assert.ok(Object.hasOwn(schema.properties, key), name + "." + key);
        }
        for (const words of grammars) {
            const { title, description, properties = {} } = words[name];
            assert.deepEqual(Object.keys(properties).sort(), Object.keys(inputSchema.properties).sort(), name);
            for (const text of [title, description, ...Object.values(properties)]) assert.match(text, /\S/, name);
        }
        assert.equal(title, active[name].title, name);
        assert.equal(description, active[name].description, name);
        for (const [key, schema] of Object.entries(inputSchema.properties)) {
            assert.equal(schema.description, active[name].properties[key], name + "." + key);
        }
        assert.equal(annotations.readOnlyHint, true, name);
        assert.deepEqual(_meta["io.cyanmycelium/execution"], { stateless: true, deterministic: name !== "octave.info" }, name);
    }
});

// Validate the subset emitted by the typed bindings, including nested array dimensions.
function matches(value, schema) {
    if (schema.enum && !schema.enum.includes(value)) return false;
    if (schema.oneOf && schema.oneOf.filter((s) => matches(value, s)).length !== 1) return false;
    switch (schema.type) {
        case "number":
        case "integer":
            return Number.isFinite(value) && (schema.type === "number" || Number.isInteger(value)) &&
                value >= (schema.minimum ?? -Infinity) && value <= (schema.maximum ?? Infinity);
        case "boolean": return typeof value === "boolean";
        case "string":
            return typeof value === "string" && value.length >= (schema.minLength ?? 0) && value.length <= (schema.maxLength ?? Infinity);
        case "array":
            return Array.isArray(value) && value.length >= (schema.minItems ?? 0) &&
                value.length <= (schema.maxItems ?? Infinity) && value.every((item) => matches(item, schema.items));
        case "object":
            if (!value || typeof value !== "object" || Array.isArray(value)) return false;
            for (const [key, item] of Object.entries(value)) {
                if (!Object.hasOwn(schema.properties, key) || !matches(item, schema.properties[key])) return false;
                if (schema.dependentRequired?.[key]?.some((k) => !Object.hasOwn(value, k))) return false;
            }
            return schema.required.every((k) => Object.hasOwn(value, k));
        case undefined:
            // A scalar/vector union or an object branch selected by its required keys.
            return schema.oneOf !== undefined || (schema.required?.every((k) => Object.hasOwn(value, k)) &&
                Object.keys(value).length <= (schema.maxProperties ?? Infinity));
        default: return false;
    }
}

function compare(actual, expected, path) {
    if (typeof expected === "number") {
        const tolerance = Math.max(1e-12, Math.abs(expected) * 1e-7);
        assert.ok(Number.isFinite(actual) && Math.abs(actual - expected) <= tolerance,
            path + " expected " + expected + ", got " + actual);
    } else if (expected && typeof expected === "object") {
        assert.equal(Array.isArray(actual), Array.isArray(expected), path);
        assert.deepEqual(Object.keys(actual).sort(), Object.keys(expected).sort(), path);
        for (const [key, value] of Object.entries(expected)) compare(actual[key], value, path + "." + key);
    } else {
        assert.equal(actual, expected, path);
    }
}

for (const [family, cases] of Object.entries(families)) {
    test(family + " through the broker (" + Object.keys(cases).length + " tools)", async () => {
        const failures = [];
        for (const [id, [args, expected]] of Object.entries(cases)) {
            const name = "octave." + id;
            try {
                const { inputSchema, outputSchema } = catalog.get(name);
                assert.ok(matches(args, inputSchema), "Invalid arguments " + JSON.stringify(args));
                const { content, structuredContent } = await callTool(name, args);
                assert.equal(content[0].type, "text");
                assert.deepEqual(JSON.parse(content[0].text), structuredContent);
                assert.ok(matches(structuredContent, outputSchema), "Invalid output " + JSON.stringify(structuredContent));
                // The absolute tolerance would hide underflow of small machine constants.
                if (["eps", "realmin", "realmax"].includes(id)) assert.deepEqual(structuredContent, expected);
                else compare(structuredContent, expected, "result");
            } catch (error) {
                failures.push(name + " " + error.message);
            }
        }
        if (failures.length) assert.fail(failures.join("\n"));
    });
}

test("seeded calls are isolated and ARCH respects the requested length and lag order", async () => {
    const sample = async (id, args) => (await callTool("octave." + id, args)).structuredContent.value;
    const args = { seed: 42, n: 8 };
    const gaussian = await sample("randn", args);
    assert.notDeepEqual(await sample("randn", { ...args, seed: 43 }), gaussian);
    await callTool("octave.randg", { ...args, shape: -1 }, { expectError: true });
    assert.deepEqual(await sample("randn", args), gaussian);
    const a = [1, 0.2, 0.15], b = [0.5, 0.25, -0.1];
    const y = [], e = [];
    for (const [t, z] of gaussian.entries()) {
        const h = a[0] + a[1] * (e[t - 1] ?? 0) ** 2 + a[2] * (e[t - 2] ?? 0) ** 2;
        e.push(Math.sqrt(h) * z);
        y.push(b[0] + b[1] * (y[t - 1] ?? 0) + b[2] * (y[t - 2] ?? 0) + e[t]);
    }
    for (const n of [1, 4, 8]) {
        compare(await sample("arch_rnd", { ...args, a, b, n }), y.slice(0, n), "arch_rnd");
    }
});

// Reference values from GNU Octave 11.3.0 arch_test with statistics 1.8.3
// loaded in an independent CLI process. The provider uses core Octave only.
test("ARCH test matches the reference for six lag combinations and rejects degenerate series", async () => {
    const { y } = numerics.arch_test[0];
    const references = [
        [1, 1, 0.3496161632133623, 0.8748498197482347],
        [1, 2, 0.6404120422072881, 0.8912869876802182],
        [1, 3, 0.8185156448272877, 0.9286223936824164],
        [2, 1, 0.3803821694106708, 0.7694664225168617],
        [2, 2, 0.6727802982411875, 0.7926729079692818],
        [2, 3, 0.8430160979452329, 0.8269274160928454],
    ];
    for (const [order, lags, pval, lm] of references) {
        const { structuredContent: result } = await callTool("octave.arch_test", { y, order, lags });
        assert.ok(Math.abs(result.pval - pval) < 1e-12 && Math.abs(result.lm - lm) < 1e-12);
    }
    for (const series of [[1, 2, 3], [2, 2, 2, 2, 2]]) {
        await callTool("octave.arch_test", { y: series, order: 2, lags: 1 }, { expectError: true });
    }
});
