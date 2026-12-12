import Image from "next/image";
import { profile } from "@/data/portfolio";
import Arrow from "./Arrow";
import HeroWriting, { surnameInkStart } from "./HeroWriting";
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
        <HeroWriting />
        <h1 id="hero-title">
          <span>{firstName}</span>{" "}
          <em style={{ "--surname-ink-start": `${surnameInkStart}ms` }}>{lastName.join(" ")}</em>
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
