import type { KnowledgeModule } from "./types";

export const knowledgeModules: KnowledgeModule[] = [
  {
    id: "aircraft-communication",
    title: "Aircraft Communication",
    description:
      "Understand the fundamental communication systems used to exchange information between the aircraft, crew, and ground infrastructure.",
    level: "foundation",
    aircraftZones: ["cockpit", "avionics-bay"],
    subjects: [
      "VHF communication",
      "HF communication",
      "Communication control panels",
      "Audio management",
    ],
  },

  {
    id: "aircraft-navigation",
    title: "Aircraft Navigation",
    description:
      "Explore the systems that determine aircraft position, direction, and navigation information.",
    level: "foundation",
    aircraftZones: ["cockpit", "avionics-bay"],
    subjects: [
      "VOR",
      "DME",
      "ADF",
      "IRS",
      "Navigation displays",
    ],
  },

  {
    id: "flight-instruments",
    title: "Flight Instruments",
    description:
      "Understand the fundamental instruments and displays used by pilots to monitor aircraft flight.",
    level: "foundation",
    aircraftZones: ["cockpit"],
    subjects: [
      "Primary flight display",
      "Navigation display",
      "Air data",
      "Attitude information",
    ],
  },

  {
    id: "aircraft-electrical",
    title: "Aircraft Electrical Systems",
    description:
      "Understand how electrical power is generated, distributed, controlled, and monitored throughout the aircraft.",
    level: "foundation",
    aircraftZones: [
      "avionics-bay",
      "center-fuselage",
      "left-engine",
      "right-engine",
    ],
    subjects: [
      "Generators",
      "Batteries",
      "AC distribution",
      "DC distribution",
      "Bus systems",
    ],
  },
];
