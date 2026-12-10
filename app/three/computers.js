"use client";

import { Preload, useGLTF } from "@react-three/drei";
import { Canvas, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useState } from "react";
import { Box3, MathUtils, Vector3 } from "three";
import ScrollFriendlyControls from "./controls";
import { useInView, useIsMobile } from "./hooks";

const rotation = [-0.01, -0.2, -0.1];
const bottomGap = 110; // px kept clear at the bottom for the scroll cue
const textGap = 16; // px between the hero text and the desk

// Size of the model as seen by the camera, at scale 1 and the hero rotation.
function useProjectedBounds(scene, camera) {
  return useMemo(() => {
    const saved = [scene.position.clone(), scene.rotation.clone(), scene.scale.clone()];
    scene.position.set(0, 0, 0);
    scene.rotation.set(...rotation);
    scene.scale.set(1, 1, 1);
    scene.updateMatrixWorld(true);
    const box = new Box3().setFromObject(scene);
    scene.position.copy(saved[0]);
    scene.rotation.copy(saved[1]);
    scene.scale.copy(saved[2]);

    const forward = new Vector3().subVectors(new Vector3(), camera.position).normalize();
    const right = new Vector3().crossVectors(forward, camera.up).normalize();
    const up = new Vector3().crossVectors(right, forward).normalize();
    const half = box.getSize(new Vector3()).multiplyScalar(0.5);
    const extent = (axis) => Math.abs(axis.x) * half.x + Math.abs(axis.y) * half.y + Math.abs(axis.z) * half.z;
    return { center: box.getCenter(new Vector3()), width: 2 * extent(right), height: 2 * extent(up), up };
  }, [scene, camera]);
}

function Computer({ isMobile, textBottom }) {
  const { scene } = useGLTF("/desktop_pc/scene.gltf");
  const { camera, size } = useThree();
  const bounds = useProjectedBounds(scene, camera);

  let scale = 0.75;
  let position = [0, -3.25, -1.5];

  if (isMobile) {
    // Fit the desk between the hero text and the scroll cue, centred.
    const distance = camera.position.length();
    const viewHeight = 2 * distance * Math.tan(MathUtils.degToRad(camera.fov / 2));
    const worldPerPx = viewHeight / size.height;
    const bandTop = textBottom + textGap;
    const bandHeight = Math.max(120, size.height - bottomGap - bandTop);
    scale = Math.min(0.75, (0.9 * size.width * worldPerPx) / bounds.width, (bandHeight * worldPerPx) / bounds.height);
    const offsetUp = (size.height / 2 - (bandTop + bandHeight / 2)) * worldPerPx;
    const centred = bounds.center.clone().multiplyScalar(-scale).addScaledVector(bounds.up, offsetUp);
    position = centred.toArray();
  }

  return (
    <mesh>
      <hemisphereLight intensity={0.15} groundColor="black" />
      <pointLight intensity={1} />
      <spotLight position={[-20, 50, 10]} angle={0.12} penumbra={1} intensity={1} castShadow={!isMobile} shadow-mapSize={1024} />
      <primitive object={scene} scale={scale} position={position} rotation={rotation} />
    </mesh>
  );
}

// Bottom of the hero text, in px from the top of this canvas container.
function useTextBottom(ref) {
  const [bottom, setBottom] = useState(0);
  useEffect(() => {
    const container = ref.current;
    const text = container?.parentElement?.querySelector("[data-hero-text]");
    if (!text) return;
    const measure = () => setBottom(text.getBoundingClientRect().bottom - container.getBoundingClientRect().top);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    observer.observe(text);
    return () => observer.disconnect();
  }, [ref]);
  return bottom;
}

export default function ComputersCanvas({ className }) {
  const { ref, isInView } = useInView({ initialVisible: true });
  const isMobile = useIsMobile();
  const textBottom = useTextBottom(ref);
  const [contextLost, setContextLost] = useState(false);

  return (
    <div ref={ref} className={className}>
      {isInView && !contextLost && (
        <Canvas
          frameloop="demand"
          shadows={!isMobile}
          dpr={isMobile ? [1, 1.5] : [1, 2]}
          camera={{ position: [20, 3, 5], fov: 25 }}
          gl={{ alpha: true, antialias: !isMobile, powerPreference: isMobile ? "low-power" : "high-performance" }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener("webglcontextlost", (event) => {
              event.preventDefault();
              setContextLost(true);
            }, { once: true });
          }}
          style={{ touchAction: "pan-y" }}
        >
          <Suspense fallback={null}>
            <ScrollFriendlyControls />
            <Computer isMobile={isMobile} textBottom={textBottom} />
          </Suspense>
          <Preload all />
        </Canvas>
      )}
    </div>
  );
}
