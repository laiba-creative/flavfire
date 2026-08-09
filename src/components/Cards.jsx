import styles from "../styles/Cards.module.css";

export default function Cards({dish,index,show}){

  const {name,description,price,image}=dish;

  return(
    <article
      className={`${styles.card} ${show ? styles.visible : ""}`}
      style={{
        "--delay":`${index*180}ms`
      }}
    >
      <div className={styles.imageWrap}>
        <img
          src={image}
          alt={name}
        />
      </div>

      <div className={styles.content}>
        <div>
          <h3 className={styles.title}>
            {name}
          </h3>

          <p className={styles.description}>
            {description}
          </p>
        </div>

        <span className={styles.price}>
          {price}
        </span>
      </div>
    </article>
  );
}