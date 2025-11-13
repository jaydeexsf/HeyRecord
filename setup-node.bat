@echo off
REM ========================================
REM Portable Node.js Auto Setup & Run
REM No Admin required
REM ========================================

echo ========================================
echo  Portable Node.js Setup & Run
echo ========================================
echo.

REM Step 1: Set up local Node.js folder
set "nodeDir=%USERPROFILE%\nodejs-portable"

if not exist "%nodeDir%" (
    mkdir "%nodeDir%"
)

set "PATH=%nodeDir%;%PATH%"

REM Step 2: Check if Node exists
set "nodeFound=0"
if exist "%nodeDir%\node.exe" (
    "%nodeDir%\node.exe" --version >nul 2>&1
    if %errorlevel% == 0 (
        set "nodeFound=1"
        echo Node.js found!
        "%nodeDir%\node.exe" --version
        "%nodeDir%\npm.cmd" --version
    )
)

REM Step 3: Download Node.js if missing
if %nodeFound% == 0 (
    echo Node.js not found. Downloading portable version...
    set "zipPath=%nodeDir%\node.zip"
    set "nodeUrl=https://nodejs.org/dist/v22.11.0/node-v22.11.0-win-x64.zip"
    
    echo Downloading Node.js...
    powershell -Command "Invoke-WebRequest -Uri '%nodeUrl%' -OutFile '%zipPath%'"
    if %errorlevel% neq 0 (
        echo Download failed!
        exit /b 1
    )
    
    echo Extracting Node.js...
    powershell -Command "Expand-Archive -Path '%zipPath%' -DestinationPath '%nodeDir%' -Force"
    del "%zipPath%"
    
    REM Move extracted files
    for /d %%d in ("%nodeDir%\node-*") do (
        xcopy "%%d\*" "%nodeDir%\" /E /Y >nul
        rmdir "%%d" /S /Q
    )
)

REM Step 4: Check package.json exists
if not exist "package.json" (
    echo Error: No package.json found in this folder. Cannot continue.
    exit /b 1
)

REM Step 5: Install root dependencies if missing
if not exist "node_modules" (
    echo Root node_modules not found. Installing...
    "%nodeDir%\npm.cmd" install
)

REM Step 6: Install backend dependencies if missing
if not exist "backend\node_modules" (
    echo Backend node_modules not found. Installing...
    cd backend
    "%nodeDir%\npm.cmd" install
    cd ..
)

REM Step 7: Install frontend dependencies if missing
if not exist "frontend\node_modules" (
    echo Frontend node_modules not found. Installing...
    cd frontend
    "%nodeDir%\npm.cmd" install
    cd ..
)

REM Step 8: Run the project
echo.
echo Starting development server...
echo Press Ctrl + C to stop.
echo.

"%nodeDir%\npm.cmd" run dev
