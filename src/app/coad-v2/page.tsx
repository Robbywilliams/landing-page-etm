import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import { CoadV2Provider } from '@/components/coad-v2/CoadV2Context';
import CoadV2Motion from '@/components/coad-v2/CoadV2Motion';
import CoadV2Hero from '@/components/coad-v2/CoadV2Hero';
import CoadV2AppPreview from '@/components/coad-v2/CoadV2AppPreview';
import CoadV2Modules from '@/components/coad-v2/CoadV2Modules';
import CoadV2Flow from '@/components/coad-v2/CoadV2Flow';
import CoadV2Highlights from '@/components/coad-v2/CoadV2Highlights';
import CoadV2FaceGate from '@/components/coad-v2/CoadV2FaceGate';
import { CoadV2Advantages } from '@/components/coad/CoadAdvantages';
import FolkCtaSection, { type CtaCopy } from '@/components/FolkCtaSection';
import { COAD_V2_WHATSAPP_MESSAGE } from '@/components/coad-v2/whatsapp';
import type { Lang } from '@/components/LandingContext';

export const metadata: Metadata = {
  title: 'COAD V2 | Versi Terbaru Sistem Manajemen Gym dari ETM Indonesia',
  description:
    'COAD V2 dari ETM Indonesia: member, check-in real-time, personal trainer, kasir POS, stok, laporan, WhatsApp, dan add-on Face ID dengan gate.',
};

const V2_CTA: Record<Lang, CtaCopy> = {
  id: {
    lines: ['Tertarik dengan COAD V2?', 'Tanya langsung tim ETM.'],
    button: 'Konsultasi COAD V2',
    whatsappMessage: COAD_V2_WHATSAPP_MESSAGE.id,
  },
  en: {
    lines: ['Interested in COAD V2?', 'Ask the ETM team directly.'],
    button: 'Consult about COAD V2',
    whatsappMessage: COAD_V2_WHATSAPP_MESSAGE.en,
  },
};

export default function CoadV2Page() {
  return (
    <SiteShell variant="v2">
      <CoadV2Provider>
        <CoadV2Motion>
          <CoadV2Hero />
          <CoadV2Advantages />
          <CoadV2AppPreview />
          <CoadV2Modules />
          <CoadV2Flow />
          <CoadV2Highlights />
          <CoadV2FaceGate />
          <FolkCtaSection copy={V2_CTA} accent="orange" />
        </CoadV2Motion>
      </CoadV2Provider>
    </SiteShell>
  );
}
