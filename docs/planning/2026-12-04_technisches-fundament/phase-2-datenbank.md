# Phase 2 · Datenbank und Migrationen

## Kontext

Lies den [Kontrakt](README.md#kontrakt), die [PHP-Konventionen](../../conventions/php.md) und die Routenreferenz `docs/routes.md` aus Phase 1. In GARAGE dienen `app/src/Db/{Connection,Migrator}.php`, `dev.env.example` und `docs/decisions/003-deploy-skript.md` als Vorlage für Konfiguration, PDO und Migrationsaufruf. MySQL führt implizite Commits bei DDL aus. Eine PHP-Transaktion um den ganzen Lauf kann DDL daher nicht verlässlich zurückrollen.

## Akzeptanzkriterien

- Auf einer leeren, separaten Datenbank legt der CLI-Aufruf die Migrationshistorie an. Bei Wiederholung bleiben ausgeführte Versionen unverändert. Ohne erreichbare Datenbank oder bei fehlender erwarteter Migration meldet die Statusroute 503.
- Gleichzeitige Aufrufe laufen nacheinander oder melden, dass der Migrator belegt ist. Eine erfolgreich verbuchte Version wird übersprungen. Ein Aufruf ohne oder mit falschem Deploy-Token erreicht keine Migration. CLI und HTTP melden Fehler ohne Ausgabe geheimer Werte.

## Checkliste

- [x] `dev.env.example` mit `TRESOR_DB_HOST`, `TRESOR_DB_PORT`, `TRESOR_DB_NAME`, `TRESOR_DB_USER`, `TRESOR_DB_PASSWORD` und `TRESOR_DEPLOY_TOKEN` anlegen. `app/src/Util/Env.php` lädt lokal `app/.env.local` und auf STRATO `app/.env`. Produktionswerte ohne vollständige Konfiguration ablehnen. MySQL lokal als `tresor_dev` einrichten und für STRATO eine eigene Datenbank vorsehen.
- [x] `app/src/Db/Connection.php` mit PDO, `utf8mb4`, Ausnahmen und UTC anlegen. `app/src/Db/Migrator.php` verwendet eine MySQL-Sperre mit festem, datenbankspezifischem Namen, die im Fehlerfall freigegeben wird. Die Historie hat je Version genau einen Eintrag. Jede nummerierte Datei unter `app/migrations/` enthält einen einzeln erneut ausführbaren SQL-Schritt. `001_migration_history.sql` legt `schema_migrations` mit `version` als Primärschlüssel und UTC-Zeitpunkt `applied_at` an. Die Anlage dient zugleich als Bootstrap, danach trägt der Migrator Version 001 ein, sofern sie fehlt. Erst nach erfolgreichem SQL-Schritt die Version protokollieren.
- [x] `bin/migrate.php` und `app/src/Http/Deploy/DeployController.php` an denselben Migrator anbinden. Der Controller prüft das Token vor Datenbankzugriff per `hash_equals`. Das Token kommt aus `Authorization: Bearer`; `X-Tresor-Deploy-Token` dient als Fallback, falls STRATO den Authorization-Header nicht weitergibt. Ist der primäre Header vorhanden, entscheidet allein dieser. Health nur lesend gegen die erwartete Migrationsversion prüfen.
- [x] Als Teil der Einrichtung leere Datenbank, Wiederholung, fehlende Migration und fehlendes Token prüfen. Auf einer entbehrlichen lokalen Datenbank den Zustand „Tabelle existiert, Version fehlt“ nachstellen und den Wiederanlauf belegen. README, Code-Map, Routenreferenz und `docs/models.md` ergänzen. Entscheidung in `docs/decisions/001-migrationen.md` festhalten.

## Report-Back

Lokal an MySQL 8.4 geprüft: leere Datenbank, unveränderte Historie beim zweiten Lauf, 401 bei fehlendem und falschem Token, 503 bei gehaltener Sperre und fehlender Version. Nach Wiederanlauf über die CLI meldete Health 200. PHP- und JavaScript-Syntax geprüft.
