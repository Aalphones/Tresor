<?php

declare(strict_types=1);

namespace Tresor\Util;

use RuntimeException;

final class Env
{
    public static function load(): array
    {
        $path = dirname(__DIR__, 2) . '/.env';
        if (in_array(PHP_SAPI, ['cli', 'cli-server'], true)) {
            $path .= '.local';
        }
        $values = is_file($path) ? parse_ini_file($path, false, INI_SCANNER_RAW) : false;
        if ($values === false) {
            throw new RuntimeException('Konfiguration fehlt.');
        }
        return $values;
    }
}
