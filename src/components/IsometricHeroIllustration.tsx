'use client';

import { useState } from 'react';
import { useLanding } from './LandingContext';

const ILLUSTRATION_COPY = {
  id: {
    ariaLabel: 'Ilustrasi isometrik antarmuka manajemen ETM Indonesia',
    scheduleTitle: 'Jadwal Hari Ini',
    scheduleTag: '09:00 Check-in',
    teamTitle: 'Tim & Aktivitas',
    teamActive: '18 Aktif',
    tasksTitle: 'Daftar Tugas Harian',
    task1: 'Rekap kasir shift pagi',
    task2: 'Verifikasi QR check-in',
    task3: 'Follow-up renewal',
    perfTitle: 'Performa Operasional',
    perfStat: '85.3%',
    pauseMotion: 'Jeda animasi',
    playMotion: 'Putar animasi',
  },
  en: {
    ariaLabel: 'Isometric illustration of the ETM Indonesia management interface',
    scheduleTitle: 'Today Schedule',
    scheduleTag: '09:00 Check-in',
    teamTitle: 'Team & Activity',
    teamActive: '18 Active',
    tasksTitle: 'Daily Task List',
    task1: 'Morning POS closeout',
    task2: 'QR check-in audit',
    task3: 'Membership follow-up',
    perfTitle: 'Operational Output',
    perfStat: '85.3%',
    pauseMotion: 'Pause motion',
    playMotion: 'Play motion',
  },
} as const;

