import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Infinity as InfinityIcon,
  ListChecks,
  Gift,
  Hash,
  ClipboardList,
  FolderTree,
  Image as ImageIcon,
  ShoppingCart,
  TrendingUp,
  Zap,
  WalletCards,
  ArrowRight,
  Check,
  ChevronRight,
  Code,
  CreditCard,
  Droplets,
  FileCheck2,
  Globe2,
  HandCoins,
  Languages,
  LayoutList,
  Link2,
  Lock,
  Megaphone,
  MonitorSmartphone,
  Palette,
  Plus,
  PartyPopper,
  PiggyBank,
  QrCode,
  Repeat,
  Smartphone,
  Sparkles,
  Target,
  type LucideIcon,
} from 'lucide-react';
import { useModal } from '../context/ModalContext.tsx';
import { useFormat, useT, useTx } from '../i18n/index.tsx';
import { CONTAINER } from '../components/product/ProductKit.tsx';
import HomeLink from '../components/home/HomeLink.tsx';
import { APP_SIGNUP_URL, NEW_TAB } from '../data/links.ts';
import multiCauseList from '../assets/donation-forms/multi-cause-list.png';
import multiCauseCart from '../assets/donation-forms/multi-cause-cart.png';
import multiCauseCartCheckout from '../assets/donation-forms/multi-cause-cart-checkout.png';
import singleCauseCheckout from '../assets/donation-forms/single-cause-checkout.png';
import singleCauseAmounts from '../assets/donation-forms/single-cause-amounts.png';
import stepCheckout from '../assets/donation-forms/step-2-checkout.png';
import stepThankYou from '../assets/donation-forms/step-3-thank-you.png';

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

/** Colours the visitor can try in the interactive preview. */
const SWATCHES = [
  { key: 'teal', hex: '#00807f' },
  { key: 'navy', hex: '#0b1f4d' },
  { key: 'coral', hex: '#e8505b' },
  { key: 'violet', hex: '#6d4ae0' },
] as const;

const PREVIEW_AMOUNTS = [10, 25, 50, 100];

