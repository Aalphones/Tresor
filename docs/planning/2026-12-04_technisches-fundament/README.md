# Meilenstein 1 · Technisches Fundament

Status: Freigegeben.

| Phase | Ergebnis | Komplexität | Status |
|---|---|---|---|
| [1 · Lokaler Einstieg](phase-1-lokaler-einstieg.md) | PHP-Start, Browser-Startseite, Statusroute und CI | standard | complete |
| [2 · Datenbank und Migrationen](phase-2-datenbank.md) | Separates MySQL, ein wiederholbarer Migrationslauf und ein belastbarer Status | heikel | complete |
| [3 · STRATO und WinSCP](phase-3-strato.md) | Deployment auf der gemeinsamen Domain mit geschütztem App-Bereich | heikel | pending |

## Kontrakt

`web/` wird als `/tresor/` ausgeliefert. Dort liegen Startseite, öffentliche Assets und PHP-Brücke. `app/` wird als `/tresor-app/` ausgeliefert. Dort liegen PHP-Quellen, Konfiguration, Migrationen und Laufzeitdaten. HTTP-Zugriff auf den gesamten App-Bereich ist gesperrt. Die Domain-Wurzel und alle Nachbarpfade bleiben in der Zuständigkeit ihrer jeweiligen Projekte. Das lokale Routing verwendet denselben öffentlichen Basispfad `/tresor/`.

| Aufruf | Verhalten |
|---|---|
| `GET /tresor/` | 200 mit einer statischen Tresor-Startseite. |
| `GET /tresor/api/health` | 200 mit `{"status":"ok"}`, sobald die konfigurierte Datenbank erreichbar und das erwartete Schema eingerichtet ist. Bis dahin ab Phase 2 503 mit `{"status":"unavailable"}`. |
| `POST /tresor/api/deploy` | Nur mit gültigem deploymentspezifischem Token. 200 mit `{"status":"ok"}` nach erfolgreichem Migrationslauf, 401 ohne gültiges Token, 503 bei fehlender Konfiguration oder vorübergehend blockiertem Migrationslauf, 500 bei fehlgeschlagener Migration. |

Fehlerantworten enthalten weder Zugangsdaten noch Pfade, interne Datenbanknamen oder Ausnahme-Details. `bin/migrate.php` und der Deploy-Endpunkt verwenden denselben Migrator. Die Deploy-Konfiguration umfasst zwei fest vorgegebene Upload-Ziele und einen separat geprüften SSH-Hostschlüssel.

## Finale Akzeptanzkriterien

1. Tresor startet lokal aus einer frischen Arbeitskopie mit PHP 8.5 und eigener MySQL-Datenbank. Der dokumentierte Startpfad funktioniert mit lokalen Konfigurationsvorlagen und belässt den vorhandenen Prototyp unter `docs/design/`.
2. Eine leere Tresor-Datenbank kann eingerichtet werden. Ein zweiter Lauf überspringt protokollierte Migrationen. Unzulässige oder fehlgeschlagene Läufe enden nachvollziehbar, ohne eine nicht abgeschlossene Migration als erledigt zu verbuchen. Die einzige Tabelle dieses Meilensteins dient der Migrationshistorie.
3. Das WinSCP-Deployment erreicht `https://quantum-canvas.de/tresor/`. Startseite und Statusroute antworten mit 200, die geschützten Prüfpfade mit 403, und die vorher erfassten Nachbar-Endpunkte behalten ihr erwartetes Verhalten. Prod verwendet eine eigene Tresor-Datenbank. Zugangsdaten und Laufzeitdaten sind von Git und öffentlichem Zugriff ausgeschlossen.
4. CI umfasst die Syntaxprüfung des neuen PHP-Codes und der vorhandenen JavaScript-Dateien. README, Code-Map, Routenreferenz und Deployment-Doku beschreiben die normalen Einstiege und Betriebsprüfungen.

## Umfang und Entscheidungen

Konten, OAuth/MCP, Sammlungsdaten, Preisimporte und die Überführung des Prototyps in eine Fachoberfläche folgen in den fachlichen Meilensteinen. Die Startseite in Phase 1 dient ausschließlich als sichtbarer technischer Einstieg. Der [Projektkontext](../../PROJECT.md) setzt die Quellenprüfung als Meilenstein 2.

Das GARAGE-Muster mit zwei Unterordnern passt zu den bereits festgelegten Tresor-Pfaden und zur gemeinsam genutzten Domain. Eine eigene Domain mit separatem Webroot wäre eine Alternative mit weniger gemeinsamer Routing-Konfiguration, erfordert aber eine andere Hosting- und URL-Entscheidung.

Von mir gesetzte Details sind der lokale Port 8082 zur Trennung von GARAGE und DISPATCH, die Datenbankbezeichnung `tresor_dev` sowie eine reine, statische Startseite ohne Beispieldaten. Die reservierten ADR-Nummern 001 und 002 dokumentieren Datenbankmigration und Deployment.

## Offene Nachweise

- **STRATO-Zugang und Tarif.** Die PHP-Version und die Erweiterung `pdo_mysql` für die Tresor-Pfade sowie der eigene MySQL-Zugang müssen im STRATO-Kundenbereich und über die Statusroute belegt werden. Eine fehlende Berechtigung blockiert die Inbetriebnahme.
- **Gemeinsamer Webroot.** Vor dem ersten Upload die tatsächliche SFTP-Wurzel, die beiden Zielordner und die DISPATCH-Regeln anhand der aktiven Konfiguration prüfen. Lokale Regeln oder ein generischer erfolgreicher HTTP-Status reichen für die Abnahme nicht aus.
- **Unterbrochener Migrationslauf.** Phase 2 grenzt die Wiederholung auf einzeln erneut ausführbare DDL-Schritte ein und prüft das Verhalten bei Abbruch vor dem Eintrag in die Migrationshistorie.

## Summary

## Files touched

## Commits

## Deviations from plan

## Follow-ups
