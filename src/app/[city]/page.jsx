import CityPage from "../../../components/City/CityPage";
import { getLocations, locations } from "@/config/locations";

/* Builds /london and /paris, one page for each city in src/config/locations.js.
   Any other address is a 404. */
export const dynamicParams = false;

export const generateStaticParams = () =>
  locations.map(({ slug }) => ({ city: slug }));

export async function generateMetadata({ params }) {
  const { name, description } = getLocations((await params).city);
  return { title: name, description };
}

export default async function Page({ params }) {
  const { city } = await params;
  return <CityPage key={city} slug={city} />;
}
