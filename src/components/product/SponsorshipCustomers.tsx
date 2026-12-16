import React from 'react';
import { Check, MapPin, Sparkles } from 'lucide-react';
import { useT, useTx } from '../../i18n/index.tsx';
import { CUSTOMER_LOGOS } from '../../data/customers.ts';
import { CONTAINER, PSection, SectionTitle } from './ProductKit.tsx';

type Story = {
  /** id in CUSTOMER_LOGOS (logo shown only while Donorfit may display it). */
  logo: string;
  name: string;
  location: string;
  url: string;
  programme: string;
  facts: string[];
  /** How Donorfit Sponsorship supports this programme. */
  benefits?: string[];
  /** Confirmed results from the organisation, e.g. { value: "120", label: "children sponsored" }. Shown only when filled in. */
  results?: { value: string; label: string }[];
  /** Approved quote from the organisation. Shown only when filled in. */
  quote?: { text: string; author: string };
};

/**
 * Sponsorship page: organisations that run their sponsorship programmes on Donorfit.
 * Programme facts come from each organisation's own website (checked December 2026).
 * Results and quotes are left empty until the organisation has confirmed them.
 */
export default function SponsorshipCustomers({ className = '' }: { className?: string }) {
  const t = useT('products');
  const tx = useTx('products');
  const k = (key: string) => t(`pages.sponsorship.customers.${key}`);
  const stories = tx<Story[]>('pages.sponsorship.customers.items') ?? [];

  return (
    <PSection tone="soft" labelledBy="spo-customers" className={className}>
      <div className={CONTAINER}>
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-700 ring-1 ring-brand-100">
            {k('eyebrow')}
          </span>
          <div className="mt-4">
            <SectionTitle id="spo-customers" align="center" title={k('title')} sub={k('body')} />
          </div>
        </div>

        <ul className="mt-12 grid gap-6 lg:grid-cols-3">
          {stories.map((s) => {
            const logo = CUSTOMER_LOGOS.find((l) => l.id === s.logo);
            return (
              <li key={s.name} className="flex flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-[0_30px_60px_-40px_rgb(0_24_64/0.45)] ring-1 ring-neutral-200">
                <div className="flex h-28 items-center justify-center border-b border-neutral-100 px-8">
                  {logo ? (
                    <img src={logo.src} alt={logo.name} width={logo.w} height={logo.h} loading="lazy" decoding="async" className="max-h-16 w-auto max-w-full object-contain" />
                  ) : (
                    <span className="text-lg font-bold text-navy-950">{s.name}</span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="text-lg font-bold text-navy-950">{s.name}</h3>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-neutral-500">
                    <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> {s.location}
                  </p>

                  <p className="mt-5 text-xs font-bold uppercase tracking-wider text-brand-700">{k('programmeLabel')}</p>
                  <p className="mt-1.5 font-semibold leading-snug text-navy-950">{s.programme}</p>
                  <ul className="mt-3 mb-6 flex-1 space-y-2">
                    {s.facts.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-[15px] leading-relaxed text-neutral-600">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  {s.benefits && s.benefits.length > 0 && (
                    <div className="rounded-2xl bg-brand-50/70 p-4 ring-1 ring-brand-100 sm:p-5">
                      <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-700">
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> {k('benefitsLabel')}
                      </p>
                      <ul className="mt-3 space-y-2.5">
                        {s.benefits.map((b) => (
                          <li key={b} className="flex items-start gap-2 text-sm leading-relaxed text-neutral-700">
                            <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600" aria-hidden="true" />
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {s.results && s.results.length > 0 && (
                    <dl className="mt-6 grid grid-cols-2 gap-3">
                      {s.results.map((r) => (
                        <div key={r.label} className="rounded-2xl bg-brand-50 px-4 py-3">
                          <dt className="sr-only">{r.label}</dt>
                          <dd className="text-2xl font-extrabold text-brand-700">{r.value}</dd>
                          <dd className="text-xs font-semibold text-neutral-600">{r.label}</dd>
                        </div>
                      ))}
                    </dl>
                  )}

                  {s.quote && (
                    <blockquote className="mt-6 border-l-2 border-brand-400 pl-4">
                      <p className="text-[15px] italic leading-relaxed text-neutral-700">“{s.quote.text}”</p>
                      <footer className="mt-2 text-sm font-semibold text-navy-950">{s.quote.author}</footer>
                    </blockquote>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </PSection>
  );
}
