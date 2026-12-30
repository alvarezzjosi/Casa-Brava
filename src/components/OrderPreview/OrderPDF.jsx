import {
    Document,
    Page,
    View,
    Text,
    Image,
    StyleSheet,
} from '@react-pdf/renderer';

import logoCasaBrava from '../../assets/pdf/logo-casa-brava.png';

import buzoImagen from '../../assets/pdf/productos/buzo-negro-frente.jpg';
import cardiganImagen from '../../assets/pdf/productos/cardigan-beige-frente.jpg';
import carteraImagen from '../../assets/pdf/productos/cartera-marron-frente.jpg';
import remeraImagen from '../../assets/pdf/productos/remera-beige-frente.jpg';
import jeansImagen from '../../assets/pdf/productos/jeans-frente.jpg';
import pantalonImagen from '../../assets/pdf/productos/pantalon-sastrero-marron-frente.jpg';
import cinturonImagen from '../../assets/pdf/productos/cinturon-negro-frente.jpg';
import bermudaImagen from '../../assets/pdf/productos/bermuda-beige-frente.jpg';
import musculosaImagen from '../../assets/pdf/productos/musculosa-negra-frente.jpg';
import chalecoImagen from '../../assets/pdf/productos/chaleco-arena-frente.jpg';
import bermudaJeanImagen from '../../assets/pdf/productos/bermuda-jean-azul-frente.jpg';
import shortLinoImagen from '../../assets/pdf/productos/short-de-lino-beige-frente.jpg';
import chalecoTejidoImagen from '../../assets/pdf/productos/chaleco-tejido-marron-frente.jpg';
import topHalterImagen from '../../assets/pdf/productos/top-halter-negro-frente.jpg';
import neceserImagen from '../../assets/pdf/productos/neceser-marron-frente.jpg';
import gorroBeanieImagen from '../../assets/pdf/productos/gorro-beanie-negro-frente.jpg';
import mediasAcanaladasImagen from '../../assets/pdf/productos/medias-acanaladas-crema-frente.jpg';

import wideLegNegroImagen from '../../assets/pdf/productos/pantalon-wide-leg-negro-frente.jpg';
import wideLegBeigeImagen from '../../assets/pdf/productos/pantalon-wide-leg-beige-frente.jpg';
import wideLegMarronImagen from '../../assets/pdf/productos/pantalon-wide-leg-marron-frente.jpg';

import camisaBlancaImagen from '../../assets/pdf/productos/camisa-blanca-frente.jpg';
import camisaBeigeImagen from '../../assets/pdf/productos/camisa-beige-frente.jpg';
import camisaCelesteImagen from '../../assets/pdf/productos/camisa-celeste-frente.jpg';

import cargoNegroImagen from '../../assets/pdf/productos/pantalon-cargo-negro-frente.jpg';
import cargoVerdeMilitarImagen from '../../assets/pdf/productos/pantalon-cargo-verde-militar-frente.jpg';
import cargoArenaImagen from '../../assets/pdf/productos/pantalon-cargo-arena-frente.jpg';

import poloNegroImagen from '../../assets/pdf/productos/polo-tejido-negro-frente.jpg'
import poloBeigeImagen from '../../assets/pdf/productos/polo-tejido-beige-frente.jpg'
import poloOlivaImagen from '../../assets/pdf/productos/polo-tejido-oliva-frente.jpg'

import linoArenaImagen from '../../assets/pdf/productos/camisa-lino-arena-tostado-frente.jpg';
import linoMarronImagen from '../../assets/pdf/productos/camisa-lino-marron-frente.jpg';

import topNegroImagen from '../../assets/pdf/productos/top-asimetrico-negro-frente.jpg';
import topBlancoImagen from '../../assets/pdf/productos/top-asimetrico-blanco-frente.jpg';
import topChocolateImagen from '../../assets/pdf/productos/top-asimetrico-chocolate-frente.jpg';

