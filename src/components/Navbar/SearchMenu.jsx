import { useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useNavigate } from 'react-router';
import { ArrowRight, ArrowUpRight, Heart, Search, X } from 'lucide-react';
import { useFavorites } from '../../context/FavoritesContext';
import products from '../../data/products';
import logo from '../../assets/casa-brava-header.svg';
import styles from './Navbar.module.css';

const normalize = (value) => String(value).normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '').toLowerCase().trim().replace(/\s+/g, ' ');

const ranked = [...products].sort((a, b) => (b.sales || 0) - (a.sales || 0));
const bestSellers = ranked.slice(0, 6);
const accessories = ranked.filter((p) =>
  p.category === 'Accesorios' && !bestSellers.includes(p)
).slice(0, 6);
const types = [...new Set(ranked.map((p) => p.type).filter(Boolean))];
const popular = types.slice(0, 5);
const colors = [...new Set(products.flatMap((p) => p.colors.map((c) => c.name)))]
  .sort((a, b) => b.length - a.length);

// Las propuestas siempre corresponden a prendas y variantes del catálogo.
const labels = [...new Set([...types, ...ranked.map((p) => p.name),
  ...ranked.map((p) => p.category), ...colors])];
const variants = ranked.flatMap((p) => p.colors.map((color) => ({
  label: p.name + ' · ' + color.name,
  words: normalize(p.name + ' ' + color.name).split(' '),
})));

function suggest(term) {
  const query = normalize(term);
  if (!query) return [];
  const words = query.split(' ');
  const startsWithWords = (parts) =>
    words.every((word) => parts.some((part) => part.startsWith(word)));
  const options = labels.filter((label) =>
    normalize(label) !== query && startsWithWords(normalize(label).split(' '))
  );
  // Al elegir una categoría, sugerimos las prendas de ese tipo.
  for (const product of ranked) {
    if (normalize(product.type) === query) options.push(product.name);
  }
  if (!options.length || colors.some((c) => normalize(c) === query)) {
    for (const variant of variants) {
      if (startsWithWords(variant.words) && variant.words.join(' ') !== query) {
        options.push(variant.label);
      }
    }
  }
  return [...new Set(options)].slice(0, 4);
}

// Usamos los mismos parámetros que Tienda y useCatalogVariant.
// "Gorra negra" se convierte en q=gorra&color=Negro.
function findProducts(term) {
  const params = new URLSearchParams();
  const words = term.trim().split(/\s+/).filter(Boolean);
  const normalized = words.map(normalize);
  let color;
  for (const name of colors) {
    const parts = normalize(name).split(' ');
    const index = normalized.findIndex((_, i) => parts.every((part, j) => {
      const word = normalized[i + j];
      if (part === 'negro') return /^negr[oa]s?$/.test(word);
      if (part === 'blanco') return /^blanc[oa]s?$/.test(word);
      return word === part || word === part + 's';
    }));
    if (index < 0) continue;
    color = name;
    words.splice(index, parts.length);
    break;
  }

  if (words.length) params.set('q', words.join(' '));
  if (color) params.set('color', color);
  const terms = words.map(normalize);
  const matches = products.filter((p) => {
    if (color && !p.colors.some((c) => c.name === color)) return false;
    const text = normalize([
      p.name, p.category, p.type, p.description, ...p.colors.map((c) => c.name), ...p.sizes,
    ].join(' '));
    return terms.every((word) => text.includes(word));
  });

  // Primero los nombres coincidentes, después las descripciones.
  const score = (p) => terms.filter((word) => normalize(p.name).includes(word)).length;
  matches.sort((a, b) => score(b) - score(a));
  return { matches, color, search: params.size ? '?' + params.toString() : '' };
}

// ScrollToTop solo reacciona a cambios de ruta. Al buscar desde la
// propia tienda también hay que volver al inicio de los resultados.
function scrollToResults(event) {
  if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
  window.scrollTo({ top: 0, behavior: 'instant' });
}

// Animamos una sola vez cada tarjeta al entrar en el área visible.
function useCardEntrance(items, color) {
  const grid = useRef(null);
  useLayoutEffect(() => {
    if (!grid.current || !window.IntersectionObserver ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver((entries) => {
      let order = 0;
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        target.style.setProperty('--delay', Math.min(order++, 5) * 40 + 'ms');
        target.dataset.reveal = 'visible';
      }
    });
    for (const card of grid.current.children) {
      if (card.dataset.reveal === 'visible') continue;
      card.dataset.reveal = 'pending';
      observer.observe(card);
    }
    return () => observer.disconnect();
  }, [items, color]);
  return grid;
}

