import React from 'react';
import { BookOpen, Check, HeartHandshake } from 'lucide-react';
import { useFormat, useT } from '../../i18n/index.tsx';

/** Small heart centred on 0,0 (about 20 × 15 units). */
const HEART = 'M0 5 C -9 -1 -11 -8 -6 -10.5 C -3 -12 0 -10 0 -7.5 C 0 -10 3 -12 6 -10.5 C 11 -8 9 -1 0 5 Z';

/**
 * Animated illustration for the Sponsorship page: a sponsor sends support (hearts travelling along an arc)
 * to a student doing schoolwork, with two floating cards for the payment and the progress update.
 * Decorative motion stops for visitors who prefer reduced motion.
 */
export default function SponsorshipIllustration({ className = '' }: { className?: string }) {
  const t = useT('products');
  const { eur } = useFormat();
  const k = (key: string, vars?: Record<string, string>) => t(`pages.sponsorship.introArt.${key}`, vars);

  return (
    <figure
      className={`relative aspect-[3/2] overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-brand-50 via-white to-emerald-50 shadow-[0_30px_60px_-40px_rgb(0_24_64/0.5)] ring-1 ring-brand-100 ${className}`}
    >
      <svg viewBox="0 0 600 400" role="img" aria-label={k('label')} className="absolute inset-0 h-full w-full">
        {/* soft background shapes */}
        <circle cx="110" cy="90" r="95" fill="#ccf0ef" opacity="0.55" />
        <circle cx="520" cy="320" r="120" fill="#d1fae5" opacity="0.55" />
        <rect x="0" y="352" width="600" height="48" fill="#e3f4f3" />

        {/* support arc from the sponsor to the student */}
        <path id="spo-arc" d="M252 204 Q 335 70 418 132" fill="none" stroke="#33b3b3" strokeWidth="3" strokeLinecap="round" strokeDasharray="7 9" className="spo-dash" />
        <g className="spo-motion">
          {[0, 1.3, 2.6].map((begin) => (
            <g key={begin} opacity="0">
              <path d={HEART} fill="#ef4444" transform="scale(1.1)" />
              <animateMotion dur="3.9s" begin={`${begin}s`} repeatCount="indefinite" rotate="0">
                <mpath href="#spo-arc" />
              </animateMotion>
              <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.8;1" dur="3.9s" begin={`${begin}s`} repeatCount="indefinite" />
            </g>
          ))}
        </g>
        {/* shown instead of the moving hearts when motion is reduced */}
        <g className="spo-static">
          <path d={HEART} fill="#ef4444" transform="translate(300 128) scale(1.1)" />
          <path d={HEART} fill="#ef4444" opacity="0.7" transform="translate(360 104) scale(0.9)" />
        </g>

        {/* sponsor */}
        <g>
          <rect x="128" y="296" width="19" height="62" rx="9" fill="#334155" />
          <rect x="154" y="296" width="19" height="62" rx="9" fill="#334155" />
          <rect x="112" y="198" width="78" height="112" rx="32" fill="#007a80" />
          <path d="M136 200 L151 222 L166 200 Z" fill="#e6f7f7" />
          {/* arm down */}
          <line x1="120" y1="222" x2="108" y2="282" stroke="#007a80" strokeWidth="18" strokeLinecap="round" />
          <circle cx="107" cy="288" r="9.5" fill="#c68863" />
          {/* arm reaching out */}
          <line x1="182" y1="222" x2="230" y2="234" stroke="#007a80" strokeWidth="18" strokeLinecap="round" />
          <circle cx="238" cy="234" r="10.5" fill="#c68863" />
          {/* head */}
          <rect x="143" y="186" width="16" height="16" rx="6" fill="#b87a57" />
          <circle cx="151" cy="166" r="30" fill="#c68863" />
          <path d="M121 164 C 121 140 138 132 152 132 C 168 132 183 142 181 162 C 174 150 160 146 148 148 C 136 150 126 156 121 164 Z" fill="#3b2a20" />
          <circle cx="142" cy="170" r="2.8" fill="#1f2937" />
          <circle cx="162" cy="170" r="2.8" fill="#1f2937" />
          <path d="M143 181 Q 152 188 161 181" fill="none" stroke="#1f2937" strokeWidth="2.4" strokeLinecap="round" />
          {/* heart held out, gently beating */}
          <g transform="translate(244 210)">
            <g className="spo-beat">
              <circle r="17" fill="#fee2e2" />
              <path d={HEART} fill="#ef4444" transform="scale(1.25)" />
            </g>
          </g>
        </g>

        {/* desk with books */}
        <rect x="336" y="232" width="52" height="11" rx="2" fill="#00a0a0" />
        <rect x="340" y="243" width="56" height="12" rx="2" fill="#f97316" />
        <rect x="334" y="255" width="54" height="11" rx="2" fill="#001840" />
        <rect x="350" y="280" width="11" height="74" rx="4" fill="#a86f45" />
        <rect x="532" y="280" width="11" height="74" rx="4" fill="#a86f45" />

        {/* student, seated behind the desk */}
        <g>
          <rect x="402" y="186" width="92" height="96" rx="38" fill="#0b2a5b" />
          <path d="M428 188 Q 448 206 468 188" fill="none" stroke="#34d399" strokeWidth="5" strokeLinecap="round" />
          <rect x="440" y="172" width="16" height="16" rx="6" fill="#d9a077" />
          <circle cx="448" cy="152" r="29" fill="#e8b48a" />
          <path d="M419 152 C 418 128 434 120 449 120 C 466 120 479 131 477 150 C 470 139 457 135 446 137 C 434 139 424 145 419 152 Z" fill="#2b1d16" />
          {/* glasses */}
          <circle cx="438" cy="156" r="7.5" fill="none" stroke="#1e3a8a" strokeWidth="2.2" />
          <circle cx="458" cy="156" r="7.5" fill="none" stroke="#1e3a8a" strokeWidth="2.2" />
          <line x1="445.5" y1="156" x2="450.5" y2="156" stroke="#1e3a8a" strokeWidth="2.2" />
          <circle cx="438" cy="156" r="2.4" fill="#1f2937" />
          <circle cx="458" cy="156" r="2.4" fill="#1f2937" />
          <path d="M440 168 Q 448 174 456 168" fill="none" stroke="#1f2937" strokeWidth="2.2" strokeLinecap="round" />
        </g>
        <rect x="326" y="266" width="236" height="16" rx="8" fill="#c98b5a" />
        {/* open book and writing hand */}
        <path d="M452 266 L486 258 L520 266 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" strokeLinejoin="round" />
        <line x1="486" y1="258" x2="486" y2="266" stroke="#cbd5e1" strokeWidth="1.5" />
        <rect x="404" y="252" width="56" height="17" rx="8.5" fill="#0b2a5b" />
        <circle cx="462" cy="260" r="8.5" fill="#e8b48a" />
        <g className="spo-write">
          <line x1="464" y1="262" x2="482" y2="238" stroke="#f59e0b" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="464" y1="262" x2="467" y2="258" stroke="#334155" strokeWidth="4.5" strokeLinecap="round" />
        </g>

        {/* graduation cap floating above the student */}
        <g transform="translate(448 82)">
          <g className="hv-float">
            <path d="M-32 0 L0 -13 L32 0 L0 13 Z" fill="#001840" />
            <path d="M-17 5 L-17 17 Q 0 25 17 17 L17 5 L0 13 Z" fill="#0b2a5b" />
            <path d="M0 0 L24 8 L24 22" fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="24" cy="24" r="3.5" fill="#f59e0b" />
          </g>
        </g>

        {/* sparkles */}
        {[
          [520, 120, 0],
          [392, 96, 0.8],
          [540, 210, 1.6],
        ].map(([x, y, d]) => (
          <path
            key={`${x}-${y}`}
            d="M0 -9 L2.2 -2.2 L9 0 L2.2 2.2 L0 9 L-2.2 2.2 L-9 0 L-2.2 -2.2 Z"
            fill="#00a0a0"
            transform={`translate(${x} ${y})`}
            className="spo-twinkle"
            style={{ animationDelay: `${d}s` }}
          />
        ))}
      </svg>

      {/* payment card */}
      <div className="hv-float absolute left-[4%] top-[6%] flex items-center gap-2.5 rounded-2xl bg-white/95 px-3 py-2.5 shadow-[0_18px_40px_-20px_rgb(0_24_64/0.45)] ring-1 ring-neutral-200 backdrop-blur sm:px-3.5">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-brand-700 text-white">
          <HeartHandshake className="h-4 w-4" aria-hidden="true" />
        </span>
        <span className="leading-tight">
          <span className="block text-[11px] font-semibold text-neutral-500 sm:text-xs">{k('plan')}</span>
          <span className="flex items-center gap-1 text-xs font-bold text-navy-950 sm:text-sm">
            {k('paid', { amount: eur(30) })}
            <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
          </span>
        </span>
      </div>

      {/* progress update card */}
      <div className="hv-float-delayed absolute bottom-[5%] right-[4%] flex items-center gap-2.5 rounded-2xl bg-white/95 px-3 py-2.5 shadow-[0_18px_40px_-20px_rgb(0_24_64/0.45)] ring-1 ring-neutral-200 backdrop-blur sm:px-3.5">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-navy-950 text-white">
          <BookOpen className="h-4 w-4" aria-hidden="true" />
        </span>
        <span className="leading-tight">
          <span className="block text-xs font-bold text-navy-950 sm:text-sm">{k('update')}</span>
          <span className="block text-[11px] text-neutral-500 sm:text-xs">{k('updateSub')}</span>
        </span>
      </div>
    </figure>
  );
}
