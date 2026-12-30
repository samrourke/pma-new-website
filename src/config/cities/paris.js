/* Paris: content and identity. Same shape as london.js.
   DRAFT: the French here needs checking by the Paris office. */

import { parisPartners } from "@/data/partners";
import { parisPhotos } from "@/data/photos";

export const paris = {
  slug: "paris",
  tone: "paris", // page colour: a palette token from globals.css
  ink: "offWhite", // text colour that reads on that tone
  name: "Paris",
  lang: "fr",
  otherCity: "london",

  // Shown in search results
  description:
    "De la création à la post-production, PMA accompagne les campagnes vidéo du cinéma et de la télévision.",

  hero: {
    video: "/video/clip_04.mp4", // the homepage plays this too
    slogan: ["Élargir", "le public"], // one entry per line
    scrollDown: "Faire défiler",
  },

  logo: {
    mov: "/video/logo/paris-crop-comp.mov",
    webm: "/video/logo/paris-crop.webm",
    still: "/video/logo/paris-frame-cropped.png", // coloured, for light backgrounds
    alt: "PMA Paris",
  },

  nav: {
    about: "À propos",
    contact: "Contact",
    otherCity: "Londres",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
  },

  // id is used by the code, so never change or translate it. label is what people see.
  work: [
    { id: "creative", label: "Création", video: "/video/trailer.mp4" },
    { id: "junkets", label: "Junkets", video: "/video/press.mp4" },
    { id: "post", label: "Post-production", video: "/video/trailer.mp4" },
  ],
  workNavTheme: "light", // nav colour over the videos: light = cream, as the blue is hard to read

  workText: {
    play: "Voir la vidéo",
    close: "Fermer la vidéo",
  },

  about: {
    title: "À propos",
    photos: parisPhotos,
    // One entry per paragraph. Wrap it in { highlight: "..." } to make it bold.
    text: [
      "PMA est une famille soudée de créatifs qui donne vie aux campagnes de films et de séries.",
      { highlight: "De bout en bout." },
      "Junkets internationaux, avant-premières, post-production, contenus digitaux : depuis plus de vingt ans, nous faisons vivre les histoires auprès du public, au-delà de l’écran.",
    ],
  },

  partners: {
    title: "Nos partenaires",
    logos: parisPartners,
  },

  contact: {
    title: "Contactez-nous",
    intro:
      "Nous aimons autant retrouver nos clients qu'en rencontrer de nouveaux. Vous lancez une campagne\u00a0?",
    introEnd: "Parlons-en.", // underlined

    routes: [
      {
        label: "Paris",
        email: "paris-email@pmafilmtv.com",
        description: "Pour toute demande adressée au bureau de Paris",
      },
      {
        label: "Général",
        email: "info@pmafilmtv.com",
        description: "Demandes générales et nouveaux projets",
      },
      {
        label: "Junkets",
        email: "junkets@pmafilmtv.com",
        description: "Junkets presse et réservations",
      },
      {
        label: "Production",
        email: "production@pmafilmtv.com",
        description: "Création et production",
      },
      {
        label: "Post-production",
        email: "post@pmafilmtv.com",
        description: "Demandes de post-production",
      },
    ],
  },

  footer: {
    privacy: "Politique de confidentialité",
    cookies: "Politique de cookies",
    london: "Londres",
    paris: "Paris",
  },
};
