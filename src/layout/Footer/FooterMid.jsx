import styles from "./Footer.module.scss";

const FooterMid = () => {
  return (
    <div className={styles.footer__mid}>
      <div className={styles.footer__mid__text}>
        <h3>Subscribe to our newsletter</h3>
        <p>Read about all the things we do.</p>
      </div>
      <div className={styles.footer__mid__form}>
        <input
          type="email"
          placeholder="Your email"
          className={styles.footer__mid__form__input}
        />
        <button className={styles.footer__mid__form__button}></button>
      </div>
    </div>
  );
};

export default FooterMid;
