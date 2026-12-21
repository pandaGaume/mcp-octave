import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { before, test } from "node:test";
import { callTool, discoverTools, request } from "./mcp-july.mjs";

let capabilities;
let tools;

before(async () => {
    ({ capabilities, tools } = await discoverTools());
});

const vector = ["number"];
const matrix = [vector];
const complex = { real: vector, imag: vector };
const factors = { svd: ["U", "S", "V"], qr: ["Q", "R"], lu: ["L", "U", "P"] };

// Each tuple gives the input fields, output fields and, when some arguments
// are optional, the required input names. Arrays preserve the data dimensions.
const contracts = {
    solve_linear: [{ A: matrix, b: vector }, { x: vector }],
    det: [{ A: matrix }, { value: "number" }],
    solve_nonlinear: [{ equations: ["string"], x0: vector }, { x: vector, residual: "number", info: "integer" }],
    find_root: [{ expression: "string", bracket: vector }, { x: "number", fx: "number", info: "integer" }],
    polynomial_roots: [{ coefficients: vector }, { roots: complex }],
    eigenvalues: [{ A: matrix }, { values: complex, vectors: { real: matrix, imag: matrix } }],
    matrix_decompose: [
        { A: matrix, method: "string" },
        { U: matrix, S: matrix, V: matrix, Q: matrix, R: matrix, L: matrix, P: matrix },
    ],
    minimize: [
        { expression: "string", bounds: vector, x0: vector },
        { x: { oneOf: ["number", vector] }, value: "number", info: "integer" },
        ["expression"],
    ],
    integrate: [{ expression: "string", a: "number", b: "number" }, { value: "number", error_estimate: "number" }],
    solve_ode: [
        { derivatives: ["string"], times: vector, y0: vector, method: "string" },
        { t: vector, y: matrix },
        ["derivatives", "times", "y0"],
    ],
    fft: [{ real: vector, imag: vector, inverse: "boolean" }, complex, ["real"]],
    interpolate: [
        { x: vector, y: vector, z: matrix, xq: vector, yq: vector, method: "string" },
        { values: vector },
        ["x", "y", "xq"],
    ],
    info: [{}, { version: "string", packages: [{ name: "string", version: "string" }] }],
};

function fieldTypes(schema, label, required = Object.keys(schema.properties)) {
    assert.equal(schema.type, "object", label);
    assert.equal(schema.additionalProperties, false, label);
    assert.deepEqual((schema.required ?? []).toSorted(), required.toSorted(), label + ".required");
    return Object.fromEntries(Object.entries(schema.properties).map(([key, field]) => [key, fieldType(field, label + "." + key)]));
}

function fieldType(field, label) {
    if (field.type === "object") return fieldTypes(field, label);
    if (field.type === "array") return [fieldType(field.items, label + "[]")];
    if (field.oneOf) return { oneOf: field.oneOf.map((type) => fieldType(type, label)) };
    return field.type;
}

