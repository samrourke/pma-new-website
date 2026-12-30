"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import ScrollToPlugin from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

/* Pins the section and slides its three panels over each other.
   Returns goToPanel(id), which scrolls to a panel. */
export default function useWorkScroll(sectionRef, panelsRef, work, onProgress) {
  const timelineRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const panels = panelsRef.current;

    // Reduced motion: the CSS stacks the panels as a normal page
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ctx;
    let cancelled = false;

    // Measure only once the fonts and videos have their final size
    const ready = async () => {
      const videos = [...section.querySelectorAll("video")];
      await document.fonts?.ready;
      await Promise.all(
        videos.map(
          (video) =>
            video.readyState >= 1 ||
            new Promise((resolve) => {
              video.addEventListener("loadedmetadata", resolve, { once: true });
              video.addEventListener("error", resolve, { once: true });
            }),
        ),
      );
      await new Promise(requestAnimationFrame);
      await new Promise(requestAnimationFrame);
    };

    ready().then(() => {
      if (cancelled) return;

      ctx = gsap.context(() => {
        const [first, second, third] = panels;

        gsap.set(first, { yPercent: 0, filter: "brightness(1)" });
        gsap.set(second, { yPercent: 100, filter: "brightness(0)" });
        gsap.set(third, { yPercent: 200, filter: "brightness(0)" });

        const tl = gsap.timeline({
          defaults: { ease: "none", duration: 1 },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${window.innerHeight * 3.4}`,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            refreshPriority: 1,
            fastScrollEnd: true,
            onUpdate: (self) => onProgress(Number(self.progress.toFixed(2))),
          },
        });
        timelineRef.current = tl;

        // Each label marks where that panel fills the screen
        tl.addLabel(work[0].id)
          .to(first, { yPercent: -10, opacity: 0.8 })
          .to(second, { yPercent: 0, filter: "brightness(1)" }, "<")
          .addLabel(work[1].id)
          .to(second, { yPercent: -10, opacity: 0.8 }, ">")
          .to(
            third,
            { yPercent: 0, filter: "brightness(1)", duration: 1.2 },
            "<-0.6",
          )
          .addLabel(work[2].id);
      }, section);

      ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
      gsap.killTweensOf(window);
      timelineRef.current = null;
      ctx?.revert();
    };
  }, [sectionRef, panelsRef, work, onProgress]);

  return (id) => {
    const tl = timelineRef.current;

    // No timeline with reduced motion, so go straight to the panel
    if (!tl) {
      const index = work.findIndex((item) => item.id === id);
      panelsRef.current[index]?.scrollIntoView();
      return;
    }

    ScrollTrigger.refresh();
    requestAnimationFrame(() => {
      const { start, end } = tl.scrollTrigger;
      const progress = tl.labels[id] / tl.duration();

      gsap.to(window, {
        scrollTo: { y: start + (end - start) * progress, autoKill: false },
        duration: 0.1,
        ease: "power2.out",
        overwrite: true,
      });
    });
  };
}
