import Image from "next/image";
import { profile } from "@/data/portfolio";
import Arrow from "./Arrow";
import styles from "./Portfolio.module.css";

export default function Hero() {
  const [firstName, ...lastName] = profile.name.split(" ");

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.heroMain}>
        <p className={styles.heroLocation}>
          <span aria-hidden="true" />
          {profile.role} in {profile.location}
        </p>
        <h1 id="hero-title">
          <span>{firstName}</span>{" "}
          <span className={styles.heroSurname}>{lastName.join(" ")}</span>
          <svg className={styles.heroFlourish} viewBox="0 0 260 22" fill="none" aria-hidden="true">
            <path
              d="M3 16C63 3 162 2 232 7c32 2 30 8 7 11-12 2-26 2-39 2"
              pathLength="1"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </h1>
        <p className={styles.heroIntro}>
          I build software across product and infrastructure, from Android
          gestures to the backend systems that keep applications running.
        </p>
        <div className={styles.actions}>
          <a href="#work" className={styles.primaryButton}>
            Explore my work <Arrow direction="down" />
          </a>
          <a
            href={profile.resume}
            download="Somnath-Chattaraj-Resume.pdf"
            className={styles.textLink}
          >
            Download résumé <Arrow direction="down" />
          </a>
        </div>
      </div>

      <figure className={styles.heroPortrait}>
        <div className={styles.portraitFrame}>
          <Image
            src="/images/somnath-portrait.webp"
            alt="Somnath Chattaraj standing on a sunlit garden path"
            width={960}
            height={1200}
            sizes="(max-width: 700px) 88vw, (max-width: 1150px) 34vw, 360px"
            preload
          />
        </div>
      </figure>

      <div className={styles.heroFoot}>
        <a href="#experience" className={styles.previousRole}>
          <span className={styles.previousRoleMark} aria-hidden="true">
            <Image src="/brands/google-g.png" alt="" width={45} height={45} />
          </span>
          <span>Previously at <strong>Google</strong></span>
          <Arrow direction="down" />
        </a>
        <div className={styles.socials} aria-label="Social profiles">
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub <Arrow />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}
