# 读取文件
$content = Get-Content -Path "c:/Users/Administrator/Documents/anjiaju-web/backend/server.js" -Raw -Encoding UTF8

# 1. 替换所有 dbAvailable 为 supabaseAvailable
$content = $content -replace '\bdbAvailable\b', 'supabaseAvailable'

# 2. 替换启动日志中的数据库模式显示
$content = $content -replace '数据库模式: \$\{dbAvailable \? ''MySQL'' : ''Mock数据''\}', '数据库模式: ${supabaseAvailable ? ''Supabase'' : ''Mock数据''}'

# 3. 保存文件
Set-Content -Path "c:/Users/Administrator/Documents/anjiaju-web/backend/server.js" -Value $content -Encoding UTF8
Write-Host "✅ 已替换所有 dbAvailable 为 supabaseAvailable"
