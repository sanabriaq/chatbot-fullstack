@echo off
start "Back-end" cmd /k "cd /d %~dp0back-end && .venv\Scripts\activate && uvicorn main:app --reload"
start "Front-end" cmd /k "cd /d %~dp0front-end && npm run dev"
timeout /t 6 >nul
start http://localhost:5173