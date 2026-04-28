@echo off
chcp 936 >nul
title Anjiaju - One Click Start

echo ==========================================
echo  Anjiaju Website - One Click Start
echo ==========================================
echo.

echo [1/4] Killing old processes...
for /f "tokens=5" %%a in ('netstat -ano 2^>nul ^| findstr ":3006 " ^| findstr LISTENING') do (
    taskkill /PID %%a /F >nul 2>&1
)
for /f "tokens=5" %%a in ('netstat -ano 2^>nul ^| findstr ":3007 " ^| findstr LISTENING') do (
    taskkill /PID %%a /F >nul 2>&1
)
for /f "tokens=5" %%a in ('netstat -ano 2^>nul ^| findstr ":3002 " ^| findstr LISTENING') do (
    taskkill /PID %%a /F >nul 2>&1
)
echo   Done.
echo.

echo [2/4] Starting Backend API (port 3006)...
cd /d "%~dp0backend"
start "Backend API" /min cmd /c "node server.js"
timeout /t 3 /nobreak >nul
echo   Done.
echo.

echo [3/4] Starting Frontend (port 3007)...
cd /d "%~dp0frontend"
start "Frontend" /min cmd /c "npx vite --port 3007 --host"
timeout /t 3 /nobreak >nul
echo   Done.
echo.

echo [4/4] Starting Admin (port 3002)...
cd /d "%~dp0admin"
start "Admin" /min cmd /c "npx vite --port 3002 --host"
timeout /t 3 /nobreak >nul
echo   Done.
echo.

echo Waiting for services to be ready...
timeout /t 6 /nobreak >nul

echo.
echo ==========================================
echo  All services started!
echo ==========================================
echo.
echo  Frontend: http://localhost:3007
echo  Admin:    http://localhost:3002
echo  API:      http://localhost:3006/api
echo.
echo  Login: admin / admin123
echo.

echo Opening browser...
start "" "http://localhost:3007"
timeout /t 2 /nobreak >nul
start "" "http://localhost:3002"

echo.
echo Done! Browser opened.
echo Close this window to exit.
pause
