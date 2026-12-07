<?php

class Stop
{
    private $id;
    private $dayId;
    private $sortOrder;
    private $name;
    private $timeSlot;
    private $description;
    private $lat;
    private $lng;
    private $konbiniNote;
    private $restaurantNote;

    public function __construct($id, $dayId, $sortOrder, $name, $timeSlot, $description, $lat, $lng, $konbiniNote, $restaurantNote)
    {
        $this->id = $id;
        $this->dayId = $dayId;
        $this->sortOrder = $sortOrder;
        $this->name = $name;
        $this->timeSlot = $timeSlot;
        $this->description = $description;
        $this->lat = $lat;
        $this->lng = $lng;
        $this->konbiniNote = $konbiniNote;
        $this->restaurantNote = $restaurantNote;
    }

    public function getId()
    {
        return $this->id;
    }

    public function getDayId()
    {
        return $this->dayId;
    }

    public function getSortOrder()
    {
        return $this->sortOrder;
    }

    public function getName()
    {
        return $this->name;
    }

    public function getTimeSlot()
    {
        return $this->timeSlot;
    }

    public function getDescription()
    {
        return $this->description;
    }

    public function getLat()
    {
        return $this->lat;
    }

    public function getLng()
    {
        return $this->lng;
    }

    public function getKonbiniNote()
    {
        return $this->konbiniNote;
    }

    public function getRestaurantNote()
    {
        return $this->restaurantNote;
    }

    public function setDayId($dayId)
    {
        $this->dayId = $dayId;
    }

    public function setSortOrder($sortOrder)
    {
        $this->sortOrder = $sortOrder;
    }

    public function setName($name)
    {
        $this->name = $name;
    }

    public function setTimeSlot($timeSlot)
    {
        $this->timeSlot = $timeSlot;
    }

    public function setDescription($description)
    {
        $this->description = $description;
    }

    public function setLat($lat)
    {
        $this->lat = $lat;
    }

    public function setLng($lng)
    {
        $this->lng = $lng;
    }

    public function setKonbiniNote($konbiniNote)
    {
        $this->konbiniNote = $konbiniNote;
    }

    public function setRestaurantNote($restaurantNote)
    {
        $this->restaurantNote = $restaurantNote;
    }
}
