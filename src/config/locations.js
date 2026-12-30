/* ============================================================
   SERVICES  —  The single source for the four service levels.
   Feeds the cards on the home page, each service page and the
   sitemap, so a service only ever needs editing here.

   Copy status
   - `card`, `title`, `who` and `quote` come from the client copy doc
     (quotes are word for word: don't reword them).
   - `lead`, `signs`, `includes[].text`, `note` and `steps` are DRAFT,
     expanded from that doc. Laurie needs to check them before launch.
   ============================================================ */

export const locations = [
  {
    slug: "london",
    tone: "london", // page colour: a palette token from globals.css
    ink: "offWhite", // text colour that reads on that tone
  },
  {
    slug: "paris",
    tone: "paris", // page colour: a palette token from globals.css
    ink: "offWhite", // text colour that reads on that tone
  },
];

//Return the service that matches the slug
export const getLocations = (slug) => locations.find((s) => s.slug === slug);

/* The service after this one, looping back round to the first. */
export const getNextService = (slug) =>
  locations[
    (locations.findIndex((s) => s.slug === slug) + 1) % locations.length
  ];
