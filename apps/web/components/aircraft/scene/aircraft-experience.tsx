"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

import type { AircraftZoneId } from "@/lib/aircraft/types";
import { AircraftHud } from "../interaction/aircraft-hud";

const AircraftScene = dynamic(
  () =>
    import("./aircraft-scene").then(
      (module) => module.AircraftScene,
    ),
  {
    ssr: false,
  },
);

export function AircraftExperience() {
  const [selectedZone, setSelectedZone] =
    useState<AircraftZoneId | null>(null);

  return (
    <div className="relative h-full w-full">
      <AircraftScene
        selectedZone={selectedZone}
        onZoneSelect={setSelectedZone}
      />

      <AircraftHud
        selectedZone={selectedZone}
        onClose={() => setSelectedZone(null)}
      />
    </div>
  );
}
