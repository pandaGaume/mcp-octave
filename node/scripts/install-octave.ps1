#requires -Version 5.1
[CmdletBinding(SupportsShouldProcess)]
param()

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$version = '11.3.0'
$folder = "octave-$version-w64"
$archivePath = Join-Path $env:USERPROFILE "Downloads\$folder.zip"
$installBase = Join-Path $env:LOCALAPPDATA 'mcp-octave'
$target = Join-Path $installBase $folder
$bin = Join-Path $target 'mingw64\bin'
$cli = Join-Path $bin 'octave-cli.exe'
$compiler = Join-Path $bin 'mkoctfile.exe'
$marker = Join-Path $target '.mcp-octave-installed'
# GNU Windows x64 ZIP, https://ftp.gnu.org/gnu/octave/windows/octave-11.3.0-w64.zip
$sha256 = 'B0E1BC72A87ABE4E2A0CF7E76B7727D8FDE5C99EC049C1576F095280C3E48E5A'

function Get-OctaveStreamHash([System.IO.Stream] $source) {
    $hasher = [System.Security.Cryptography.SHA256]::Create()
    try {
        return [BitConverter]::ToString($hasher.ComputeHash($source)).Replace('-', '')
    } finally {
        $hasher.Dispose()
    }
}

$resume = Test-Path -LiteralPath $target
if ($resume) {
    if ((Test-Path -LiteralPath $marker -PathType Leaf) -and
        (Test-Path -LiteralPath $cli -PathType Leaf) -and
        (Test-Path -LiteralPath $compiler -PathType Leaf) -and
        ([string](Get-Content -LiteralPath $marker -Raw)).Trim() -eq $sha256) {
        Write-Output "GNU Octave $version is already installed at $target"
        return
    }
    # qt.conf is written at the start of the vendor's post-install step.
    if ((Test-Path -LiteralPath $marker) -or -not (Test-Path -LiteralPath "$bin\qt.conf" -PathType Leaf)) {
        throw "Unrecognized installation at $target. No files have been changed."
    }
}

if (-not (Test-Path -LiteralPath $archivePath -PathType Leaf)) {
    throw "Expected the GNU Octave archive at $archivePath"
}

Write-Output "Checking $archivePath"
Add-Type -AssemblyName System.IO.Compression, System.IO.Compression.FileSystem
# Hash and extract the same open stream.
$stream = [System.IO.File]::OpenRead($archivePath)
$archive = $null
try {
    if ((Get-OctaveStreamHash $stream) -ne $sha256) {
        throw "SHA-256 mismatch for $archivePath. Check the GNU Octave download."
    }

    $stream.Position = 0
    $archive = [System.IO.Compression.ZipArchive]::new($stream, [System.IO.Compression.ZipArchiveMode]::Read, $true)
    $required = 'post-install.bat', 'mingw64/bin/octave.bat', 'mingw64/bin/octave-cli.exe',
                'mingw64/bin/mkoctfile.exe', 'mingw64/bin/fc-cache.exe', 'usr/bin/bash.exe'
    foreach ($file in $required) {
        $entry = $archive.GetEntry("$folder/$file")
        if ($null -eq $entry) { throw "Missing $file in $archivePath" }
        if (-not $resume) { continue }

        # Only resume if both launchers and the binaries match the verified ZIP.
        $path = Join-Path $target $file
        if (-not (Test-Path -LiteralPath $path -PathType Leaf)) { throw "Cannot resume. Missing $path" }
        $packed = $entry.Open()
        try { $expected = Get-OctaveStreamHash $packed } finally { $packed.Dispose() }
        $localFile = [System.IO.File]::OpenRead($path)
        try { $actual = Get-OctaveStreamHash $localFile } finally { $localFile.Dispose() }
        if ($actual -ne $expected) { throw "Cannot resume. $path differs from the verified ZIP." }
    }

    if ($resume) {
        if (-not $PSCmdlet.ShouldProcess($target, "Resume GNU Octave $version post-install")) { return }
    } else {
        if (-not $PSCmdlet.ShouldProcess($target, "Install GNU Octave $version")) { return }
        Write-Output "Extracting to $target"
        [System.IO.Compression.ZipFileExtensions]::ExtractToDirectory($archive, $installBase)
    }
} finally {
    if ($null -ne $archive) { $archive.Dispose() }
    $stream.Dispose()
}

# The upstream batch file records the final installation path in qt.conf.
Push-Location -LiteralPath $target
$previousPath = $env:Path
$previousThreads = $env:OPENBLAS_NUM_THREADS
try {
    # octave.bat expands %PATH% in an unquoted IF block. An inherited (x86) breaks cmd.exe.
    $env:Path = "$bin;$target\usr\bin;$env:SystemRoot\System32;$env:SystemRoot;$env:SystemRoot\System32\Wbem"
    # Avoid the launcher's WMIC probe on Windows versions without WMIC.
    if (-not $previousThreads) { $env:OPENBLAS_NUM_THREADS = '1' }
    Write-Output 'Running GNU Octave post-install.bat'
    & "$env:SystemRoot\System32\cmd.exe" /d /c .\post-install.bat
    if ($LASTEXITCODE -ne 0 -or -not (Test-Path -LiteralPath "$bin\qt.conf" -PathType Leaf)) {
        throw "GNU Octave post-install failed in $target"
    }

    $output = @(& $cli --no-window-system --no-history --norc --quiet --eval 'disp(version())')
    if ($LASTEXITCODE -ne 0 -or $output -notcontains $version) {
        throw "Failed to verify GNU Octave $version using $cli"
    }
    Set-Content -LiteralPath $marker -Value $sha256 -Encoding Ascii
} finally {
    $env:Path = $previousPath
    $env:OPENBLAS_NUM_THREADS = $previousThreads
    Pop-Location
}

Write-Output "GNU Octave $version installed successfully."
Write-Output "CLI        $cli"
Write-Output "mkoctfile  $compiler"
