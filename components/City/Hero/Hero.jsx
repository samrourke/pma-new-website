"use client";

import styles from "./Hero.module.css";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { transitionStore } from "../../PageTransition/transitionstore";

/* Arriving from the homepage, keep its video playing instead of starting a new one */
function takeVideo(slot, city) {
  const { activeVideoEl, city: from } = transitionStore;
  transitionStore.activeVideoEl = null;
  transitionStore.city = null;

  if (activeVideoEl && from === city.slug) {
    gsap.set(activeVideoEl, { clearProps: "all" });
    activeVideoEl.className = "";
    return activeVideoEl;
  }

  const current = slot.querySelector("video");
  if (current) return current;

  const video = document.createElement("video");
  video.src = city.hero.video;
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  return video;
}

// onWorkSelect(id) scrolls to a panel in the work section
export default function Hero({ city, onWorkSelect }) {
  const { hero, work } = city;
  const videoSlotRef = useRef(null);
  const contentRef = useRef(null);

  useLayoutEffect(() => {
    const slot = videoSlotRef.current;
    const video = takeVideo(slot, city);
    slot.replaceChildren(video);
    video.play().catch(() => {}); // autoplay blocked: the first frame stays

    const ctx = gsap.context(() => {
      gsap.set(`.${styles.line}, .${styles.workLink}, .${styles.cueWrap}`, {
        autoAlpha: 0,
        y: 24,
      });

      gsap
        .timeline()
        .to(
          `.${styles.line}`,
          { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out" },
          0.28,
        )
        .to(
          `.${styles.workLink}`,
          { autoAlpha: 1, y: 0, duration: 0.03, stagger: 0.4 },
          "+=0.5",
        )
        .to(
          `.${styles.cueWrap}`,
          { autoAlpha: 1, y: 0, duration: 0.3, ease: "power2.out" },
          "<",
        );

      gsap.to(`.${styles.cue}`, {
        y: 6,
        duration: 1,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
      });
    }, contentRef);

    return () => ctx.revert();
  }, [city]);

  return (
    <section id="hero" className={styles.hero} data-nav-theme="video">
      <div ref={videoSlotRef} className={styles.video} />
      <div className={styles.overlay} />

      <div ref={contentRef} className={styles.content}>
        <h1
          className={styles.slogan}
          style={{ color: `var(--${hero.sloganTone})` }}
        >
          {hero.slogan.map((line) => (
            <span key={line} className={styles.line}>
              {line}{" "}
            </span>
          ))}
        </h1>

        <div className={styles.workLinks}>
          {work.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              className={styles.workLink}
              onClick={() => onWorkSelect(id)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className={styles.cueWrap}>
          <button
            type="button"
            className={styles.cue}
            aria-label={hero.scrollDown}
            onClick={() =>
              document
                .getElementById("about")
                .scrollIntoView({ behavior: "smooth" })
            }
          >
            <span className={styles.arrow}>↓</span>
          </button>
        </div>
      </div>
    </section>
  );
}
