---
name: mcp-octave
description: Use the mcp-octave MCP slot for numerical work in GNU Octave, including linear and nonlinear systems, roots, matrix factorizations, differential equations, integration, optimization, Fourier transforms, and interpolation.
---

# Numerical calculations with GNU Octave

Connect to the dedicated `mcp-octave` slot. Check tool names and input schemas with `tools/list`. For `tools/call`, set `name` to the full tool name and `arguments` to an object like the examples below. Use finite real numbers, flat vectors, and matrices represented as arrays of rows.

For direct HTTP with MCP `2026-07-28`, POST each request to `/mcp-octave/mcp` without a session. Use `server/discover` for discovery. Send `MCP-Protocol-Version`, `Mcp-Method`, and the tool name in `Mcp-Name` for tool calls. Include the same version under `io.modelcontextprotocol/protocolVersion`, the client name and version under `io.modelcontextprotocol/clientInfo`, and its capabilities under `io.modelcontextprotocol/clientCapabilities` in `params._meta`. Use `{}` for an empty set of capabilities.

For a classic client, negotiate the version with `initialize`, keep the returned `Mcp-Session-Id`, and send `notifications/initialized`. Use `tools/list` and `tools/call` directly. Clients without the Skills extension can read this guide through `resources/read` at `skill://mcp-octave/SKILL.md`.

Check for JSON-RPC errors and `result.isError` first. With MCP `2026-07-28`, also check that `result.resultType` is `complete`. Read `result.structuredContent` or parse the JSON in `result.content[0].text`. For complex numbers, pair entries at the same index in `real` and `imag`.

## Choosing a function

The slot publishes 641 tools. Inspect `tools/list` once and match the exact name before calling a method. Native names such as `octave.sin`, `octave.inv`, `octave.mean`, `octave.polyfit` and `octave.ode45` expose specific signatures. Use the published input keys and output fields. Only methods that declare an expression or an equation accept a formula.

A scalar, a flat vector and a matrix of rows are distinct, including for one element. Use one-based indices for ordinary array operations. Integer and array bounds are in the schema. For example, `octave.mean` takes `{"x":[1,2,3]}` and returns `{"value":2}`. Use `octave.solve_ode` for the shared solver interface or a named solver when the algorithm matters.

For implicit equations with n states, x1 through xn are the state, the next n variables are its derivatives, and the last variable is time. With one state, `x1+x2` represents y + y′ = 0. For multidimensional quadrature use x1, x2 and, in 3D, x3.

Sampling tools such as `octave.randn` require an integer `seed`. Reuse the same seed and arguments to reproduce a series with this Octave version. Matrix estimators also isolate their initialization. The slot restores the generator states after each call.

## Matrices and polynomials

### `octave.solve_linear`

`{"A":[[3,1],[2,4]],"b":[9,16]}`

Solve `A*x = b` with a nonsingular square matrix and one entry of `b` per row. For this system, `result.structuredContent` is `{"x":[2,3]}` and `result.content[0].text` contains the JSON array `[2,3]`. Check the norm of `A*x - b`.

### `octave.det`

`{"A":[[4,1],[1,3]]}`

Use a nonempty square matrix. Its determinant is 11 in this example, so the tool returns `{"value":11}`.

### `octave.matrix_decompose`

`{"A":[[1,2],[4,3]],"method":"svd"}`

Choose `svd` for `A = U*S*Vᵀ`, `qr` for `A = Q*R`, or `lu` for `P*A = L*U`. Rectangular matrices may have up to 128 rows and 128 columns. SVD and QR use economy-size factors.

### `octave.eigenvalues`

`{"A":[[2,1],[0,3]]}`

Use a square matrix of order 128 or less. Match each eigenvalue in `values` with the corresponding column of `vectors`. Preserve these pairs when sorting.

### `octave.polynomial_roots`

`{"coefficients":[1,0,1]}`

Supply 2 to 129 coefficients in descending powers with a nonzero leading coefficient. Include zeros for missing powers. For `x^2+1`, `roots` contains the imaginary roots ±i in either order.

## Signals and interpolation

### `octave.fft`

`{"real":[1,2,3,4]}`

For complex samples, add an `imag` vector of the same length. To reconstruct the signal, pass the spectrum's `real` and `imag` arrays and set `inverse` to `true`.

### `octave.interpolate`

`{"x":[0,1,2],"y":[0,1],"z":[[0,2,4],[3,5,7]],"xq":[0.25,1.5],"yq":[0.5,1],"method":"linear"}`

For a 2D grid, provide one row of `z` per y coordinate and one column per x coordinate. The paired queries `(xq,yq)` above give `values = [2,6]`. For 1D data, supply `x`, an equally long array of sample values `y`, and `xq`. Each axis must have at least two strictly increasing points. Keep queries within the grid. Choose `linear` (default), `nearest`, `pchip`, or `spline`.

## Expressions and solvers

Limit each expression to 512 ASCII characters, 128 tokens, and 32 levels of nesting. Powers associate to the right and take precedence over unary signs. Use decimal numbers with optional exponents (`1e-3`), constants `pi` and `e`, operators `+ - * / ^`, and parentheses. Write multiplication explicitly. Allowed functions are `sin cos tan asin acos atan exp log log10 sqrt abs sinh cosh tanh`. Omit Octave code, assignments, and equals signs.

Use `x` for a scalar, `x1` through `xn` with a starting vector `x0`, and `t` with `y1` through `yn` for differential equations. Indices start at 1. Systems accept 1 to 64 variables. For solvers returning `info`, verify that it is positive.

### `octave.find_root`

`{"expression":"x^2-2","bracket":[0,2]}`

Bracket a root of a continuous function with increasing endpoints where the function changes sign or equals zero. Read `x` and verify that `fx` is close to zero.

### `octave.solve_nonlinear`

`{"equations":["x1^2+x2^2-5","x1-x2+1"],"x0":[0.9,1.9]}`

Write one expression to set to zero per entry of `x0`. The solution `x` depends on the initial guess. Here it is close to `[1,2]`. Check the residual norm in `residual`.

### `octave.minimize`

`{"expression":"(x1-1)^2+(x2-2)^2","x0":[0,0]}`

Choose `x0` for unconstrained local optimization or `bounds` with two increasing endpoints for a function of `x`. Read the point `x` and the minimum value found in `value`.

### `octave.integrate`

`{"expression":"sin(x)","a":0,"b":3.141592653589793}`

Supply numerical bounds. Read the integral in `value` and the estimated absolute error in `error_estimate`. The expected value here is 2.

### `octave.solve_ode`

`{"derivatives":["-y1"],"y0":[1],"times":[0,0.5,1],"method":"ode45"}`

Supply one derivative per state variable and at least two strictly increasing times. Keep `length(times) * (1 + length(y0)) <= 4096`. Use `ode45` by default or `ode15s` for a stiff system. Each row of `y` gives the state at the corresponding time in `t`, even for a single component.

## Environment

### `octave.info`

`{}`

Read `version` for the engine version and each entry's `name` and `version` in `packages` for the installed packages.
