<?php

declare(strict_types=1);

namespace Tresor\Http;

final class Router
{
    /** @var array<string, array<string, callable(): void>> */
    private array $routes = [];

    /** @param callable(): void $handler */
    public function add(string $method, string $path, callable $handler): void
    {
        $this->routes[$path][$method] = $handler;
    }

    public function dispatch(Request $request): void
    {
        $handlers = $this->routes[$request->path] ?? [];
        if ($handlers === []) {
            Response::json(['error' => 'not_found'], 404);

            return;
        }

        $handler = $handlers[$request->method] ?? null;
        if ($handler === null) {
            Response::json(['error' => 'method_not_allowed'], 405, ['Allow' => implode(', ', array_keys($handlers))]);

            return;
        }

        $handler();
    }
}
