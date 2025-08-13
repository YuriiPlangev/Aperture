import styles from "./Footer.module.scss";
import twitter from "../../assets/media/icons/twitter.svg";
import inst from "../../assets/media/icons/inst.svg";
import facebook from "../../assets/media/icons/facebook.svg";

const FooterBottom = () => {
  const icons = [twitter, inst, facebook];
  return (
    <div className={styles.footer__bottom}>
      <p>© Aperture Photography, Inc. All rights reserved. Licensing</p>
      <div className={styles.footer__bottom__icons}>
        {icons.map((icon) => (
          <img
            src={icon}
            className={styles.footer__bottom__icons__icon}
            alt="icon"
          />
        ))}
      </div>
    </div>
  );
};

export default FooterBottom;
