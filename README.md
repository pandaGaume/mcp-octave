[![@cyanmycelium/mcp-octave](https://img.shields.io/badge/npm-%40cyanmycelium%2Fmcp--octave-CB3837)](node/packages/mcp-octave/package.json) [![mcp-broker 1.18.0](docs/assets/mcp-broker-badge.svg)](https://github.com/pandaGaume/mcp-broker)

<p align="center">
  <img src="docs/assets/logo.png" alt="MCP Octave panda with a luminous matrix and an orange sine wave" width="180" />
  <img src="docs/assets/mcp-broker-family.png" alt="MCP Broker Family" width="64" height="64" />
</p>

# mcp-octave

This repository holds the TypeScript workspace and native library targets for the `mcp-octave` broker slot. The native provider connects to a local broker and exposes [641 tools](#tools-grammars-and-skill) through the CyanMycelium MCP server and embedded GNU Octave.

| Directory | Role |
| --- | --- |
| [node/](node/) | Private npm workspace for TypeScript packages in `packages/*` |
| [node/packages/mcp-octave/](node/packages/mcp-octave/) | ESM entry point for `@cyanmycelium/mcp-octave` |
| [cms/](cms/README.md) | Cyan Mycelium Studio plugin for choosing an Octave function and connecting its typed ports |
| [c/c99/](c/c99/) | `mcp_octave::c99` exposes the dedicated WebSocket provider and host port from `mcp-broker` |
| [c/cpp/](c/cpp/) | `mcp_octave::cpp` links the CyanMycelium server and C99 transport. The provider also links GNU Octave |

## Install GNU Octave on Windows

Place [octave-11.3.0-w64.zip](https://ftp.gnu.org/gnu/octave/windows/octave-11.3.0-w64.zip) in `%USERPROFILE%\Downloads`. Allow at least 3 GB of free space. Run the command from the repository root, or use `npm run install:octave` from `node/`.

```powershell
npm --prefix node run install:octave
```

Append `-- -WhatIf` to verify the ZIP and preview the target without extracting or running Octave. The script uses Windows PowerShell 5.1 and needs no npm packages.

The installer checks the SHA-256 digest, extracts into `%LOCALAPPDATA%\mcp-octave\octave-11.3.0-w64`, runs [Octave's post-install step](https://wiki.octave.org/Octave_for_Microsoft_Windows) and checks the CLI version. The CLI and `mkoctfile.exe` are under `mingw64\bin`. The user and system PATH remain unchanged.

Rerun the same command after an interrupted post-install. If Octave already wrote `qt.conf`, the installer checks the two batch files and four executables against the verified ZIP before retrying the post-install step in place. It leaves completed installations alone and stops on missing or mismatched files.

The installer temporarily limits `PATH` to Octave and Windows directories. This keeps entries such as `Program Files (x86)` from breaking the vendor batch file. It restores the process environment on exit.

## TypeScript

The workspace follows the `mcp-cache` package layout with a shared strict TypeScript configuration. It targets Node.js 20.11 or later. With TypeScript available, run the following from the repository root.

```sh
npm --prefix node run typecheck
npm --prefix node run build
```

The package emits JavaScript, declarations and source maps under `node/packages/mcp-octave/dist/`. Its public entry point currently has no exports.

## Native libraries

CMake reads both checkouts directly. The following defaults are relative to the root of this repository.

| CMake variable | Default checkout | Required files |
| --- | --- | --- |
| `MCP_BROKER_ROOT` | `../mcp-broker` | `c/libmcpb` and `c/ports/host` |
| `CYANMYCELIUM_ROOT` | `../../CyanMycelium` | Native `include/lib/mcp`, `src/lib` and `integrations/win/platform/include` |

The C++17 target uses the MCP subset listed in the native CyanMycelium host test `tests/lib/mcp/run.sh`. The C99 target uses the broker's own CMake definitions for the host port and its platform libraries.

From the repository root on Windows with MinGW and CMake 3.18 or later, configure and build the libraries with the following commands.

```sh
cmake -S c -B c/build -G "MinGW Makefiles"
cmake --build c/build
```

For another checkout layout, pass `-DMCP_BROKER_ROOT=<absolute-path>` and `-DCYANMYCELIUM_ROOT=<absolute-path>` to the configure command. A C++ consumer can link `mcp_octave::cpp` to receive the server, C99 transport and host libraries together.

## Tools, grammars and skill

The [English reference](docs/en-US/README.md) and [référence française](docs/fr/README.md) cover every published signature. Each entry links to the GNU Octave 11.3.0 manual and Git sources and shows a real broker call with its structured result. Use `tools/list` to discover the live contracts.

| Native bindings | Tools | Examples |
| --- | ---: | --- |
| [Solver interfaces](c/cpp/catalog.cpp) | 13 | `solve_linear`, `det`, `matrix_decompose`, `integrate`, `solve_ode`, `fft`, `info` |
| [Scalar functions](c/cpp/scalars.inc) | 178 | Trigonometry, logarithms, special functions, constants |
| [Matrix operations](c/cpp/matrices.inc) | 173 | Construction, indexing, transformations and linear algebra |
| [Statistics](c/cpp/statistics.inc) | 77 | Descriptive statistics, correlation, distributions |
| [Numerical methods](c/cpp/numerics.inc) | 200 | Polynomials, signals, solvers, geometry, partial spectra and seeded sampling |

Each tool exposes a particular call signature. Interactive commands, arbitrary code execution, file operations and optional package APIs fall outside the calculation catalog. The [coverage notes](docs/en-US/README.md#coverage-and-limits) explain the exceptions for this version of Octave.

The [C++ catalog](c/cpp/catalog.cpp) binds each tool to GNU Octave with a [typed decorator](c/cpp/mcp_function.hpp). Its fields drive argument parsing and the [generation of inputSchema and outputSchema](c/cpp/mcp_function.cpp). The slot and the [standalone example](examples/octave-det/README.md) share the same [determinant binding](c/cpp/determinant.hpp). Only the human-readable text comes from the [English](grammars/default/en.json) and [French](grammars/default/fr.json) grammars.

All 641 tools are read-only and stateless. The provider reports these properties in `annotations.readOnlyHint` and `_meta["io.cyanmycelium/execution"].stateless`. The latter object also reports `deterministic` for a fixed numerical environment. This flag is false for `octave.info`, which reports the installed versions and packages. These flags describe the individual calls independently of MCP session handling.

CMake runs the [wording generator](node/scripts/generate-grammars.mjs) using only built-in Node.js modules. It also embeds the Markdown file and computes the skill manifest from the exact UTF-8 bytes. Rebuild and restart the provider after editing any of these files or the Octave functions. Keep the build directory in place while running, since the executable loads its numerical routines from the configured `cpp/octave` directory there.

The default locale is American English (`en-US`), using `en.json` and the [English skill](skills/mcp-octave/SKILL.md). Set `$env:SLOT_LOCALE = 'fr'` or `fr-FR` before starting the provider to use the French grammar and [French skill](skills/fr/mcp-octave/SKILL.md). The URI stays the same. The description, size and digest match the selected language. Formulas use the [restricted expression grammar](c/cpp/octave/mcp_octave_bind.m). Callers supply numbers and equations, with no arbitrary Octave evaluation.

Both client paths use the same dedicated Streamable HTTP endpoint.

- **Classic MCP** sends `initialize`, keeps the returned `Mcp-Session-Id`, then sends `notifications/initialized`, `tools/list` and `tools/call`. Clients can also use `resources/list` and `resources/read` to read `skill://mcp-octave/SKILL.md` without understanding Skills. See the [classic client test](node/tests/legacy-broker.mjs).
- **[MCP 2026-07-28](https://modelcontextprotocol.io/specification/2026-07-28/basic/versioning)** uses a POST with version, client info and client capabilities in `params._meta` on each request. See the [stateless HTTP client](node/tests/mcp-july.mjs) for the corresponding headers. The broker supplies `server/discover` and per-request metadata for the native provider, which keeps its classic handshake. When the [Skills extension](https://skills.extensions.modelcontextprotocol.io/specification/beta/skills) is advertised, call `skills/list`, `skills/get` and `resources/read` to retrieve the manifest and verify the Markdown file against its size and SHA-256 digest.

Check JSON-RPC errors and `result.isError` first. All successful calculations include JSON in `content[0].text`. Every tool returns an object matching its `outputSchema` in `structuredContent`. For `octave.solve_linear`, `content[0].text` keeps the original flat vector and `structuredContent.x` contains that same vector. Reduce the input if the serialized calculation exceeds 60 KiB, since the frame also carries the text representation and RPC envelope.

## Build the provider and run the in-memory tests

The native executable and [CTest case](c/tests/matrix_test.cpp) share the same [solver](c/cpp/linear_solve.cpp). The in-memory tests check both languages, an unknown skill resource, the original linear system, the determinant and invalid matrices. They also check restoration of the random number generators after successful and failed calls. They do not open a socket.

From the repository root in PowerShell, use a separate build directory so CMake selects the Octave compilers. Keep `mingw32-make.exe` available on the existing PATH.

```powershell
$octave = Join-Path $env:LOCALAPPDATA 'mcp-octave\octave-11.3.0-w64\mingw64'
$bin = Join-Path $octave 'bin'
$previousPath = $env:Path
try {
    $env:Path = "$bin;$previousPath"
    cmake -S c -B c/build-octave -G "MinGW Makefiles" "-DCMAKE_C_COMPILER=$bin\gcc.exe" "-DCMAKE_CXX_COMPILER=$bin\g++.exe" "-DOCTAVE_ROOT=$octave" -DBUILD_TESTING=ON
    if ($LASTEXITCODE -ne 0) { throw 'Configuration failed' }
    cmake --build c/build-octave --parallel 4
    if ($LASTEXITCODE -ne 0) { throw 'Build failed' }
} finally {
    $env:Path = $previousPath
}
ctest --test-dir c/build-octave -V --no-tests=error
```

For later runs, only the last command is needed. CTest sets the interpreter prefix and DLL search path for the test process.

## Connect the slot and test both client protocols

The [native provider](c/cpp/provider.cpp) connects to `ws://127.0.0.1:3000/provider/mcp-octave`. MCP clients use `http://127.0.0.1:3000/mcp-octave/mcp`. The process hosts one Octave interpreter and runs requests sequentially. Incoming requests and individual calculation frames are limited to 128 KiB including the JSON-RPC envelope. The provider sizes the discovery response separately to fit the complete catalog.

Run the following commands in separate PowerShell terminals from the repository root. If no broker is listening, start the built sibling broker on loopback.

```powershell
$env:MCP_BROKER_HOST = '127.0.0.1'
$env:MCP_BROKER_PORT = '3000'
node ../mcp-broker/node/packages/broker/dist/bin.js
```

Start one native provider with the DLLs from the same Octave distribution used for compilation.

```powershell
$env:OCTAVE_HOME = Join-Path $env:LOCALAPPDATA 'mcp-octave\octave-11.3.0-w64\mingw64'
$env:Path = "$env:OCTAVE_HOME\bin;$env:Path"
& .\c\build-octave\cpp\mcp-octave.exe
```

Once both processes are running, exercise the slot over Streamable HTTP. Run the integration tests with Node.js 20.11 or later. They require a broker with support for the July revision, tested with mcp-broker 1.18.0.

```powershell
node --test --test-reporter=spec --test-concurrency=1 node/tests/matrix-broker.mjs node/tests/tools-broker.mjs node/tests/catalog-broker.mjs node/tests/legacy-broker.mjs
```

### `octave.det`

Pass a nonempty square matrix of finite real numbers. For this call, both the parsed text and `structuredContent` contain `{"value":11}`. A singular matrix may have a zero determinant. A nonsquare matrix, an empty matrix (`[]`) or an empty row (`[[]]`) produces an MCP tool error (`isError: true`).

```json
{
    "name": "octave.det",
    "arguments": { "A": [[4, 1], [1, 3]] }
}
```

### `octave.solve_linear`

Pass a nonempty square matrix `A` as arrays of rows and a flat vector `b` with one entry per row. All entries must be finite real numbers. These are the `tools/call` parameters for the original system.

```json
{
    "name": "octave.solve_linear",
    "arguments": {
        "A": [[3, 1], [2, 4]],
        "b": [9, 16]
    }
}
```

The provider calls Octave's `linsolve` and returns the solution as the JSON array `[2,3]` in `content[0].text`. A singular system produces a tool error. The client checks the solution and the norm of `A*x - b` to an absolute tolerance of `1e-12`, changes the right-hand side, solves a 3×3 system and checks rejection of an incompatible vector.

Use Ctrl+C in the provider terminal to close its connection. Stop the broker only if you started it for this test.

## Rebuild the bilingual reference

After the tests pass, keep the same broker and provider running. Set `OCTAVE_HOME` to the Octave 11.3.0 prefix in the documentation terminal. The generator resolves the functions using the installed CLI and manual index. It calls every tool through the broker and refreshes the chapters under `docs/en-US` and `docs/fr`.

```powershell
$env:OCTAVE_HOME = Join-Path $env:LOCALAPPDATA 'mcp-octave\octave-11.3.0-w64\mingw64'
node node/scripts/generate-reference.mjs
```

## Cyan Mycelium Studio

The [CMS plugin](cms/README.md) uses the generic calculation node from the sibling `graph-engine` checkout. It discovers the slot when activated. Choose a function in the node's property panel to populate its inputs and its single typed output. For example, changing from `octave.solve_linear` to `octave.det` keeps the compatible matrix input, drops the vector input and changes the result from a vector to a number.

With the graph packages built, run the following from the repository root to build the plugin and include the live broker test. See the [loading instructions](cms/README.md#load-into-studio) for the browser entry point.

```powershell
$env:MCP_OCTAVE_URL = 'http://127.0.0.1:3000/mcp-octave/mcp'
npm --prefix cms test
```
