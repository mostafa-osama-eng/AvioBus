export type AircraftZoneId =
  | "cockpit"
  | "avionics-bay"
  | "forward-fuselage"
  | "center-fuselage"
  | "aft-fuselage"
  | "left-wing"
  | "right-wing"
  | "left-engine"
  | "right-engine"
  | "tail";

export type AircraftZone = {
  id: AircraftZoneId;
  name: string;
  description: string;
};

export type AircraftDefinition = {
  id: string;
  name: string;
  manufacturer: string;
  family: string;
  zones: AircraftZone[];
};
