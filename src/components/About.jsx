import { skills } from "@/data/portfolio";
import Arrow from "./Arrow";
import Section from "./Section";
import styles from "./Portfolio.module.css";

export default function About() {
  return (
    <Section id="about" title="About me">
      <div className={styles.about}>
        <div className={styles.foundations} id="education">
          <article className={styles.education}>
            <h3>Jadavpur University</h3>
            <p className={styles.degree}>B.E. in Information Technology</p>
            <p>Kolkata, West Bengal · Aug 2023–Jun 2027 (expected)</p>
            <h4>Relevant coursework</h4>
            <p>
              Computer science fundamentals, data structures and algorithms,
              distributed systems, operating systems, and database management.
            </p>
          </article>

          <article className={styles.achievements}>
            <h3>Outside the classroom</h3>
            <ul>
              <li>
                <h4>Codeforces Specialist</h4>
                <p>700+ algorithmic problems solved on LeetCode.</p>
                <div className={styles.inlineLinks}>
                  <a href="https://codeforces.com/profile/somnath910" target="_blank" rel="noopener noreferrer">
                    Codeforces <Arrow />
                  </a>
                  <a href="https://leetcode.com/u/Somnath160/" target="_blank" rel="noopener noreferrer">
                    LeetCode <Arrow />
                  </a>
                </div>
              </li>
              <li>
                <h4>16th nationally and 143rd globally</h4>
                <p>IMC Trading Prosperity 4.</p>
              </li>
              <li>
                <h4>Top 8 of 400+ teams</h4>
                <p>East India Blockchain Summit Hackathon, IIT Kharagpur.</p>
              </li>
            </ul>
          </article>
        </div>
        <div className={styles.skills}>
          <h3>Engineering toolkit</h3>
          <dl>
            {skills.map((group) => (
              <div key={group.title}>
                <dt>{group.title}</dt>
                <dd>{group.items}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
