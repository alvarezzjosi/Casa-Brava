
import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";

import styles from "./AboutSection.module.css";
import showroomImage from "../../assets/casa-brava-showroom.webp";

function AboutSection() {
  return (
    <section className={styles.about}>
      <div className={styles.container}>
        <div className={styles.imageContainer}>
          <img
            src={showroomImage}
            alt="Espacio de Casa Brava con prendas seleccionadas"
            className={styles.image}
          />
        </div>

        <div className={styles.content}>
          <span className={styles.eyebrow}>
            CONOCÉ CASA BRAVA
          </span>

          <h2>
            Vestir como sos.
          </h2>

          <p className={styles.description}>
            Creemos que el estilo está en los detalles,
            en la comodidad y en encontrar prendas que
            acompañen tu forma de ser.
          </p>

          <Link to="/nosotros" className={styles.link}>
            Conocé nuestra historia
            <ArrowUpRight size={16} strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
