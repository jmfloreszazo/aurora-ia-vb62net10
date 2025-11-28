# Start Frontend
# Run this script to start the React development server

Write-Host "Starting Scientific Calculator Frontend..." -ForegroundColor Cyan
Write-Host "App will be available at: http://localhost:5173" -ForegroundColor Yellow
Write-Host ""
Write-Host "Make sure the backend is running at http://localhost:5044" -ForegroundColor Magenta
Write-Host ""

Set-Location -Path "$PSScriptRoot\src\frontend"
npm run dev
