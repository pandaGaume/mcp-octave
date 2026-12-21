import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { cases as scalars } from "./scalars.cases.mjs";
import { cases as matrices } from "./matrices.cases.mjs";
import { cases as statistics } from "./statistics.cases.mjs";
import { cases as numerics } from "./numerics.cases.mjs";

const endpoint = process.env.MCP_OCTAVE_URL ?? "http://127.0.0.1:3000/mcp-octave/mcp";
const protocolVersion = "2025-06-18";
const read = (file) => readFileSync(new URL("../../" + file, import.meta.url), "utf8");

function checkGrammar(tools) {
    const catalog = Object.fromEntries(tools.map((tool) => [tool.name, tool]));
    const grammars = ["en", "fr"].map((locale) => JSON.parse(read("grammars/default/" + locale + ".json")));
    const linear = catalog["octave.solve_linear"];
    const grammar = grammars.find(({ tools }) => tools["octave.solve_linear"].description === linear?.description);
    assert.ok(grammar, "No matching grammar for octave.solve_linear");
    assert.deepEqual(tools.map(({ name }) => name).sort(), Object.keys(grammar.tools).sort());
    for (const [name, expected] of Object.entries(grammar.tools)) {
        const { title, description, inputSchema: schema, outputSchema, annotations, _meta } = catalog[name];
        assert.equal(title, expected.title, name);
        assert.equal(annotations.readOnlyHint, true, name);
        assert.deepEqual(_meta["io.cyanmycelium/execution"], { stateless: true, deterministic: name !== "octave.info" }, name);
        assert.equal(outputSchema.type, "object", name);
        assert.equal(outputSchema.additionalProperties, false, name);
        assert.equal(description, expected.description, name);
        assert.equal(schema.type, "object", name);
        assert.equal(schema.additionalProperties, false, name);
        const properties = expected.properties ?? {};
        assert.deepEqual(Object.keys(schema.properties).sort(), Object.keys(properties).sort(), name);
        for (const [key, text] of Object.entries(properties)) {
            const field = schema.properties[key];
            assert.equal(field.description, text, name + "." + key);
            assert.ok(["string", "number", "integer", "boolean", "array"].includes(field.type), name + "." + key);
            if (field.type === "array") assert.ok(field.items.type, name + "." + key);
        }
    }
    const { A, b } = linear.inputSchema.properties;
    assert.deepEqual(linear.inputSchema.required, ["A", "b"]);
    assert.equal(A.items.items.type, "number");
    assert.equal(b.items.type, "number");
    assert.deepEqual(catalog["octave.solve_ode"].inputSchema.properties.method.enum.toSorted(), ["ode15s", "ode45"]);
    return grammar === grammars[1] ? "skills/fr/mcp-octave/SKILL.md" : "skills/mcp-octave/SKILL.md";
}

