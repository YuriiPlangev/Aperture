import React from "react";
import styles from "./Footer.module.scss";
import FooterTop from "./FooterTop";
import FooterMid from "./FooterMid";
import FooterBottom from "./FooterBottom";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <FooterTop />
      <FooterMid />
      <FooterBottom />
    </footer>
  );
};

export default Footer;
