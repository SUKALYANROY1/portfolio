import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { profile, projects, skills } from "../portfolio";
import styles from "../detail.module.css";

export const metadata = {
  title: "Résumé",
  description: "Work experience, skills, projects, and education for Sukalyan Roy.",
};

export default function Resume() {
  return (
    <main id="main" className={`container ${styles.detail} ${styles.resume}`}>
      <Link className={styles.back} href="/"><ArrowLeft size={17} aria-hidden="true" /> Portfolio</Link>
      <header className={styles.intro}>
        <p className="eyebrow">Résumé</p>
        <h1>{profile.name}<span>.</span></h1>
        <p className={styles.lead}>Full-Stack Developer · AI &amp; LLM · DevOps</p>
        <p>{profile.location} <span aria-hidden="true">·</span> <a href={`mailto:${profile.email}`}>{profile.email}</a></p>
      </header>
      <div className={styles.copy}>
        <section>
          <h2>Experience</h2>
          <h3>Full Stack Developer &amp; DevOps Engineer · Trip and Event</h3>
          <p>November 2025 – Present</p>
          <ul>
            <li>Developed a multi-tenant Travel CRM with Next.js, NestJS, and PostgreSQL, serving 100 active users across five companies.</li>
            <li>Designed and developed 258 REST APIs and 15 modules. Implemented tenant-scoped permissions, role-based access, and the lead lifecycle for a CRM processing 9,977 leads per month.</li>
            <li>Contributed to travel microservices, AI itinerary generation, travel API integrations, and a multilingual AI interpreter.</li>
            <li>Reduced deployment time from 17 to 8 minutes using containerized infrastructure and resolved 50 bugs and production issues.</li>
          </ul>
          <h3>MERN Full Stack Developer · Microace Software</h3>
          <p>September 2024 – October 2025</p>
          <ul>
            <li>Built and maintained loan management, customer support, and hotel management applications.</li>
            <li>Built responsive frontend components and REST APIs and developed the company website using Next.js.</li>
          </ul>
        </section>
        <section>
          <h2>Skills</h2>
          <dl className={styles.skillList}>
            {skills.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
        </section>
        <section>
          <h2>Projects</h2>
          <ul>
            {projects.map(({ slug, title, date }) => (
              <li key={slug}><Link href={`/work/${slug}`}>{title}</Link> · {date}</li>
            ))}
          </ul>
        </section>
        <section>
          <h2>Education</h2>
          <ul>
            <li>M.Tech, Maulana Abul Kalam Azad University of Technology · 2025</li>
            <li>MCA, Maulana Abul Kalam Azad University of Technology · 2023</li>
            <li>B.Sc., Kalyani Mahavidyalaya · 2021</li>
          </ul>
        </section>
      </div>
      <a className={styles.next} href={profile.github}>GitHub <ArrowUpRight size={17} aria-hidden="true" /></a>
    </main>
  );
}
