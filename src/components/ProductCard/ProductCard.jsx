
import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import {
    Heart,
    ShoppingBag,
    X,
    Minus,
    Plus,
    Check,
} from 'lucide-react';

import { useFavorites } from '../../context/FavoritesContext';
import { useCart } from '../../context/CartContext';
import useCatalogVariant from '../../hooks/useCatalogVariant';
import Toast from '../Toast/Toast';

import styles from './ProductCard.module.css';

function ProductCard({ product, showCartButton = false }) {
    const { toggleFavorite, isFavorite } = useFavorites();
    const { cart, addToCart } = useCart();

    const [modalOpen, setModalOpen] = useState(false);
    const [selectedColor, setSelectedColor] = useState(null);
    const [selectedSize, setSelectedSize] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [error, setError] = useState('');
    const [toastVisible, setToastVisible] = useState(false);

    const { catalogSearch, variant } = useCatalogVariant(product);
    const productUrl = `/producto/${product.id}${catalogSearch}`;
    const frontImage = variant?.frontImage || product.frontImage;
    const backImage = variant?.backImage || variant?.frontImage || product.backImage || frontImage;

    const favorite = isFavorite(product.id);
    const isInCart = cart.some((item) => item.id === product.id);

    function openModal() {
        setSelectedColor(variant || product.colors?.[0] || null);
        setSelectedSize('');
        setQuantity(1);
        setError('');
        setModalOpen(true);
    }

    function closeModal() {
        setModalOpen(false);
    }

    function closeToast() {
        setToastVisible(false);
    }

    useEffect(() => {
        if (!modalOpen) return;

        function handleEscape(event) {
            if (event.key === 'Escape') {
                closeModal();
            }
        }

        document.addEventListener('keydown', handleEscape);
        document.body.style.overflow = 'hidden';

        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = '';
        };
    }, [modalOpen]);

    function handleAddToCart() {
        if (product.sizes?.length > 0 && !selectedSize) {
            setError('Seleccioná un talle antes de continuar.');
            return;
        }

        addToCart(
            {
                ...product,
                selectedSize: selectedSize || null,
                selectedColor,
            },
            quantity
        );

        setError('');
        setModalOpen(false);
        setToastVisible(true);
    }

    function handleSelectSize(size) {
        setSelectedSize(size);
        setError('');
    }

    function decreaseQuantity() {
        setQuantity((current) => Math.max(1, current - 1));
    }

    function increaseQuantity() {
        setQuantity((current) => current + 1);
    }

    return (
        <>
            <article className={styles.card}>
                <div className={styles.imageContainer}>
                    <Link
                        to={productUrl}
                        className={styles.imageLink}
                        aria-label={`Ver ${product.name}`}
                    >
                        <img
                            src={frontImage}
                            alt={`${product.name}, vista frontal`}
                            className={styles.frontImage}
                        />

                        <img
                            src={backImage}
                            alt={`${product.name}, vista posterior`}
                            className={styles.backImage}
                        />
                    </Link>

                    <button
                        type="button"
                        className={`${styles.favoriteButton} ${favorite ? styles.isFavorite : ''
                            }`}
                        onClick={() => toggleFavorite(product)}
                        aria-label={
                            favorite
                                ? `Quitar ${product.name} de favoritos`
                                : `Agregar ${product.name} a favoritos`
                        }
                    >
                        <Heart
                            size={19}
                            strokeWidth={1.6}
                            fill={favorite ? 'currentColor' : 'none'}
                        />
                    </button>
                </div>

                <div className={styles.productInfo}>
                    <span className={styles.category}>
                        {product.category}
                    </span>

                    <Link
                        to={productUrl}
                        className={styles.productName}
                    >
                        {product.name}
                    </Link>

                    <span className={styles.price}>
                        {product.price}
                    </span>

                    {showCartButton && (
                        <button
                            type="button"
                            className={styles.addToCart}
                            onClick={openModal}
                        >
                            {isInCart ? (
                                <>
                                    <Check size={15} strokeWidth={1.8} />
                                    En el carrito
                                </>
                            ) : (
                                <>
                                    <ShoppingBag size={15} strokeWidth={1.6} />
                                    Mover al carrito
                                </>
                            )}
                        </button>
                    )}
                </div>
            </article>

            {modalOpen && (
                <div
                    className={styles.modalOverlay}
                    onClick={closeModal}
                >
                    <section
                        className={styles.cartModal}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="cart-modal-title"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className={styles.modalHeader}>
                            <h2 id="cart-modal-title">
                                Agregar al carrito
                            </h2>

                            <button
                                type="button"
                                className={styles.closeModal}
                                onClick={closeModal}
                                aria-label="Cerrar ventana"
                            >
                                <X size={20} strokeWidth={1.6} />
                            </button>
                        </div>

                        <div className={styles.modalProduct}>
                            <img
                                src={
                                    selectedColor?.frontImage ||
                                    product.frontImage
                                }
                                alt={product.name}
                            />

                            <div>
                                <span>{product.category}</span>
                                <h3>{product.name}</h3>
                                <p>{product.price}</p>
                            </div>
                        </div>

                        {product.colors?.length > 0 && (
                            <div className={styles.modalSection}>
                                <span className={styles.modalLabel}>
                                    Color
                                    {selectedColor && (
                                        <span className={styles.selectedColorName}>
                                            {selectedColor.name}
                                        </span>
                                    )}
                                </span>

                                <div className={styles.modalColors}>
                                    {product.colors.map((color) => (
                                        <button
                                            key={color.name}
                                            type="button"
                                            className={`${styles.modalColor} ${selectedColor?.name === color.name
                                                ? styles.modalColorSelected
                                                : ''
                                                }`}
                                            style={{
                                                '--swatch-color': color.hex,
                                            }}
                                            onClick={() => setSelectedColor(color)}
                                            aria-label={`Seleccionar color ${color.name}`}
                                            aria-pressed={
                                                selectedColor?.name === color.name
                                            }
                                            title={color.name}
                                        >
                                            <span />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {product.sizes?.length > 0 && (
                            <div className={styles.modalSection}>
                                <span className={styles.modalLabel}>
                                    Seleccioná tu talle
                                </span>

                                <div className={styles.modalSizes}>
                                    {product.sizes.map((size) => (
                                        <button
                                            key={size}
                                            type="button"
                                            className={`${styles.modalSize} ${selectedSize === size
                                                ? styles.modalSizeSelected
                                                : ''
                                                }`}
                                            onClick={() => handleSelectSize(size)}
                                            aria-pressed={selectedSize === size}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className={styles.modalSection}>
                            <span className={styles.modalLabel}>
                                Cantidad
                            </span>

                            <div className={styles.modalQuantity}>
                                <button
                                    type="button"
                                    onClick={decreaseQuantity}
                                    disabled={quantity === 1}
                                    aria-label="Disminuir cantidad"
                                >
                                    <Minus size={15} />
                                </button>

                                <span>{quantity}</span>

                                <button
                                    type="button"
                                    onClick={increaseQuantity}
                                    aria-label="Aumentar cantidad"
                                >
                                    <Plus size={15} />
                                </button>
                            </div>
                        </div>

                        {error && (
                            <p className={styles.modalError}>
                                {error}
                            </p>
                        )}

                        <button
                            type="button"
                            className={styles.modalAddButton}
                            onClick={handleAddToCart}
                        >
                            <ShoppingBag size={17} />
                            Agregar al carrito
                        </button>
                    </section>
                </div>
            )}
            <Toast
                isVisible={toastVisible}
                onClose={closeToast}
            />
        </>
    );
}

export default ProductCard;