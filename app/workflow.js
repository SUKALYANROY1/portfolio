"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { Component, useState, useSyncExternalStore } from "react";
import { ArrowUpRight, Box, CalendarCheck, FileText, MessageSquare, UserRoundPlus } from "lucide-react";
import { workflow } from "./portfolio";
import styles from "./workflow.module.css";

const Scene = dynamic(() => import("./workflow-scene"), { ssr: false });
const stageIcons = [UserRoundPlus, MessageSquare, FileText, CalendarCheck];
const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToMotion(callback) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function useReducedMotion() {
  return useSyncExternalStore(
    subscribeToMotion,
    () => window.matchMedia(motionQuery).matches,
    () => true,
  );
}

class SceneBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function StaticWorkflow({ active }) {
  return (
    <div className={styles.fallback}>
      {stageIcons.map((Icon, index) => (
        <div className={styles.station} data-active={active === index} key={workflow[index].name}>
          <Icon aria-hidden="true" size={27} />
        </div>
      ))}
    </div>
  );
}

export default function Workflow() {
  const [active, setActive] = useState(0);
  const reducedMotion = useReducedMotion();
  const fallback = <StaticWorkflow active={active} />;
  const stage = workflow[active];

  return (
    <section className={styles.panel} aria-labelledby="workflow-title">
      <div className={styles.header}>
        <h2 id="workflow-title"><Box size={17} aria-hidden="true" /> Travel CRM walkthrough</h2>
        <span>Sample inquiry</span>
      </div>
      <div className={styles.viewport} aria-hidden="true">
        {fallback}
        {!reducedMotion && (
          <SceneBoundary fallback={null}>
            <Scene active={active} />
          </SceneBoundary>
        )}
      </div>
      <div className={styles.controls} role="group" aria-label="CRM workflow stages">
        {workflow.map((stage, index) => (
          <button key={stage.name} type="button" aria-pressed={active === index} onClick={() => setActive(index)}>
            {stage.name}
          </button>
        ))}
      </div>
      <div className={styles.caption} aria-live="polite" aria-atomic="true">
        <p className={styles.captionTitle}>{stage.title}</p>
        <p>{stage.description}</p>
        <dl className={styles.leadDetail}>
          <div><dt>{stage.detail[0]}</dt><dd>{stage.detail[1]}</dd></div>
        </dl>
      </div>
      <Link className={styles.caseLink} href="/work/travel-crm">
        Travel CRM case study <ArrowUpRight size={15} aria-hidden="true" />
      </Link>
    </section>
  );
}
