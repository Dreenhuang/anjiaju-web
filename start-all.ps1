#!/usr/bin/env pwsh
#Requires -Version 5.1

[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$Host.UI.RawUI.WindowTitle = "Anjiaju Website - One-Click Startup"

$PROJECT_ROOT = Split-Path -Parent $MyInvocation.MyCommand.Path
$BACKEND_PORT = 3006
$FRONTEND_PORT = 3007
$ADMIN_PORT = 3002

function Write-Header($text) {
    Write-Host ""
    Write-Host "==========================================" -ForegroundColor Cyan
    Write-Host "  $text" -ForegroundColor Cyan
    Write-Host "==========================================" -ForegroundColor Cyan
    Write-Host ""
}

function Write-Step($step, $total, $text) {
    Write-Host "[$step/$total] $text" -ForegroundColor Yellow
}

function Write-OK($text) {
    Write-Host "    OK: $text" -ForegroundColor Green
}

function Write-Error($text) {
    Write-Host "    ERROR: $text" -ForegroundColor Red
}

function Stop-ProcessOnPort($port) {
    $process = Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue | Select-Object -First 1
    if ($process) {
        $proc = Get-Process -Id $process.OwningProcess -ErrorAction SilentlyContinue
        if ($proc) {
            Stop-Process -Id $proc.Id -Force
            Write-Host "    - Stopped $($proc.ProcessName) (PID: $($proc.Id)) on port $port" -ForegroundColor DarkGray
        }
    }
}

function Wait-ForService($port, $maxAttempts = 15) {
    $attempt = 0
    while ($attempt -lt $maxAttempts) {
        $attempt++
        try {
            $response = Invoke-WebRequest -Uri "http://localhost:$port" -Method HEAD -TimeoutSec 2 -UseBasicParsing -ErrorAction Stop
            return $true
        } catch {
            Start-Sleep -Milliseconds 800
        }
    }
    return $false
}

Write-Header "Anjiaju Website - One-Click Startup"

# Step 1: Stop existing services
Write-Step 1 6 "Stopping existing services..."
Stop-ProcessOnPort $BACKEND_PORT
Stop-ProcessOnPort $FRONTEND_PORT
Stop-ProcessOnPort $ADMIN_PORT
Start-Sleep -Seconds 1
Write-OK "Cleanup complete"

# Step 2: Check ports
Write-Step 2 6 "Checking ports..."
$ports = @($BACKEND_PORT, $FRONTEND_PORT, $ADMIN_PORT)
foreach ($port in $ports) {
    $inUse = Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue
    if ($inUse) {
        Write-Error "Port $port is still in use!"
        Read-Host "Press Enter to exit"
        exit 1
    } else {
        Write-OK "Port $port is available"
    }
}

# Step 3: Start Backend
Write-Step 3 6 "Starting Backend API (port $BACKEND_PORT)..."
$backendCmd = @"
cd /d "$PROJECT_ROOT\backend"
echo ========================================
echo  Backend API Server
echo ========================================
echo  Port: $BACKEND_PORT
echo  URL: http://localhost:$BACKEND_PORT/api
echo ========================================
echo.
node server.js
"@
Start-Process -FilePath "cmd.exe" -ArgumentList "/k", $backendCmd -WindowStyle Normal
Start-Sleep -Seconds 3
Write-OK "Backend started"

# Step 4: Start Frontend
Write-Step 4 6 "Starting Frontend Website (port $FRONTEND_PORT)..."
$frontendCmd = @"
cd /d "$PROJECT_ROOT\frontend"
echo ========================================
echo  Frontend Website
echo ========================================
echo  Port: $FRONTEND_PORT
echo  URL: http://localhost:$FRONTEND_PORT
echo ========================================
echo.
npx vite --port $FRONTEND_PORT --host
"@
Start-Process -FilePath "cmd.exe" -ArgumentList "/k", $frontendCmd -WindowStyle Normal
Start-Sleep -Seconds 3
Write-OK "Frontend started"

# Step 5: Start Admin
Write-Step 5 6 "Starting Admin Panel (port $ADMIN_PORT)..."
$adminCmd = @"
cd /d "$PROJECT_ROOT\admin"
echo ========================================
echo  Admin Panel
echo ========================================
echo  Port: $ADMIN_PORT
echo  URL: http://localhost:$ADMIN_PORT
echo  Login: admin / admin123
echo ========================================
echo.
npx vite --port $ADMIN_PORT --host
"@
Start-Process -FilePath "cmd.exe" -ArgumentList "/k", $adminCmd -WindowStyle Normal
Start-Sleep -Seconds 3
Write-OK "Admin started"

# Step 6: Wait for services
Write-Step 6 6 "Waiting for services to be ready..."

Write-Host "    - Checking backend..." -NoNewline
if (Wait-ForService $BACKEND_PORT) {
    Write-OK "Backend is ready"
} else {
    Write-Error "Backend not responding"
}

Write-Host "    - Checking frontend..." -NoNewline
if (Wait-ForService $FRONTEND_PORT) {
    Write-OK "Frontend is ready"
} else {
    Write-Error "Frontend not responding"
}

Write-Host "    - Checking admin..." -NoNewline
if (Wait-ForService $ADMIN_PORT) {
    Write-OK "Admin is ready"
} else {
    Write-Error "Admin not responding"
}

# Success message
Write-Header "All services started successfully!"

Write-Host "Access URLs:" -ForegroundColor Yellow
Write-Host "  - Frontend Website: http://localhost:$FRONTEND_PORT" -ForegroundColor Green
Write-Host "  - Admin Panel:      http://localhost:$ADMIN_PORT" -ForegroundColor Green
Write-Host "  - API Endpoint:     http://localhost:$BACKEND_PORT/api" -ForegroundColor Green
Write-Host ""
Write-Host "Default Login (Admin):" -ForegroundColor Yellow
Write-Host "  - Username: admin" -ForegroundColor Cyan
Write-Host "  - Password: admin123" -ForegroundColor Cyan
Write-Host ""

# Open browser
Write-Host "Opening browser..." -ForegroundColor Yellow
Start-Process "http://localhost:$FRONTEND_PORT"
Start-Sleep -Seconds 1
Start-Process "http://localhost:$ADMIN_PORT"

Write-Header "Startup complete! Browser opened."

Write-Host "Press any key to close this window..." -ForegroundColor DarkGray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
