
import { Link } from 'react-router';
import styles from './Hero.module.css';
import heroImage from '../../assets/hero.webp';
import heroMobileImage from '../../assets/hero-mobile.webp';
import { ArrowUpRight } from 'lucide-react';

function Hero() {
  return (
    <section className={styles.hero}>
      <picture className={styles.picture}>
        <source
          media="(max-width: 600px)"
          srcSet={heroMobileImage}
        />

        <img
          src={heroImage}
          alt="Modelos luciendo prendas de Casa Brava"
          className={styles.image}
        />
      </picture>

      <div className={styles.overlay}></div>

      <div className={styles.content}>
        <span className={styles.eyebrow}>
          CASA BRAVA · PRENDAS Y ACCESORIOS
        </span>

        <h1>
          Vestite
          <br />
          a tu manera.
        </h1>

        <p>
          Encontrá prendas y accesorios que acompañen tu estilo.
        </p>

        <Link to="/tienda" className={styles.button}>
          Explorar tienda
          <ArrowUpRight size={17} strokeWidth={1.8} />
        </Link>
      </div>

      <div className={styles.scrollIndicator}>
        <span>DESCUBRÍ CASA BRAVA</span>
        <div className={styles.scrollLine}></div>
      </div>
    </section>
  );
}

export default Hero;
