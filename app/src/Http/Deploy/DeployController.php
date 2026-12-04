<?php

declare(strict_types=1);

namespace Tresor\Http\Deploy;

use Throwable;
use Tresor\Db\Connection;
use Tresor\Db\Migrator;
use Tresor\Http\Response;
use Tresor\Util\Env;

final class DeployController
{
    public function __invoke(): void
    {
        try {
            $config = Env::load();
            $token = $config['TRESOR_DEPLOY_TOKEN'] ?? '';
            if ($token === '') {
                Response::json(['status' => 'unavailable'], 503);
                return;
            }
            $authorization = $_SERVER['HTTP_AUTHORIZATION'] ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? null;
            $provided = $_SERVER['HTTP_X_TRESOR_DEPLOY_TOKEN'] ?? '';
            if ($authorization !== null) {
                $provided = preg_match('/^Bearer ([^\s]+)$/iD', $authorization, $match) ? $match[1] : '';
            }
            if (!hash_equals($token, $provided)) {
                Response::json(['error' => 'unauthorized'], 401);
                return;
            }
            $pdo = Connection::open($config);
        } catch (Throwable) {
            Response::json(['status' => 'unavailable'], 503);
            return;
        }
        try {
            $done = (new Migrator($pdo))->run();
            Response::json(['status' => $done ? 'ok' : 'unavailable'], $done ? 200 : 503);
        } catch (Throwable) {
            Response::json(['error' => 'migration_failed'], 500);
        }
    }
}
