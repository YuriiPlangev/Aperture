import Logo from "../../components/Logo/Logo";
import styles from "./Footer.module.scss";

const FooterTop = () => {
  const businessAreas = [
    "Product Photography",
    "Architecture Photography",
    "Drone Photography",
    "Wildlife Photography",
  ];
  const pages = [
    "Gear cage",
    "Featured images",
    "Contact",
    "Style guide",
    "Instructions",
    "Changelog",
  ];
  return (
    <div className={styles.footer__top}>
      <div>
        <Logo />
        <p>Photographers & videographers capturing the world around us.</p>
      </div>
      <div className={styles.footer__top__links}>
        <ul className={styles.footer__top__links__list}>
          <li className={styles.footer__top__links__list__title}>
            Business areas
          </li>
          {businessAreas.map((area) => (
            <li className={styles.footer__top__links__list__item}>
              <a href="#">{area}</a>
            </li>
          ))}
        </ul>
        <ul className={styles.footer__top__links__list}>
          <li className={styles.footer__top__links__list__title}>Pages</li>
          {pages.map((page) => (
            <li className={styles.footer__top__links__list__item}>
              <a href="#">{page}</a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default FooterTop;
