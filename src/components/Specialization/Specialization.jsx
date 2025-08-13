import styles from "./Specialization.module.scss";
import btnIcon from "../../assets/media/icons/btn.svg";

const Specialization = ({ specialization }) => {
  return (
    <article
      className={styles.specialization}
      style={{
        backgroundImage: `url(${specialization.img})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <h3>{specialization.title}</h3>
      <p>{specialization.text}</p>
      <button className={styles.specialization__button}>
        <img
          height={20}
          width={20}
          className={styles.specialization__button__icon}
          src={btnIcon}
          alt=""
        />
        Read more
      </button>
    </article>
  );
};

export default Specialization;
