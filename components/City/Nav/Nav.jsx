"use client";

import Link from "next/link";
import styles from "./Nav.module.css";
import MobileMenu from "./MobileMenu";
import useNavTheme from "./useNavTheme";
import CityLink from "../../CityLink";
import gsap from "gsap";
import { useEffect, useRef } from "react";

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  window.history.pushState(null, "", `#${id}`);
}

// onWorkSelect(id) scrolls to a panel in the work section
export default function Nav({ city, onWorkSelect, currentSection }) {
  const isDark = useNavTheme();

  useEffect(() => {
    const items = document.querySelectorAll(`[data-nav-item]`);

    gsap.fromTo(
      items,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 1, delay: 0.5 },
    );
  }, []);

  const links = {
    about: {
      id: "about",
      label: city.nav.about,
      onClick: () => scrollToSection("about"),
    },
    work: city.work.map(({ id, label }) => ({
      id,
      label,
      onClick: () => onWorkSelect(id),
    })),
    contact: {
      id: "contact",
      label: city.nav.contact,
      onClick: () => scrollToSection("contact"),
    },
  };

  return (
    <header
      className={`${styles.wrap} ${isDark ? styles.dark : ""}`}
      lang={city.lang}
    >
      <div className={styles.inner}>
        <nav className={styles.nav}>
          {[links.about, ...links.work, links.contact].map((link) => (
            <button
              key={link.id}
              type="button"
              className={`${styles.link} ${
                currentSection === link.id ? styles.active : ""
              }`}
              onClick={link.onClick}
              data-nav-item
            >
              {link.label}
            </button>
          ))}

          <CityLink href={`/${city.otherCity}`} className={styles.link}>
            {city.nav.otherCity}
          </CityLink>
        </nav>

        <MobileMenu city={city} links={links} isDark={isDark} />

        <div className={styles.logoWrap}>
          <Link href="/">
            <video
              className={styles.logoVideo}
              autoPlay
              muted
              playsInline
              preload="auto"
            >
              <source src={city.logo.mov} type='video/mp4; codecs="hvc1"' />
              <source src={city.logo.webm} type="video/webm" />
            </video>

            <img
              className={styles.logoImg}
              src={city.logo.still}
              alt={city.logo.alt}
            />
          </Link>
        </div>
      </div>
    </header>
  );
}
