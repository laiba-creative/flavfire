import { useEffect, useRef } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import footerLogoMark from "../assets/footerLogoMark.svg";
import footerLogoText from "../assets/footerLogoText.svg";
import styles from "../styles/Footer.module.css";

export default function Footer() {
  const footerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.show);
          } else {
            entry.target.classList.remove(styles.show);
          }
        });
      },
      {
        threshold: 0.2,
      }
    );

    const footer = footerRef.current;

    if (footer) {
      observer.observe(footer);
    }

    return () => {
      if (footer) {
        observer.unobserve(footer);
      }
    };
  }, []);

  return (
    <footer
      id="contact"
      ref={footerRef}
      className={styles.footer}
    >
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              <img
                src={footerLogoMark}
                alt="Flavfire logo mark"
              />

              <img
                src={footerLogoText}
                alt="Flavfire"
              />
            </div>
          </div>

          <div className={styles.column}>
            <h3>
              Hours
            </h3>

            <p>
              Monday — Sunday
            </p>

            <p>
              5:00 PM — 12:00 AM
            </p>
          </div>

          <div className={styles.column}>
            <h3>
              Contact
            </h3>

            <ul>
              <li>
                <MapPin strokeWidth={1.5} />
                <span>
                  Downtown Culinary District
                </span>
              </li>

              <li>
                <Phone strokeWidth={1.5} />
                <span>
                  +1 (000) 000-0000
                </span>
              </li>

              <li>
                <Mail strokeWidth={1.5} />
                <span>
                  hello@flavfire.com
                </span>
              </li>
            </ul>
          </div>
        </div>

        <hr />

        <div className={styles.bottom}>
          <p>
            © {new Date().getFullYear()} FLAVFIRE. All rights reserved.
          </p>
        </div>

        <p className={styles.credit}>
          Designed by DbL — Design by Laiba
        </p>
      </div>
    </footer>
  );
}