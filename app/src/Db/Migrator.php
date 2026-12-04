<?php

declare(strict_types=1);

namespace Tresor\Db;

use PDO;
use RuntimeException;

final readonly class Migrator
{
    public function __construct(private PDO $pdo)
    {
    }

    private function files(): array
    {
        $files = [];
        foreach (glob(dirname(__DIR__, 2) . '/migrations/*.sql') ?: [] as $path) {
            if (!preg_match('/^(\d{3})_[a-z0-9_]+\.sql$/D', basename($path), $match) || isset($files[$match[1]])) {
                throw new RuntimeException('Ungültige Migrationsversion.');
            }
            $files[$match[1]] = $path;
        }
        if (!isset($files['001'])) {
            throw new RuntimeException('Bootstrap fehlt.');
        }
        return $files;
    }

    private function applied(): array
    {
        return $this->pdo->query('SELECT version FROM schema_migrations')->fetchAll(PDO::FETCH_COLUMN);
    }

    public function ready(): bool
    {
        return array_diff(array_keys($this->files()), $this->applied()) === [];
    }

    public function run(): bool
    {
        $lock = "SHA2(CONCAT('tresor-migrate:', DATABASE()), 256)";
        if ((int) $this->pdo->query("SELECT GET_LOCK($lock, 0)")->fetchColumn() !== 1) {
            return false;
        }
        try {
            $files = $this->files();
            $exists = $this->pdo->query("SELECT COUNT(*) FROM information_schema.tables WHERE table_schema = DATABASE() AND table_name = 'schema_migrations'")->fetchColumn();
            $applied = (int) $exists === 0 ? [] : $this->applied();
            foreach ($files as $version => $path) {
                if (in_array((string) $version, $applied, true)) {
                    continue;
                }
                $this->pdo->exec(file_get_contents($path));
                $insert = $this->pdo->prepare('INSERT INTO schema_migrations (version, applied_at) VALUES (?, UTC_TIMESTAMP())');
                $insert->execute([$version]);
            }
            return true;
        } finally {
            $this->pdo->query("SELECT RELEASE_LOCK($lock)");
        }
    }
}
