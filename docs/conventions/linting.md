# Prüfkette · Tresor

| Ebene | Wahl |
|---|---|
| PHP | `php -l` mit PHP 8.5 |
| Prototyp | `node --check` mit Node.js 26.4.0 |
| CI | GitHub Actions |

## Verbindliche Regeln

1. Der Workflow prüft bei Pull Requests und Pushes auf den Standardbranch alle eingecheckten PHP-Dateien und die Skripte des Browserprototyps. Syntaxfehler lassen den Job fehlschlagen.
2. Aktualisiere die Prüfkette bei einer Änderung des unterstützten Stacks.