import faldaNegraImagen from '../../assets/pdf/productos/falda-satinada-negra-frente.jpg';
import faldaBeigeImagen from '../../assets/pdf/productos/falda-satinada-beige-frente.jpg';
import faldaOlivaImagen from '../../assets/pdf/productos/falda-satinada-oliva-frente.jpg';

import vestidoNegroImagen from '../../assets/pdf/productos/vestido-camisero-negro-frente.jpg';
import vestidoBeigeImagen from '../../assets/pdf/productos/vestido-camisero-beige-frente.jpg';

import blusaBlancaImagen from '../../assets/pdf/productos/blusa-blanca-frente.jpg'
import blusaCelesteImagen from '../../assets/pdf/productos/blusa-celeste-frente.jpg'
import blusaRosaImagen from '../../assets/pdf/productos/blusa-rosa-empolvado-frente.jpg'

import bolsoToteBeigeImagen from '../../assets/pdf/productos/bolso-tote-beige-frente.jpg';
import bolsoToteNegroImagen from '../../assets/pdf/productos/bolso-tote-negro-frente.jpg';
import bolsoToteOlivaImagen from '../../assets/pdf/productos/bolso-tote-oliva-frente.jpg';

import billeteraMarronImagen from '../../assets/pdf/productos/billetera-marron-frente.jpg';
import billeteraNegraImagen from '../../assets/pdf/productos/billetera-negra-frente.jpg';
import billeteraSuelaImagen from '../../assets/pdf/productos/billetera-suela-frente.jpg';

import gorraBeigeImagen from '../../assets/pdf/productos/gorra-clasica-beige-frente.jpg';
import gorraNegraImagen from '../../assets/pdf/productos/gorra-clasica-negra-frente.jpg';
import gorraVerdeMilitarImagen from '../../assets/pdf/productos/gorra-clasica-verde-militar-frente.jpg';

import panueloTierraImagen from '../../assets/pdf/productos/panuelo-estampado-tierra-frente.jpg';
import panueloOlivaImagen from '../../assets/pdf/productos/panuelo-estampado-oliva-frente.jpg';


const productImages = {
    'remera-oversized': remeraImagen,
    'jean-recto': jeansImagen,
    'pantalon-sastrero': pantalonImagen,
    'cinturon-cuero': cinturonImagen,
    'buzo-oversized': buzoImagen,
    'cardigan-tejido': cardiganImagen,
    cartera: carteraImagen,
    'bermuda-chino': bermudaImagen,
    'musculosa-basica': musculosaImagen,
    'chaleco-cargo': chalecoImagen,
    'bermuda-jean': bermudaJeanImagen,
    'short-de-lino': shortLinoImagen,
    'chaleco-tejido': chalecoTejidoImagen,
    'top-halter': topHalterImagen,
    neceser: neceserImagen,
    'gorro-beanie': gorroBeanieImagen,
    'medias-acanaladas': mediasAcanaladasImagen,

    'pantalon-wide-leg': {
        Negro: wideLegNegroImagen,
        Beige: wideLegBeigeImagen,
        Marrón: wideLegMarronImagen,
    },

    'camisa-relaxed-fit': {
        Blanco: camisaBlancaImagen,
        Beige: camisaBeigeImagen,
        Celeste: camisaCelesteImagen,
    },

    'pantalon-cargo': {
        Negro: cargoNegroImagen,
        'Verde militar': cargoVerdeMilitarImagen,
        Arena: cargoArenaImagen,
    },

    'polo-tejido': {
        Negro: poloNegroImagen,
        Beige: poloBeigeImagen,
        Oliva: poloOlivaImagen
    },

    'camisa-lino': {
        Arena: linoArenaImagen,
        Marrón: linoMarronImagen,
    },

    'top-asimetrico': {
        Negro: topNegroImagen,
        Blanco: topBlancoImagen,
        Chocolate: topChocolateImagen,
    },

    'falda-satinada': {
        Negro: faldaNegraImagen,
        Beige: faldaBeigeImagen,
        Oliva: faldaOlivaImagen,
    },

    'vestido-camisero': {
        Negro: vestidoNegroImagen,
        Beige: vestidoBeigeImagen,
    },

    'blusa-relaxed': {
        Blanco: blusaBlancaImagen,
        Celeste: blusaCelesteImagen,
        'Rosa empolvado': blusaRosaImagen,
    },

    'bolso-tote': {
        Beige: bolsoToteBeigeImagen,
        Negro: bolsoToteNegroImagen,
        Oliva: bolsoToteOlivaImagen,
    },

    billetera: {
        Marrón: billeteraMarronImagen,
        Negro: billeteraNegraImagen,
        Suela: billeteraSuelaImagen,
    },

    'gorra-clasica': {
        Beige: gorraBeigeImagen,
        Negro: gorraNegraImagen,
        'Verde militar': gorraVerdeMilitarImagen,
    },

    'panuelo-estampado': {
        Tierra: panueloTierraImagen,
        Oliva: panueloOlivaImagen,
    },
};

