import styles from "./Clients.module.scss";
import hill from "../../assets/media/icons/hill.svg";
import riks from "../../assets/media/icons/riks.svg";
import cai from "../../assets/media/icons/cai.svg";
import chill from "../../assets/media/icons/chill.svg";
import stockholm from "../../assets/media/icons/stockholm.svg";

const Clients = () => {
  const clients = [hill, riks, cai, chill, stockholm];
  return (
    <section className={styles.clients}>
      <h2 className={styles.clients__title}>Past Clients</h2>
      <p className={styles.clients__subtitle}>
        Trusted by your favourite companies
      </p>
      <div className={styles.clients__logos}>
        {clients.map((client) => (
          <img src={client} alt="client" />
        ))}
      </div>
    </section>
  );
};

export default Clients;
