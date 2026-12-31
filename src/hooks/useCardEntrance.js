import { useLayoutEffect, useRef } from 'react';
import './cardEntrance.css';

// Animamos cada tarjeta una vez por búsqueda o filtro al entrar en el área visible.
export default function useCardEntrance(criteria) {
  const grid = useRef(null);
  useLayoutEffect(() => {
    if (!grid.current || !window.IntersectionObserver) return;

    let active = true;
    const observer = new IntersectionObserver((entries) => {
      if (!active) return;
      let order = 0;
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        target.style.setProperty('--delay', Math.min(order++, 5) * 40 + 'ms');
        target.dataset.reveal = 'visible';
      }
    });
    for (const card of grid.current.children) {
      if (card.tagName !== 'ARTICLE') continue;
      card.dataset.reveal = 'pending';
      observer.observe(card);
    }
    return () => {
      active = false;
      observer.disconnect();
    };
  }, [criteria]);
  return grid;
}
