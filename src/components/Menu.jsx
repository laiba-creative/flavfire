import { useEffect, useRef, useState } from "react";
import Cards from "./Cards";
import dishRibeye from "../assets/dishRibeye.png";
import dishChicken from "../assets/dishchicken.png";
import dishPasta from "../assets/dishpasta.png";
import styles from "../styles/Menu.module.css";

const DISHES = [
  {
    name: "Ember Ribeye",
    description:
      "Slow-grilled perfection with a smoky crust and rich, tender flavor.",
    price: "$48",
    image: dishRibeye,
  },
  {
    name: "Flame Herb Chicken",
    description:
      "Marinated with fresh herbs and grilled over fire for a bold finish.",
    price: "$29",
    image: dishChicken,
  },
  {
    name: "Truffle Fire Pasta",
    description:
      "Handcrafted pasta infused with creamy truffle sauce.",
    price: "$32",
    image: dishPasta,
  },
];

export default function Menu() {
  const sectionRef = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShow(entry.isIntersecting);
      },
      {
        threshold: 0.2,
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
      ref={sectionRef}
      className={`${styles.menu} ${show ? styles.show : ""}`}
    >
      <div className={styles.container}>
        <header className={styles.heading}>
          <p className={styles.eyebrow}>
            The Menu
          </p>

          <h2 className={styles.title}>
            Our{" "}
            <span className={styles.titleAccent}>
              Signature
            </span>{" "}
            Creations
          </h2>
        </header>

        <div className={styles.cardsGrid}>
          {DISHES.map((dish, index) => (
            <Cards
              key={dish.name}
              dish={dish}
              index={index}
              show={show}
            />
          ))}
        </div>

        <div className={styles.footerBar}>
          <p className={styles.footerText}>
            Explore our complete collection of fire-crafted specialties,
            prepared with{" "}
            <span className={styles.footerTextStrong}>
              premium ingredients, bold flavors, and timeless culinary craftsmanship.
            </span>
          </p>

          <a
            href="#full-menu"
            className={styles.footerButton}
          >
            Explore Menu
          </a>
        </div>
      </div>
    </section>
  );
}