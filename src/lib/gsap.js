"use client";

/*
 * One place to register GSAP plugins. Import gsap (and friends) from here
 * in client components so every plugin is registered exactly once.
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, useGSAP);

gsap.defaults({ ease: "power3.out", duration: 1 });

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/* Smoothly scroll to an in-page anchor through Lenis when it's running. */
export function scrollToId(id) {
  const target = id === "home" ? 0 : document.getElementById(id);
  if (target === null) return;

  const lenis = window.__lenis;

  if (lenis) {
    // If Lenis was paused (e.g. the mobile menu is open) restart it first —
    // starting it later would cancel this scroll.
    if (lenis.isStopped) lenis.start();
    lenis.scrollTo(target, { duration: 1.6 });
  } else if (target === 0) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    target.scrollIntoView({ behavior: "smooth" });
  }
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