function formatPrice(price) {
    const numericPrice = Number(String(price).replace(/\D/g, ''));

    return new Intl.NumberFormat('es-PY').format(numericPrice);
}

const styles = StyleSheet.create({
    page: {
        paddingTop: 35,
        paddingHorizontal: 42,
        paddingBottom: 55,
        fontFamily: 'Helvetica',
        color: '#242321',
        backgroundColor: '#FFFFFF',
    },

    header: {
        borderBottomWidth: 1,
        borderBottomColor: '#D9D2C5',
        paddingBottom: 18,
        marginBottom: 22,
    },

    logo: {
        width: 155,
        height: 55,
        objectFit: 'contain',
        objectPosition: 'left',
    },

    documentTitle: {
        marginTop: 20,
        fontSize: 19,
        fontFamily: 'Times-Roman',
    },

    date: {
        marginTop: 7,
        fontSize: 9,
        color: '#89867E',
    },

    sectionTitle: {
        fontSize: 10,
        fontFamily: 'Helvetica-Bold',
        marginBottom: 12,
    },

    product: {
        flexDirection: 'row',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#EAE7E0',
        alignItems: 'center',
    },

    image: {
        width: 72,
        height: 72,
        objectFit: 'contain',
        backgroundColor: '#EAE7E0',
        marginRight: 14,
    },

    productInfo: {
        flex: 1,
    },

    productName: {
        fontSize: 10,
        fontFamily: 'Helvetica-Bold',
        marginBottom: 5,
    },

    detail: {
        fontSize: 8,
        color: '#777777',
        marginBottom: 3,
    },

    priceInfo: {
        alignItems: 'flex-end',
        marginLeft: 10,
    },

    unitPrice: {
        fontSize: 8,
        color: '#89867E',
        marginBottom: 5,
    },

    lineTotal: {
        fontSize: 9,
        fontFamily: 'Helvetica-Bold',
    },

    summary: {
        marginTop: 25,
        padding: 16,
        backgroundColor: '#F5F3EE',
    },

    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 9,
        fontSize: 9,
    },

    discountText: {
        color: '#454A3D',
        fontSize: 9,
        fontFamily: 'Helvetica-Bold',
    },

    promoCode: {
        color: '#77746D',
        fontSize: 8,
        marginTop: 3,
    },

    total: {
        borderTopWidth: 1,
        borderTopColor: '#D9D2C5',
        paddingTop: 12,
        marginTop: 4,
        fontSize: 12,
        fontFamily: 'Helvetica-Bold',
    },

    note: {
        marginTop: 12,
        fontSize: 8,
        lineHeight: 1.5,
        color: '#777777',
    },

    footer: {
        position: 'absolute',
        bottom: 25,
        left: 42,
        right: 42,
        borderTopWidth: 1,
        borderTopColor: '#EAE7E0',
        paddingTop: 9,
        fontSize: 7,
        color: '#89867E',
        textAlign: 'center',
    },
});

