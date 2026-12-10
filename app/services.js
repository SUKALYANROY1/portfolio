import { ArrowUpRight, Cloud, CodeXml, Database, Server, Workflow, Wrench } from "lucide-react";
import { Reveal, Tilt } from "./motion";
import styles from "./page.module.css";

const services = [
  {
    title: "Full-Stack Development",
    description: "Build responsive web applications and connect them to backend services.",
    icon: CodeXml,
    skills: ["React", "Next.js", "TypeScript"],
  },
  {
    title: "Backend & API Development",
    description: "Design REST APIs, authentication, and role-based access for business applications.",
    icon: Server,
    skills: ["Node.js", "NestJS", "REST APIs"],
  },
  {
    title: "CRM & Business Automation",
    description: "Build tools to manage leads, prepare quotations, and turn inquiries into bookings.",
    icon: Workflow,
    skills: ["Multi-tenant CRM", "Access control", "Integrations"],
  },
  {
    title: "Database Integration",
    description: "Model application data, define entity relationships, and write database migrations.",
    icon: Database,
    skills: ["PostgreSQL", "Prisma", "TypeORM"],
  },
  {
    title: "Cloud & Deployment",
    description: "Containerize applications, deploy them to AWS, and automate delivery workflows.",
    icon: Cloud,
    skills: ["AWS EC2", "Docker", "CI/CD"],
  },
  {
    title: "Application Maintenance",
    description: "Investigate production issues, fix bugs, and refactor code as applications evolve.",
    icon: Wrench,
    skills: ["Debugging", "Refactoring", "Production support"],
  },
];

export default function Services() {
  return (
    <section className={`container ${styles.section} ${styles.services}`} id="services" aria-labelledby="services-title">
      <Reveal direction="down" className={styles.sectionHeading}>
        <div>
          <p className={styles.subText}>What I do</p>
          <h2 id="services-title">Services<span>.</span></h2>
        </div>
      </Reveal>
      <div className={styles.serviceGrid}>
        {services.map(({ title, description, icon: Icon, skills }, index) => (
          <Reveal key={title} direction="right" delay={0.1 * index}>
            <Tilt className={styles.serviceBorder}>
              <article className={styles.serviceCard}>
            <span className={styles.serviceIcon}><Icon size={22} aria-hidden="true" /></span>
            <h3>{title}</h3>
            <p>{description}</p>
            <ul className="tags" aria-label="Technologies and skills">
              {skills.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
              </article>
            </Tilt>
          </Reveal>
        ))}
      </div>
      <a className={styles.inlineLink} href="#contact">Discuss your project <ArrowUpRight size={17} aria-hidden="true" /></a>
    </section>
  );
}
