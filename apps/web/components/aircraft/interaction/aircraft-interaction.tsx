"use client";

import { useState } from "react";
import type { AircraftZoneId } from "@/lib/aircraft/types";

type AircraftInteractionProps = {
  onZoneSelect?: (zone: AircraftZoneId | null) => void;
};

export function AircraftInteraction({
  onZoneSelect,
}: AircraftInteractionProps) {
  const [selectedZone, setSelectedZone] =
    useState<AircraftZoneId | null>(null);

  function selectZone(zone: AircraftZoneId) {
    const nextZone = selectedZone === zone ? null : zone;

    setSelectedZone(nextZone);
    onZoneSelect?.(nextZone);
  }

  return null;
}
