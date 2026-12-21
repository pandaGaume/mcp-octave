## Numeric handlers for the embedded interpreter. The provider has already
## checked field names, JSON types, rectangular rows and finite inputs.
function result = mcp_octave_numeric (tool, p)
  switch tool
    case 'polynomial_roots'
      c = p.coefficients;
      if numel (c) < 2 || numel (c) > 129 || c(1) == 0
        error ('mcp_octave:invalid', 'Use 2 to 129 coefficients with a nonzero leading term.');
      endif
      result.roots = complex_parts (roots (c), @json_vector);

    case 'eigenvalues'
      check_matrix (p.A);
      if rows (p.A) != columns (p.A)
        error ('mcp_octave:invalid', 'A must be square.');
      endif
      [vectors, diagonal] = eig (p.A);
      result.values = complex_parts (diag (diagonal), @json_vector);
      result.vectors = complex_parts (vectors, @json_matrix);

    case 'matrix_decompose'
      check_matrix (p.A);
      switch p.method
        case 'svd'
          [u, s, v] = svd (p.A, 'econ');
          result.U = json_matrix (u);
          result.S = json_matrix (s);
          result.V = json_matrix (v);
        case 'qr'
          [q, r] = qr (p.A, 0);
          result.Q = json_matrix (q);
          result.R = json_matrix (r);
        case 'lu'
          [l, u, perm] = lu (p.A);
          result.L = json_matrix (l);
          result.U = json_matrix (u);
          result.P = json_matrix (perm);
        otherwise
          error ('mcp_octave:invalid', 'Use svd, qr or lu.');
      endswitch

    case 'fft'
      samples = p.real(:);
      if isfield (p, 'imag')
        if numel (p.imag) != numel (samples)
          error ('mcp_octave:invalid', 'real and imag must have the same length.');
        endif
        samples = complex (samples, p.imag(:));
      endif
      if isfield (p, 'inverse') && p.inverse
        spectrum = ifft (samples);
      else
        spectrum = fft (samples);
      endif
      result = complex_parts (spectrum, @json_vector);

    case 'interpolate'
      result.values = json_vector (interpolate_samples (p));

    case 'info'
      result.version = version ();
      installed = pkg ('list');
      result.packages = cell (numel (installed), 1);
      for i = 1:numel (installed)
        item = installed{i};
        result.packages{i} = struct ('name', item.name, 'version', item.version);
      endfor

    otherwise
      error ('mcp_octave:invalid', 'Unknown numeric tool.');
  endswitch
endfunction

function check_matrix (a)
  if isempty (a) || any (size (a) > 128)
    error ('mcp_octave:invalid', 'A must have 1 to 128 rows and columns.');
  endif
endfunction

function check_axis (axis, query)
  if numel (axis) < 2 || any (diff (axis) <= 0)
    error ('mcp_octave:invalid', 'Use at least two strictly increasing grid points per axis.');
  endif
  if any (query < axis(1) | query > axis(end))
    error ('mcp_octave:invalid', 'Query points must lie within the grid.');
  endif
endfunction

function values = interpolate_samples (p)
  method = 'linear';
  if isfield (p, 'method')
    method = p.method;
  endif
  if ! any (strcmp (method, {'linear', 'nearest', 'pchip', 'spline'}))
    error ('mcp_octave:invalid', 'Unsupported interpolation method.');
  endif
  check_axis (p.x, p.xq);
  if isfield (p, 'z') != isfield (p, 'yq')
    error ('mcp_octave:invalid', 'For 2D interpolation, supply both z and yq.');
  endif
  if ! isfield (p, 'z')
    if numel (p.x) != numel (p.y)
      error ('mcp_octave:invalid', 'x and y must have the same length.');
    endif
    values = interp1 (p.x, p.y, p.xq, method);
    return;
  endif

  check_axis (p.y, p.yq);
  if columns (p.z) != numel (p.x) || rows (p.z) != numel (p.y)
    error ('mcp_octave:invalid', 'z must have one row per y and one column per x.');
  endif
  if numel (p.xq) != numel (p.yq)
    error ('mcp_octave:invalid', 'xq and yq must have the same length.');
  endif
  if strcmp (method, 'spline')
    ## interp2 spline expects a mesh. Evaluate single points to preserve pairs.
    values = arrayfun (@(x, y) interp2 (p.x, p.y, p.z, x, y, method), p.xq(:), p.yq(:));
  else
    values = interp2 (p.x, p.y, p.z, p.xq(:), p.yq(:), method);
  endif
endfunction

function result = complex_parts (value, encode)
  result.real = encode (real (value));
  result.imag = encode (imag (value));
endfunction

## jsonencode turns nonfinite values into null and drops singleton dimensions.
function result = json_vector (value)
  check_finite (value);
  result = num2cell (value(:));
endfunction

function result = json_matrix (value)
  check_finite (value);
  result = full (value);
  if isvector (result)
    result = arrayfun (@(i) num2cell (value(i, :)), (1:rows (value))', 'UniformOutput', false);
  endif
endfunction

function check_finite (value)
  if any (! isfinite (value(:)))
    error ('mcp_octave:nonfinite', 'Octave returned a nonfinite value.');
  endif
endfunction
