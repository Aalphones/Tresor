# Tresor

Tresor erfasst persönliche Sammlungen und zeigt ihren geschätzten Wert, die Preisquellen und offene Bewertungen. Der Browserprototyp zeigt die geplante Oberfläche mit Beispieldaten.

## Prototyp öffnen

Öffne nach dem Klonen [tresor-oberflaeche.html](docs/design/tresor-oberflaeche.html) im Browser. Der benachbarte Ordner `_tresor` enthält die benötigten Ressourcen. Für den Prototyp brauchst du weder PHP noch MySQL.

Im Bereich Actions auf GitHub findest du die Syntaxprüfung. [AGENTS.md](AGENTS.md) führt in die Projektdokumentation.

## Lokal starten

Für den Produktivbetrieb gilt die [Deployment-Anleitung](docs/deployment.md).

Voraussetzungen sind PHP 8.5 mit `pdo_mysql` und eine eigene MySQL-Datenbank. Lege lokal `tresor_dev` und einen nur dafür berechtigten Nutzer an. Kopiere `dev.env.example` nach `app/.env.local`, trage Port, Anmeldedaten und ein separat generiertes Deploy-Token ein und führe `php bin/migrate.php` aus. Starte im Repository-Ordner den Entwicklungsserver mit `php -S 127.0.0.1:8082 dev-router.php`.

Die Startseite ist unter [127.0.0.1:8082/tresor/](http://127.0.0.1:8082/tresor/) erreichbar. Die [Statusroute](http://127.0.0.1:8082/tresor/api/health) prüft die Migrationshistorie. Die [Routenreferenz](docs/routes.md) beschreibt die Antworten.
