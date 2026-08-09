import { useState } from "react";
import styles from "../styles/Navbar.module.css";
import logoMark from "../assets/logoMark.svg";
import logoText from "../assets/logoText.svg";

const NAV_LINKS = [
  {
    label: "Home",
    href: "#home",
  },
  {
    label: "Menu",
    href: "#full-menu",
  },
  {
    label: "Philosophy",
    href: "#philosophy",
  },
  {
    label: "Experience",
    href: "#why-choose",
  },
  {
    label: "Reviews",
    href: "#reviews",
  },
  {
    label: "Contact",
    href: "#contact",
  },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function handleLinkClick() {
    setMenuOpen(false);
  }

  return (
    <header className={styles.navbar}>
      <div className={styles.container}>
        <a href="#home" className={styles.logo} onClick={handleLinkClick}>
          <img
            src={logoMark}
            alt="FLAVFIRE logo"
            className={styles.logoMark}
          />

          <img
            src={logoText}
            alt="FLAVFIRE"
            className={styles.logoText}
          />
        </a>

        <nav
          className={`${styles.navLinks} ${
            menuOpen ? styles.navLinksOpen : ""
          }`}
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={styles.navLink}
              onClick={handleLinkClick}
            >
              {link.label}
            </a>
          ))}

          <a
            href="#reservation"
            className={styles.reserveButton}
            onClick={handleLinkClick}
          >
            Reserve Table
          </a>
        </nav>

        <button
          type="button"
          className={`${styles.menuButton} ${
            menuOpen ? styles.menuButtonOpen : ""
          }`}
          onClick={() => setMenuOpen((current) => !current)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}