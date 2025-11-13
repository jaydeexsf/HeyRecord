# ========================================
# Portable Node.js Auto Setup & Run
# No Admin required
# ========================================

Write-Host "========================================" -ForegroundColor Cyan
Write-Host " Portable Node.js Setup & Run " -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Step 1: Set up local Node.js folder
$nodeDir = "$env:USERPROFILE\nodejs-portable"

if (-not (Test-Path $nodeDir)) {
    New-Item -ItemType Directory -Force -Path $nodeDir | Out-Null
}

$env:PATH = "$nodeDir;$env:PATH"

# Step 2: Check if Node exists
$nodeFound = $false

try {
    $nodeVersion = & "$nodeDir\node.exe" --version
    $npmVersion = & "$nodeDir\npm.cmd" --version
    $nodeFound = $true
    Write-Host "Node.js version: $nodeVersion" -ForegroundColor Green
    Write-Host "npm version: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "Node.js not found. Downloading portable version..." -ForegroundColor Yellow
}

# Step 3: Download Node.js if missing
if (-not $nodeFound) {
    $zipPath = "$nodeDir\node.zip"
    $nodeUrl = "https://nodejs.org/dist/v22.11.0/node-v22.11.0-win-x64.zip" 
    
    Write-Host "Downloading Node.js..." -ForegroundColor Cyan
    try {
        Invoke-WebRequest -Uri $nodeUrl -OutFile $zipPath
    } catch {
        Write-Host "Download failed: $_" -ForegroundColor Red
        exit 1
    }

    Write-Host "Extracting Node.js..." -ForegroundColor Cyan
    try {
        Expand-Archive -Path $zipPath -DestinationPath $nodeDir -Force
        Remove-Item $zipPath
        $extracted = Get-ChildItem $nodeDir | Where-Object { $_.PSIsContainer -and $_.Name -like "node-*" } | Select-Object -First 1
        if ($extracted) {
            Move-Item "$($extracted.FullName)\*" $nodeDir -Force
            Remove-Item $extracted.FullName -Recurse -Force
        }
    } catch {
        Write-Host "Extraction failed: $_" -ForegroundColor Red
        exit 1
    }
}

# Step 4: Check package.json exists
if (-not (Test-Path "package.json")) {
    Write-Host "Error: No package.json found in this folder. Cannot continue." -ForegroundColor Red
    exit 1
}

# Step 5: Install all dependencies
$originalDir = Get-Location

# Install root dependencies if missing
if (-not (Test-Path "node_modules")) {
    Write-Host "Root node_modules not found. Installing..." -ForegroundColor Yellow
    & "$nodeDir\npm.cmd" install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Failed to install root dependencies" -ForegroundColor Red
        exit 1
    }
    Write-Host "✓ Root dependencies installed" -ForegroundColor Green
} else {
    Write-Host "✓ Root dependencies already installed" -ForegroundColor Green
}

# Install backend dependencies if missing
if (-not (Test-Path "backend\node_modules")) {
    Write-Host "Backend node_modules not found. Installing..." -ForegroundColor Yellow
    Set-Location backend
    & "$nodeDir\npm.cmd" install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Failed to install backend dependencies" -ForegroundColor Red
        Set-Location $originalDir
        exit 1
    }
    Set-Location $originalDir
    Write-Host "✓ Backend dependencies installed" -ForegroundColor Green
} else {
    Write-Host "✓ Backend dependencies already installed" -ForegroundColor Green
}

# Install frontend dependencies if missing
if (-not (Test-Path "frontend\node_modules")) {
    Write-Host "Frontend node_modules not found. Installing..." -ForegroundColor Yellow
    Set-Location frontend
    & "$nodeDir\npm.cmd" install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Failed to install frontend dependencies" -ForegroundColor Red
        Set-Location $originalDir
        exit 1
    }
    Set-Location $originalDir
    Write-Host "✓ Frontend dependencies installed" -ForegroundColor Green
} else {
    Write-Host "✓ Frontend dependencies already installed" -ForegroundColor Green
}

# Step 8: Run the project
Write-Host ""
Write-Host "Starting development server..." -ForegroundColor Yellow
Write-Host "Press Ctrl + C to stop." -ForegroundColor Gray
Write-Host ""

& "$nodeDir\npm.cmd" run dev
