# 001 · Wiederholbare MySQL-Migrationen

CLI und Deploy-Endpunkt verwenden dieselbe datenbankspezifische MySQL-Sperre. Jede nummerierte SQL-Datei enthält einen wiederholbaren Schritt, weil MySQL DDL implizit committet. Erst nach erfolgreichem Schritt trägt der Migrator die Version ein. Nach einem Abbruch zwischen DDL und Eintrag wiederholt er den Schritt. Die Statusroute vergleicht die Historie lesend mit den ausgelieferten Versionen.
