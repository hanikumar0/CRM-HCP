@echo off
echo ==========================================
echo Starting AI-First CRM HCP Module...
echo ==========================================

:: Start Backend in new window
start cmd /k "cd backend && pip install -r requirements.txt && python -m uvicorn main:app --reload --port 8000"

:: Start Frontend in new window 
start cmd /k "cd frontend && npm install && npm run dev"

echo.
echo Backend Target: http://localhost:8000
echo Frontend Target: http://localhost:5173
echo.
echo Please ensure your PostgreSQL is running and credentials in backend/.env are correct.
echo ==========================================
pause
