import { contentId } from '@/content/id';

export default function VisionMission() {
  const { visionMission } = contentId;

  return (
    <section id="visi" className="py-24 md:py-36 bg-bg border-t border-line transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category tag */}
        <div className="mb-6">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wider text-brand bg-brand/10 border border-brand/20 uppercase">
            {visionMission.sectionTag}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Vision as large display statement (5 cols - Notion style) */}
          <div className="lg:col-span-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-ink-muted mb-3">
              {visionMission.visionLabel}
            </h3>
            <p className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-ink tracking-tight leading-snug">
              {visionMission.visionText}
            </p>
          </div>

          {/* Right Column: 3 Mission rows with dividing lines and checkmarks (7 cols - Folk style) */}
          <div className="lg:col-span-7">
            <h3 className="text-xs font-bold uppercase tracking-wider text-ink-muted mb-3">
              {visionMission.missionLabel}
            </h3>
            <div className="divide-y divide-line border-y border-line">
              {visionMission.missions.map((mission) => (
                <div
                  key={mission.id}
                  className="py-5 sm:py-6 flex items-start gap-4 hover:bg-card/50 transition-colors px-2 rounded-lg"
                >
                  <div className="w-6 h-6 rounded-full bg-brand/15 text-brand flex items-center justify-center shrink-0 mt-0.5" aria-hidden="true">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-base sm:text-lg text-ink font-medium leading-relaxed">
                    {mission.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
