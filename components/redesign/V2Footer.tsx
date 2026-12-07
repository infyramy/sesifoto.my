import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { redesignCopy } from './redesignCopy';
import { V2Reveal } from './V2Reveal';
import { ArrowRightIcon, ArrowUpRightIcon } from './Icons';

export const V2Footer: React.FC = () => {
  const { language, setLanguage } = useLanguage();
  const sectionCopy = redesignCopy[language];
  const copy = sectionCopy.footer;
  const [studioInput, setStudioInput] = useState('');

  const cleanedSlug = studioInput
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
  const previewSlug = cleanedSlug || copy.linkPlaceholder;
  const registerUrl = cleanedSlug
    ? `https://office.sesifoto.my/register?studio=${encodeURIComponent(cleanedSlug)}`
    : 'https://office.sesifoto.my/register';
  const headingLines = copy.ctaHeading.split('\n');

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="sf-redesign-footer-bg text-[#F4F4F5]">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="h-px w-full bg-white/[0.08]" aria-hidden="true" />

        {/* Architectural Closing CTA + Unified Studio Handle Bar */}
        <V2Reveal>
          <div className="relative isolate my-12 grid grid-cols-1 items-end gap-8 overflow-hidden rounded-3xl border border-white/[0.1] bg-[#111114] px-5 py-8 shadow-[0_32px_100px_-60px_rgba(234,88,12,0.55)] sm:my-16 sm:px-9 sm:py-10 md:my-20 md:px-12 md:py-14 lg:grid-cols-12 lg:gap-12">
            <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-28 -z-10 h-80 w-80 rounded-full bg-[#C2410C]/[0.12] blur-3xl" />
            <div className="relative lg:col-span-6">
              <p className="mb-4 font-mono-v2 text-[10px] uppercase tracking-[0.2em] text-[#FF8A5C] sm:text-xs">
                {language === 'bm' ? 'Self booking sesifoto' : 'sesifoto self booking'}
              </p>
              <h2 className="text-[32px] font-semibold leading-[1.08] tracking-[-0.04em] text-white sm:text-5xl sm:leading-[1.04]">
                {headingLines.map((line, idx) => (
                  <span key={idx} className="block">
                    {line}
                  </span>
                ))}
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                {copy.ctaSub}
              </p>
            </div>

            <div className="relative lg:col-span-6 lg:pb-1">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  window.open(registerUrl, '_blank', 'noopener,noreferrer');
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 px-1 pb-2.5 text-xs">
                  <label htmlFor="v2-footer-studio-input" className="font-medium text-[#A1A1AA]">
                    {copy.linkPrompt}
                  </label>
                  <span className="truncate font-mono-v2 text-[#8E8E98]">
                    {previewSlug}.sesifoto.my
                  </span>
                </div>

                <div className="flex flex-col gap-2 rounded-2xl border border-white/[0.12] bg-[#0B0B0D] p-1.5 transition-colors focus-within:border-[#EA580C]/70 sm:flex-row sm:items-center sm:rounded-full">
                  <div className="flex flex-1 items-center px-3.5 py-2 sm:py-0">
                    <input
                      id="v2-footer-studio-input"
                      type="text"
                      value={studioInput}
                      onChange={(e) => setStudioInput(e.target.value)}
                      placeholder={copy.linkPlaceholder}
                      autoComplete="off"
                      spellCheck={false}
                      className="w-full min-w-0 bg-transparent font-mono-v2 text-sm text-white placeholder:text-[#52525B] focus:outline-none"
                    />
                    <span className="shrink-0 select-none font-mono-v2 text-sm text-[#8E8E98]">
                      .sesifoto.my
                    </span>
                  </div>

                  <a
                    href={registerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group sf-btn-primary inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#C2410C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#A93709] sm:rounded-full"
                  >
                    <span>{copy.ctaBtn}</span>
                    <ArrowRightIcon size={15} className="sf-arrow-right" />
                  </a>
                </div>

                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-[#8E8E98]">
                  <span>{copy.linkHelper}</span>
                  <a
                    href="https://studio-demo.sesifoto.my"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 font-medium text-[#D4D4D8] transition-colors hover:text-white"
                  >
                    <span>{copy.demoBtn}</span>
                    <ArrowUpRightIcon size={12} className="sf-arrow-diag" />
                  </a>
                </div>
              </form>
            </div>
          </div>
        </V2Reveal>

        <div className="h-px w-full bg-white/[0.08]" aria-hidden="true" />

        {/* Editorial Navigation Grid */}
        <div className="grid grid-cols-2 gap-10 py-14 sm:grid-cols-12">
          <div className="col-span-2 sm:col-span-5">
            <Link to="/" className="inline-flex items-center">
              <img
                src="/img/sesifoto-logo-dark.webp"
                alt="Sesifoto"
                width={108}
                height={27}
                className="h-6 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 max-w-[260px] text-sm leading-relaxed text-[#8E8E98]">
              {copy.tagline}
            </p>
          </div>

          <div className="col-span-1 sm:col-span-2">
            <p className="text-xs font-medium text-[#8E8E98]">{copy.productCol}</p>
            <ul className="mt-4 space-y-2.5">
              {sectionCopy.nav.links.map((item) => (
                <li key={item.id}>
                  <a
                    href={`/#${item.id}`}
                    onClick={(e) => {
                      if (window.location.pathname === '/') {
                        e.preventDefault();
                        scrollTo(item.id);
                      }
                    }}
                    className="text-sm text-[#D4D4D8] transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 sm:col-span-2">
            <p className="text-xs font-medium text-[#8E8E98]">{copy.companyCol}</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link
                  to="/directory"
                  className="text-sm text-[#D4D4D8] transition-colors hover:text-white"
                >
                  {copy.directoryLink}
                </Link>
              </li>
              <li>
                <Link
                  to="/news"
                  className="text-sm text-[#D4D4D8] transition-colors hover:text-white"
                >
                  {copy.newsLink}
                </Link>
              </li>
              <li>
                <Link
                  to="/classic"
                  className="text-sm text-[#D4D4D8] transition-colors hover:text-white"
                >
                  {copy.classicLink}
                </Link>
              </li>
              <li>
                <a
                  href="https://studio-demo.sesifoto.my"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-[#D4D4D8] transition-colors hover:text-white"
                >
                  <span>{copy.demoBtn}</span>
                  <ArrowUpRightIcon size={12} />
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-3">
            <p className="text-xs font-medium text-[#8E8E98]">{copy.supportCol}</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href="https://office.sesifoto.my/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#D4D4D8] transition-colors hover:text-white"
                >
                  {sectionCopy.nav.signIn}
                </a>
              </li>
              <li>
                <a
                  href="https://wa.link/rxj90f"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#D4D4D8] transition-colors hover:text-white"
                >
                  {copy.supportLink}
                </a>
              </li>
              <li>
                <a
                  href="https://office.sesifoto.my/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#D4D4D8] transition-colors hover:text-white"
                >
                  {copy.privacyLink}
                </a>
              </li>
              <li>
                <a
                  href="https://office.sesifoto.my/terms-of-service"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#D4D4D8] transition-colors hover:text-white"
                >
                  {copy.termsLink}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] py-7 text-xs text-[#8E8E98]">
          <span>© {new Date().getFullYear()} {copy.rights}</span>

          <div className="flex items-center gap-5">
            <div
              role="group"
              aria-label="Footer language switcher"
              className="flex items-center gap-2"
            >
              {(['bm', 'en'] as const).map((code) => {
                const selected = language === code;
                return (
                  <button
                    key={code}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setLanguage(code)}
                    className={`uppercase transition-colors ${
                      selected ? 'font-medium text-white' : 'text-[#8E8E98] hover:text-[#D4D4D8]'
                    }`}
                  >
                    {code}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => scrollTo('v2-top')}
              className="text-xs font-medium text-[#8E8E98] transition-colors hover:text-white"
            >
              {copy.backToTop}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
