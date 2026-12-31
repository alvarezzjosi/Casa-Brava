import { useCallback, useEffect, useRef, useState } from 'react';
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
        category: 'Accesorios',
        alignment: 'left',
        tabletAlignment: 'top',
        theme: 'warm',
    },
];

const count = banners.length;
const wrap = (value) => ((value % count) + count) % count;

// Cada banner vuelve a entrar por el lado opuesto cuando ya está fuera de vista.
function offset(index, position) {
    return wrap(index - position + count / 2) - count / 2;
}

function PromotionalCarousel({ onCategory }) {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [isTouching, setIsTouching] = useState(false);
    const carousel = useRef(null);
    const viewport = useRef(null);
    const track = useRef(null);
    const position = useRef(0);
    const destination = useRef(0);
    const frame = useRef(null);
    const gesture = useRef(null);
    const dragged = useRef(false);

    // La posición se mide en anchos de banner. No renderizamos React en cada movimiento.
    const draw = useCallback((value) => {
        position.current = value;
        Array.from(track.current.children).forEach((slide, index) => {
            slide.style.transform = `translate3d(${offset(index, value) * 100}%, 0, 0)`;
        });
    }, []);

    const settle = useCallback((target) => {
        cancelAnimationFrame(frame.current);
        destination.current = target;
        setActiveIndex(wrap(target));
        const from = position.current;
        const distance = target - from;
        if (!distance || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            draw(target);
            return;
        }

        const start = performance.now();
        const duration = 180 + 240 * Math.min(1, Math.abs(distance));
        function animate(now) {
            const t = Math.min(1, Math.max(0, (now - start) / duration));
            draw(from + distance * (1 - (1 - t) ** 3));
            if (t < 1) frame.current = requestAnimationFrame(animate);
        }
        frame.current = requestAnimationFrame(animate);
    }, [draw]);

    useEffect(() => () => cancelAnimationFrame(frame.current), []);

    useEffect(() => {
        if (isPaused || isTouching) return;
        const timer = setTimeout(() => settle(destination.current + 1), 5000);
        return () => clearTimeout(timer);
    }, [activeIndex, isPaused, isTouching, settle]);

    // En macOS el trackpad envía desplazamientos, sin pulsar el botón del mouse.
    useEffect(() => {
        const element = carousel.current;
        let wheel = null;
        let timer;
        let lastTime = -Infinity;
        let tail = 0;

        function finish() {
            clearTimeout(timer);
            if (!wheel) return;
            const { start, distance } = wheel;
            wheel = null;
            const step = Math.abs(distance) >= 32 ? Math.sign(distance) : 0;
            settle(start + step);
        }

        function handleWheel(event) {
            if (event.ctrlKey || event.metaKey || event.buttons) return;
            const { deltaMode, deltaX, deltaY, timeStamp } = event;
            const gap = timeStamp - lastTime;
            if (Math.abs(deltaX) <= Math.abs(deltaY)) {
                if (gap < 80 && Math.abs(deltaY) <= 3 && event.cancelable) event.preventDefault();
                return;
            }
            if (event.cancelable) event.preventDefault();

            const width = element.clientWidth;
            const unit = deltaMode === 1 ? 16 : deltaMode === 2 ? width : 1;
            const dx = deltaX * unit;
            lastTime = timeStamp;

            // Filtrar solo la cola decreciente. Una nueva aceleración o un cambio
            // de sentido permite volver a deslizar sin esperar a que termine.
            if (tail && gap < 80 && Math.sign(dx) === Math.sign(tail)
                && Math.abs(dx) <= Math.abs(tail) + 1) {
                if (Math.abs(dx) < Math.abs(tail)) tail = dx;
                return;
            }
            tail = 0;
            if (!wheel) {
                cancelAnimationFrame(frame.current);
                wheel = { start: destination.current, origin: position.current, distance: 0, peak: 0 };
            }

            wheel.distance += dx;
            wheel.peak = Math.max(wheel.peak, Math.abs(dx));
            // Seguir los dedos desde el primer píxel, incluso al invertir el gesto.
            const shift = Math.max(-1, Math.min(1, wheel.distance / width));
            draw(wheel.origin + shift);

            clearTimeout(timer);
            if (Math.abs(shift) === 1 ||
                (wheel.peak >= 16 && Math.abs(dx) <= 3 && Math.abs(wheel.distance) >= 32)) {
                tail = dx;
                finish();
            } else {
                timer = setTimeout(finish, 80);
            }
        }

        element.addEventListener('wheel', handleWheel, { passive: false, capture: true });
        element.addEventListener('pointerdown', finish, true);
        return () => {
            clearTimeout(timer);
            element.removeEventListener('wheel', handleWheel, true);
            element.removeEventListener('pointerdown', finish, true);
        };
    }, [draw, settle]);

    // El navegador puede quedarse con el gesto y cancelar el puntero al hacer scroll.
    // Bloqueamos solo los movimientos horizontales de un dedo sobre el banner.
    useEffect(() => {
        const element = viewport.current;
        function lockHorizontal(event) {
            const g = gesture.current;
            if (!g || event.touches.length !== 1 || !event.cancelable) return;
            const touch = event.touches[0];
            const dx = Math.abs(touch.clientX - g.x);
            const dy = Math.abs(touch.clientY - g.y);
            if (dragged.current || (dx >= 4 && dx > dy)) event.preventDefault();
        }
        element.addEventListener('touchmove', lockHorizontal, { passive: false });
        return () => element.removeEventListener('touchmove', lockHorizontal);
    }, []);

    function startDrag(event) {
        if (!event.isPrimary || event.button !== 0) return;
        if (event.pointerType === 'mouse' && !event.target.closest('button')) {
            event.currentTarget.setPointerCapture(event.pointerId);
        }
        dragged.current = false;
        gesture.current = {
            id: event.pointerId,
            x: event.clientX,
            y: event.clientY,
            lastX: event.clientX,
            time: event.timeStamp,
            velocity: 0,
        };
        setIsTouching(true);
    }

    function moveDrag(event) {
        const g = gesture.current;
        if (!g || g.id !== event.pointerId) return;
        const dx = event.clientX - g.x;
        if (!dragged.current) {
            const dy = event.clientY - g.y;
            if (Math.max(Math.abs(dx), Math.abs(dy)) < 4) return;
            if (event.pointerType !== 'mouse' && Math.abs(dx) <= Math.abs(dy)) {
                if (Math.abs(dy) < 10) return;
                gesture.current = null;
                setIsTouching(false);
                return;
            }
            if (Math.abs(dx) < 4) return;
            event.currentTarget.setPointerCapture(g.id);
            cancelAnimationFrame(frame.current);
            dragged.current = true;
            g.origin = position.current;
            g.width = event.currentTarget.clientWidth;
        }

        const elapsed = event.timeStamp - g.time;
        if (elapsed > 0) {
            g.velocity = (g.lastX - event.clientX) / elapsed;
            g.lastX = event.clientX;
            g.time = event.timeStamp;
        }
        draw(g.origin - dx / g.width);
    }

    function endDrag(event) {
        const g = gesture.current;
        if (!g || g.id !== event.pointerId) return;
        gesture.current = null;
        setIsTouching(false);
        if (!dragged.current) return;

        const start = Math.round(g.origin);
        const distance = g.x - event.clientX;
        const threshold = event.pointerType === 'mouse' ? 36 : 24;
        const flick = event.timeStamp - g.time < 100 && Math.abs(g.velocity) > 0.35
            && Math.abs(distance) >= 12 && Math.sign(distance) === Math.sign(g.velocity);
        const change = event.type === 'pointerup' && (Math.abs(distance) >= threshold || flick);
        settle(change ? start + Math.sign(distance) : start);
    }

    return (
        <section
            ref={carousel}
            className={styles.carousel}
            aria-label="Promociones de Casa Brava"
            onPointerEnter={(event) => { if (event.pointerType === 'mouse') setIsPaused(true); }}
            onPointerLeave={(event) => { if (event.pointerType === 'mouse') setIsPaused(false); }}
            onFocus={() => setIsPaused(true)}
            onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                    setIsPaused(false);
                }
            }}
        >
            <div
                ref={viewport}
                className={styles.viewport}
                onDragStart={(event) => event.preventDefault()}
                onPointerDown={startDrag}
                onPointerMove={moveDrag}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
                onLostPointerCapture={(event) => { if (event.target === event.currentTarget) endDrag(event); }}
                onClickCapture={(event) => {
                    if (dragged.current && event.detail) event.stopPropagation();
                }}
            >
                <div className={styles.track} ref={track}>
                    {banners.map((banner, index) => (
                        <div
                            key={banner.id}
                            className={styles.slide}
                            style={{ transform: `translate3d(${offset(index, 0) * 100}%, 0, 0)` }}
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
                                        if (banner.category) onCategory(banner.category);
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
                onClick={() => settle(destination.current - 1)}
                aria-label="Banner anterior"
            >
                <ChevronLeft size={23} />
            </button>

            <button
                type="button"
                className={`${styles.arrow} ${styles.next}`}
                onClick={() => settle(destination.current + 1)}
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
                        onClick={() => settle(destination.current + offset(index, activeIndex))}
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