<?php

declare(strict_types=1);

final class TripController
{
    public function __construct(private TripRepository $repository) {}

    public function showActiveTrip(): void
    {
        $tripRow = $this->repository->getActiveTrip();

        if ($tripRow === null) {
            http_response_code(404);
            echo json_encode(['error' => 'No active trip found.'], JSON_UNESCAPED_UNICODE);
            return;
        }

        $tripId = (int) $tripRow['id'];
        $dayRows = $this->repository->getDaysByTripId($tripId);

        $dayIds = array_map(static fn(array $d): int => (int) $d['id'], $dayRows);
        $stopRows = $this->repository->getStopsByDayIds($dayIds);

        $stopIds = array_map(static fn(array $s): int => (int) $s['id'], $stopRows);
        $notesByStop = $this->repository->getNotesByStopIds($stopIds);

        // Group stops by day_id in the exact TypeScript Stop shape
        $stopsByDay = [];
        foreach ($stopRows as $stop) {
            $stopId = (int) $stop['id'];
            $dayId  = (int) $stop['day_id'];

            $hasFood = ($stop['konbini_note'] !== null && $stop['konbini_note'] !== '')
                || ($stop['restaurant_note'] !== null && $stop['restaurant_note'] !== '');

            $formattedStop = [
                'id'          => 'stop-' . $stopId,
                'name'        => $stop['name'],
                'timeSlot'    => $stop['time_slot'],
                'description' => $stop['description'],
                'familyNotes' => $notesByStop[$stopId] ?? [],
                'lat'         => (float) $stop['lat'],
                'lng'         => (float) $stop['lng'],
            ];

            if ($hasFood) {
                $food = [];
                if (!empty($stop['konbini_note'])) {
                    $food['konbini'] = $stop['konbini_note'];
                }
                if (!empty($stop['restaurant_note'])) {
                    $food['restaurant'] = $stop['restaurant_note'];
                }
                $formattedStop['food'] = $food;
            }

            $stopsByDay[$dayId][] = $formattedStop;
        }

        // Format days in the exact TypeScript Day shape
        $days = [];
        foreach ($dayRows as $day) {
            $dayId = (int) $day['id'];
            $days[] = [
                'id'        => 'day-' . (int) $day['day_number'],
                'dayNumber' => (int) $day['day_number'],
                'areaName'  => $day['area_name'],
                'summary'   => $day['summary'],
                'emoji'     => $day['emoji'],
                'travelTip' => $day['travel_tip'],
                'stops'     => $stopsByDay[$dayId] ?? [],
            ];
        }

        $payload = [
            'trip' => [
                'title'     => $tripRow['title'],
                'startDate' => $tripRow['start_date'],
                'endDate'   => $tripRow['end_date'],
                'days'      => $days,
            ],
            'practicalTips' => $this->repository->getPracticalTips(),
        ];

        echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    }
}
