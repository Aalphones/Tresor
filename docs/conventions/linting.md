# Prüfkette · Tresor

| Ebene | Wahl |
|---|---|
| PHP | `php -l` mit PHP 8.5 |
| JavaScript | `node --check` mit Node.js 26.4.0 |
| CI | GitHub Actions |

## Verbindliche Regeln

1. Der Workflow prüft bei Pull Requests und Pushes auf den Standardbranch alle eingecheckten PHP-Dateien, die JavaScript-Dateien des Browserprototyps und JavaScript unter `web/`. Syntaxfehler lassen den Job fehlschlagen.
2. Aktualisiere die Prüfkette bei einer Änderung des unterstützten Stacks.
