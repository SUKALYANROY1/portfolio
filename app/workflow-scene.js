"use client";

import { applyProps, Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import { CatmullRomCurve3, Vector3 } from "three";
import WebGL from "three/addons/capabilities/WebGL.js";
import styles from "./workflow.module.css";

const positions = [
  [-3.15, 0, 0.65],
  [-1.05, 0, -0.55],
  [1.05, 0, 0.52],
  [3.15, 0, -0.62],
];
const trail = new CatmullRomCurve3(positions.map(([x, , z]) => new Vector3(x, 0.22, z)));
const tokenRoute = new CatmullRomCurve3(positions.map(([x, , z]) => new Vector3(x, 1.6, z)));
const routeSegments = 48;
const routeSides = 8;

function Block({ position, size, color, rotation }) {
  return (
    <mesh position={position} rotation={rotation}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={0.48} metalness={0.12} />
    </mesh>
  );
}

function Station({ index, selected }) {
  const accent = selected ? "#caff71" : "#778bff";
  const surface = selected ? "#698c49" : "#3e50a7";
  const fronts = ["#8c9bff", "#9aabff", "#aeb9ff", "#95aaff"];

  return (
    <group position={positions[index]}>
      <Block position={[0, 0.15, 0]} size={[1.52, 0.3, 1.43]} color="#242e62" />
      <Block position={[0, 0.32, 0]} size={[1.42, 0.08, 1.33]} color={accent} />
      <Block position={[0, 0.39, 0]} size={[1.3, 0.12, 1.21]} color={surface} />
      <Block position={[0, 0.5, 0.02]} size={[0.84, 0.12, 0.84]} color="#303d80" />
      {index === 0 && (
        <>
          <Block position={[0, 0.75, 0.02]} size={[0.76, 0.42, 0.56]} color={fronts[index]} />
          <Block position={[0, 0.98, -0.12]} size={[0.75, 0.1, 0.28]} color={accent} />
          <Block position={[0, 0.76, 0.31]} size={[0.31, 0.09, 0.04]} color="#273872" />
        </>
      )}
      {index === 1 && (
        <>
          <Block position={[0, 0.85, -0.02]} size={[0.86, 0.54, 0.54]} color={fronts[index]} />
          <Block position={[0, 0.88, 0.263]} size={[0.65, 0.33, 0.035]} color="#273872" />
          {[-0.17, 0, 0.17].map((x) => (
            <Block key={x} position={[x, 0.88, 0.29]} size={[0.077, 0.077, 0.035]} color={accent} />
          ))}
        </>
      )}
      {index === 2 && (
        <>
          {[0.65, 0.79, 0.93].map((y, i) => (
            <Block key={y} position={[0, y, 0.02]} size={[0.72 - i * 0.04, 0.105, 0.55]} color={i === 2 ? accent : fronts[index]} rotation={[0, (i - 1) * 0.14, 0]} />
          ))}
          <Block position={[0, 1, 0.03]} size={[0.3, 0.027, 0.052]} color="#273872" />
        </>
      )}
      {index === 3 && (
        <>
          <Block position={[0, 0.83, 0.025]} size={[0.74, 0.54, 0.55]} color={fronts[index]} />
          <Block position={[0, 0.92, 0.312]} size={[0.44, 0.18, 0.03]} color="#273872" />
          <Block position={[0, 0.75, 0.314]} size={[0.44, 0.075, 0.035]} color={accent} />
          <Block position={[0, 1.13, 0.03]} size={[0.48, 0.08, 0.38]} color={accent} />
        </>
      )}
    </group>
  );
}

function LeadProgress({ active }) {
  const token = useRef(null);
  const completedTrail = useRef(null);
  const progress = useRef(active / (positions.length - 1));
  const position = useRef(new Vector3());
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    invalidate();
  }, [active, invalidate]);

  useFrame((_, delta) => {
    const target = active / (positions.length - 1);
    const remaining = target - progress.current;
    progress.current = Math.abs(remaining) < 0.002
      ? target
      : progress.current + remaining * (1 - Math.exp(-Math.min(delta, 0.05) * 9));
    if (progress.current !== target) invalidate();
    tokenRoute.getPoint(progress.current, position.current);
    token.current.position.copy(position.current);
    const completedSegments = Math.round(progress.current * routeSegments);
    completedTrail.current.setDrawRange(0, completedSegments * routeSides * 6);
  });

  return (
    <>
      <mesh>
        <tubeGeometry ref={completedTrail} args={[trail, routeSegments, 0.065, routeSides, false]} />
        <meshBasicMaterial color="#caff71" />
      </mesh>
      <group ref={token}>
        <mesh rotation={[0.2, 0.15, Math.PI / 4]}>
          <octahedronGeometry args={[0.24, 0]} />
          <meshStandardMaterial color="#d9ff96" emissive="#9eea4d" emissiveIntensity={0.67} roughness={0.32} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.25, 0]}>
          <ringGeometry args={[0.25, 0.29, 28]} />
          <meshBasicMaterial color="#caff71" transparent opacity={0.77} />
        </mesh>
      </group>
    </>
  );
}

