import { profile } from "@/data/portfolio";
import Arrow from "./Arrow";
import styles from "./Portfolio.module.css";

export default function Footer() {
  return (
    <footer id="contact" className={styles.footer} aria-labelledby="contact-title">
      <div className={styles.contact}>
        <h2 id="contact-title">Let’s <em>talk.</em></h2>
        <a className={styles.emailLink} href={`mailto:${profile.email}`}>
          {profile.email} <Arrow />
        </a>
      </div>
      <div className={styles.footerBottom}>
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <nav className={styles.socials} aria-label="Contact links">
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub <Arrow />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn <Arrow />
          </a>
          <a href="#top">Back to top <Arrow direction="up" /></a>
        </nav>
      </div>
    </footer>
  );
}
