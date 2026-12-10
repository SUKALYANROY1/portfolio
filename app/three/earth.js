"use client";

import { Preload, useGLTF } from "@react-three/drei";
import ScrollFriendlyControls from "./controls";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { useInView, useReducedMotion } from "./hooks";

function Earth() {
  const { scene } = useGLTF("/planet/scene.gltf");
  return <primitive object={scene} scale={2.5} position-y={0} rotation-y={0} />;
}

export default function EarthCanvas({ className }) {
  const { ref, isInView } = useInView();
  const reducedMotion = useReducedMotion();

  return (
    <div ref={ref} className={className}>
      {isInView && (
        <Canvas
          frameloop="demand"
          dpr={[1, 2]}
          gl={{ alpha: true }}
          camera={{ fov: 45, near: 0.1, far: 200, position: [-4, 3, 6] }}
          style={{ touchAction: "pan-y" }}
        >
          <Suspense fallback={null}>
            <ScrollFriendlyControls autoRotate={!reducedMotion} />
            <Earth />
          </Suspense>
          <Preload all />
        </Canvas>
      )}
    </div>
  );
}
