
import { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
    const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem('casa-brava-cart');
        return savedCart ? JSON.parse(savedCart) : [];
    });

    const [isCartOpen, setIsCartOpen] = useState(false);

    useEffect(() => {
        localStorage.setItem('casa-brava-cart', JSON.stringify(cart));
    }, [cart]);

    function addToCart(product, quantity = 1) {
        setCart((currentCart) => {
            const existingProduct = currentCart.find((item) =>
                item.id === product.id &&
                (item.selectedSize || null) === (product.selectedSize || null) &&
                (item.selectedColor?.name || null) ===
                (product.selectedColor?.name || null)
            );

            if (existingProduct) {
                return currentCart.map((item) =>
                    item.id === product.id &&
                        (item.selectedSize || null) === (product.selectedSize || null) &&
                        (item.selectedColor?.name || null) ===
                        (product.selectedColor?.name || null)
                        ? {
                            ...item,
                            quantity: item.quantity + quantity,
                        }
                        : item
                );
            }

            return [
                ...currentCart,
                {
                    ...product,
                    quantity,
                },
            ];
        });
    }

    function removeFromCart(productId, selectedSize = null, selectedColor = null) {
        setCart((currentCart) =>
            currentCart.filter((item) =>
                !(
                    item.id === productId &&
                    (item.selectedSize || null) === (selectedSize || null) &&
                    (item.selectedColor?.name || null) === (selectedColor || null)
                )
            )
        );
    }

    function updateQuantity(productId, quantity, selectedSize = null, selectedColor = null) {
        if (quantity < 1) return;

        setCart((currentCart) =>
            currentCart.map((item) =>
                item.id === productId &&
                    (item.selectedSize || null) === (selectedSize || null) &&
                    (item.selectedColor?.name || null) === (selectedColor || null)
                    ? { ...item, quantity }
                    : item
            )
        );
    }

    function clearCart() {
        setCart([]);
    }

    function openCart() {
        setIsCartOpen(true);
    }

    function closeCart() {
        setIsCartOpen(false);
    }

    return (
        <CartContext.Provider
            value={{
                cart,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
                isCartOpen,
                openCart,
                closeCart,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    return useContext(CartContext);
}
