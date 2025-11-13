# ========================================
# Install All Dependencies
# ========================================

Write-Host "========================================" -ForegroundColor Cyan
Write-Host " Installing All Dependencies " -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Step 1: Set up local Node.js folder
$nodeDir = "$env:USERPROFILE\nodejs-portable"

if (-not (Test-Path $nodeDir)) {
    Write-Host "Node.js not found. Please run setup-node.ps1 first." -ForegroundColor Red
    exit 1
}

$env:PATH = "$nodeDir;$env:PATH"

# Step 2: Check if Node exists
try {
    $nodeVersion = & "$nodeDir\node.exe" --version
    $npmVersion = & "$nodeDir\npm.cmd" --version
    Write-Host "Node.js version: $nodeVersion" -ForegroundColor Green
    Write-Host "npm version: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "Node.js not found. Please run setup-node.ps1 first." -ForegroundColor Red
    exit 1
}

# Step 3: Install root dependencies
Write-Host ""
Write-Host "Installing root dependencies..." -ForegroundColor Cyan
if (Test-Path "package.json") {
    & "$nodeDir\npm.cmd" install
    Write-Host "Root dependencies installed!" -ForegroundColor Green
} else {
    Write-Host "No package.json in root directory." -ForegroundColor Yellow
}

# Step 4: Install backend dependencies
Write-Host ""
Write-Host "Installing backend dependencies..." -ForegroundColor Cyan
if (Test-Path "backend\package.json") {
    Set-Location backend
    & "$nodeDir\npm.cmd" install
    Set-Location ..
    Write-Host "Backend dependencies installed!" -ForegroundColor Green
} else {
    Write-Host "No package.json in backend directory." -ForegroundColor Yellow
}

# Step 5: Install frontend dependencies
Write-Host ""
Write-Host "Installing frontend dependencies..." -ForegroundColor Cyan
if (Test-Path "frontend\package.json") {
    Set-Location frontend
    & "$nodeDir\npm.cmd" install
    Set-Location ..
    Write-Host "Frontend dependencies installed!" -ForegroundColor Green
} else {
    Write-Host "No package.json in frontend directory." -ForegroundColor Yellow
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host " All dependencies installed! " -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "You can now run the project with: npm run dev" -ForegroundColor Yellow
Write-Host "Or use: .\setup-node.ps1" -ForegroundColor Yellow
