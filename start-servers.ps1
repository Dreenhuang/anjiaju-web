cd c:\Users\Administrator\Documents\anjiaju-web\backend
Start-Process -NoNewWindow -FilePath "node" -ArgumentList "server.js"
Write-Host "Backend PID:" (Get-Process -FilePath "node" | Where-Object { $_.CommandLine -match "server.js" }).Id

cd c:\Users\Administrator\Documents\anjiaju-web\frontend
Start-Process -NoNewWindow -FilePath "npx.cmd" -ArgumentList "vite --port 3007"
Write-Host "Frontend Vite starting..."
Start-Sleep -Seconds 5
$frontendPid = Get-CimInstance Win32_Process -Filter "Name='node.exe'" | Where-Object { $_.CommandLine -match "vite.*3007" } | Select-Object -First 1 -ExpandProperty ProcessId
Write-Host "Frontend PID: $frontendPid"

curl.exe -s -o $null -w "Frontend HTTP: %{http_code}`n" http://localhost:3007/
curl.exe -s -o $null -w "Backend HTTP: %{http_code}`n" http://localhost:3001/api/banners
