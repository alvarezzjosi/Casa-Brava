import { useLocation } from 'react-router';

export default function useCatalogVariant(product) {
    const { pathname, search } = useLocation();
    const detail = pathname.match(/^\/producto\/([^/]+)\/?$/i);
    const inCatalog = Boolean(detail) || /^\/tienda\/?$/i.test(pathname);
    const params = new URLSearchParams(inCatalog ? search : '');

    // Conservamos la variante elegida y los filtros originales.
    const choice = detail?.[1] === product?.id
        ? params.get('variante')
        : null;

    params.delete('variante');

    const catalogSearch = params.size ? '?' + params : '';

    const names = params.getAll('color');

    if (choice) names.unshift(choice);

    for (const name of names) {
        const variant = product?.colors?.find(
            (color) => color.name === name
        );

        if (variant) return { catalogSearch, variant };
    }

    return { catalogSearch, variant: null };
}