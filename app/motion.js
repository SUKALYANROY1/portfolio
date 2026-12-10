"use client";

import { MotionConfig, motion } from "framer-motion";
import { useRef } from "react";
import { useMediaQuery, useReducedMotion } from "./three/hooks";

export function MotionProvider({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

const offsets = { left: { x: 100 }, right: { x: -100 }, up: { y: 60 }, down: { y: -60 } };

// Fades its content in the first time it scrolls into view.
export function Reveal({ as = "div", direction = "up", delay = 0, duration = 0.75, className, children, ...props }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, ...offsets[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ type: "spring", delay, duration, bounce: 0.2 }}
      {...props}
    >
      {children}
    </Tag>
  );
}

// Tilts toward the pointer on devices with a fine pointer.
export function Tilt({ max = 12, className, children }) {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const enabled = finePointer && !reducedMotion;

  function move(event) {
    if (!enabled) return;
    const box = ref.current.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    ref.current.style.transform = `perspective(1000px) rotateX(${-y * max * 2}deg) rotateY(${x * max * 2}deg)`;
  }

  function reset() {
    if (ref.current) ref.current.style.transform = "";
  }

  return (
    <div ref={ref} className={className} onPointerMove={move} onPointerLeave={reset} style={{ transition: "transform 450ms cubic-bezier(.03,.98,.52,.99)", transformStyle: "preserve-3d" }}>
      {children}
    </div>
  );
}
