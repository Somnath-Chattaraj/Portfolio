import Image from "next/image";
import { androidContributions } from "@/data/portfolio";
import Arrow from "./Arrow";
import Section from "./Section";
import styles from "./Portfolio.module.css";

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <article className={styles.experience}>
        <div className={styles.roleMeta}>
          <span className={styles.companyMark} aria-hidden="true">
            <Image src="/brands/google-g.png" alt="" width={105} height={105} />
          </span>
          <h3>Google</h3>
          <p className={styles.roleName}>Software engineering intern</p>
          <p className={styles.roleDate}>May–Aug 2026 · Bengaluru, India</p>
        </div>
        <div className={styles.roleContent}>
          <h4>A smoother Android Recents.</h4>
          <p>
            I worked with teams across Android’s framework and UI rendering
            layers to build and test three task-switching interactions, including
            highlighted-task zoom and dynamic task-card scaling.
          </p>
          <dl className={styles.impact}>
            <div>
              <dt>4%</dt>
              <dd>fewer dropped frames</dd>
            </div>
            <div>
              <dt>20+</dt>
              <dd>test scenarios</dd>
            </div>
            <div>
              <dt>100+</dt>
              <dd>code reviews incorporated</dd>
            </div>
          </dl>
          <div className={styles.contributions}>
            <h5>Android Open Source Project · Launcher3</h5>
            <ul>
              {androidContributions.map((contribution) => (
                <li key={contribution.hash}>
                  <a href={contribution.url} target="_blank" rel="noopener noreferrer">
                    <span>{contribution.title}</span>
                    <code>{contribution.hash.slice(0, 7)}</code>
                    <Arrow />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </Section>
  );
}
