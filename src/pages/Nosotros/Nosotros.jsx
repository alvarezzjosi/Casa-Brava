
import { Link } from 'react-router';
import { ArrowDown, ArrowRight } from 'lucide-react';

import styles from './Nosotros.module.css';

import showroom from '../../assets/casa-brava-showroom.webp';

import identidad from '../../assets/nosotros-identidad.webp'
import tarjetaVersatilidad from '../../assets/nosotros-t-versatilidad.webp'
import tarjetaPersonalidad from '../../assets/nosotros-t-personalidad.webp'
import tarjetaDetalles from '../../assets/nosotros-t-detalles.webp'
import filosofia from '../../assets/nosotros-filosofia.webp'

function Nosotros() {
    return (
        <main className={styles.page}>

            {/* PORTADA */}

            <section className={styles.hero}>
                <img
                    src={showroom}
                    alt="Espacio y universo visual de Casa Brava"
                    className={styles.heroImage}
                />

                <div className={styles.heroOverlay} />

                <div className={styles.heroContent}>
                    <span className={styles.eyebrow}>
                        CONOCÉ CASA BRAVA
                    </span>

                    <h1>
                        Más que vestir,
                        <br />
                        <em>expresar quién sos.</em>
                    </h1>

                    <p>
                        Prendas y accesorios pensados para acompañarte
                        en cada momento, con comodidad, personalidad
                        y estilo propio.
                    </p>

                    <a href="#historia" className={styles.heroLink}>
                        DESCUBRÍ NUESTRA HISTORIA
                        <ArrowDown size={16} />
                    </a>
                </div>

                <span className={styles.heroNumber}>01 / 05</span>
            </section>


            {/* INTRODUCCIÓN / HISTORIA */}

            <section
                className={styles.story}
                id="historia"
            >
                <div className={styles.storyHeading}>
                    <span className={styles.eyebrow}>
                        NUESTRA HISTORIA
                    </span>

                    <h2>
                        Una forma de vestir.
                        <br />
                        <em>Una forma de ser.</em>
                    </h2>
                </div>

                <div className={styles.storyContent}>
                    <p className={styles.storyLead}>
                        Casa Brava nace de una idea sencilla:
                        la ropa debería acompañar tu personalidad,
                        no definirla por vos.
                    </p>

                    <p>
                        Creemos que el estilo está en los pequeños
                        detalles, en las combinaciones inesperadas
                        y en esas prendas a las que siempre volvés.
                        Por eso imaginamos un espacio donde encontrar
                        opciones que se adapten a distintas formas
                        de vivir, expresarse y sentirse bien.
                    </p>

                    <p>
                        Nos inspira lo cotidiano: salir con amigos,
                        recorrer la ciudad, descubrir lugares nuevos
                        o simplemente disfrutar de un día tranquilo.
                        Momentos diferentes que tienen algo en común:
                        ser auténticamente vos.
                    </p>

                    <Link to="/tienda" className={styles.textLink}>
                        EXPLORÁ NUESTRA TIENDA
                        <ArrowRight size={16} />
                    </Link>
                </div>
            </section>


            {/* IMAGEN EDITORIAL */}

            <section className={styles.editorial}>
                <div className={styles.editorialImage}>
                    <img
                        src={identidad}
                        alt="Selección de prendas de Casa Brava"
                    />
                </div>

                <div className={styles.editorialText}>
                    <span className={styles.eyebrow}>
                        NUESTRA IDENTIDAD
                    </span>

                    <h2>
                        El estilo no sigue reglas.
                        <em>Las transforma.</em>
                    </h2>

                    <p>
                        No creemos en una única manera de vestir.
                        Cada persona tiene su propia esencia, sus
                        preferencias y su manera de combinar las cosas.
                    </p>

                    <p>
                        En Casa Brava buscamos ofrecer prendas que
                        permitan experimentar, combinar y construir
                        un estilo propio sin complicaciones.
                    </p>

                    <span className={styles.editorialSignature}>
                        VESTÍ A TU MANERA.
                    </span>
                </div>
            </section>


            {/* NUESTRA ESENCIA */}

            <section className={styles.essence}>
                <div className={styles.sectionHeading}>
                    <span className={styles.eyebrow}>
                        LO QUE NOS REPRESENTA
                    </span>

                    <h2>
                        Nuestra esencia,
                        <em> en cada detalle.</em>
                    </h2>

                    <p>
                        Una propuesta pensada para acompañar tu día
                        a día, sin perder aquello que te hace diferente.
                    </p>
                </div>

                <div className={styles.categoryGrid}>
                    <article className={styles.categoryCard}>
                        <div className={styles.categoryImage}>
                            <img
                                src={tarjetaVersatilidad}
                                alt="Selección de prendas masculinas"
                            />
                        </div>

                        <div className={styles.categoryInfo}>
                            <span>01 — VERSATILIDAD</span>
                            <h3>Para todos los días.</h3>
                            <p>
                                Prendas cómodas y combinables que
                                encuentran su lugar en cualquier
                                momento de tu rutina.
                            </p>
                        </div>
                    </article>

                    <article className={styles.categoryCard}>
                        <div className={styles.categoryImage}>
                            <img
                                src={tarjetaPersonalidad}
                                alt="Selección de prendas femeninas"
                            />
                        </div>

                        <div className={styles.categoryInfo}>
                            <span>02 — PERSONALIDAD</span>
                            <h3>Tu estilo, tus reglas.</h3>
                            <p>
                                Opciones para experimentar con
                                siluetas, colores y combinaciones
                                que reflejen quién sos.
                            </p>
                        </div>
                    </article>

                    <article className={styles.categoryCard}>
                        <div className={styles.categoryImage}>
                            <img
                                src={tarjetaDetalles}
                                alt="Accesorios de Casa Brava"
                            />
                        </div>

                        <div className={styles.categoryInfo}>
                            <span>03 — DETALLES</span>
                            <h3>Lo que completa el look.</h3>
                            <p>
                                Accesorios que aportan carácter
                                y hacen que cada combinación
                                tenga algo especial.
                            </p>
                        </div>
                    </article>
                </div>
            </section>


            {/* FILOSOFÍA */}

            <section className={styles.philosophy}>
                <div className={styles.philosophyImage}>
                    <img
                        src={filosofia}
                        alt="Prendas esenciales de Casa Brava"
                    />
                </div>

                <div className={styles.philosophyContent}>
                    <span className={styles.eyebrow}>
                        NUESTRA FILOSOFÍA
                    </span>

                    <h2>
                        Menos complicaciones.
                        <br />
                        <em>Más personalidad.</em>
                    </h2>

                    <p>
                        Para nosotros, vestirse bien no tiene que
                        ser complicado. Se trata de encontrar esas
                        prendas que te gustan, que combinan con tu
                        ritmo y que te hacen sentir cómodo siendo vos.
                    </p>

                    <div className={styles.values}>
                        <div className={styles.value}>
                            <span>01</span>
                            <div>
                                <h3>Autenticidad</h3>
                                <p>
                                    Cada persona tiene una manera
                                    única de expresarse.
                                </p>
                            </div>
                        </div>

                        <div className={styles.value}>
                            <span>02</span>
                            <div>
                                <h3>Versatilidad</h3>
                                <p>
                                    Elegimos una propuesta que se
                                    adapta a distintos momentos.
                                </p>
                            </div>
                        </div>

                        <div className={styles.value}>
                            <span>03</span>
                            <div>
                                <h3>Atención al detalle</h3>
                                <p>
                                    Los pequeños detalles también
                                    construyen grandes estilos.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            {/* CIERRE */}

            <section className={styles.closing}>
                <span className={styles.eyebrow}>
                    ESTE ES NUESTRO UNIVERSO
                </span>

                <h2>
                    Tu estilo.
                    <br />
                    <em>Tu manera de ser.</em>
                </h2>

                <p>
                    Descubrí prendas y accesorios para crear
                    combinaciones que hablen de vos.
                </p>

                <Link to="/tienda" className={styles.closingButton}>
                    DESCUBRÍ CASA BRAVA
                    <ArrowRight size={17} />
                </Link>
            </section>

        </main>
    );
}

export default Nosotros;
