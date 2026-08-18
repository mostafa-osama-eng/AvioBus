"use client";

export function SceneEnvironment() {
  return (
    <>
      <ambientLight intensity={0.35} />

      <directionalLight
        position={[5, 8, 5]}
        intensity={2}
      />

      <directionalLight
        position={[-5, 3, -4]}
        intensity={0.8}
      />
    </>
  );
}
