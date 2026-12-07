<?php

class Day
{
    private $id;
    private $tripId;
    private $dayNumber;
    private $areaName;
    private $summary;
    private $emoji;
    private $travelTip;

    public function __construct($id, $tripId, $dayNumber, $areaName, $summary, $emoji, $travelTip)
    {
        $this->id = $id;
        $this->tripId = $tripId;
        $this->dayNumber = $dayNumber;
        $this->areaName = $areaName;
        $this->summary = $summary;
        $this->emoji = $emoji;
        $this->travelTip = $travelTip;
    }

    public function getId()
    {
        return $this->id;
    }

    public function getTripId()
    {
        return $this->tripId;
    }

    public function getDayNumber()
    {
        return $this->dayNumber;
    }

    public function getAreaName()
    {
        return $this->areaName;
    }

    public function getSummary()
    {
        return $this->summary;
    }

    public function getEmoji()
    {
        return $this->emoji;
    }

    public function getTravelTip()
    {
        return $this->travelTip;
    }

    public function setTripId($tripId)
    {
        $this->tripId = $tripId;
    }

    public function setDayNumber($dayNumber)
    {
        $this->dayNumber = $dayNumber;
    }

    public function setAreaName($areaName)
    {
        $this->areaName = $areaName;
    }

    public function setSummary($summary)
    {
        $this->summary = $summary;
    }

    public function setEmoji($emoji)
    {
        $this->emoji = $emoji;
    }

    public function setTravelTip($travelTip)
    {
        $this->travelTip = $travelTip;
    }
}
