
@echo off
echo Starting GlobalFit demo (Windows)
start cmd /k "cd backend && python -m uvicorn main:app --host 0.0.0.0 --port 8000"
timeout /t 2
start cmd /k "cd frontend && npm install && npm start"
