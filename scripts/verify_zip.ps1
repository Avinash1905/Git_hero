Add-Type -AssemblyName System.IO.Compression.FileSystem

$desktop = [System.Environment]::GetFolderPath([System.Environment+SpecialFolder]::Desktop)
$zipPath = Join-Path $desktop "GitHero.zip"

if (-not (Test-Path $zipPath)) {
    $zipPath = Join-Path (Resolve-Path (Join-Path $PSScriptRoot "..")).Path "GitHero.zip"
}

if (-not (Test-Path $zipPath)) {
    Write-Host "GitHero.zip not found at $zipPath"
    exit 1
}

$zip = [System.IO.Compression.ZipFile]::OpenRead($zipPath)
Write-Host "Total entries in GitHero.zip: $($zip.Entries.Count)"

$required = @(
    ".git/HEAD",
    ".git/config",
    ".git/objects/",
    ".git/refs/",
    "package.json",
    "package-lock.json",
    "README.md",
    "js/app.js",
    "src/features/editor/GitQuestLevelEditor.js",
    "server/server.js",
    "tests/integration.test.js"
)

foreach ($item in $required) {
    $normalizedItem = $item.Replace('\', '/')
    $match = $zip.Entries | Where-Object { $_.FullName.Replace('\', '/') -like "*$normalizedItem*" } | Select-Object -First 1
    if ($match) {
        Write-Host "  [OK] $item -> $($match.FullName)"
    } else {
        Write-Host "  [FAIL] $item NOT FOUND"
    }
}

$zip.Dispose()

# Extract into temporary directory and test git commands
$tempDir = Join-Path ([System.IO.Path]::GetTempPath()) "githero_eval_test_$(Get-Random)"
Write-Host "`nExtracting $zipPath to $tempDir..."
[System.IO.Compression.ZipFile]::ExtractToDirectory($zipPath, $tempDir)

Write-Host "`nRunning git verification inside extracted directory ($tempDir):"
$status = git -C $tempDir status
Write-Host "`n--- git status ---"
Write-Host ($status -join "`n")

$log = git -C $tempDir log --oneline -n 10
Write-Host "`n--- git log ---"
Write-Host ($log -join "`n")

$branches = git -C $tempDir branch -a
Write-Host "`n--- git branch -a ---"
Write-Host ($branches -join "`n")

# Clean up temp dir
Remove-Item -Path $tempDir -Recurse -Force
Write-Host "`nTemp directory cleaned up successfully."
