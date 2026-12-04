# Tresor · Fachkonzept für die persönliche Sammlung

**Ziel:** Beim Öffnen sieht man, was die Sammlung nach den verfügbaren Vergleichspreisen wert ist, wie aktuell diese Preise sind und welche Stücke noch eine Bewertung brauchen. Zum Erfassen reicht ein Satz an ChatGPT oder Claude. „Tresor“ ist der Arbeitsname. Als Ausgangspunkt sind EUR und der europäische Markt vorgesehen.

## Ein Rundgang

„Ich habe zwei gleiche deutsche Lorcana-Karten aus einem Booster gezogen.“ Der Agent sucht anhand von Set, Nummer oder Foto die passende Ausgabe. Stimmen mehrere Drucke überein, zeigt er die Kandidaten mit ihren Unterscheidungsmerkmalen. Nach der Auswahl legt er zwei Exemplare ohne Kaufpreis an. Beim Einbuchen sucht Tresor einen passenden Stückwert. Der erste Treffer setzt den Startpreis dieser Position. Ergibt die Suche zunächst keinen Preis, setzt der erste erfolgreiche Preisimport ihn später.

Ein LEGO-Set kann gleichzeitig originalversiegelt und gebraucht im Regal stehen. Beide Positionen teilen Katalogdaten, Reihe und Erscheinungsdatum. Jede hat einen eigenen Zustand, Kaufpreis und Vergleichspreis. Ein eigenes Foto gehört zum jeweiligen Bestand.

## Was gespeichert wird

| Ebene | Inhalt |
|---|---|
| Katalogartikel und Ausgabe | Kategorie, Titel, stabile Kennung, Variantenmerkmale und externe Produkt-IDs je Anbieter. Auch ein Einzelstück ohne Katalogtreffer ist erfassbar. |
| Bestand | Sammlung, genaue Ausgabe, Menge, Zustand, Einbuchdatum, optionales Kaufdatum, optionaler Kaufpreis pro Stück und erster ermittelter Stückwert mit Quelle und Bewertungsdatum, eigene Fotos und Notizen. Käufe mit anderem Preis oder Zustand bleiben getrennt. |
| Preisbeobachtung | Ausgabe, abgedeckter Zustand, Region, Währung, Preisart, Betrag, Quelle, Datenstand und Abrufzeit. Eine manuelle Schätzung bekommt Datum und Begründung. |

Der geschätzte Bestandswert ist die Summe aus Menge × geeignetem Stückwert. Daneben steht die Abdeckung, etwa „18 von 24 Exemplaren bewertet“. Ein fehlender Preis bleibt offen. Eine veraltete Bewertung zeigt ihren letzten Stand. Der Verlauf unterscheidet einen Neukauf von einer Preisänderung bei gleicher Stückzahl.

**Startpreis je Bestandsposition.** Für alle Kategorien gilt dieselbe Reihenfolge. Ein manuell eingetragener Kaufpreis pro Stück hat Vorrang, auch bei ausdrücklich eingetragenen 0 €. Fehlt er, übernimmt Tresor den ersten passenden Wert, den es beim oder nach dem Einbuchen für diese Position ermittelt. Quelle und Bewertungsdatum bleiben am Einbuchpreis erhalten. Weitere Abrufe ändern nur den aktuellen Wert. Wird später ein Kaufpreis ergänzt, dient dieser ab dann als Vergleichsbasis. Der ursprüngliche Einbuchpreis bleibt nachvollziehbar.

**Wertentwicklung.** Je Position gilt Menge × (aktueller Stückwert − Startpreis). Für die prozentuale Gesamtentwicklung zählt die Summe dieser Differenzen geteilt durch die Summe der zugehörigen Startwerte × 100. Einbezogen werden nur Positionen mit beiden Werten. Bei einer Startsumme von 0 € bleibt die Prozentangabe offen. Die Detailansicht kennzeichnet die Basis als „Kaufpreis“ oder „Einbuchpreis“. Bei einer Boosterkarte mit erstem Marktwert 10 € und späterem Wert 12 € zeigt sie +2 € (+20 %) seit der ersten Bewertung. Wird ein Kaufpreis von 8 € nachgetragen, zeigt sie +4 € (+50 %) gegenüber dem Kauf.

## Abgänge und Korrekturen

