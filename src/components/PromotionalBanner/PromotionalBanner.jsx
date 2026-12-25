
import styles from "./PromotionalBanner.module.css";
import bannerImage from "../../assets/banner-promocional.webp";
import bannerMobileImage from "../../assets/banner-promocional-mobile.webp";

function PromotionalBanner() {
    return (
        <section className={styles.banner}>
            <div className={styles.imageContainer}>
                <picture>
                    <source
                        media="(max-width: 600px)"
                        srcSet={bannerMobileImage}
                    />
                    <img
                        src={bannerImage}
                        alt="Promoción especial de Casa Brava"
                        className={styles.image}
                    />
                </picture>

                <div className={styles.content}>
                    <span className={styles.eyebrow}>
                        CASA BRAVA · PROMOCIÓN ESPECIAL
                    </span>

                    <h2>
                        Un beneficio
                        <br />
                        especial para vos.
                    </h2>

                    <div className={styles.discount}>
                        <span>20%</span>
                        <span className={styles.off}>OFF</span>
                    </div>

                    <p className={styles.description}>
                        En tu primera compra.
                    </p>

                    <div className={styles.code}>
                        <span>CÓDIGO</span>
                        <strong>BIENVENIDO20</strong>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default PromotionalBanner;
