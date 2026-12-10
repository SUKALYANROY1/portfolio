import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import ProjectVisual from "../../project-visual";
import ChatbotDemo from "../../chatbot-demo";
import { allProjects, metrics, workflow } from "../../portfolio";
import styles from "../../detail.module.css";

const caseStudies = allProjects;

// The whole page depends on the slug, so there is no shared shell to prefetch
// across project links. Each case study is still prerendered statically.
export const instant = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = caseStudies.find((item) => item.slug === slug);
  if (!project) notFound();
  return { title: project.title, description: project.summary };
}

export default async function CaseStudy({ params }) {
  const { slug } = await params;
  const project = caseStudies.find((item) => item.slug === slug);
  if (!project) notFound();

  const isCrm = slug === "travel-crm";
  const other = caseStudies[(caseStudies.indexOf(project) + 1) % caseStudies.length];

  return (
    <main id="main" className={`container ${styles.detail}`}>
      <Link className={styles.back} href="/#work">
        <ArrowLeft size={17} aria-hidden="true" /> Projects
      </Link>
      <header className={styles.intro}>
        <p className="eyebrow">{project.context}</p>
        <h1>{project.title}<span>.</span></h1>
        <p className={styles.lead}>{project.summary}</p>
        <ul className="tags" aria-label="Technologies">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>
      </header>
      <ProjectVisual slug={slug} />
      {isCrm && (
        <dl className={styles.metrics} aria-label="Travel CRM impact">
          {metrics.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
      )}
      <div className={styles.copy}>
        {project.sections.map(([heading, text]) => (
          <section key={heading}><h2>{heading}</h2><p>{text}</p></section>
        ))}
      </div>
      {isCrm && (
        <section className={styles.example} aria-labelledby="crm-example">
          <h2 id="crm-example">How a lead becomes a booking</h2>
          <p>A sample Darjeeling inquiry shows how the CRM connects company permissions, agent follow-up, quotations, and bookings.</p>
          <ol className={styles.steps}>
            {workflow.map((stage) => (
              <li key={stage.name}>
                <h3>{stage.name}</h3>
                <p>{stage.description}</p>
                <p><strong>{stage.engineering}</strong></p>
              </li>
            ))}
          </ol>
        </section>
      )}
      {slug === "document-chatbot" && <ChatbotDemo />}
      <Link className={styles.next} href={`/work/${other.slug}`}>{other.title} <ArrowRight size={19} aria-hidden="true" /></Link>
    </main>
  );
}
