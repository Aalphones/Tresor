<?php

declare(strict_types=1);

use Tresor\Db\Connection;
use Tresor\Db\Migrator;
use Tresor\Util\Env;

require dirname(__DIR__) . '/app/bootstrap.php';
try {
    if (!(new Migrator(Connection::open(Env::load())))->run()) {
        fwrite(STDERR, "Migrationslauf belegt.\n");
        exit(1);
    }
    echo "Migrationen aktuell.\n";
} catch (Throwable) {
    fwrite(STDERR, "Migration fehlgeschlagen. Datenbank und Konfiguration prüfen.\n");
    exit(1);
}
