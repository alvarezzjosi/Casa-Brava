import { useLocation } from 'react-router';

export default function useCatalogVariant(product) {
    const { pathname, search } = useLocation();
    const inCatalog = /^\/(tienda|producto\/[^/]+)\/?$/i.test(pathname);
    const catalogSearch = inCatalog ? search : '';

    // Si hay varios colores, respetamos el orden en que se seleccionaron.
    for (const name of new URLSearchParams(catalogSearch).getAll('color')) {
        const variant = product?.colors?.find((color) => color.name === name);
        if (variant) return { catalogSearch, variant };
    }

    return { catalogSearch, variant: null };
}