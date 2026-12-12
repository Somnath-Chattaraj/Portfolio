import { projects } from "@/data/portfolio";
import Arrow from "./Arrow";
import ProjectThumbnail from "./ProjectThumbnail";
import Section from "./Section";
import VideoDemo from "./VideoDemo";
import styles from "./Portfolio.module.css";

export default function Projects() {
  return (
    <Section
      id="work"
      title="Selected work"
      description="Six projects, from a real-time chess platform to an event-driven workflow engine."
    >
      <div className={styles.projects}>
        {projects.map((project) => (
          <article key={project.id} className={styles.project}>
            <div className={`${styles.projectVisual} ${styles[project.tone]}`}>
              <ProjectThumbnail
                src={project.image}
                alt={project.imageAlt}
                width={project.imageWidth}
                height={project.imageHeight}
              />
            </div>

            <div className={styles.projectContent}>
              <p className={styles.projectKind}>{project.kind}</p>
              <h3>{project.title}</h3>
              <p className={styles.projectSummary}>{project.summary}</p>

              <div className={styles.projectLinks}>
                {project.video ? (
                  <VideoDemo href={project.demo} label={project.demoLabel} />
                ) : project.demo && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer">
                    {project.demoLabel} <Arrow />
                    <span className="sr-only"> for {project.title}</span>
                  </a>
                )}
                <a href={project.source} target="_blank" rel="noopener noreferrer">
                  Source code <Arrow />
                  <span className="sr-only"> for {project.title}</span>
                </a>
              </div>

              <details className={styles.architecture}>
                <summary>
                  Architecture & trade-offs
                  <span aria-hidden="true" />
                </summary>
                <div className={styles.technicalNotes}>
                  <h4>{project.subtitle}</h4>
                  <p>{project.detail}</p>
                  <ul className={styles.tags} aria-label="Technologies">
                    {project.tools.map((tool) => <li key={tool}>{tool}</li>)}
                  </ul>
                  <p className={styles.projectMetric}>
                    <strong>{project.metric}</strong> {project.qualifier}
                  </p>
                  <ul className={styles.detailList}>
                    {project.architecture.map((line) => <li key={line}>{line}</li>)}
                  </ul>
                  <p><strong>Trade-off.</strong> {project.tradeoff}</p>
                  <p className={styles.imageCredit}>{project.capture}</p>
                  <div className={styles.evidenceLinks}>
                    {project.evidence.map((item) => (
                      <a key={item.url} href={item.url} target="_blank" rel="noopener noreferrer">
                        {item.label} <Arrow />
                      </a>
                    ))}
                  </div>
                </div>
              </details>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
