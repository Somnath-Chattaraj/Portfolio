import Image from "next/image";
import styles from "./Portfolio.module.css";

export default function ProjectThumbnail({ src, alt, width, height }) {
  return (
    <Image
      className={styles.projectShot}
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes="(max-width: 700px) 86vw, (max-width: 1200px) 42vw, 490px"
    />
  );
}
