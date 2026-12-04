# Phase 1 · Lokaler Einstieg

## Kontext

Lies den [Kontrakt](README.md#kontrakt), den [Projektkontext](../../PROJECT.md), die [Code-Map](../../code-map.md) und die [PHP-Konventionen](../../conventions/php.md). Als Referenz dienen in GARAGE `dev-router.php`, `web/index.php`, `app/bootstrap.php`, `app/config.php`, `app/index.php` und `app/src/Http/{Router,Request,Response}.php`. Die Brücke trennt den öffentlichen Webpfad vom Anwendungscode. Der Bootstrap lädt Namespaces und Konfiguration und hält Fehlerdetails aus HTTP-Antworten.

## Akzeptanzkriterien

- Der dokumentierte lokale Start zeigt eine statische Seite mit dem Titel und der Überschrift „Tresor“ sowie einem Satz zum Zweck. Das Fachdesign bleibt in seinem vorhandenen Prototyp.
- `GET /tresor/api/health` bestätigt das PHP-Routing mit 200 gemäß Kontrakt. Unbekannte Routen liefern 404, unzulässige Methoden für die Statusroute 405. Private App-Dateien sind über den lokalen Router nicht auslieferbar.
- PHP-Syntaxprüfung in CI umfasst alle versionierten PHP-Dateien. Die JavaScript-Prüfung deckt den Prototyp und spätere Dateien unter `web/` ab.

## Checkliste

- [x] `dev-router.php` am Repo-Root für `/tresor/` anlegen. Nur reguläre, aufgelöste Dateien innerhalb von `web/` ausliefern. `web/index.html` ist die Startseite, alle API-Anfragen gehen an `web/index.php` und von dort an `app/index.php`.
- [x] In `app/bootstrap.php` den Namespace `Tresor\\` auf `app/src/` abbilden und die Fehlerbehandlung laden. `app/config.php` liefert Basispfad und Einstellungen. `Request`, `Response` und `Router` unter `app/src/Http/` implementieren und `HealthController` unter `app/src/Http/Health/` anbinden. Die Statusroute bestätigt in dieser Phase die Runtime. Phase 2 ergänzt den Datenbankstatus.
- [x] `.github/workflows/ci.yml` um den JS-Pfad unter `web/` ergänzen. README mit Voraussetzungen und `php -S 127.0.0.1:8082 dev-router.php` aktualisieren, Code-Map ergänzen und `docs/routes.md` anlegen.

## Report-Back

Status: complete. PHP 8.5.12 hat neun PHP-Dateien geprüft, Node.js 26.4.0 drei JavaScript-Dateien. Die HTTP-Antworten wurden am Code abgeglichen. Der erste GitHub-Actions-Lauf steht aus.
