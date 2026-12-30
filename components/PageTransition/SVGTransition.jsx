"use client";

import styles from "./SVGTransition.module.css";
import { useRef, useEffect, useLayoutEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap, MOTION_OK } from "@/lib/gsap";
import { getLocations } from "@/config/locations";

// SVG shapes: same commands and number of points, so GSAP can tween them
const FLAT = "M 0 0 L 100 0 L 100 0 Q 50 0 0 0 Z";
const FULL = "M 0 0 L 100 0 L 100 100 Q 50 100 0 100 Z";

// Ident timings, in seconds
const IDENT_START = 0.3; // first frame worth showing
const IDENT_END = 1.9; // logo has finished drawing (the .mov is only 1.96s)
const IDENT_MAX = 2.5; // stop waiting if the video stalls

export default function SVGTransition() {
  const router = useRouter();
  const pathname = usePathname();

  const root = useRef(null);
  const shape = useRef(null);
  const ident = useRef(null);
  const word = useRef(null);

  // idle → covering → covered → revealing → idle
  const phase = useRef("idle");
  const timeline = useRef(null);
  const identTimer = useRef(null);

  // Both must be true before the new page is revealed
  const pageReady = useRef(false);
  const identDone = useRef(false);

  //1: sweep the colour in over the old page
  const sweep = () => {
    timeline.current?.kill();
    phase.current = "covering";

    const tl = gsap.timeline();
    timeline.current = tl;
    tl.to(shape.current, {
      attr: { d: FULL },
      duration: 0.7,
      ease: "circ.inOut",
    });

    return tl;
  };

  //2: play the ident and city name while the new page loads underneath
  const playIdent = () => {
    const video = ident.current;
    const startedAt = performance.now();

    const finish = () => {
      clearInterval(identTimer.current);
      identDone.current = true;
      revealWhenReady();
    };

    gsap.to(video, { autoAlpha: 1, duration: 0.15 });
    gsap.to(word.current, { autoAlpha: 1, y: 0, duration: 0.4, delay: 0.4 });

    // Follow the video's own clock, so a slow start can't cut it short
    identTimer.current = setInterval(() => {
      const waited = (performance.now() - startedAt) / 1000;
      if (video.ended || video.currentTime >= IDENT_END || waited > IDENT_MAX)
        finish();
    }, 50);

    // Autoplay blocked (e.g. iOS Low Power Mode): carry on without it
    video.play().catch(finish);
  };

  const revealWhenReady = () => {
    if (phase.current !== "covered") return;
    if (pageReady.current && identDone.current) reveal();
  };

  //3: fade the ident, then uncover the new page
  const reveal = () => {
    timeline.current?.kill();
    phase.current = "revealing";

    const tl = gsap.timeline({ onComplete: hide });
    timeline.current = tl;
    tl.to([ident.current, word.current], {
      autoAlpha: 0,
      duration: 0.3,
      overwrite: true,
    }).to(
      shape.current,
      { attr: { d: FLAT }, duration: 0.8, ease: "circ.inOut" },
      "-=0.1",
    );
  };

  //Put everything back to its starting state
  const reset = () => {
    timeline.current?.kill();
    timeline.current = null;
    clearInterval(identTimer.current);
    pageReady.current = false;
    identDone.current = false;

    gsap.killTweensOf([ident.current, word.current]);
    gsap.set(ident.current, { autoAlpha: 0 });
    gsap.set(word.current, { autoAlpha: 0, y: 20 });

    ident.current.pause();
    ident.current.currentTime = IDENT_START;
  };

  //Stop whatever is running and hide, ready for the next click
  const hide = () => {
    reset();
    gsap.set(shape.current, { attr: { d: FLAT } });
    gsap.set(root.current, { autoAlpha: 0 });
    phase.current = "idle";
  };

  //Catch a link click, run the transition, then change the page
  useEffect(() => {
    const onClick = (e) => {
      console.log("current page ");
      //return if not left click,
      //or if command, ctrl, shift or alt was pressed with the mouse click
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
        return;

      const link = e.target.closest?.("a[href]");
      if (!link || link.hasAttribute("download")) return;
      if (link.target && link.target !== "_self") return;

      const url = new URL(link.href);
      if (url.origin !== window.location.origin) return;

      if (url.pathname === window.location.pathname) return; // same page
      if (!window.matchMedia(MOTION_OK).matches) return;

      const from = getLocations(window.location.pathname.slice(1));
      const to = getLocations(url.pathname.slice(1));
      if (!from || !to) return; // only london <--> paris

      e.preventDefault();
      if (phase.current === "covering" || phase.current === "covered") return;

      const href = url.pathname + url.search + url.hash;
      const city = getLocations(url.pathname.slice(1)); // undefined if not a city
      router.prefetch(href);

      // Rewinds the video now, so the seek has the whole sweep to finish
      reset();
      word.current.textContent = city?.slug ?? "";
      root.current.style.setProperty(
        "--wave",
        `var(--${city?.tone ?? "london"})`,
      );
      gsap.set(root.current, { autoAlpha: 1 });

      sweep().call(() => {
        phase.current = "covered";
        router.push(href, { scroll: false });

        // Only the city pages get the ident
        if (city) playIdent();
        else identDone.current = true;
      });
    };

    // Back/forward during a transition: drop it and let the page change.
    const onPopState = () => phase.current !== "idle" && hide();

    // Capture phase, so this runs before any link's own click handler.
    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPopState, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPopState, true);
    };
    // Register once: re-registering on every render loses the Back event.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  //The new page is in place: reveal it once the ident has finished too
  useLayoutEffect(() => {
    if (phase.current !== "covered") return;
    pageReady.current = true;
    revealWhenReady();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <div ref={root} className={styles.transition} aria-hidden="true">
      <svg
        className={styles.svg}
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <path ref={shape} className={styles.color} d={FLAT} />
      </svg>

      <div className={styles.city}>
        <video
          ref={ident}
          className={styles.ident}
          muted
          playsInline
          preload="auto"
        >
          <source
            src="/video/logo/transition.mov"
            type='video/quicktime; codecs="hvc1"'
          />
          <source src="/video/logo/transition.webm" type="video/webm" />
        </video>

        <p ref={word} className={styles.word} />
      </div>
    </div>
  );
}
