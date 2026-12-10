import Link from "next/link";
import { ArrowDown, ArrowRight, Download, MapPin } from "lucide-react";
import Workflow from "./workflow";
import ProjectShowcase from "./project-showcase";
import Services from "./services";
import Experience from "./experience";
import Tech from "./tech";
import Contact from "./contact";
import { Reveal } from "./motion";
import { ComputersCanvas } from "./three";
import { allProjects, metrics, profile } from "./portfolio";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main id="main">
      <section className={styles.heroBand} id="home" aria-labelledby="hero-title">
        <div className={`container ${styles.hero}`}>
          <div className={styles.heroLine} aria-hidden="true"><span /><span /></div>
          <div className={styles.intro} data-hero-text>
            <p className={styles.role}><span>Full-Stack Developer ·</span> <span><MapPin size={13} aria-hidden="true" /> {profile.location}</span></p>
            <h1 id="hero-title">Hi, I’m <span>Sukalyan</span></h1>
            <p className={styles.lead}>I build multi-tenant applications, AI tools,<br className={styles.wideBreak} /> and the cloud infrastructure that runs them.</p>
            <div className={styles.actions}>
              <a className="button button-primary" href="#work">Explore projects <ArrowDown size={17} aria-hidden="true" /></a>
              <a className="button button-secondary" href="/Sukalyan-Roy-Resume.pdf" download="Sukalyan-Roy-Resume.pdf" aria-label="Download my resume (PDF)"><Download size={17} aria-hidden="true" /> My Resume</a>
            </div>
          </div>
        </div>
        <ComputersCanvas className={styles.computer} />
        <a className={styles.scrollCue} href="#about" aria-label="Scroll to About">
          <span aria-hidden="true"><span /></span>
        </a>
      </section>

      <section className={`container ${styles.about}`} id="about" aria-labelledby="about-title">
        <div className={styles.aboutIntro}>
          <Reveal direction="down">
            <p className={styles.subText}>Introduction</p>
            <h2 className={styles.aboutTitle} id="about-title">Overview<span>.</span></h2>
            <p className={styles.aboutText}>I’m a full-stack developer based in Kolkata. At Trip and Event, I build travel software across the frontend, backend, and deployment. Before that, I worked on loan management, customer support, and hotel management applications at Microace Software.</p>
            <Link className={styles.inlineLink} href="/resume">Experience, skills, and education <ArrowRight size={17} aria-hidden="true" /></Link>
            <div className={styles.impact}>
              <h3 className="eyebrow">Travel CRM in numbers</h3>
              <dl className={styles.metrics}>
                {metrics.map(([value, label]) => (
                  <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                ))}
              </dl>
            </div>
          </Reveal>
          <Reveal direction="left" delay={0.15}>
            <Workflow />
          </Reveal>
        </div>
      </section>

      <Services />
      <Experience />
      <Tech />

      <section className={`container ${styles.section}`} id="work" aria-labelledby="work-title">
        <Reveal direction="down" className={styles.sectionHeading}>
          <div>
            <p className={styles.subText}>My work</p>
            <h2 id="work-title">Projects<span>.</span></h2>
          </div>
          <p>Production work at Trip and Event and Microace Software, plus personal projects. Each links to a case study.</p>
        </Reveal>
        <ProjectShowcase projects={allProjects} />
      </section>

      <Contact />
    </main>
  );
}
