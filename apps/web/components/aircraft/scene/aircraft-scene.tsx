"use client";

import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";

import type { AircraftZoneId } from "@/lib/aircraft/types";
import { A320Model } from "../model/a320-model";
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
          position: [12, 6, 16],
          fov: 45,
        }}
        dpr={[1, 2]}
        onPointerMissed={() => onZoneSelect(null)}
      >
        <SceneEnvironment />

        <AircraftGrid />

        <A320Model
          selectedZone={selectedZone}
          onZoneSelect={onZoneSelect}
        />

        <OrbitControls
          enablePan={false}
          minDistance={5}
          maxDistance={80}
          enableDamping
          dampingFactor={0.08}
          target={[0, 0, 0]}
        />
      </Canvas>
    </div>
  );
}