"use client";

export function AircraftGrid() {
  return (
    <gridHelper
      args={[12, 12, "#1d3940", "#10252a"]}
      position={[0, -1.2, 0]}
    />
  );
}
