import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";
import { Channel, NodeRegistry, RuntimeGraphBuilder, RuntimeNode, Session } from "../../../graph-engine/node/node_modules/@cyanmycelium/graph-core/dist/index.js";
import { createCalculationNodeType, getEditorSchema } from "../../../graph-engine/node/packages/graph-node-authoring/dist/index.js";
import { createOctaveClient, createOctavePlugin } from "../dist/index.js";

const scalar = { type: "number" };
const vector = { type: "array", items: scalar };
const matrix = { type: "array", items: vector };
const object = (properties, required = Object.keys(properties)) => ({ type: "object", properties, required });
const tools = [
    { name: "unrelated" },
    { name: "octave.det", inputSchema: object({ A: matrix }), outputSchema: object({ value: scalar }) },
    { name: "octave.solve_linear", inputSchema: object({ A: matrix, b: vector }), outputSchema: object({ x: vector }) },
    {
        name: "octave.fft",
        inputSchema: object({ real: vector, imag: vector, inverse: { type: "boolean" } }, ["real"]),
        outputSchema: object({ real: vector, imag: vector }),
    },
];

async function registry(callTool, listTools = async () => tools) {
    const nodes = new NodeRegistry();
    await createOctavePlugin({ callTool, listTools }, createCalculationNodeType).activate({ nodes });
    return nodes;
}

test("one node changes input and output types with the current function and preserves optional arguments", async () => {
    const calls = [];
    const nodes = await registry(async (name, args) => {
        calls.push([name, args]);
        return { structuredContent: name === "octave.det" ? { value: 0 }
            : name === "octave.solve_linear" ? { x: [2, 3] } : { real: [1], imag: [0] } };
    });
    assert.deepEqual(nodes.types(), ["Math.Octave:calculate"]);
    const node = nodes.create("Math.Octave:calculate");
    const selector = getEditorSchema(node).fields.find((field) => field.propertyName === "functionName");
    assert.deepEqual(selector.options.enum, tools.slice(1).map((tool) => tool.name));
    assert.deepEqual(node.inputPorts.map(({ slot, type }) => [slot, type]), [["A", "matrix"]]);
    assert.deepEqual(node.outputPorts.map(({ type }) => type), ["float"]);
    assert.equal(await node.calculate({ A: [[0]] }), 0);
    node.functionName = "octave.solve_linear";
    assert.deepEqual(node.inputPorts.map(({ slot }) => slot), ["A", "b"]);
    assert.deepEqual(node.outputPorts.map(({ type }) => type), ["array"]);
    await assert.rejects(node.calculate({ A: [[1]] }), /Missing argument b/);
    const system = { A: [[3, 1], [1, 2]], b: [9, 8] };
    assert.deepEqual(await node.calculate(system), [2, 3]);
    const fft = nodes.create("Math.Octave:calculate", { functionName: "octave.fft" });
    assert.deepEqual(fft.inputPorts.map(({ slot, optional }) => [slot, optional]), [["real", false], ["imag", true], ["inverse", true]]);
    assert.deepEqual(fft.outputPorts.map(({ type }) => type), ["object"]);
    assert.deepEqual(fft.outputPorts[0].schema, tools[3].outputSchema);
    const signal = { real: [1], inverse: false };
    assert.deepEqual(await fft.calculate(signal), { real: [1], imag: [0] });
    assert.deepEqual(calls, [["octave.det", { A: [[0]] }], ["octave.solve_linear", system], ["octave.fft", signal]]);
});

test("empty catalogues, unknown tools, errors and malformed replies do not produce a value", async () => {
    await assert.rejects(registry(null, async () => []), /No Octave tools/);
    const nodes = await registry(async () => ({ isError: true, content: [{ type: "text", text: "not square" }] }));
    assert.throws(() => nodes.create("Math.Octave:calculate", { functionName: "unrelated" }), /Unknown/);
    await assert.rejects(nodes.create("Math.Octave:calculate").calculate({ A: [[1, 2]] }), /not square/);
    const invalid = await registry(async () => ({ structuredContent: { value: "invalid" } }));
    await assert.rejects(invalid.create("Math.Octave:calculate").calculate({ A: [[1]] }), /structuredContent/);
});