function SceneContents({ active }) {
  return (
    <>
      <ambientLight intensity={1.05} />
      <directionalLight position={[-3, 7, 5]} intensity={2.5} color="#e0e7ff" />
      <directionalLight position={[3, 3, -4]} intensity={1.45} color="#566bff" />
      <gridHelper args={[42, 56, "#323e76", "#252c57"]} position={[0, -0.16, 0]} />
      <mesh>
        <tubeGeometry args={[trail, routeSegments, 0.045, routeSides, false]} />
        <meshBasicMaterial color="#8696ff" />
      </mesh>
      <mesh position={[0, -0.075, 0]}>
        <boxGeometry args={[8.7, 0.14, 3.21]} />
        <meshStandardMaterial color="#191f44" metalness={0.18} roughness={0.68} />
      </mesh>
      {positions.map((_, index) => <Station key={index} index={index} selected={active === index} />)}
      <LeadProgress active={active} />
    </>
  );
}

export default function WorkflowScene({ active }) {
  const [supported] = useState(() => WebGL.isWebGL2Available());

  return supported ? <WorkflowCanvas active={active} /> : null;
}

function WorkflowCanvas({ active }) {
  const [available, setAvailable] = useState(false);
  const [lostContext, setLostContext] = useState(false);
  const canvas = useRef(null);

  useEffect(() => {
    const element = canvas.current;
    if (!element || !available) return;
    const loseContext = () => setLostContext(true);
    const restoreContext = () => setLostContext(false);
    element.addEventListener("webglcontextlost", loseContext);
    element.addEventListener("webglcontextrestored", restoreContext);
    return () => {
      element.removeEventListener("webglcontextlost", loseContext);
      element.removeEventListener("webglcontextrestored", restoreContext);
    };
  }, [available]);

  return (
    <div className={styles.canvas} data-hidden={!available || lostContext}>
      <Canvas
        orthographic
        frameloop="demand"
        dpr={[1, 1.5]}
        camera={{ position: [4.7, 6.2, 9], zoom: 65 }}
        gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
        onCreated={({ gl }) => {
          canvas.current = gl.domElement;
          setAvailable(true);
        }}
      >
        <ResponsiveCamera />
        <SceneContents active={active} />
      </Canvas>
    </div>
  );
}

function ResponsiveCamera() {
  const camera = useThree((state) => state.camera);
  const width = useThree((state) => state.size.width);
  const height = useThree((state) => state.size.height);
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    applyProps(camera, { zoom: Math.min(width / 9.9, height / 4.65) });
    camera.updateProjectionMatrix();
    invalidate();
  }, [camera, width, height, invalidate]);

  return null;
}
