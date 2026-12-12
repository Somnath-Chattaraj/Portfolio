"use client";
import { useRef, useState } from "react";
import Arrow from "./Arrow";
import styles from "./Portfolio.module.css";
export default function VideoDemo({ href, label }) {
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  function close() {
    dialogRef.current.close();
  }
  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={styles.videoTrigger}
        onClick={() => {
          setPlaying(true);
          dialogRef.current.showModal();
        }}
        aria-haspopup="dialog"
      >
        {label} <Arrow />
        <span className="sr-only"> for AutoFlow</span>
      </button>
      <dialog
        ref={dialogRef}
        className={styles.videoDialog}
        aria-labelledby="video-title"
        onCancel={() => setPlaying(false)}
        onClose={() => {
          setPlaying(false);
          triggerRef.current?.focus();
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) close();
        }}
      >
        <div className={styles.dialogHeader}>
          <h3 id="video-title">AutoFlow — demo walkthrough</h3>
          <button
            type="button"
            onClick={close}
            autoFocus
            aria-label="Close video preview"
          >
            Close ×
          </button>
        </div>
        <div className={styles.videoViewport}>
          {playing && (
            <iframe
              src="https://www.youtube-nocookie.com/embed/30KZ1txxvWY?autoplay=1"
              title="AutoFlow workflow automation demo"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          )}
        </div>
        <p>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
          >
            Watch on YouTube
          </a>
        </p>
      </dialog>
    </>
  );
}
