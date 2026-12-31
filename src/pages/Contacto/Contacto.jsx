import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SiWhatsapp } from '@icons-pack/react-simple-icons';
import { directContacts, phoneNumber, socialLinks, whatsappUrl } from '../../data/contact';
import styles from './Contacto.module.css';

function Contacto() {
    return (
        <main className={styles.page}>
            <div className={styles.container}>
                <header className={styles.heading}>
                    <span className={styles.eyebrow}>Contacto</span>
                    <h1>Hablemos.</h1>
                    <p>
                        ¿Tenés alguna consulta sobre nuestras prendas, talles
                        o tu pedido? Estamos para ayudarte.
                    </p>
                </header>

                {/* Atención al cliente */}
                <section
                    className={styles.contactSection}
                    aria-labelledby="contacto-title"
                >
                    <h2 id="contacto-title" className={styles.sectionTitle}>
                        Atención al cliente
                    </h2>

                    <div className={styles.contactLayout}>
                        <a
                            className={styles.whatsapp}
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <div className={styles.whatsappTop}>
                                <SiWhatsapp size={30} color="currentColor" aria-hidden="true" />
                                <ArrowUpRight size={24} strokeWidth={1.5} aria-hidden="true" />
                            </div>

                            <div className={styles.whatsappContent}>
                                <h3>WhatsApp</h3>
                                <p>
                                    Consultanos sobre productos, disponibilidad
                                    y pedidos de forma directa.
                                </p>
                                <span className={styles.whatsappDetail}>{phoneNumber}</span>
                            </div>

                            <span className={styles.whatsappAction}>
                                Escribinos <ArrowRight size={17} strokeWidth={1.7} aria-hidden="true" />
                            </span>
                        </a>

                        <div className={styles.directContacts}>
                            {directContacts.map(({ title, description, detail, href, icon: Icon }) => (
                                <a key={title} href={href} className={styles.contactRow}>
                                    <Icon className={styles.contactIcon} size={23} strokeWidth={1.5} aria-hidden="true" />

                                    <div className={styles.contactInfo}>
                                        <h3>{title}</h3>
                                        <p>{description}</p>
                                        <span>{detail}</span>
                                    </div>

                                    <ArrowRight className={styles.rowArrow} size={20} strokeWidth={1.5} aria-hidden="true" />
                                </a>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Redes sociales */}
                <section className={styles.socialSection} aria-labelledby="redes-title">
                    <div className={styles.socialHeading}>
                        <h2 id="redes-title" className={styles.sectionTitle}>
                            Seguinos en redes
                        </h2>
                        <p>Descubrí novedades, colecciones e inspiración para tu día a día.</p>
                    </div>

                    <nav className={styles.socialLinks} aria-label="Redes sociales de Casa Brava">
                        {socialLinks.map(({ title, detail, href, icon: Icon }) => (
                            <a
                                key={title}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.socialLink}
                            >
                                <Icon size={23} color="currentColor" aria-hidden="true" />

                                <div className={styles.socialInfo}>
                                    <span className={styles.socialName}>{title}</span>
                                    <span className={styles.socialDetail}>{detail}</span>
                                </div>

                                <ArrowUpRight className={styles.socialArrow} size={18} strokeWidth={1.5} aria-hidden="true" />
                            </a>
                        ))}
                    </nav>
                </section>
            </div>
        </main>
    );
}

export default Contacto;
