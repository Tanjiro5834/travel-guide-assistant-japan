<?php

class ChecklistItem
{
    private $id;
    private $tripId;
    private $category;
    private $label;
    private $isPacked;

    public function __construct($id, $tripId, $category, $label, $isPacked)
    {
        $this->id = $id;
        $this->tripId = $tripId;
        $this->category = $category;
        $this->label = $label;
        $this->isPacked = $isPacked;
    }

    public function getId()
    {
        return $this->id;
    }

    public function getTripId()
    {
        return $this->tripId;
    }

    public function getCategory()
    {
        return $this->category;
    }

    public function getLabel()
    {
        return $this->label;
    }

    public function isPacked()
    {
        return $this->isPacked;
    }

    public function setTripId($tripId)
    {
        $this->tripId = $tripId;
    }

    public function setCategory($category)
    {
        $this->category = $category;
    }

    public function setLabel($label)
    {
        $this->label = $label;
    }

    public function setIsPacked($isPacked)
    {
        $this->isPacked = $isPacked;
    }
}
