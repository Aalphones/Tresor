<?php

declare(strict_types=1);

use Tresor\Http\Response;

error_reporting(E_ALL);
ini_set('display_errors', '0');

spl_autoload_register(static function (string $class): void {
    $prefix = 'Tresor\\';
    if (!str_starts_with($class, $prefix)) {
        return;
    }

    $file = __DIR__ . '/src/' . str_replace('\\', '/', substr($class, strlen($prefix))) . '.php';
    if (is_file($file)) {
        require $file;
    }
});

set_error_handler(static function (int $severity, string $message, string $file, int $line): bool {
    if ((error_reporting() & $severity) === 0) {
        return false;
    }

    throw new ErrorException($message, 0, $severity, $file, $line);
});

set_exception_handler(static function (Throwable $exception): void {
    error_log('Tresor: ' . $exception::class . ' in ' . $exception->getFile() . ':' . $exception->getLine());
    Response::json(['error' => 'server_error'], 500);
});

return require __DIR__ . '/config.php';
