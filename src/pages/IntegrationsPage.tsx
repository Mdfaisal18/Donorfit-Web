import React from 'react';
import { ArrowRight, ArrowUp, Building2, CalendarClock, Check, ChevronDown, CreditCard, Download, Eye, FileText, Gift, Globe2, HandHeart, Hash, KeyRound, Landmark, LayoutDashboard, Lock, Mail, MessageCircle, MessageSquareText, MessagesSquare, Palette, ReceiptText, ScrollText, Server, ShieldCheck, Sparkles, UserRound } from 'lucide-react';
import { useModal } from '../context/ModalContext.tsx';
import { useT, useTx } from '../i18n/index.tsx';
import { CONTAINER } from '../components/product/ProductKit.tsx';

import HomeLink from '../components/home/HomeLink.tsx';
import { PAYMENT_INTEGRATIONS as PAYMENTS, EMAIL_INTEGRATIONS as EMAIL, integrationPath } from '../data/integrations.ts';
import amazonSesLogo from '../assets/integrations/amazon-ses.svg';
import sendgridLogo from '../assets/integrations/sendgrid.svg';
import gmailLogo from '../assets/integrations/gmail.svg';
import outlookLogo from '../assets/integrations/outlook.svg';
import brevoLogo from '../assets/integrations/brevo.webp';
import mailgunLogo from '../assets/integrations/mailgun.svg';
import ionosLogo from '../assets/integrations/ionos.svg';
import mailjetLogo from '../assets/integrations/mailjet.png';
import mailchimpLogo from '../assets/integrations/mailchimp.svg';
import twilioLogo from '../assets/integrations/twilio.svg';
import whatsappLogo from '../assets/integrations/whatsapp.svg';

function scrollToId(id: string) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}

/* ------------------------------------------------------------------ */
/* Payment gateways: page heading + logo grid (same style as SMTP)     */
/* ------------------------------------------------------------------ */

