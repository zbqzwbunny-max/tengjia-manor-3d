@echo off
setlocal
cd /d "%~dp0"
python -c "import urllib.request as u; assert b'function comparePhoto56' in u.urlopen('http://127.0.0.1:8877/',timeout=1).read()" 2>nul
if not errorlevel 1 (
    start "" "http://127.0.0.1:8877/#inside"
    exit /b 0
)
python serve.py 8877 --inside
if errorlevel 1 pause
