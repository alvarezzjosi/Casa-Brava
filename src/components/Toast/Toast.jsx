
import { useEffect } from 'react';
import { CheckCircle } from 'lucide-react';

import styles from '../ProductCard/ProductCard.module.css';

function Toast({
    isVisible,
    onClose,
    message = 'Producto agregado correctamente al carrito.',
}) {
    useEffect(() => {
        if (!isVisible) return;

        const timer = setTimeout(() => {
            onClose();
        }, 3000);

        return () => clearTimeout(timer);
    }, [isVisible, onClose]);

    if (!isVisible) return null;

    return (
        <div className={styles.toast}>
            <CheckCircle size={20} strokeWidth={1.8} />
            <span>{message}</span>
        </div>
    );
}

export default Toast;
