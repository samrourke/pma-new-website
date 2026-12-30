import { site } from "@/src/config/site";

/*
 * Per-page metadata with a canonical URL and matching OG/Twitter tags.
 *
 *   export const metadata = pageMetadata({
 *     title: "Services",
 *     description: "What we offer...",
 *     path: "/services",
 *   });
 *
 * The title is slotted into the template in layout.js ("Services | Site Name").
 */
export function pageMetadata({ title, description, path = "/", image }) {
  const ogImage = image || site.ogImage;

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: title ? `${title} | ${site.name}` : site.title,
      description: description || site.description,
      url: path,
      images: [ogImage],
    },
    twitter: {
      title: title ? `${title} | ${site.name}` : site.title,
      description: description || site.description,
      images: [ogImage.url || ogImage],
    },
  };
}
