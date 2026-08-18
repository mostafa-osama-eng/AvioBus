import type { AircraftDefinition } from "./types";

export const A320: AircraftDefinition = {
  id: "a320",
  name: "A320",
  manufacturer: "Airbus",
  family: "A320 Family",

  zones: [
    {
      id: "cockpit",
      name: "Cockpit",
      description:
        "Flight crew environment and primary flight interfaces.",
    },
    {
      id: "avionics-bay",
      name: "Avionics Bay",
      description:
        "Aircraft electronic equipment and associated systems.",
    },
    {
      id: "forward-fuselage",
      name: "Forward Fuselage",
      description:
        "Forward section of the aircraft fuselage.",
    },
    {
      id: "center-fuselage",
      name: "Center Fuselage",
      description:
        "Central aircraft structure and system zones.",
    },
    {
      id: "aft-fuselage",
      name: "Aft Fuselage",
      description:
        "Rear fuselage and associated aircraft systems.",
    },
    {
      id: "left-wing",
      name: "Left Wing",
      description:
        "Left wing structure and associated systems.",
    },
    {
      id: "right-wing",
      name: "Right Wing",
      description:
        "Right wing structure and associated systems.",
    },
    {
      id: "left-engine",
      name: "Left Engine",
      description:
        "Left engine installation.",
    },
    {
      id: "right-engine",
      name: "Right Engine",
      description:
        "Right engine installation.",
    },
    {
      id: "tail",
      name: "Tail",
      description:
        "Empennage and rear aircraft structure.",
    },
  ],
};
