<?php

declare(strict_types=1);

final class TripRepository
{
    public function __construct(private PDO $db) {}

    public function getActiveTrip(): ?array
    {
        $stmt = $this->db->query(
            'SELECT id, title, start_date, end_date
             FROM trips
             WHERE is_active = 1
             ORDER BY id DESC
             LIMIT 1'
        );
        $trip = $stmt->fetch();

        return $trip ?: null;
    }

    public function getDaysByTripId(int $tripId): array
    {
        $stmt = $this->db->prepare(
            'SELECT id, day_number, area_name, summary, emoji, travel_tip
             FROM days
             WHERE trip_id = :trip_id
             ORDER BY day_number ASC'
        );
        $stmt->execute(['trip_id' => $tripId]);

        return $stmt->fetchAll();
    }

    public function getStopsByDayIds(array $dayIds): array
    {
        if (empty($dayIds)) return [];

        $placeholders = implode(',', array_fill(0, count($dayIds), '?'));
        $stmt = $this->db->prepare(
            "SELECT id, day_id, sort_order, name, time_slot, description, lat, lng, konbini_note, restaurant_note
             FROM stops
             WHERE day_id IN ($placeholders)
             ORDER BY day_id ASC, sort_order ASC"
        );
        $stmt->execute(array_values($dayIds));

        return $stmt->fetchAll();
    }

    public function getNotesByStopIds(array $stopIds): array
    {
        if (empty($stopIds)) return [];

        $placeholders = implode(',', array_fill(0, count($stopIds), '?'));
        $stmt = $this->db->prepare(
            "SELECT stop_id, note
             FROM stop_family_notes
             WHERE stop_id IN ($placeholders)
             ORDER BY stop_id ASC, sort_order ASC"
        );
        $stmt->execute(array_values($stopIds));

        $grouped = [];
        foreach ($stmt->fetchAll() as $row) {
            $grouped[(int) $row['stop_id']][] = $row['note'];
        }

        return $grouped;
    }

    public function getPracticalTips(): array
    {
        $stmt = $this->db->query(
            'SELECT id, category, tag, emoji, title, detail
             FROM practical_tips
             ORDER BY sort_order ASC, id ASC'
        );

        return $stmt->fetchAll();
    }
}
