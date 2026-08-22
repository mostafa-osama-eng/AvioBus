"use client";

import { useGLTF } from "@react-three/drei";
import { useEffect } from "react";
import * as THREE from "three";

const MODEL_PATH = "/aircraft/a320/a320v1.0.glb";

function getObjectLabel(object: THREE.Object3D): string {
  const name = object.name || "(unnamed)";

  if (object instanceof THREE.Mesh) {
    const geometry = object.geometry?.type ?? "UnknownGeometry";

    const material = Array.isArray(object.material)
      ? object.material
          .map((item) => item.name || item.type)
          .join(", ")
      : object.material?.name || object.material?.type || "UnknownMaterial";

    return `MESH | ${name} | geometry=${geometry} | material=${material}`;
  }

  return `${object.type.toUpperCase()} | ${name}`;
}

function printHierarchy(
  object: THREE.Object3D,
  prefix = "",
  isLast = true,
): void {
  const branch = prefix === "" ? "" : isLast ? "└── " : "├── ";

  console.log(
    `${prefix}${branch}${getObjectLabel(object)}`,
  );

  const children = object.children;

  children.forEach((child, index) => {
    const childIsLast = index === children.length - 1;

    let childPrefix = prefix;

    if (prefix !== "") {
      childPrefix += isLast ? "    " : "│   ";
    }

    printHierarchy(
      child,
      childPrefix,
      childIsLast,
    );
  });
}

export function A320Model() {
  const { scene } = useGLTF(MODEL_PATH);

  useEffect(() => {
    console.clear();

    console.log("");
    console.log("============================================================");
    console.log(" AVIOBUS A320 — COMPLETE GLB HIERARCHY");
    console.log("============================================================");
    console.log("");
    console.log("MODEL:", MODEL_PATH);
    console.log("");

    printHierarchy(scene);

    console.log("");
    console.log("============================================================");
    console.log(" AVIOBUS A320 — MESH INVENTORY");
    console.log("============================================================");

    let meshIndex = 0;
    let objectCount = 0;
    let meshCount = 0;
    let groupCount = 0;

    scene.traverse((object) => {
      objectCount++;

      if (object instanceof THREE.Mesh) {
        meshCount++;
        meshIndex++;

        const parent = object.parent?.name || "(none)";

        const material = Array.isArray(object.material)
          ? object.material
              .map((item) => item.name || item.type)
              .join(", ")
          : object.material?.name ||
            object.material?.type ||
            "UnknownMaterial";

        console.log(
          `${String(meshIndex).padStart(3, "0")} | ` +
            `${object.name || "(unnamed)"} | ` +
            `parent=${parent} | ` +
            `geometry=${object.geometry?.type ?? "unknown"} | ` +
            `material=${material}`,
        );
      } else if (object.children.length > 0) {
        groupCount++;
      }
    });

    console.log("");
    console.log("============================================================");
    console.log(" AVIOBUS A320 — SUMMARY");
    console.log("============================================================");
    console.log("TOTAL OBJECTS :", objectCount);
    console.log("TOTAL MESHES  :", meshCount);
    console.log("TOTAL GROUPS  :", groupCount);
    console.log("============================================================");
    console.log("");
  }, [scene]);

  return (
    <group
      rotation={[0, Math.PI / 2, 0]}
    >
      <primitive object={scene} />
    </group>
  );
}

useGLTF.preload(MODEL_PATH);