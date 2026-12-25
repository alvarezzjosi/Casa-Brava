import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router';
import { Check, ChevronDown, Search, SlidersHorizontal, X } from 'lucide-react';

import PromotionalCarousel from '../../components/PromotionalCarousel/PromotionalCarousel';
import ProductCard from '../../components/ProductCard/ProductCard';
import products from '../../data/products';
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
const normalize = (value = '') => String(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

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

function getSearchText(product) {
    return normalize([
        product.name,
        product.category,
        product.type,
        product.description,
        ...(product.colors || []).map((color) => color.name),
        ...(product.sizes || []),
    ].filter(Boolean).join(' '));
}

function getRelevance(product, query) {
    if (!query) return 0;

    const name = normalize(product.name);
    const type = normalize(product.type);
    const category = normalize(product.category);
    const text = getSearchText(product);

    return (name === query ? 100 : 0)
        + (name.includes(query) ? 25 : 0)
        + (type.includes(query) ? 15 : 0)
        + (category.includes(query) ? 10 : 0)
        + (text.includes(query) ? 5 : 0)
        + query.split(/\s+/).filter((word) => name.includes(word)).length;
}

function Tienda() {
    const [searchParams, setSearchParams] = useSearchParams();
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

    const filteredProducts = useMemo(() => {
        const query = normalize(searchTerm);
        const words = query ? query.split(/\s+/) : [];
        const types = searchParams.getAll('type').filter((value) => typeOptions.includes(value));
        const sizes = searchParams.getAll('size').filter((value) => sizeOptions.includes(value));
        const colors = searchParams.getAll('color').filter((value) =>
            colorOptions.some((color) => color.name === value)
        );

        const result = products.filter((product) => {
            const text = getSearchText(product);
            if (words.some((word) => !text.includes(word))) return false;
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
                return query
                    ? result.sort((a, b) => getRelevance(b, query) - getRelevance(a, query))
                    : result;
        }
    }, [searchTerm, searchParams, activeCategory, selectedPrice, sortBy]);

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

            <PromotionalCarousel />

            <section className={styles.container} id="catalogo" aria-label="Catálogo de productos">
                <div className={styles.toolbar}>
                    <div className={styles.categories} aria-label="Categorías">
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
                                className={`${styles.selectTrigger} ${openMenu === 'filter' ? styles.triggerOpen : ''}`}
                                onClick={() => setOpenMenu((prev) => prev === 'filter' ? null : 'filter')}
                                aria-expanded={openMenu === 'filter'}
                                aria-controls={openMenu === 'filter' ? 'catalog-filter-options' : undefined}
                            >
                                <span className={styles.filterLabel}>
                                    <SlidersHorizontal size={16} strokeWidth={1.6} aria-hidden="true" />
                                    Filtrar por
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
                                    <span>Ordenar por:</span>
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
                        {filteredProducts.length === 1 ? 'producto encontrado' : 'productos encontrados'}
                    </p>
                    {hasActiveFilters && (
                        <button type="button" onClick={clearFilters} className={styles.clearButton}>
                            Limpiar todo <X size={15} strokeWidth={1.6} />
                        </button>
                    )}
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
                    <div className={styles.productGrid}>
                        {filteredProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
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
            </section>
        </main>
    );
}

export default Tienda;
