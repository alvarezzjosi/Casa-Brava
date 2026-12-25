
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
    </main>
  );
}

export default Inicio;