test("MCP 2025-06-18 exposes the grammar, calculations and Markdown without Skills", async () => {
    const headers = { "Content-Type": "application/json", Accept: "application/json, text/event-stream" };
    let nextId = 1;

    async function post(method, params = {}) {
        const id = method === "notifications/initialized" ? undefined : nextId++;
        const response = await fetch(endpoint, {
            method: "POST", headers, signal: AbortSignal.timeout(15000),
            body: JSON.stringify({ jsonrpc: "2.0", id, method, params }),
        });
        if (method === "initialize") {
            const session = response.headers.get("Mcp-Session-Id");
            assert.ok(session, "Missing Mcp-Session-Id");
            headers["Mcp-Session-Id"] = session;
            headers["MCP-Protocol-Version"] = protocolVersion;
        }
        const body = await response.text();
        if (id === undefined) return assert.equal(response.status, 202, body);
        assert.ok(response.ok, method + " HTTP " + response.status + " " + body);
        const frame = response.headers.get("content-type")?.includes("text/event-stream")
            ? body.split(/\r?\n/).filter((line) => line.startsWith("data:"))
                .map((line) => JSON.parse(line.slice(5))).find((entry) => entry.id === id)
            : JSON.parse(body);
        assert.equal(frame?.id, id, method);
        assert.equal(frame.error, undefined, method + " " + JSON.stringify(frame.error));
        return frame.result;
    }

    async function calculate({ name, inputSchema, outputSchema }, args) {
        // Each example supplies just the required fields, plus the scalar branch of minimize.
        const required = name === "octave.minimize" ? ["expression"] : Object.keys(args);
        assert.deepEqual((inputSchema.required ?? []).toSorted(), required.sort(), name);
        const result = await post("tools/call", { name, arguments: args });
        assert.ok(!result.isError, name + " " + JSON.stringify(result.content));
        assert.equal(result.content[0].type, "text");
        const text = JSON.parse(result.content[0].text);
        const output = result.structuredContent;
        assert.deepEqual(output, name === "octave.solve_linear" ? { x: text } : text, name);
        const keys = Object.keys(output).sort();
        const fields = name === "octave.matrix_decompose" ? ["Q", "R"] : outputSchema.required;
        assert.deepEqual(keys, fields.toSorted(), name);
        for (const key of keys) assert.ok(Object.hasOwn(outputSchema.properties, key), name + "." + key);
        return text;
    }

    try {
        const init = await post("initialize", {
            protocolVersion, capabilities: {}, clientInfo: { name: "mcp-octave-legacy-test", version: "0.1.0" },
        });
        assert.equal(init.protocolVersion, protocolVersion);
        assert.ok(init.capabilities.tools && init.capabilities.resources);
        await post("notifications/initialized");
        const { tools } = await post("tools/list");
        const skillFile = checkGrammar(tools);
        const A = [[3, 1], [2, 4]];
        const cases = {
            "octave.solve_linear": { A, b: [9, 16] },
            "octave.det": { A },
            "octave.solve_nonlinear": { equations: ["x1-1"], x0: [0] },
            "octave.find_root": { expression: "x^2-2", bracket: [0, 2] },
            "octave.polynomial_roots": { coefficients: [1, 0, 1] },
            "octave.eigenvalues": { A },
            "octave.matrix_decompose": { A, method: "qr" },
            "octave.minimize": { expression: "(x-2)^2", bounds: [-3, 4] },
            "octave.integrate": { expression: "sin(x)", a: 0, b: Math.PI },
            "octave.solve_ode": { derivatives: ["-y1"], times: [0, 0.5, 1], y0: [1] },
            "octave.fft": { real: [1, 2] },
            "octave.interpolate": { x: [0, 1], y: [0, 2], xq: [0.5] },
            "octave.info": {},
        };
        for (const family of [scalars, matrices, statistics, numerics]) {
            for (const [id, [args]] of Object.entries(family)) cases["octave." + id] = args;
        }
        assert.deepEqual(tools.map(({ name }) => name).sort(), Object.keys(cases).sort());
        const results = {};
        for (const tool of tools) results[tool.name] = await calculate(tool, cases[tool.name]);
        const x = results["octave.solve_linear"];
        assert.ok(Array.isArray(x) && x.length === 2);
        assert.ok(Math.hypot(x[0] - 2, x[1] - 3) < 1e-12);
        assert.ok(Math.abs(results["octave.integrate"].value - 2) < 1e-8);
        assert.ok(Math.abs(results["octave.det"].value - 10) < 1e-12);
        const det = tools.find(({ name }) => name === "octave.det");
        const singular = await calculate(det, { A: [[1, 2], [2, 4]] });
        assert.ok(Math.abs(singular.value) < 1e-12);
        for (const A of [[[1, 2]], [], [[]]]) {
            const invalid = await post("tools/call", { name: det.name, arguments: { A } });
            assert.equal(invalid.isError, true);
            assert.ok(invalid.content.some(({ type, text }) => type === "text" && text.trim()));
            assert.equal(invalid.structuredContent, undefined);
        }

        const uri = "skill://mcp-octave/SKILL.md";
        const { contents } = await post("resources/read", { uri });
        assert.equal(contents[0].uri, uri);
        assert.equal(contents[0].mimeType, "text/markdown");
        assert.equal(contents[0].text, read(skillFile));
    } finally {
        if (headers["Mcp-Session-Id"]) {
            const response = await fetch(endpoint, { method: "DELETE", headers, signal: AbortSignal.timeout(5000) });
            assert.ok(response.ok, "Session cleanup failed with HTTP " + response.status);
        }
    }
});
