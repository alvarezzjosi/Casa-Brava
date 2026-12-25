
import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';

import hombreImage from '../../assets/categoria-hombre.webp';
import mujerImage from '../../assets/categoria-mujer.webp';
import accesoriosImage from '../../assets/categoria-accesorios.webp';
import hombreImageHorizontal from '../../assets/categoria-hombre-h.webp';
import mujerImageHorizontal from '../../assets/categoria-mujer-h.webp';
import accesoriosImageHorizontal from '../../assets/categoria-accesorios-h.webp';

import styles from './Categories.module.css';

const categories = [
    {
        name: 'Hombre',
        image: hombreImage,
        imageHorizontal: hombreImageHorizontal,
        description: 'Prendas para tu día a día.',
        slug: 'hombre',
    },
    {
        name: 'Mujer',
        image: mujerImage,
        imageHorizontal: mujerImageHorizontal,
        description: 'Encontrá tu propio estilo.',
        slug: 'mujer',
    },
    {
        name: 'Accesorios',
        image: accesoriosImage,
        imageHorizontal: accesoriosImageHorizontal,
        description: 'Los detalles hacen la diferencia.',
        slug: 'accesorios',
    },
];

function Categories() {
    return (
        <section className={styles.categories}>
            <div className={styles.container}>

                <div className={styles.heading}>
                    <span className={styles.eyebrow}>CASA BRAVA · PARA VOS</span>
                    <h2>Explorá por categoría</h2>
                    <p>Encontrá lo que buscás y vestite a tu manera.</p>
                </div>

                <div className={styles.grid}>
                    {categories.map((category) => (
                        <Link
                            to={`/tienda?category=${category.name}`}
                            className={styles.card}
                            key={category.slug}
                        >
                            <picture>
                                <source
                                    media="(max-width: 600px)"
                                    srcSet={category.imageHorizontal}
                                />

                                <img
                                    src={category.image}
                                    alt={`Categoría ${category.name}`}
                                    className={styles.image}
                                />
                            </picture>

                            <div className={styles.overlay}></div>

                            <div className={styles.cardContent}>
                                <div>
                                    <h3>{category.name}</h3>
                                    <span>{category.description}</span>
                                </div>

                                <div className={styles.arrow}>
                                    <ArrowUpRight size={20} strokeWidth={1.7} />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

            </div>
        </section>
    );
}

export default Categories;
