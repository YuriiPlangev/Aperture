import PhotoInfo from "../../components/PhotoInfo/PhotoInfo";
import styles from "./Hero.module.scss";
const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.hero__content}>
        <p>Photographer & Filmmaker</p>
        <h1>Aperture Studios</h1>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
          varius enim in eros elementum tristique. Duis cursus, mi quis viverra
          ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat.
          Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet. Nunc
          ut sem vitae risus tristique posuere.
        </p>
      </div>
      <PhotoInfo time="1/2000s" f="f/11" iso="100" geo="Iceland" />
    </section>
  );
};

export default Hero;
