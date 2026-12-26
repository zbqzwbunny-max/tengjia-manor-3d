@echo off
cd /d "%~dp0"
py -3 import_photos.py
if not errorlevel 1 start "" "dist\album.html"
pause