function OrderPDF({
    cart,
    subtotal,
    totalItems,
    promoCode = '',
    discountPercent = 0,
    discount = 0,
    total = subtotal - discount,
}) {
    const date = new Intl.DateTimeFormat('es-PY', {
        dateStyle: 'long',
    }).format(new Date());

    const hasPromo = Boolean(promoCode) && discountPercent > 0;

    return (
        <Document title="Resumen de pedido - Casa Brava">
            <Page size="A4" style={styles.page} wrap>
                <View style={styles.header}>
                    <Image
                        src={logoCasaBrava}
                        style={styles.logo}
                    />

                    <Text style={styles.documentTitle}>
                        Resumen de pedido
                    </Text>

                    <Text style={styles.date}>
                        Fecha: {date}
                    </Text>
                </View>

                <Text style={styles.sectionTitle}>
                    DETALLE DE PRODUCTOS
                </Text>

                {cart.map((item, index) => {
                    const unitPrice = Number(
                        String(item.price).replace(/\D/g, '')
                    );

                    const lineTotal = unitPrice * item.quantity;

                    const productImage = productImages[item.id];

                    const image =
                        typeof productImage === 'string'
                            ? productImage
                            : productImage?.[item.selectedColor?.name];

                    return (
                        <View
                            key={`${item.id}-${item.selectedSize || 'sin-talle'}-${index}`}
                            style={styles.product}
                            wrap={false}
                        >
                            {image && (
                                <Image
                                    src={image}
                                    style={styles.image}
                                />
                            )}

                            <View style={styles.productInfo}>
                                <Text style={styles.productName}>
                                    {item.name}
                                </Text>

                                <Text style={styles.detail}>
                                    Categoría: {item.category}
                                </Text>

                                {item.selectedColor?.name && (
                                    <Text style={styles.detail}>
                                        Color: {item.selectedColor.name}
                                    </Text>
                                )}

                                {item.selectedSize && (
                                    <Text style={styles.detail}>
                                        Talle: {item.selectedSize}
                                    </Text>
                                )}

                                <Text style={styles.detail}>
                                    Cantidad: {item.quantity}
                                </Text>
                            </View>

                            <View style={styles.priceInfo}>
                                <Text style={styles.unitPrice}>
                                    Gs. {formatPrice(unitPrice)} c/u
                                </Text>

                                <Text style={styles.lineTotal}>
                                    Gs. {formatPrice(lineTotal)}
                                </Text>
                            </View>
                        </View>
                    );
                })}

                <View style={styles.summary} wrap={false}>
                    <View style={styles.summaryRow}>
                        <Text>Productos ({totalItems})</Text>
                        <Text>Gs. {formatPrice(subtotal)}</Text>
                    </View>

                    {hasPromo && (
                        <View style={styles.summaryRow}>
                            <View>
                                <Text style={styles.discountText}>
                                    Descuento ({discountPercent}%)
                                </Text>
                                <Text style={styles.promoCode}>
                                    Código: {promoCode}
                                </Text>
                            </View>

                            <Text style={styles.discountText}>
                                -Gs. {formatPrice(discount)}
                            </Text>
                        </View>
                    )}

                    <View style={styles.summaryRow}>
                        <Text>Envío</Text>
                        <Text>A coordinar</Text>
                    </View>

                    <View style={[styles.summaryRow, styles.total]}>
                        <Text>Total (sin envío)</Text>
                        <Text>Gs. {formatPrice(total)}</Text>
                    </View>
                </View>

                <Text style={styles.note}>
                    El costo de envío se coordinará al confirmar el pedido.
                    Este documento es un resumen de los productos seleccionados
                    y no representa una factura ni una confirmación de compra.
                </Text>

                <Text style={styles.footer} fixed>
                    CASA BRAVA · PRENDAS Y ACCESORIOS
                </Text>
            </Page>
        </Document>
    );
}

export default OrderPDF;
