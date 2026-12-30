/* The city sites. Each one is described in ./cities: edit content there. */

import { london } from "./cities/london";
import { paris } from "./cities/paris";

export const locations = [london, paris];

// Returns the city for a slug, or undefined if the page isn't a city
export const getLocations = (slug) => locations.find((s) => s.slug === slug);

// Colours for the page wrapper. Shared CSS uses these, never --london or --paris.
export const cityTheme = (city) => ({
  "--city-accent": `var(--${city.tone})`,
  "--city-accent-alt": `var(--${getLocations(city.otherCity).tone})`,
});
