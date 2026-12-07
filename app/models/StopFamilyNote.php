<?php

class StopFamilyNote
{
    private $id;
    private $stopId;
    private $note;
    private $sortOrder;

    public function __construct($id, $stopId, $note, $sortOrder)
    {
        $this->id = $id;
        $this->stopId = $stopId;
        $this->note = $note;
        $this->sortOrder = $sortOrder;
    }

    public function getId()
    {
        return $this->id;
    }

    public function getStopId()
    {
        return $this->stopId;
    }

    public function getNote()
    {
        return $this->note;
    }

    public function getSortOrder()
    {
        return $this->sortOrder;
    }

    public function setStopId($stopId)
    {
        $this->stopId = $stopId;
    }

    public function setNote($note)
    {
        $this->note = $note;
    }

    public function setSortOrder($sortOrder)
    {
        $this->sortOrder = $sortOrder;
    }
}
