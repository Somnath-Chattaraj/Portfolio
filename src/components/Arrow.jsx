import styles from "./Portfolio.module.css";

const paths = {
  down: "M12 4v16m-6-6 6 6 6-6",
  up: "M12 20V4m-6 6 6-6 6 6",
  "up-right": "M6 18 18 6M6 6h12v12",
};

export default function Arrow({ direction = "up-right", ...props }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={styles.arrow}
      data-direction={direction}
      {...props}
    >
      <path d={paths[direction]} />
    </svg>
  );
}
