@echo off
REM ========================================
REM Run Development Server
REM ========================================

set "nodeDir=%USERPROFILE%\nodejs-portable"
set "PATH=%nodeDir%;%PATH%"

echo ========================================
echo  Starting Development Server
echo ========================================
echo.
echo Press Ctrl + C to stop.
echo.

"%nodeDir%\npm.cmd" run dev
