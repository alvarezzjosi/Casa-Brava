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

import wideLegNegroFrente from '../assets/productos/pantalon-wide-leg-negro-frente.webp';
import wideLegNegroAtras from '../assets/productos/pantalon-wide-leg-negro-atras.webp';

import wideLegBeigeFrente from '../assets/productos/pantalon-wide-leg-beige-frente.webp';
import wideLegBeigeAtras from '../assets/productos/pantalon-wide-leg-beige-atras.webp';

import wideLegMarronFrente from '../assets/productos/pantalon-wide-leg-marron-frente.webp';
import wideLegMarronAtras from '../assets/productos/pantalon-wide-leg-marron-atras.webp';

import camisaBlancaFrente from '../assets/productos/camisa-blanca-frente.webp';
import camisaBlancaAtras from '../assets/productos/camisa-blanca-atras.webp';

import camisaBeigeFrente from '../assets/productos/camisa-beige-frente.webp';
import camisaBeigeAtras from '../assets/productos/camisa-beige-atras.webp';

import camisaCelesteFrente from '../assets/productos/camisa-celeste-frente.webp';
import camisaCelesteAtras from '../assets/productos/camisa-celeste-atras.webp';

import cargoNegroFrente from '../assets/productos/pantalon-cargo-negro-frente.webp';
import cargoNegroAtras from '../assets/productos/pantalon-cargo-negro-atras.webp';

import cargoVerdeMilitarFrente from '../assets/productos/pantalon-cargo-verde-militar-frente.webp';
import cargoVerdeMilitarAtras from '../assets/productos/pantalon-cargo-verde-militar-atras.webp';

import cargoArenaFrente from '../assets/productos/pantalon-cargo-arena-frente.webp';
import cargoArenaAtras from '../assets/productos/pantalon-cargo-arena-atras.webp';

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
        id: 'camisa-relaxed-fit',
        name: 'Camisa relaxed fit',
        category: 'Hombre',
        type: 'Camisas',
        sales: 22,
        price: 'Gs. 199.000',
        description:
            'Una camisa de manga larga y corte relajado, con cuello clásico, bolsillo frontal y una textura natural. Su silueta versátil combina comodidad y elegancia, ideal para crear conjuntos casuales y contemporáneos.',
        colors: [
            {
                name: 'Blanco',
                hex: '#F2F0EA',
                frontImage: camisaBlancaFrente,
                backImage: camisaBlancaAtras,
            },
            {
                name: 'Beige',
                hex: '#D9C8AE',
                frontImage: camisaBeigeFrente,
                backImage: camisaBeigeAtras,
            },
            {
                name: 'Celeste',
                hex: '#A9B9C1',
                frontImage: camisaCelesteFrente,
                backImage: camisaCelesteAtras,
            },
        ],
        sizes: ['S', 'M', 'L', 'XL'],
        frontImage: camisaBlancaFrente,
        backImage: camisaBlancaAtras,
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
                frontImage: wideLegNegroFrente,
                backImage: wideLegNegroAtras,
            },
            {
                name: 'Beige',
                hex: '#C8B69C',
                frontImage: wideLegBeigeFrente,
                backImage: wideLegBeigeAtras,
            },
            {
                name: 'Marrón',
                hex: '#806044',
                frontImage: wideLegMarronFrente,
                backImage: wideLegMarronAtras,
            },
        ],
        sizes: ['36', '38', '40', '42', '44'],
        frontImage: wideLegNegroFrente,
        backImage: wideLegNegroAtras,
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
        id: 'pantalon-cargo',
        type: 'Pantalones',
        sales: 19,
        name: 'Pantalón cargo',
        category: 'Hombre',
        price: 'Gs. 269.000',
        description:
            'Un pantalón cargo de diseño contemporáneo, con bolsillos laterales funcionales y un corte cómodo y versátil. Ideal para crear conjuntos casuales con personalidad.',

        colors: [
            {
                name: 'Negro',
                hex: '#242321',
                frontImage: cargoNegroFrente,
                backImage: cargoNegroAtras,
            },
            {
                name: 'Verde militar',
                hex: '#646B50',
                frontImage: cargoVerdeMilitarFrente,
                backImage: cargoVerdeMilitarAtras,
            },
            {
                name: 'Arena',
                hex: '#C8B99F',
                frontImage: cargoArenaFrente,
                backImage: cargoArenaAtras,
            },
        ],

        sizes: ['36', '38', '40', '42', '44'],

        frontImage: cargoNegroFrente,
        backImage: cargoNegroAtras,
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