import { Plus, Minus, ArrowUpRight } from 'lucide-react';
import styles from './PreguntasFrecuentes.module.css';

const faqSections = [
    {
        id: 'compras-y-productos',
        title: 'Compras y productos',
        questions: [
            {
                question: '¿Cómo realizo una compra?',
                answer: 'Explorá nuestra tienda, seleccioná las prendas o accesorios que más te gusten, elegí el talle y color cuando corresponda y agregalos a tu carrito. Revisá tu selección antes de continuar con el pedido.',
            },
            {
                question: '¿Cómo sé qué talle elegir?',
                answer: 'Revisá la información y las medidas disponibles en la descripción del producto. Si tenés dudas sobre el calce o necesitás ayuda para elegir tu talle, podés comunicarte con nosotros.',
            },
            {
                question: '¿Cómo sé si un producto está disponible?',
                answer: 'Consultá la disponibilidad de las variantes en la página del producto. Si no encontrás el talle o color que buscás, escribinos para consultar por su disponibilidad.',
            },
            {
                question: '¿Los colores de las prendas son iguales a los de las fotografías?',
                answer: 'Las fotografías buscan representar fielmente los colores y las texturas de los productos. Sin embargo, pueden existir pequeñas diferencias según la iluminación y la configuración de cada pantalla.',
            },
            {
                question: '¿Cómo debo cuidar mis prendas?',
                answer: 'Te recomendamos seguir las instrucciones de lavado, secado y cuidado que figuran en la etiqueta de cada prenda. De esta manera, podés conservar mejor su color, textura y forma.',
            },
        ],
    },
    {
        id: 'pagos-y-envios',
        title: 'Pagos y envíos',
        questions: [
            {
                question: '¿Qué medios de pago puedo utilizar?',
                answer: 'Consultá las opciones de pago habilitadas al momento de realizar tu pedido. Si necesitás información sobre alguna modalidad en particular, nuestro equipo puede orientarte.',
            },
            {
                question: '¿Realizan envíos?',
                answer: 'Para conocer las modalidades de entrega disponibles y consultar si podemos realizar un envío a tu ciudad o localidad, comunicate con nuestro equipo.',
            },
            {
                question: '¿Cuánto cuesta el envío y cuánto tarda en llegar?',
                answer: 'El costo y el tiempo estimado de entrega dependen de tu ubicación y de la modalidad de envío disponible. Consultanos para conocer las condiciones aplicables a tu pedido.',
            },
        ],
    },
    {
        id: 'cambios-y-devoluciones',
        title: 'Cambios y devoluciones',
        questions: [
            {
                question: '¿Puedo solicitar un cambio o una devolución?',
                answer: 'Si necesitás solicitar un cambio o una devolución, comunicate con nosotros indicando los datos de tu compra y el producto en cuestión. Las condiciones y los plazos aplicables se detallan en las políticas de compra.',
            },
            {
                question: '¿Qué hago si recibí un producto incorrecto o con algún inconveniente?',
                answer: 'Escribinos con los datos de tu pedido y una descripción del inconveniente. Si es posible, adjuntá fotografías del producto para que podamos revisar tu situación y orientarte sobre los próximos pasos.',
            },
        ],
    },
    {
        id: 'atencion-al-cliente',
        title: 'Atención al cliente',
        questions: [
            {
                question: '¿Cómo puedo comunicarme con Casa Brava?',
                answer: 'Podés escribirnos por WhatsApp, comunicarte por teléfono o enviarnos un correo a demo@casabrava.com.py. Encontrá todos nuestros canales en la página de contacto.',
            },
            {
                question: '¿Dónde puedo conocer las nuevas colecciones?',
                answer: 'Explorá las novedades en nuestra tienda online y seguinos en Instagram, TikTok y Facebook para conocer nuestras propuestas e inspiración de temporada.',
            },
        ],
    },
];

function PreguntasFrecuentes() {
    // Ajustá esta ruta si la página de contacto usa otra URL en tu proyecto.
    const contactPath = '/contacto';

    return (
        <main className={styles.page}>
            <div className={styles.container}>
                <header className={styles.heading}>
                    <span className={styles.eyebrow}>Atención al cliente</span>
                    <h1>Preguntas frecuentes.</h1>
                    <p>
                        Encontrá respuestas sobre nuestras prendas, compras,
                        envíos y atención al cliente.
                    </p>
                </header>

                <div className={styles.layout}>
                    <nav className={styles.navigation} aria-label="Temas de preguntas frecuentes">
                        <p className={styles.navTitle}>Explorá por tema</p>

                        <ul className={styles.navList}>
                            {faqSections.map((section) => (
                                <li key={section.id}>
                                    <a href={`#${section.id}`}>
                                        {section.title}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className={styles.content}>
                        {faqSections.map((section) => (
                            <section
                                key={section.id}
                                id={section.id}
                                className={styles.section}
                                aria-labelledby={`${section.id}-title`}
                            >
                                <h2
                                    id={`${section.id}-title`}
                                    className={styles.sectionTitle}
                                >
                                    {section.title}
                                </h2>

                                <div className={styles.questions}>
                                    {section.questions.map(({ question, answer }) => (
                                        <details
                                            key={question}
                                            className={styles.question}
                                        >
                                            <summary className={styles.questionSummary}>
                                                <span>{question}</span>

                                                <span className={styles.toggleIcon} aria-hidden="true">
                                                    <Plus className={styles.plus} size={19} strokeWidth={1.6} />
                                                    <Minus className={styles.minus} size={19} strokeWidth={1.6} />
                                                </span>
                                            </summary>

                                            <div className={styles.answer}>
                                                <p>{answer}</p>
                                            </div>
                                        </details>
                                    ))}
                                </div>
                            </section>
                        ))}
                    </div>
                </div>

                <section className={styles.contact} aria-labelledby="faq-contact-title">
                    <div className={styles.contactText}>
                        <h2 id="faq-contact-title">¿Tenés otra consulta?</h2>
                        <p>Estamos para ayudarte a encontrar lo que necesitás.</p>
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

export default PreguntasFrecuentes;
