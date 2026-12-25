
import { Link } from "react-router";
import { Phone, Mail } from "lucide-react";
import {
    SiInstagram,
    SiTiktok,
    SiFacebook,
    SiWhatsapp,
} from "@icons-pack/react-simple-icons";

import styles from "./Footer.module.css";
import logo from "../../assets/casa-brava-complete.svg";
import nextLabLogo from "../../assets/nextlab-footer.svg";

function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>

                {/* PARTE SUPERIOR */}
                <div className={styles.top}>
                    <div className={styles.brand}>
                        <Link to="/" className={styles.logoLink}>
                            <img
                                src={logo}
                                alt="Casa Brava - Prendas y accesorios"
                                className={styles.logo}
                            />
                        </Link>

                        <p>
                            Prendas y accesorios para acompañar
                            tu estilo todos los días.
                        </p>
                    </div>

                    <div className={styles.links}>
                        <div className={styles.column}>
                            <h3>EXPLORAR</h3>
                            <Link to="/">Inicio</Link>
                            <Link to="/tienda">Tienda</Link>
                            <Link to="/nosotros">Nosotros</Link>
                        </div>

                        <div className={styles.column}>
                            <h3>INFORMACIÓN</h3>
                            <Link to="/contacto">Contacto</Link>
                            <Link to="/preguntas-frecuentes">Preguntas frecuentes</Link>
                            <Link to="/politicas">Políticas de compra</Link>
                        </div>

                        <div className={styles.column}>
                            <h3>SEGUINOS</h3>

                            <a href="#" className={styles.socialLink}>
                                <SiInstagram size={17} />
                                Instagram
                            </a>

                            <a href="#" className={styles.socialLink}>
                                <SiTiktok size={17} />
                                TikTok
                            </a>

                            <a href="#" className={styles.socialLink}>
                                <SiFacebook size={17} />
                                Facebook
                            </a>
                        </div>

                        <div className={styles.column}>
                            <h3>CONTACTO</h3>

                            <a href="#" className={styles.socialLink}>
                                <SiWhatsapp size={17} />
                                Escribinos
                            </a>

                            <a href="#" className={styles.socialLink}>
                                <Phone size={17} />
                                Llamanos
                            </a>

                            <a href="#" className={styles.socialLink}>
                                <Mail size={17} />
                                Contactanos
                            </a>
                        </div>


                    </div>

                </div>

                {/* PARTE INFERIOR */}
                <div className={styles.bottom}>
                    <span>© 2026 CASA BRAVA. TODOS LOS DERECHOS RESERVADOS.</span>
                    <a
                        href="https://www.instagram.com/nextlab.py/"
                        target="_blank"
                        rel="noreferrer"
                        className={styles.credit}
                    >
                        <span>Demo por</span>
                        <img src={nextLabLogo} alt="NextLab" />
                    </a>
                </div>

            </div>
        </footer>
    );
}

export default Footer;
