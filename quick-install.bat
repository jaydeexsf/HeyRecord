@echo off
REM ========================================
REM Quick Install All Dependencies
REM ========================================

echo ========================================
echo  Quick Install All Dependencies
echo ========================================
echo.

REM Set up Node.js path
set "nodeDir=%USERPROFILE%\nodejs-portable"
set "PATH=%nodeDir%;%PATH%"

REM Get current directory
set "originalDir=%CD%"

REM Install root dependencies
echo Installing root dependencies...
if exist "package.json" (
    "%nodeDir%\npm.cmd" install
    echo Root dependencies installed!
) else (
    echo No package.json in root directory.
)

REM Install backend dependencies
echo.
echo Installing backend dependencies...
if exist "backend\package.json" (
    cd backend
    "%nodeDir%\npm.cmd" install
    cd "%originalDir%"
    echo Backend dependencies installed!
) else (
    echo No package.json in backend directory.
)

REM Install frontend dependencies
echo.
echo Installing frontend dependencies...
if exist "frontend\package.json" (
    cd frontend
    "%nodeDir%\npm.cmd" install
    cd "%originalDir%"
    echo Frontend dependencies installed!
) else (
    echo No package.json in frontend directory.
)

echo.
echo ========================================
echo  All dependencies installed successfully!
echo ========================================
echo.
echo You can now run the project with:
echo   npm run dev
echo.
echo Or use:
echo   setup-node.bat
echo.

pause