„Ich habe eine meiner drei Karten verkauft, für 18 € mit 2 € Gebühren.“ Tresor bucht einen Abgang für ein Exemplar der gewählten Position. Zwei bleiben im Bestand. Der Verlauf zeigt Datum, Menge, Anlass, optionalen Gesamterlös und Gebühren des Verkaufs. Sind alle Beträge bekannt, weist Tresor den Nettoerlös und die Differenz zur anteiligen Startbasis des abgegebenen Exemplars aus. Bei einem Einbuchpreis heißt diese Differenz „gegenüber Einbuchung“. Unbekannte Erlöse oder Gebühren bleiben offen.

Verkauf, Tausch und Geschenk sind mögliche Abgangsgründe. Ein Tausch kann Abgang und Zugang in einem gemeinsamen Vorgang buchen. Beide Seiten werden zusammen gespeichert. Geschenke und Tausche erzeugen keinen fiktiven Verkaufspreis. Ein Abgang darf die verfügbare Menge nicht überschreiten. Bei mehreren passenden Käufen mit unterschiedlicher Startbasis wählt der Nutzer im Gespräch das betroffene Los. Vollständig abgegebene Positionen bleiben im Verlauf und scheiden aus dem aktuellen Bestandswert aus.

„Eine der beiden Karten ist doch keine Foil.“ Der Agent korrigiert nur die gewählte Teilmenge. Ein echter Kaufpreis bleibt erhalten. Beruhte der Einbuchpreis auf der falschen Ausgabe, bleibt die alte Zuordnung im Änderungsverlauf sichtbar. Für die richtige Ausgabe wird möglichst ein belegter Preis zum ursprünglichen Bewertungsdatum verwendet. Fehlt dieser, kommt die Basis zur Klärung. Ein irrtümlicher Abgang lässt sich per Gegenbuchung berichtigen.

## Woher die Werte kommen

| Bereich | Geplanter erster Weg | Wo die Aussage endet |
|---|---|---|
| Pokémon und Lorcana | Produktkatalog und täglichen Price Guide von Cardmarket über Produkt-ID verbinden. Für jede Ausgabe einen passenden Preisindikator und, soweit vorhanden, den passenden Finish-Wert auswählen. | Ein über Sprachen oder Zustände aggregierter Preis wird als Richtwert mit seiner tatsächlichen Abdeckung beschriftet. Fehlt der Preis für die konkrete Druckvariante, bleibt ihr Wert offen. |
| LEGO | Für neue und gebrauchte Sets getrennt den BrickLink-Verkaufsdurchschnitt der letzten sechs Monate prüfen. brickmerge als zusätzliche Quelle für aktuelle Händlerangebote vorsehen, sobald Feed-Zugang und Nutzung geklärt sind. | Angebot, UVP und erzielter Verkaufspreis erhalten eigene Bezeichnungen. BrickLink weist seine API-Preise ohne MwSt. aus. Unvollständige Sets brauchen einen passenden Vergleich oder eine eigene Schätzung. |
| Gold- und Silbermünzen | Feingewicht in Gramm × datierter Metallkurs in EUR je Gramm. Bei einem Kurs je Feinunze zuerst die Einheit umrechnen. | Der Materialwert bleibt separat sichtbar. Ein belegter Sammlerwert kann als Bewertung gewählt werden. Beide Werte werden nie addiert. Kursanbieter und Nutzungsrechte sind offen. |
| Technik | Modell, Ausstattung, Generation, Zubehör und Zustand erfassen. Für den Start einen datierten Vergleichsverkauf oder eigenen Schätzwert hinterlegen. | Spätere Automatik braucht vergleichbare Geräte, etwa dieselbe Konsolenrevision und denselben Lieferumfang. |
| Autogramme und weitere Einzelstücke | Person, Motiv, Anlass, Echtheitsnachweis und datierte Vergleichsbewertung erfassen. | Bei fehlendem Vergleich bleibt das Stück vollständig suchbar und als unbewertet sichtbar. |

