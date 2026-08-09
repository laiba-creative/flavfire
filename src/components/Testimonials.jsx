import { useState, useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import testimonialAvatar from "../assets/testimonialAvatar.png";
import styles from "../styles/Testimonials.module.css";

const REVIEWS = [
{
name: "Daniel Carter",
quote:
"Every bite felt like a masterpiece. The atmosphere, flavors, and service were unforgettable.",
},
{
name: "Sara Malik",
quote:
"The Ember Ribeye alone is worth the visit. Best fire-grilled food I've had in the city.",
},
{
name: "James Whitfield",
quote:
"From the moment we sat down, the whole experience felt intentional and warm. We'll be back.",
},
];

export default function Testimonials() {
const sectionRef = useRef(null);

const [index, setIndex] = useState(0);
const [animate, setAnimate] = useState(false);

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

const changeReview = (direction) => {
setAnimate(false);

setTimeout(() => {
setIndex((current) =>
direction === "next"
? (current + 1) % REVIEWS.length
: (current - 1 + REVIEWS.length) % REVIEWS.length
);

setAnimate(true);
}, 150);
};

const review = REVIEWS[index];

return (
<section
      id="reviews"
      ref={sectionRef}
      className={styles.testimonials}
    >

<div className={styles.container}>

<div className={styles.heading}>

<span className={styles.eyebrow}>
Testimonials
</span>

<h2 className={styles.title}>
Loved by Every{" "}
<span className={styles.titleAccent}>
Guest.
</span>
</h2>

</div>


<div className={styles.carousel}>


<button
type="button"
aria-label="Previous testimonial"
className={styles.navButton}
onClick={() => changeReview("prev")}
>
<ArrowLeft className={styles.icon}/>
</button>


<div
className={`${styles.card} ${animate ? styles.active : ""}`}
>


<div className={styles.stars}>

{Array.from({ length: 5 }).map((_, i) => (
<Star
key={i}
className={styles.star}
/>
))}

</div>


<div className={styles.avatarRow}>

<img
src={testimonialAvatar}
alt="Guest"
className={styles.avatar}
/>

<p className={styles.name}>
— {review.name}
</p>

</div>


<p className={styles.quote}>
“{review.quote}”
</p>


<div className={styles.divider}/>


</div>


<button
type="button"
aria-label="Next testimonial"
className={styles.navButton}
onClick={() => changeReview("next")}
>
<ArrowRight className={styles.icon}/>
</button>


</div>


<div className={styles.mobileNav}>

<button
type="button"
className={styles.navButton}
onClick={() => changeReview("prev")}
>
<ArrowLeft className={styles.icon}/>
</button>


<button
type="button"
className={styles.navButton}
onClick={() => changeReview("next")}
>
<ArrowRight className={styles.icon}/>
</button>

</div>


<p className={styles.footerText}>
Every review reflects our commitment to exceptional food,
genuine hospitality, and unforgettable moments shared around the table.
</p>


</div>

</section>
);
}