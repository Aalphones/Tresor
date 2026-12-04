<?php

declare(strict_types=1);

// Im Hosting liegt der Anwendungscode neben dem öffentlichen Verzeichnis.
$appDirectory = PHP_SAPI === 'cli-server' ? 'app' : 'tresor-app';
require dirname(__DIR__) . '/' . $appDirectory . '/index.php';
