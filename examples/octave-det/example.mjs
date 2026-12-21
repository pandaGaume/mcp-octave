// The only MCP transport here is the in-memory pair. One native process runs
// GNU Octave for the duration of this sequential example.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { createInterface } from "node:readline";
import { fileURLToPath } from "node:url";
import { LoopbackTransport, McpBehaviorBase, McpClient, McpServerBuilder, McpToolResults } from "../../../mcp-core/dist/index.js";
import { loadGrammarDirectory } from "../../../mcp-core/dist/node/index.js";

class Determinant extends McpBehaviorBase {
    constructor(binding, invoke) {
        super({ namespace: "octave", domain: "math", name: "octave" });
        this.tool = binding;
        this.invoke = invoke;
    }

    getTools() { return [this.tool]; }
    getResources() { return []; }
    getResourceTemplates() { return []; }

    async executeToolAsync(_uri, name, args) {
        if (name !== this.tool.name) return McpToolResults.error("Unknown tool");
        const result = await this.invoke(args);
        if (result.error) return McpToolResults.error(result.error);
        return { structuredContent: result, content: [{ type: "text", text: JSON.stringify(result) }] };
    }
}

// Check the compiled descriptor before any wording is applied.
function checkContract(tool) {
    assert.equal(tool.name, "octave.det");
    for (const [schema, key] of [[tool.inputSchema, "A"], [tool.outputSchema, "value"]]) {
        assert.equal(schema.$schema, "https://json-schema.org/draft/2020-12/schema");
        assert.equal(schema.type, "object");
        assert.deepEqual(Object.keys(schema.properties), [key]);
        assert.deepEqual(schema.required, [key]);
        assert.equal(schema.additionalProperties, false);
    }
    const matrix = tool.inputSchema.properties.A;
    for (const dimension of [matrix, matrix.items]) {
        assert.equal(dimension.type, "array");
        assert.equal(dimension.minItems, 1);
    }
    assert.equal(matrix.items.items.type, "number");
    assert.equal(tool.outputSchema.properties.value.type, "number");
    assert.equal(tool.annotations.readOnlyHint, true);
    assert.deepEqual(tool._meta["io.cyanmycelium/execution"], { stateless: true, deterministic: true });
}

async function exercise(behavior, grammars, locale, protocol) {
    const original = structuredClone(behavior.tool);
    const [host, peer] = LoopbackTransport.createPair();
    const server = new McpServerBuilder()
        .withName("octave-det-example")
        .withTransport(host)
        .register(behavior)
        .withGrammars(grammars)
        .withGrammarResolver({ localeSource: () => locale, fallbackKey: "default:en-us" })
        .withWordingRule("default:en-us")
        .build();
    const client = new McpClient({ name: "det-example", version: "1.0.0" }, peer, 5000, { protocol });
    await server.start();
    try {
        await client.connect();
        assert.equal(client.isStateless, protocol === "stateless");
        if (client.isStateless) assert.equal(client.protocolVersion, "2026-07-28");

        const [tool] = await client.listTools();
        const words = grammars.get("default:" + locale.toLowerCase()).toJSON().tools[original.name];
        const expectedTool = structuredClone(original);
        expectedTool.title = words.title;
        expectedTool.description = words.description;
        expectedTool.inputSchema.properties.A.description = words.properties.A;
        assert.deepEqual(tool, expectedTool);
        assert.deepEqual(behavior.tool, original);

        async function check(A, expected) {
            const result = await client.callTool(tool.name, { A });
            assert.ok(!result.isError, result.content[0].text);
            assert.deepEqual(result.structuredContent, JSON.parse(result.content[0].text));
            assert.deepEqual(Object.keys(result.structuredContent), ["value"]);
            assert.ok(Number.isFinite(result.structuredContent.value));
            assert.ok(Math.abs(result.structuredContent.value - expected) < 1e-12);
            return result.structuredContent;
        }

        const answer = await check([[4, 1], [1, 3]], 11);
        console.log(client.protocolVersion, locale, tool.title, JSON.stringify(answer));
        await check([[1, 2], [2, 4]], 0);
        await check([[0, 1], [1, 0]], -1);
        const invalid = [
            {}, { A: [] }, { A: [[1, 2]] }, { A: [[1], [2, 3]] }, { A: [["1"]] },
            { A: [[1]], b: 2 }, { ["A\u0000x"]: [[1]] },
        ];
        for (const args of invalid) {
            const result = await client.callTool(tool.name, args);
            assert.equal(result.isError, true, JSON.stringify(args));
        }
        await check([[5]], 5);
    } finally {
        client.disconnect();
    }
}

const native = spawn(process.argv[2], [], { windowsHide: true, stdio: ["pipe", "pipe", "inherit"] });
const closed = once(native, "close");
const lines = createInterface({ input: native.stdout, crlfDelay: Infinity })[Symbol.asyncIterator]();
async function receive() {
    const { done, value } = await lines.next();
    if (done) throw new Error("Octave closed the pipe before replying");
    return JSON.parse(value);
}

try {
    const binding = await receive();
    checkContract(binding);
    const { grammars } = loadGrammarDirectory(fileURLToPath(new URL("./grammars", import.meta.url)), {
        surface: { tools: [binding] },
        referenceLocale: "en-US",
    });
    const invoke = async (args) => {
        native.stdin.write(JSON.stringify(args) + "\n");
        return receive();
    };
    for (const protocol of ["legacy", "stateless"]) {
        for (const locale of ["en-US", "fr"]) {
            await exercise(new Determinant(binding, invoke), grammars, locale, protocol);
        }
    }
} finally {
    native.stdin.end();
    const [code] = await closed;
    assert.equal(code, 0, "Octave process failed");
}
