[![@cyanmycelium/mcp-octave](https://img.shields.io/badge/npm-%40cyanmycelium%2Fmcp--octave-CB3837)](https://github.com/pandaGaume/mcp-octave/blob/main/node/packages/mcp-octave/package.json) [![mcp-broker 1.18.0](https://raw.githubusercontent.com/pandaGaume/mcp-octave/main/docs/assets/mcp-broker-badge.svg)](https://github.com/pandaGaume/mcp-broker)

<p align="center">
  <img src="https://raw.githubusercontent.com/pandaGaume/mcp-octave/main/docs/assets/logo.png" alt="MCP Octave panda with a luminous matrix and an orange sine wave" width="180" />
  <img src="https://raw.githubusercontent.com/pandaGaume/mcp-octave/main/docs/assets/mcp-broker-family.png" alt="MCP Broker Family" width="64" height="64" />
</p>

# @cyanmycelium/mcp-octave

GNU Octave numerical tools for the CyanMycelium MCP broker. The native provider runs one embedded Octave interpreter and publishes its typed tools on the `mcp-octave` slot.

The TypeScript package currently contains an empty ESM entry point. To run calculations, follow the [native build and startup guide](https://github.com/pandaGaume/mcp-octave#build-the-provider-and-run-the-in-memory-tests). With the provider connected, send the following parameters to `tools/call` at `http://127.0.0.1:3000/mcp-octave/mcp`.

```json
{"name":"octave.det","arguments":{"A":[[4,1],[1,3]]}}
```

The result in `structuredContent` is `{"value":11}`.

[English reference](https://github.com/pandaGaume/mcp-octave/tree/main/docs/en-US) · [Référence française](https://github.com/pandaGaume/mcp-octave/tree/main/docs/fr) · [Studio plugin](https://github.com/pandaGaume/mcp-octave/tree/main/cms)
