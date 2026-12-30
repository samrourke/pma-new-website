"use client";

import styles from "./About.module.css";
import Image from "next/image";
import Header from "../../Header/Header";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About({ city }) {
  const { title, photos, text } = city.about;
  const sectionRef = useRef(null);
  const photoRefs = useRef([]);

  // Deal the photos out one by one as the section arrives
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        photoRefs.current,
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.3,
          stagger: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 25%",
            once: true,
          },
        },
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={styles.about}
      data-nav-theme="accent"
      id="about"
    >
      <Header
        title={title}
        textColor="var(--offWhite)"
        align="flex-end"
        paddingT="var(--padding-topbottom)"
        textAlign="left"
      />

      <div className={styles.inner}>
        <div className={styles.right}>
          <div className={styles.collage}>
            {photos.map((src, i) => (
              <div
                key={src}
                className={styles.collageItem}
                ref={(el) => {
                  photoRefs.current[i] = el;
                }}
              >
                <Image
                  src={src}
                  alt=""
                  width={600}
                  height={600}
                  className={styles.collageImage}
                />
              </div>
            ))}
          </div>
        </div>

        <div className={styles.left}>
          <div className={styles.copy}>
            {text.map((paragraph) =>
              paragraph.highlight ? (
                <p key={paragraph.highlight} className={styles.highlight}>
                  {paragraph.highlight}
                </p>
              ) : (
                <p key={paragraph}>{paragraph}</p>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
