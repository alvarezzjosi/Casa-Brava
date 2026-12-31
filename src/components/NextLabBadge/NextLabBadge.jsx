import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import logo from './assets/nextlab-wordmark.svg';
import styles from './NextLabBadge.module.css';

function Arrow() {
    return (
        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16"
            fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M3 13 13 3M4 3h9v9" />
        </svg>
    );
}

// Se conserva al navegar dentro de la web y se reinicia al recargar la página.
let hiddenUntilReload = false;

export default function NextLabBadge({ title, children, whatsappUrl }) {
    const [dismissed, setDismissed] = useState(hiddenUntilReload);
    const [ready, setReady] = useState(false);
    const [atFooter, setAtFooter] = useState(false);
    const [open, setOpen] = useState(false);
    const id = useId();
    const wrapper = useRef(null);
    const trigger = useRef(null);
    const close = useRef(null);

    useEffect(() => {
        if (dismissed) return;
        const timer = setTimeout(() => setReady(true), 2000);
        const footer = document.querySelector('footer');
        const observer = new IntersectionObserver(([entry]) => {
            setAtFooter(entry.isIntersecting);
        });
        if (footer) observer.observe(footer);
        return () => {
            clearTimeout(timer);
            observer.disconnect();
        };
    }, [dismissed]);

    useEffect(() => {
        if (!open) return;
        close.current?.focus({ preventScroll: true });
    }, [open]);

    useEffect(() => {
        if (!open || atFooter || dismissed) return;
        function closeOutside(event) {
            if (!wrapper.current?.contains(event.target)) setOpen(false);
        }
        document.addEventListener('click', closeOutside);
        document.addEventListener('focusin', closeOutside);
        return () => {
            document.removeEventListener('click', closeOutside);
            document.removeEventListener('focusin', closeOutside);
        };
    }, [open, atFooter, dismissed]);

    function closePanel() {
        setOpen(false);
        trigger.current?.focus({ preventScroll: true });
    }

    function dismiss() {
        hiddenUntilReload = true;
        setDismissed(true);
    }

    const hidden = !ready || dismissed || atFooter;
    return createPortal(
        <div className={styles.wrapper} ref={wrapper} inert={hidden}
            onKeyDown={(event) => {
                if (open && event.key === 'Escape') closePanel();
            }}>
            <button type="button" className={styles.pill} ref={trigger}
                aria-expanded={open} aria-controls={open ? id : undefined}
                aria-haspopup="dialog" onClick={() => setOpen(!open)}>
                Demo por <img src={logo} alt="NextLab" /> <Arrow />
            </button>
            {open && (
                <section className={styles.panel} role="dialog" id={id} aria-labelledby={id + '-title'}>
                    <div className={styles.header}>
                        <img src={logo} alt="NextLab" />
                        <button type="button" ref={close} onClick={closePanel} aria-label="Cerrar panel de NextLab">
                            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"
                                stroke="currentColor" strokeWidth="1.6">
                                <path d="M3 3l10 10M3 13 13 3" />
                            </svg>
                        </button>
                    </div>
                    <h2 id={id + '-title'}>{title}</h2>
                    <p>{children}</p>
                    <a className={styles.primary} href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                        Escribir por WhatsApp <Arrow />
                    </a>
                    <a className={styles.secondary} href="https://www.instagram.com/nextlab.py/"
                        target="_blank" rel="noopener noreferrer">
                        Ver Instagram <Arrow />
                    </a>
                    <button className={styles.hide} type="button" onClick={dismiss}>
                        Ocultar hasta recargar
                    </button>
                </section>
            )}
        </div>,
        document.body
    );
}
