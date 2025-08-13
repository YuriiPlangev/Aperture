import fuji from "../../assets/media/images/fuji.jpg";
import styles from "./Sunset.module.scss";
import PhotoInfo from "../../components/PhotoInfo/PhotoInfo";

const Sunset = () => {
  return (
    <section
      className={styles.sunset}
      style={{
        backgroundImage: `url(${fuji})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className={styles.sunset__content}>
        <h3>Sunset at Mount Fuji</h3>
        <p>
          Duis tristique sed lorem a vestibulum. Cras commodo consequat orci, in
          convallis risus egestas non.
        </p>
      </div>
      <PhotoInfo time="1''" f="f/16" iso="400" geo="Japan" />
    </section>
  );
};

export default Sunset;
