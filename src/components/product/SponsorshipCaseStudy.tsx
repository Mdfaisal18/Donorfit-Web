import React from 'react';
import { BellRing, Check, History, Megaphone, ShieldCheck, Users, X, type LucideIcon } from 'lucide-react';
import { useT, useTx } from '../../i18n/index.tsx';
import { CONTAINER, PSection, SectionTitle } from './ProductKit.tsx';

type Side = { title: string; text: string };
type Row = { topic: string; before: Side; after: Side };

/** Icons for caseStudy.rows, in order: history, missed payments, sponsor updates, co-sponsorships, data protection. */
const ROW_ICONS: LucideIcon[] = [History, BellRing, Megaphone, Users, ShieldCheck];

/**
 * Sponsorship page: a before/after comparison (labelled "Before and after", not tied to a named customer) of running a sponsorship programme without and with Donorfit.
 * A real table from md up; stacked cards on small screens.
 */
export default function SponsorshipCaseStudy({ className = '' }: { className?: string }) {
  const t = useT('products');
  const tx = useTx('products');
  const k = (key: string) => t(`pages.sponsorship.caseStudy.${key}`);
  const rows = tx<Row[]>('pages.sponsorship.caseStudy.rows') ?? [];

  return (
    <PSection labelledBy="spo-case" className={className}>
      <div className={CONTAINER}>
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-700 ring-1 ring-brand-100">
            {k('eyebrow')}
          </span>
          <div className="mt-4">
            <SectionTitle id="spo-case" align="center" title={k('title')} sub={k('body')} />
          </div>
        </div>

        {/* md and up: comparison table */}
        <div className="mt-12 hidden overflow-hidden rounded-[1.75rem] bg-white shadow-[0_30px_60px_-40px_rgb(0_24_64/0.45)] ring-1 ring-neutral-200 md:block">
          <table className="w-full table-fixed border-collapse text-left">
            <caption className="sr-only">{k('caption')}</caption>
            <colgroup>
              <col className="w-[22%]" />
              <col className="w-[39%]" />
              <col className="w-[39%]" />
            </colgroup>
            <thead>
              <tr>
                <th scope="col" className="bg-soft px-6 py-5 text-xs font-bold uppercase tracking-wider text-neutral-500">
                  {k('topicLabel')}
                </th>
                <th scope="col" className="bg-soft px-6 py-5">
                  <span className="flex items-center gap-2.5 text-base font-bold text-neutral-700">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-neutral-200 text-neutral-600">
                      <X className="h-4 w-4" aria-hidden="true" />
                    </span>
                    {k('before')}
                  </span>
                </th>
                <th scope="col" className="bg-navy-950 px-6 py-5">
                  <span className="flex items-center gap-2.5 text-base font-bold text-white">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-500 text-white">
                      <Check className="h-4 w-4" aria-hidden="true" />
                    </span>
                    {k('after')}
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => {
                const Icon = ROW_ICONS[i] ?? History;
                return (
                  <tr key={r.topic} className="border-t border-neutral-200 align-top">
                    <th scope="row" className="px-6 py-6">
                      <span className="flex items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-brand-700 text-white shadow-[0_8px_20px_-10px_rgb(0_122_128/0.8)]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="text-[15px] font-bold leading-snug text-navy-950">{r.topic}</span>
                      </span>
                    </th>
                    <td className="bg-neutral-50/70 px-6 py-6">
                      <p className="font-semibold text-neutral-800">{r.before.title}</p>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-neutral-600">{r.before.text}</p>
                    </td>
                    <td className="bg-brand-50/60 px-6 py-6">
                      <p className="font-semibold text-brand-800">{r.after.title}</p>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-neutral-700">{r.after.text}</p>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* small screens: one card per topic */}
        <ul className="mt-10 space-y-5 md:hidden">
          {rows.map((r, i) => {
            const Icon = ROW_ICONS[i] ?? History;
            return (
              <li key={r.topic} className="overflow-hidden rounded-3xl bg-white shadow-[0_20px_40px_-30px_rgb(0_24_64/0.45)] ring-1 ring-neutral-200">
                <p className="flex items-center gap-3 px-5 pt-5 text-base font-bold text-navy-950">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-brand-700 text-white">
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  {r.topic}
                </p>
                <div className="mt-4 border-t border-neutral-100 bg-neutral-50/70 px-5 py-4">
                  <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-neutral-500">
                    <X className="h-3.5 w-3.5" aria-hidden="true" /> {k('before')}
                  </p>
                  <p className="mt-2 font-semibold text-neutral-800">{r.before.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-neutral-600">{r.before.text}</p>
                </div>
                <div className="bg-brand-50/70 px-5 py-4">
                  <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-700">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" /> {k('after')}
                  </p>
                  <p className="mt-2 font-semibold text-brand-800">{r.after.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-neutral-700">{r.after.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </PSection>
  );
}
