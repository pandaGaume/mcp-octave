/** Structural subset of an initialized MCP client, including the classic mcp-core client. */
export interface IOctaveClient {
    listTools(): Promise<readonly IOctaveTool[]>;
    callTool(name: string, args: Record<string, unknown>): Promise<{
        isError?: boolean;
        content?: readonly { type: string; text?: string }[];
        structuredContent?: unknown;
    }>;
}

/** Schemas come from the provider. A mixed catalogue may include unrelated tools. */
export interface IOctaveTool {
    name: string;
    inputSchema: unknown;
    outputSchema?: unknown;
}

const protocolVersion = "2026-07-28";
const meta = {
    "io.modelcontextprotocol/protocolVersion": protocolVersion,
    "io.modelcontextprotocol/clientInfo": { name: "mcp-octave-cms", version: "0.1.0" },
    "io.modelcontextprotocol/clientCapabilities": {},
};

/** Connect to the Octave slot using stateless Streamable HTTP. Cookies follow the browser origin policy. */
export function createOctaveClient(endpoint = "/mcp-octave/mcp"): IOctaveClient {
    let nextId = 1;

    async function request<T>(method: "tools/list" | "tools/call", params: Record<string, unknown>): Promise<T> {
        const id = nextId++;
        const response = await fetch(endpoint, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json, text/event-stream",
                "MCP-Protocol-Version": protocolVersion,
                "Mcp-Method": method,
                ...(method === "tools/call" ? { "Mcp-Name": String(params.name) } : {}),
            },
            body: JSON.stringify({ jsonrpc: "2.0", id, method, params: { ...params, _meta: meta } }),
        });
        if (!response.ok) throw new Error(method + " HTTP " + response.status);
        const text = await response.text();
        // One JSON-RPC frame per broker event. Notifications may precede the reply.
        const frame = response.headers.get("content-type")?.includes("text/event-stream")
            ? text.split(/\r?\n/).filter((line) => line.startsWith("data:"))
                .map((line) => JSON.parse(line.slice(5))).find((entry) => entry.id === id)
            : JSON.parse(text);
        if (frame?.jsonrpc !== "2.0" || frame.id !== id) throw new Error(method + " received an invalid MCP reply");
        if (frame.error) throw new Error(method + " failed: " + frame.error.message);
        if (frame.result?.resultType !== "complete") throw new Error(method + " did not return a complete result");
        return frame.result;
    }

    return {
        async listTools() {
            const tools: IOctaveTool[] = [];
            let cursor: string | undefined;
            do {
                const page = await request<{ tools: IOctaveTool[]; nextCursor?: string }>("tools/list", { cursor });
                tools.push(...page.tools);
                cursor = page.nextCursor;
            } while (cursor);
            return tools;
        },
        callTool: (name, args) => request("tools/call", { name, arguments: args }),
    };
}
