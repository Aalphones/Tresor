# Routen · Tresor

| Methode | Pfad | Antwort |
|---|---|---|
| GET, HEAD | `/tresor/` | 200 mit statischer HTML-Startseite (HEAD ohne Inhalt). |
| GET | `/tresor/api/health` | 200 mit `{"status":"ok"}`. Prüft in Phase 1 den PHP-Einstieg. |

Unbekannte Pfade liefern 404. Andere Methoden für die Statusroute liefern 405 mit `Allow: GET`. Über den lokalen Server sind nur die Startseite, freigegebene statische Dateitypen aus `web/` und die API unter `/tresor/api/` erreichbar.
