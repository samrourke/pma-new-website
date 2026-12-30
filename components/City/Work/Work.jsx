"use client";

import styles from "./Work.module.css";
import { useEffect, useImperativeHandle, useRef, useState } from "react";
import { createPortal } from "react-dom";
import useWorkScroll from "./useWorkScroll";

/* Full-screen video panels that slide over each other while the section is pinned.
   The page calls ref.goToPanel(id), and onProgress reports the scroll from 0 to 1. */
export default function Work({ city, onProgress, ref }) {
  const { work, workText, workNavTheme } = city;
  const sectionRef = useRef(null);
  const panelsRef = useRef([]);
  const [activeVideo, setActiveVideo] = useState(null);

  const goToPanel = useWorkScroll(sectionRef, panelsRef, work, onProgress);
  useImperativeHandle(ref, () => ({ goToPanel }));

  return (
    <>
      {/* useActiveSection looks for this id */}
      <section
        id="what"
        className={styles.work}
        ref={sectionRef}
        data-nav-theme={workNavTheme}
      >
        <div className={styles.stack}>
          {work.map(({ id, label, video }, i) => (
            <article
              key={id}
              ref={(el) => {
                panelsRef.current[i] = el;
              }}
              className={styles.panel}
            >
              <video
                className={styles.video}
                src={video}
                autoPlay
                muted
                loop
                playsInline
              />

              <div className={styles.content}>
                <h2>{label}</h2>

                <button
                  type="button"
                  className={styles.watchButton}
                  onClick={() => setActiveVideo({ label, video })}
                >
                  {workText.play}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {activeVideo && (
        <VideoModal
          {...activeVideo}
          lang={city.lang}
          closeLabel={workText.close}
          onClose={() => setActiveVideo(null)}
        />
      )}
    </>
  );
}

/* Rendered in <body>: inside <main> its z-index could never beat the nav */
function VideoModal({ label, video, lang, closeLabel, onClose }) {
  // While open: Escape closes it and the page behind can't scroll
  useEffect(() => {
    const onKeyDown = (e) => e.key === "Escape" && onClose();

    document.body.style.overflow = "hidden";
    window.__lenis?.stop(); // Lenis scrolls the page itself, ignoring overflow
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.__lenis?.start();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return createPortal(
    <div
      className={styles.modal}
      lang={lang}
      role="dialog"
      aria-modal="true"
      aria-label={label}
    >
      <button
        type="button"
        className={styles.closeButton}
        onClick={onClose}
        aria-label={closeLabel}
      >
        X
      </button>

      <div className={styles.modalBackdrop} onClick={onClose} />

      <div className={styles.modalInner}>
        <video
          className={styles.modalVideo}
          src={video}
          controls
          autoPlay
          playsInline
        />
      </div>
    </div>,
    document.body,
  );
}
