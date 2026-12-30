"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "@/lib/gsap";
import styles from "./MobileMenu.module.css";
import CityLink from "../../CityLink";

const socials = [
  {
    name: "Vimeo",
    href: "https://vimeo.com/pmafilmtv",
    icon: "/images/socials/vimeo.png",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/pmafilms/",
    icon: "/images/socials/insta.png",
  },
  {
    name: "LinkedIn",
    href: "https://uk.linkedin.com/company/pma-film-television",
    icon: "/images/socials/linkedIn.png",
  },
];

export default function MobileMenu({ city, links, isDark }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const toggleRef = useRef(null);
  const panelRef = useRef(null);
  const tlRef = useRef(null);

  // Close on ESC, on a click outside, or when the desktop nav takes over
  useEffect(() => {
    if (!open) return;

    const close = () => setOpen(false);
    const onKey = (e) => e.key === "Escape" && close();
    const onDown = (e) => !wrapRef.current?.contains(e.target) && close();
    const desktop = window.matchMedia("(min-width: 901px)");

    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    desktop.addEventListener("change", close);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  // Build the open animation once
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const wrap = wrapRef.current;
    const panel = panelRef.current;
    const toggle = toggleRef.current;

    const ctx = gsap.context(() => {
      const items = wrap.querySelectorAll(`.${styles.item}`);
      const logo = wrap.querySelector(`.${styles.logoDiv}`);

      gsap.set(panel, { autoAlpha: 0, y: -20 });
      gsap.set(items, { autoAlpha: 0, y: 18 });
      gsap.set(logo, { autoAlpha: 0, y: 16 });
      gsap.set(toggle, { border: "1px solid" });

      tlRef.current = gsap
        .timeline({ paused: true })
        .to(toggle, { border: "0px solid", duration: 0.01 })
        .to(panel, { autoAlpha: 1, y: 0, duration: 0.32 })
        .to(
          items,
          { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.08 },
          "-=0.12",
        )
        .to(logo, { autoAlpha: 1, y: 0, duration: 0.35 }, "-=0.28");
    }, wrap);

    return () => {
      ctx.revert();
      tlRef.current = null;
    };
  }, []);

  // Play it, and lock the page behind the menu
  useEffect(() => {
    if (!open) return;

    tlRef.current?.play(0);
    document.body.style.overflow = "hidden";
    return () => {
      tlRef.current?.reverse();
      document.body.style.overflow = "";
    };
  }, [open]);

  const renderLink = (link) => (
    <button
      key={link.id}
      type="button"
      className={styles.item}
      onClick={() => {
        setOpen(false);
        link.onClick();
      }}
    >
      {link.label}
    </button>
  );

  return (
    <div ref={wrapRef} className={styles.widgetWrap}>
      <div className={styles.buttonWrap}>
        <button
          ref={toggleRef}
          type="button"
          className={`${styles.toggle} ${isDark ? styles.dark : styles.light} ${
            open ? styles.open : ""
          }`}
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? city.nav.closeMenu : city.nav.openMenu}
          aria-expanded={open}
        >
          <span className={styles.icon} aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
      </div>

      <div
        ref={panelRef}
        className={`${styles.panel} ${open ? styles.isOpen : ""}`}
        inert={!open}
      >
        <div className={styles.logoDiv}>
          <Link href="/">
            <Image
              className={styles.logo}
              src="/images/pma-white.png"
              alt="PMA"
              width={446}
              height={177}
            />
          </Link>
        </div>

        <nav className={styles.nav}>
          {renderLink(links.about)}
          {links.work.map(renderLink)}
          <CityLink
            href={`/${city.otherCity}`}
            className={`${styles.item} ${styles.cityLink}`}
          >
            {city.nav.otherCity}
          </CityLink>
          {renderLink(links.contact)}
        </nav>

        <div className={styles.socialDiv}>
          {socials.map(({ name, href, icon }) => (
            <a key={name} href={href} target="_blank" rel="noreferrer">
              <img className={styles.socialImg} src={icon} alt={name} />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
