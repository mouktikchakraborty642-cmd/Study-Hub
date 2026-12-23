@echo off
title Study Hub - Android Server
cd /d "%~dp0"
echo Starting Study Hub local server for Android...
powershell -NoProfile -ExecutionPolicy Bypass -File "serve.ps1"
pause
