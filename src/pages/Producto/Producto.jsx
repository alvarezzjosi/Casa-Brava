
import { useEffect, useState, useCallback } from 'react';
import { Link, useParams } from 'react-router';
import { ArrowLeft, Heart, ShoppingBag, Minus, Plus } from 'lucide-react';

import products from '../../data/products';
import ProductCard from '../../components/ProductCard/ProductCard';
import { useFavorites } from '../../context/FavoritesContext';
import { useCart } from '../../context/CartContext';
import useCatalogVariant from '../../hooks/useCatalogVariant';

import styles from './Producto.module.css';
import Toast from '../../components/Toast/Toast';


function Producto() {
    const { id } = useParams();

    const product = products.find((item) => item.id === id);
    const { catalogSearch, variant } = useCatalogVariant(product);
    const storeUrl = `/tienda${catalogSearch}`;

    if (!product) {
        return (
            <main className={styles.notFound}>
                <h1>Producto no encontrado</h1>
                <p>Este producto no está disponible.</p>
                <Link to={storeUrl} className={styles.backLink}>
                    <ArrowLeft size={16} />
                    Volver a la tienda
                </Link>
            </main>
        );
    }

    const initialColor = variant || product.colors?.[0] || null;

    return (
        <ProductDetails
            key={`${id}:${initialColor?.name || ''}`}
            product={product}
            initialColor={initialColor}
            storeUrl={storeUrl}
        />
    );
}

