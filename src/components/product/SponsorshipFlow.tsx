import React from 'react';
import { BellRing, Check, FolderHeart, Repeat, Users } from 'lucide-react';
import { useFormat, useT } from '../../i18n/index.tsx';

/** Small illustrated child face; colours vary per child. */
export function ChildFace({ skin, hair, className = 'h-9 w-9' }: { skin: string; hair: string; className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={`${className} shrink-0 rounded-full bg-brand-50 ring-2 ring-white`}>
      <circle cx="20" cy="22" r="11" fill={skin} />
      <path d="M9 20 C 9 11 15 8 20 8 C 26 8 31 11 31 19 C 27 14 22 13 18 14 C 14 15 11 17 9 20 Z" fill={hair} />
      <circle cx="16" cy="23" r="1.4" fill="#1f2937" />
      <circle cx="24" cy="23" r="1.4" fill="#1f2937" />
      <path d="M16.5 27 Q 20 30 23.5 27" fill="none" stroke="#1f2937" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M8 40 C 9 33 14 31 20 31 C 26 31 31 33 32 40 Z" fill="#00a0a0" />
    </svg>
  );
}

/** Numbered marker that ties a part of the graphic to the matching step on the right. */
function StepDot({ n }: { n: number }) {
  return (
    <span aria-hidden="true" className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-navy-950 text-[10px] font-bold text-white">
      {n}
    </span>
  );
}

/**
 * Sponsorship page, "how it works": an illustrated flow. Children sit in a project (1), sponsors are linked
 * to them (2), contributions travel along the links every month (3) and sponsors get updates (4).
 * Motion stops for visitors who prefer reduced motion.
 */
