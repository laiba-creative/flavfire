import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import reserveChef from "../assets/reserveChef.png";
import styles from "../styles/Reserve.module.css";

export default function Reserve() {
  const [submitted, setSubmitted] = useState(false);
  const sectionRef = useRef(null);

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

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section
  id="reservation"
  ref={sectionRef}
  className={styles.reserve}
>
      <div className={styles.container}>
        <div className={styles.cardWrap}>
          <div className={styles.card}>
            {submitted ? (
              <div className={styles.success}>
                <h2 className={styles.title}>
                  Reservation{" "}
                  <span className={styles.titleAccent}>
                    Confirmed.
                  </span>
                </h2>

                <p className={styles.description}>
                  Thank you for choosing FLAVFIRE. We look forward
                  to creating an unforgettable dining experience for you.
                </p>
              </div>
            ) : (
              <>
                <div className={styles.heading}>
                  <span className={styles.eyebrow}>
                    Reserve Your Table
                  </span>

                  <h2 className={styles.title}>
                    Make It{" "}
                    <span className={styles.titleAccent}>
                      Memorable.
                    </span>
                  </h2>

                  <p className={styles.description}>
                    Reserve your table and experience bold,
                    fire-crafted flavors in an unforgettable setting.
                  </p>
                </div>

                <form
                  className={styles.form}
                  onSubmit={handleSubmit}
                >
                  <div className={styles.row}>
                    <div className={styles.field}>
                      <label
                        htmlFor="reserve-name"
                        className={styles.label}
                      >
                        Full Name
                      </label>

                      <input
                        id="reserve-name"
                        type="text"
                        className={styles.input}
                        placeholder="Your name"
                        required
                      />
                    </div>

                    <div className={styles.field}>
                      <label
                        htmlFor="reserve-email"
                        className={styles.label}
                      >
                        Email
                      </label>

                      <input
                        id="reserve-email"
                        type="email"
                        className={styles.input}
                        placeholder="your@email.com"
                        required
                      />
                    </div>
                  </div>

                  <div className={styles.row}>
                    <div className={styles.field}>
                      <label
                        htmlFor="reserve-date"
                        className={styles.label}
                      >
                        Date
                      </label>

                      <input
                        id="reserve-date"
                        type="date"
                        className={styles.input}
                        required
                      />
                    </div>

                    <div className={styles.field}>
                      <label
                        htmlFor="reserve-guests"
                        className={styles.label}
                      >
                        Guests
                      </label>

                      <div className={styles.inputIconWrap}>
                        <select
                          id="reserve-guests"
                          defaultValue="2"
                          className={styles.select}
                        >
                          {[1, 2, 3, 4, 5, 6, "7+"].map((n) => (
                            <option key={n} value={n}>
                              {n} {n === 1 ? "Guest" : "Guests"}
                            </option>
                          ))}
                        </select>

                        <ChevronDown
                          className={styles.inputIcon}
                          size={20}
                          strokeWidth={1.5}
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className={styles.submitButton}
                  >
                    Book Your Experience
                  </button>
                </form>
              </>
            )}
          </div>

          <div className={styles.imageSide}>
            <img
              src={reserveChef}
              alt="Chef preparing a dish"
            />
          </div>
        </div>
      </div>
    </section>
  );
}