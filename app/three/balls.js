"use client";

import { Decal, Float, useTexture } from "@react-three/drei";
import { Canvas, useThree } from "@react-three/fiber";
import { Suspense, useState } from "react";

function Ball({ icon, position, radius, animate }) {
  const [decal] = useTexture([icon]);
  const [hovered, setHovered] = useState(false);

  return (
    <Float speed={animate ? 1.75 : 0} rotationIntensity={1} floatIntensity={radius / 4} floatingRange={[-0.15, 0.15]} position={position}>
      <mesh
        scale={radius * (hovered ? 1.12 : 1)}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial color="#fff8eb" polygonOffset polygonOffsetFactor={-5} flatShading />
        <Decal position={[0, 0, 1]} rotation={[2 * Math.PI, 0, 6.25]} map={decal} />
      </mesh>
    </Float>
  );
}

// Lays the balls out in a grid that fills the canvas. One canvas for every
// ball keeps the page to a single WebGL context for this section.
function BallGrid({ items, columns, animate }) {
  const { viewport } = useThree();
  const rows = Math.ceil(items.length / columns);
  const cellWidth = viewport.width / columns;
  const cellHeight = viewport.height / rows;
  const radius = Math.min(cellWidth, cellHeight) * 0.33;

  return items.map((item, index) => {
    const row = Math.floor(index / columns);
    const inRow = Math.min(columns, items.length - row * columns);
    const column = index % columns;
    const x = (column - (inRow - 1) / 2) * cellWidth;
    const y = ((rows - 1) / 2 - row) * cellHeight;
    return <Ball key={item.name} icon={item.icon} position={[x, y, 0]} radius={radius} animate={animate} />;
  });
}

export default function BallsCanvas({ items, columns, animate }) {
  return (
    <Canvas frameloop={animate ? "always" : "demand"} dpr={[1, 2]} orthographic camera={{ position: [0, 0, 500], zoom: 1, near: 1, far: 1000 }} gl={{ alpha: true }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[0, 0, 5]} intensity={1.2} />
      <Suspense fallback={null}>
        <BallGrid items={items} columns={columns} animate={animate} />
      </Suspense>
    </Canvas>
  );
}
