<?php

declare(strict_types=1);

namespace Tresor\Http;

final class Response
{
    /**
     * @param array<string, mixed> $body
     * @param array<string, string> $headers
     */
    public static function json(array $body, int $status = 200, array $headers = []): void
    {
        $json = json_encode($body, JSON_THROW_ON_ERROR);

        header('Content-Type: application/json; charset=utf-8');
        header('Cache-Control: no-store');
        header('X-Content-Type-Options: nosniff');
        foreach ($headers as $name => $value) {
            header($name . ': ' . $value);
        }
        http_response_code($status);

        echo $json;
    }
}
