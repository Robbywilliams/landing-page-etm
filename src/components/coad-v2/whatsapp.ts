import type { Lang } from '../LandingContext';

export const COAD_V2_WHATSAPP_MESSAGE: Record<Lang, string> = {
  id: 'Halo ETM Indonesia, saya ingin berkonsultasi mengenai COAD V2 untuk gym saya.',
  en: 'Hello ETM Indonesia, I would like to consult about COAD V2 for my gym.',
};

export function coadV2WhatsappUrl(lang: Lang, whatsappNumber: string) {
  return `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(COAD_V2_WHATSAPP_MESSAGE[lang])}`;
}
