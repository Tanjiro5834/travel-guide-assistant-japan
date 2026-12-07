<?php

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

require_once __DIR__ . '/core/Database.php';
require_once __DIR__ . '/repositories/TripRepository.php';
require_once __DIR__ . '/repositories/DayRepository.php';
require_once __DIR__ . '/controllers/TripController.php';

try {
    $pdo        = Database::getConnection();
    $repository = new TripRepository($pdo);
    $controller = new TripController($repository);

    $controller->showActiveTrip();
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode([
        'error' => 'Failed to load trip data.',
    ]);
}
