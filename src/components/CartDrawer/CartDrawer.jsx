
import { useEffect } from 'react';
import { Link } from 'react-router';
import {
    X,
    Plus,
    Minus,
    Trash2,
    ShoppingBag,
    ArrowRight,
} from 'lucide-react';

import { useCart } from '../../context/CartContext';
import styles from './CartDrawer.module.css';

function formatPrice(price) {
    const numericPrice = Number(String(price).replace(/\D/g, ''));

    return new Intl.NumberFormat('es-PY').format(numericPrice);
}

function CartDrawer({ isOpen, onClose }) {
    const { cart, removeFromCart, updateQuantity } = useCart();

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const subtotal = cart.reduce((total, item) => {
        const price = Number(String(item.price).replace(/\D/g, ''));
        return total + price * item.quantity;
    }, 0);

    useEffect(() => {
        if (!isOpen) return;

        function handleEscape(event) {
            if (event.key === 'Escape') {
                onClose();
            }
        }

        document.addEventListener('keydown', handleEscape);
        document.body.style.overflow = 'hidden';

        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = '';
        };
    }, [isOpen, onClose]);

    return (
        <>
            <div
                className={`${styles.overlay} ${isOpen ? styles.overlayOpen : ''
                    }`}
                onClick={onClose}
                aria-hidden={!isOpen}
            />

            <aside
                className={`${styles.drawer} ${isOpen ? styles.drawerOpen : ''
                    }`}
                role="dialog"
                aria-modal="true"
                aria-label="Tu carrito"
                aria-hidden={!isOpen}
                inert={!isOpen}
            >
                <div className={styles.header}>
                    <div>
                        <h2>Tu carrito</h2>
                        <span>
                            {totalItems} {totalItems === 1 ? 'producto' : 'productos'}
                        </span>
                    </div>

                    <button
                        type="button"
                        className={styles.closeButton}
                        onClick={onClose}
                        aria-label="Cerrar carrito"
                    >
                        <X size={21} strokeWidth={1.5} />
                    </button>
                </div>

                {cart.length === 0 ? (
                    <div className={styles.emptyCart}>
                        <ShoppingBag size={36} strokeWidth={1.2} />

                        <h3>Tu carrito está vacío</h3>

                        <p>
                            Parece que todavía no agregaste ningún producto.
                        </p>

                        <button
                            type="button"
                            onClick={onClose}
                            className={styles.continueButton}
                        >
                            Explorar productos
                            <ArrowRight size={16} />
                        </button>
                    </div>
                ) : (
                    <>
                        <div className={styles.products}>
                            {cart.map((item) => (
                                <article
                                    className={styles.product}
                                    key={`${item.id}-${item.selectedSize || 'sin-talle'}-${item.selectedColor?.name || 'sin-color'}`}
                                >
                                    <img
                                        src={
                                            item.selectedColor?.frontImage ||
                                            item.frontImage
                                        }
                                        alt={item.name}
                                    />

                                    <div className={styles.productDetails}>
                                        <div className={styles.productTop}>
                                            <div>
                                                <span className={styles.category}>
                                                    {item.category}
                                                </span>

                                                <h3>{item.name}</h3>
                                            </div>

                                            <button
                                                type="button"
                                                className={styles.removeButton}
                                                onClick={() =>
                                                    removeFromCart(
                                                        item.id,
                                                        item.selectedSize,
                                                        item.selectedColor?.name
                                                    )
                                                }
                                                aria-label={`Eliminar ${item.name}`}
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>

                                        <div className={styles.variant}>
                                            {item.selectedColor?.name && (
                                                <span>
                                                    Color: {item.selectedColor.name}
                                                </span>
                                            )}

                                            {item.selectedSize && (
                                                <span>
                                                    Talle: {item.selectedSize}
                                                </span>
                                            )}
                                        </div>

                                        <div className={styles.productBottom}>
                                            <div className={styles.quantity}>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        updateQuantity(
                                                            item.id,
                                                            item.quantity - 1,
                                                            item.selectedSize,
                                                            item.selectedColor?.name
                                                        )
                                                    }
                                                    disabled={item.quantity === 1}
                                                    aria-label="Disminuir cantidad"
                                                >
                                                    <Minus size={13} />
                                                </button>

                                                <span>{item.quantity}</span>

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        updateQuantity(
                                                            item.id,
                                                            item.quantity + 1,
                                                            item.selectedSize,
                                                            item.selectedColor?.name
                                                        )
                                                    }
                                                    aria-label="Aumentar cantidad"
                                                >
                                                    <Plus size={13} />
                                                </button>
                                            </div>

                                            <div className={styles.priceDetails}>
                                                {item.quantity > 1 && (
                                                    <span className={styles.unitPrice}>
                                                        Gs. {formatPrice(item.price)} c/u
                                                    </span>
                                                )}

                                                <strong className={styles.lineTotal}>
                                                    Gs. {formatPrice(
                                                        Number(String(item.price).replace(/\D/g, '')) * item.quantity
                                                    )}
                                                </strong>
                                            </div>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>

                        <div className={styles.footer}>
                            <div className={styles.subtotal}>
                                <span>Subtotal</span>
                                <strong>Gs. {formatPrice(subtotal)}</strong>
                            </div>

                            <p>
                                Los costos de envío se coordinarán al finalizar
                                el pedido.
                            </p>

                            <Link
                                to="/carrito"
                                className={styles.checkoutButton}
                                onClick={onClose}
                            >
                                Ver carrito
                                <ArrowRight size={17} />
                            </Link>

                            <button
                                type="button"
                                className={styles.continueButton}
                                onClick={onClose}
                            >
                                Seguir comprando
                            </button>
                        </div>
                    </>
                )}
            </aside>
        </>
    );
}

export default CartDrawer;
