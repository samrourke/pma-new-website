"use client";

import styles from "./Partners.module.css";
import Header from "../../Header/Header";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Partners({ city }) {
  const sectionRef = useRef(null);
  const logoRefs = useRef([]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      const logos = logoRefs.current.filter(Boolean);
      if (!logos.length) return;

      gsap.set(logos, {
        autoAlpha: 0,
      });

      const shuffled = [...logos].sort(() => Math.random() - 0.5);

      gsap.to(shuffled, {
        autoAlpha: 0.9,
        duration: 0.45,
        stagger: 0.05,
        ease: "power2.out",
        scrollTrigger: {
          trigger: section,
          start: "top 50%",
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={styles.partners}
      data-nav-theme="black"
      id="partners"
    >
      <div className={styles.headerWrap}>
        <Header
          title={city.partners.title}
          textColor="var(--offWhite)"
          align="flex-end"
          paddingT={"var(--padding-topbottom)"}
          textAlign="left"
        />
      </div>

      <div className={styles.logoGrid}>
        {city.partners.logos.map((logo, i) => (
          <img
            key={i}
            src={logo}
            className={styles.logo}
            alt=""
            ref={(el) => {
              logoRefs.current[i] = el;
            }}
          />
        ))}
      </div>
    </section>
  );
}
