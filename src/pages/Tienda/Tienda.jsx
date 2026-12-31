import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router';
import { Check, ChevronDown, Search, SlidersHorizontal, X } from 'lucide-react';

import PromotionalCarousel from '../../components/PromotionalCarousel/PromotionalCarousel';
import ProductCard from '../../components/ProductCard/ProductCard';
import useCardEntrance from '../../hooks/useCardEntrance';
import products from '../../data/products';
import { recommendProducts, searchCatalog } from '../../data/catalogSearch';
import styles from './Tienda.module.css';

const categories = ['Todos', 'Hombre', 'Mujer', 'Accesorios'];

const sortOptions = [
    { value: 'relevance', label: 'Relevancia' },
    { value: 'sales', label: 'Más vendidos' },
    { value: 'price-asc', label: 'Menor precio' },
    { value: 'price-desc', label: 'Mayor precio' },
    { value: 'name-asc', label: 'Nombre: A-Z' },
    { value: 'name-desc', label: 'Nombre: Z-A' },
];

const priceOptions = [
    { value: 'all', label: 'Todos los precios', min: 0, max: Infinity },
    { value: 'under-100', label: 'Hasta Gs. 100.000', min: 0, max: 100000 },
    { value: '100-200', label: 'Gs. 100.001 – 200.000', min: 100001, max: 200000 },
    { value: '200-300', label: 'Gs. 200.001 – 300.000', min: 200001, max: 300000 },
    { value: 'over-300', label: 'Más de Gs. 300.000', min: 300001, max: Infinity },
];

const unique = (values) => [...new Set(values.filter(Boolean))];
const compareNames = (a, b) => a.localeCompare(b, 'es', { sensitivity: 'base' });
const getPrice = (product) => typeof product.price === 'number'
    ? product.price
    : Number(String(product.price).replace(/\D/g, ''));

const typeOptions = unique(products.map((product) => product.type)).sort(compareNames);
const colorOptions = [...new Map(
    products.flatMap((product) => (product.colors || []).map((color) => [color.name, color]))
).values()].sort((a, b) => compareNames(a.name, b.name));

const sizeOrder = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'];
const sizeOptions = unique(
    products.flatMap((product) => (product.sizes || []).map(String))
).sort((a, b) => {
    const aIndex = sizeOrder.indexOf(a);
    const bIndex = sizeOrder.indexOf(b);
    if (aIndex >= 0 && bIndex >= 0) return aIndex - bIndex;
    if (aIndex >= 0) return -1;
    if (bIndex >= 0) return 1;
    return a.localeCompare(b, 'es', { numeric: true });
});

const filterKeys = ['price', 'type', 'size', 'color'];

// La barra usa los mismos controles en ambos tamaños. Reservamos el espacio
// que libera al compactarse para que las fotos no salten durante el scroll.
function useCatalogBar() {
    const spacerRef = useRef(null);
    const barRef = useRef(null);
    const resultsTop = useRef(0);
    const resultsGap = 16;

    useLayoutEffect(() => {
        const spacer = spacerRef.current;
        const bar = barRef.current;
        const header = document.querySelector('#root > div > header');
        if (!header) return;

        const catalog = bar.parentElement;
        let expandedHeight = 0;

        function measure() {
            // Al subir vuelven los 32 px de anuncios. Dejamos 16 px para los filtros activos.
            resultsTop.current = header.offsetHeight + 32;
            catalog.style.setProperty('--nav-height', header.offsetHeight + 'px');
            if (!bar.hasAttribute('data-compact')) return;
            const height = bar.offsetHeight;
            spacer.style.height = Math.max(0, expandedHeight - height - resultsGap) + 'px';
            bar.style.marginBottom = resultsGap + 'px';
            catalog.style.setProperty('--bar-height', height + 'px');
        }

        function checkPosition() {
            const marker = spacer.getBoundingClientRect();
            const navBottom = header.getBoundingClientRect().bottom;
            if (!bar.hasAttribute('data-compact')) {
                if (marker.top + bar.offsetHeight > navBottom) return;
                expandedHeight = bar.offsetHeight;
                bar.setAttribute('data-compact', '');
                measure();
            } else if (marker.bottom > resultsTop.current + 1) {
                bar.removeAttribute('data-compact');
                spacer.style.height = '';
                bar.style.marginBottom = '';
                catalog.style.removeProperty('--bar-height');
            }
        }

        const observer = new ResizeObserver(measure);
        observer.observe(header);
        observer.observe(bar);
        measure();
        checkPosition();
        window.addEventListener('scroll', checkPosition, { passive: true });
        window.addEventListener('resize', checkPosition);
        return () => {
            observer.disconnect();
            window.removeEventListener('scroll', checkPosition);
            window.removeEventListener('resize', checkPosition);
        };
    }, []);

    // Al cambiar el listado desde abajo, mostrar los primeros resultados.
    function showResults() {
        const bar = barRef.current;
        if (!bar.hasAttribute('data-compact')) return;
        const top = spacerRef.current.getBoundingClientRect().bottom;
        if (top < resultsTop.current) {
            window.scrollBy({ top: top - resultsTop.current, behavior: 'instant' });
        }
    }

    return { spacerRef, barRef, showResults };
}

