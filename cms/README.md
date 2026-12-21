<p align="center">
  <img src="../docs/assets/logo.png" alt="MCP Octave panda with a luminous matrix and an orange sine wave" width="180" />
  <img src="../docs/assets/mcp-broker-family.png" alt="MCP Broker Family" width="64" height="64" />
</p>

# Octave node for Cyan Mycelium Studio

`Math.Octave:calculate` registers one **Octave** node. In its property panel, choose **Function**.
Each parameter in the selected tool's `inputSchema.properties` gets its own port. The schema's
`required` list determines which ports must receive a value. Unconnected optional inputs are
omitted from `tools/call`, so Octave supplies its defaults.

| Selection | Inputs | Single output `result` |
|---|---|---|
| `octave.solve_linear` | `A` matrix, `b` array | array of solution components |
| `octave.det` | `A` matrix | float |
| `octave.fft` | `real` array, optional `imag` array and `inverse` boolean | object containing the real and imaginary arrays |

For example, connect `[[3,1],[1,2]]` to `A` and `[9,8]` to `b`. Stepping the graph returns
`[2,3]`. Switching to `octave.det` keeps the matrix connection, removes `b` and replaces the
array output with a scalar output. Reconnect any downstream nodes that expect a scalar.

The plugin reads the full `octave.*` catalogue on activation. It unwraps a single required
output property, keeps composite objects intact and retains the original JSON Schema on each
port. Only validated `structuredContent` reaches the graph. The selected `functionName` persists
with the node. Load the plugin before opening a saved graph that uses it.

## Build and test

The local checkout expects sibling `graph-engine` and `mcp-octave` repositories. Build
`graph-node-authoring` and Studio from that checkout first. This private package uses their
existing TypeScript and esbuild tools. Run the following in `mcp-octave/cms`.

```powershell
npm run build
npm test
```

Set `MCP_OCTAVE_URL` to the Octave slot URL to include the live test.

```powershell
$env:MCP_OCTAVE_URL = 'http://127.0.0.1:3000/mcp-octave/mcp'
npm test
```

## Load into Studio

Serve `dist/cms-octave.js` at a URL accessible to Studio. When hosted at
`/cms/cms-octave.js`, load it from the Studio page with the following call.

```js
await window.Studio.loadPlugin({
    id: "Math.Octave",
    globalName: "CmsOctave",
    url: "/cms/cms-octave.js",
});
```

The browser entry point uses the Studio runtime from `SpikypandaCore` and sends stateless MCP
2026-07-28 requests to `/mcp-octave/mcp` on the same origin. The host owns static file serving,
broker routing and authorization. The plugin does not start Octave.

For another endpoint, use the ESM entry point with the host's plugin context and graph runtime.
An already initialized `mcp-core` client implementing `listTools` and `callTool` can also be passed
directly to `createOctavePlugin`.

```js
import { createOctaveClient, createOctavePlugin } from "./dist/index.js";
import { createCalculationNodeType } from "@cyanmycelium/graph-node-authoring";

const client = createOctaveClient("http://127.0.0.1:3000/mcp-octave/mcp");
await createOctavePlugin(client, createCalculationNodeType).activate(context);
```
