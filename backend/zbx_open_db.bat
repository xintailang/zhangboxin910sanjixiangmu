@echo off
REM Name: zhangboxin | ID: 24001010910 | Date: 2026-12-17 | Model: DeepSeek-V4.1-Flash
REM Open project MySQL database. Credentials are read from .env in the same folder.
setlocal enabledelayedexpansion

set "ENVFILE=%~dp0.env"
set "LOG=%TEMP%\zbx_db_log.txt"
echo [%date% %time%] start > "%LOG%"
echo ENVFILE=%ENVFILE% >> "%LOG%"
if not exist "%ENVFILE%" (
  echo ENV missing >> "%LOG%"
  echo [ERROR] .env not found: %ENVFILE%
  echo Please put this script in the backend folder.
  pause
  exit /b 1
)

set "DB_USER="
set "DB_PASSWORD="
set "DB_NAME="
for /f "usebackq tokens=1,* delims==" %%A in ("%ENVFILE%") do (
  if /i "%%A"=="DB_USER" set "DB_USER=%%B"
  if /i "%%A"=="DB_PASSWORD" set "DB_PASSWORD=%%B"
  if /i "%%A"=="DB_NAME" set "DB_NAME=%%B"
)
if "%DB_USER%"=="" set "DB_USER=root"
if "%DB_NAME%"=="" set "DB_NAME=zbx_buff"
echo DB_USER=%DB_USER% DB_NAME=%DB_NAME% >> "%LOG%"

set "MYSQL_BIN=C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe"
if not exist "%MYSQL_BIN%" (
  echo [ERROR] mysql.exe not found: %MYSQL_BIN%
  pause
  exit /b 1
)

echo Connecting to %DB_NAME% as %DB_USER% ...
echo.
echo ===== Tables in %DB_NAME% =====
echo [step] query tables >> "%LOG%"
"%MYSQL_BIN%" "-u%DB_USER%" "-p%DB_PASSWORD%" --default-character-set=utf8mb4 -e "SHOW TABLES;" "%DB_NAME%" 2>>"%LOG%"
echo ==============================
echo.
echo Type SQL commands here, e.g.  SELECT * FROM zbx_item LIMIT 5;
echo Type exit to quit.
echo.
echo [step] interactive mysql >> "%LOG%"

"%MYSQL_BIN%" "-u%DB_USER%" "-p%DB_PASSWORD%" --default-character-set=utf8mb4 "%DB_NAME%"

echo.
echo [MySQL exited]
pause
