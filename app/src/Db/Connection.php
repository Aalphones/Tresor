<?php

declare(strict_types=1);

namespace Tresor\Db;

use PDO;
use RuntimeException;

final class Connection
{
    public static function open(array $config): PDO
    {
        foreach (['HOST', 'PORT', 'NAME', 'USER', 'PASSWORD'] as $field) {
            if (($config['TRESOR_DB_' . $field] ?? '') === '') {
                throw new RuntimeException('Datenbankkonfiguration fehlt.');
            }
        }
        $host = $config['TRESOR_DB_HOST'];
        $name = $config['TRESOR_DB_NAME'];
        $port = filter_var($config['TRESOR_DB_PORT'], FILTER_VALIDATE_INT);
        if (str_contains($host . $name, ';') || !$port || $port < 1 || $port > 65535) {
            throw new RuntimeException('Datenbankkonfiguration ungültig.');
        }
        $pdo = new PDO("mysql:host=$host;port=$port;dbname=$name;charset=utf8mb4", $config['TRESOR_DB_USER'], $config['TRESOR_DB_PASSWORD'], [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_EMULATE_PREPARES => false,
            \Pdo\Mysql::ATTR_MULTI_STATEMENTS => false,
        ]);
        $pdo->exec("SET time_zone = '+00:00'");
        return $pdo;
    }
}
