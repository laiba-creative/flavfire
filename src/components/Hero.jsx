import { useEffect, useRef, useState } from "react";
import heroBg from "../assets/Herobg.png";
import styles from "../styles/Hero.module.css";

const heroButtons = [
  {
    label: "Reserve Your Table",
    href: "#reservation",
    type: "primary",
  },
  {
    label: "Explore Menu",
    href: "#full-menu",
    type: "secondary",
  },
];

export default function Hero() {
  const sectionRef = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShow(entry.isIntersecting);
      },
      {
        threshold: 0.25,
      }
    );

    const section = sectionRef.current;

    if (section) {
      observer.observe(section);
    }

    return () => {
      if (section) {
        observer.unobserve(section);
      }
    };
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className={`${styles.hero} ${show ? styles.show : ""}`}
    >
      <div className={styles.heroBackground}>
        <img
          src={heroBg}
          alt=""
          className={styles.backgroundImage}
          aria-hidden="true"
        />

        <div className={styles.heroFade} />
      </div>

      <div className={styles.container}>
        <div className={styles.heroContent}>
          <div className={styles.ratingBox}>
            <span className={styles.ratingAccent}>★★★★★</span>

            <span className={styles.ratingText}>
              4.9 (2,500+ Reviews)
            </span>
          </div>

          <h1 className={styles.title}>
            <span className={styles.titleLine}>
              Where{" "}
              <span className={styles.titleAccent}>
                Flavor
              </span>
            </span>

            <span className={styles.titleLarge}>
              Meets{" "}
              <span className={styles.titleAccent}>
                Fire
              </span>
            </span>
          </h1>

          <p className={styles.description}>
            Experience bold, handcrafted cuisine created with
            premium ingredients, authentic fire techniques,
            and a{" "}
            <span className={styles.descriptionAccent}>
              passion for unforgettable taste.
            </span>
          </p>

          <div className={styles.actions}>
            {heroButtons.map((button) => (
              <a
                key={button.label}
                href={button.href}
                className={
                  button.type === "primary"
                    ? styles.primaryButton
                    : styles.secondaryButton
                }
              >
                {button.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}