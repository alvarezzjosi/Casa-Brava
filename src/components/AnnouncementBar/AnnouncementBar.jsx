import { useEffect, useRef, useState } from 'react';
import styles from './AnnouncementBar.module.css';

const MESSAGE_DURATION = 4500;

const messages = [
    'Envíos a todo Paraguay 🇵🇾',
    'Entregas en Gran Asunción en 1 a 2 días hábiles',
    '20% OFF en tu primera compra con el código: BIENVENIDO20',
    'Hasta 10 cuotas sin intereses con tarjetas Itaú!',
    'Descubrí la nueva colección Casa Brava'
];

function AnnouncementBar() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isVisible, setIsVisible] = useState(true);

    const previousScrollY = useRef(0);

    // Rotación de mensajes
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((current) => (current + 1) % messages.length);
        }, MESSAGE_DURATION);

        return () => clearInterval(interval);
    }, []);

    // Detectar la dirección del scroll
    useEffect(() => {
        previousScrollY.current = window.scrollY;

        function handleScroll() {
            const currentScrollY = window.scrollY;
            const difference = currentScrollY - previousScrollY.current;

            if (currentScrollY <= 5) {
                setIsVisible(true);
            } else if (difference > 3) {
                setIsVisible(false);
            } else if (difference < -3) {
                setIsVisible(true);
            }

            previousScrollY.current = currentScrollY;
        }

        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    // Ajustar automáticamente la posición del navbar
    useEffect(() => {
        document.documentElement.style.setProperty(
            '--announcement-offset',
            isVisible ? '32px' : '0px'
        );

        return () => {
            document.documentElement.style.removeProperty('--announcement-offset');
        };
    }, [isVisible]);

    return (
        <>
            <div className={styles.spacer} />

            <div
                className={`${styles.bar} ${
                    isVisible ? styles.visible : styles.hidden
                }`}
                style={{
                    '--message-duration': `${MESSAGE_DURATION}ms`
                }}
                aria-live="polite"
                aria-hidden={!isVisible}
            >
                <span
                    key={activeIndex}
                    className={styles.message}
                >
                    {messages[activeIndex]}
                </span>
            </div>
        </>
    );
}

export default AnnouncementBar;