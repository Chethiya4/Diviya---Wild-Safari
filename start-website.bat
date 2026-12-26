@echo off
cd /d "%~dp0"
echo Starting Diviya Safaris website on http://localhost:5173 ...
start "" "http://localhost:5173"
npx vite --host --port 5173
pause