Cardmarket dokumentiert den täglichen Preisdownload und einen separat aktualisierten Katalog. BrickLink dokumentiert Verkaufshistorie, Angebotsstatistik und Zustandsfilter. Vor der Integration je Anbieter Abrufrecht, Quoten, Bildrechte und erlaubte Speicherdauer für die Historie klären. Der Zugang zu brickmerge ist offen. [Cardmarket-Downloads](https://news.cardmarket.com/en/Lorcana/were-making-the-price-guide-and-product-catalogue-available-for-download) · [BrickLink Price Guide](https://static.bricklink.com/alpha/default/api_wiki.html)

Ein geplanter Import lädt gemeinsame Daten einmal pro Quelle, ordnet sie den beobachteten Varianten zu und aktualisiert alle betroffenen Sammlungen. Wiederholte Läufe erzeugen keine doppelten Beobachtungen. Erst nach vollständiger Prüfung wird ein neuer Datenstand sichtbar. Bei Ausfall bleiben der letzte gültige Wert und sein Datum erhalten. Eine Historie wird nur im erlaubten Umfang geführt. Bei einem Quellenwechsel markiert der Verlauf den Methodenwechsel.

## Oberfläche und Filter

Der interaktive Entwurf lässt sich direkt im Browser öffnen. HTML-Datei und Ressourcenordner `_tresor` gehören zusammen. [Tresor-Mockup öffnen](./tresor-oberflaeche.html)

Die Startseite zeigt geschätzten Gesamtwert, Bewertungsabdeckung und Wertänderung für den Bestand mit Startpreis und aktuellem Wert. Direkt darunter stehen Suche, Kategorieauswahl und die nach Wert, Name oder Preisstand sortierbare Bestandsliste. Eine Zeile zeigt Titel, unterscheidende Variante, Menge und Wert. Auf dem Handy öffnen sich weitere Filter in einem ausklappbaren Bereich. Aktive Filter bleiben als einzeln entfernbare Auswahl sichtbar.

| Auswahl | Zusätzliche Filter |
|---|---|
| Alle | Volltext und exakte Nummer, Zustand, Wertspanne, Startpreis aus Kauf oder Einbuchung, Startpreis ausstehend, ohne Bewertung, Preisstand |
| Karten | Spiel → Set → Kartennummer, Seltenheit, Sprache, Finish und Druckvariante |
| LEGO | Setnummer, Themenreihe, versiegelt/geöffnet/gebraucht, Vollständigkeit, Release-Zeitraum, EOL-Zeitraum und EOL-Status einschließlich unbekannt. Prognosen tragen Quelle und Kennzeichnung. |
| Münzen | Metall, Feingewicht, Jahrgang, Prägestätte, Erhaltung |
| Technik und Autogramme | Gerätetyp, Plattform, Modell und Generation bzw. Person, Anlass und Echtheitsnachweis |

Beispiel: „Lorcana“ öffnet Set und Seltenheit. Nach Wahl eines Sets und „Legendär“ enthält die Liste nur passende eigene Karten. Die Detailansicht zeigt Fotos, Ausgabe, Kauf, Preisquelle, Preisart, Stand und Verlauf. Ein optionaler Infohinweis erklärt, welche Positionen und Startpreise in die Wertentwicklung einfließen. Ein Anbieterbild dient, soweit erlaubt, als Katalogbild. Ein eigenes Foto kann es in der Bestandsansicht ersetzen. Ohne Bild funktioniert derselbe Ablauf.

## Lorcana-Katalog, Fehlkarten und Wunschliste

Tresor führt einen vollständigen Lorcana-Katalog unabhängig davon, welche Karten jemand besitzt. Er umfasst veröffentlichte Sets, Promos, Sonderdrucke und Nachdrucke. Jede Ausgabe bekommt eine stabile Kennung, Set, Sammlernummer, Name, Seltenheit, Typ, Tintenfarbe, Kosten, Kartentext, verfügbare Sprachen und Finishes sowie ein Vorschaubild. Spielwerte wie Stärke, Willenskraft und Legendenwert erscheinen, wo sie zur Karte gehören. Druck, Sprache und Finish bleiben für die Bestands- und Preiszuordnung unterscheidbar.

Als Importkandidat bietet LorcanaJSON Set- und Gesamtkataloge sowie Metadaten zum Änderungsstand an. Vor der Quellenwahl Abdeckung je Set, Promos, Übersetzungen und Varianten abgleichen und die erlaubte Verwendung der Vorschaubilder klären. Der Import aktualisiert vorhandene Ausgaben unter stabilen IDs und bewahrt Besitz- und Wunschverknüpfungen. Abweichungen zur veröffentlichten Setliste und fehlende Bilder werden als Kataloglücken ausgewiesen. [LorcanaJSON](https://lorcanajson.org/)

Der Schalter **„Auch fehlende zeigen“** ist beim Öffnen aus. Eingeschaltet erweitert er dieselbe gefilterte Trefferliste um passende Katalogausgaben ohne eigenen Bestand. Set, Seltenheit und Suchtext bleiben erhalten. Ohne Sprach- oder Finishfilter zählt jedes passende Exemplar desselben Drucks als vorhanden. Mit Filter zählt nur die gewählte Ausprägung. Der Schalter erweitert die Liste, während die Wertanzeige weiterhin ausschließlich den eigenen Bestand summiert.

Die **Wunschliste** ist als optionale Erweiterung vorgesehen. Einzelne Ausgaben lassen sich im Gespräch vormerken, filtern und wieder entfernen. Auch fehlende Karten ohne Wunsch bleiben auffindbar. Wünsche erzeugen weder Bestand noch Einbuchpreis.

## Prüfqueue nach GARAGE-Vorbild

Die Sammlung hat einen gemeinsamen Eingang für ungeklärte Fälle. Ein Scan mit mehreren möglichen Drucken, ein Angebot für ein vollständiges Set bei unvollständigem Bestand oder eine Korrektur mit unklarer Preisbasis erzeugt einen Fall. Jeder Fall zeigt betroffene Position oder Erfassung, Grund, Belege, mögliche Entscheidungen und Status. Derselbe ungelöste Konflikt bleibt bei weiteren Importen ein einziger Fall. Ein zweifelhafter neuer Preis ersetzt keinen bestätigten Wert.

„Zeig mir die offenen Fälle, zuerst die LEGO-Sets.“ Der Agent kann Fälle suchen, Details samt Belegen vorlegen, eine Variante bestätigen, einen Vergleich verwerfen, fehlende Angaben ergänzen und den Fall abschließen oder wieder öffnen. Entscheidung und Begründung bleiben mit der Änderung verknüpft. Die Übersicht zeigt die Anzahl offener Fälle. Jede Entscheidung ist direkt aus dem Gespräch möglich.

## Kamera im Browser

**Ja.** Die HTTPS-Webapp kann nach Freigabe auf die Rückkamera zugreifen. ONNX Runtime Web führt geeignete Modelle auf dem Gerät aus. WebAssembly ist der Basispfad, WebGPU eine optionale Beschleunigung. TCG Library beschreibt lokale Erkennung und eine manuelle Auswahl bei gleichem Artwork. Welches konkrete Modell der Dienst einsetzt, ist damit offen. [Kamerazugriff](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia) · [ONNX Runtime Web](https://onnxruntime.ai/docs/get-started/with-javascript/web.html) · [TCG Library zum Scanablauf](https://tcglibrary.app/guide/scan-pokemon-cards)

1. **Karte:** Karte im Bild finden und entzerren, Setkennung, Nummer und Namen per OCR lesen. Den Suchraum im Katalog eingrenzen. Bei Bedarf das Motiv über ein geeignetes Bildmodell mit freigegebenen Referenzbildern vergleichen.
2. **LEGO:** Auf Karton oder Anleitung zuerst Setnummer per OCR lesen, auf der Verpackung alternativ den Barcode zuordnen. Ein aufgebautes Set ohne Kennung ist eine eigene, schwierigere Erkennungsaufgabe. Für den ersten Scanner ist dafür die manuelle Suche vorgesehen.
3. **Bestätigen:** Kandidaten mit Set, Nummer und Motiv zeigen. Bei identischem Motiv Finish, Sprache und Variante auswählen. Erst die bestätigte Menge buchen. Dieselbe Karte vor der laufenden Kamera erzeugt keine weiteren Einträge. Kameraverweigerung, unscharfer Text und fehlende Referenzen führen zur Fotoauswahl oder Suche.
4. **Bild behalten:** Kamerabilder lokal verarbeiten und verwerfen. Ein Upload erfolgt erst über „Als eigenes Foto speichern“. Modelle und benötigte Referenzdaten beim ersten Scan laden, damit die Bestandsübersicht schnell öffnet.

Die ONNX-Laufzeit allein erkennt keine Sammelkarte. Für einen Prototyp zuerst OCR mit Katalogsuche auf eigenen Karten und LEGO-Kartons ausprobieren. Erst bei belegten Lücken einen Bildvergleich ergänzen. Auf dem tatsächlichen Handy Ladezeit, Zeit bis zum Vorschlag und falsche eindeutige Treffer erfassen, auch bei Hüllen, Glanz und Reprints. Das entscheidet, wie weit der Live-Modus trägt.

## MCP First als verbindliches Abnahmekriterium

Jede fachliche Operation muss vollständig über MCP möglich sein, einschließlich aller später hinzugefügten Funktionen. Ein berechtigter Nutzer kann die Sammlung nach der Anmeldung allein im Gespräch verwalten. Die Oberfläche dient der schnellen Übersicht und als optionaler Bedienweg. Ein Foto kann auch aus dem Chat kommen. Für Kameraaufnahmen im Browser bleibt die lokale Gerätefreigabe erforderlich.

| Bereich | Über MCP vollständig bedienbar |
|---|---|
| Bestand und Verlauf | Einzeln und stapelweise einbuchen, Teilmengen korrigieren, verkaufen, verschenken, tauschen, Buchungen berichtigen und Historie lesen |
| Bewertung und Medien | Kaufpreise ergänzen und korrigieren, Preisbasis und Quelle einsehen, Schätzwerte pflegen, erlaubte Aktualisierungen anstoßen, eigene Fotos hinzufügen, auswählen und entfernen |
| Katalog und Suche | Kartendetails und Vorschauen abrufen, nach sämtlichen UI-Filtern suchen, fehlende Ausgaben zuschalten, Importe mit passenden Rechten starten und den Status lesen |
| Wunschliste und Prüfqueue | Wünsche setzen und entfernen, Fälle eröffnen, auflisten, prüfen, entscheiden und wieder öffnen |
| Auswertung | Bestand, Abdeckung, Wertentwicklung, Abgänge und offene Bewertungen für dieselben Filter wie im Browser abfragen |

Eine Funktion gilt erst als fertig, wenn ein MCP-Client die erforderlichen IDs selbst ermitteln, die Aktion ausführen und das Ergebnis abfragen kann. Das gilt ausdrücklich auch für Korrekturen und die Entscheidung über Prüffälle. Rückfragen und Bestätigungen erfolgen im Chat. Wiederholte Änderungsaufrufe mit derselben Vorgangskennung haben genau eine Wirkung.

## Konten, Anmeldung und Passwortwechsel

Tresor verwaltet persönliche Konten und Sammlungen nach dem GARAGE-Vorbild. Eine Einladung verbindet ein Konto mit einer Sammlung und ihrer Rolle. Eine Person kann in mehreren Sammlungen unterschiedliche Rechte haben. Der Server prüft jede Anfrage für die aktive Sammlung und den Akteur. Persönliche MCP-Schlüssel lassen sich im Kontomenü erstellen und widerrufen. Nur bei der Erstellung erscheint der vollständige Schlüssel.

Die Anmeldung steht als zentriertes Formular auf einer eigenen Seite. Unter **Konto → Einstellungen → Passwort ändern** gibt der angemeldete Nutzer sein aktuelles Passwort ein und bestätigt das neue Passwort durch Wiederholung. Der Server prüft die Angaben, speichert ausschließlich den neuen Passwort-Hash und bestätigt die Änderung. Bei einem Fehler gilt das bisherige Passwort weiter. Passwortfelder und Protokolle enthalten nach Abschluss kein Klartextpasswort. Ein Agent kann den persönlichen Änderungsdialog über MCP anstoßen. Die vertrauliche Eingabe erfolgt direkt beim Konto.

## Objektdetails und Preisverlauf

Die Dialoge richten ihr Raster nach dem verfügbaren Platz und den sichtbaren Feldern aus. Auf breiten Bildschirmen stehen Bild, vorhandene Fachdaten und Bestandsangaben nebeneinander. Fehlen eigene Fachdaten, rücken die Bestandsangaben direkt neben das Bild. Auf schmalen Bildschirmen folgen die Abschnitte untereinander. Die sechs LEGO-Setdaten bilden zwei Spalten mit drei Zeilen, auch beim Bearbeiten. In Buchungs-, Filter- und Kontodialogen richtet sich die Zahl der nebeneinander sichtbaren Felder nach ihrer Mindestbreite.

Der Reiter **Bewertung** zeigt den datierten Verlauf des Stückpreises der konkreten Position einschließlich Variante und Zustand. Quelle, Datum und Betrag sind je Beobachtung ablesbar. Eine einzelne Beobachtung erscheint als Punkt. Bei fehlenden Werten zeigt die Oberfläche den offenen Bewertungsstand. Änderungen der Stückzahl beeinflussen den Stückpreisverlauf nicht.

Der Stift schaltet die sichtbaren Angaben an Ort und Stelle zur Bearbeitung frei. Speichern aktualisiert die Position und protokolliert die Korrektur mit Akteur. Abbrechen verwirft den Entwurf. Eine manuelle Neubewertung wird mit Quelle und Datum im Preisverlauf sichtbar.

## Hosting und gemeinsamer Webspace

Ein eigenständiges PHP-/MySQL-Backend nach GARAGE-Vorbild bedient Browser und MCP mit denselben Bestands- und Bewertungsregeln. OAuth verbindet ChatGPT und Claude mit der jeweiligen Sammlung. Leserechte, Bestandsänderungen und technische Administration bleiben getrennt. Der Agent kann Katalog und Bestand mit denselben Filtern wie im Browser durchsuchen, Exemplare einzeln oder stapelweise buchen, korrigieren, Fotos zuordnen und Preisquellen sowie Verlauf abfragen. Jede Buchung liefert die Bestands-ID zurück. Ein wiederholter MCP-Aufruf mit derselben Vorgangskennung bucht dieselben Stücke nur einmal.

Vorgesehene Ziele sind `/tresor/` für Oberfläche, API und MCP sowie `/tresor-app/` für geschützten Code, Zugangsdaten und private Bilder. Ein eigenes `deploy.cmd` mit WinSCP nach GARAGE-Vorbild lädt in genau diese Verzeichnisse, stößt Migrationen an und prüft Health-Endpunkt und Zugriffssperre. Eigene Fotos und Laufzeitdaten überstehen den nächsten Upload. DISPATCH besitzt die Wurzel: In dessen `web-root/.htaccess` werden die Tresor-Pfade von Blog-Regeln ausgenommen und die pfadspezifische OAuth-Discovery an Tresor geleitet. Die reservierten Namen in `app/config.php` schützen beide Ordner vor dem Blog-Builder. Die bestehenden Deploy-Skripte auf tatsächlich betroffene Pfadlisten prüfen. Einführung in der Reihenfolge Pfade reservieren → Tresor geschützt hochladen → OAuth und Nachbar-Apps prüfen.

STRATO nennt Python-CGI ab Hosting Basic. Für den Scanner genügt das Ausliefern statischer Modelle. Die Preisimporte können als kurze, fortsetzbare PHP-Cronjobs laufen. Vor Einrichtung Plattform und Cron-Verfügbarkeit des konkreten Tarifs prüfen. STRATO dokumentiert für Hosting-Cronjobs eine Laufzeitbegrenzung. [STRATO zu CGI](https://www.strato.de/faq/hosting/was-ist-ein-cgi/) · [STRATO zu Cronjobs](https://www.strato.de/faq/hosting/so-einfach-richten-sie-ihre-cron-jobs-ein/)

## Empfohlener erster Schnitt

Die Reihenfolge der Meilensteine steht im [Projektkontext](../PROJECT.md). Das technische Fundament geht den folgenden fachlichen Schritten voraus.

1. **Preisquellen belegen.** Mit einer normalen und einer Foil-Karte sowie je einem neuen und gebrauchten LEGO-Set den Weg von der Produktkennung bis zum angezeigten Preis durchspielen. Metadaten wie Seltenheit und EOL separat auf Herkunft und Abdeckung prüfen. Ein fehlender Anbieterzugang bleibt als offene Integration sichtbar.
2. **Eine Sammlung vollständig nutzbar machen.** Alle Kategorien über MCP verwalten, einschließlich Abgängen, Korrekturen und Prüfqueue. Den vollständigen Lorcana-Katalog mit Kartendetails, Vorschaubildern und zuschaltbaren Fehlkarten integrieren. Automatische Preise zuerst für die erfolgreich geprüften Karten- und LEGO-Quellen aktivieren. Bestand, optionale Käufe, Fotos, Filter, Preisverlauf und Summen stehen im Browser und im Gespräch zur Verfügung.
3. **Scanner und weitere Bewertungen ergänzen.** Kameraprototyp auf echten Geräten erproben, dann den bestätigten Treffer in denselben Buchungsablauf übernehmen. Münzkurse und weitere Preisquellen einzeln anschließen, sobald Daten und Vergleichbarkeit belegt sind.
