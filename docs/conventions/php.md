# PHP-Konventionen · Tresor

| Ebene | Wahl |
|---|---|
| Sprache | PHP 8.5 mit `strict_types` |
| Datenbank | PDO und MySQL |
| Schnittstellen | Browser-API und MCP |

Verwende [PSR-12](https://www.php-fig.org/psr/psr-12/) und typisierte Parameter und Rückgabewerte. Strukturiere Fachmodule gemäß [Code-Map](../code-map.md).

## Verbindliche Regeln

1. Jede Abfrage für Sammlungsdaten prüft den Akteur und begrenzt sich auf die aktive Sammlung. Verwende vorbereitete SQL-Anweisungen.
2. Lege sammlungsbezogene Fachregeln in gemeinsame Services für Browser und MCP.
3. Speichere zusammengehörige Bestandsänderungen wie beide Seiten eines Tauschs in einer Transaktion.
