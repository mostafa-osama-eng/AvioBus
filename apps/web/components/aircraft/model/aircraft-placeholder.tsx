"use client";

import { useState } from "react";
import type { AircraftZoneId } from "@/lib/aircraft/types";

type AircraftPlaceholderProps = {
  selectedZone: AircraftZoneId | null;
  onZoneSelect: (zone: AircraftZoneId) => void;
};

export function AircraftPlaceholder({
  selectedZone,
  onZoneSelect,
}: AircraftPlaceholderProps) {
  const [hoveredZone, setHoveredZone] =
    useState<AircraftZoneId | null>(null);

  const materialColor = (zone: AircraftZoneId) => {
    if (selectedZone === zone) {
      return "#48d2e0";
    }

    if (hoveredZone === zone) {
      return "#8de9f0";
    }

    return "#81969a";
  };

  return (
    <group rotation={[0, Math.PI / 2, 0]}>
      {/* Fuselage */}
      <mesh
        scale={[0.65, 0.65, 3.5]}
        onClick={(event) => {
          event.stopPropagation();
          onZoneSelect("center-fuselage");
        }}
        onPointerOver={(event) => {
          event.stopPropagation();
          setHoveredZone("center-fuselage");
        }}
        onPointerOut={() => setHoveredZone(null)}
      >
        <sphereGeometry args={[1, 32, 16]} />

        <meshStandardMaterial
          color={materialColor("center-fuselage")}
          metalness={0.75}
          roughness={0.28}
        />
      </mesh>

      {/* Left wing */}
      <mesh
        position={[-2.1, 0, 0]}
        scale={[2.4, 0.08, 0.65]}
        onClick={(event) => {
          event.stopPropagation();
          onZoneSelect("left-wing");
        }}
        onPointerOver={(event) => {
          event.stopPropagation();
          setHoveredZone("left-wing");
        }}
        onPointerOut={() => setHoveredZone(null)}
      >
        <boxGeometry args={[1, 1, 1]} />

        <meshStandardMaterial
          color={materialColor("left-wing")}
          metalness={0.65}
          roughness={0.35}
        />
      </mesh>

      {/* Right wing */}
      <mesh
        position={[2.1, 0, 0]}
        scale={[2.4, 0.08, 0.65]}
        onClick={(event) => {
          event.stopPropagation();
          onZoneSelect("right-wing");
        }}
        onPointerOver={(event) => {
          event.stopPropagation();
          setHoveredZone("right-wing");
        }}
        onPointerOut={() => setHoveredZone(null)}
      >
        <boxGeometry args={[1, 1, 1]} />

        <meshStandardMaterial
          color={materialColor("right-wing")}
          metalness={0.65}
          roughness={0.35}
        />
      </mesh>

      {/* Tail */}
      <mesh
        position={[0, 0.9, -2.7]}
        scale={[0.12, 1.4, 0.7]}
        onClick={(event) => {
          event.stopPropagation();
          onZoneSelect("tail");
        }}
        onPointerOver={(event) => {
          event.stopPropagation();
          setHoveredZone("tail");
        }}
        onPointerOut={() => setHoveredZone(null)}
      >
        <boxGeometry args={[1, 1, 1]} />

        <meshStandardMaterial
          color={materialColor("tail")}
          metalness={0.65}
          roughness={0.35}
        />
      </mesh>

      {/* Left engine */}
      <mesh
        position={[-1.25, -0.45, 0.4]}
        rotation={[Math.PI / 2, 0, 0]}
        onClick={(event) => {
          event.stopPropagation();
          onZoneSelect("left-engine");
        }}
        onPointerOver={(event) => {
          event.stopPropagation();
          setHoveredZone("left-engine");
        }}
        onPointerOut={() => setHoveredZone(null)}
      >
        <cylinderGeometry args={[0.3, 0.3, 1.1, 24]} />

        <meshStandardMaterial
          color={materialColor("left-engine")}
          metalness={0.8}
          roughness={0.25}
        />
      </mesh>

      {/* Right engine */}
      <mesh
        position={[1.25, -0.45, 0.4]}
        rotation={[Math.PI / 2, 0, 0]}
        onClick={(event) => {
          event.stopPropagation();
          onZoneSelect("right-engine");
        }}
        onPointerOver={(event) => {
          event.stopPropagation();
          setHoveredZone("right-engine");
        }}
        onPointerOut={() => setHoveredZone(null)}
      >
        <cylinderGeometry args={[0.3, 0.3, 1.1, 24]} />

        <meshStandardMaterial
          color={materialColor("right-engine")}
          metalness={0.8}
          roughness={0.25}
        />
      </mesh>
    </group>
  );
}
