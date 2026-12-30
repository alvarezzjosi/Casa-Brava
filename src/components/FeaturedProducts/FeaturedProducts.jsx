import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';

import styles from './FeaturedProducts.module.css';
import ProductCard from '../ProductCard/ProductCard';

import products from '../../data/products';

const featuredIds = [
    'remera-oversized',
    'jean-recto',
    'pantalon-sastrero',
    'cinturon-cuero',
];

const featuredProducts = featuredIds
    .map(id => products.find(product => product.id === id))
    .filter(Boolean);

function FeaturedProducts() {
    return (
        <section className={styles.featured}>
            <div className={styles.container}>
                <div className={styles.heading}>
                    <div>
                        <span className={styles.eyebrow}>
                            CASA BRAVA · SELECCIÓN
                        </span>

                        <h2>Elegidos para vos</h2>

                        <p>
                            Prendas y detalles que acompañan tu estilo.
                        </p>
                    </div>

                    <Link to="/tienda" className={styles.viewAll}>
                        VER TIENDA
                        <ArrowUpRight size={17} strokeWidth={1.7} />
                    </Link>
                </div>

                <div className={styles.grid}>
                    {featuredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>

                <Link to="/tienda" className={styles.discoverButton}>
                    Descubrir más
                    <ArrowUpRight size={17} strokeWidth={1.7} />
                </Link>
            </div>
        </section>
    );
}

export default FeaturedProducts;