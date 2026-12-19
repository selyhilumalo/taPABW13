<?php
// Dijalankan dari dalam folder project: mengatur .env ke MySQL db_sipustaka
$env = file_get_contents('.env');
$set = [
    'APP_NAME' => 'SiPustaka API',
    'DB_CONNECTION' => 'mysql',
    'DB_HOST' => '127.0.0.1',
    'DB_PORT' => '3306',
    'DB_DATABASE' => 'db_sipustaka',
    'DB_USERNAME' => 'root',
    'DB_PASSWORD' => '',
];
foreach ($set as $k => $v) {
    $line = $k.'='.(str_contains($v, ' ') ? '"'.$v.'"' : $v);
    if (preg_match('/^#?\s*'.$k.'=.*$/m', $env)) {
        $env = preg_replace('/^#?\s*'.$k.'=.*$/m', $line, $env, 1);
    } else {
        $env .= PHP_EOL.$line;
    }
}
file_put_contents('.env', $env);
echo ".env berhasil diatur ke MySQL (db_sipustaka)\n";
