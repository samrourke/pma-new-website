/* London: content and identity. Shared layout and styling live in components/City. */

import { londonPartners } from "@/data/partners";
import { londonPhotos } from "@/data/photos";

export const london = {
  slug: "london",
  tone: "london", // page colour: a palette token from globals.css
  ink: "offWhite", // text colour that reads on that tone
  name: "London",
  lang: "en-GB",
  otherCity: "paris",

  // Shown in search results
  description:
    "From creative conception to post production, we are the entertainment industry's go-to agency for full service video marketing",

  hero: {
    video: "/video/clip_02.mp4", // the homepage plays this too
    slogan: ["Growing", "Audiences"], // one entry per line
    scrollDown: "Scroll down",
  },

  logo: {
    mov: "/video/logo/london-crop-comp.mov",
    webm: "/video/logo/london-crop.webm",
    still: "/video/logo/london-frame-cropped.png", // coloured, for light backgrounds
    alt: "PMA London",
  },

  nav: {
    about: "About",
    contact: "Contact",
    otherCity: "Paris",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },

  // id is used by the code, so never change or translate it. label is what people see.
  work: [
    { id: "creative", label: "Creative", video: "/video/trailer.mp4" },
    { id: "junkets", label: "Junkets", video: "/video/press.mp4" },
    { id: "post", label: "Post", video: "/video/trailer.mp4" },
  ],
  workNavTheme: "dark", // nav colour over the videos: dark = city colour, light = cream

  workText: {
    play: "Play reel",
    close: "Close video",
  },

  about: {
    title: "About Us",
    photos: londonPhotos,
    // One entry per paragraph. Wrap it in { highlight: "..." } to make it bold.
    text: [
      "PMA is a wonderful family of creative thinkers and enthusiastic do-ers. And we’re expert in bringing film and tv campaigns to life.",
      "It’s okay to say it if it’s true. We’re super good at it.",
      "With busy offices in London and Paris, we have been the Europe’s favourite, complete and ever-friendly production solution for over 20 years. A reputation and an attitude we bring to every job, big or small.",
      { highlight: "We create. We plan. We shoot. We edit." },
      "You can see the thousands of global press junkets, world premieres, events, commercials, promos and launches we have produced online, and over the years every kind of video content from TikToks to long-form documentary.. but to save you the time trawling the internet, just drop us a line and we can tell you what we’re about.",
      "Come on it. It’s pretty fun in here :-)",
    ],
  },

  partners: {
    title: "Our Partners",
    logos: londonPartners,
  },

  contact: {
    title: "Get In Touch",
    intro:
      "We are always excited to work with existing clients and new people so if you're launching a campaign,",
    introEnd: "let's talk.", // underlined

    routes: [
      {
        label: "General",
        email: "info@pmafilmtv.com",
        description: "General enquiries and new business",
      },
      {
        label: "Junkets",
        email: "junkets@pmafilmtv.com",
        description: "Press junkets and publicity bookings",
      },
      {
        label: "Production",
        email: "production@pmafilmtv.com",
        description: "Creative production enquiries",
      },
      {
        label: "Post",
        email: "post@pmafilmtv.com",
        description: "Post production enquiries",
      },
      {
        label: "Paris",
        email: "paris-email@pmafilmtv.com",
        description: "For all enquiries for our Paris office.",
      },
    ],
  },

  footer: {
    privacy: "Privacy Policy",
    cookies: "Cookie Policy",
    london: "London",
    paris: "Paris",
  },
};
