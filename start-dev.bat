@echo off
echo ========================================
echo Starting Orixa Digital Agency
echo ========================================
echo.
echo Backend (NestJS) will run on: http://localhost:5000
echo Frontend (Next.js) will run on: http://localhost:3000
echo.
echo ========================================

REM Start Backend in new window
start "Orixa Backend (NestJS)" cmd /k "cd /d c:\programming\nestjs-project\orixa-digital-agency && npm run start:dev"

REM Wait 3 seconds before starting frontend
timeout /t 3 /nobreak > nul

REM Start Frontend in new window
start "Orixa Frontend (Next.js)" cmd /k "cd /d c:\programming\nextjs-project\orixa-agency && npm run dev"

echo.
echo ========================================
echo Both servers are starting...
echo Check the new terminal windows!
echo ========================================
echo.
echo Press any key to exit this window...
pause > nul
