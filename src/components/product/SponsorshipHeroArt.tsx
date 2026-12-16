import React from 'react';
import { BookOpen, CircleCheck, Euro, FileText, HeartHandshake, Receipt, UserCheck, UserPlus, UserRound } from 'lucide-react';
import { useFormat, useT, useTx } from '../../i18n/index.tsx';
import { ChildFace } from './SponsorshipFlow.tsx';

/**
 * Sponsorship hero: an illustrated product dashboard in place of a photo. App-style stat cards on top,
 * a child's sponsorship profile and a live activity feed below.
 * The bottom of the panel is left free for the sponsor ↔ student cards that overlap it.
 */
export default function SponsorshipHeroArt() {
  const t = useT('products');
  const tx = useTx('products');
  const { eur, int } = useFormat();
  const k = (key: string, vars?: Record<string, string>) => t(`pages.sponsorship.heroArt.${key}`, vars);
  const feed = (tx<string[]>('pages.sponsorship.heroArt.feed') ?? []).slice(0, 3);
  const feedIcons = [Receipt, FileText, UserPlus];
  const feedTone = ['bg-brand-100 text-brand-800', 'bg-amber-100 text-amber-700', 'bg-emerald-100 text-emerald-700', 'bg-sky-100 text-sky-700'];

  // Stat cards styled like the Donorfit app; example figures only.
  const stats = [
    { icon: UserRound, tone: 'bg-emerald-50 text-emerald-600', pill: 'bg-emerald-50 text-emerald-700', value: int(69), label: k('statTotal'), badge: k('statTotalBadge', { count: int(69) }) },
    { icon: UserCheck, tone: 'bg-indigo-50 text-indigo-500', pill: 'bg-indigo-50 text-indigo-600', value: int(58), of: int(69), label: k('statAssigned'), badge: k('statAssignedBadge', { pct: int(84) }) },
    { icon: CircleCheck, tone: 'bg-emerald-50 text-emerald-600', pill: 'bg-emerald-50 text-emerald-700', value: int(55), of: int(58), label: k('statActive'), badge: k('statActiveBadge', { pct: int(95) }) },
    { icon: Euro, tone: 'bg-brand-50 text-brand-700', pill: 'bg-neutral-100 text-neutral-600', value: eur(2070), label: k('statTarget'), badge: k('statTargetBadge', { amount: eur(30) }) },
  ];

  // 8 of 12 months funded
  const R = 34;
  const C = 2 * Math.PI * R;

  return (
    <figure
      role="img"
      aria-label={k('label')}
      className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-navy-950 via-[#03305a] to-brand-800 shadow-[0_40px_80px_-40px_rgb(0_24_64/0.6)] sm:h-[26rem]"
    >
      {/* decoration */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.09)_1px,transparent_1px)] [background-size:22px_22px]" />
      <span aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-500/30 blur-3xl" />
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-emerald-400/20 blur-3xl" />

      <div aria-hidden="true" className="relative p-4 pb-20 text-left sm:p-7 sm:pb-24">
        {/* stat cards */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {stats.map(({ icon: Icon, tone, pill, value, of, label, badge }, i) => (
            <div key={label} className={`relative flex items-start gap-3 rounded-2xl bg-white p-3.5 shadow-[0_14px_30px_-20px_rgb(0_0_0/0.5)] sm:p-4 ${i > 1 ? 'hidden lg:flex' : ''}`}>
              <span className={`hidden h-11 w-11 shrink-0 place-items-center rounded-xl sm:grid ${tone}`}>
                <Icon className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-extrabold tabular-nums text-navy-950 sm:text-2xl">{value}</span>
                  {of && <span className="text-sm font-bold tabular-nums text-neutral-400">/ {of}</span>}
                </div>
                <div className="mt-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-neutral-400 sm:text-[10px]">{label}</div>
              </div>
              <span className={`absolute right-3 top-3 hidden rounded-md px-1.5 py-0.5 text-[10px] font-semibold xl:inline ${pill}`}>{badge}</span>
            </div>
          ))}
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-[1.2fr_1fr]">
        {/* child profile */}
        <div className="flex items-center justify-center">
          <div className="spo-float w-full max-w-sm rounded-3xl bg-white p-5 shadow-2xl">
            <div className="flex items-center gap-4">
              <ChildFace skin="#c68863" hair="#2b1d14" className="h-16 w-16" />
              <div className="min-w-0 flex-1">
                <div className="text-lg font-extrabold text-navy-950">{k('child', { name: 'Yusuf', age: int(11) })}</div>
                <div className="text-xs text-neutral-500">{k('childMeta', { grade: int(5) })}</div>
                <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 ring-1 ring-emerald-100">
                  <HeartHandshake className="h-3 w-3" /> {k('sponsoredBy', { name: 'Marc L.' })}
                </span>
              </div>
              <div className="hidden shrink-0 flex-col items-center sm:flex">
              <div className="relative h-20 w-20">
                <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90">
                  <circle cx="40" cy="40" r={R} fill="none" stroke="#e6f7f7" strokeWidth="8" />
                  <circle cx="40" cy="40" r={R} fill="none" stroke="#00a0a0" strokeWidth="8" strokeLinecap="round" strokeDasharray={`${(C * 8) / 12} ${C}`} />
                </svg>
                <div className="absolute inset-0 grid place-items-center text-center">
                  <div>
                    <div className="text-base font-extrabold leading-none text-navy-950">{int(8)}/{int(12)}</div>
                  </div>
                </div>
              </div>
              <div className="mt-1 text-[10px] font-semibold text-neutral-500">{k('months')}</div>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-12 gap-1">
              {Array.from({ length: 12 }, (_, i) => (
                <span key={i} className={`h-2 rounded-full ${i < 8 ? 'bg-brand-600' : i === 8 ? 'spo-month bg-brand-400' : 'bg-neutral-200'}`} />
              ))}
            </div>
            <div className="mt-4 flex items-center gap-2 rounded-xl bg-aqua px-3 py-2 text-xs font-semibold text-brand-800">
              <BookOpen className="h-4 w-4 shrink-0" /> {k('milestone')}
            </div>
          </div>
        </div>

        {/* activity feed */}
        <div className="hidden flex-col justify-center md:flex">
          <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/15 backdrop-blur">
            <div className="flex items-center justify-between text-[11px] font-semibold text-white/70">
              {k('feedTitle')}
              <span className="flex items-center gap-1.5 text-emerald-300">
                <span className="spo-month h-1.5 w-1.5 rounded-full bg-emerald-300" /> {k('live')}
              </span>
            </div>
            <ul className="mt-3 space-y-2.5">
              {feed.map((item, i) => {
                const Icon = feedIcons[i % feedIcons.length];
                return (
                  <li key={item} className="flex items-center gap-2.5 rounded-xl bg-white p-2.5 shadow-sm">
                    <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg ${feedTone[i % feedTone.length]}`}>
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <span className="min-w-0 text-[11px] font-semibold leading-snug text-navy-950">{item}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        </div>
      </div>
    </figure>
  );
}