function Tienda() {
    const { spacerRef, barRef, showResults } = useCatalogBar();
    const [searchParams, setSearchParams] = useSearchParams();
    const resultsGrid = useCardEntrance(searchParams.toString());
    const suggestedGrid = useCardEntrance(searchParams.toString());
    const [openMenu, setOpenMenu] = useState(null);

    const filterRef = useRef(null);
    const sortRef = useRef(null);
    const filterTriggerRef = useRef(null);
    const sortTriggerRef = useRef(null);
    const sortOptionRefs = useRef([]);

    // La URL es la única fuente de verdad: los filtros se pueden compartir
    // y se conservan al regresar desde la ficha de un producto.
    const searchTerm = searchParams.get('q') || '';
    const categoryParam = searchParams.get('category');
    const activeCategory = categories.includes(categoryParam) ? categoryParam : 'Todos';
    const sortBy = sortOptions.some((option) => option.value === searchParams.get('sort'))
        ? searchParams.get('sort')
        : 'relevance';

    const selectedSort = sortOptions.find((option) => option.value === sortBy);
    const selectedPrice = priceOptions.find((option) => option.value === searchParams.get('price'))
        || priceOptions[0];

    const selectedTypes = unique(searchParams.getAll('type')).filter((type) => typeOptions.includes(type));
    const selectedSizes = unique(searchParams.getAll('size')).filter((size) => sizeOptions.includes(size));
    const selectedColors = unique(searchParams.getAll('color')).filter((name) =>
        colorOptions.some((color) => color.name === name)
    );

    // Cambiamos únicamente los parámetros de la tienda; conservamos otros
    // parámetros que puedan estar presentes en la URL.
    function updateParams(changes, replace = false) {
        const next = new URLSearchParams(searchParams);

        Object.entries(changes).forEach(([key, value]) => {
            next.delete(key);
            if (Array.isArray(value)) {
                value.forEach((item) => next.append(key, item));
            } else if (value !== null && value !== '') {
                next.set(key, value);
            }
        });

        showResults();
        setSearchParams(next, { replace, preventScrollReset: true });
    }

    function handleSearch(value) {
        updateParams({ q: value }, true);
    }

    function toggleFilter(key, value, selected) {
        const next = selected.includes(value)
            ? selected.filter((item) => item !== value)
            : [...selected, value];
        updateParams({ [key]: next });
    }

    function clearPanelFilters() {
        updateParams(Object.fromEntries(filterKeys.map((key) => [key, null])));
    }

    function clearFilters() {
        updateParams({
            q: null,
            category: null,
            sort: null,
            ...Object.fromEntries(filterKeys.map((key) => [key, null])),
        });
        setOpenMenu(null);
    }

    function closeMenu(restoreFocus = false) {
        if (restoreFocus) {
            const trigger = openMenu === 'sort' ? sortTriggerRef : filterTriggerRef;
            trigger.current?.focus();
        }
        setOpenMenu(null);
    }

    function selectSort(value) {
        updateParams({ sort: value === 'relevance' ? null : value });
        closeMenu(true);
    }

    // Igual que en Favoritos: cierra al pulsar fuera o presionar Escape.
    useEffect(() => {
        if (!openMenu) return;

        const currentRef = openMenu === 'sort' ? sortRef : filterRef;
        const triggerRef = openMenu === 'sort' ? sortTriggerRef : filterTriggerRef;

        function handleOutside(event) {
            if (!currentRef.current?.contains(event.target)) {
                setOpenMenu(null);
            }
        }

        function handleEscape(event) {
            if (event.key === 'Escape') {
                event.preventDefault();
                setOpenMenu(null);
                triggerRef.current?.focus();
            }
        }

        document.addEventListener('pointerdown', handleOutside);
        document.addEventListener('keydown', handleEscape);

        return () => {
            document.removeEventListener('pointerdown', handleOutside);
            document.removeEventListener('keydown', handleEscape);
        };
    }, [openMenu]);

    useEffect(() => {
        if (openMenu === 'sort') {
            const index = sortOptions.findIndex((option) => option.value === sortBy);
            sortOptionRefs.current[index]?.focus();
        }
    }, [openMenu, sortBy]);

    function handleSortKeys(event, index) {
        let nextIndex;
        switch (event.key) {
            case 'ArrowDown':
                nextIndex = (index + 1) % sortOptions.length;
                break;
            case 'ArrowUp':
                nextIndex = (index - 1 + sortOptions.length) % sortOptions.length;
                break;
            case 'Home':
                nextIndex = 0;
                break;
            case 'End':
                nextIndex = sortOptions.length - 1;
                break;
            default:
                return;
        }

        event.preventDefault();
        sortOptionRefs.current[nextIndex]?.focus();
    }

    function handleMenuBlur(event) {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
            setOpenMenu(null);
        }
    }

    const eligible = useMemo(() => {
        const types = searchParams.getAll('type').filter((value) => typeOptions.includes(value));
        const sizes = searchParams.getAll('size').filter((value) => sizeOptions.includes(value));
        const colors = searchParams.getAll('color').filter((value) =>
            colorOptions.some((color) => color.name === value)
        );

        return products.filter((product) => {
            if (activeCategory !== 'Todos' && product.category !== activeCategory) return false;
            if (types.length && !types.includes(product.type)) return false;
            if (sizes.length && !(product.sizes || []).some((size) => sizes.includes(String(size)))) return false;
            if (colors.length && !(product.colors || []).some((color) => colors.includes(color.name))) return false;

            const price = getPrice(product);
            if (selectedPrice.value !== 'all' && !(price >= selectedPrice.min && price <= selectedPrice.max)) {
                return false;
            }

            return true;
        });
    }, [searchParams, activeCategory, selectedPrice]);

    const { matches, query, color } = useMemo(
        () => searchCatalog(eligible, searchTerm),
        [eligible, searchTerm]
    );
    const recommendations = query ? recommendProducts(eligible, matches, 5) : [];

    const filteredProducts = useMemo(() => {
        const result = [...matches];
        switch (sortBy) {
            case 'sales':
                return result.sort((a, b) => (Number(b.sales) || 0) - (Number(a.sales) || 0));
            case 'price-asc':
                return result.sort((a, b) => getPrice(a) - getPrice(b));
            case 'price-desc':
                return result.sort((a, b) => getPrice(b) - getPrice(a));
            case 'name-asc':
                return result.sort((a, b) => compareNames(a.name, b.name));
            case 'name-desc':
                return result.sort((a, b) => compareNames(b.name, a.name));
            default:
                return result;
        }
    }, [matches, sortBy]);

    const activeFilterCount = Number(selectedPrice.value !== 'all')
        + selectedTypes.length + selectedSizes.length + selectedColors.length;

    const hasActiveFilters = activeFilterCount > 0
        || activeCategory !== 'Todos'
        || Boolean(searchTerm.trim())
        || sortBy !== 'relevance';

    const activeChips = [
        ...(activeCategory !== 'Todos'
            ? [{ key: 'category', label: activeCategory, remove: () => updateParams({ category: null }) }]
            : []),
        ...(selectedPrice.value !== 'all'
            ? [{ key: 'price', label: selectedPrice.label, remove: () => updateParams({ price: null }) }]
            : []),
        ...selectedTypes.map((value) => ({
            key: 'type-' + value, label: value,
            remove: () => toggleFilter('type', value, selectedTypes),
        })),
        ...selectedSizes.map((value) => ({
            key: 'size-' + value, label: 'Talle ' + value,
            remove: () => toggleFilter('size', value, selectedSizes),
        })),
        ...selectedColors.map((value) => ({
            key: 'color-' + value, label: value,
            remove: () => toggleFilter('color', value, selectedColors),
        })),
    ];

    return (
        <main className={styles.page}>
            <section className={styles.headingContainer}>
                <header className={styles.heading}>
                    <span className={styles.eyebrow}>CASA BRAVA</span>
                    <h1>Nuestra tienda</h1>
                    <p>Descubrí prendas y accesorios para acompañar tu estilo todos los días.</p>
                </header>
            </section>

            <PromotionalCarousel onCategory={(category) => updateParams({
                category,
                q: null,
                ...Object.fromEntries(filterKeys.map((key) => [key, null])),
            })} />

            <section className={styles.container} id="catalogo" aria-label="Catálogo de productos">
                <div ref={spacerRef} aria-hidden="true" />
                <div className={styles.catalogBar} ref={barRef}>
                    <div className={styles.toolbar}>
                        <div className={styles.categories} role="group" aria-label="Categorías">
                            {categories.map((category) => (
                                <button
                                    key={category}
                                    type="button"
                                    onClick={() => updateParams({ category: category === 'Todos' ? null : category })}
                                    aria-pressed={activeCategory === category}
                                    className={`${styles.categoryButton} ${activeCategory === category ? styles.categoryActive : ''}`}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>

                        <div className={styles.controls}>
                            <div className={styles.search}>
                                <Search size={18} strokeWidth={1.6} aria-hidden="true" />
                                <input
                                    type="search"
                                    aria-label="Buscar productos"
                                    placeholder="Buscar productos..."
                                    value={searchTerm}
                                    onChange={(event) => handleSearch(event.target.value)}
                                />
                                {searchTerm && (
                                    <button
                                        type="button"
                                        onClick={() => handleSearch('')}
                                        aria-label="Limpiar búsqueda"
                                    >
                                        <X size={16} strokeWidth={1.6} />
                                    </button>
                                )}
                            </div>

                            <div className={styles.filterSelect} ref={filterRef} onBlur={handleMenuBlur}>
                                <button
                                    type="button"
                                    ref={filterTriggerRef}
                                    aria-label={activeFilterCount ? `Filtrar por (${activeFilterCount})` : 'Filtrar por'}
                                    className={`${styles.selectTrigger} ${openMenu === 'filter' ? styles.triggerOpen : ''}`}
                                    onClick={() => setOpenMenu((prev) => prev === 'filter' ? null : 'filter')}
                                    aria-expanded={openMenu === 'filter'}
                                    aria-controls={openMenu === 'filter' ? 'catalog-filter-options' : undefined}
                                >
                                    <span className={styles.filterLabel}>
                                        <SlidersHorizontal size={16} strokeWidth={1.6} aria-hidden="true" />
                                        <span className={styles.filterText}>Filtrar por</span>
                                        {activeFilterCount > 0 && <span className={styles.filterCount}>{activeFilterCount}</span>}
                                    </span>
                                    <ChevronDown
                                        size={15}
                                        strokeWidth={1.6}
                                        aria-hidden="true"
                                        className={`${styles.selectArrow} ${openMenu === 'filter' ? styles.selectArrowOpen : ''}`}
                                    />
                                </button>

                                {openMenu === 'filter' && (
                                    <div className={styles.filterPanel} id="catalog-filter-options">
                                        <div className={styles.filterHeader}>
                                            <strong>Filtrar productos</strong>
                                            <button type="button" onClick={clearPanelFilters} disabled={!activeFilterCount}>
                                                Limpiar
                                            </button>
                                        </div>

                                        <div className={styles.filterBody}>
                                            <fieldset className={styles.filterGroup}>
                                                <legend>Rango de precio</legend>
                                                {priceOptions.map((option) => (
                                                    <label className={styles.choice} key={option.value}>
                                                        <input
                                                            type="radio"
                                                            name="catalog-price"
                                                            checked={selectedPrice.value === option.value}
                                                            onChange={() => updateParams({ price: option.value === 'all' ? null : option.value })}
                                                        />
                                                        {option.label}
                                                    </label>
                                                ))}
                                            </fieldset>

                                            {typeOptions.length > 0 && (
                                                <fieldset className={styles.filterGroup}>
                                                    <legend>Tipo de producto</legend>
                                                    <div className={styles.typeOptions}>
                                                        {typeOptions.map((type) => (
                                                            <label className={styles.choice} key={type}>
                                                                <input
                                                                    type="checkbox"
                                                                    checked={selectedTypes.includes(type)}
                                                                    onChange={() => toggleFilter('type', type, selectedTypes)}
                                                                />
                                                                {type}
                                                            </label>
                                                        ))}
                                                    </div>
                                                </fieldset>
                                            )}

                                            {sizeOptions.length > 0 && (
                                                <fieldset className={styles.filterGroup}>
                                                    <legend>Talle</legend>
                                                    <div className={styles.sizeOptions}>
                                                        {sizeOptions.map((size) => (
                                                            <button
                                                                key={size}
                                                                type="button"
                                                                aria-pressed={selectedSizes.includes(size)}
                                                                className={`${styles.sizeOption} ${selectedSizes.includes(size) ? styles.sizeOptionActive : ''}`}
                                                                onClick={() => toggleFilter('size', size, selectedSizes)}
                                                            >
                                                                {size}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </fieldset>
                                            )}

                                            {colorOptions.length > 0 && (
                                                <fieldset className={styles.filterGroup}>
                                                    <legend>Color</legend>
                                                    <div className={styles.typeOptions}>
                                                        {colorOptions.map((color) => (
                                                            <label className={styles.choice} key={color.name}>
                                                                <input
                                                                    type="checkbox"
                                                                    checked={selectedColors.includes(color.name)}
                                                                    onChange={() => toggleFilter('color', color.name, selectedColors)}
                                                                />
                                                                <span className={styles.colorSwatch} style={{ backgroundColor: color.hex }} aria-hidden="true" />
                                                                {color.name}
                                                            </label>
                                                        ))}
                                                    </div>
                                                </fieldset>
                                            )}
                                        </div>

                                        <div className={styles.filterFooter}>
                                            <button type="button" onClick={() => closeMenu(true)}>
                                                Ver {filteredProducts.length} {filteredProducts.length === 1 ? 'producto' : 'productos'}
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className={styles.sortSelect} ref={sortRef} onBlur={handleMenuBlur}>
                                <button
                                    type="button"
                                    ref={sortTriggerRef}
                                    className={`${styles.selectTrigger} ${openMenu === 'sort' ? styles.triggerOpen : ''}`}
                                    onClick={() => setOpenMenu((prev) => prev === 'sort' ? null : 'sort')}
                                    onKeyDown={(event) => {
                                        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                                            event.preventDefault();
                                            setOpenMenu('sort');
                                            if (openMenu === 'sort') {
                                                sortOptionRefs.current[sortOptions.findIndex((option) => option.value === sortBy)]?.focus();
                                            }
                                        }
                                    }}
                                    aria-haspopup="listbox"
                                    aria-expanded={openMenu === 'sort'}
                                    aria-controls={openMenu === 'sort' ? 'catalog-sort-options' : undefined}
                                    aria-label={`Ordenar por: ${selectedSort.label}`}
                                >
                                    <span className={styles.sortLabel}>
                                        <span>Ordenar<span className={styles.sortSuffix}> por:</span></span>
                                        <strong>{selectedSort.label}</strong>
                                    </span>
                                    <ChevronDown
                                        size={15}
                                        strokeWidth={1.6}
                                        aria-hidden="true"
                                        className={`${styles.selectArrow} ${openMenu === 'sort' ? styles.selectArrowOpen : ''}`}
                                    />
                                </button>

                                {openMenu === 'sort' && (
                                    <div className={styles.sortOptions} id="catalog-sort-options" role="listbox" aria-label="Opciones de ordenamiento">
                                        {sortOptions.map((option, index) => (
                                            <button
                                                key={option.value}
                                                ref={(element) => { sortOptionRefs.current[index] = element; }}
                                                type="button"
                                                role="option"
                                                tabIndex={-1}
                                                aria-selected={sortBy === option.value}
                                                className={`${styles.sortOption} ${sortBy === option.value ? styles.sortOptionActive : ''}`}
                                                onKeyDown={(event) => handleSortKeys(event, index)}
                                                onClick={() => selectSort(option.value)}
                                            >
                                                {option.label}
                                                {sortBy === option.value && <Check size={14} strokeWidth={1.6} aria-hidden="true" />}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className={styles.results}>
                        <p role="status">
                            {filteredProducts.length}{' '}
                            {filteredProducts.length === 1 ? 'producto' : 'productos'}
                            <span className={styles.statusSuffix}>
                                {filteredProducts.length === 1 ? ' encontrado' : ' encontrados'}
                            </span>
                        </p>
                        {hasActiveFilters && (
                            <button type="button" onClick={clearFilters} className={styles.clearButton} aria-label="Limpiar todo" title="Limpiar todo">
                                <span>Limpiar todo</span> <X size={15} strokeWidth={1.6} />
                            </button>
                        )}
                    </div>
                </div>

                {activeChips.length > 0 && (
                    <div className={styles.activeFilters} aria-label="Filtros activos">
                        {activeChips.map((chip) => (
                            <button
                                key={chip.key}
                                type="button"
                                className={styles.filterChip}
                                onClick={chip.remove}
                                aria-label={`Quitar filtro: ${chip.label}`}
                            >
                                {chip.label}
                                <X size={13} strokeWidth={1.6} aria-hidden="true" />
                            </button>
                        ))}
                    </div>
                )}

                {filteredProducts.length > 0 ? (
                    <div ref={resultsGrid} className={styles.productGrid} role="region" aria-label="Resultados de búsqueda">
                        {filteredProducts.map((product) => (
                            <ProductCard key={product.id} product={product} showColors searchColor={color} />
                        ))}
                    </div>
                ) : (
                    <div className={styles.empty}>
                        <span className={styles.emptyIcon}><Search size={28} strokeWidth={1.3} /></span>
                        <h2>No encontramos productos</h2>
                        <p>Probá con otra búsqueda o modificá los filtros.</p>
                        <button type="button" onClick={clearFilters}>Ver todos los productos</button>
                    </div>
                )}
                {recommendations.length > 0 && (
                    <section className={styles.recommendations} aria-labelledby="also-like">
                        <h2 id="also-like">También te podría interesar</h2>
                        <div ref={suggestedGrid} className={styles.productGrid}>
                            {recommendations.map((product) => (
                                <ProductCard key={product.id} product={product} showColors searchColor={color} />
                            ))}
                        </div>
                    </section>
                )}
            </section>
        </main>
    );
}

export default Tienda;
