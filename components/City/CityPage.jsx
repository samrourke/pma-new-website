"use client";

import styles from "./CityPage.module.css";
import { useRef, useState } from "react";
import { cityTheme, getLocations } from "@/config/locations";

import Nav from "./Nav/Nav";
import useActiveSection from "./Nav/useActiveSection";
import Hero from "./Hero/Hero";
import About from "./About/About";
import Work from "./Work/Work";
import Partners from "./Partners/Partners";
import Contact from "./Contact/Contact";
import Footer from "./Footer/Footer";

/* The whole page for one city. Its content comes from src/config/cities. */
export default function CityPage({ slug }) {
  const city = getLocations(slug);
  const mainRef = useRef(null);
  const workRef = useRef(null);

  const [workProgress, setWorkProgress] = useState(0);
  const activeSection = useActiveSection(mainRef, workProgress);

  const goToWork = (id) => workRef.current?.goToPanel(id);

  return (
    <div style={cityTheme(city)} lang={city.lang}>
      <Nav city={city} onWorkSelect={goToWork} currentSection={activeSection} />

      <main className={styles.main} ref={mainRef}>
        <Hero city={city} onWorkSelect={goToWork} />
        <About city={city} />
        <Work ref={workRef} city={city} onProgress={setWorkProgress} />
        <Partners city={city} />
        <Contact city={city} />
        <Footer city={city} />
      </main>
    </div>
  );
}
