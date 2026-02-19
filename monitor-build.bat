@echo off
REM Music Player APK Build Monitor
REM Checks build status every 2 minutes

setLocal enableDelayedExpansion
set counter=0

:monitor_loop
set /a counter+=1
echo.
echo ====================================
echo Build Check #!counter! - %date% %time%
echo ====================================

cd c:\Users\NIshanee\Desktop\music

REM Check build status
powershell -Command "$env:EAS_NO_VCS=1; eas build:list --limit 1 | Select-String -Pattern 'Status|Finished at|Build Artifacts URL'"

echo.
echo Checking in 2 minutes...
timeout /t 120 /nobreak

goto monitor_loop
