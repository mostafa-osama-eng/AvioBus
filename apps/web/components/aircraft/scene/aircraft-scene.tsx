"use client";

import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";

import type { AircraftZoneId } from "@/lib/aircraft/types";
import { AircraftPlaceholder } from "../model/aircraft-placeholder";
import { AircraftGrid } from "./aircraft-grid";
import { SceneEnvironment } from "./scene-environment";

type AircraftSceneProps = {
  selectedZone: AircraftZoneId | null;
  onZoneSelect: (zone: AircraftZoneId | null) => void;
};

export function AircraftScene({
  selectedZone,
  onZoneSelect,
}: AircraftSceneProps) {
  return (
    <div className="h-full w-full">
      <Canvas
        camera={{
          position: [5, 3, 6],
          fov: 42,
        }}
        dpr={[1, 2]}
        onPointerMissed={() => onZoneSelect(null)}
      >
        <SceneEnvironment />

        <AircraftGrid />

        <AircraftPlaceholder
          selectedZone={selectedZone}
          onZoneSelect={onZoneSelect}
        />

        <OrbitControls
          enablePan={false}
          minDistance={3.5}
          maxDistance={10}
          enableDamping
          dampingFactor={0.08}
        />
      </Canvas>
    </div>
  );
}
