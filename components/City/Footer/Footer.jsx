import styles from "./Footer.module.css";
import Image from "next/image";
import Link from "next/link";

// Same footer for every city. The tagline stays in English.
export default function Footer({ city }) {
  const { footer } = city;

  return (
    <footer className={styles.footer} data-nav-theme="accent">
      <div className={styles.logoContainer}>
        <Image
          className={styles.logo}
          src="/images/pma-white.png"
          width={446}
          height={176}
          alt="PMA Logo"
        />
        <div className={styles.tag} lang="en">
          <h1 className={styles.tagline}>Core Values</h1>
          <h1 className={styles.tagline}>Branded Content</h1>
          <h1 className={styles.tagline}>Growing Audiences</h1>
        </div>
        <div className={styles.bottomMeta}>
          <div className={styles.legal}>
            <Link href="/privacy-policy" className={styles.legalLink}>
              {footer.privacy}
            </Link>
            <Link href="/cookie-policy" className={styles.legalLink}>
              {footer.cookies}
            </Link>
          </div>
          <p className={styles.meta}>© PMA Film & TV</p>
        </div>
      </div>

      <div className={styles.info}>
        <div className={styles.locations}>
          <div className={styles.location}>
            <h3>{footer.london}</h3>
            <p>22-24 Ely Place</p>
            <p>3rd Floor</p>
            <p>London</p>
            <p>EC1N 6TE</p>
          </div>
          <div className={styles.location}>
            <h3>{footer.paris}</h3>
            <p>38 Rue Charlot</p>
            <p>75003</p>
            <p>Paris</p>
            <p>France</p>
          </div>
        </div>
        <div className={styles.socialDiv}>
          <a
            className={styles.socialLink}
            href="https://vimeo.com/pmafilmtv"
            target="_blank"
            rel="noreferrer"
          >
            <img
              className={styles.socialImg}
              src="/images/socials/vimeo.png"
              alt="Vimeo"
            />
          </a>

          <a
            className={styles.socialLink}
            href="https://www.instagram.com/pmafilms/"
            target="_blank"
            rel="noreferrer"
          >
            <img
              className={styles.socialImg}
              src="/images/socials/insta.png"
              alt="Instagram"
            />
          </a>
          <a
            className={styles.socialLink}
            href="https://uk.linkedin.com/company/pma-film-television"
            target="_blank"
            rel="noreferrer"
          >
            <img
              className={styles.socialImg}
              src="/images/socials/linkedIn.png"
              alt="LinkedIn"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
