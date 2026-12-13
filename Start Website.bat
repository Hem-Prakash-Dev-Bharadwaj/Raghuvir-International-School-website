@echo off
title Raghuvir International School - Website Server
cd /d "%~dp0"
echo Starting Raghuvir International School Website Server...
start "" http://localhost:3000
node server/index.js
pause
