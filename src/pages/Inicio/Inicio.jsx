import NextLabBadge from '../../components/NextLabBadge/NextLabBadge';
import { getWhatsappUrl } from '../../data/contact';

import styles from './Inicio.module.css';
import Hero from '../../components/Hero/Hero';
import Categories from '../../components/Categories/Categories';
import FeaturedProducts from '../../components/FeaturedProducts/FeaturedProducts';
import PromotionalBanner from "../../components/PromotionalBanner/PromotionalBanner";
import NewArrivals from "../../components/NewArrivals/NewArrivals";
import AboutSection from "../../components/AboutSection/AboutSection";

function Inicio() {
  return (
    <main className={styles.inicio}>
      <Hero/>
      <Categories/>
      <FeaturedProducts/>
      <PromotionalBanner/>
      <NewArrivals/>
      <AboutSection/>
      <NextLabBadge
        title="¿Querés una web así?"
        whatsappUrl={getWhatsappUrl('¡Hola, NextLab! Vi la demo de Casa Brava y me interesa un sitio web multipágina con catálogo interactivo y pedidos por WhatsApp para mi marca.')}
      >
        Creamos Casa Brava en NextLab para mostrarte cómo podría verse tu sitio web con catálogo interactivo y pedidos por WhatsApp.
        Los productos y precios son ficticios.
      </NextLabBadge>
    </main>
  );
}

export default Inicio;
