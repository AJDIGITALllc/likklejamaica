Write-Host "
 Starting Likkle Jamaica Development Environment..." -ForegroundColor Cyan

# 1 Move to repo root (safety)
Set-Location "C:\Users\tyron.AUDIOJONES\OneDrive\Documents\AJDIGITAL\DEV\MY APPS\LikkleJamaica"

# 2 Ensure dependencies are installed
Write-Host "
 Installing workspace dependencies..." -ForegroundColor Yellow
pnpm install

# 3 Start Firebase emulators (auth, firestore, functions)
Write-Host "
 Starting Firebase Emulators (Auth, Firestore, Functions)..." -ForegroundColor Yellow
Start-Job { firebase emulators:start --only functions,firestore,auth }

# 4 Start Web (Next.js / Turbopack)
Write-Host "
 Starting Web UI on http://localhost:3000..." -ForegroundColor Yellow
Start-Job { pnpm --filter @lj/web dev }

# 5 Start Mobile (Expo)
Write-Host "
 Starting Expo Mobile App..." -ForegroundColor Yellow
Start-Job { pnpm --filter @lj/mobile start }

# 6 Open local dashboard URLs
Start-Process "http://localhost:3000"

Write-Host "
 Likkle Jamaica Dev Environment is LIVE!"
Write-Host "   - Firebase Emulator running"
Write-Host "   - Web UI: http://localhost:3000"
Write-Host "   - Mobile: Expo DevTools (QR code should appear)"
Write-Host "
Press Ctrl+C to stop active jobs when finished." -ForegroundColor Green
