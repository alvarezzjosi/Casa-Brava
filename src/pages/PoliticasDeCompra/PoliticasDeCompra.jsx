import { ArrowUpRight } from 'lucide-react';
import styles from './PoliticasDeCompra.module.css';

const sections = [
    { id: 'compras', title: 'Compras y disponibilidad' },
    { id: 'pagos', title: 'Precios y medios de pago' },
    { id: 'envios', title: 'Envíos y entregas' },
    { id: 'cambios', title: 'Cambios y devoluciones' },
    { id: 'cancelaciones', title: 'Cancelaciones y reembolsos' },
    { id: 'contacto', title: 'Atención al cliente' },
];

function PoliticasDeCompra() {
    const email = 'demo@casabrava.com.py';
    const phoneNumber = '+595 981 234 567';

    // Ajustá esta ruta si tu página de contacto usa otra URL.
    const contactPath = '/contacto';

    return (
        <main className={styles.page}>
            <div className={styles.container}>
                <header className={styles.heading}>
                    <span className={styles.eyebrow}>Atención al cliente</span>
                    <h1>Políticas de compra.</h1>
                    <p>
                        Queremos que tu experiencia con Casa Brava sea simple y
                        transparente. Conocé nuestras condiciones de compra,
                        entrega, cambios y devoluciones.
                    </p>
                </header>

                <div className={styles.layout}>
                    <nav className={styles.navigation} aria-label="Índice de políticas de compra">
                        <p className={styles.navTitle}>Contenido</p>

                        <ul className={styles.navList}>
                            {sections.map(({ id, title }) => (
                                <li key={id}>
                                    <a href={`#politica-${id}`}>{title}</a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className={styles.content}>
                        <section
                            id="politica-compras"
                            className={styles.section}
                            aria-labelledby="titulo-compras"
                        >
                            <h2 id="titulo-compras" className={styles.sectionTitle}>
                                Compras y disponibilidad
                            </h2>
                            <p>
                                Todos los productos de Casa Brava están sujetos a
                                disponibilidad de stock. Para realizar una compra,
                                seleccioná los artículos, talles y colores
                                deseados, agregalos a tu carrito y completá los
                                datos solicitados.
                            </p>
                            <p>
                                Una vez confirmado el pedido, recibirás un resumen
                                de tu compra. Si algún artículo no estuviera
                                disponible, te contactaremos para ofrecerte una
                                alternativa o gestionar la devolución del importe
                                correspondiente.
                            </p>
                        </section>

                        <section
                            id="politica-pagos"
                            className={styles.section}
                            aria-labelledby="titulo-pagos"
                        >
                            <h2 id="titulo-pagos" className={styles.sectionTitle}>
                                Precios y medios de pago
                            </h2>
                            <p>
                                Todos los precios se expresan en guaraníes (Gs.).
                                El costo de envío, cuando corresponda, se informa
                                antes de confirmar la compra.
                            </p>

                            <h3 className={styles.subheading}>Medios de pago</h3>
                            <ul className={styles.bulletList}>
                                <li>Tarjetas de crédito y débito.</li>
                                <li>Transferencias bancarias.</li>
                                <li>Billeteras electrónicas habilitadas.</li>
                            </ul>

                            <p>
                                Los pedidos se preparan una vez confirmado el
                                pago. Por tu seguridad, no compartas contraseñas
                                ni datos completos de tus tarjetas por correo
                                electrónico o WhatsApp.
                            </p>
                        </section>

                        <section
                            id="politica-envios"
                            className={styles.section}
                            aria-labelledby="titulo-envios"
                        >
                            <h2 id="titulo-envios" className={styles.sectionTitle}>
                                Envíos y entregas
                            </h2>
                            <p>
                                Realizamos envíos a Gran Asunción y al interior
                                del Paraguay. El plazo comienza a partir de la
                                confirmación del pago y se calcula en días hábiles.
                            </p>

                            <table className={styles.shippingTable}>
                                <caption>Costos y plazos estimados de entrega</caption>
                                <thead>
                                    <tr>
                                        <th scope="col">Destino</th>
                                        <th scope="col">Entrega</th>
                                        <th scope="col">Costo</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <th scope="row">Gran Asunción</th>
                                        <td>1 a 2 días</td>
                                        <td>Gs. 15.000</td>
                                    </tr>
                                    <tr>
                                        <th scope="row">Interior del país</th>
                                        <td>3 a 5 días</td>
                                        <td>Gs. 25.000</td>
                                    </tr>
                                </tbody>
                            </table>

                            <p>
                                Los plazos son estimativos y pueden variar según
                                la localidad, los feriados y la disponibilidad de
                                los servicios de entrega. Verificá que tu
                                dirección y teléfono estén correctamente
                                registrados antes de confirmar el pedido.
                            </p>
                        </section>

                        <section
                            id="politica-cambios"
                            className={styles.section}
                            aria-labelledby="titulo-cambios"
                        >
                            <h2 id="titulo-cambios" className={styles.sectionTitle}>
                                Cambios y devoluciones
                            </h2>
                            <p>
                                Si un producto no cumple tus expectativas,
                                podés solicitar un cambio o una devolución
                                dentro de los <strong>15 días corridos</strong> siguientes
                                a la recepción de tu pedido.
                            </p>

                            <h3 className={styles.subheading}>Condiciones para cambios voluntarios y devoluciones</h3>
                            <ul className={styles.bulletList}>
                                <li>El producto debe encontrarse sin uso y en su estado original.</li>
                                <li>Debe conservar sus etiquetas y accesorios, si corresponde.</li>
                                <li>Es necesario contar con el comprobante o los datos del pedido.</li>
                                <li>Los cambios de talle o color están sujetos a disponibilidad.</li>
                            </ul>

                            <p>
                                Para iniciar la solicitud, comunicate con nuestro
                                equipo indicando el producto y el motivo del
                                cambio o devolución. En cambios voluntarios,
                                los costos de traslado se informarán antes de
                                confirmar la gestión.
                            </p>

                            <h3 className={styles.subheading}>Productos incorrectos o con inconvenientes</h3>
                            <p>
                                Si recibiste un producto distinto al solicitado
                                o detectaste un defecto, contactanos con los datos
                                del pedido y, si es posible, fotografías del
                                artículo. Revisaremos el caso y gestionaremos
                                la solución sin costos adicionales cuando el
                                inconveniente sea atribuible a Casa Brava.
                            </p>
                        </section>

                        <section
                            id="politica-cancelaciones"
                            className={styles.section}
                            aria-labelledby="titulo-cancelaciones"
                        >
                            <h2 id="titulo-cancelaciones" className={styles.sectionTitle}>
                                Cancelaciones y reembolsos
                            </h2>
                            <p>
                                Podés solicitar la cancelación de tu pedido antes
                                de que sea despachado. Si el envío ya está en
                                camino, podremos orientarte sobre el proceso
                                de devolución una vez que recibas el producto.
                            </p>
                            <p>
                                Los reembolsos aprobados se procesarán en un plazo
                                estimado de <strong>5 a 10 días hábiles</strong>,
                                preferentemente mediante el mismo medio de pago
                                utilizado para la compra. El tiempo de acreditación
                                puede variar según la entidad de pago.
                            </p>
                        </section>

                        <section
                            id="politica-contacto"
                            className={styles.section}
                            aria-labelledby="titulo-contacto"
                        >
                            <h2 id="titulo-contacto" className={styles.sectionTitle}>
                                Atención al cliente
                            </h2>
                            <p>
                                Ante cualquier consulta relacionada con tu
                                pedido o nuestras políticas de compra, podés
                                comunicarte con nosotros por los siguientes medios:
                            </p>

                            <dl className={styles.contactDetails}>
                                <div>
                                    <dt>Correo electrónico</dt>
                                    <dd><a href={`mailto:${email}`}>{email}</a></dd>
                                </div>
                                <div>
                                    <dt>Teléfono</dt>
                                    <dd>
                                        <a href={`tel:${phoneNumber.replace(/\s/g, '')}`}>
                                            {phoneNumber}
                                        </a>
                                    </dd>
                                </div>
                            </dl>
                        </section>

                        <p className={styles.demoNote}>
                            Estas condiciones son ilustrativas y corresponden a
                            la tienda demostrativa de Casa Brava.
                        </p>
                    </div>
                </div>

                <section className={styles.contact} aria-labelledby="politicas-contact-title">
                    <div className={styles.contactText}>
                        <h2 id="politicas-contact-title">¿Necesitás ayuda?</h2>
                        <p>Estamos para acompañarte antes, durante y después de tu compra.</p>
                    </div>

                    <a className={styles.contactLink} href={contactPath}>
                        Contactanos
                        <ArrowUpRight size={19} strokeWidth={1.6} aria-hidden="true" />
                    </a>
                </section>
            </div>
        </main>
    );
}

export default PoliticasDeCompra;
