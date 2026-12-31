import {
    PDFViewer,
    PDFDownloadLink,
} from '@react-pdf/renderer';
import { X, Download } from 'lucide-react';
import { SiWhatsapp } from '@icons-pack/react-simple-icons';
import { getWhatsappUrl } from '../../data/contact';
import OrderPDF from './OrderPDF';
import styles from './OrderPreview.module.css';

function OrderPreview({
    cart,
    subtotal,
    totalItems,
    promoCode = '',
    discountPercent = 0,
    discount = 0,
    total = subtotal - discount,
    onClose,
}) {
    const formatPrice = (price) => new Intl.NumberFormat('es-PY').format(price);
    const hasPromo = Boolean(promoCode) && discountPercent > 0;

    const document = (
        <OrderPDF
            cart={cart}
            subtotal={subtotal}
            totalItems={totalItems}
            promoCode={promoCode}
            discountPercent={discountPercent}
            discount={discount}
            total={total}
        />
    );

    const message = [
        '¡Hola! Quiero continuar con mi pedido de Casa Brava.',
        '',
        'Preparé el resumen de mi pedido en PDF y lo adjuntaré a este mensaje.',
        '',
        `Cantidad de productos: ${totalItems}`,
        `Subtotal de productos: Gs. ${formatPrice(subtotal)}`,
        ...(hasPromo
            ? [
                `Código promocional: ${promoCode}`,
                `Descuento (${discountPercent}%): -Gs. ${formatPrice(discount)}`,
            ]
            : []),
        `Total (sin envío): Gs. ${formatPrice(total)}`,
        'Envío: a coordinar.',
        '',
        '¡Gracias!',
    ].join('\n');

    const whatsappUrl = getWhatsappUrl(message);

    return (
        <div className={styles.overlay} onClick={onClose}>
            <section
                className={styles.modal}
                onClick={(event) => event.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-labelledby="order-preview-title"
            >
                <header className={styles.header}>
                    <div>
                        <span className={styles.eyebrow}>
                            CASA BRAVA
                        </span>

                        <h2 id="order-preview-title">
                            Tu pedido está casi listo
                        </h2>
                    </div>

                    <button
                        type="button"
                        className={styles.closeButton}
                        onClick={onClose}
                        aria-label="Cerrar vista previa"
                    >
                        <X size={20} />
                    </button>
                </header>

                <div className={styles.instructions}>
                    <strong>¡Un último paso!</strong>

                    <p>
                        Revisá tu resumen y descargá el PDF. Después,
                        pasanos el documento por WhatsApp para que podamos
                        procesar tu pedido.
                    </p>
                </div>

                <div className={styles.preview}>
                    <PDFViewer
                        width="100%"
                        height="100%"
                        showToolbar
                    >
                        {document}
                    </PDFViewer>
                </div>

                <footer className={styles.actions}>
                    <PDFDownloadLink
                        document={document}
                        fileName="resumen-pedido-casa-brava.pdf"
                        className={styles.downloadButton}
                    >
                        {({ loading }) => (
                            <>
                                <Download size={17} />
                                {loading ? 'Preparando PDF...' : 'Descargar PDF'}
                            </>
                        )}
                    </PDFDownloadLink>

                    <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.whatsappButton}
                    >
                        <SiWhatsapp size={19} />
                        Continuar por WhatsApp
                    </a>
                </footer>

                <p className={styles.bottomNote}>
                    Recordá adjuntar el PDF descargado al mensaje de WhatsApp.
                </p>
            </section>
        </div>
    );
}

export default OrderPreview;
