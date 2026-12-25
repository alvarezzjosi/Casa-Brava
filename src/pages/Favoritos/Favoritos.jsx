
import { Link } from 'react-router';
import { ArrowUpRight, ChevronDown, Heart } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

import { useFavorites } from '../../context/FavoritesContext';
import styles from './Favoritos.module.css';
import Footer from '../../components/Footer/Footer';
import ProductCard from '../../components/ProductCard/ProductCard';

const sortOptions = [
    { value: 'relevance', label: 'Relevancia' },
    { value: 'sales', label: 'Más vendidos' },
    { value: 'price-asc', label: 'Menor precio' },
    { value: 'price-desc', label: 'Mayor precio' },
    { value: 'name-asc', label: 'Nombre: A-Z' },
    { value: 'name-desc', label: 'Nombre: Z-A' },
];

function Favoritos() {
    const { favorites } = useFavorites();

    const [sortBy, setSortBy] = useState('relevance');
    const [sortOpen, setSortOpen] = useState(false);

    const sortRef = useRef(null);

    const selectedSort = sortOptions.find(
        (option) => option.value === sortBy
    );

    useEffect(() => {
        if (!sortOpen) return;

        function handleClickOutside(event) {
            if (
                sortRef.current &&
                !sortRef.current.contains(event.target)
            ) {
                setSortOpen(false);
            }
        }

        function handleEscape(event) {
            if (event.key === 'Escape') {
                setSortOpen(false);
            }
        }

        document.addEventListener('pointerdown', handleClickOutside);
        document.addEventListener('keydown', handleEscape);

        return () => {
            document.removeEventListener('pointerdown', handleClickOutside);
            document.removeEventListener('keydown', handleEscape);
        };
    }, [sortOpen]);

    const sortedFavorites = [...favorites].sort((a, b) => {
        switch (sortBy) {
            case 'sales':
                return (b.sales || 0) - (a.sales || 0);

            case 'price-asc':
                return Number(a.price.replace(/\D/g, '')) -
                    Number(b.price.replace(/\D/g, ''));

            case 'price-desc':
                return Number(b.price.replace(/\D/g, '')) -
                    Number(a.price.replace(/\D/g, ''));

            case 'name-asc':
                return a.name.localeCompare(b.name, 'es');

            case 'name-desc':
                return b.name.localeCompare(a.name, 'es');

            default:
                return 0;
        }
    });

    return (
        <>
            <main className={styles.favorites}>
                <div className={styles.container}>

                    <div className={styles.heading}>
                        <span className={styles.eyebrow}>
                            CASA BRAVA · TU SELECCIÓN
                        </span>

                        <h1>Tus favoritos</h1>

                        <p>
                            Esas prendas que te gustaron y querés tener a mano.
                        </p>
                    </div>

                    {favorites.length > 0 && (
                        <div className={styles.toolbar}>
                            <span className={styles.results}>
                                {favorites.length} productos guardados
                            </span>

                            <div className={styles.sortContainer}>
                                <span className={styles.sortLabel}>
                                    Ordenar por:
                                </span>

                                <div
                                    className={styles.customSelect}
                                    ref={sortRef}
                                >
                                    <button
                                        type="button"
                                        className={`${styles.sortTrigger} ${sortOpen ? styles.sortTriggerOpen : ''
                                            }`}
                                        onClick={() => setSortOpen((prev) => !prev)}
                                        aria-haspopup="listbox"
                                        aria-expanded={sortOpen}
                                        aria-label={`Ordenar por: ${selectedSort.label}`}
                                    >
                                        <span>{selectedSort.label}</span>

                                        <ChevronDown
                                            className={`${styles.selectArrow} ${sortOpen ? styles.selectArrowOpen : ''
                                                }`}
                                            size={15}
                                            strokeWidth={1.6}
                                        />
                                    </button>

                                    {sortOpen && (
                                        <div
                                            className={styles.sortOptions}
                                            role="listbox"
                                            aria-label="Opciones de ordenamiento"
                                        >
                                            {sortOptions.map((option) => (
                                                <button
                                                    key={option.value}
                                                    type="button"
                                                    role="option"
                                                    aria-selected={sortBy === option.value}
                                                    className={`${styles.sortOption
                                                        } ${sortBy === option.value
                                                            ? styles.sortOptionActive
                                                            : ''
                                                        }`}
                                                    onClick={() => {
                                                        setSortBy(option.value);
                                                        setSortOpen(false);
                                                    }}
                                                >
                                                    {option.label}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {favorites.length > 0 ? (
                        <div className={styles.grid}>
                            {sortedFavorites.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                    showCartButton
                                />
                            ))}
                        </div>
                    ) : (
                        <div className={styles.empty}>
                            <div className={styles.emptyIcon}>
                                <Heart
                                    size={27}
                                    strokeWidth={1.3}
                                />
                            </div>

                            <h2>Todavía no guardaste favoritos</h2>

                            <p>
                                Explorá nuestros productos y guardá
                                los que más te gusten.
                            </p>

                            <Link
                                to="/tienda"
                                className={styles.shopButton}
                            >
                                Explorar tienda
                                <ArrowUpRight
                                    size={17}
                                    strokeWidth={1.7}
                                />
                            </Link>
                        </div>
                    )}

                </div>
            </main>
        </>
    );
}

export default Favoritos;