test("MCP 2026-07-28 preserves the original 13 typed contracts", () => {
    const catalog = Object.fromEntries(tools.map((tool) => [tool.name, tool]));
    const names = Object.keys(contracts).map((id) => "octave." + id).sort();
    for (const name of names) assert.ok(catalog[name], name);
    const grammars = ["en", "fr"].map((locale) =>
        JSON.parse(readFileSync(new URL("../../grammars/default/" + locale + ".json", import.meta.url), "utf8")));
    const grammar = grammars.find(({ tools }) => tools["octave.det"].title === catalog["octave.det"].title);
    assert.ok(grammar, "No matching Octave grammar");
    assert.deepEqual(Object.keys(grammar.tools).sort(), Object.keys(catalog).sort());
    for (const [id, [input, output, required = Object.keys(input)]] of Object.entries(contracts)) {
        const name = "octave." + id;
        const { title, description, inputSchema, outputSchema, annotations, _meta } = catalog[name];
        const words = grammar.tools[name];
        assert.equal(title, words.title, name);
        assert.equal(description, words.description, name);
        for (const key of Object.keys(input)) {
            assert.equal(inputSchema.properties[key].description, words.properties[key], name + "." + key);
        }
        assert.equal(annotations.readOnlyHint, true, name);
        assert.deepEqual(_meta["io.cyanmycelium/execution"], { stateless: true, deterministic: id !== "info" }, name);
        for (const schema of [inputSchema, outputSchema]) {
            assert.equal(schema.$schema, "https://json-schema.org/draft/2020-12/schema", name);
        }
        const resultKeys = id === "matrix_decompose" ? [] : Object.keys(output);
        assert.deepEqual(fieldTypes(inputSchema, name + ".inputSchema", required), input, name + " inputSchema");
        assert.deepEqual(fieldTypes(outputSchema, name + ".outputSchema", resultKeys), output, name + " outputSchema");
    }

    const A = catalog["octave.det"].inputSchema.properties.A;
    assert.equal(A.minItems, 1);
    assert.equal(A.items.minItems, 1);
    const decomposition = catalog["octave.matrix_decompose"];
    assert.deepEqual(decomposition.inputSchema.properties.method.enum.toSorted(), Object.keys(factors).sort());
    const branches = decomposition.outputSchema.oneOf;
    assert.equal(branches.length, Object.keys(factors).length);
    for (const fields of Object.values(factors)) {
        const branch = branches.find(({ required }) => fields.every((key) => required.includes(key)));
        assert.deepEqual(branch?.required.toSorted(), fields.toSorted());
        assert.equal(branch.maxProperties, fields.length);
    }
    assert.deepEqual(catalog["octave.minimize"].inputSchema.oneOf, [{ required: ["bounds"] }, { required: ["x0"] }]);
    assert.deepEqual(catalog["octave.interpolate"].inputSchema.dependentRequired, { z: ["yq"], yq: ["z"] });
});

async function call(name, args) {
    const tool = `octave.${name}`;
    assert.ok(tools.some(({ name }) => name === tool), `${tool} missing from tools/list`);
    const { structuredContent, content } = await callTool(tool, args);
    assert.equal(content[0].type, "text");
    assert.ok(structuredContent && typeof structuredContent === "object" && !Array.isArray(structuredContent), tool + " structuredContent");
    const text = JSON.parse(content[0].text);
    assert.deepEqual(structuredContent, name === "solve_linear" ? { x: text } : text, tool + " text and structured results");
    const keys = name === "matrix_decompose" ? factors[args.method] : Object.keys(contracts[name][1]);
    assert.deepEqual(Object.keys(structuredContent).sort(), keys.toSorted(), tool + " structuredContent");
    return structuredContent;
}

