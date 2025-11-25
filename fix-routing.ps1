Write-Host "Fixing routing conflict..." -ForegroundColor Cyan

cd C:\work-space\web-cake-shop\cake-shop

Stop-Process -Name node -Force -ErrorAction SilentlyContinue
Start-Sleep -Seconds 2

Rename-Item "app\(admin)\categories\[id]" "[slug]" -ErrorAction SilentlyContinue
Rename-Item "app\(admin)\products\[id]" "[slug]" -ErrorAction SilentlyContinue
Rename-Item "app\(admin)\orders\[id]" "[slug]" -ErrorAction SilentlyContinue
Rename-Item "app\(public)\orders\[id]" "[slug]" -ErrorAction SilentlyContinue

Write-Host "Done! Run: npm run dev" -ForegroundColor Green
