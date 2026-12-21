import assert from "node:assert/strict";
import { test } from "node:test";
import { callTool, discoverTools } from "./mcp-july.mjs";

const tool = "octave.solve_linear";

test("the broker forwards A and b to the native Octave provider", { timeout: 15000 }, async () => {
    const { tools } = await discoverTools();
    const descriptor = tools.find(({ name }) => name === tool);
    assert.ok(descriptor, `${tool} missing from tools/list`);
    assert.deepEqual(descriptor.inputSchema.required, ["A", "b"]);

    const A = [[3, 1], [2, 4]];
    const cases = [
        { A, b: [9, 16], expected: [2, 3] },
        { A, b: [5, 10], expected: [1, 2] },
        { A: [[4, -1, 0], [1, 3, 1], [0, 2, 2]], b: [6, -3.5, -1], expected: [1, -2, 1.5] },
    ];

    for (const { A, b, expected } of cases) {
        const { content, structuredContent } = await callTool(tool, { A, b });
        assert.equal(content[0].type, "text");
        const x = JSON.parse(content[0].text);
        assert.deepEqual(structuredContent, { x });
        assert.ok(Array.isArray(x) && x.length === expected.length && x.every(Number.isFinite));
        const residual = Math.hypot(...A.map((row, i) => row.reduce((sum, a, j) => sum + a * x[j], 0) - b[i]));
        console.log(JSON.stringify({ A, b, x, residual }));
        assert.ok(x.every((value, i) => Math.abs(value - expected[i]) <= 1e-12));
        assert.ok(residual <= 1e-12);
    }

    await callTool(tool, { A, b: [9] }, { expectError: true });
});
