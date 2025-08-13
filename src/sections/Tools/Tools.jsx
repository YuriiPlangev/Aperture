import styles from "./Tools.module.scss";
import toolsImg from "../../assets/media/images/tools.jpg";
import Button from "../../components/Button/Button";
import PhotoInfo from "../../components/PhotoInfo/PhotoInfo";
import btn from "../../assets/media/icons/btn.svg";
const Tools = () => {
  return (
    <section className={styles.tools}>
      <div className={styles.tools__content}>
        <div className={styles.tools__content__text}>
          <p className={styles.tools__content__text__subtitle}>The Gear cage</p>
          <h2 className={styles.tools__content__text__title}>
            The tools that we use.
          </h2>
          <p className={styles.tools__content__text__description}>
            The say that "no place is boring if you've had a good night's sleep
            and have a pocket full of unexposed film". While we don't shoot (a
            lot) of film these days — these are the tools that we actually use
            everyday to capture the amazing things around us.
          </p>
          <button className={styles.tools__content__text__button}>
            <img height={20} width={20} src={btn} alt="" />
            Get in touch
          </button>
        </div>
      </div>
      <div
        className={styles.tools__img}
        style={{
          backgroundImage: `url(${toolsImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <PhotoInfo time="1''" f="f/16" iso="400" geo="Japan" />
      </div>
    </section>
  );
};

export default Tools;
