import style from "./WhatWeDo.module.scss";
import productImg from "../../assets/media/images/productImg.jpg";
import archImg from "../../assets/media/images/archImg.jpg";
import droneImg from "../../assets/media/images/droneImg.jpg";
import wildImg from "../../assets/media/images/wildImg.jpg";
import Specialization from "../../components/Specialization/Specialization";

const WhatWeDo = () => {
  const specializations = [
    {
      id: 1,
      title: "Product Photography",
      text: "Cras commodo consequat orci, in convallis risus egestas non. Nulla efficitur auctor hendrerit. Etiam ut orci varius, faucibus libero ac, cursus quam.",
      img: productImg,
    },
    {
      id: 2,
      title: "Architecture Photography",
      text: "Aenean porta neque eget consequat fringilla. Vestibulum ultrices, orci nec egestas pharetra, ligula est semper enim, nec auctor sapien leo nec purus. Fusce tincidunt aliquet sapien, sit amet rhoncus leo imperdiet nec.",
      img: archImg,
    },
    {
      id: 3,
      title: "Drone Photography",
      text: "Mauris euismod elit et nisi ultrices, ut faucibus orci tincidunt. Duis tristique sed lorem a vestibulum. Cras commodo consequat orci, in convallis risus egestas non. Nulla efficitur auctor hendrerit. Etiam ut orci varius, faucibus libero ac, cursus quam.",
      img: droneImg,
    },
    {
      id: 4,
      title: "Wildlife Photography",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam scelerisque aliquam odio et faucibus. Nulla rhoncus feugiat eros quis consectetur. Morbi neque ex, condimentum dapibus congue et, vulputate ut ligula. Vestibulum sit amet urna turpis.",
      img: wildImg,
    },
  ];
  return (
    <section className={style.whatWeDo}>
      <div className={style.whatWeDo__header}>
        <h2 className={style.whatWeDo__header__title}>What We Do</h2>
        <p className={style.whatWeDo__header__text}>
          The areas that we're specialized in.
        </p>
      </div>
      <div className={style.whatWeDo__specializations}>
        {specializations.map((specialization) => (
          <Specialization
            specialization={specialization}
            key={specialization.id}
          />
        ))}
      </div>
    </section>
  );
};

export default WhatWeDo;
