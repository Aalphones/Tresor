# Code-Map

`deploy.cmd` startet `bin/deploy.ps1`. Die Apache-Regeln liegen in `web/.htaccess`, `app/.htaccess` und für die Wartungsphase in `bin/deploy-maintenance.htaccess`.

Verwende denselben englischen Fachnamen über alle Ebenen. Beispiel für Bestand ist `inventory` im Browser und in den Schnittstellen sowie `Inventory` im PHP-Namespace.

| Feature | Browser | API | MCP | Fachlogik |
|---|---|---|---|---|
| Bestand | `web/assets/features/inventory/` | `app/src/Http/Inventory/` | `app/src/Mcp/Inventory/` | `app/src/Domain/Inventory/` |
| Katalog | `web/assets/features/catalog/` | `app/src/Http/Catalog/` | `app/src/Mcp/Catalog/` | `app/src/Domain/Catalog/` |
| Bewertung | `web/assets/features/valuation/` | `app/src/Http/Valuation/` | `app/src/Mcp/Valuation/` | `app/src/Domain/Valuation/` |

Diese Pfade sind für die Umsetzung vorgesehen. Der bestehende [Browserprototyp](design/tresor-oberflaeche.html) und seine Ressourcen liegen in `docs/design/`.

Der lokale Einstieg liegt in `dev-router.php`. `web/index.html` ist die statische Startseite. `web/index.php` bindet `app/index.php` ein, das über `app/bootstrap.php` und `app/config.php` die API startet. HTTP-Infrastruktur und Statusroute liegen unter `app/src/Http/`. Die [Routenreferenz](routes.md) beschreibt die öffentlichen Pfade.

Lege Anzeige und Bedienung beim Browser-Feature ab. Bringe Anfrage- und Antwortformate in der jeweiligen Schnittstelle unter. Lege Regeln für Bestand und Bewertung in der gemeinsamen Fachlogik ab.

`app/src/Db/` verbindet MySQL und führt die SQL-Dateien unter `app/migrations/` aus. CLI (`bin/migrate.php`) und HTTP (`app/src/Http/Deploy/`) teilen diesen Migrator. `app/src/Util/Env.php` liest die lokale oder produktive Konfiguration.
