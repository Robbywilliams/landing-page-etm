import SiteShell from '@/components/SiteShell';
import EtmHero from '@/components/etm/EtmHero';
import EtmStrengths from '@/components/etm/EtmStrengths';
import EtmGetStarted from '@/components/etm/EtmGetStarted';
import EtmAbout from '@/components/etm/EtmAbout';
import EtmFaq from '@/components/etm/EtmFaq';
import FolkCtaSection, { type CtaCopy } from '@/components/FolkCtaSection';
import type { Lang } from '@/components/LandingContext';

const HOME_CTA: Record<Lang, CtaCopy> = {
  id: {
    lines: ['Bingung pilih V1 atau V2?', 'Tim ETM bantu pilih.'],
    button: 'Tanya Tim ETM',
    whatsappMessage: 'Halo ETM Indonesia, saya ingin tahu sistem COAD mana (V1 atau V2) yang cocok untuk gym saya.',
  },
  en: {
    lines: ['Not sure between V1 and V2?', 'The ETM team will help.'],
    button: 'Ask the ETM Team',
    whatsappMessage: 'Hello ETM Indonesia, I would like to know which COAD system (V1 or V2) fits my gym.',
  },
};

export default function HomePage() {
  return (
    <SiteShell variant="home" withPreloader>
      <EtmHero />
      <EtmStrengths />
      <EtmGetStarted />
      <EtmAbout />
      <EtmFaq />
      <FolkCtaSection copy={HOME_CTA} />
    </SiteShell>
  );
}
