## Numeric callbacks are supplied by the provider's expression grammar.
function result = mcp_octave_calculus (tool, p)
  switch (tool)
    case "find_root"
      check_interval (p.bracket);
      opts = optimset ("Display", "off", "FunValCheck", "on", ...
                       "MaxIter", 200, "MaxFunEvals", 1000);
      [x, fx, info] = fzero (p.expression, p.bracket, opts);
      check_result ([x; fx], info);
      result = struct ("x", x, "fx", fx, "info", info);

    case "solve_nonlinear"
      check_dimension (p.x0, numel (p.equations));
      opts = optimset ("FunValCheck", "on", "MaxIter", 200, ...
                       "MaxFunEvals", 1000, "TolX", 1e-10, "TolFun", 1e-10);
      fun = @(x) cellfun (@(f) f (x), p.equations(:));
      [x, fx, info] = fsolve (fun, p.x0(:), opts);
      check_result ([x; fx], info);
      residual = norm (fx);
      if (residual > 1e-7)
        error ("mcp_octave:convergence", "Residual exceeds 1e-7.");
      endif
      result.x = num2cell (x);
      result.residual = residual;
      result.info = info;

    case "minimize"
      if (isfield (p, "bounds") == isfield (p, "x0"))
        error ("mcp_octave:invalid", "Specify either bounds or x0.");
      endif
      opts = optimset ("Display", "off", "FunValCheck", "on", ...
                       "MaxIter", 200, "MaxFunEvals", 1000, "TolX", 1e-8);
      if (isfield (p, "bounds"))
        check_interval (p.bounds);
        [x, value, info] = fminbnd (p.expression, p.bounds(1), p.bounds(2), opts);
        result.x = x;
      else
        check_dimension (p.x0, numel (p.x0));
        [x, value, info] = fminunc (p.expression, p.x0(:), opts);
        result.x = num2cell (x);
      endif
      check_result ([x; value], info);
      result.value = value;
      result.info = info;

    case "integrate"
      [value, estimate] = quadgk (@(x) p.expression (x) + zeros (size (x)), ...
                                 p.a, p.b, "AbsTol", 1e-10, "RelTol", 1e-8, ...
                                 "MaxIntervalCount", 512);
      check_result ([value; estimate], 1);
      if (estimate > max (1e-10, abs (value) * 1e-8))
        error ("mcp_octave:convergence", "Quadrature did not meet the error tolerance.");
      endif
      result = struct ("value", value, "error_estimate", estimate);

    case "solve_ode"
      result = solve_system (p);

    otherwise
      error ("mcp_octave:invalid", "Unknown calculus method.");
  endswitch
endfunction

function check_interval (v)
  if (numel (v) != 2 || v(1) >= v(2))
    error ("mcp_octave:invalid", "Expected two increasing endpoints.");
  endif
endfunction

function check_dimension (x0, count)
  if (count < 1 || count > 64 || numel (x0) != count)
    error ("mcp_octave:invalid", "Expected 1 to 64 variables and one initial value per variable.");
  endif
endfunction

function check_result (values, info)
  if (info <= 0 || ! isreal (values) || any (! isfinite (values(:))))
    error ("mcp_octave:convergence", "Solver did not yield a finite real solution (status %d).", info);
  endif
endfunction

function result = solve_system (p)
  check_dimension (p.y0, numel (p.derivatives));
  times = p.times(:);
  if (numel (times) < 2 || any (diff (times) <= 0))
    error ("mcp_octave:invalid", "Expected at least two strictly increasing times.");
  endif
  if (numel (times) * (1 + numel (p.y0)) > 4096)
    error ("mcp_octave:invalid", "Requested trajectory exceeds 4096 time and state values.");
  endif

  opts = odeset ("RelTol", 1e-7, "AbsTol", 1e-9, "Refine", 1);
  calls = 0;
  started = tic ();
  if (! isfield (p, "method") || strcmp (p.method, "ode45"))
    [t, y] = ode45 (@rhs, times, p.y0(:), opts);
  elseif (strcmp (p.method, "ode23"))
    [t, y] = ode23 (@rhs, times, p.y0(:), opts);
  elseif (strcmp (p.method, "ode23s"))
    [t, y] = ode23s (@rhs, times, p.y0(:), opts);
  elseif (strcmp (p.method, "lsode"))
    t = times;
    [y, status] = lsode (@(y, t) rhs (t, y), p.y0(:), t);
    check_result (y, status);
  elseif (strcmp (p.method, "ode15s"))
    opts.InitialSlope = rhs (times(1), p.y0(:));
    [t, y] = ode15s (@rhs, times, p.y0(:), opts);
  else
    error ("mcp_octave:invalid", "Unknown ODE solver.");
  endif

  ## With only two times Octave also returns internal solver steps.
  if (numel (times) == 2)
    t = t([1, end]);
    y = y([1, end], :);
  endif
  if (numel (t) != numel (times) || any (t(:) != times))
    error ("mcp_octave:convergence", "The integration did not reach all requested times.");
  endif
  check_result (y, 1);
  result.t = num2cell (t);
  ## Preserve the state dimension in JSON even when there is one component.
  result.y = cellfun (@num2cell, num2cell (y, 2), "UniformOutput", false);

  function dy = rhs (t, y)
    calls += 1;
    if (calls > 10000 || toc (started) > 5)
      error ("mcp_octave:convergence", "ODE integration exceeded 10000 evaluations or 5 seconds.");
    endif
    dy = cellfun (@(f) f (t, y), p.derivatives(:));
    check_result (dy, 1);
  endfunction
endfunction