const HEX_RE = /^#[0-9a-f]{6}$/i;
const hexToRgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
/** Relative luminance (WCAG) of a #rrggbb colour, 0 (black) to 1 (white). */
function luminance(hex: string) {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
/** Darken a #rrggbb colour by mixing it with black (amount 0..1). */
function shade(hex: string, amount: number) {
  return '#' + hexToRgb(hex).map((v) => Math.round(v * (1 - amount)).toString(16).padStart(2, '0')).join('');
}

const OPTION_ICONS: LucideIcon[] = [Palette, Sparkles, Repeat, Languages, FileCheck2, Globe2];

const SHARE_ITEMS: { key: string; Icon: LucideIcon }[] = [
  { key: 'embed', Icon: Code },
  { key: 'page', Icon: MonitorSmartphone },
  { key: 'qr', Icon: QrCode },
  { key: 'link', Icon: Link2 },
];

const PAYMENT_METHODS = ['SEPA Direct Debit', 'Card', 'PayPal', 'Apple Pay', 'Google Pay', 'iDEAL', 'Bancontact', 'EPS'];

/* ------------------------------------------------------------------ */
/* Shared bits                                                         */
/* ------------------------------------------------------------------ */

function SignupButton({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <a href={APP_SIGNUP_URL} {...NEW_TAB} className={`hv-btn hv-btn-primary ${className}`}>
      {children}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </a>
  );
}

function SectionHeading({ id, eyebrow, title, body, align = 'center' }: { id: string; eyebrow: string; title: string; body?: string; align?: 'center' | 'left' }) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-xl'}>
      <p className="text-xs font-bold uppercase tracking-wider text-brand-700">{eyebrow}</p>
      <h2 id={id} className="mt-3 text-3xl font-extrabold leading-[1.08] text-navy-950 sm:text-[2.6rem]">
        {title}
      </h2>
      {body && <p className="mt-4 text-lg leading-relaxed text-neutral-600">{body}</p>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Hero visual: the donor journey in three real screens                */
/* ------------------------------------------------------------------ */

/** A full-width screenshot in a scrollable panel, with a hint that fades once the end is reached. */
function ScrollShot({ src, alt, label, hint, onInteract }: { src: string; alt: string; label: string; hint: string; onInteract: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [atEnd, setAtEnd] = useState(false);

  const check = () => {
    const el = ref.current;
    if (el) setAtEnd(el.scrollTop + el.clientHeight >= el.scrollHeight - 8);
  };

  return (
    <div className="relative h-full w-full motion-safe:animate-[fadeIn_0.4s_ease-out]">
      <div
        ref={ref}
        tabIndex={0}
        role="region"
        aria-label={label}
        onScroll={() => {
          check();
          onInteract();
        }}
        onWheel={onInteract}
        onTouchStart={onInteract}
        className="journey-scroll h-full w-full overflow-y-auto overscroll-contain rounded-2xl pr-1.5 focus-visible:outline-2 focus-visible:outline-brand-600"
      >
        <img src={src} alt={alt} onLoad={check} className="block w-full" />
      </div>
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        onClick={() => {
          onInteract();
          ref.current?.scrollBy({ top: ref.current.clientHeight * 0.8, behavior: 'smooth' });
        }}
        className={`absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-navy-950/90 px-3.5 py-1.5 text-xs font-semibold text-white shadow-lg backdrop-blur transition-opacity duration-300 hover:bg-navy-950 ${
          atEnd ? 'pointer-events-none opacity-0' : 'opacity-100'
        }`}
      >
        <ChevronDown className="h-3.5 w-3.5 motion-safe:animate-bounce" />
        {hint}
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 1. Hero                                                             */
/* ------------------------------------------------------------------ */

/** Icons for hero.highlights, in order: forms, checkout fields, gateways, languages, success page, design. */
const HERO_HIGHLIGHT_ICONS: LucideIcon[] = [InfinityIcon, ListChecks, WalletCards, Languages, PartyPopper, Palette];

/** "How it works" in the hero's right column: three numbered steps on a white card. */
function HeroSteps() {
  const t = useT('donationForms');
  const tx = useTx('donationForms');
  const steps = tx<{ title: string; text: string }[]>('steps.items') ?? [];

  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div aria-hidden="true" className="absolute -inset-8 -z-10 rounded-[3rem] bg-gradient-to-br from-brand-300/40 via-emerald-300/20 to-transparent blur-3xl" />
      <div className="rounded-[1.75rem] bg-white px-6 py-9 text-navy-950 shadow-[0_40px_80px_-36px_rgb(0_0_0/0.6)] ring-1 ring-white/20 sm:px-10 sm:py-11">
        <p className="text-sm font-bold uppercase tracking-[0.08em] text-brand-700">{t('steps.eyebrow')}</p>
        <h2 id="df-steps" className="mt-2 text-[1.9rem] font-extrabold leading-tight text-navy-950 sm:text-[2.2rem]">
          {t('steps.title')}
        </h2>
        <ol aria-labelledby="df-steps" className="relative mt-9 space-y-8">
          <span aria-hidden="true" className="absolute bottom-7 left-7 top-7 w-px -translate-x-1/2 bg-gradient-to-b from-brand-200 via-brand-400 to-brand-200" />
          {steps.map((s, i) => (
            <li key={s.title} className="relative flex items-start gap-5">
              <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 via-brand-600 to-navy-950 text-xl font-extrabold text-white shadow-lg shadow-brand-700/25">
                {i + 1}
              </span>
              <div className="pt-1.5">
                <h3 className="text-lg font-bold text-navy-950">{s.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-neutral-600">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function Hero() {
  const t = useT('donationForms');
  const tx = useTx('donationForms');
  const { openBookDemo } = useModal();
  const highlights = tx<{ title: string; text?: string; tags?: string[]; wide?: boolean }[]>('hero.highlights') ?? [];

  return (
    <section aria-labelledby="df-hero" className="hv-hero-bg relative isolate overflow-hidden pb-20 pt-16 text-white sm:pb-28 sm:pt-24">
      <div aria-hidden="true" className="hv-grid-dark absolute inset-0 -z-10" />
      <div className={`${CONTAINER} grid items-center gap-16 lg:grid-cols-[1fr_1.05fr] lg:gap-12`}>
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white ring-1 ring-white/20">
            <Sparkles className="h-3.5 w-3.5 text-brand-300" aria-hidden="true" />
            {t('hero.badge')}
          </span>
          <h1 id="df-hero" className="mt-6 text-[2.5rem] font-extrabold leading-[1.04] sm:text-[3.4rem]">
            {t('hero.titleLead')}{' '}
            <span className="bg-gradient-to-r from-brand-300 via-emerald-300 to-brand-200 bg-clip-text text-transparent">{t('hero.titleHighlight')}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">{t('hero.body')}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <SignupButton>{t('hero.signup')}</SignupButton>
            <button type="button" onClick={() => openBookDemo()} className="hv-btn hv-btn-ghost">
              {t('hero.demo')}
            </button>
          </div>

          <div className="mt-12 max-w-xl border-t border-white/15 pt-8">
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-brand-200">
              <Sparkles className="h-4 w-4 text-brand-300" aria-hidden="true" />
              {t('hero.highlightsLabel')}
              <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-brand-300/50 to-transparent" />
            </p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {highlights.map((h, i) => {
                const Icon = HERO_HIGHLIGHT_ICONS[i] ?? Check;
                const hasTags = Boolean(h.tags?.length);
                const wide = hasTags || Boolean(h.wide);
                return (
                  <li
                    key={h.title}
                    style={{ animationDelay: `${150 + i * 90}ms` }}
                    className={`group relative rounded-2xl bg-gradient-to-br from-white/25 via-white/[0.06] to-brand-300/30 p-px shadow-[0_18px_40px_-24px_rgb(0_0_0/0.7)] transition duration-300 hover:-translate-y-1 hover:from-brand-300/80 hover:via-white/10 hover:to-emerald-300/60 hover:shadow-[0_24px_48px_-20px_rgb(0_160_160/0.55)] motion-safe:animate-[hlRise_0.6s_ease-out_both] motion-reduce:hover:translate-y-0 ${wide ? 'sm:col-span-2' : ''}`}
                  >
                    <div className="relative flex h-full items-start gap-3.5 overflow-hidden rounded-[15px] bg-navy-950/75 px-4 py-4 backdrop-blur">
                      {/* light sweep on hover */}
                      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100 motion-reduce:hidden" />
                      {i === 0 && (
                        <InfinityIcon aria-hidden="true" className="pointer-events-none absolute -right-4 top-1/2 h-28 w-28 -translate-y-1/2 text-brand-300/10 transition-transform duration-500 group-hover:scale-110" />
                      )}
                      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-brand-600 text-white shadow-[0_8px_22px_-6px_rgb(0_160_160/0.8)] ring-1 ring-white/25 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div className={`relative min-w-0 flex-1 ${hasTags ? 'sm:flex sm:items-center sm:gap-4' : ''}`}>
                        <div className="min-w-0">
                          <p className="text-[15px] font-bold leading-snug text-white">{h.title}</p>
                          {h.text && <p className="mt-1 text-[13px] leading-snug text-white/60">{h.text}</p>}
                        </div>
                        {hasTags && (
                          <span className="mt-3 flex flex-wrap gap-1.5 sm:ml-auto sm:mt-0 sm:justify-end">
                            {h.tags!.map((tag, k) => (
                              <span
                                key={tag}
                                style={{ animationDelay: `${800 + k * 110}ms` }}
                                className="rounded-full bg-brand-300/15 px-2.5 py-1 text-[11px] font-semibold text-brand-100 ring-1 ring-brand-300/35 transition-colors hover:bg-brand-300/30 motion-safe:animate-[hlPop_0.45s_ease-out_both]"
                              >
                                {tag}
                              </span>
                            ))}
                          </span>
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        <div className="w-full lg:justify-self-end">
          <HeroSteps />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 1b. Form layouts: Multiple Cause and Single Campaign (real screens)  */
/* ------------------------------------------------------------------ */

type FlowStep = 'select' | 'amount' | 'checkout' | 'success';

/**
 * Real screenshots of Donorfit forms. Each variant (same order as layouts.<key>.variants in
 * donationForms.json) is a list of steps the donor goes through; one step shows no step strip.
 */
const LAYOUTS: { key: 'multi' | 'single'; Icon: LucideIcon; variants: { step: FlowStep; src: string; tall?: boolean }[][] }[] = [
  {
    key: 'multi',
    Icon: LayoutList,
    variants: [
      [
        { step: 'checkout', src: multiCauseList },
        { step: 'success', src: stepThankYou },
      ],
      [
        { step: 'select', src: multiCauseCart },
        { step: 'checkout', src: multiCauseCartCheckout, tall: true },
        { step: 'success', src: stepThankYou },
      ],
    ],
  },
  {
    key: 'single',
    Icon: Target,
    variants: [
      [
        { step: 'checkout', src: singleCauseCheckout },
        { step: 'success', src: stepThankYou },
      ],
      [
        { step: 'amount', src: singleCauseAmounts },
        { step: 'checkout', src: stepCheckout, tall: true },
        { step: 'success', src: stepThankYou },
      ],
    ],
  },
];

/** Icons for the benefit points under each layout variant (layouts.<key>.details[variant]), in order. */
const VARIANT_DETAIL_ICONS: Record<string, LucideIcon[]> = {
  'multi-0': [TrendingUp, LayoutList, Zap, Gift],
  'multi-1': [FolderTree, ImageIcon, ShoppingCart, ClipboardList],
  'single-0': [Target, Zap, Megaphone, QrCode],
  'single-1': [HandCoins, PiggyBank, ListChecks, TrendingUp],
};

/** Icons for the callouts beside a narrow screenshot (layouts.<key>.notes[variant]), in order. */
const VARIANT_NOTE_ICONS: Record<string, LucideIcon[]> = {
  'single-0': [Hash, Repeat, Palette, CreditCard, ListChecks, HandCoins],
};

/** One callout card beside a screenshot. */
function ShotNote({ Icon, title, text }: { Icon: LucideIcon; title: string; text: string }) {
  return (
    <li className="flex items-start gap-2.5 rounded-2xl bg-white/90 p-3 shadow-[0_16px_36px_-20px_rgb(0_24_64/0.4)] ring-1 ring-neutral-200 backdrop-blur">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-brand-700 text-white">
        <Icon className="h-4 w-4" aria-hidden="true" />
      </span>
      <span>
        <span className="block text-sm font-bold text-navy-950">{title}</span>
        <span className="mt-0.5 block text-xs leading-relaxed text-neutral-600">{text}</span>
      </span>
    </li>
  );
}

type LayoutKey = (typeof LAYOUTS)[number]['key'];

function Layouts() {
  const t = useT('donationForms');
  const tx = useTx('donationForms');
  const [layoutKey, setLayoutKey] = useState<LayoutKey>('multi');
  const [variant, setVariant] = useState(0);
  const [flowStep, setFlowStep] = useState(0);
  const layout = LAYOUTS.find((l) => l.key === layoutKey)!;
  const variants = tx<string[]>(`layouts.${layoutKey}.variants`) ?? [];
  // Optional benefit points per variant (layouts.<key>.details[i]); only some variants have them.
  const details = tx<{ title: string; text: string }[][]>(`layouts.${layoutKey}.details`) ?? [];
  // Optional callouts placed either side of a narrow screenshot (layouts.<key>.notes[variant]).
  const notes = tx<{ title: string; text: string }[][]>(`layouts.${layoutKey}.notes`)?.[variant] ?? [];
  const noteIcons = VARIANT_NOTE_ICONS[`${layoutKey}-${variant}`] ?? [];
  const flow = layout.variants[variant] ?? layout.variants[0];
  const current = flow[flowStep] ?? flow[0];

  const pickLayout = (k: LayoutKey) => {
    setLayoutKey(k);
    setVariant(0);
    setFlowStep(0);
  };
  const pickVariant = (i: number) => {
    setVariant(i);
    setFlowStep(0);
  };

  return (
    <section id="layouts" aria-labelledby="df-layouts" className="scroll-mt-24 bg-white pt-20 sm:pt-28">
      <div className={CONTAINER}>
        <SectionHeading id="df-layouts" eyebrow={t('layouts.eyebrow')} title={t('layouts.title')} body={t('layouts.body')} />
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {[
            { Icon: Palette, key: 'custom' },
            { Icon: Smartphone, key: 'mobile' },
          ].map(({ Icon, key }) => (
            <span key={key} className="inline-flex items-center gap-1.5 rounded-full bg-navy-950 px-3.5 py-1.5 text-xs font-semibold text-white">
              <Icon className="h-3.5 w-3.5 text-brand-300" aria-hidden="true" />
              {t(`layouts.badges.${key}`)}
            </span>
          ))}
        </div>

        {/* layout switcher */}
        <div role="group" aria-label={t('layouts.eyebrow')} className="mx-auto mt-12 grid max-w-3xl gap-4 sm:grid-cols-2">
          {LAYOUTS.map(({ key, Icon }) => {
            const on = key === layoutKey;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={on}
                onClick={() => pickLayout(key)}
                className={`flex items-start gap-4 rounded-[1.5rem] p-5 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 ${
                  on
                    ? 'bg-navy-950 text-white shadow-[0_24px_50px_-24px_rgb(0_24_64/0.7)]'
                    : 'bg-soft text-navy-950 ring-1 ring-neutral-200 hover:-translate-y-0.5 hover:ring-brand-300'
                }`}
              >
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
                    on ? 'bg-gradient-to-br from-emerald-400 to-brand-600 text-white' : 'bg-white text-brand-700 ring-1 ring-brand-100'
                  }`}
                >
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-lg font-extrabold">{t(`layouts.${key}.name`)}</span>
                  <span className={`mt-1 block text-sm leading-relaxed ${on ? 'text-white/70' : 'text-neutral-600'}`}>{t(`layouts.${key}.tagline`)}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* variant picker: one tab per form variant of the chosen layout */}
        <div role="group" aria-label={t('layouts.variantsLabel')} className="mx-auto mt-10 grid max-w-4xl gap-3 sm:grid-cols-2">
          {variants.map((v, i) => {
            const on = i === variant;
            return (
              <button
                key={v}
                type="button"
                aria-pressed={on}
                onClick={() => pickVariant(i)}
                className={`flex items-center gap-3.5 rounded-2xl p-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 ${
                  on ? 'bg-white shadow-[0_20px_40px_-24px_rgb(0_24_64/0.45)] ring-2 ring-brand-500' : 'bg-white ring-1 ring-neutral-200 hover:-translate-y-0.5 hover:ring-brand-300'
                }`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-extrabold ${
                    on ? 'bg-gradient-to-br from-emerald-500 to-brand-700 text-white' : 'bg-brand-50 text-brand-700 ring-1 ring-brand-100'
                  }`}
                >
                  {String.fromCharCode(97 + i)}
                </span>
                <span className={`text-[15px] font-semibold leading-snug ${on ? 'text-navy-950' : 'text-neutral-600'}`}>{v}</span>
              </button>
            );
          })}
        </div>

        {/* features of the chosen variant + real screenshot */}
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-12">
          <div
            key={`${layoutKey}-${variant}`}
            className="overflow-hidden rounded-[1.75rem] bg-white shadow-[0_20px_40px_-24px_rgb(0_24_64/0.35)] ring-1 ring-brand-100 motion-safe:animate-[fadeIn_0.35s_ease-out] lg:sticky lg:top-28"
          >
            <div className="bg-navy-950 px-5 py-5 text-white">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-300">
                <layout.Icon className="h-4 w-4" aria-hidden="true" />
                {t(`layouts.${layoutKey}.name`)} · {String.fromCharCode(97 + variant)}
              </p>
              <p className="mt-2 text-lg font-extrabold leading-snug">{variants[variant]}</p>
            </div>
            <ul className="space-y-1 bg-gradient-to-br from-brand-50/70 via-white to-emerald-50/50 p-3">
              {(details[variant] ?? []).map((d, j) => {
                const Icon = VARIANT_DETAIL_ICONS[`${layoutKey}-${variant}`]?.[j] ?? Check;
                return (
                  <li key={d.title} className="flex items-start gap-3 rounded-xl px-2.5 py-2.5">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-brand-700 text-white">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-[15px] font-bold text-navy-950">{d.title}</span>
                      <span className="mt-0.5 block text-sm leading-relaxed text-neutral-600">{d.text}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <figure className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 -z-10 rounded-[3rem] bg-[radial-gradient(60%_60%_at_70%_20%,rgb(0_160_160/0.18),transparent_70%),radial-gradient(50%_50%_at_10%_90%,rgb(16_185_129/0.14),transparent_70%)]"
            />
            <div className="overflow-hidden rounded-[1.75rem] bg-white shadow-[0_40px_80px_-40px_rgb(0_24_64/0.5)] ring-1 ring-navy-950/5">
              <div aria-hidden="true" className="flex items-center gap-3 border-b border-neutral-100 bg-neutral-50/80 px-5 py-3">
                <span className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
                </span>
                <span className="truncate text-xs font-medium text-neutral-400">
                  {t(`layouts.${layoutKey}.name`)} · {String.fromCharCode(97 + variant)}
                </span>
              </div>
              {flow.length > 1 && (
                <div role="group" aria-label={t('layouts.stepsLabel')} className="flex flex-wrap items-center justify-center gap-1.5 border-b border-neutral-100 bg-white px-4 py-3 sm:gap-2.5 sm:px-5">
                  {flow.map((s, i) => {
                    const on = i === flowStep;
                    const done = i < flowStep;
                    return (
                      <React.Fragment key={s.step}>
                        {i > 0 && <ChevronRight className="h-4 w-4 shrink-0 text-neutral-300" aria-hidden="true" />}
                        <button
                          type="button"
                          aria-pressed={on}
                          onClick={() => setFlowStep(i)}
                          className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 ${
                            on ? 'bg-navy-950 text-white shadow-sm' : 'bg-soft text-neutral-600 ring-1 ring-neutral-200 hover:text-navy-950 hover:ring-brand-300'
                          }`}
                        >
                          <span
                            className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold ${
                              on || done ? 'bg-gradient-to-br from-emerald-400 to-brand-600 text-white' : 'bg-white text-neutral-500 ring-1 ring-neutral-200'
                            }`}
                          >
                            {done ? <Check className="h-3 w-3" aria-hidden="true" /> : i + 1}
                          </span>
                          {t(`layouts.steps.${s.step}`)}
                        </button>
                      </React.Fragment>
                    );
                  })}
                </div>
              )}
              <div className="flex min-h-[22rem] items-center justify-center bg-gradient-to-br from-soft via-white to-brand-50/50 p-3 sm:p-5">
                {current.tall ? (
                  <div className="h-[30rem] w-full max-w-3xl sm:h-[40rem]">
                    <ScrollShot
                      key={current.src}
                      src={current.src}
                      alt={`${t(`layouts.${layoutKey}.name`)}: ${variants[variant] ?? ''} (${t(`layouts.steps.${current.step}`)})`}
                      label={t('hero.journey.scrollLabel')}
                      hint={t('hero.journey.scrollHint')}
                      onInteract={() => {}}
                    />
                  </div>
                ) : notes.length && flowStep === 0 ? (
                  <div className="grid w-full items-center gap-5 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-4">
                    <ul className="order-2 grid gap-3 sm:grid-cols-2 lg:order-none lg:grid-cols-1 lg:gap-5">
                      {notes.slice(0, Math.ceil(notes.length / 2)).map((n, j) => (
                        <ShotNote key={n.title} Icon={noteIcons[j] ?? Check} title={n.title} text={n.text} />
                      ))}
                    </ul>
                    <div className="order-1 flex justify-center lg:order-none">
                      <img
                        key={current.src + current.step}
                        src={current.src}
                        alt={`${t(`layouts.${layoutKey}.name`)}: ${variants[variant] ?? ''} (${t(`layouts.steps.${current.step}`)})`}
                        loading="lazy"
                        className="h-auto w-auto max-w-full rounded-xl sm:max-w-[22rem] lg:max-w-[19rem] xl:max-w-[21rem] shadow-[0_20px_40px_-20px_rgb(0_24_64/0.35)] ring-1 ring-neutral-200 motion-safe:animate-[fadeIn_0.35s_ease-out]"
                      />
                    </div>
                    <ul className="order-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 lg:gap-5">
                      {notes.slice(Math.ceil(notes.length / 2)).map((n, j) => (
                        <ShotNote key={n.title} Icon={noteIcons[j + Math.ceil(notes.length / 2)] ?? Check} title={n.title} text={n.text} />
                      ))}
                    </ul>
                  </div>
                ) : (
                  <img
                    key={current.src + current.step}
                    src={current.src}
                    alt={`${t(`layouts.${layoutKey}.name`)}: ${variants[variant] ?? ''} (${t(`layouts.steps.${current.step}`)})`}
                    loading="lazy"
                    className="h-auto w-auto max-w-full rounded-xl shadow-[0_20px_40px_-20px_rgb(0_24_64/0.35)] ring-1 ring-neutral-200 motion-safe:animate-[fadeIn_0.35s_ease-out]"
                  />
                )}
              </div>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Interactive customisation demo                                   */
/* ------------------------------------------------------------------ */

function Customise() {
  const t = useT('donationForms');
  const tx = useTx('donationForms');
  const { eur } = useFormat();
  const [colour, setColour] = useState<(typeof SWATCHES)[number]['key'] | 'custom'>('teal');
  const [customHex, setCustomHex] = useState('#f59e0b');
  const [hexDraft, setHexDraft] = useState<string>(SWATCHES[0].hex);
  const [monthly, setMonthly] = useState(false);
  const [amount, setAmount] = useState(25);
  const accent = colour === 'custom' ? customHex : SWATCHES.find((s) => s.key === colour)!.hex;
  // Keep text readable whatever colour is picked: dark text on light colours, a darker tone for text on white.
  const light = luminance(accent) > 0.45;
  const onAccent = light ? '#001840' : '#ffffff';
  const accentInk = luminance(accent) > 0.25 ? shade(accent, 0.45) : accent;
  const pickCustom = (hex: string) => {
    setHexDraft(hex);
    if (HEX_RE.test(hex)) {
      setCustomHex(hex.toLowerCase());
      setColour('custom');
    }
  };
  const options = tx<{ title: string; text: string }[]>('customise.options') ?? [];

  return (
    <section aria-labelledby="df-custom" className="bg-white py-20 sm:py-28">
      <div className={`${CONTAINER} grid items-center gap-14 lg:grid-cols-2 lg:gap-20`}>
        <div>
          <SectionHeading id="df-custom" eyebrow={t('customise.eyebrow')} title={t('customise.title')} body={t('customise.body')} align="left" />

          {/* controls */}
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <fieldset>
              <legend className="text-sm font-bold text-navy-950">{t('customise.colourLabel')}</legend>
              <div className="mt-3 flex gap-3">
                {SWATCHES.map((s) => (
                  <button
                    key={s.key}
                    type="button"
                    aria-pressed={colour === s.key}
                    aria-label={t(`customise.colours.${s.key}`)}
                    title={t(`customise.colours.${s.key}`)}
                    onClick={() => {
                      setColour(s.key);
                      setHexDraft(s.hex);
                    }}
                    style={{ backgroundColor: s.hex }}
                    className={`h-10 w-10 rounded-full transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 motion-reduce:transition-none ${
                      colour === s.key ? 'ring-4 ring-offset-2 ring-neutral-300' : ''
                    }`}
                  >
                    {colour === s.key && <Check className="mx-auto h-5 w-5 text-white" aria-hidden="true" />}
                  </button>
                ))}
                {/* any colour: native colour picker behind a rainbow swatch */}
                <label
                  title={t('customise.colours.custom')}
                  className={`relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[conic-gradient(from_0deg,#ef4444,#f59e0b,#eab308,#22c55e,#06b6d4,#3b82f6,#8b5cf6,#ec4899,#ef4444)] transition-transform hover:scale-110 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand-600 motion-reduce:transition-none ${
                    colour === 'custom' ? 'ring-4 ring-offset-2 ring-neutral-300' : ''
                  }`}
                >
                  <input
                    type="color"
                    value={customHex}
                    aria-label={t('customise.colours.custom')}
                    onClick={() => {
                      setColour('custom');
                      setHexDraft(customHex);
                    }}
                    onChange={(e) => pickCustom(e.target.value)}
                    className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none flex h-6 w-6 items-center justify-center rounded-full ring-2 ring-white"
                    style={{ backgroundColor: colour === 'custom' ? customHex : '#ffffff' }}
                  >
                    {colour === 'custom' ? (
                      <Check className="h-3.5 w-3.5" style={{ color: luminance(customHex) > 0.45 ? '#001840' : '#ffffff' }} />
                    ) : (
                      <Plus className="h-3.5 w-3.5 text-neutral-700" />
                    )}
                  </span>
                </label>
              </div>
              <label className="mt-3 flex w-fit items-center gap-2 rounded-lg bg-soft px-2.5 py-1.5 ring-1 ring-neutral-200 focus-within:ring-brand-500">
                <span aria-hidden="true" className="h-4 w-4 rounded-full ring-1 ring-black/10" style={{ backgroundColor: accent }} />
                <span className="text-xs font-semibold text-neutral-500">{t('customise.hexLabel')}</span>
                <input
                  type="text"
                  inputMode="text"
                  spellCheck={false}
                  maxLength={7}
                  value={hexDraft}
                  onBlur={() => setHexDraft(accent)}
                  onChange={(e) => pickCustom(e.target.value.startsWith('#') ? e.target.value : `#${e.target.value}`)}
                  className="w-[4.5rem] bg-transparent font-mono text-xs font-semibold uppercase text-navy-950 outline-none"
                />
              </label>
            </fieldset>
            <fieldset>
              <legend className="text-sm font-bold text-navy-950">{t('customise.frequencyLabel')}</legend>
              <div className="mt-3 inline-grid grid-cols-2 rounded-xl bg-soft p-1 text-sm font-semibold ring-1 ring-neutral-200">
                {[false, true].map((m) => (
                  <button
                    key={String(m)}
                    type="button"
                    aria-pressed={monthly === m}
                    onClick={() => setMonthly(m)}
                    className={`rounded-lg px-4 py-2 transition-colors focus-visible:outline-2 focus-visible:outline-brand-600 ${monthly === m ? 'bg-white text-navy-950 shadow-sm' : 'text-neutral-500'}`}
                  >
                    {m ? t('customise.monthly') : t('customise.oneTime')}
                  </button>
                ))}
              </div>
            </fieldset>
          </div>

          {/* what can be customised */}
          <ul className="mt-10 grid gap-x-6 gap-y-5 sm:grid-cols-2">
            {options.map((o, i) => {
              const Icon = OPTION_ICONS[i] ?? Check;
              return (
                <li key={o.title} className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-navy-950">{o.title}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-neutral-600">{o.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* live preview */}
        <figure aria-label={t('customise.preview.label')} className="relative mx-auto w-full max-w-md">
          <div
            aria-hidden="true"
            className="absolute -inset-8 -z-10 rounded-[3rem] opacity-30 blur-3xl transition-colors duration-500"
            style={{ background: `radial-gradient(closest-side, ${accent}, transparent)` }}
          />
          <div className="overflow-hidden rounded-3xl bg-white shadow-[0_40px_80px_-36px_rgb(0_24_64/0.45)] ring-1 ring-neutral-200">
            <div className="relative h-28 overflow-hidden p-5 transition-colors duration-500" style={{ backgroundColor: accent }}>
              <svg aria-hidden="true" className="absolute inset-0 h-full w-full opacity-30" viewBox="0 0 400 112" preserveAspectRatio="none">
                <path d="M0 80 C 80 40, 140 110, 220 70 S 360 30, 400 60 L400 112 L0 112 Z" fill="white" fillOpacity="0.4" />
              </svg>
              <div className="relative flex h-full items-end gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/95 shadow-md" style={{ color: accentInk }}>
                  <Droplets className="h-5 w-5" aria-hidden="true" />
                </span>
                <div style={{ color: onAccent }}>
                  <p className="text-[11px] font-medium opacity-80">{t('customise.preview.organisation')}</p>
                  <p className="text-base font-bold">{t('customise.preview.campaign')}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4 p-5 sm:p-6">
              <div className="grid grid-cols-2 rounded-xl bg-neutral-100 p-1 text-sm font-semibold">
                {[false, true].map((m) => (
                  <span key={String(m)} className={`rounded-lg py-2 text-center transition-all ${monthly === m ? 'bg-white text-navy-950 shadow-sm' : 'text-neutral-500'}`}>
                    {m ? t('customise.monthly') : t('customise.oneTime')}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-4 gap-2">
                {PREVIEW_AMOUNTS.map((a) => {
                  const on = a === amount;
                  return (
                    <button
                      key={a}
                      type="button"
                      onClick={() => setAmount(a)}
                      aria-pressed={on}
                      className="rounded-xl border py-2.5 text-center text-sm font-bold tabular-nums transition-all focus-visible:outline-2 focus-visible:outline-brand-600"
                      style={on ? { borderColor: accent, color: accentInk, backgroundColor: `${accent}14`, boxShadow: `0 0 0 3px ${accent}26` } : { borderColor: '#e5e5e5', color: '#404040' }}
                    >
                      {eur(a)}
                    </button>
                  );
                })}
              </div>
              <p className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold" style={{ color: accentInk, backgroundColor: `${accent}12` }}>
                <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {t('customise.preview.impact', { amount: eur(amount) })}
              </p>

              <span
                className="flex w-full items-center justify-center rounded-xl py-3.5 text-sm font-bold shadow-lg transition-colors duration-500"
                style={{ backgroundColor: accent, color: onAccent, boxShadow: `0 14px 30px -14px ${accent}` }}
              >
                {monthly ? t('customise.preview.donateMonthly', { amount: eur(amount) }) : t('customise.preview.donate', { amount: eur(amount) })}
              </span>
              <p className="flex items-center justify-center gap-1.5 text-[11px] text-neutral-500">
                <Lock className="h-3 w-3" aria-hidden="true" /> {t('customise.preview.secure')}
              </p>
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Share anywhere                                                   */
/* ------------------------------------------------------------------ */

function Share() {
  const t = useT('donationForms');
  return (
    <section aria-labelledby="df-share" className="bg-soft py-20 sm:py-28">
      <div className={CONTAINER}>
        <SectionHeading id="df-share" eyebrow={t('share.eyebrow')} title={t('share.title')} />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SHARE_ITEMS.map(({ key, Icon }) => (
            <li
              key={key}
              className="group rounded-[1.5rem] bg-white p-6 ring-1 ring-neutral-200 transition-all hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgb(0_24_64/0.45)] hover:ring-brand-300 motion-reduce:transition-none"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-950 text-brand-300 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-bold text-navy-950">{t(`share.items.${key}.title`)}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-neutral-600">{t(`share.items.${key}.text`)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function DonationFormsPage() {
  const t = useT('donationForms');
  const { openBookDemo } = useModal();

  return (
    <div className="home-v2 overflow-x-clip bg-white">
      <Hero />
      <Layouts />
      <Customise />
      <Share />

      {/* Final CTA */}
      <section aria-labelledby="df-cta" className="px-4 pb-20 sm:px-6 sm:pb-24 lg:px-8">
        <div className="hv-hero-bg relative mx-auto max-w-6xl overflow-hidden rounded-[2.25rem] px-6 py-16 text-white sm:px-14 sm:py-20">
          <div aria-hidden="true" className="hv-grid-dark absolute inset-0" />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <h2 id="df-cta" className="text-3xl font-extrabold leading-[1.05] sm:text-5xl">
                {t('cta.title')}
              </h2>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/70">{t('cta.body')}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
              <SignupButton>{t('cta.signup')}</SignupButton>
              <button type="button" onClick={() => openBookDemo()} className="hv-btn hv-btn-ghost">
                {t('cta.demo')}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
