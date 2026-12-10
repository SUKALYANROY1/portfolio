"use client";

import { useEffect, useState } from "react";
import { BallsCanvas } from "./three";
import { useInView, useReducedMotion } from "./three/hooks";
import { Reveal } from "./motion";
import { skills, technologies } from "./portfolio";
import styles from "./sections.module.css";

const cellSize = 110;

export default function Tech() {
  const { ref, isInView } = useInView();
  const reducedMotion = useReducedMotion();
  const [columns, setColumns] = useState(5);

  useEffect(() => {
    const element = ref.current;
    const observer = new ResizeObserver(([entry]) => {
      const fit = Math.floor(entry.contentRect.width / cellSize);
      setColumns(Math.max(2, Math.min(5, fit)));
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);

  const rows = Math.ceil(technologies.length / columns);

  return (
    <section className={`container ${styles.section}`} id="tech" aria-labelledby="tech-title">
      <p className={styles.subText}>What I work with</p>
      <h2 className={styles.headText} id="tech-title">Skills<span>.</span></h2>
      <div ref={ref} className={styles.balls} style={{ height: rows * cellSize }}>
        {isInView && <BallsCanvas items={technologies} columns={columns} animate={!reducedMotion} />}
      </div>
      <ul className={styles.techNames} aria-label="Technologies shown above">
        {technologies.map(({ name }) => <li key={name}>{name}</li>)}
      </ul>
      <div className={styles.skillGrid}>
        {skills.map(([group, items], index) => (
          <Reveal key={group} className={styles.skillCard} delay={0.06 * index}>
            <h3>{group}</h3>
            <ul className="tags">
              {items.split(", ").map((item) => <li key={item}>{item}</li>)}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
