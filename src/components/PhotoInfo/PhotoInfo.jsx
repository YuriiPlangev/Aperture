import timeIcon from "../../assets/media/icons/time.svg";
import fIcon from "../../assets/media/icons/f.svg";
import isoIcon from "../../assets/media/icons/iso.svg";
import geoIcon from "../../assets/media/icons/geo.svg";
import styles from "./PhotoInfo.module.scss";

const PhotoInfo = ({ time, f, iso, geo }) => {
  return (
    <div className={styles.photoInfo}>
      <ul className={styles.photoInfo__list}>
        <li className={styles.photoInfo__list__item}>
          <img src={timeIcon} alt="time" />
          {time}
        </li>
        <li className={styles.photoInfo__list__item}>
          <img src={fIcon} alt="f" />
          {f}
        </li>
        <li className={styles.photoInfo__list__item}>
          <img src={isoIcon} alt="iso" />
          {iso}
        </li>
        <li className={styles.photoInfo__list__item}>
          <img src={geoIcon} alt="geo" />
          {geo}
        </li>
      </ul>
    </div>
  );
};

export default PhotoInfo;
