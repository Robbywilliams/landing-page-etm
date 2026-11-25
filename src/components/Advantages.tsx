import { contentId, AdvantageItem } from '@/content/id';

function AdvantageIcon({ type, isLight = false }: { type: AdvantageItem['icon']; isLight?: boolean }) {
  const strokeClass = isLight ? 'text-white' : 'text-brand';

  switch (type) {
    case 'bolt':
      return (
        <svg
          className={`w-6 h-6 ${strokeClass}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      );
    case 'concentric':
      return (
        <svg
          className={`w-6 h-6 ${strokeClass}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" strokeLinecap="round" />
          <circle cx="12" cy="12" r="4" strokeLinecap="round" />
        </svg>
      );
    case 'layers':
      return (
        <svg
          className={`w-6 h-6 ${strokeClass}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 2L2 7l10 5 10-5-10-5z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M2 12l10 5 10-5" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M2 17l10 5 10-5" />
        </svg>
      );
    case 'shield':
      return (
        <svg
          className={`w-6 h-6 ${strokeClass}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
          />
        </svg>
      );
  }
}

export default function Advantages() {
  const { advantages } = contentId;

  return (
    <section id="keunggulan" className="py-24 md:py-32 bg-bg border-t border-line transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Attio-style section header */}
        <div className="max-w-2xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand/10 border border-brand/20 text-brand text-xs font-semibold uppercase tracking-wider mb-3">
            <span>{advantages.sectionTag}</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-ink leading-tight">
            {advantages.headline}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-ink-muted leading-relaxed">
            {advantages.subheadline}
          </p>
        </div>

        {/* Bento Grid (Attio & Folk style) */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
          {/* Card 1: Mudah digunakan (4 cols, Highlight Brand) */}
          <div className="md:col-span-4 rounded-card p-8 sm:p-10 flex flex-col justify-between bg-brand text-white shadow-xl relative overflow-hidden group">
            {/* Ambient pattern */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-6 text-white shadow-inner">
                <AdvantageIcon type="bolt" isLight={true} />
              </div>
              <h3 className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight mb-3 text-white">
                Mudah digunakan
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-white/90 max-w-xl">
                Antarmuka bersih, terarah, dan ramah pengguna. Staf operasional dapat menguasai sistem dengan cepat tanpa kendala teknis yang berbelit-belit.
              </p>
            </div>

            {/* Attio-style tactile UI preview within card */}
            <div className="mt-8 pt-6 border-t border-white/15 relative z-10">
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 sm:p-4 border border-white/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse" />
                  <span className="font-semibold text-white">Alur Check-in 1-Klik:</span>
                  <span className="text-white/80">Scan QR langsung tercatat otomatis</span>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-white/20 font-mono text-[11px] font-semibold text-white">
                  0,8 detik
                </span>
              </div>
            </div>
          </div>

          {/* Card 2: Operasional efisien (2 cols) */}
          <div className="md:col-span-2 rounded-card p-8 flex flex-col justify-between bg-card text-ink border border-line shadow-sm hover:border-brand-2/50 transition-all group">
            <div>
              <div className="w-12 h-12 rounded-xl bg-brand/10 flex items-center justify-center mb-6">
                <AdvantageIcon type="concentric" />
              </div>
              <h3 className="font-heading text-xl sm:text-2xl font-bold tracking-tight mb-3 text-ink">
                Operasional efisien
              </h3>
              <p className="text-sm text-ink-muted leading-relaxed">
                Merampingkan dan mengotomatiskan rutinitas administratif agar tim fokus pada pelayanan pelanggan.
              </p>
            </div>

            {/* Folk-style Mini Workflow Node */}
            <div className="mt-6 pt-4 border-t border-line/60">
              <div className="flex items-center justify-between text-[11px] text-ink-muted font-mono">
                <span className="px-2 py-0.5 rounded bg-bg border border-line">Check-in</span>
                <span className="text-brand font-bold">➔</span>
                <span className="px-2 py-0.5 rounded bg-bg border border-line">Laporan</span>
              </div>
            </div>
          </div>

          {/* Card 3: Skalalitas dan fleksibilitas (3 cols) */}
          <div className="md:col-span-3 rounded-card p-8 sm:p-9 flex flex-col justify-between bg-card text-ink border border-line shadow-sm hover:border-brand-2/50 transition-all group">
            <div>
              <div className="w-12 h-12 rounded-xl bg-brand/10 flex items-center justify-center mb-6">
                <AdvantageIcon type="layers" />
              </div>
              <h3 className="font-heading text-xl sm:text-2xl font-bold tracking-tight mb-3 text-ink">
                Skalalitas dan fleksibilitas
              </h3>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                Struktur sistem adaptif yang siap mendampingi penambahan cabang, lonjakan anggota, dan dinamika kebutuhan organisasi.
              </p>
            </div>

            {/* Multi-branch badge preview */}
            <div className="mt-6 pt-4 border-t border-line/60 flex items-center gap-2">
              <span className="text-[11px] px-2.5 py-1 rounded-full bg-brand/10 text-brand font-medium">
                Pusat
              </span>
              <span className="text-[11px] px-2.5 py-1 rounded-full bg-bg border border-line text-ink-muted">
                + Multi-Cabang Siap
              </span>
            </div>
          </div>

          {/* Card 4: Andal dan aman (3 cols) */}
          <div className="md:col-span-3 rounded-card p-8 sm:p-9 flex flex-col justify-between bg-card text-ink border border-line shadow-sm hover:border-brand-2/50 transition-all group">
            <div>
              <div className="w-12 h-12 rounded-xl bg-brand/10 flex items-center justify-center mb-6">
                <AdvantageIcon type="shield" />
              </div>
              <h3 className="font-heading text-xl sm:text-2xl font-bold tracking-tight mb-3 text-ink">
                Andal dan aman
              </h3>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                Menerapkan praktik terbaik arsitektur sistem dan enkripsi untuk memastikan kelancaran operasional serta kerahasiaan data bisnis.
              </p>
            </div>

            {/* Security badge preview */}
            <div className="mt-6 pt-4 border-t border-line/60 flex items-center justify-between text-xs text-ink-muted">
              <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-medium text-[11px]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Data Terenkripsi
              </span>
              <span className="text-[11px] font-mono text-ink-muted">Backup Terjadwal</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