export default function IsometricHeroIllustration() {
  const { lang } = useLanding();
  const copy = ILLUSTRATION_COPY[lang];
  const [paused, setPaused] = useState(false);

  return (
    <div
      className={`relative w-full max-w-[580px] mx-auto select-none ${
        paused ? 'hero-float-paused' : ''
      }`}
    >
      <svg
        viewBox="0 0 600 520"
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label={copy.ariaLabel}
      >
        <defs>
          <filter id="etmCardShadow" x="-15%" y="-15%" width="130%" height="135%">
            <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#111111" floodOpacity="0.06" />
          </filter>
        </defs>

        {/* Subtle ground ellipse */}
        <ellipse
          cx="305"
          cy="458"
          rx="195"
          ry="28"
          fill="#F8F9FA"
          stroke="#E5E7EB"
          strokeWidth="1.2"
        />

        {/* Central Isometric Tablet / App Frame */}
        <g>
          {/* Extruded chassis thickness (bottom edge) */}
          <path
            d="M 185 330 L 300 400 L 455 310 L 455 322 L 300 412 L 185 342 Z"
            fill="#F8F9FA"
            stroke="#111111"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Main tablet top plane */}
          <polygon
            points="340,120 455,186 455,310 300,400 185,330 185,208"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Screen inner bezel */}
          <polygon
            points="336,134 441,194 441,302 300,384 199,322 199,214"
            fill="#F8F9FA"
            stroke="#111111"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Isometric dashboard grid lines inside tablet */}
          <g stroke="#111111" strokeWidth="1.2" opacity="0.75">
            {/* Top header bar inside screen */}
            <line x1="216" y1="224" x2="334" y2="156" />
            <circle cx="222" cy="214" r="3" fill="#66E279" stroke="#111111" strokeWidth="1.1" />
            <circle cx="233" cy="208" r="2.5" fill="#FFFFFF" stroke="#111111" strokeWidth="1.1" />

            {/* Left nav panel outline */}
            <polygon
              points="214,238 265,208 265,338 214,308"
              fill="#FFFFFF"
              stroke="#111111"
              strokeWidth="1.2"
            />
            <line x1="224" y1="250" x2="254" y2="233" />
            <line x1="224" y1="266" x2="250" y2="251" />
            <line x1="224" y1="282" x2="252" y2="266" />

            {/* Center workspace box */}
            <polygon
              points="277,201 416,121 416,282 300,350 277,336"
              fill="#FFFFFF"
              stroke="#111111"
              strokeWidth="1.2"
              opacity="0"
            />
            <line x1="284" y1="230" x2="412" y2="156" />
            <line x1="284" y1="248" x2="386" y2="189" />
            <line x1="284" y1="266" x2="398" y2="200" />
            <line x1="284" y1="284" x2="365" y2="237" />
          </g>

          {/* Connector dashed guide lines to floating cards */}
          <g stroke="#111111" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.45">
            <line x1="185" y1="235" x2="132" y2="205" />
            <line x1="365" y1="138" x2="395" y2="112" />
            <line x1="455" y1="250" x2="478" y2="242" />
            <line x1="300" y1="384" x2="300" y2="410" />
          </g>
        </g>

        {/* Floating Card 4: Left Mini Schedule / Calendar */}
        <g
          className="hero-float-slow"
          style={{ animationDelay: '0.3s' }}
          filter="url(#etmCardShadow)"
        >
          <rect
            x="24"
            y="148"
            width="156"
            height="122"
            rx="12"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="1.5"
          />
          <line x1="24" y1="184" x2="180" y2="184" stroke="#111111" strokeWidth="1.2" />
          <text
            x="38"
            y="171"
            fill="#111111"
            fontSize="11.5"
            fontWeight="700"
            fontFamily="var(--font-inter-tight), sans-serif"
          >
            {copy.scheduleTitle}
          </text>
          {/* Calendar dots grid */}
          {[0, 1, 2, 3].map((col) =>
            [0, 1].map((row) => {
              const active = col === 2 && row === 0;
              return (
                <rect
                  key={`${col}-${row}`}
                  x={38 + col * 32}
                  y={196 + row * 22}
                  width="22"
                  height="14"
                  rx="4"
                  fill={active ? '#66E279' : '#F8F9FA'}
                  stroke="#111111"
                  strokeWidth="1.2"
                />
              );
            })
          )}
          {/* Active pill tag */}
          <rect
            x="38"
            y="242"
            width="102"
            height="18"
            rx="9"
            fill="#66E279"
            stroke="#111111"
            strokeWidth="1.2"
          />
          <text
            x="48"
            y="254.5"
            fill="#111111"
            fontSize="9.5"
            fontWeight="600"
            fontFamily="var(--font-inter), sans-serif"
          >
            {copy.scheduleTag}
          </text>
        </g>

        {/* Floating Card 1: Top-Right Team & Activity */}
        <g
          className="hero-float-med"
          style={{ animationDelay: '0s' }}
          filter="url(#etmCardShadow)"
        >
          <rect
            x="362"
            y="38"
            width="206"
            height="108"
            rx="12"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="1.5"
          />
          <text
            x="378"
            y="64"
            fill="#111111"
            fontSize="12"
            fontWeight="700"
            fontFamily="var(--font-inter-tight), sans-serif"
          >
            {copy.teamTitle}
          </text>
          {/* Active status pill */}
          <rect
            x="492"
            y="49"
            width="62"
            height="22"
            rx="11"
            fill="#66E279"
            stroke="#111111"
            strokeWidth="1.2"
          />
          <text
            x="523"
            y="63.5"
            textAnchor="middle"
            fill="#111111"
            fontSize="9.5"
            fontWeight="600"
            fontFamily="var(--font-inter), sans-serif"
          >
            {copy.teamActive}
          </text>

          {/* Team avatar circles + activity bubbles */}
          <circle cx="390" cy="96" r="10" fill="#F8F9FA" stroke="#111111" strokeWidth="1.4" />
          <circle cx="404" cy="96" r="10" fill="#66E279" stroke="#111111" strokeWidth="1.4" />
          <circle cx="418" cy="96" r="10" fill="#FFFFFF" stroke="#111111" strokeWidth="1.4" />

          <rect
            x="438"
            y="84"
            width="116"
            height="20"
            rx="6"
            fill="#F8F9FA"
            stroke="#111111"
            strokeWidth="1.2"
          />
          <line x1="448" y1="94" x2="538" y2="94" stroke="#111111" strokeWidth="1.3" />
          <rect
            x="380"
            y="114"
            width="148"
            height="16"
            rx="5"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="1.2"
          />
          <line x1="390" y1="122" x2="508" y2="122" stroke="#111111" strokeWidth="1.2" />
        </g>

        {/* Floating Card 2: Right Daily Checklist */}
        <g
          className="hero-float-slow"
          style={{ animationDelay: '0.8s' }}
          filter="url(#etmCardShadow)"
        >
          <rect
            x="382"
            y="204"
            width="196"
            height="126"
            rx="12"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="1.5"
          />
          <text
            x="398"
            y="230"
            fill="#111111"
            fontSize="12"
            fontWeight="700"
            fontFamily="var(--font-inter-tight), sans-serif"
          >
            {copy.tasksTitle}
          </text>
          <line x1="382" y1="242" x2="578" y2="242" stroke="#E5E7EB" strokeWidth="1.2" />

          {[
            { text: copy.task1, done: true, y: 256 },
            { text: copy.task2, done: true, y: 280 },
            { text: copy.task3, done: false, y: 304 },
          ].map((row, idx) => (
            <g key={idx}>
              <rect
                x="398"
                y={row.y}
                width="14"
                height="14"
                rx="3.5"
                fill={row.done ? '#66E279' : '#FFFFFF'}
                stroke="#111111"
                strokeWidth="1.3"
              />
              {row.done && (
                <path
                  d={`M ${401.5} ${row.y + 7} L ${404.2} ${row.y + 9.8} L ${409.5} ${row.y + 4.2}`}
                  fill="none"
                  stroke="#111111"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
              <text
                x="420"
                y={row.y + 10.5}
                fill="#111111"
                fontSize="10.5"
                fontWeight="500"
                fontFamily="var(--font-inter), sans-serif"
              >
                {row.text}
              </text>
            </g>
          ))}
        </g>

        {/* Floating Card 3: Bottom Operational Performance */}
        <g
          className="hero-float-med"
          style={{ animationDelay: '0.45s' }}
          filter="url(#etmCardShadow)"
        >
          <rect
            x="118"
            y="346"
            width="234"
            height="118"
            rx="12"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="1.5"
          />
          <text
            x="136"
            y="372"
            fill="#555555"
            fontSize="11"
            fontWeight="600"
            fontFamily="var(--font-inter), sans-serif"
          >
            {copy.perfTitle}
          </text>
          <text
            x="136"
            y="404"
            fill="#111111"
            fontSize="24"
            fontWeight="700"
            letterSpacing="-0.03em"
            fontFamily="var(--font-inter-tight), sans-serif"
          >
            {copy.perfStat}
          </text>
          <polygon points="214,398 220,388 226,398" fill="#66E279" stroke="#111111" strokeWidth="1.1" />

          {/* Minimal bar chart */}
          {[
            { x: 248, h: 24, active: false },
            { x: 266, h: 36, active: false },
            { x: 284, h: 28, active: false },
            { x: 302, h: 48, active: false },
            { x: 320, h: 64, active: true },
          ].map((bar, idx) => (
            <rect
              key={idx}
              x={bar.x}
              y={442 - bar.h}
              width="12"
              height={bar.h}
              rx="3"
              fill={bar.active ? '#66E279' : '#F8F9FA'}
              stroke="#111111"
              strokeWidth="1.3"
            />
          ))}
          <line x1="136" y1="442" x2="338" y2="442" stroke="#111111" strokeWidth="1.2" />
        </g>
      </svg>

      {/* Accessible Pause/Play control for >5s ambient motion (WCAG 2.2.2 / antislop R-39) */}
      <div className="mt-2 flex justify-end">
        <button
          type="button"
          onClick={() => setPaused((v) => !v)}
          aria-pressed={paused}
          className="inline-flex items-center gap-1.5 rounded-[8px] border border-[#E5E7EB] hover:border-[#111111] bg-white px-3 py-1.5 min-h-[36px] text-[12px] font-medium text-[#555555] hover:text-[#111111] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
        >
          <span
            className={`w-2 h-2 rounded-full ${paused ? 'bg-[#9CA3AF]' : 'bg-[#66E279]'}`}
            aria-hidden="true"
          />
          <span>{paused ? copy.playMotion : copy.pauseMotion}</span>
        </button>
      </div>
    </div>
  );
}
