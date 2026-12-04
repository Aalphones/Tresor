<?php

declare(strict_types=1);

use Tresor\Http\Health\HealthController;
use Tresor\Http\Request;
use Tresor\Http\Router;

$config = require __DIR__ . '/bootstrap.php';

$router = new Router();
$router->add('POST', $config['base_path'] . '/api/deploy', new \Tresor\Http\Deploy\DeployController());
$router->add('GET', $config['base_path'] . '/api/health', new HealthController());
$router->dispatch(Request::fromGlobals());
