<?php

declare(strict_types=1);

namespace Tresor\Http\Health;

use Tresor\Http\Response;
use Tresor\Db\Connection;
use Tresor\Db\Migrator;
use Tresor\Util\Env;

final class HealthController
{
    public function __invoke(): void
    {
        try {
            $ready = (new Migrator(Connection::open(Env::load())))->ready();
        } catch (\Throwable) {
            $ready = false;
        }
        Response::json(['status' => $ready ? 'ok' : 'unavailable'], $ready ? 200 : 503);
    }
}
