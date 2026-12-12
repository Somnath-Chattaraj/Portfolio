"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import styles from "./Portfolio.module.css";

const motionQuery = "(prefers-reduced-motion: no-preference)";
const maximumAngle = 11;
const parkedAngle = [6, -10];

function subscribeToMotion(onChange) {
  const preference = window.matchMedia(motionQuery);
  preference.addEventListener("change", onChange);
  return () => preference.removeEventListener("change", onChange);
}

function prefersMotion() {
  return window.matchMedia(motionQuery).matches;
}

function clampAngle(angle) {
  return Math.min(maximumAngle, Math.max(-maximumAngle, angle));
}

export default function ProjectThumbnail({ title, tone, src, alt, width, height }) {
  const canTilt = useSyncExternalStore(subscribeToMotion, prefersMotion, () => false);
  const [isTilted, setIsTilted] = useState(false);
  const imageRef = useRef(null);
  const frameRef = useRef(0);
  const touchStart = useRef(null);
  const didDrag = useRef(false);

  useEffect(() => () => cancelAnimationFrame(frameRef.current), []);

  function tilt(rotateX = 0, rotateY = 0) {
    cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      const transform = rotateX || rotateY
        ? `perspective(48rem) rotateX(${clampAngle(rotateX)}deg) rotateY(${clampAngle(rotateY)}deg) translateZ(8px)`
        : "none";
      imageRef.current?.style.setProperty("--project-tilt", transform);
    });
  }

  function restoreTilt() {
    if (isTilted) tilt(...parkedAngle);
    else tilt();
  }

  function startPointer(event) {
    if (!event.isPrimary) return;
    didDrag.current = false;
    if (event.pointerType === "touch") {
      touchStart.current = { x: event.clientX, y: event.clientY };
    }
  }

  function movePointer(event) {
    if (!event.isPrimary) return;

    if (event.pointerType === "touch") {
      const origin = touchStart.current;
      if (!origin) return;
      const x = event.clientX - origin.x;
      if (!didDrag.current && Math.abs(x) < 8) return;
      didDrag.current = true;
      tilt((origin.y - event.clientY) / 7, x / 6);
      return;
    }

    if (isTilted) return;
    const { left, top, width, height } = event.currentTarget.parentElement.getBoundingClientRect();
    const x = (event.clientX - left) / width - 0.5;
    const y = (event.clientY - top) / height - 0.5;
    tilt(-y * maximumAngle * 2, x * maximumAngle * 2);
  }

  function endPointer(event) {
    if (!event.isPrimary || event.pointerType !== "touch") return;
    touchStart.current = null;
    restoreTilt();
  }

  function toggleTilt(event) {
    if (event.detail > 0 && didDrag.current) return;
    setIsTilted(!isTilted);
    if (isTilted) tilt();
    else tilt(...parkedAngle);
  }

  return (
    <div className={`${styles.projectVisual} ${styles[tone]}`}>
      <Image
        ref={imageRef}
        className={styles.projectShot}
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(max-width: 700px) 86vw, (max-width: 1200px) 42vw, 490px"
      />
      {canTilt && (
        <button
          type="button"
          className={styles.projectTiltControl}
          aria-label={`3D preview of ${title}`}
          aria-pressed={isTilted}
          onClick={toggleTilt}
          onPointerDown={startPointer}
          onPointerMove={movePointer}
          onPointerUp={endPointer}
          onPointerCancel={endPointer}
          onPointerLeave={restoreTilt}
        >
          <span className={styles.projectTiltBadge} aria-hidden="true">3D</span>
        </button>
      )}
    </div>
  );
}
