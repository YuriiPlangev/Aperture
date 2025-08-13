import Button from "../../components/Button/Button";
import Logo from "../../components/Logo/Logo";
import styles from "../Header/Header.module.scss";

const Header = () => {
  return (
    <header className={styles.header}>
      <Logo />
      <nav className={styles.header__nav}>
        <ul>
          <li>
            <a className={styles.header__nav__link} href="#">
              Business areas
            </a>
          </li>
          <li>
            <a className={styles.header__nav__link} href="#">
              Featured images
            </a>
          </li>
          <li>
            <a className={styles.header__nav__link} href="#">
              Gear cage
            </a>
          </li>
          <li>
            <a className={styles.header__nav__link} href="#">
              Contact
            </a>
          </li>
          <button className={styles.header__nav__button}>Get in touch</button>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