test("a composite output must satisfy its parent schema and exactly one untyped oneOf branch", async () => {
    const outputSchema = {
        ...object({ Q: matrix, R: matrix, L: matrix, U: matrix, P: matrix }, []),
        additionalProperties: false,
        oneOf: [{ required: ["Q", "R"], maxProperties: 2 }, { required: ["L", "U", "P"], maxProperties: 3 }],
    };
    const tool = { name: "octave.matrix_decompose", inputSchema: object({}), outputSchema };
    let value = { Q: [[1]], R: [[2]] };
    const nodes = await registry(async () => ({ structuredContent: value }), async () => [tool]);
    const node = nodes.create("Math.Octave:calculate");
    assert.deepEqual(node.outputPorts.map((p) => p.type), ["object"]);
    assert.equal(node.outputPorts[0].schema, outputSchema);
    assert.deepEqual(await node.calculate({}), value);
    value = { L: [[1]], U: [[2]], P: [[1]] };
    assert.deepEqual(await node.calculate({}), value);
    for (value of [{ Q: [[1]] }, { Q: [[1]], R: [[2]], L: [[1]] }, { Q: "invalid", R: [[2]] }]) {
        await assert.rejects(node.calculate({}), /structuredContent/);
    }

    // An overlap must be rejected even when every individual property is valid.
    const ambiguous = { ...tool, outputSchema: { ...outputSchema, oneOf: [{ required: ["Q"] }, { required: ["R"] }] } };
    value = { Q: [[1]], R: [[2]] };
    const second = await registry(async () => ({ structuredContent: value }), async () => [ambiguous]);
    await assert.rejects(second.create("Math.Octave:calculate").calculate({}), /structuredContent/);
});

test("the Studio script activates on the host runtime, reads paged tools and accepts SSE replies", async () => {
    const script = await readFile(new URL("../dist/cms-octave.js", import.meta.url), "utf8");
    const nodes = new NodeRegistry();
    const calls = [];
    const context = {
        SpikypandaCore: { createCalculationNodeType },
        async fetch(url, { body, headers }) {
            const { id, method, params } = JSON.parse(body);
            assert.equal(url, "/mcp-octave/mcp");
            assert.equal(headers["Mcp-Method"], method);
            assert.equal(headers["MCP-Protocol-Version"], "2026-07-28");
            assert.equal(params._meta["io.modelcontextprotocol/protocolVersion"], "2026-07-28");
            calls.push(method);
            const complete = (result) => ({ id, jsonrpc: "2.0", result: { resultType: "complete", ...result } });
            if (method === "tools/list") {
                return Response.json(complete(params.cursor === "more" ? { tools: tools.slice(2) } : { tools: tools.slice(0, 2), nextCursor: "more" }));
            }
            assert.equal(headers["Mcp-Name"], "octave.solve_linear");
            assert.equal(params.name, "octave.solve_linear");
            assert.deepEqual(params.arguments, { A: [[2]], b: [6] });
            const result = complete({ structuredContent: { x: [3] } });
            return new Response('data: {"method":"notifications/message"}\n\ndata: ' + JSON.stringify(result) + "\n\n",
                { headers: { "content-type": "text/event-stream" } });
        },
    };
    vm.runInNewContext(script, context);
    await context.CmsOctave.default.activate({ nodes });
    const node = nodes.create("Math.Octave:calculate", { functionName: "octave.solve_linear" });
    assert.deepEqual(Array.from(await node.calculate({ A: [[2]], b: [6] })), [3]);
    assert.deepEqual(calls, ["tools/list", "tools/list", "tools/call"]);
});

test("live Octave slot exposes a typed output for each selection and solves Ax = b", {
    skip: !process.env.MCP_OCTAVE_URL,
}, async () => {
    const nodes = new NodeRegistry();
    await createOctavePlugin(createOctaveClient(process.env.MCP_OCTAVE_URL), createCalculationNodeType).activate({ nodes });
    const node = nodes.create("Math.Octave:calculate");
    const names = getEditorSchema(node).fields.find((field) => field.propertyName === "functionName").options.enum;
    for (const name of names) {
        node.functionName = name;
        assert.equal(node.outputPorts.length, 1, name);
        assert.notEqual(node.outputPorts[0].type, "any", name);
    }
    node.functionName = "octave.solve_linear";
    class Source extends RuntimeNode {
        fire(session) {
            this.publishAll(session, "A", [[3, 1], [1, 2]]);
            this.publishAll(session, "b", [9, 8]);
        }
    }
    const results = [];
    class Sink extends RuntimeNode {
        fire(session) { results.push(this.consumeLatest(session, "x")); }
    }
    const source = new Source();
    const sink = new Sink();
    const graph = new RuntimeGraphBuilder().withMode("dynamic").withNodes(source, node, sink).withLinks(
        new Channel(source, node, "A", false, undefined, true, "A"),
        new Channel(source, node, "b", false, undefined, true, "b"),
        new Channel(node, sink, "result", false, undefined, true, "x"),
    ).build();
    await new Session(graph).runAsync(0);
    assert.deepEqual(results, [[2, 3]]);
    node.functionName = "octave.matrix_decompose";
    assert.deepEqual(node.outputPorts.map((p) => p.type), ["object"]);
    for (const [method, fields] of Object.entries({ qr: ["Q", "R"], lu: ["L", "P", "U"], svd: ["S", "U", "V"] })) {
        const value = await node.calculate({ A: [[4, 2], [2, 3]], method });
        assert.deepEqual(Object.keys(value).sort(), fields);
    }
    node.functionName = "octave.fft";
    assert.deepEqual(await node.calculate({ real: [1, 0] }), { real: [1, 1], imag: [0, 0] });
});
