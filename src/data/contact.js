import { Phone, Mail } from 'lucide-react';
import { SiInstagram, SiTiktok, SiFacebook } from '@icons-pack/react-simple-icons';

export const phoneNumber = '+595 974 443 650';
export const email = 'demo@casabrava.com.py';

export function getWhatsappUrl(message) {
    return `https://wa.me/${phoneNumber.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
}

export const whatsappUrl = getWhatsappUrl(
    '¡Hola! Me gustaría hacer una consulta sobre Casa Brava.'
);

export const directContacts = [
    {
        title: 'Teléfono',
        description: 'Comunicate directamente con nuestro equipo.',
        detail: phoneNumber,
        href: `tel:${phoneNumber.replace(/\s/g, '')}`,
        action: 'Llamanos',
        icon: Phone,
    },
    {
        title: 'Correo electrónico',
        description: 'Para consultas, sugerencias o información adicional.',
        detail: email,
        href: `mailto:${email}`,
        action: 'Contactanos',
        icon: Mail,
    },
];

export const socialLinks = [
    {
        title: 'Instagram',
        detail: '@casabrava.py',
        href: 'https://www.instagram.com/casabrava.py/',
        icon: SiInstagram,
    },
    {
        title: 'TikTok',
        detail: '@casabrava.py',
        href: 'https://www.tiktok.com/@casabrava.py',
        icon: SiTiktok,
    },
    {
        title: 'Facebook',
        detail: 'Casa Brava',
        href: 'https://www.facebook.com/casabrava.py',
        icon: SiFacebook,
    },
];
