import assert from "node:assert/strict";

const endpoint = process.env.MCP_OCTAVE_URL ?? "http://127.0.0.1:3000/mcp-octave/mcp";
const version = "2026-07-28";
const meta = {
    "io.modelcontextprotocol/protocolVersion": version,
    "io.modelcontextprotocol/clientInfo": { name: "mcp-octave-tests", version: "0.1.0" },
    "io.modelcontextprotocol/clientCapabilities": {},
};
let nextId = 1;

// A stateless POST carries its own protocol metadata, including on server/discover.
export async function request(method, params = {}) {
    const id = nextId++;
    const headers = {
        "Content-Type": "application/json",
        Accept: "application/json, text/event-stream",
        "MCP-Protocol-Version": version,
        "Mcp-Method": method,
    };
    if (method === "tools/call") headers["Mcp-Name"] = params.name;
    if (method === "resources/read") headers["Mcp-Name"] = params.uri;
    const response = await fetch(endpoint, {
        method: "POST",
        headers,
        body: JSON.stringify({ jsonrpc: "2.0", id, method, params: { ...params, _meta: meta } }),
        signal: AbortSignal.timeout(15000),
    });
    const text = await response.text();
    // The broker sends one JSON frame per SSE event when notifications precede the reply.
    const frame = response.headers.get("content-type")?.includes("text/event-stream")
        ? text.split(/\r?\n/)
            .filter((line) => line.startsWith("data:"))
            .map((line) => JSON.parse(line.slice(5)))
            .find((entry) => entry.id === id)
        : JSON.parse(text);
    assert.equal(frame?.jsonrpc, "2.0", method);
    assert.equal(frame.id, id, method);
    if (frame.error) throw Object.assign(new Error(method + " failed: " + frame.error.message), { rpc: frame.error });
    assert.ok(response.ok, method + " HTTP " + response.status);
    const { result } = frame;
    assert.equal(result.resultType, "complete", method);
    if (method !== "tools/call") {
        assert.ok(Number.isInteger(result.ttlMs) && result.ttlMs >= 0, method + " ttlMs");
        assert.ok(["public", "private"].includes(result.cacheScope), method + " cacheScope");
    }
    return result;
}

export async function discoverTools() {
    const { supportedVersions, capabilities } = await request("server/discover");
    assert.ok(supportedVersions.includes(version));
    assert.ok(capabilities.tools, "Missing tools capability at " + endpoint);
    const { tools } = await request("tools/list");
    return { capabilities, tools };
}

export async function callTool(name, args, { expectError = false } = {}) {
    const result = await request("tools/call", { name, arguments: args });
    assert.equal(result.isError ?? false, expectError, name + " returned " + JSON.stringify(result.content));
    if (expectError) {
        assert.ok(result.content.some(({ type, text }) => type === "text" && text.trim()), name + " missing error message");
    }
    return result;
}
