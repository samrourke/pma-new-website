/* ============================================================
   SITE CONFIG  —  Fill this in first on every new project.
   Metadata, sitemap, robots, nav, footer and structured data
   all read from here, so nothing else needs hunting down.
   ============================================================ */

export const site = {
  name: "Swell HR",
  // Used as the default <title> on the home page. Lead with what
  // the business does + where, then the brand name.
  title:
    "Straightforward HR Support & Workplace Mediation in London | Swell HR",
  // ~150–160 characters. Written for humans; shown in search results.
  description:
    "Bespoke, common-sense HR support and workplace mediation for charities, purpose-led organisations and small businesses. Straightforward HR, without the stress.",

  // Production URL, no trailing slash. Drives canonicals, OG urls & sitemap.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.example.co.uk",

  locale: "en_GB",
  lang: "en-GB",

  // Social share image in /public. Ideal size: 1200 × 630.
  ogImage: {
    url: "/World.png",
    width: 980,
    height: 980,
    alt: "Swell HR",
  },

  // Browser UI colour on mobile — usually matches --background.
  themeColor: "#ECE6D9",

  // Contact details — used in the footer and structured data.
  email: "hello@example.co.uk",
  phone: "", // e.g. "+44 20 1234 5678"

  // Leave any blank to omit.
  address: {
    street: "",
    locality: "London",
    postcode: "",
    country: "GB",
  },

  // Full URLs. Linked in the footer and listed as `sameAs` for Google.
  socials: {
    instagram: "",
    facebook: "",
    linkedin: "",
    tiktok: "",
  },

  // schema.org type — e.g. "LocalBusiness", "ProfessionalService",
  // "WeddingService", "MusicGroup", "Person", "Organization".
  priceRange: "", // e.g. "££" or "£450 - £750"

  schemaType: "ProfessionalService",
  // Five plain-language destinations (see brand doc). Everything lives on
  // one scrolling page, so each link points at a section id.
  nav: [
    { name: "Home", href: "/", id: "home" },
    { name: "Our Approach", href: "/#statement", id: "statement" },
    { name: "How We Help", href: "/#help", id: "help" },
    { name: "The Team", href: "/#about", id: "about" },
    { name: "Get in touch", href: "/#contact", id: "contact" },
  ],
};

export const socialLinks = Object.entries(site.socials)
  .filter(([, href]) => href)
  .map(([name, href]) => ({ name, href }));
