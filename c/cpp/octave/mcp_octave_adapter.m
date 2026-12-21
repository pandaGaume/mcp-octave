## Methods that need a callback or a structured argument. The C++ registry
## supplies the method name. No Octave code or function handle comes from JSON.
function varargout = mcp_octave_adapter (tool, p)
  switch tool
    case {"normest", "normest1", "condest", "eigs", "svds", "rand", "randi", ...
          "randn", "rande", "randperm", "randg", "randp", "discrete_rnd", ...
          "empirical_rnd", "sprand", "sprandn", "sprandsym", "arch_rnd", "arma_rnd"}
      varargout{1} = reproducible (tool, p);
    case "arch_test"
      ## ARCH LM statistic for the autoregressive signature of arch_test.
      ## Project onto the lagged squares and use the upper gamma tail so
      ## the shared interpreter never loads the statistics package.
      y = p.y(:);
      if (numel (y) <= max (p.order, p.lags) + 1 || all (y == y(1)))
        error ("ARCH requires a varying series with enough residual degrees of freedom.");
      endif
      X = autoreg_matrix (y, p.order);
      if (rank (X) != columns (X))
        error ("The autoregression must have full rank.");
      endif
      [~, variance, residuals] = ols (y, X);
      if (! isfinite (variance) || variance <= 0)
        error ("The residual variance must be finite and positive.");
      endif
      squares = residuals.^2;
      Z = autoreg_matrix (squares, p.lags);
      if (rank (Z) != columns (Z))
        error ("The lagged squared residuals must have full rank.");
      endif
      projection = Z * (Z \ (squares / variance - 1));
      lm = dot (projection, projection) / 2;
      pval = gammainc (lm / 2, p.lags / 2, "upper");
      varargout = {pval, lm};
    case {"quad", "quadv", "quadl", "quadgk", "quadcc", "integral"}
      f = mcp_octave_bind (p.expression, "scalar", 1);
      varargout{1} = feval (tool, @(x) f (x) + zeros (size (x)), p.a, p.b);
    case {"dblquad", "quad2d", "integral2"}
      f = mcp_octave_bind (p.expression, "vector", 2);
      fun = @(x,y) arrayfun (@(a,b) f ([a;b]), x + 0*y, y + 0*x);
      varargout{1} = feval (tool, fun, p.lower(1), p.upper(1), p.lower(2), p.upper(2));
    case {"triplequad", "integral3"}
      f = mcp_octave_bind (p.expression, "vector", 3);
      fun = @(x,y,z) arrayfun (@(a,b,c) f ([a;b;c]), x + 0*y + 0*z, y + 0*x + 0*z, z + 0*x + 0*y);
      varargout{1} = feval (tool, fun, p.lower(1), p.upper(1), p.lower(2), p.upper(2), p.lower(3), p.upper(3));
    case {"fminsearch", "sqp"}
      f = mcp_octave_bind (p.expression, "vector", numel (p.x0));
      if (strcmp (tool, "sqp"))
        [x, obj, status] = sqp (p.x0, f, [], [], [], [], 200);
        ok = (status == 101);
      else
        opts = optimset ("Display", "off", "MaxIter", 500, "MaxFunEvals", 1200, "TolX", 1e-9);
        [x, obj, status] = fminsearch (f, p.x0, opts);
        ok = (status == 1);
      endif
      if (! ok)
        error ("The optimizer did not converge (status %d).", status);
      endif
      varargout = {x, obj};
    case "qp"
      [x, obj, status] = qp (p.x0, p.H, p.q);
      if (status.info != 0)
        error ("No global minimum found (status %d).", status.info);
      endif
      varargout = {x, obj};
    case "glpk"
      [x, obj, code, extra] = glpk (p.c, p.A, p.b);
      if (code != 0 || extra.status != 5)
        error ("No optimal linear programming solution.");
      endif
      varargout = {x, obj};
    case {"ode15i", "dassl", "daspk", "dasrt", "decic"}
      [varargout{1:2}] = implicit_system (tool, p);
    case {"mkpp", "unmkpp", "ppval", "ppder", "ppint", "ppjumps"}
      if (rows (p.coefficients) != numel (p.breaks) - 1 || any (diff (p.breaks) <= 0))
        error ("Supply increasing breakpoints and one coefficient row per interval.");
      endif
      pp = mkpp (p.breaks, p.coefficients);
      switch tool
        case "ppval"
          varargout{1} = ppval (pp, p.xq);
        case "ppjumps"
          varargout{1} = ppjumps (pp);
        otherwise
          if (strcmp (tool, "ppder"))
            pp = ppder (pp);
          elseif (strcmp (tool, "ppint"))
            pp = ppint (pp);
          endif
          [varargout{1:nargout}] = unmkpp (pp);
      endswitch
    case "splinefit"
      varargout{1} = ppval (splinefit (p.x, p.y, p.pieces), p.xq);
    case "interp3"
      dims = p.dimensions(:)';
      if (any (dims < 2 | dims > 1024 | dims != fix (dims)) || prod (dims) != numel (p.values) ...
          || numel (p.xq) != numel (p.yq) || numel (p.xq) != numel (p.zq))
        error ("Check volume dimensions and paired query coordinates.");
      endif
      v = reshape (p.values, dims);
      varargout{1} = interp3 (v, p.xq, p.yq, p.zq);
    case "periodogram"
      [varargout{1:2}] = periodogram (p.x, [], numel (p.x));
    case {"stft", "synthesis"}
      if (numel (p.x) < 8)
        error ("Use at least eight samples.");
      endif
      if (strcmp (tool, "synthesis"))
        [Y, c] = stft (p.x, 8, 2, 4, 1);
        varargout{1} = synthesis (Y, c);
      else
        varargout{1} = stft (p.x, 8, 2, 4, 1);
      endif
    case "fractdiff"
      if (abs (p.d) > 1)
        error ("Use a fractional order between -1 and 1.");
      endif
      varargout{1} = fractdiff (p.x, p.d);
    case "movfun"
      methods = struct ("mean", @mean, "median", @median, "min", @min, "max", @max, ...
                        "sum", @sum, "var", @var, "std", @std, "prod", @prod);
      varargout{1} = movfun (methods.(p.operation), p.x, p.window);
    case {"convhulln", "delaunayn", "griddatan", "voronoin"}
      if (columns (p.points) < 2 || columns (p.points) > 3 || rows (p.points) <= columns (p.points))
        error ("Use at least d+1 points in two or three dimensions.");
      endif
      if (strcmp (tool, "voronoin"))
        [vertices, cells] = voronoin (p.points);
        varargout = {vertices(2:end,:), cellfun(@(v) v - 1, cells, "UniformOutput", false)};
      elseif (strcmp (tool, "griddatan"))
        varargout{1} = griddatan (p.points, p.values, p.query);
      else
        varargout{1} = feval (tool, p.points);
      endif
    case {"tsearch", "tsearchn"}
      if (strcmp (tool, "tsearch"))
        points = [p.x, p.y];
        query = [p.xq, p.yq];
      else
        points = p.points;
        query = p.query;
      endif
      ids = p.triangles(:);
      if (columns (points) != columns (query) || columns (p.triangles) != columns (points) + 1 ...
          || any (ids < 1 | ids > rows (points) | ids != fix (ids)))
        error ("Invalid one-based simplex indices or point dimensions.");
      endif
      if (strcmp (tool, "tsearch"))
        varargout{1} = tsearch (p.x, p.y, p.triangles, p.xq, p.yq);
      else
        varargout{1} = tsearchn (points, p.triangles, query);
      endif
    case "rgb2ind"
      [varargout{1:2}] = rgb2ind (cat (3, p.red, p.green, p.blue));
    case {"sub2ind", "ind2sub"}
      dims = p.dimensions(:)';
      check_indices (dims, 4096);
      if (strcmp (tool, "sub2ind"))
        check_indices (p.rows, dims(1));
        check_indices (p.cols, dims(2));
        varargout{1} = sub2ind (dims, p.rows, p.cols);
      else
        check_indices (p.indices, prod (dims));
        [varargout{1:2}] = ind2sub (dims, p.indices);
      endif
    case {"accumarray", "accumdim"}
      check_indices (p.indices, 256);
      if (strcmp (tool, "accumarray"))
        varargout{1} = accumarray (p.indices, p.values);
      else
        varargout{1} = accumdim (p.indices, p.A, 1);
      endif
    case "repelems"
      if (rows (p.counts) != 2)
        error ("Supply two rows of indices and repeat counts.");
      endif
      check_indices (p.counts(1,:), numel (p.x));
      check_indices (p.counts(2,:), 64);
      varargout{1} = repelems (p.x, p.counts);
    case "spconvert"
      if (columns (p.triplets) != 3)
        error ("Expected three columns.");
      endif
      check_indices (p.triplets(:,1:2), 64);
      varargout{1} = spconvert (p.triplets);
    case {"arrayfun", "cellfun", "structfun", "spfun", "bsxfun", "funm"}
      ops = struct ("sqrt", @sqrt, "cos", @cos, "sin", @sin, "exp", @exp, "log", @log, ...
                    "abs", @abs, "plus", @plus, "minus", @minus, "times", @times, ...
                    "rdivide", @rdivide, "max", @max, "min", @min);
      op = ops.(p.operation);
      switch tool
        case "funm"
          varargout{1} = funm (p.A, op);
        case "spfun"
          varargout{1} = spfun (op, sparse (p.A));
        case "bsxfun"
          varargout{1} = bsxfun (op, p.A, p.x);
        case "arrayfun"
          varargout{1} = arrayfun (op, p.A);
        case "cellfun"
          varargout{1} = cellfun (op, num2cell (p.A));
        case "structfun"
          varargout{1} = structfun (op, struct ("a", p.a, "b", p.b));
      endswitch
    case "treelayout"
      if (p.parents(1) != 0 || any (p.parents(2:end) >= (2:numel(p.parents))'))
        error ("Use root 0 first and refer only to preceding parents.");
      endif
      check_indices (p.parents(2:end), numel (p.parents));
      [varargout{1:2}] = treelayout (p.parents(:)');
    otherwise
      error ("Unknown Octave adapter.");
  endswitch
endfunction

function [first, second] = implicit_system (tool, p)
  n = numel (p.y0);
  if (numel (p.yp0) != n || numel (p.equations) != n)
    error ("Supply one equation and one initial slope per state.");
  endif
  functions = cellfun (@(s) mcp_octave_bind (s, "vector", 2*n+1), p.equations, "UniformOutput", false);
  calls = 0;
  started = tic ();
  if (strcmp (tool, "decic"))
    [first, second] = decic (@residual, p.t, p.y0, ones (n,1), p.yp0, zeros (n,1));
    return;
  endif
  t = p.times(:);
  if (any (diff (t) <= 0))
    error ("Expected strictly increasing times.");
  endif
  if (strcmp (tool, "ode15i"))
    [t, y] = ode15i (@residual, t, p.y0, p.yp0, odeset ("RelTol", 1e-7, "AbsTol", 1e-9));
    if (numel (p.times) == 2)
      t = t([1,end]);
      y = y([1,end],:);
    endif
  else
    f = @(y,yp,t) residual (t, y, yp);
    if (strcmp (tool, "dasrt"))
      [y, yp, t, status] = dasrt (f, [], p.y0, p.yp0, t);
    else
      [y, yp, status] = feval (tool, f, p.y0, p.yp0, t);
    endif
    if (status <= 0)
      error ("Implicit solver failed (status %d).", status);
    endif
  endif
  if (! isequal (t(:), p.times(:)))
    error ("The implicit solver did not reach all requested times.");
  endif
  first = t;
  second = y;

  function r = residual (t, y, yp)
    if (++calls > 10000 || toc (started) > 5)
      error ("Implicit solver callback budget exceeded.");
    endif
    x = [y(:); yp(:); t];
    r = cellfun (@(f) f (x), functions);
    if (! isreal (r) || any (! isfinite (r)))
      error ("Invalid residual.");
    endif
  endfunction
endfunction

function check_indices (v, limit)
  if (any (v(:) < 1 | v(:) > limit | v(:) != fix (v(:))))
    error ("Expected integer indices from 1 to %d.", limit);
  endif
endfunction

## Multiple clients share a single interpreter. Isolate all five independent
## Octave generators, including the ones used internally by matrix estimators.
function value = reproducible (tool, p)
  seed = 0;
  if (isfield (p, "seed"))
    seed = p.seed;
  endif
  streams = {@rand, @randn, @rande, @randg, @randp};
  states = cellfun (@(f) f ("state"), streams, "UniformOutput", false);
  unwind_protect
    for i = 1:numel (streams)
      streams{i} ("state", seed);
    endfor
    switch tool
      case {"rand", "randn", "rande"}
        value = feval (tool, p.n, 1);
      case "randi"
        value = randi (p.imax, p.n, 1);
      case "randperm"
        value = randperm (p.n);
      case "randp"
        if (p.lambda < 0 || p.lambda > 1e6)
          error ("Poisson rate must be in [0, 1000000].");
        endif
        value = randp (p.lambda, p.n, 1);
      case "randg"
        if (p.shape <= 0 || p.shape > 1e6)
          error ("Gamma shape must be in (0, 1000000].");
        endif
        value = randg (p.shape, p.n, 1);
      case "empirical_rnd"
        value = empirical_rnd (p.x, p.n, 1);
      case "discrete_rnd"
        if (! isfinite (sum (p.weights)))
          error ("Weight sum must be finite.");
        endif
        value = discrete_rnd (p.v, p.weights, p.n, 1);
      case "arma_rnd"
        if (p.variance < 0)
          error ("Variance must be nonnegative.");
        endif
        value = arma_rnd (p.a, p.b, p.variance, p.n);
      case "arch_rnd"
        ## In Octave 11.3.0 arch_rnd reuses its length argument as a loop
        ## counter. Apply its documented recurrence with lag 1 first.
        if (p.a(1) <= 0)
          error ("The ARCH variance intercept must be positive.");
        endif
        value = zeros (p.n, 1);
        innovations = zeros (p.n, 1);
        a = p.a(:);
        b = p.b(:);
        for t = 1:p.n
          h = a(1);
          for j = 2:min (t, numel (a))
            h += a(j) * innovations(t-j+1)^2;
          endfor
          if (! isfinite (h) || h < 0)
            error ("Invalid conditional variance.");
          endif
          innovations(t) = sqrt (h) * randn ();
          value(t) = b(1);
          for j = 2:min (t, numel (b))
            value(t) += b(j) * value(t-j+1);
          endfor
          value(t) += innovations(t);
        endfor
      case {"sprand", "sprandn", "sprandsym"}
        if (p.density < 0 || p.density > 1)
          error ("Density must be in [0, 1].");
        endif
        if (strcmp (tool, "sprandsym"))
          value = sprandsym (p.n, p.density);
        else
          value = feval (tool, p.n, p.n, p.density);
        endif
      case {"normest", "normest1", "condest"}
        if (max (abs (p.A(:))) > 1e100)
          error ("Scale the matrix before estimating its norm or condition.");
        endif
        value = feval (tool, p.A);
      case {"eigs", "svds"}
        if (p.k > min (size (p.A)))
          error ("The requested count exceeds the matrix dimensions.");
        endif
        if (strcmp (tool, "eigs"))
          if (! issquare (p.A))
            error ("A must be square.");
          endif
          opts.v0 = randn (rows (p.A), 1);
          value = eigs (p.A, p.k, "lm", opts);
        else
          opts.v0 = randn (sum (size (p.A)), 1);
          value = svds (sparse (p.A), p.k, "L", opts);
        endif
    endswitch
  unwind_protect_cleanup
    for i = 1:numel (streams)
      streams{i} ("state", states{i});
    endfor
  end_unwind_protect
endfunction
