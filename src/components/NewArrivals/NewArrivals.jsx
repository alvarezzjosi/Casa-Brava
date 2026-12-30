
import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';

import styles from './NewArrivals.module.css';
import ProductCard from '../ProductCard/ProductCard';

import products from '../../data/products';

const newArrivalIds = [
    'buzo-oversized',
    'cardigan-tejido',
    'cartera',
];

const newArrivals = newArrivalIds
    .map(id => products.find(product => product.id === id))
    .filter(Boolean);

function NewArrivals() {
    return (
        <section className={styles.newArrivals}>
            <div className={styles.container}>
                <div className={styles.heading}>
                    <div>
                        <span className={styles.eyebrow}>
                            CASA BRAVA · RECIÉN LLEGADOS
                        </span>

                        <h2>Lo nuevo ya está acá</h2>

                        <p>
                            Descubrí las últimas prendas que se suman a Casa Brava.
                        </p>
                    </div>

                    <Link to="/tienda" className={styles.viewAll}>
                        VER TIENDA
                        <ArrowUpRight size={17} strokeWidth={1.7} />
                    </Link>
                </div>

                <div className={styles.grid}>
                    {newArrivals.map(product => (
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

export default NewArrivals;
