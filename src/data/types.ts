export type FamilyNote = string;

export interface FoodOption {
  konbini?: string; // convenience store suggestion
  restaurant?: string; // sit-down restaurant with kids' menu
}

export interface Stop {
  id: string;
  name: string;
  timeSlot: string;
  description: string;
  familyNotes: FamilyNote[];
  lat: number;
  lng: number;
  food?: FoodOption;
}

export interface Day {
  id: string;
  dayNumber: number;
  areaName: string;
  summary: string;
  emoji: string;
  travelTip: string;
  stops: Stop[];
}

export interface Trip {
  title: string;
  startDate: string; // ISO date
  endDate: string; // ISO date
  days: Day[];
}
