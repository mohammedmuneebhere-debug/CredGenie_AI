# CredGenie AI — Start both services
# Run from the CredGenieAI\ root directory

Write-Host "Starting CredGenie AI..." -ForegroundColor Cyan
Write-Host ""

# Start FastAPI backend with venv Python
Write-Host "[1/2] Starting FastAPI backend on http://localhost:8000 ..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\backend'; ..\venv\Scripts\python.exe -m uvicorn main:app --port 8000 --reload"

Start-Sleep -Seconds 2

# Start Vite frontend dev server
Write-Host "[2/2] Starting React frontend on http://localhost:5173 ..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\frontend'; npm run dev"

Write-Host ""
Write-Host "Done! Open http://localhost:5173 in your browser." -ForegroundColor Green
Write-Host "API docs at http://localhost:8000/docs" -ForegroundColor Green
