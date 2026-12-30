import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import nuevaTemporada from '../../assets/banner-nueva-temporada.webp';
import nuevaTemporadaTablet from '../../assets/banner-nueva-temporada-tablet.webp';
import nuevaTemporadaMobile from '../../assets/banner-nueva-temporada-mobile.webp';

import basicos from '../../assets/banner-basicos.webp';
import basicosTablet from '../../assets/banner-basicos-tablet.webp';
import basicosMobile from '../../assets/banner-basicos-mobile.webp';

import completaTuLook from '../../assets/banner-completa-tu-look.webp';
import completaTuLookTablet from '../../assets/banner-completa-tu-look-tablet.webp';
import completaTuLookMobile from '../../assets/banner-completa-tu-look-mobile.webp';

import styles from './PromotionalCarousel.module.css';

const banners = [
    {
        id: 1,
        image: nuevaTemporada,
        tabletImage: nuevaTemporadaTablet,
        mobileImage: nuevaTemporadaMobile,
        alt: 'Nueva temporada de Casa Brava',
        title: 'NUEVA TEMPORADA',
        description: 'Prendas para todos los días.',
        linkText: 'Descubrí la colección',
        alignment: 'left',
        tabletAlignment: 'left',
        theme: 'warm',
    },
    {
        id: 2,
        image: basicos,
        tabletImage: basicosTablet,
        mobileImage: basicosMobile,
        alt: 'Básicos de temporada',
        title: 'BÁSICOS DE TEMPORADA',
        description: 'Esenciales que combinan con todo.',
        linkText: 'Encontrá tus favoritos',
        alignment: 'right',
        tabletAlignment: 'right',
        theme: 'default',
    },
    {
        id: 3,
        image: completaTuLook,
        tabletImage: completaTuLookTablet,
        mobileImage: completaTuLookMobile,
        alt: 'Completá tu look',
        title: 'COMPLETÁ TU LOOK',
        description: 'Los detalles hacen la diferencia.',
        linkText: 'Descubrí nuestros accesorios',
        alignment: 'left',
        tabletAlignment: 'top',
        theme: 'warm',
    },
];

const SWIPE_THRESHOLD = 50;

function PromotionalCarousel() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [isTouching, setIsTouching] = useState(false);

    const touchStart = useRef(null);

    function previousSlide() {
        setActiveIndex((current) =>
            current === 0 ? banners.length - 1 : current - 1
        );
    }

    function nextSlide() {
        setActiveIndex((current) =>
            (current + 1) % banners.length
        );
    }

    // Detectar el inicio del gesto táctil.
    function handleTouchStart(event) {
        setIsTouching(true);

        if (event.touches.length !== 1) {
            touchStart.current = null;
            return;
        }

        touchStart.current = {
            x: event.touches[0].clientX,
            y: event.touches[0].clientY,
        };
    }

    // Detectar la dirección del desplazamiento.
    function handleTouchEnd(event) {
        if (event.touches.length > 0) return;

        setIsTouching(false);

        const start = touchStart.current;
        touchStart.current = null;

        if (!start) return;

        const end = event.changedTouches[0];

        if (!end) return;

        const deltaX = end.clientX - start.x;
        const deltaY = end.clientY - start.y;

        // Evitar cambios de banner al hacer scroll vertical.
        if (
            Math.abs(deltaX) < SWIPE_THRESHOLD ||
            Math.abs(deltaX) <= Math.abs(deltaY) * 1.2
        ) {
            return;
        }

        if (deltaX < 0) {
            nextSlide();
        } else {
            previousSlide();
        }
    }

    function handleTouchCancel() {
        touchStart.current = null;
        setIsTouching(false);
    }

    // Reproducción automática.
    useEffect(() => {
        if (isPaused || isTouching) return;

        const timer = setTimeout(() => {
            setActiveIndex((current) =>
                (current + 1) % banners.length
            );
        }, 5000);

        return () => clearTimeout(timer);
    }, [activeIndex, isPaused, isTouching]);

    return (
        <section
            className={styles.carousel}
            aria-label="Promociones de Casa Brava"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                    setIsPaused(false);
                }
            }}
        >
            <div
                className={styles.viewport}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                onTouchCancel={handleTouchCancel}
            >
                <div
                    className={styles.track}
                    style={{
                        transform: `translateX(-${activeIndex * 100}%)`,
                    }}
                >
                    {banners.map((banner, index) => (
                        <div
                            key={banner.id}
                            className={styles.slide}
                            aria-hidden={index !== activeIndex}
                        >
                            <picture>
                                <source
                                    media="(max-width: 480px)"
                                    srcSet={banner.mobileImage}
                                />

                                <source
                                    media="(max-width: 1024px)"
                                    srcSet={banner.tabletImage}
                                />

                                <img
                                    src={banner.image}
                                    alt={banner.alt}
                                    draggable={false}
                                />
                            </picture>

                            <div
                                className={`${styles.content} ${
                                    banner.alignment === 'right'
                                        ? styles.contentRight
                                        : styles.contentLeft
                                } ${
                                    banner.theme === 'warm'
                                        ? styles.warmTheme
                                        : ''
                                } ${
                                    banner.id === 3
                                        ? styles.contentThird
                                        : ''
                                } ${
                                    banner.tabletAlignment === 'right'
                                        ? styles.contentTabletRight
                                        : ''
                                } ${
                                    banner.tabletAlignment === 'left'
                                        ? styles.contentTabletLeft
                                        : ''
                                } ${
                                    banner.tabletAlignment === 'top'
                                        ? styles.contentTabletTop
                                        : ''
                                }`}
                            >
                                <h2>{banner.title}</h2>

                                <p>{banner.description}</p>

                                <button
                                    type="button"
                                    onClick={() => {
                                        document
                                            .getElementById('catalogo')
                                            ?.scrollIntoView({
                                                behavior: 'smooth',
                                            });
                                    }}
                                    tabIndex={index === activeIndex ? 0 : -1}
                                >
                                    {banner.linkText}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <button
                type="button"
                className={`${styles.arrow} ${styles.previous}`}
                onClick={previousSlide}
                aria-label="Banner anterior"
            >
                <ChevronLeft size={23} />
            </button>

            <button
                type="button"
                className={`${styles.arrow} ${styles.next}`}
                onClick={nextSlide}
                aria-label="Banner siguiente"
            >
                <ChevronRight size={23} />
            </button>

            <div className={styles.indicators}>
                {banners.map((banner, index) => (
                    <button
                        key={banner.id}
                        type="button"
                        className={`${styles.indicator} ${
                            index === activeIndex
                                ? styles.activeIndicator
                                : ''
                        }`}
                        onClick={() => setActiveIndex(index)}
                        aria-label={`Ir al banner ${index + 1}`}
                        aria-current={
                            index === activeIndex ? 'true' : undefined
                        }
                    />
                ))}
            </div>
        </section>
    );
}

export default PromotionalCarousel;