import Link from "next/link";

// SVGTransition catches the click and runs the city transition
export default function CityLink({ href, className, children }) {
  return (
    <Link href={href} className={className} data-nav-item>
      {children}
    </Link>
  );
}
