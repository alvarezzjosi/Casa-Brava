import { lazy, Suspense, useState } from 'react';
import { Link } from 'react-router';
import {
    ArrowLeft,
    ArrowRight,
    Minus,
    Plus,
    Trash2,
    ShoppingBag,
    Check,
    X,
} from 'lucide-react';
import { SiWhatsapp } from '@icons-pack/react-simple-icons';

import { useCart } from '../../context/CartContext';

import styles from './Carrito.module.css';

const OrderPreview = lazy(() => import('../../components/OrderPreview/OrderPreview'));

const PROMO_CODE = 'BIENVENIDO20';
const PROMO_PERCENT = 20;
const PROMO_STORAGE_KEY = 'casa-brava-promo';

function parsePrice(price) {
    return Number(String(price).replace(/\D/g, ''));
}

function formatPrice(price) {
    return new Intl.NumberFormat('es-PY').format(parsePrice(price));
}

function readPromo() {
    try {
        return sessionStorage.getItem(PROMO_STORAGE_KEY) === PROMO_CODE
            ? PROMO_CODE
            : '';
    } catch {
        return '';
    }
}

function savePromo(code) {
    try {
        if (code) {
            sessionStorage.setItem(PROMO_STORAGE_KEY, code);
        } else {
            sessionStorage.removeItem(PROMO_STORAGE_KEY);
        }
    } catch {
        // El código sigue funcionando en el estado de React si el
        // navegador no permite guardar datos de sesión.
    }
}

