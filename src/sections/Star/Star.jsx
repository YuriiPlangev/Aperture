import React from "react";
import styles from "./Star.module.scss";
import star from "../../assets/media/images/star.jpg";
import PhotoInfo from "../../components/PhotoInfo/PhotoInfo";

const Star = () => {
  return (
    <section
      className={styles.star}
      style={{
        backgroundImage: `url(${star})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className={styles.star__content}>
        <h3>Star fall in the Himalayas</h3>
        <p>
          Nulla rhoncus feugiat eros quis consectetur. Morbi neque ex,
          condimentum dapibus congue et, vulputate ut ligula.
        </p>
      </div>
      <PhotoInfo time="6''" f="f/11" iso="800" geo="Nepal" />
    </section>
  );
};

export default Star;
