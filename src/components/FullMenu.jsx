import { useEffect, useRef, useState } from "react";
import fullMenuPlate from "../assets/fullMenuPlate.png";
import styles from "../styles/FullMenu.module.css";

const CATEGORIES = {
  Steaks: [
    {
      name: "Ember Ribeye",
      description:
        "Rich marbling, rosemary butter, fire-seared to perfection.",
      price: "$48",
    },
    {
      name: "Firehouse Sirloin",
      description:
        "Rich marbling, rosemary butter, fire-seared to perfection.",
      price: "$44",
    },
    {
      name: "Black Pepper Steak",
      description:
        "Rich marbling, rosemary butter, fire-seared to perfection.",
      price: "$46",
    },
    {
      name: "Smoked T-Bone",
      description:
        "Smoked to perfection with our signature spice blend.",
      price: "$52",
    },
  ],

  Pasta: [
    {
      name: "Truffle Fire Pasta",
      description:
        "Handcrafted pasta infused with creamy truffle sauce.",
      price: "$32",
    },
    {
      name: "Smoked Tomato Linguine",
      description:
        "Slow-roasted tomatoes, basil oil, shaved parmesan.",
      price: "$28",
    },
  ],

  Chicken: [
    {
      name: "Flame Herb Chicken",
      description:
        "Marinated with fresh herbs and grilled over fire for a bold finish.",
      price: "$29",
    },
    {
      name: "Charred Citrus Chicken",
      description:
        "Citrus marinade, ember-roasted, finished with herb oil.",
      price: "$27",
    },
  ],

  Seafood: [
    {
      name: "Whole Branzino",
      description:
        "Citrus embers, salsa verde, shaved fennel salad.",
      price: "$34",
    },
    {
      name: "Smoked Salmon Fillet",
      description:
        "Cedar-smoked, honey glaze, charred lemon.",
      price: "$36",
    },
  ],
};

export default function FullMenu() {
  const [active, setActive] = useState("Steaks");
  const [show, setShow] = useState(false);
  const sectionRef = useRef(null);

  const items = CATEGORIES[active];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
        } else {
          setShow(false);
        }
      },
      {
        threshold: 0.25,
      }
    );

    const currentSection = sectionRef.current;

    if (currentSection) {
      observer.observe(currentSection);
    }

    return () => {
      if (currentSection) {
        observer.unobserve(currentSection);
      }
    };
  }, []);

  return (
    <section
      id="full-menu"
      ref={sectionRef}
      className={`${styles.fullMenu} ${show ? styles.show : ""}`}
    >
      <div className={styles.container}>
        <div className={styles.heading}>
          <p className={styles.eyebrow}>
            Our Menu
          </p>

          <h2 className={styles.title}>
            Discover Every{" "}
            <span className={styles.titleAccent}>
              Flavor.
            </span>
          </h2>

          <div className={styles.accentBar} />

          <p className={styles.description}>
            Browse our complete collection of expertly crafted dishes,
            made with premium ingredients and bold fire-grilled flavor.
          </p>
        </div>

        <div className={styles.tabs}>
          {Object.keys(CATEGORIES).map((cat, index) => (
            <div
              key={cat}
              className={styles.tabGroup}
            >
              {index > 0 && (
                <span className={styles.tabDivider} />
              )}

              <button
                type="button"
                onClick={() => setActive(cat)}
                className={`${styles.tabButton} ${
                  active === cat
                    ? styles.tabButtonActive
                    : ""
                }`}
              >
                {cat}
              </button>
            </div>
          ))}
        </div>

        <div className={styles.content}>
          <ul className={styles.list}>
            {items.map((item, index) => (
              <li
                key={item.name}
                style={{
                  "--delay": `${index * 0.12}s`,
                }}
              >
                <div className={styles.listItem}>
                  <div>
                    <p className={styles.itemName}>
                      {item.name}
                    </p>

                    <p className={styles.itemDescription}>
                      {item.description}
                    </p>
                  </div>

                  <p className={styles.itemPrice}>
                    {item.price}
                  </p>
                </div>

                {index < items.length - 1 && (
                  <hr className={styles.divider} />
                )}
              </li>
            ))}
          </ul>

          <div className={styles.imageWrap}>
            <img
              src={fullMenuPlate}
              alt="Signature fire-grilled plate"
            />
          </div>
        </div>

        <div className={styles.footerBar}>
          <p className={styles.footerText}>
            <span className={styles.footerTextAccent}>
              Ready to experience these
            </span>{" "}
            <span className={styles.footerTextEmber}>
              flavors?
            </span>
            <br />
            Reserve your table today and enjoy an unforgettable dining
            experience.
          </p>

          <a
            href="#reservation"
            className={styles.footerButton}
          >
            Reserve Your Table
          </a>
        </div>
      </div>
    </section>
  );
}