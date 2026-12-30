"use client";

import { useEffect, useState } from "react";

/* The id of the section on screen, for the nav highlight.
   The work section is pinned while its panels scroll, so its panel comes
   from workProgress (0 to 1). Without it, no work link is highlighted. */
export default function useActiveSection(containerRef, workProgress) {
  const [section, setSection] = useState("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setSection(visible.target.id);
      },
      // The section crossing the middle of the screen, however tall it is
      { rootMargin: "-50% 0px -50% 0px" },
    );

    containerRef.current
      .querySelectorAll("section")
      .forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [containerRef]);

  if (section !== "what" || workProgress == null) return section;
  if (workProgress < 0.4) return "creative";
  if (workProgress < 0.7) return "junkets";
  return "post";
}
