# 002 · Zwei feste STRATO-Verzeichnisse

WinSCP überträgt Browserdateien nach `/tresor/` und PHP-Code, Migrationen und Produktionskonfiguration nach `/tresor-app/`. Apache sperrt den privaten Ordner vollständig. Die PHP-Brücke lädt den Code über das Dateisystem. Die Domain-Wurzel und ihre Reservierungen verwaltet DISPATCH. Dateiuploads überschreiben einzelne Dateien ohne löschenden Verzeichnisabgleich.
