<?php

declare(strict_types=1);

namespace Tresor\Http\Health;

use Tresor\Http\Response;

final class HealthController
{
    public function __invoke(): void
    {
        Response::json(['status' => 'ok']);
    }
}
