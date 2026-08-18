import type { AircraftZoneId } from "@/lib/aircraft/types";
import { knowledgeModules } from "./modules";

export function getModulesForZone(
  zoneId: AircraftZoneId,
) {
  return knowledgeModules.filter((module) =>
    module.aircraftZones.includes(zoneId),
  );
}
