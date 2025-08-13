import styles from "./MonsteraLeafs.module.scss";
import monstera from "../../assets/media/images/monstera.jpg";
import PhotoInfo from "../../components/PhotoInfo/PhotoInfo";

const MonsteraLeafs = () => {
  return (
    <section
      className={styles.monsteraLeafs}
      style={{
        backgroundImage: `url(${monstera})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className={styles.monsteraLeafs__content}>
        <h3>Monstera Leafs</h3>
        <p>
          Vestibulum sit amet urna turpis. Mauris euismod elit et nisi ultrices,
          ut faucibus orci tincidunt.
        </p>
      </div>
      <PhotoInfo time="1/400s" f="f/3,5" iso="100" geo="Costa Rica" />
    </section>
  );
};

export default MonsteraLeafs;
