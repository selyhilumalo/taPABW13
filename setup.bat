@echo off
REM Pemakaian: setup.bat NIM_KAMU      contoh: setup.bat 2310123
REM (MySQL aktif & database db_sipustaka sudah dibuat)
set NIM=%1
if "%NIM%"=="" set NIM=nim
set NAME=sipustaka_api_%NIM%
set HERE=%~dp0
cd /d "%HERE%"

call composer create-project laravel/laravel %NAME% || goto :err
cd %NAME%

call composer require laravel/sanctum || goto :err
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"
php "%HERE%patch_env.php" || goto :err

xcopy "%HERE%overlay\*" . /E /Y /I /Q
call composer dump-autoload
php artisan optimize:clear
php artisan migrate:fresh --seed || goto :err

echo.
echo Selesai. Jalankan: cd %NAME% ^&^& php artisan serve
echo Base URL: http://127.0.0.1:8000/api
echo Akun: user1@sipustaka.test / password123
goto :eof
:err
echo Terjadi kesalahan, periksa pesan di atas.
exit /b 1
