@echo off
setlocal
chcp 65001 >nul
title CodexKit - Van phong
cd /d "%~dp0" || exit /b 1
echo.
echo   CodexKit - Cài bộ văn phòng cho Codex
echo   Các kỹ năng đã có sẽ được giữ nguyên.
echo.
powershell.exe -NoProfile -NonInteractive -Command "$ErrorActionPreference='Stop'; $src=Get-ChildItem -LiteralPath '.\skills' -Directory -Filter 'codexkit-*'; if ($src.Count -ne 10) { exit 1 }; $dest=Join-Path $env:USERPROFILE '.agents\skills'; New-Item -ItemType Directory -Force -Path $dest | Out-Null; foreach ($s in $src) { $target=Join-Path $dest $s.Name; if (!(Test-Path -LiteralPath $target)) { Copy-Item -LiteralPath $s.FullName -Destination $target -Recurse }; if (!(Test-Path -LiteralPath (Join-Path $target 'SKILL.md') -PathType Leaf)) { exit 1 } }"
if errorlevel 1 (
    echo   Chưa cài được. Hãy giải nén toàn bộ tệp ZIP trước khi mở.
    echo   Bạn vẫn có thể mở BAT-DAU.html để dùng các mẫu.
    pause
    exit /b 1
)
echo   Đã có đủ 10 kỹ năng văn phòng.
echo   Mở cuộc trò chuyện mới trong Codex và gõ $codexkit-meeting-summary-generator
echo   Hoặc mở BAT-DAU.html để xem các ví dụ.
echo.
pause
exit /b 0
