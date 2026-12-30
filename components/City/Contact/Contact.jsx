import styles from "./Contact.module.css";
import Header from "../../Header/Header";

export default function Contact({ city }) {
  const { title, intro, introEnd, routes } = city.contact;

  return (
    <section id="contact" className={styles.contact} data-nav-theme="cream">
      <Header
        title={title}
        textColor="var(--city-accent)"
        align="flex-start"
        paddingT="var(--padding-topbottom)"
        textAlign="left"
      />

      <div className={styles.inner}>
        <div className={styles.intro}>
          <p className={styles.copy}>
            {intro} <span className={styles.em}>{introEnd}</span>
          </p>
        </div>

        <div className={styles.routes}>
          {routes.map((route) => (
            <div key={route.email} className={styles.route}>
              <div className={styles.routeMeta}>
                <p className={styles.routeLabel}>{route.label}</p>
                <p className={styles.routeDescription}>{route.description}</p>
              </div>

              <a href={`mailto:${route.email}`} className={styles.link}>
                {route.email}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
