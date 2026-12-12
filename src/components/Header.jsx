import { profile } from "@/data/portfolio";
import Arrow from "./Arrow";
import ThemeToggle from "./ThemeToggle";
import styles from "./Portfolio.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <a className={styles.wordmark} href="#top" aria-label={`${profile.name}, home`}>
        SC<span>.</span>
      </a>
      <nav aria-label="Main navigation" className={styles.nav}>
        <a href="#experience">Experience</a>
        <a href="#work">Work</a>
        <a href="#about">About</a>
      </nav>
      <div className={styles.headerActions}>
        <a className={styles.headerContact} href="#contact">
          Contact <Arrow />
        </a>
        <ThemeToggle />
      </div>
    </header>
  );
}