test("the Octave skill manifest matches every published resource", async () => {
    assert.ok(capabilities.resources);
    assert.ok(capabilities.extensions?.["io.modelcontextprotocol/skills"]);
    const uri = "skill://mcp-octave/SKILL.md";
    const { resources } = await request("resources/list");
    assert.ok(resources.some((item) => item.uri === uri && item.mimeType === "text/markdown"));
    const { skills } = await request("skills/list");
    const listed = skills.find((entry) => entry.uri === uri);
    assert.ok(listed, uri + " missing from skills/list");
    const { skill } = await request("skills/get", { uri });
    assert.deepEqual(skill, listed);
    assert.equal(skill.frontmatter.name, "mcp-octave");
    assert.ok(skill.frontmatter.description.trim());
    assert.ok(Array.isArray(skill.resources) && skill.resources.some((file) => file.uri === uri));

    for (const file of skill.resources) {
        const { contents } = await request("resources/read", { uri: file.uri });
        assert.equal(contents.length, 1);
        const [content] = contents;
        assert.equal(content.uri, file.uri);
        const bytes = content.text === undefined ? Buffer.from(content.blob, "base64") : Buffer.from(content.text);
        assert.equal(bytes.length, file.size, file.uri);
        assert.equal("sha256:" + createHash("sha256").update(bytes).digest("hex"), file.digest, file.uri);
        if (file.uri === uri) {
            assert.equal(content.mimeType, "text/markdown");
            assert.match(content.text, /^---\r?\n/);
            assert.match(content.text, /^name:\s*["']?mcp-octave["']?\s*$/m);
        }
    }

    for (const method of ["skills/get", "resources/read"]) {
        await assert.rejects(request(method, { uri: "skill://missing/SKILL.md" }), (error) => error.rpc?.code === -32602);
    }
});

function near(actual, expected, tolerance = 1e-10) {
    if (Array.isArray(expected)) {
        assert.ok(Array.isArray(actual));
        assert.equal(actual.length, expected.length);
        expected.forEach((value, i) => near(actual[i], value, tolerance));
        return;
    }
    assert.ok(Number.isFinite(actual) && Math.abs(actual - expected) <= tolerance, `${actual} differs from ${expected} by more than ${tolerance}`);
}

const transpose = (matrix) => matrix[0].map((_, j) => matrix.map((row) => row[j]));
const multiply = (a, b) => a.map((row) => b[0].map((_, j) => row.reduce((sum, value, i) => sum + value * b[i][j], 0)));

test("info reports the Octave version and installed packages", async () => {
    const { version, packages } = await call("info", {});
    assert.match(version, /^\d+\.\d+/);
    assert.ok(Array.isArray(packages));
    for (const item of packages) {
        assert.deepEqual(Object.keys(item).sort(), ["name", "version"]);
        assert.equal(typeof item.name, "string");
        assert.equal(typeof item.version, "string");
    }
});

test("solve_linear exposes x and preserves the original JSON vector", async () => {
    const { x } = await call("solve_linear", { A: [[3, 1], [2, 4]], b: [9, 16] });
    near(x, [2, 3], 1e-12);
});

test("det handles singular matrices, row swaps and invalid arguments", async () => {
    near((await call("det", { A: [[4, 1], [1, 3]] })).value, 11, 1e-12);
    near((await call("det", { A: [[1, 2], [2, 4]] })).value, 0, 1e-12);
    near((await call("det", { A: [[0, 1], [1, 0]] })).value, -1, 1e-12);
    for (const args of [
        {}, { A: [[1, 2]] }, { A: [[1], [2, 3]] },
        { A: [["1"]] }, { A: [[1e200, 0], [0, 1e200]] }, { A: [[1]], b: 2 }, { ["A\u0000x"]: [[1]] },
    ]) {
        const error = await callTool("octave.det", args, { expectError: true });
        assert.equal(error.structuredContent, undefined);
    }
});

test("det reports empty matrices and rows as tool errors", async () => {
    for (const A of [[], [[]]]) {
        const result = await callTool("octave.det", { A }, { expectError: true });
        assert.equal(result.structuredContent, undefined);
    }
    near((await call("det", { A: [[5]] })).value, 5);
});

test("vectors and matrices keep their dimensions when an axis has length one", async () => {
    near((await call("solve_linear", { A: [[2]], b: [4] })).x, [2]);
    near((await call("solve_nonlinear", { equations: ["x1-2"], x0: [0] })).x, [2], 1e-7);
    near((await call("minimize", { expression: "(x1-1)^2", x0: [0] })).x, [1], 1e-4);
    near((await call("polynomial_roots", { coefficients: [1, -1] })).roots.real, [1]);
    near((await call("fft", { real: [3] })).real, [3]);
    near((await call("interpolate", { x: [0, 1], y: [0, 2], xq: [0.5] })).values, [1]);
    const { values, vectors } = await call("eigenvalues", { A: [[2]] });
    near(values.real, [2]);
    near(vectors.imag, [[0]]);
    for (const method of Object.keys(factors)) {
        for (const A of [[[3]], [[3, 4]], [[3], [4]]]) {
            const result = await call("matrix_decompose", { A, method });
            for (const matrix of Object.values(result)) {
                assert.ok(Array.isArray(matrix) && matrix.length > 0);
                assert.ok(matrix.every((row) => Array.isArray(row) && row.length > 0 && row.every(Number.isFinite)));
            }
        }
    }
});

test("polynomial_roots finds both roots of x^2 + 1 in either order", async () => {
    const { roots } = await call("polynomial_roots", { coefficients: [1, 0, 1] });
    near(roots.real, [0, 0]);
    near(roots.imag.toSorted((a, b) => a - b), [-1, 1]);
});

test("eigenvalues pairs each eigenvalue with the corresponding column of eigenvectors", async () => {
    const A = [[2, 1], [0, 3]];
    const { values, vectors } = await call("eigenvalues", { A });
    near(values.real.toSorted((a, b) => a - b), [2, 3]);
    near(values.imag, [0, 0]);
    near(vectors.imag, [[0, 0], [0, 0]]);
    const V = vectors.real;
    assert.equal(V.length, 2);
    assert.ok(V.every((row) => row.length === 2));
    for (const column of transpose(V)) assert.ok(Math.hypot(...column) > 0);
    near(multiply(A, V), V.map((row) => row.map((component, j) => component * values.real[j])));
});

test("matrix_decompose reconstructs a matrix with SVD, pivoted LU and QR", async () => {
    const A = [[1, 2], [4, 3]];
    const { U, S, V } = await call("matrix_decompose", { A, method: "svd" });
    near(multiply(multiply(U, S), transpose(V)), A);
    const lu = await call("matrix_decompose", { A, method: "lu" });
    near(multiply(lu.L, lu.U), multiply(lu.P, A));
    const { Q, R } = await call("matrix_decompose", { A, method: "qr" });
    near(multiply(Q, R), A);
});

test("fft returns the complex spectrum and inverts it", async () => {
    const real = [1, 2, 3, 4];
    const spectrum = await call("fft", { real });
    near(spectrum.real, [10, -2, -2, -2]);
    near(spectrum.imag, [0, 2, 0, -2]);
    const inverse = await call("fft", { real: spectrum.real, imag: spectrum.imag, inverse: true });
    near(inverse.real, real);
    near(inverse.imag, [0, 0, 0, 0]);
});

test("interpolate evaluates a line and a plane at paired query points", async () => {
    const x = [0, 1, 2];
    const xq = [0.25, 1.5];
    const line = await call("interpolate", { x, y: [0, 2, 4], xq });
    near(line.values, [0.5, 3]);
    const plane = await call("interpolate", { x, y: [0, 1], z: [[0, 2, 4], [3, 5, 7]], xq, yq: [0.5, 1], method: "linear" });
    near(plane.values, [2, 6]);
});

test("find_root brackets the positive square root of two", async () => {
    const { x, fx, info } = await call("find_root", { expression: "x^2-2", bracket: [0, 2] });
    assert.ok(info > 0);
    near(x, Math.SQRT2, 1e-8);
    near(fx, 0, 1e-8);
});

test("solve_nonlinear solves a two-variable system", async () => {
    const { x, residual, info } = await call("solve_nonlinear", { equations: ["x1^2+x2^2-5", "x1-x2+1"], x0: [0.9, 1.9] });
    assert.ok(info > 0);
    near(x, [1, 2], 1e-7);
    near(residual, 0, 1e-7);
});

test("minimize solves bounded scalar and unconstrained vector problems", async () => {
    const scalar = await call("minimize", { expression: "(x-2)^2", bounds: [-3, 4] });
    assert.ok(scalar.info > 0);
    near(scalar.x, 2, 1e-4);
    near(scalar.value, 0, 1e-8);
    const vector = await call("minimize", { expression: "(x1-1)^2+(x2-2)^2", x0: [0, 0] });
    assert.ok(vector.info > 0);
    near(vector.x, [1, 2], 1e-4);
    near(vector.value, 0, 1e-8);
});

test("integrate computes the area of a sine half-wave", async () => {
    const { value, error_estimate } = await call("integrate", { expression: "sin(x)", a: 0, b: Math.PI });
    near(value, 2, 1e-8);
    assert.ok(Number.isFinite(error_estimate) && error_estimate >= 0);
});

for (const method of ["ode45", "ode15s"]) {
    test(`solve_ode reproduces exponential decay with ${method}`, async () => {
        const times = [0, 0.5, 1];
        const { t, y } = await call("solve_ode", { derivatives: ["-y1"], times, y0: [1], method });
        near(t, times);
        near(y, times.map((time) => [Math.exp(-time)]), 1e-5);
    });
}

test("invalid inputs and forbidden expressions are rejected without interrupting later calls", async () => {
    for (const [tool, args] of [
        ["find_root", { expression: "disp(x)", bracket: [0, 1] }],
        ["matrix_decompose", { A: [[1, 2], [3, 4]], method: "unknown" }],
        ["integrate", { expression: "x\u0000abc", a: 0, b: 1 }],
        ["integrate", { expression: "x=1", a: 0, b: 1 }],
        ["integrate", { expression: "x".repeat(513), a: 0, b: 1 }],
        ["integrate", { expression: "x", a: 0, b: 1, extra: true }],
        ["solve_nonlinear", { equations: ["x2"], x0: [1] }],
        ["solve_linear", { A: [[1, 2], [1]], b: [1, 2] }],
        ["solve_linear", { A: [[0]], b: [1] }],
        ["minimize", { expression: "x", x0: [1], bounds: [-1, 1] }],
        ["fft", { real: [1, 2], inverse: 1 }],
        ["fft", { real: [1, 2], imag: [3] }],
    ]) {
        await callTool(`octave.${tool}`, args, { expectError: true });
    }
    near((await call("integrate", { expression: "x", a: 0, b: 1 })).value, 0.5);
});

test("formula precedence, vectorized powers and an oscillator with ode15s retain their meaning", async () => {
    near((await call("integrate", { expression: "2^3^2 - x^2 + 1e-3", a: 0, b: 1 })).value, 512 - 1 / 3 + 0.001);
    near((await call("integrate", { expression: "-x^2", a: 0, b: 1 })).value, -1 / 3);
    const { y } = await call("solve_ode", {
        derivatives: ["y2", "-y1"], times: [0, Math.PI / 2, Math.PI], y0: [1, 0], method: "ode15s",
    });
    near(y, [[1, 0], [0, -1], [-1, 0]], 1e-5);
});


test("invalid domains and matrix indices are rejected before evaluation", async () => {
    for (const [id, args] of [
        ["quantile", { x: [1, 2], p: [3] }],
        ["discrete_pdf", { x: [1], v: [1, 1], p: [0.2, 0.8] }],
        ["discrete_cdf", { x: [1], v: [1, 2], p: [1e308, 1e308] }],
        ["histc", { x: [0], edges: [1, 0] }],
        ["lookup", { x: [1], table: [1, 3, 2] }],
        ["movmean", { x: [1, 2], wlen: 3 }],
        ["cov", { A: [[1, 2]] }],
        ["rmse", { F: [1, 2], A: [1] }],
        ["gammainc", { x: -1, a: 2 }],
        ["beta", { a: -1.5, b: 2 }],
        ["bitcmp", { a: 7, n: 2 }],
        ["permute", { A: [[1]], axes: [1.1, 2] }],
        ["spconvert", { triplets: [[65, 1, 1]] }],
        ["spalloc", { r: 1, c: 1, capacity: 2 }],
        ["arrayfun", { A: [[1]], operation: "unknown" }],
        ["integral", { expression: "disp(x)", a: 0, b: 1 }],
        ["hamming", { n: 1.5 }],
        ["hamming", { n: 1025 }],
    ]) {
        const result = await callTool("octave." + id, args, { expectError: true });
        assert.equal(result.structuredContent, undefined, id);
    }
    const result = await callTool("octave.setdiff", { a: [1], b: [1] });
    assert.deepEqual(result.structuredContent, { value: [] });
});