function ProductDetails({ product, initialColor, storeUrl }) {
    const relatedProducts = products
        .filter(
            (item) =>
                item.category === product.category &&
                item.id !== product.id
        )
        .slice(0, 4);

    const { toggleFavorite, isFavorite } = useFavorites();
    const { addToCart, openCart } = useCart();

    const [selectedImage, setSelectedImage] = useState(0);
    const [selectedSize, setSelectedSize] = useState('');
    const [selectedColor, setSelectedColor] = useState(initialColor);
    const [quantity, setQuantity] = useState(1);
    const [error, setError] = useState('');
    const [added, setAdded] = useState(false);
    const [toastVisible, setToastVisible] = useState(false);

    const closeToast = useCallback(() => {
        setToastVisible(false);
    }, []);

    useEffect(() => {
        if (!added) return;

        const timeout = setTimeout(() => {
            setAdded(false);
        }, 3000);

        return () => clearTimeout(timeout);
    }, [added]);

    const favorite = isFavorite(product.id);

    const currentFrontImage =
        selectedColor?.frontImage || product.frontImage;

    const currentBackImage =
        selectedColor?.backImage || selectedColor?.frontImage || product.backImage || currentFrontImage;

    const images = [
        {
            src: currentFrontImage,
            alt: `${product.name}, vista frontal`,
            label: 'Frente',
        },
        {
            src: currentBackImage,
            alt: `${product.name}, vista posterior`,
            label: 'Atrás',
        },
    ];

    function handleAddToCart() {
        if (product.sizes.length > 0 && !selectedSize) {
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
        setAdded(true);
        setToastVisible(true);
        openCart();
    }

    function handleSelectSize(size) {
        setSelectedSize(size);
        setError('');
        setAdded(false);
    }

    function handleSelectColor(color) {
        setSelectedColor(color);
        setSelectedImage(0);
        setAdded(false);
    }

    function decreaseQuantity() {
        setQuantity((current) => Math.max(1, current - 1));
        setAdded(false);
    }

    function increaseQuantity() {
        setQuantity((current) => current + 1);
        setAdded(false);
    }

    return (
        <>
            <main className={styles.productPage}>
                <div className={styles.container}>
                    <Link to={storeUrl} className={styles.backLink}>
                        <ArrowLeft size={16} strokeWidth={1.6} />
                        Volver a la tienda
                    </Link>

                    <div className={styles.productLayout}>

                        <section className={styles.gallery}>
                            {/* GALERÍA PARA COMPUTADORA */}
                            <div className={styles.mainImage}>
                                <img
                                    src={images[selectedImage].src}
                                    alt={images[selectedImage].alt}
                                />

                                <button
                                    type="button"
                                    className={`${styles.favoriteButton} ${favorite ? styles.isFavorite : ''
                                        }`}
                                    onClick={() => toggleFavorite(product)}
                                    aria-label={
                                        favorite
                                            ? 'Quitar de favoritos'
                                            : 'Agregar a favoritos'
                                    }
                                >
                                    <Heart
                                        size={21}
                                        strokeWidth={1.6}
                                        fill={favorite ? 'currentColor' : 'none'}
                                    />
                                </button>
                            </div>

                            {/* GALERÍA PARA MÓVILES */}
                            <div
                                key={currentFrontImage}
                                className={styles.mobileGallery}
                            >
                                <div
                                    className={styles.mobileCarousel}
                                    onScroll={(event) => {
                                        const { scrollLeft, clientWidth } = event.currentTarget;

                                        const index = Math.round(scrollLeft / clientWidth);

                                        setSelectedImage(index);
                                    }}
                                >
                                    {images.map((image) => (
                                        <div
                                            key={image.label}
                                            className={styles.mobileSlide}
                                        >
                                            <img
                                                src={image.src}
                                                alt={image.alt}
                                            />
                                        </div>
                                    ))}
                                </div>

                                <button
                                    type="button"
                                    className={`${styles.favoriteButton} ${favorite ? styles.isFavorite : ''
                                        }`}
                                    onClick={() => toggleFavorite(product)}
                                    aria-label={
                                        favorite
                                            ? 'Quitar de favoritos'
                                            : 'Agregar a favoritos'
                                    }
                                >
                                    <Heart
                                        size={21}
                                        strokeWidth={1.6}
                                        fill={favorite ? 'currentColor' : 'none'}
                                    />
                                </button>

                                <div className={styles.carouselIndicators}>
                                    {images.map((image, index) => (
                                        <span
                                            key={image.label}
                                            className={
                                                selectedImage === index
                                                    ? styles.indicatorActive
                                                    : ''
                                            }
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* MINIATURAS PARA COMPUTADORA */}
                            <div className={styles.thumbnails}>
                                {images.map((image, index) => (
                                    <button
                                        key={image.label}
                                        type="button"
                                        className={`${styles.thumbnail} ${selectedImage === index
                                            ? styles.thumbnailActive
                                            : ''
                                            }`}
                                        onClick={() => setSelectedImage(index)}
                                        aria-label={`Ver ${image.label}`}
                                        aria-pressed={selectedImage === index}
                                    >
                                        <img src={image.src} alt="" />
                                    </button>
                                ))}
                            </div>
                        </section>


                        <section className={styles.productInfo}>
                            <span className={styles.category}>
                                {product.category}
                            </span>

                            <h1>{product.name}</h1>

                            <p className={styles.price}>{product.price}</p>

                            <div className={styles.divider} />

                            {product.colors?.length > 0 && (
                                <div className={styles.colorSection}>
                                    <span className={styles.detailLabel}>
                                        Color
                                    </span>

                                    <div className={styles.colors}>
                                        {product.colors.map((color) => (
                                            <button
                                                key={color.name}
                                                type="button"
                                                className={`${styles.colorButton} ${selectedColor?.name === color.name
                                                    ? styles.colorSelected
                                                    : ''
                                                    }`}
                                                style={{
                                                    '--swatch-color': color.hex,
                                                }}
                                                onClick={() =>
                                                    handleSelectColor(color)
                                                }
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

                            {product.sizes.length > 0 && (
                                <div className={styles.sizeSection}>
                                    <div className={styles.sizeHeading}>
                                        <span className={styles.detailLabel}>
                                            Seleccioná tu talle
                                        </span>
                                    </div>

                                    <div className={styles.sizes}>
                                        {product.sizes.map((size) => (
                                            <button
                                                key={size}
                                                type="button"
                                                className={`${styles.sizeButton} ${selectedSize === size
                                                    ? styles.sizeSelected
                                                    : ''
                                                    }`}
                                                onClick={() =>
                                                    handleSelectSize(size)
                                                }
                                                aria-pressed={
                                                    selectedSize === size
                                                }
                                            >
                                                {size}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}


                            <div className={styles.purchaseRow}>
                                <div className={styles.quantityControl}>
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

                                <button
                                    type="button"
                                    className={styles.addButton}
                                    onClick={handleAddToCart}
                                >
                                    <ShoppingBag size={18} strokeWidth={1.6} />
                                    {added ? 'Agregado al carrito' : 'Agregar al carrito'}
                                </button>
                            </div>

                            {error && (
                                <p className={styles.error}>
                                    {error}
                                </p>
                            )}

                            <p className={styles.cartNote}>
                                {added
                                    ? `${quantity} ${quantity === 1 ? 'unidad agregada' : 'unidades agregadas'
                                    } a tu carrito.`
                                    : 'Elegí tu talle, si corresponde, y la cantidad deseada.'}
                            </p>

                            <div className={styles.divider} />

                            <div className={styles.description}>
                                <h2>Descripción</h2>
                                <p>{product.description}</p>
                            </div>

                            <div className={styles.productDetails}>
                                <div>
                                    <span>Producto</span>
                                    <span>{product.name}</span>
                                </div>
                                <div>
                                    <span>Categoría</span>
                                    <span>{product.category}</span>
                                </div>
                            </div>
                        </section>
                    </div>

                    {/* PRODUCTOS RELACIONADOS */}
                    {relatedProducts.length > 0 && (
                        <section className={styles.relatedSection}>
                            <div className={styles.relatedHeading}>
                                <span>SEGUÍ EXPLORANDO</span>
                                <h2>Productos relacionados</h2>
                            </div>

                            <div className={styles.relatedGrid}>
                                {relatedProducts.map((relatedProduct) => (
                                    <ProductCard
                                        key={relatedProduct.id}
                                        product={relatedProduct}
                                        previewBack
                                    />
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </main>

            <Toast
                isVisible={toastVisible}
                onClose={closeToast}
            />
        </>
    );
}

export default Producto;