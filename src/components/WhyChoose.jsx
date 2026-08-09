import { useEffect, useRef, useState } from "react";
import ellipse1 from "../assets/ellipse1.png";
import ellipse2 from "../assets/ellipse2.png";
import ellipse3 from "../assets/ellipse3.png";
import styles from "../styles/WhyChoose.module.css";

const FEATURES = [
  {
    number: "01",
    title: "Premium Ingredients",
    description: "Only the finest ingredients, carefully selected every day.",
    image: ellipse3,
  },
  {
    number: "02",
    title: "Fire-Crafted Cooking",
    description: "Open flames create bold, unforgettable flavor.",
    image: ellipse1,
  },
  {
    number: "03",
    title: "Refined Hospitality",
    description: "Every guest is welcomed with warmth and care.",
    image: ellipse2,
  },
];


export default function WhyChoose(){

  const sectionRef = useRef(null);
  const [show,setShow] = useState(false);


  useEffect(()=>{

    const observer = new IntersectionObserver(
      ([entry])=>{

        if(entry.isIntersecting){
          setShow(true);
        }
        else{
          setShow(false);
        }

      },
      {
        threshold:.25,
      }
    );


    if(sectionRef.current){
      observer.observe(sectionRef.current);
    }


    return()=>observer.disconnect();

  },[]);



return(

<section
  id="why-choose"
  ref={sectionRef}
  className={`${styles.whyChoose} ${show ? styles.show : ""}`}
>


<div className={styles.container}>


<div className={styles.grid}>


{/* LEFT CONTENT */}

<div className={styles.copy}>


<span className={styles.eyebrow}>
Why Choose Flavfire
</span>


<h2 className={styles.title}>
The Art of{" "}
<span className={styles.titleAccent}>
Fire.
</span>
</h2>


<p className={styles.description}>
Every detail at{" "}
<span className={styles.descriptionAccent}>
FLAVFIRE
</span>{" "}
is intentional, from carefully selected ingredients
to the flame that brings each dish to life.
</p>



<div className={styles.process}>


<p className={styles.processTitle}>
Process
</p>


<div className={styles.processFlow}>


<span className={styles.processStep}>
Select Menu
</span>


<span className={styles.processArrow}>
→
</span>


<span className={styles.processStep}>
Reserve Table
</span>


<span className={styles.processArrow}>
→
</span>


<span className={styles.processStep}>
Enjoy Experience
</span>


</div>


</div>



</div>





{/* RIGHT FEATURES */}


<ul className={styles.list}>


{FEATURES.map((feature,index)=>(

<li
key={feature.number}
className={styles.item}
style={{
"--delay":`${index * 150}ms`
}}
>


<div className={styles.imageWrap}>


<div className={styles.plateRotate}>


<img
src={feature.image}
alt={feature.title}
/>


</div>


</div>



<div>


<p className={styles.number}>
{feature.number}
</p>


<h3 className={styles.itemTitle}>
{feature.title}
</h3>


<p className={styles.itemText}>
{feature.description}
</p>


</div>



</li>


))}


</ul>


</div>


</div>


</section>


);

}