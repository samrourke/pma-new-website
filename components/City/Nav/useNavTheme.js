"use client";

import { useEffect, useState } from "react";

/* The data-nav-theme of the section behind the nav: video, accent, black or cream.
   Each has a matching class in Nav.module.css. */
export default function useNavTheme() {
  const [theme, setTheme] = useState("video");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const behind = entries.find((entry) => entry.isIntersecting);
        if (behind) setTheme(behind.target.dataset.navTheme);
      },
      // A thin strip through the middle of the nav
      { rootMargin: "-5% 0px -94% 0px" },
    );

    document
      .querySelectorAll("[data-nav-theme]")
      .forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return theme;
}
