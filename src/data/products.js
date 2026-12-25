import buzoFrente from '../assets/productos/buzo-negro-frente.webp';
import buzoAtras from '../assets/productos/buzo-negro-atras.webp';

import cardiganFrente from '../assets/productos/cardigan-beige-frente.webp';
import cardiganAtras from '../assets/productos/cardigan-beige-atras.webp';

import carteraFrente from '../assets/productos/cartera-marron-frente.webp';
import carteraAtras from '../assets/productos/cartera-marron-atras.webp';

import remeraFrente from '../assets/productos/remera-beige-frente.webp';
import remeraAtras from '../assets/productos/remera-beige-atras.webp';

import jeansFrente from '../assets/productos/jeans-frente.webp';
import jeansAtras from '../assets/productos/jeans-atras.webp';

import pantalonFrente from '../assets/productos/pantalon-sastrero-marron-frente.webp';
import pantalonAtras from '../assets/productos/pantalon-sastrero-marron-atras.webp';

import cinturonFrente from '../assets/productos/cinturon-negro-frente.webp';
import cinturonAtras from '../assets/productos/cinturon-negro-curva.webp';

import wideLegFrente from '../assets/productos/pantalon-wide-leg-negro-frente.webp';
import wideLegAtras from '../assets/productos/pantalon-wide-leg-negro-atras.webp';

const products = [
    {
        id: 'remera-oversized',
        name: 'Remera oversized',
        category: 'Hombre',
        type: 'Remeras',
        sales: 24,
        price: 'Gs. 149.000',
        description:
            'Una remera de estilo oversized, ideal para crear looks relajados y combinar con tus prendas favoritas.',
        colors: [
            { name: 'Beige', hex: '#D9C8AE' },
        ],
        sizes: ['S', 'M', 'L', 'XL'],
        frontImage: remeraFrente,
        backImage: remeraAtras,
    },
    {
        id: 'jean-recto',
        name: 'Jean recto',
        category: 'Hombre',
        type: 'Jeans',
        sales: 18,
        price: 'Gs. 229.000',
        description:
            'Un jean de corte recto y estilo versátil, pensado para acompañarte en diferentes ocasiones.',
        colors: [
            { name: 'Azul', hex: '#536C8A' },
        ],
        sizes: ['36', '38', '40', '42', '44'],
        frontImage: jeansFrente,
        backImage: jeansAtras,
    },
    {
        id: 'pantalon-sastrero',
        name: 'Pantalón sastrero',
        category: 'Mujer',
        type: 'Pantalones',
        sales: 15,
        price: 'Gs. 249.000',
        description:
            'Un pantalón sastrero de estilo moderno, ideal para crear conjuntos elegantes y cómodos.',
        colors: [
            { name: 'Marrón', hex: '#806044' },
        ],
        sizes: ['36', '38', '40', '42', '44'],
        frontImage: pantalonFrente,
        backImage: pantalonAtras,
    },
    {
        id: 'cinturon-cuero',
        name: 'Cinturón de cuero',
        category: 'Accesorios',
        type: 'Cinturones',
        sales: 12,
        price: 'Gs. 99.000',
        description:
            'Un accesorio clásico y versátil que complementa distintos estilos y conjuntos.',
        colors: [
            { name: 'Negro', hex: '#242321' },
        ],
        sizes: [],
        frontImage: cinturonFrente,
        backImage: cinturonAtras,
    },
    {
        id: 'buzo-oversized',
        name: 'Buzo oversized',
        category: 'Hombre',
        type: 'Buzos',
        sales: 21,
        price: 'Gs. 289.000',
        description:
            'Un buzo de silueta oversized, perfecto para sumar comodidad y estilo a tus looks diarios.',
        colors: [
            { name: 'Negro', hex: '#242321' },
        ],
        sizes: ['S', 'M', 'L', 'XL'],
        frontImage: buzoFrente,
        backImage: buzoAtras,
    },
    {
        id: 'pantalon-wide-leg',
        name: 'Pantalón wide leg',
        category: 'Mujer',
        type: 'Pantalones',
        sales: 27,
        price: 'Gs. 259.000',
        description:
            'Un pantalón de tiro alto y corte wide leg, con pinzas frontales y una silueta amplia y elegante. Su diseño versátil permite crear conjuntos sofisticados, contemporáneos y cómodos para distintas ocasiones.',
        colors: [
            { 
                name: 'Negro',
                hex: '#242321',
                frontImage: wideLegFrente,
                backImage: wideLegAtras
            },
        ],
        sizes: ['36', '38', '40', '42', '44'],
        frontImage: wideLegFrente,
        backImage: wideLegAtras,
    },
    {
        id: 'cardigan-tejido',
        name: 'Cardigan tejido',
        category: 'Mujer',
        type: 'Cardigans',
        sales: 16,
        price: 'Gs. 219.000',
        description:
            'Un cardigan tejido de tono neutro, fácil de combinar y perfecto para complementar tus conjuntos.',
        colors: [
            { name: 'Beige', hex: '#D9C8AE' },
        ],
        sizes: ['S', 'M', 'L', 'XL'],
        frontImage: cardiganFrente,
        backImage: cardiganAtras,
    },
    {
        id: 'cartera',
        name: 'Cartera',
        category: 'Accesorios',
        type: 'Carteras',
        sales: 19,
        price: 'Gs. 199.000',
        description:
            'Una cartera de diseño versátil que combina funcionalidad y estilo para acompañarte todos los días.',
        colors: [
            { name: 'Marrón', hex: '#806044' },
        ],
        sizes: [],
        frontImage: carteraFrente,
        backImage: carteraAtras,
    },
];

export default products;