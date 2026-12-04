# Phase 3 · STRATO und WinSCP

## Kontext

Lies den [Kontrakt](README.md#kontrakt) und das [Fachkonzept](../../design/tresor-fachkonzept.md) zum gemeinsamen Webspace. GARAGE-Referenzen sind `deploy.cmd`, `deploy.env.example`, `web/.htaccess`, `app/.htaccess` und die ADRs 001 bis 003. DISPATCH verwaltet die Root-Regeln in `web-root/.htaccess` und die reservierten Pfade seines Website-Builds in `app/config.php` unter `reserved_top_level`. Die öffentlichen Endpunkte von DISPATCH, GARAGE, CardMaker und CamScanner teilen sich dieselbe Domain.

## Akzeptanzkriterien

- Der erste Upload erfolgt mit geprüftem Hostschlüssel und schreibt nur in die beiden reservierten Tresor-Ordner. Konfiguration und Laufzeitdaten liegen im gesperrten Bereich. Ein erneuter Skriptlauf führt bereits angewandte Migrationen nicht erneut aus.
- Auf der Ziel-Domain antworten `/tresor/` und `/tresor/api/health` nach der Migration mit 200 und dem erwarteten Inhalt. `/tresor-app/.env`, `/tresor-app/config.php` und `/tresor-app/migrations/001_migration_history.sql` antworten mit 403. Die zuvor erfassten Nachbar-Endpunkte werden nach dem Deploy mit ihrem Ausgangszustand verglichen.

## Checkliste

- [ ] `web/.htaccess` für Startseite, statische Assets und PHP-Brücke anlegen, `app/.htaccess` mit vollständiger HTTP-Sperre. `deploy.env.example` und `deploy.cmd` am Repo-Root anlegen. `deploy.env`, WinSCP-Verbindungsdateien und `app/storage/` ignorieren. Das Skript prüft Syntax und Hostschlüssel und erstellt die beiden Zielordner bei Bedarf. Sperre und eine harmlose Prüfdatei zuerst übertragen. Nur nach beobachtetem 403 für diese Datei folgen App-Code und Konfiguration. `app/.env.local` und `app/storage/` vom Abgleich ausnehmen. Kein löschender Abgleich im Erstdeploy. Anschließend den Migrationsendpunkt autorisiert aufrufen und öffentliche sowie gesperrte Pfade prüfen.
- [ ] Vor dem produktiven Lauf im STRATO-Kundenbereich PHP-Version und Datenbankzugang für Tresor klären. SFTP-Wurzel und die beiden Zielpfade verifizieren. DISPATCHs Reservierung für `tresor` und `tresor-app` und die Ausnahmen von Blog-spezifischen Root-Regeln separat im DISPATCH-Repository abstimmen und ausliefern. Vorhandene OAuth-Regeln sind Kontext für den späteren Meilenstein. Neue OAuth-Routen gehören zu dessen Funktionsumfang. Das Tresor-Skript fasst die Domain-Wurzel nicht an.
- [ ] Die Auslieferung nach der Freigabe für STRATO und die gemeinsame Root-Änderung durchführen. Vorher öffentliche Nachbar-Endpunkte und erwartete Inhalte für den Vergleich erfassen. Bei einem Fehler in Migration oder Pfadschutz den Lauf als fehlgeschlagen behandeln, die öffentliche Freigabe stoppen und den letzten sicheren Stand der betroffenen Tresor-Pfade herstellen. Eine eingerichtete Datenbank bleibt bestehen.
- [ ] `docs/deployment.md` mit Voraussetzungen, WinSCP-Aufruf, Reihenfolge mit DISPATCH, Statusprüfung und Wiederanlauf ergänzen. README, Code-Map und `docs/knowledge/GAPS.md` an den belegten Stand anpassen und die Pfadtrennung in `docs/decisions/002-strato-deployment.md` dokumentieren.

## Report-Back
