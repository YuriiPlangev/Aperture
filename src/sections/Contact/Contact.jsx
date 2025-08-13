import React from "react";
import styles from "./Contact.module.scss";
import Button from "../../components/Button/Button";

const Contact = () => {
  return (
    <section className={styles.contact}>
      <h2 className={styles.contact__title}>
        Need help with photography <br /> or videography?
      </h2>
      <p className={styles.contact__subtitle}>We're here for you!</p>
      <button className={styles.contact__button}>Get in touch</button>
    </section>
  );
};

export default Contact;
