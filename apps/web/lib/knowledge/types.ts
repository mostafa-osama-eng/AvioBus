import type { AircraftZoneId } from "@/lib/aircraft/types";

export type KnowledgeLevel =
  | "foundation"
  | "intermediate"
  | "advanced";

export type KnowledgeModule = {
  id: string;
  title: string;
  description: string;
  level: KnowledgeLevel;
  aircraftZones: AircraftZoneId[];
  subjects: string[];
};
