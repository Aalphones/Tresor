# Routen · Tresor

| Methode | Pfad | Antwort |
|---|---|---|
| GET, HEAD | `/tresor/` | 200 mit statischer HTML-Startseite (HEAD ohne Inhalt). |
| GET | `/tresor/api/health` | 200 bei erreichbarer Datenbank und allen erwarteten Versionen, sonst 503. Nur lesend. |
| POST | `/tresor/api/deploy` | Migrationen ausführen. 200 bei Erfolg, 401 bei ungültigem Token, 503 bei fehlender Konfiguration, Datenbankverbindung oder belegter Sperre, 500 bei Migrationsfehler. |

`Authorization: Bearer` hat Vorrang. Nur bei fehlendem Authorization-Header gilt `X-Tresor-Deploy-Token`.

Unbekannte Pfade liefern 404. Andere Methoden für die Statusroute liefern 405 mit `Allow: GET`. Über den lokalen Server sind nur die Startseite, freigegebene statische Dateitypen aus `web/` und die API unter `/tresor/api/` erreichbar.
