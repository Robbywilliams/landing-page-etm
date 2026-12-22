import { siteConfig } from '@/config/site';

export function etmWhatsappUrl(message: string) {
  const number = siteConfig.contact.whatsappNumber.replace(/[^0-9]/g, '');
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
