import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import Hero from '@/components/Hero';
import FolkCtaSection from '@/components/FolkCtaSection';

export const metadata: Metadata = {
  title: 'COAD V1 | Sistem Manajemen Gym dari ETM Indonesia',
  description:
    'COAD V1 dari ETM Indonesia: kelola member, check-in, sesi personal trainer, kasir POS, dan laporan gym dalam satu dasbor.',
};

export default function CoadV1Page() {
  return (
    <SiteShell variant="v1">
      <Hero />
      <FolkCtaSection />
    </SiteShell>
  );
}
