#!/usr/bin/env bash
# Pemakaian: bash setup.sh NIM_KAMU      contoh: bash setup.sh 2310123
# (MySQL aktif & database db_sipustaka sudah dibuat)
set -e
NIM="${1:-nim}"
NAME="sipustaka_api_${NIM}"
HERE="$(cd "$(dirname "$0")" && pwd)"
cd "$HERE"

composer create-project laravel/laravel "$NAME"
cd "$NAME"

composer require laravel/sanctum
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"
php "$HERE/patch_env.php"

cp -r "$HERE/overlay/." .
composer dump-autoload
php artisan optimize:clear
php artisan migrate:fresh --seed

echo ""
echo "Selesai. Jalankan: cd $NAME && php artisan serve"
echo "Base URL: http://127.0.0.1:8000/api"
echo "Akun: user1@sipustaka.test / password123"
