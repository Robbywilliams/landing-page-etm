import { contentId } from '@/content/id';

export default function About() {
  const { about } = contentId;

  return (
    <section id="tentang" className="py-24 md:py-36 bg-bg transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Notion-style tag badge */}
        <div className="mb-6">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wider text-brand bg-brand/10 border border-brand/20 uppercase">
            {about.sectionTag}
          </span>
        </div>

        {/* Notion-style bold display typography */}
        <h2 className="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-ink leading-[1.08] mb-12">
          ETM = <span className="text-brand">Easy</span> to Manage.
        </h2>

        {/* Two balanced narrative columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 text-base sm:text-lg text-ink-muted leading-relaxed pt-8 border-t border-line">
          <div>
            <p>
              {about.paragraph1}
            </p>
          </div>
          <div>
            <p>
              {about.paragraph2}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
