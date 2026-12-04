# Tresor · Projektkontext

## Ziel und Vision

Tresor erfasst persönliche Sammlungen für Menschen, die Bestand und Wert im Browser überblicken und Änderungen auch per ChatGPT oder Claude buchen wollen. Die Übersicht zeigt, welche Stücke bewertet sind und wie aktuell ihre Preise sind. Ausgangspunkt sind EUR und der europäische Markt.

## Umfang

- Lorcana, Pokémon, LEGO, Edelmetallmünzen, Technik, Autogramme und weitere Einzelstücke.
- Katalog, Bestandspositionen, Kaufpreise, eigene Fotos, Abgänge, Korrekturen und Prüfqueue.
- Datierte Bewertungen und Preisverläufe mit Quelle sowie Suche, Filter und Summen.
- Persönliche Konten und Einladungen mit Rollen pro Sammlung. Agenten arbeiten über MCP mit OAuth. Das [Fachkonzept](design/tresor-fachkonzept.md) definiert den fachlichen Abnahmeumfang.

## Nicht-Ziele

- Ein Scanner im ersten nutzbaren Schnitt. Er folgt nach Erprobung auf echten Geräten.
- Automatische Preise für Quellen ohne nachgewiesenen Zugang und passende Vergleichsdaten.

## Stack

| Ebene | Wahl |
|---|---|
| Backend | PHP 8.5 nach GARAGE-Vorbild |
| Datenbank | MySQL über PDO |
| Oberfläche | HTML, CSS und Vanilla-JavaScript |
| Agenten | MCP mit OAuth und derselben Fachlogik wie die Browser-API |
| Hosting | STRATO Shared Hosting, Upload mit WinSCP |

## Rahmenbedingungen

Die Ziele sind `/tresor/` für Oberfläche, API und MCP sowie `/tresor-app/` für geschützten Code, Zugangsdaten und private Bilder. DISPATCH verwaltet die gemeinsame Wurzel. Die Reservierung der Pfade und das OAuth-Routing müssen vor der Inbetriebnahme mit DISPATCH abgestimmt sein.

## Meilensteine

1. Das technische Grundgerüst lokal und auf STRATO betreiben. PHP-Einstieg, Browser-Startseite, MySQL, Migrationen, CI und WinSCP-Deployment nach GARAGE-Vorbild einrichten.
2. Preise und Metadaten anhand normaler und Foil-Karten und neuer und gebrauchter LEGO-Sets prüfen.
3. Eine Sammlung mit vollständigen Buchungsabläufen über MCP und Browser nutzbar machen. Lorcana-Katalog und nachweislich nutzbare Preisquellen anbinden.
4. Den Scanner auf Geräten erproben und weitere Bewertungsquellen schrittweise ergänzen.

## Offene Fragen

Die offenen Integrationen und Plattformprüfungen stehen in der [Lückenliste](knowledge/GAPS.md).
