@echo off
cd /d "%~dp0"
python -X utf8 run.py
if errorlevel 1 echo Export or verification failed.
pause