export default function SponsorshipFlow() {
  const t = useT('products');
  const { eur, int } = useFormat();
  const k = (key: string, vars?: Record<string, string>) => t(`pages.sponsorship.flowArt.${key}`, vars);

  const rows = [
    { sponsor: 'Marc L.', initials: 'ML', child: 'Yusuf', age: 11, grade: 5, skin: '#c68863', hair: '#2b1d14' },
    { sponsor: 'Helena W.', initials: 'HW', child: 'Amara', age: 9, grade: 3, skin: '#8d5a3b', hair: '#1a1210' },
    { sponsor: k('coSponsors', { count: int(3) }), initials: '+3', child: 'Idris', age: 7, grade: 1, skin: '#a8714f', hair: '#3b2a20' },
  ];

  return (
    <figure
      role="img"
      aria-label={k('label')}
      className="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-brand-50 via-white to-emerald-50 p-4 shadow-[0_30px_60px_-40px_rgb(0_24_64/0.5)] ring-1 ring-brand-100 sm:p-7"
    >
      <span aria-hidden="true" className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-brand-100/60 blur-2xl" />
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-20 -right-16 h-64 w-64 rounded-full bg-emerald-100/70 blur-2xl" />

      <div aria-hidden="true" className="relative">
        {/* 3 · monthly contributions */}
        <div className="w-full max-w-[19rem] rounded-2xl bg-white p-4 shadow-[0_18px_40px_-24px_rgb(0_24_64/0.45)] ring-1 ring-neutral-200">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-white">
              <Repeat className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-semibold text-neutral-500">{k('payTitle')}</div>
              <div className="text-sm font-bold text-navy-950">{k('payAmount', { amount: eur(35) })}</div>
            </div>
            <StepDot n={3} />
          </div>
          <div className="mt-3 grid grid-cols-12 gap-1">
            {Array.from({ length: 12 }, (_, i) => (
              <span
                key={i}
                className={`h-2 rounded-full ${i < 8 ? 'bg-brand-600' : i === 8 ? 'spo-month bg-brand-400' : 'bg-neutral-200'}`}
              />
            ))}
          </div>
          <div className="mt-2 flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
            <Check className="h-3 w-3" /> {k('payStatus')}
          </div>
        </div>

        {/* 1 + 2 · sponsors linked to children in a project */}
        <div className="relative mt-8 grid grid-cols-[minmax(0,1fr)_1.5rem_minmax(0,1.15fr)] grid-rows-[auto_repeat(3,3.5rem)] gap-y-3 sm:grid-cols-[minmax(0,0.8fr)_minmax(3rem,0.45fr)_minmax(0,1.25fr)]">
          {/* project panel behind the children */}
          <div className="col-start-3 row-span-4 row-start-1 -m-2.5 rounded-2xl bg-white shadow-[0_24px_50px_-30px_rgb(0_24_64/0.5)] ring-1 ring-neutral-200 sm:-m-3" />

          <div className="col-start-1 row-start-1 flex items-center gap-1.5 self-end text-[11px] font-bold uppercase tracking-wider text-neutral-500">
            <Users className="h-3.5 w-3.5" /> {k('sponsorsLabel')} <StepDot n={2} />
          </div>
          <div className="relative col-start-3 row-start-1 flex items-center gap-2 border-b border-neutral-100 pb-2.5">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-navy-950 text-white">
              <FolderHeart className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-[13px] font-bold leading-tight text-navy-950 sm:text-sm">{k('project')}</div>
              <div className="text-[11px] text-neutral-500">{k('projectMeta', { count: int(rows.length) })}</div>
            </div>
            <StepDot n={1} />
          </div>

          {rows.map((r, i) => (
            <React.Fragment key={r.child}>
              <div className="col-start-1 flex min-w-0 items-center gap-2 rounded-xl bg-navy-950 px-2.5 text-white shadow-md" style={{ gridRowStart: i + 2 }}>
                <span className="hidden h-7 w-7 shrink-0 place-items-center rounded-full bg-white/15 text-[10px] font-bold sm:grid">{r.initials}</span>
                <span className="text-[11px] font-semibold leading-tight sm:text-sm">{r.sponsor}</span>
              </div>

              <div className="relative col-start-2 flex items-center" style={{ gridRowStart: i + 2 }}>
                <span className="h-0.5 w-full rounded-full bg-[repeating-linear-gradient(90deg,#33b3b3_0_6px,transparent_6px_11px)]" />
                <span className="spo-coin absolute top-1/2 -translate-y-1/2" style={{ animationDelay: `${i * 0.7}s` }}>
                  <span className="grid h-4 w-4 -translate-x-1/2 place-items-center rounded-full bg-amber-400 text-[9px] font-extrabold text-amber-900 ring-2 ring-white">€</span>
                </span>
              </div>

              <div className="relative col-start-3 flex min-w-0 items-center gap-2.5" style={{ gridRowStart: i + 2 }}>
                <ChildFace skin={r.skin} hair={r.hair} />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold text-navy-950">{k('child', { name: r.child, age: int(r.age) })}</div>
                  <div className="truncate text-[11px] text-neutral-500">{k('grade', { grade: int(r.grade) })}</div>
                </div>
                <span className="hidden items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 ring-1 ring-emerald-100 sm:inline-flex">
                  <Check className="h-3 w-3" /> {k('sponsored')}
                </span>
              </div>
            </React.Fragment>
          ))}
        </div>

        {/* 4 · sponsor notification */}
        <div className="spo-float ml-auto mt-8 flex w-full max-w-[21rem] items-start gap-3 rounded-2xl bg-white p-3.5 shadow-[0_18px_40px_-24px_rgb(0_24_64/0.45)] ring-1 ring-neutral-200">
          <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-amber-100 text-amber-700">
            <BellRing className="h-4 w-4" />
            <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="text-xs font-bold text-navy-950">{k('notifyTitle')}</div>
            <div className="mt-0.5 text-[11px] leading-snug text-neutral-600">{k('notifyText')}</div>
          </div>
          <StepDot n={4} />
        </div>
      </div>
    </figure>
  );
}
