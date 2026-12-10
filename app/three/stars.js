"use client";

import { PointMaterial, Points } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { inSphere } from "maath/random";
import { useRef, useState } from "react";
import { useInView } from "./hooks";

function Stars() {
  const ref = useRef(null);
  const [positions] = useState(() => inSphere(new Float32Array(6000), { radius: 1.2 }));

  useFrame((_state, delta) => {
    ref.current.rotation.x -= delta / 10;
    ref.current.rotation.y -= delta / 15;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={positions} stride={3} frustumCulled>
        <PointMaterial transparent color="#f272c8" size={0.002} sizeAttenuation depthWrite={false} />
      </Points>
    </group>
  );
}

export default function StarsCanvas({ className }) {
  const { ref, isInView } = useInView();

  return (
    <div ref={ref} className={className}>
      {isInView && (
        <Canvas camera={{ position: [0, 0, 1] }} dpr={[1, 1.5]} gl={{ alpha: true }}>
          <Stars />
        </Canvas>
      )}
    </div>
  );
}
