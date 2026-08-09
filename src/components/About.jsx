import { useEffect, useRef, useState } from "react";
import { ChefHat, Flame, Sparkles } from "lucide-react";
import chefPhilosophy from "../assets/chefPhilosophy.png";
import styles from "../styles/About.module.css";

const STATS = [
  {
    icon: ChefHat,
    value: "15+",
    label: "Expert Chefs",
  },
  {
    icon: Sparkles,
    value: "25+",
    label: "Signature Dishes",
  },
  {
    icon: Flame,
    value: "8+",
    label: "Years Experience",
  },
];

export default function About() {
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
      id="philosophy"
      ref={sectionRef}
      className={`${styles.about} ${show ? styles.show : ""}`}
    >
      <div className={styles.container}>
        <div className={styles.imageWrap}>
          <img
            src={chefPhilosophy}
            alt="Chef preparing signature dishes"
          />

          <div className={styles.imageAccent} />
        </div>

        <div className={styles.content}>
          <span className={styles.eyebrow}>
            Our Philosophy
          </span>

          <h2 className={styles.title}>
            Crafted by Flame.
            <br />
            Inspired by{" "}
            <span className={styles.titleAccent}>
              Flavor.
            </span>
          </h2>

          <p className={styles.description}>
            At{" "}
            <span className={styles.descriptionAccent}>
              FLAVFIRE
            </span>
            , every dish tells a story of{" "}
            <span className={styles.descriptionStrong}>
              passion, precision, and creativity
            </span>
            . Our chefs combine traditional fire cooking techniques
            with modern culinary artistry to create{" "}
            <span className={styles.descriptionStrong}>
              flavors that stay with you.
            </span>
          </p>

          <div className={styles.stats}>
            {STATS.map(({ icon: Icon, value, label }, index) => (
              <div
                key={label}
                className={styles.statItem}
                style={{
                  "--delay": `${index * 150}ms`,
                }}
              >
                <Icon
                  className={styles.statIcon}
                  strokeWidth={1.5}
                />

                <p className={styles.statValue}>
                  {value}
                </p>

                <p className={styles.statLabel}>
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}