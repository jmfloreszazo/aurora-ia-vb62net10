# Start Backend
# Run this script to start the .NET 10 API

Write-Host "Starting Scientific Calculator Backend..." -ForegroundColor Cyan
Write-Host "API will be available at: http://localhost:5044" -ForegroundColor Yellow
Write-Host "Swagger UI: http://localhost:5044/swagger" -ForegroundColor Yellow
Write-Host ""

Set-Location -Path "$PSScriptRoot\src\backend\ScientificCalculator.Api"
dotnet run --urls="http://localhost:5044"