function PaymentGateways() {
  const t = useT('integrations');
  return (
    <section id="payments" aria-labelledby="in-hero" className="scroll-mt-24 bg-white pb-20 pt-16 sm:pb-28 sm:pt-24">
      <div className={`${CONTAINER} grid gap-10 lg:grid-cols-12 lg:gap-14`}>
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-950 text-brand-300">
              <CreditCard className="h-6 w-6" aria-hidden="true" />
            </span>
            <h1 id="in-hero" className="mt-6 text-3xl font-extrabold leading-[1.08] text-navy-950 sm:text-[2.6rem]">
              {t('hero.title')}
            </h1>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-neutral-600">{t('hero.body')}</p>
            <HomeLink to="/payment-gateways" className="mt-5 inline-flex items-center gap-1.5 text-[15px] font-bold text-brand-700 hover:text-brand-900">
              {t('categories.payments.more')} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </HomeLink>
          </div>
        </div>

        <div className="self-start rounded-[1.75rem] border border-neutral-200 bg-gradient-to-br from-white via-white to-brand-50/60 p-5 shadow-[0_20px_50px_-30px_rgb(0_24_64/0.35)] sm:p-7 lg:col-span-7">
          <h2 className="flex items-center gap-2 text-sm font-bold text-navy-950">
            <Check className="h-4 w-4 text-brand-600" aria-hidden="true" />
            {t('hero.supported')}
          </h2>
          <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {PAYMENTS.map((p) => (
              <li key={p.id}>
                <HomeLink
                  to={integrationPath(p.id)}
                  aria-label={t('learnMoreLabel', { name: p.name })}
                  className="group flex h-full min-h-24 flex-col items-center justify-center gap-2.5 rounded-2xl bg-white px-3 py-4 text-center ring-1 ring-neutral-200 transition-all hover:-translate-y-0.5 hover:shadow-md hover:ring-brand-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 motion-reduce:transition-none"
                >
                  <span className="flex h-10 w-full items-center justify-center">
                    <img src={p.logo} alt="" loading="lazy" className={`${p.logoH} max-h-full w-auto max-w-[75%] object-contain`} />
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold leading-snug text-navy-950" translate="no">
                    {p.name}
                    <ArrowRight className="h-3.5 w-3.5 text-brand-600 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                  </span>
                </HomeLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Donation receipts: official or custom, portal download, scheduling  */
/* ------------------------------------------------------------------ */

const RECEIPT_FEATURES = [
  { key: 'official', Icon: ScrollText, tile: 'bg-emerald-50 text-emerald-600 ring-emerald-100' },
  { key: 'custom', Icon: Palette, tile: 'bg-indigo-50 text-indigo-600 ring-indigo-100' },
  { key: 'schedule', Icon: CalendarClock, tile: 'bg-purple-50 text-purple-600 ring-purple-100' },
] as const;

/** Placeholder text lines in the receipt illustration (widths only, no real content). */
const RECEIPT_CLAUSE_LINES = ['w-full', 'w-11/12', 'w-4/5'];

function DonationReceipt() {
  const t = useT('integrations');
  const thisYear = new Date().getFullYear();
  const years = [thisYear, thisYear - 1, thisYear - 2];

  return (
    <section id="donation-receipt" aria-labelledby="receipt-title" className="scroll-mt-24 bg-soft py-20 sm:py-28">
      <div className={`${CONTAINER} grid gap-10 lg:grid-cols-12 lg:gap-14`}>
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-950 text-brand-300">
              <ReceiptText className="h-6 w-6" aria-hidden="true" />
            </span>
            <p className="mt-6 text-xs font-bold uppercase tracking-wider text-brand-700">{t('categories.receipt.eyebrow')}</p>
            <h2 id="receipt-title" className="mt-2 text-3xl font-extrabold leading-[1.08] text-navy-950 sm:text-[2.6rem]">
              {t('categories.receipt.title')}
            </h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-neutral-600">{t('categories.receipt.body')}</p>

            <ul className="mt-8 max-w-md space-y-3">
              {RECEIPT_FEATURES.map(({ key, Icon, tile }) => (
                <li key={key} className="flex items-start gap-4 rounded-2xl bg-white p-4 ring-1 ring-neutral-200 transition-shadow hover:shadow-md">
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 ${tile}`}>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-bold text-navy-950">{t(`categories.receipt.features.${key}.title`)}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-neutral-600">{t(`categories.receipt.features.${key}.text`)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative self-start lg:col-span-7">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 -z-10 rounded-[3rem] bg-[radial-gradient(60%_60%_at_70%_20%,rgb(0_160_160/0.18),transparent_70%),radial-gradient(50%_50%_at_10%_90%,rgb(16_185_129/0.14),transparent_70%)]"
          />

          {/* Illustration of the donor portal: a receipt preview, yearly downloads and a delivery schedule. */}
          <figure className="overflow-hidden rounded-[1.75rem] bg-white shadow-[0_40px_80px_-40px_rgb(0_24_64/0.45)] ring-1 ring-navy-950/5">
            <div aria-hidden="true" className="flex items-center gap-3 border-b border-neutral-100 bg-neutral-50/80 px-5 py-3">
              <span className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
              </span>
              <span className="truncate text-xs font-medium text-neutral-400">{t('categories.receipt.breadcrumb')}</span>
            </div>

            <div className="grid gap-5 p-5 sm:p-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
              {/* the receipt document */}
              <div aria-hidden="true" className="relative flex flex-col rounded-2xl bg-white p-5 shadow-[0_24px_50px_-28px_rgb(0_24_64/0.45)] ring-1 ring-neutral-200">
                <div className="flex items-start justify-between gap-3 border-b border-neutral-100 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-700 text-xs font-bold text-white">YO</span>
                    <div>
                      <p className="text-xs font-bold text-navy-950">{t('categories.receipt.doc.org')}</p>
                      <p className="text-[10px] text-neutral-400">{t('categories.receipt.doc.subtitle')}</p>
                    </div>
                  </div>
                  <span className="rounded-md bg-brand-50 px-2 py-0.5 text-[10px] font-bold text-brand-800 ring-1 ring-brand-100">PDF</span>
                </div>

                <p className="mt-4 text-base font-extrabold text-navy-950">{t('categories.receipt.doc.title')}</p>
                <div className="mt-3 flex items-center justify-between rounded-xl bg-soft px-3 py-2.5 ring-1 ring-neutral-200/80">
                  <span className="text-[11px] font-semibold text-neutral-500">{t('categories.receipt.doc.amountLabel')}</span>
                  <span className="text-sm font-extrabold text-navy-950 tabular-nums">{t('categories.receipt.doc.amount')}</span>
                </div>

                <p className="mt-4 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {t('categories.receipt.doc.clause')}
                </p>
                <div className="mt-2 space-y-1.5">
                  {RECEIPT_CLAUSE_LINES.map((w, i) => (
                    <span key={i} className={`block h-1.5 rounded-full bg-neutral-200 ${w}`} />
                  ))}
                </div>

                <div className="mt-auto flex items-end justify-between gap-4 pt-6">
                  <div className="min-w-0 flex-1">
                    <svg viewBox="0 0 120 34" className="h-8 w-28 text-navy-950" fill="none">
                      <path
                        d="M4 24c8-14 14-18 16-10s-6 14 2 10 10-16 14-12-2 14 4 12 8-10 12-8 0 8 6 7 10-9 16-8 4 6 10 5 12-6 18-7"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="mt-1 block border-t border-neutral-300 pt-1 text-[10px] font-semibold text-neutral-500">{t('categories.receipt.doc.signature')}</span>
                  </div>
                  <span className="relative flex h-16 w-16 shrink-0 -rotate-12 flex-col items-center justify-center rounded-full border-2 border-brand-600/70 text-brand-700">
                    <span className="absolute inset-1 rounded-full border border-dashed border-brand-600/50" />
                    <Check className="h-4 w-4" />
                    <span className="text-[8px] font-extrabold uppercase tracking-wider">{t('categories.receipt.doc.stamp')}</span>
                  </span>
                </div>
              </div>

              {/* donor portal downloads + schedule */}
              <div className="flex flex-col gap-4">
                <div className="rounded-2xl bg-soft p-4 ring-1 ring-neutral-200/80">
                  <p className="flex items-center gap-2 text-sm font-bold text-navy-950">
                    <UserRound className="h-4 w-4 text-brand-600" aria-hidden="true" />
                    {t('categories.receipt.portal.title')}
                  </p>
                  <ul className="mt-3 space-y-2">
                    {years.map((y, i) => (
                      <li key={y} className="flex items-center gap-3 rounded-xl bg-white px-3 py-2.5 ring-1 ring-neutral-200">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                          <FileText className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-bold text-navy-950 tabular-nums">{y}</span>
                          <span className="block text-[11px] text-neutral-500">
                            {i === 0 ? t('categories.receipt.portal.current') : t('categories.receipt.portal.past')}
                          </span>
                        </span>
                        <span aria-hidden="true" className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-emerald-600 to-brand-700 px-2.5 py-1 text-[11px] font-semibold text-white">
                          <Download className="h-3 w-3" />
                          {t('categories.receipt.portal.download')}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-start gap-3 rounded-2xl bg-white p-4 ring-1 ring-brand-200">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 via-brand-600 to-navy-950 text-white shadow-lg shadow-brand-700/25">
                    <CalendarClock className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-navy-950">{t('categories.receipt.schedule.title')}</p>
                    <p className="text-xs leading-relaxed text-neutral-600">{t('categories.receipt.schedule.text')}</p>
                    <p className="mt-2 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 ring-1 ring-emerald-200">
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      {t('categories.receipt.schedule.when')}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <figcaption className="flex items-center gap-3 bg-gradient-to-r from-emerald-600 via-brand-700 to-navy-950 px-5 py-4 text-sm font-medium text-white sm:px-6">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/25">
                <Check className="h-4 w-4" aria-hidden="true" />
              </span>
              {t('categories.receipt.note')}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* SMTP providers: send system emails through your own provider        */
/* ------------------------------------------------------------------ */

/** Supported SMTP providers (client brief, 2026-12-09). Logo sources: src/assets/integrations/CREDITS.md. */
const SMTP_PROVIDERS: { name: string; logo: string }[] = [
  { name: 'Amazon SES', logo: amazonSesLogo },
  { name: 'SendGrid', logo: sendgridLogo },
  { name: 'Gmail / Google Workspace', logo: gmailLogo },
  { name: 'Microsoft 365 / Outlook', logo: outlookLogo },
  { name: 'Brevo', logo: brevoLogo },
  { name: 'Mailgun', logo: mailgunLogo },
  { name: 'IONOS', logo: ionosLogo },
  { name: 'Mailjet', logo: mailjetLogo },
  { name: 'Mailchimp', logo: mailchimpLogo },
];

function SmtpSolutions() {
  const t = useT('integrations');
  return (
    <section id="smtp" aria-labelledby="smtp-title" className="scroll-mt-24 border-t border-neutral-200 bg-white py-20 sm:py-28">
      <div className={`${CONTAINER} grid gap-10 lg:grid-cols-12 lg:gap-14`}>
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-950 text-brand-300">
              <Server className="h-6 w-6" aria-hidden="true" />
            </span>
            <p className="mt-6 text-xs font-bold uppercase tracking-wider text-brand-700">{t('categories.smtp.eyebrow')}</p>
            <h2 id="smtp-title" className="mt-2 text-3xl font-extrabold leading-[1.08] text-navy-950 sm:text-[2.6rem]">
              {t('categories.smtp.title')}
            </h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-neutral-600">{t('categories.smtp.body')}</p>
          </div>
        </div>

        <div className="self-start rounded-[1.75rem] border border-neutral-200 bg-gradient-to-br from-white via-white to-brand-50/60 p-5 shadow-[0_20px_50px_-30px_rgb(0_24_64/0.35)] sm:p-7 lg:col-span-7">
          <h3 className="flex items-center gap-2 text-sm font-bold text-navy-950">
            <Check className="h-4 w-4 text-brand-600" aria-hidden="true" />
            {t('categories.smtp.supported')}
          </h3>
          <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {SMTP_PROVIDERS.map((p) => (
              <li
                key={p.name}
                className="flex min-h-24 flex-col items-center justify-center gap-2.5 rounded-2xl bg-white px-3 py-4 text-center ring-1 ring-neutral-200 transition-all hover:-translate-y-0.5 hover:shadow-md hover:ring-brand-300 motion-reduce:transition-none"
              >
                <img src={p.logo} alt="" loading="lazy" className="h-9 w-auto max-w-[70%] object-contain" />
                <span className="text-sm font-semibold leading-snug text-navy-950" translate="no">
                  {p.name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Communication APIs: SMS (Twilio) and WhatsApp (Meta Cloud API)      */
/* ------------------------------------------------------------------ */

const COMMS_PROVIDERS = [
  { id: 'twilio', name: 'Twilio', logo: twilioLogo, accent: 'text-[#F22F46]', tile: 'bg-[#F22F46]/10 ring-[#F22F46]/20', Icon: MessageSquareText },
  { id: 'whatsapp', name: 'WhatsApp', logo: whatsappLogo, accent: 'text-[#128C7E]', tile: 'bg-[#25D366]/10 ring-[#25D366]/25', Icon: MessageCircle },
] as const;

function CommunicationApis() {
  const t = useT('integrations');
  const tx = useTx('integrations');
  return (
    <section id="communication-apis" aria-labelledby="comms-title" className="scroll-mt-24 bg-soft py-20 sm:py-28">
      <div className={`${CONTAINER} grid gap-10 lg:grid-cols-12 lg:gap-14`}>
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-950 text-brand-300">
              <MessagesSquare className="h-6 w-6" aria-hidden="true" />
            </span>
            <p className="mt-6 text-xs font-bold uppercase tracking-wider text-brand-700">{t('categories.comms.eyebrow')}</p>
            <h2 id="comms-title" className="mt-2 text-3xl font-extrabold leading-[1.08] text-navy-950 sm:text-[2.6rem]">
              {t('categories.comms.title')}
            </h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-neutral-600">{t('categories.comms.body')}</p>
          </div>
        </div>

        <ul className="grid gap-5 self-start sm:grid-cols-2 lg:col-span-7">
          {COMMS_PROVIDERS.map(({ id, name, logo, accent, tile, Icon }) => (
            <li
              key={id}
              className="group relative flex flex-col overflow-hidden rounded-[1.75rem] bg-white p-6 shadow-[0_20px_50px_-30px_rgb(0_24_64/0.35)] ring-1 ring-neutral-200 transition-all hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgb(0_24_64/0.45)] motion-reduce:transition-none sm:p-7"
            >
              <Icon aria-hidden="true" className={`pointer-events-none absolute -right-6 -top-6 h-32 w-32 opacity-[0.06] ${accent}`} />
              <div className="flex items-center gap-4">
                <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ring-1 ${tile}`}>
                  <img src={logo} alt={t('logoAlt', { name })} loading="lazy" className="h-8 w-8 object-contain" />
                </span>
                <div>
                  <h3 className={`text-xl font-extrabold ${accent}`} translate="no">
                    {name}
                  </h3>
                  <p className="text-sm font-semibold text-neutral-500">{t(`categories.comms.providers.${id}.type`)}</p>
                </div>
              </div>
              <p className="mt-5 text-[15px] leading-relaxed text-neutral-600">{t(`categories.comms.providers.${id}.text`)}</p>
              <ul className="mt-6 flex flex-wrap gap-2 border-t border-neutral-100 pt-5">
                {(tx<string[]>(`categories.comms.providers.${id}.points`) ?? []).map((pt) => (
                  <li key={pt} className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-800 ring-1 ring-brand-100">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    {pt}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Email marketing: its own section, separate from payments            */
/* ------------------------------------------------------------------ */

function EmailMarketing() {
  const t = useT('integrations');
  const tx = useTx('integrations');

  return (
    <section id="email-marketing" aria-labelledby="email-marketing-title" className="scroll-mt-24 border-t border-neutral-200 bg-white py-20 sm:py-28">
      <div className={`${CONTAINER} grid gap-10 lg:grid-cols-12 lg:gap-14`}>
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-950 text-brand-300">
              <Mail className="h-6 w-6" aria-hidden="true" />
            </span>
            <p className="mt-6 text-xs font-bold uppercase tracking-wider text-brand-700">{t('categories.email.eyebrow')}</p>
            <h2 id="email-marketing-title" className="mt-2 text-3xl font-extrabold leading-[1.08] text-navy-950 sm:text-[2.6rem]">
              {t('categories.email.title')}
            </h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-neutral-600">{t('categories.email.body')}</p>
          </div>
        </div>

        <ul className="grid gap-5 self-start sm:grid-cols-2 lg:col-span-7">
          {EMAIL.map((p) => (
            <li
              key={p.id}
              className="group flex flex-col rounded-[1.75rem] bg-white p-6 shadow-[0_20px_50px_-30px_rgb(0_24_64/0.35)] ring-1 ring-neutral-200 transition-all hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgb(0_24_64/0.45)] motion-reduce:transition-none sm:p-7"
            >
              <div className="flex h-20 items-center justify-center rounded-2xl bg-soft ring-1 ring-neutral-200">
                <img src={p.logo} alt={t('logoAlt', { name: p.name })} loading="lazy" className={`${p.logoH} w-auto max-w-[70%] object-contain`} />
              </div>
              <h3 className="mt-5 text-lg font-bold text-navy-950" translate="no">
                {p.name}
              </h3>
              <p className="mt-1 text-[15px] leading-relaxed text-neutral-600">{t(`categories.email.providers.${p.id}`)}</p>
              <ul className="mt-5 flex flex-wrap gap-2 border-t border-neutral-100 pt-5">
                {(tx<string[]>(`categories.email.tags.${p.id}`) ?? []).map((o) => (
                  <li key={o} className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-800 ring-1 ring-brand-100">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    {o}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Gift Aid: HMRC Charities Online (UK)                                */
/* ------------------------------------------------------------------ */

const GIFT_AID_STEPS = [
  { key: 'charity', Icon: Landmark, fields: [{ id: 'charityId', FieldIcon: Hash }, { id: 'regulator', FieldIcon: Building2 }] },
  { key: 'auth', Icon: KeyRound, fields: [{ id: 'username', FieldIcon: UserRound }, { id: 'password', FieldIcon: Lock }] },
] as const;

function GiftAid() {
  const t = useT('integrations');

  return (
    <section id="gift-aid" aria-labelledby="gift-aid-title" className="scroll-mt-24 bg-soft py-20 sm:py-28">
      <div className={`${CONTAINER} grid gap-10 lg:grid-cols-12 lg:gap-14`}>
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-950 text-brand-300">
              <Gift className="h-6 w-6" aria-hidden="true" />
            </span>
            <p className="mt-6 text-xs font-bold uppercase tracking-wider text-brand-700">{t('categories.giftaid.eyebrow')}</p>
            <h2 id="gift-aid-title" className="mt-2 text-3xl font-extrabold leading-[1.08] text-navy-950 sm:text-[2.6rem]">
              {t('categories.giftaid.title')}
            </h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-neutral-600">{t('categories.giftaid.body')}</p>
          </div>
        </div>

        <div className="relative self-start lg:col-span-7">
          {/* soft glow + stacked card behind the preview */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 -z-10 rounded-[3rem] bg-[radial-gradient(60%_60%_at_70%_20%,rgb(0_160_160/0.18),transparent_70%),radial-gradient(50%_50%_at_10%_90%,rgb(16_185_129/0.14),transparent_70%)]"
          />
          <div aria-hidden="true" className="absolute inset-x-8 -bottom-3 top-6 -z-10 rounded-[1.75rem] bg-white/70 ring-1 ring-brand-200/70" />

          {/* Illustration of the HMRC setup screen in Donorfit: plain boxes, never real inputs. */}
          <figure className="relative overflow-hidden rounded-[1.75rem] bg-white shadow-[0_40px_80px_-40px_rgb(0_24_64/0.45)] ring-1 ring-navy-950/5">
            {/* window bar */}
            <div aria-hidden="true" className="flex items-center gap-3 border-b border-neutral-100 bg-neutral-50/80 px-5 py-3">
              <span className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
              </span>
              <span className="truncate text-xs font-medium text-neutral-400">{t('categories.giftaid.breadcrumb')}</span>
            </div>

            {/* header */}
            <div className="flex flex-wrap items-center gap-4 p-5 sm:p-6">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 via-brand-600 to-navy-950 text-white shadow-lg shadow-brand-700/25">
                <ShieldCheck className="h-6 w-6" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="text-lg font-extrabold text-navy-950">{t('categories.giftaid.cardTitle')}</h3>
                <p className="text-sm text-neutral-600">{t('categories.giftaid.cardText')}</p>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-200">
                <span aria-hidden="true" className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                {t('categories.giftaid.status')}
              </span>
            </div>

            {/* steps */}
            <ol className="relative px-5 pb-2 sm:px-6">
              {GIFT_AID_STEPS.map(({ key, Icon, fields }, i) => (
                <li key={key} className="relative grid gap-5 border-t border-dashed border-neutral-200 py-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)]">
                  <div className="flex items-start gap-3">
                    <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                      <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-navy-950 text-[10px] font-bold text-white ring-2 ring-white">
                        {i + 1}
                      </span>
                    </span>
                    <div>
                      <p className="font-bold text-navy-950">{t(`categories.giftaid.steps.${key}.title`)}</p>
                      <p className="mt-1 text-sm leading-relaxed text-neutral-600">{t(`categories.giftaid.steps.${key}.text`)}</p>
                    </div>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {fields.map(({ id, FieldIcon }) => (
                      <div key={id}>
                        <p className="text-xs font-semibold text-navy-950">
                          {t(`categories.giftaid.steps.${key}.fields.${id}.label`)}
                          {id !== 'regulator' && <span className="text-rose-500"> *</span>}
                        </p>
                        <div
                          aria-hidden="true"
                          className="mt-1.5 flex h-11 items-center gap-2 rounded-xl border border-neutral-200 bg-white px-3 text-xs text-neutral-400 shadow-[inset_0_1px_2px_rgb(0_24_64/0.04)]"
                        >
                          <FieldIcon className="h-3.5 w-3.5 shrink-0 text-brand-600/70" />
                          <span className="flex-1 truncate">
                            {id === 'password' ? <span className="tracking-[0.25em] text-neutral-300">••••••••</span> : t(`categories.giftaid.steps.${key}.fields.${id}.hint`)}
                          </span>
                          {id === 'regulator' && <ChevronDown className="h-3.5 w-3.5 shrink-0" />}
                          {id === 'password' && <Eye className="h-3.5 w-3.5 shrink-0" />}
                        </div>
                      </div>
                    ))}
                  </div>
                </li>
              ))}
            </ol>

            {/* footer */}
            <figcaption className="flex items-center gap-3 bg-gradient-to-r from-emerald-600 via-brand-700 to-navy-950 px-5 py-4 text-sm font-medium text-white sm:px-6">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/25">
                <Check className="h-4 w-4" aria-hidden="true" />
              </span>
              {t('categories.giftaid.note')}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Custom domain: CRM and donation forms on the NGO's own domain       */
/* ------------------------------------------------------------------ */

const DOMAIN_USES = [
  { key: 'forms', Icon: HandHeart },
  { key: 'crm', Icon: LayoutDashboard },
] as const;

const DOMAIN_FEATURES = [
  { key: 'trust', Icon: ShieldCheck, tile: 'bg-emerald-50 text-emerald-600 ring-emerald-100' },
  { key: 'ssl', Icon: Globe2, tile: 'bg-indigo-50 text-indigo-600 ring-indigo-100' },
  { key: 'cdn', Icon: Sparkles, tile: 'bg-purple-50 text-purple-600 ring-purple-100' },
] as const;

function CustomDomain() {
  const t = useT('integrations');

  return (
    <section id="custom-domain" aria-labelledby="custom-domain-title" className="scroll-mt-24 border-t border-neutral-200 bg-white py-20 sm:py-28">
      <div className={`${CONTAINER} grid gap-10 lg:grid-cols-12 lg:gap-14`}>
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-950 text-brand-300">
              <Globe2 className="h-6 w-6" aria-hidden="true" />
            </span>
            <p className="mt-6 text-xs font-bold uppercase tracking-wider text-brand-700">{t('categories.domain.eyebrow')}</p>
            <h2 id="custom-domain-title" className="mt-2 text-3xl font-extrabold leading-[1.08] text-navy-950 sm:text-[2.6rem]">
              {t('categories.domain.title')}
            </h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-neutral-600">{t('categories.domain.body')}</p>

            <ul className="mt-8 max-w-md space-y-3">
              {DOMAIN_FEATURES.map(({ key, Icon, tile }) => (
                <li key={key} className="flex items-start gap-4 rounded-2xl bg-white p-4 ring-1 ring-neutral-200 transition-shadow hover:shadow-md">
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 ${tile}`}>
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-bold text-navy-950">{t(`categories.domain.features.${key}.title`)}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-neutral-600">{t(`categories.domain.features.${key}.text`)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative self-start lg:col-span-7">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 -z-10 rounded-[3rem] bg-[radial-gradient(60%_60%_at_80%_10%,rgb(0_160_160/0.16),transparent_70%),radial-gradient(50%_50%_at_0%_100%,rgb(16_185_129/0.12),transparent_70%)]"
          />

          <figure className="overflow-hidden rounded-[1.75rem] bg-white shadow-[0_40px_80px_-40px_rgb(0_24_64/0.45)] ring-1 ring-navy-950/5">
            {/* browser bar with the NGO's own address */}
            <div className="flex items-center gap-3 border-b border-neutral-100 bg-neutral-50/80 px-4 py-3 sm:px-5">
              <span aria-hidden="true" className="flex shrink-0 gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
              </span>
              <div className="flex min-w-0 flex-1 items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-sm ring-1 ring-neutral-200">
                <Lock className="h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
                <span className="truncate font-semibold text-navy-950" translate="no">
                  {t('categories.domain.exampleForms')}
                </span>
              </div>
            </div>

            <div className="space-y-5 p-5 sm:p-7">
              {/* before → after */}
              <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-soft p-4 ring-1 ring-neutral-200/80">
                <span className="rounded-lg bg-white px-3 py-1.5 font-mono text-xs text-neutral-400 line-through decoration-rose-400/70 ring-1 ring-neutral-200" translate="no">
                  {t('categories.domain.exampleDefault')}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
                <span className="rounded-lg bg-gradient-to-r from-emerald-600 to-brand-700 px-3 py-1.5 font-mono text-xs font-semibold text-white shadow-md shadow-brand-700/25" translate="no">
                  {t('categories.domain.exampleForms')}
                </span>
              </div>

              {/* what runs on the custom domain */}
              <ul className="grid gap-4 sm:grid-cols-2">
                {DOMAIN_USES.map(({ key, Icon }) => (
                  <li
                    key={key}
                    className="group rounded-2xl bg-white p-5 ring-1 ring-neutral-200 transition-all hover:-translate-y-0.5 hover:shadow-md hover:ring-brand-300 motion-reduce:transition-none"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100 transition-colors group-hover:bg-brand-600 group-hover:text-white group-hover:ring-brand-600">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <p className="mt-4 font-bold text-navy-950">{t(`categories.domain.uses.${key}.title`)}</p>
                    <p className="mt-1 text-sm leading-relaxed text-neutral-600">{t(`categories.domain.uses.${key}.text`)}</p>
                    <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-brand-800 ring-1 ring-brand-100" translate="no">
                      <Globe2 className="h-3 w-3" aria-hidden="true" />
                      {t(`categories.domain.uses.${key}.example`)}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <figcaption className="flex items-center gap-3 bg-gradient-to-r from-emerald-600 via-brand-700 to-navy-950 px-5 py-4 text-sm font-medium text-white sm:px-7">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/25">
                <Check className="h-4 w-4" aria-hidden="true" />
              </span>
              {t('categories.domain.note')}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function IntegrationsPage() {
  const t = useT('integrations');
  const tx = useTx('integrations');
  const tc = useT('common');
  const { openBookDemo } = useModal();
  const why = tx<string[]>('why.items');

  return (
    <div className="home-v2 overflow-x-clip bg-white">
      {/* ------------------------------------------- Payment gateways (page heading) */}
      <PaymentGateways />
      <DonationReceipt />
      <SmtpSolutions />
      <CommunicationApis />
      <EmailMarketing />
      <GiftAid />
      <CustomDomain />

      {/* --------------------------------------------------- Help + Why */}
      <section aria-labelledby="in-why" className="bg-white py-20 sm:py-28">
        <div className={`${CONTAINER} grid gap-12 lg:grid-cols-12 lg:gap-14`}>
          <div className="lg:col-span-5">
            <h2 id="in-why" className="text-3xl font-extrabold leading-[1.08] text-navy-950 sm:text-[2.6rem]">
              {t('why.title')}
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-neutral-600">{t('help.text')}</p>
            <HomeLink
              to="/contact"
              className="mt-5 inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-brand-700 underline-offset-4 hover:text-brand-800 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
            >
              {t('help.link')}
            </HomeLink>
          </div>
          <ul className="grid gap-x-10 gap-y-0 sm:grid-cols-2 lg:col-span-7">
            {why.map((item) => (
              <li key={item} className="flex items-start gap-4 border-t border-neutral-200 py-5 text-[17px] font-medium leading-snug text-navy-950">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                  <Check className="h-4 w-4" aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------------- Final CTA */}
      <section aria-labelledby="in-cta" className="px-4 pb-20 sm:px-6 sm:pb-24 lg:px-8">
        <div className="hv-hero-bg relative mx-auto max-w-6xl overflow-hidden rounded-[2.25rem] px-6 py-16 text-white sm:px-14 sm:py-20">
          <div aria-hidden="true" className="hv-grid-dark absolute inset-0" />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <h2 id="in-cta" className="text-3xl font-extrabold leading-[1.05] sm:text-5xl">
                {t('cta.title')}
              </h2>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/70">{t('cta.body')}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
              <button type="button" onClick={() => scrollToId('payments')} className="hv-btn hv-btn-primary">
                {t('cta.button')}
                <ArrowUp className="h-4 w-4" aria-hidden="true" />
              </button>
              <button type="button" onClick={() => openBookDemo()} className="hv-btn hv-btn-ghost">
                {tc('actions.bookDemo')}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
