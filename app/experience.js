import { Reveal } from "./motion";
import { experiences } from "./portfolio";
import styles from "./sections.module.css";

export default function Experience() {
  return (
    <section className={`container ${styles.section}`} id="experience" aria-labelledby="experience-title">
      <Reveal direction="down">
        <p className={styles.subText}>What I have done so far</p>
        <h2 className={styles.headText} id="experience-title">Work experience<span>.</span></h2>
      </Reveal>
      <ol className={styles.timeline}>
        {experiences.map((job, index) => (
          <li key={job.company} className={styles.timelineItem}>
            <span className={styles.timelineIcon} aria-hidden="true">{job.initials}</span>
            <p className={styles.timelineDate}>{job.date}</p>
            <Reveal direction={index % 2 ? "left" : "right"} className={styles.timelineCard}>
              <h3>{job.title}</h3>
              <p className={styles.company}>{job.company}</p>
              <ul>
                {job.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
