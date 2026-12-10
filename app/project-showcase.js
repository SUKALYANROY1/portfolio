"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import ProjectVisual from "./project-visual";
import { Tilt } from "./motion";
import styles from "./page.module.css";

export default function ProjectShowcase({ projects }) {
  const track = useRef(null);
  const [active, setActive] = useState(0);

  function showProject(index) {
    const list = track.current;
    const card = list.children[index];
    if (card) list.scrollTo({ left: card.offsetLeft });
  }

  function updateActive(event) {
    const list = event.currentTarget;
    const index = Array.from(list.children).findLastIndex(
      (card) => card.offsetLeft <= list.scrollLeft + list.clientWidth / 2,
    );
    setActive(Math.max(0, index));
  }

  return (
    <>
      <div id="project-track" className={styles.projectTrack} ref={track} onScroll={updateActive}>
        {projects.map((project) => (
          <article className={styles.project} key={project.slug}>
            <Tilt max={6} className={styles.projectVisualTilt}><ProjectVisual slug={project.slug} /></Tilt>
            <div className={styles.projectBody}>
              <p className="eyebrow">{project.type}</p>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <ul className="tags" aria-label="Technologies">
                {project.stack.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <Link className={styles.inlineLink} href={`/work/${project.slug}`} aria-label={`Read the ${project.title} case study`}>
                Read case study <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
      <div className={styles.projectControls}>
        <p aria-live="polite">{active + 1} / {projects.length} projects</p>
        <div>
          <button type="button" aria-label="Previous project" aria-controls="project-track" aria-disabled={active === 0} onClick={() => showProject(active - 1)}>
            <ArrowLeft size={19} aria-hidden="true" />
          </button>
          <button type="button" aria-label="Next project" aria-controls="project-track" aria-disabled={active === projects.length - 1} onClick={() => showProject(active + 1)}>
            <ArrowRight size={19} aria-hidden="true" />
          </button>
        </div>
      </div>
    </>
  );
}
