"use client";

import { OrbitControls } from "@react-three/drei";
import { useEffect, useRef } from "react";

// Lets a horizontal drag rotate the scene while a vertical swipe still scrolls
// the page. OrbitControls sets touch-action: none on connect, which would trap
// the page scroll on phones.
export default function ScrollFriendlyControls(props) {
  const ref = useRef(null);
  useEffect(() => {
    const element = ref.current?.domElement;
    if (element) element.style.touchAction = "pan-y";
  });
  return <OrbitControls ref={ref} enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 2} minPolarAngle={Math.PI / 2} {...props} />;
}
