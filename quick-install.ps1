# ========================================
# Quick Install All Dependencies
# ========================================

Write-Host "========================================" -ForegroundColor Cyan
Write-Host " Quick Install All Dependencies " -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Set up Node.js path
$nodeDir = "$env:USERPROFILE\nodejs-portable"
$env:PATH = "$nodeDir;$env:PATH"

# Get current directory
$originalDir = Get-Location

try {
    # Install root dependencies
    Write-Host "Installing root dependencies..." -ForegroundColor Yellow
    if (Test-Path "package.json") {
        & "$nodeDir\npm.cmd" install
        Write-Host "✓ Root dependencies installed" -ForegroundColor Green
    }

    # Install backend dependencies
    Write-Host ""
    Write-Host "Installing backend dependencies..." -ForegroundColor Yellow
    if (Test-Path "backend\package.json") {
        Set-Location backend
        & "$nodeDir\npm.cmd" install
        Set-Location $originalDir
        Write-Host "✓ Backend dependencies installed" -ForegroundColor Green
    }

    # Install frontend dependencies
    Write-Host ""
    Write-Host "Installing frontend dependencies..." -ForegroundColor Yellow
    if (Test-Path "frontend\package.json") {
        Set-Location frontend
        & "$nodeDir\npm.cmd" install
        Set-Location $originalDir
        Write-Host "✓ Frontend dependencies installed" -ForegroundColor Green
    }

    Write-Host ""
    Write-Host "========================================" -ForegroundColor Cyan
    Write-Host " All dependencies installed successfully! " -ForegroundColor Green
    Write-Host "========================================" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "You can now run the project with:" -ForegroundColor Yellow
    Write-Host "  npm run dev" -ForegroundColor White
    Write-Host ""
    Write-Host "Or use:" -ForegroundColor Yellow
    Write-Host "  .\setup-node.ps1" -ForegroundColor White
    Write-Host ""

} catch {
    Write-Host "Error: $_" -ForegroundColor Red
    Set-Location $originalDir
    exit 1
}

Set-Location $originalDir