function Shelf({ title, items, to, more, search = '', color }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const grid = useCardEntrance(items, color);
  if (!items.length) return null;

  return (
    <section className={styles.shelf} aria-label={title}>
      <div className={styles.shelfHeading}>
        <h2>{title}</h2>
        <Link to={to} onClick={scrollToResults}>{more} <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </div>
      <div ref={grid} className={styles.searchGrid}>
        {items.map((product) => {
          const variant = product.colors.find((c) => c.name === color);
          const favorite = isFavorite(product.id);
          return (
            <article key={product.id + ':' + (color || '')} className={styles.searchCard}>
              <Link to={`/producto/${product.id}${search}`}>
                <div className={styles.photo}>
                  <img src={variant?.frontImage || product.frontImage} alt=""
                    width="360" height="360" loading="lazy" />
                </div>
                <div className={styles.caption}>
                  <span>{product.name}</span>
                  <span>{product.price}</span>
                </div>
              </Link>
              <button type="button" className={styles.save}
                aria-label={`${favorite ? 'Quitar de' : 'Agregar a'} favoritos · ${product.name}`}
                aria-pressed={favorite} onClick={() => toggleFavorite(product)}>
                <Heart size={18} fill={favorite ? 'currentColor' : 'none'} aria-hidden="true" />
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function SearchPanel({ onClose }) {
  const [term, setTerm] = useState('');
  const dialog = useRef(null);
  const input = useRef(null);
  const content = useRef(null);
  const navigate = useNavigate();
  const query = term.replace(' · ', ' ');
  const { matches, color, search } = findProducts(query);
  const choices = suggest(query);
  const showPopular = !search || (!matches.length && !choices.length);
  const shortcuts = useRef(null);
  const count = matches.length;
  const countText = count === 1 ? '1 resultado' : `${count} resultados`;

  useLayoutEffect(() => {
    const panel = dialog.current;
    const viewport = window.visualViewport;
    // El teclado de algunos teléfonos reduce solo el área visible.
    function fitViewport() {
      if (!viewport || viewport.scale !== 1) return;
      panel.style.setProperty('--visible-height', viewport.height + 'px');
      panel.style.setProperty('--visible-top', viewport.offsetTop + 'px');
    }
    panel.showModal();
    input.current.focus({ preventScroll: true });
    fitViewport();
    viewport?.addEventListener('resize', fitViewport);
    viewport?.addEventListener('scroll', fitViewport);
    return () => {
      viewport?.removeEventListener('resize', fitViewport);
      viewport?.removeEventListener('scroll', fitViewport);
      panel.close();
    };
  }, []);

  function update(value) {
    setTerm(value);
    content.current.scrollTop = 0;
    if (shortcuts.current) shortcuts.current.scrollLeft = 0;
  }

  function choose(label) {
    update(label);
    input.current.focus({ preventScroll: true });
  }

  function moveSuggestion(event) {
    const buttons = shortcuts.current?.querySelectorAll('button');
    if (!buttons?.length || event.nativeEvent.isComposing) return;
    const index = Array.from(buttons).indexOf(event.target);
    if (index === -1 && event.key !== 'ArrowDown') return;
    const next = { ArrowDown: index + 1, ArrowRight: index + 1,
      ArrowUp: index - 1, ArrowLeft: index - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    (buttons[next] || input.current).focus();
  }

  function submit(event) {
    event.preventDefault();
    if (!search) {
      input.current.focus();
      return;
    }
    navigate('/tienda' + search);
    scrollToResults(event);
  }

  return (
    <dialog className={styles.searchDialog} ref={dialog} aria-label="Buscar en Casa Brava"
      onCancel={(event) => { event.preventDefault(); onClose(); }}>
      <div className={styles.searchHead}>
        <div className={styles.brandRow}>
          <img src={logo} alt="Casa Brava" />
          <button type="button" onClick={onClose} aria-label="Cerrar búsqueda"><X /></button>
        </div>
        <form role="search" className={styles.searchField} onSubmit={submit}>
          <Search size={19} aria-hidden="true" />
          <input ref={input} type="text" role="searchbox" inputMode="search"
            enterKeyHint="search" autoComplete="off" aria-label="Buscar productos"
            placeholder="¿Qué estás buscando?" value={term}
            onKeyDown={moveSuggestion} onChange={(event) => update(event.target.value)} />
          {term && (
            <button type="button" aria-label="Limpiar búsqueda"
              onClick={() => { update(''); input.current.focus(); }}>
              <X size={17} />
            </button>
          )}
          <button type="submit" aria-label="Buscar"><ArrowRight size={21} /></button>
        </form>
      </div>
      <div ref={content} className={styles.searchContent}>
        <div role="status" className={styles.status}>{search ? countText : ''}</div>
        {(showPopular || choices.length > 0) && (
          <div ref={shortcuts} role="group" aria-label="Sugerencias de búsqueda"
            className={showPopular ? styles.suggestions : styles.completions}>
            <span>{showPopular ? 'Explorá' : 'Sugerencias'}</span>
            {(showPopular ? popular : choices).map((label) => (
              <button key={label} type="button" onKeyDown={moveSuggestion}
                onClick={() => choose(label)}>
                {label}
                {!showPopular && <ArrowUpRight size={14} aria-hidden="true" />}
              </button>
            ))}
          </div>
        )}
        {!search ? (
          <>
            <Shelf title="Más vendidos" items={bestSellers} to="/tienda?sort=sales" more="Ver todos" />
            <Shelf title="Accesorios" items={accessories} to="/tienda?category=Accesorios" more="Ver todos" />
          </>
        ) : count ? (
          <Shelf title={countText} items={matches} color={color} search={search}
            to={'/tienda' + search} more="Ver en tienda" />
        ) : (
          <div className={styles.emptySearch}>
            <h2>Sin resultados para «{term.trim()}»</h2>
            <p>Probá con otra prenda, un color o una categoría.</p>
            <Link to="/tienda" onClick={scrollToResults}>Explorar la tienda <ArrowRight size={16} /></Link>
          </div>
        )}
      </div>
    </dialog>
  );
}

// La clave de la ubicación en Navbar cierra el diálogo al navegar.
export default function SearchMenu({ onOpen }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" aria-label="Buscar productos" aria-haspopup="dialog"
        aria-expanded={open} onClick={() => { onOpen(); setOpen(true); }}>
        <Search />
      </button>
      {open && createPortal(<SearchPanel onClose={() => setOpen(false)} />, document.body)}
    </>
  );
}
