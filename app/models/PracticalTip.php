<?php

class PracticalTip
{
    private $id;
    private $emoji;
    private $title;
    private $detail;
    private $sortOrder;

    public function __construct($id, $emoji, $title, $detail, $sortOrder)
    {
        $this->id = $id;
        $this->emoji = $emoji;
        $this->title = $title;
        $this->detail = $detail;
        $this->sortOrder = $sortOrder;
    }

    public function getId()
    {
        return $this->id;
    }

    public function getEmoji()
    {
        return $this->emoji;
    }

    public function getTitle()
    {
        return $this->title;
    }

    public function getDetail()
    {
        return $this->detail;
    }

    public function getSortOrder()
    {
        return $this->sortOrder;
    }

    public function setEmoji($emoji)
    {
        $this->emoji = $emoji;
    }

    public function setTitle($title)
    {
        $this->title = $title;
    }

    public function setDetail($detail)
    {
        $this->detail = $detail;
    }

    public function setSortOrder($sortOrder)
    {
        $this->sortOrder = $sortOrder;
    }
}