function Carrito() {
    const {
        cart,
        removeFromCart,
        updateQuantity,
        clearCart,
    } = useCart();

    const [confirmClear, setConfirmClear] = useState(false);
    const [showOrderPreview, setShowOrderPreview] = useState(false);

    const [promoInput, setPromoInput] = useState('');
    const [appliedPromo, setAppliedPromo] = useState(readPromo);
    const [promoError, setPromoError] = useState('');

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const subtotal = cart.reduce(
        (total, item) => total + parsePrice(item.price) * item.quantity,
        0
    );

    const discountPercent = appliedPromo === PROMO_CODE ? PROMO_PERCENT : 0;
    const discount = Math.round(subtotal * discountPercent / 100);
    const total = subtotal - discount;

    function applyPromo(event) {
        event.preventDefault();

        const code = promoInput.trim().toUpperCase();

        if (!code) {
            setPromoError('Ingresá un código promocional.');
            return;
        }

        if (code !== PROMO_CODE) {
            setPromoError('El código ingresado no es válido.');
            return;
        }

        setAppliedPromo(code);
        savePromo(code);
        setPromoInput('');
        setPromoError('');
    }

    function removePromo() {
        setAppliedPromo('');
        savePromo('');
        setPromoInput('');
        setPromoError('');
    }

    function handleRemoveItem(item) {
        removeFromCart(
            item.id,
            item.selectedSize,
            item.selectedColor?.name
        );

        if (cart.length === 1) {
            removePromo();
        }
    }

    function handleClearCart() {
        clearCart();
        removePromo();
        setConfirmClear(false);
    }

    if (cart.length === 0) {
        return (
            <main className={styles.page}>
                <div className={styles.emptyCart}>
                    <ShoppingBag size={42} strokeWidth={1.2} />

                    <span className={styles.eyebrow}>
                        CASA BRAVA
                    </span>

                    <h1>Tu carrito está vacío</h1>

                    <p>
                        Todavía no agregaste productos a tu carrito.
                        Explorá nuestra colección y encontrá tus próximos favoritos.
                    </p>

                    <Link to="/tienda" className={styles.primaryButton}>
                        Explorar tienda
                        <ArrowRight size={17} />
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main className={styles.page}>
            <div className={styles.container}>

                <Link to="/tienda" className={styles.backLink}>
                    <ArrowLeft size={16} />
                    Seguir comprando
                </Link>

                <div className={styles.heading}>
                    <div>
                        <span className={styles.eyebrow}>
                            TU SELECCIÓN
                        </span>

                        <h1>Tu carrito</h1>

                        <p>
                            Revisá tus productos antes de continuar con tu pedido.
                        </p>
                    </div>

                    <span className={styles.itemCount}>
                        {totalItems} {totalItems === 1 ? 'producto' : 'productos'}
                    </span>
                </div>

                <div className={styles.layout}>

                    <section className={styles.productList}>
                        <div className={styles.listHeader}>
                            <span>Producto</span>
                            <span>Precio</span>
                        </div>

                        {cart.map((item) => (
                            <article
                                className={styles.product}
                                key={`${item.id}-${item.selectedSize || 'sin-talle'}-${item.selectedColor?.name || 'sin-color'}`}
                            >
                                <img
                                    className={styles.productImage}
                                    src={
                                        item.selectedColor?.frontImage ||
                                        item.frontImage
                                    }
                                    alt={item.name}
                                />

                                <div className={styles.productInfo}>
                                    <span className={styles.category}>
                                        {item.category}
                                    </span>

                                    <Link
                                        to={{
                                            pathname: `/producto/${item.id}`,
                                            search: item.selectedColor?.name
                                                ? '?' + new URLSearchParams({ variante: item.selectedColor.name })
                                                : '',
                                        }}
                                        className={styles.productName}
                                    >
                                        {item.name}
                                    </Link>

                                    <div className={styles.variants}>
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

                                    <div className={`${styles.priceDetails} ${styles.mobilePrice}`}>
                                        {item.quantity > 1 && (
                                            <span>
                                                Gs. {formatPrice(item.price)} c/u
                                            </span>
                                        )}

                                        <strong>
                                            Gs. {formatPrice(parsePrice(item.price) * item.quantity)}
                                        </strong>
                                    </div>

                                    <div className={styles.productActions}>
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
                                                <Minus size={14} />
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
                                                <Plus size={14} />
                                            </button>
                                        </div>

                                        <button
                                            type="button"
                                            className={styles.removeButton}
                                            onClick={() => handleRemoveItem(item)}
                                        >
                                            <Trash2 size={14} />
                                            Eliminar
                                        </button>
                                    </div>
                                </div>

                                <div className={`${styles.priceDetails} ${styles.desktopPrice}`}>
                                    {item.quantity > 1 && (
                                        <span>
                                            Gs. {formatPrice(item.price)} c/u
                                        </span>
                                    )}

                                    <strong>
                                        Gs. {formatPrice(parsePrice(item.price) * item.quantity)}
                                    </strong>
                                </div>
                            </article>
                        ))}

                        <div className={styles.clearCart}>
                            {!confirmClear ? (
                                <button
                                    type="button"
                                    onClick={() => setConfirmClear(true)}
                                >
                                    <Trash2 size={15} />
                                    Vaciar carrito
                                </button>
                            ) : (
                                <div className={styles.confirmClear}>
                                    <span>
                                        ¿Eliminar todos los productos?
                                    </span>

                                    <button
                                        type="button"
                                        onClick={handleClearCart}
                                    >
                                        Sí, vaciar
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => setConfirmClear(false)}
                                    >
                                        Cancelar
                                    </button>
                                </div>
                            )}
                        </div>
                    </section>

                    <aside className={styles.summary}>
                        <h2>Resumen del pedido</h2>

                        <div className={styles.summaryRow}>
                            <span>Productos ({totalItems})</span>
                            <span>Gs. {formatPrice(subtotal)}</span>
                        </div>

                        <div className={styles.summaryRow}>
                            <span>Envío</span>
                            <span className={styles.shipping}>
                                A coordinar
                            </span>
                        </div>

                        {/* Código promocional */}
                        <div className={styles.promoSection}>
                            {!appliedPromo ? (
                                <form className={styles.promoForm} onSubmit={applyPromo}>
                                    <label
                                        htmlFor="promo-code"
                                        className={styles.promoLabel}
                                    >
                                        Código promocional
                                    </label>

                                    <div className={styles.promoInputRow}>
                                        <input
                                            id="promo-code"
                                            type="text"
                                            value={promoInput}
                                            onChange={(event) => {
                                                setPromoInput(event.target.value);
                                                setPromoError('');
                                            }}
                                            autoComplete="off"
                                            autoCapitalize="characters"
                                            spellCheck={false}
                                            placeholder="Ingresá tu código"
                                            aria-invalid={Boolean(promoError)}
                                            aria-describedby={promoError ? 'promo-error' : undefined}
                                            className={styles.promoInput}
                                        />

                                        <button
                                            type="submit"
                                            className={styles.promoApplyButton}
                                        >
                                            Aplicar
                                        </button>
                                    </div>

                                    {promoError && (
                                        <p
                                            id="promo-error"
                                            className={styles.promoError}
                                            role="alert"
                                        >
                                            {promoError}
                                        </p>
                                    )}
                                </form>
                            ) : (
                                <div className={styles.appliedPromo}>
                                    <div className={styles.promoConfirmation} role="status">
                                        <Check size={16} strokeWidth={1.8} aria-hidden="true" />

                                        <div>
                                            <strong>{appliedPromo}</strong>
                                            <span>Cupón aplicado: {discountPercent}% de descuento</span>
                                        </div>
                                    </div>

                                    <button
                                        type="button"
                                        className={styles.promoRemoveButton}
                                        onClick={removePromo}
                                        aria-label="Quitar código promocional"
                                    >
                                        <X size={15} aria-hidden="true" />
                                        Quitar
                                    </button>
                                </div>
                            )}
                        </div>

                        {appliedPromo && (
                            <div className={`${styles.summaryRow} ${styles.discountRow}`}>
                                <span>Descuento ({discountPercent}%)</span>
                                <span>-Gs. {formatPrice(discount)}</span>
                            </div>
                        )}

                        <div className={styles.summaryDivider} />

                        <div className={styles.totalRow} aria-live="polite">
                            <span>Total (sin envío)</span>
                            <strong>Gs. {formatPrice(total)}</strong>
                        </div>

                        <p className={styles.shippingNote}>
                            El costo de envío se coordinará al confirmar el pedido.
                        </p>

                        <button
                            type="button"
                            className={styles.checkoutButton}
                            onClick={() => setShowOrderPreview(true)}
                        >
                            Continuar con la compra
                            <SiWhatsapp size={18} />
                        </button>

                        <p className={styles.checkoutNote}>
                            Revisá tu pedido, descargá el resumen y envialo por WhatsApp.
                        </p>
                    </aside>
                </div>
            </div>

            {showOrderPreview && (
                <Suspense fallback={<p role="status">Preparando el resumen…</p>}>
                    <OrderPreview
                        cart={cart}
                        subtotal={subtotal}
                        totalItems={totalItems}
                        promoCode={appliedPromo}
                        discountPercent={discountPercent}
                        discount={discount}
                        total={total}
                        onClose={() => setShowOrderPreview(false)}
                    />
                </Suspense>
            )}
        </main>
    );
}

export default Carrito;
