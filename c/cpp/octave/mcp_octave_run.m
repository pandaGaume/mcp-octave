## Bind only variables appropriate to the selected solver.
function text = mcp_octave_run (tool, p)
  ## Native entry points share the same restricted callbacks as the original tools.
  switch tool
    case "fsolve"
      tool = "solve_nonlinear";
    case "fzero"
      tool = "find_root";
    case {"fminbnd", "fminunc"}
      tool = "minimize";
    case {"ode45", "ode23", "ode23s", "ode15s", "lsode"}
      p.method = tool;
      tool = "solve_ode";
  endswitch
  switch tool
    case {"find_root", "minimize", "integrate"}
      if isfield (p, "x0")
        p.expression = mcp_octave_bind (p.expression, "vector", numel (p.x0));
      else
        p.expression = mcp_octave_bind (p.expression, "scalar", 1);
      endif
    case "solve_nonlinear"
      for i = 1:numel (p.equations)
        p.equations{i} = mcp_octave_bind (p.equations{i}, "vector", numel (p.x0));
      endfor
    case "solve_ode"
      for i = 1:numel (p.derivatives)
        p.derivatives{i} = mcp_octave_bind (p.derivatives{i}, "ode", numel (p.y0));
      endfor
    otherwise
      text = jsonencode (mcp_octave_numeric (tool, p));
      return;
  endswitch
  text = jsonencode (mcp_octave_calculus (tool, p));
endfunction
