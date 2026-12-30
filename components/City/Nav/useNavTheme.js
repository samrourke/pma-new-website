"use client";

import { useEffect, useState } from "react";

// True while a section marked data-nav-theme="dark" sits behind the nav
export default function useNavTheme() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const visible = new Set();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) =>
          isIntersecting ? visible.add(target) : visible.delete(target),
        );
        setIsDark(visible.size > 0);
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 },
    );

    document
      .querySelectorAll('[data-nav-theme="dark"]')
      .forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return isDark;
}
