@echo off
setlocal enabledelayedexpansion
cd /d "%~dp0"

REM ---- Read version from package.json ----
set "CODEXKIT_VERSION=unknown"
if exist "%~dp0package.json" (
    for /f "usebackq delims=" %%v in (`powershell -NoProfile -Command "(Get-Content '%~dp0package.json' | ConvertFrom-Json).version"`) do (
        set "CODEXKIT_VERSION=%%v"
    )
)

title CodexKit v%CODEXKIT_VERSION%

echo.
echo ================================================
echo    CodexKit v%CODEXKIT_VERSION% - Work Operating Kit
echo ================================================
echo.
echo    Turn Codex and ChatGPT into disciplined
echo    specialists for your daily work.
echo.
echo    90 skills  ^|  9 playbooks  ^|  18 templates
echo    14 automations  ^|  9 starter workspaces
echo.
echo ================================================
echo.

echo  Open a Codex client with local skill support after installation.

REM ---- Show where skills will go ----
echo  This will install CodexKit skills into:
echo    %USERPROFILE%\.agents\skills
echo.

powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\install-skills.ps1"
if errorlevel 1 (
    echo.
    echo  [FAIL] Installation failed. Check the error above.
    pause
    exit /b 1
)

echo.
echo ================================================
echo    Installation complete!
echo ================================================
echo.
echo  Next steps:
echo.
echo    1. Restart Codex (or close and reopen the terminal)
echo    2. Type /skills in Codex to confirm all 90 skills
echo    3. Open skill-finder.md to browse skills by situation
echo    4. Optional: double-click CREATE-WORKSPACE-WINDOWS.cmd
echo       to scaffold a department workspace
echo.
echo  Quick start (Vietnamese): HUONG-DAN-NHANH.md
echo  Full docs: README.md
echo.
pause
