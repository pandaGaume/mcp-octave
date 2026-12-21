## Bind a restricted expression to a numeric callback. No Octave code is read
## from the input. All nodes take (t, x), with x also used for the ODE state.
function f = mcp_octave_bind (expression, mode, n)
  if (nargin != 3 || ! ischar (mode) || ! isrow (mode) ...
      || ! any (strcmp (mode, {"scalar", "vector", "ode"})) ...
      || ! isnumeric (n) || ! isreal (n) || ! isscalar (n) ...
      || ! isfinite (n) || n != fix (n) || n < 0 ...
      || (n == 0 && ! strcmp (mode, "scalar")))
    error ("mcp_octave:invalid", "Invalid expression mode or dimension.");
  endif
  if (! ischar (expression) || ! isrow (expression) || numel (expression) > 512 ...
      || any (expression == 0) || any (expression > 127))
    error ("mcp_octave:invalid", "Expected an ASCII expression of at most 512 characters.");
  endif

  ## The final alternative consumes every non-space character, so unsupported
  ## characters are rejected by the parser rather than silently skipped.
  number = '(?:[0-9]+(?:\.[0-9]*)?|\.[0-9]+)(?:[eE][+-]?[0-9]+)?';
  tokens = regexp (expression, [number, '|[a-zA-Z][a-zA-Z0-9]*|[^ \t\r\n]'], "match");
  if (isempty (tokens) || numel (tokens) > 128)
    error ("mcp_octave:invalid", "An expression must have 1 to 128 tokens.");
  endif
  ctx.tokens = [tokens, {""}];
  ctx.mode = mode;
  ctx.n = n;
  [node, pos] = parse_expression (ctx, 1, 0, 0);
  if (pos != numel (ctx.tokens))
    error ("mcp_octave:invalid", "Unexpected token at position %d.", pos);
  endif

  if (strcmp (mode, "ode"))
    f = node;
  else
    f = @(x) node (0, x);
  endif
endfunction

function [node, pos] = parse_expression (ctx, pos, minimum, depth)
  if (depth > 32)
    error ("mcp_octave:invalid", "Expression exceeds 32 levels of nesting.");
  endif
  persistent unary = struct ("sin", @sin, "cos", @cos, "tan", @tan, ...
                             "asin", @asin, "acos", @acos, "atan", @atan, ...
                             "exp", @exp, "log", @log, "log10", @log10, ...
                             "sqrt", @sqrt, "abs", @abs, "sinh", @sinh, ...
                             "cosh", @cosh, "tanh", @tanh);
  token = ctx.tokens{pos++};
  if (strcmp (token, "+") || strcmp (token, "-"))
    ## Unary signs bind less tightly than powers and more tightly than products.
    [arg, pos] = parse_expression (ctx, pos, 3, depth + 1);
    if (strcmp (token, "-"))
      node = @(t, x) -arg (t, x);
    else
      node = arg;
    endif
  elseif (strcmp (token, "(") || isfield (unary, token))
    call = ! strcmp (token, "(");
    if (call && ! strcmp (ctx.tokens{pos++}, "("))
      error ("mcp_octave:invalid", "Expected '(' after %s.", token);
    endif
    [arg, pos] = parse_expression (ctx, pos, 0, depth + 1);
    if (! strcmp (ctx.tokens{pos++}, ")"))
      error ("mcp_octave:invalid", "Expected ')' at token %d.", pos - 1);
    endif
    if (call)
      fn = unary.(token);
      node = @(t, x) fn (arg (t, x));
    else
      node = arg;
    endif
  else
    node = bind_atom (ctx, token, pos - 1);
  endif

  while (true)
    op = ctx.tokens{pos};
    switch (op)
      case {"+", "-"}
        priority = 1;
      case {"*", "/"}
        priority = 2;
      case "^"
        priority = 4;
      otherwise
        break;
    endswitch
    if (priority < minimum)
      break;
    endif
    ## Only powers may consume an operator of the same priority on the right.
    next = priority + ! strcmp (op, "^");
    [rhs, pos] = parse_expression (ctx, pos + 1, next, depth + 1);
    node = combine (op, node, rhs);
  endwhile
endfunction

function node = bind_atom (ctx, token, pos)
  if (strcmp (token, "pi"))
    value = pi;
  elseif (strcmp (token, "e"))
    value = exp (1);
  elseif (! isempty (token) && (isdigit (token(1)) || token(1) == "."))
    value = str2double (token);
    if (! isfinite (value))
      error ("mcp_octave:invalid", "Invalid number at token %d.", pos);
    endif
  elseif (strcmp (ctx.mode, "scalar") && strcmp (token, "x"))
    node = @(t, x) x;
    return;
  elseif (strcmp (ctx.mode, "ode") && strcmp (token, "t"))
    node = @(t, x) t;
    return;
  elseif ((strcmp (ctx.mode, "vector") && ! isempty (regexp (token, '^x[1-9][0-9]*$', "once"))) ...
          || (strcmp (ctx.mode, "ode") && ! isempty (regexp (token, '^y[1-9][0-9]*$', "once"))))
    index = str2double (token(2:end));
    if (index > ctx.n)
      error ("mcp_octave:invalid", "Variable at token %d exceeds the dimension.", pos);
    endif
    node = @(t, x) x(index);
    return;
  else
    error ("mcp_octave:invalid", "Expected a number, variable or function at token %d.", pos);
  endif
  node = @(t, x) value;
endfunction

function node = combine (op, lhs, rhs)
  switch (op)
    case "+"
      node = @(t, x) lhs (t, x) + rhs (t, x);
    case "-"
      node = @(t, x) lhs (t, x) - rhs (t, x);
    case "*"
      node = @(t, x) lhs (t, x) .* rhs (t, x);
    case "/"
      node = @(t, x) lhs (t, x) ./ rhs (t, x);
    case "^"
      node = @(t, x) lhs (t, x) .^ rhs (t, x);
  endswitch
endfunction
