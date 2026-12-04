# AGENTS.md · Tresor

🚧 Aktive Arbeit → [STATE.md](STATE.md)

Tresor führt persönliche Sammlungen und ihre Bewertungen. Menschen arbeiten im Browser, Agenten über MCP. Lies den [Projektkontext](docs/PROJECT.md) für Umfang und Meilensteine und das [Glossar](docs/glossary.md) für Fachbegriffe.

## Code finden

Lies zuerst die [Code-Map](docs/code-map.md). Sie ordnet jedes Feature seinen Dateien und Schnittstellen zu.

| Ebene | Geplanter Stack |
|---|---|
| Backend | PHP 8.5, PDO und MySQL |
| Browser | HTML, CSS, Vanilla-JavaScript |
| Agenten | MCP mit OAuth |
| Hosting | STRATO, Deployment per WinSCP |

## Konventionen

- [PHP](docs/conventions/php.md)
- [Prüfkette](docs/conventions/linting.md)
- [Commits](docs/conventions/commits.md)

## Projektarbeit

- [Fachkonzept und Browserprototyp](docs/design/tresor-fachkonzept.md)
- [Planung](docs/planning/) und [Archiv](docs/archive/)
- [Architekturentscheidungen](docs/decisions/)
- [Projektwissen](docs/knowledge/INDEX.md) und [Projektgedächtnis](docs/memory/memory-index.md)

## Verbindliche Regeln

1. Prüfe jede Anfrage mit dem Akteur und der aktiven Sammlung. Browser und MCP verwenden dieselben fachlichen Regeln.
2. Erhalte Zugänge, Abgänge und Korrekturen im Verlauf. Wiederholte Buchungsaufrufe mit derselben Vorgangskennung dürfen den Bestand nur einmal ändern.
3. Belege Bewertungen mit Quelle und Datum. Zeige fehlende Preise als offen.
4. Halte Deployments innerhalb von `/tresor/` und `/tresor-app/`. Änderungen an der gemeinsamen Wurzel gehören zu DISPATCH. Schütze private Dateien und Laufzeitdaten im Bereich `/tresor-app/`.
