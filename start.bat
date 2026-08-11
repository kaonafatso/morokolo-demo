@echo off
cd /d "%~dp0"
echo Starting Morokolo Services at http://localhost:8932/
start "" http://localhost:8932/
python -m http.server 8932
