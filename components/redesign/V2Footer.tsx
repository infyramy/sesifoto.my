import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { getWhatsAppSupportUrl } from '../../utils/whatsapp';
import { redesignCopy } from './redesignCopy';
import { V2Reveal } from './V2Reveal';
import { ArrowRightIcon, ArrowUpRightIcon } from './Icons';

export const V2Footer: React.FC = () => {
  const { language, setLanguage } = useLanguage();
  const location = useLocation();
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
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (id === 'v2-top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="sf-redesign-footer-bg text-[#F4F4F5]">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="h-px w-full bg-white/[0.08]" aria-hidden="true" />

        {/* Architectural Closing CTA + Unified Studio Handle Bar */}
        <V2Reveal>
          <div className="my-12 grid grid-cols-1 items-end gap-8 rounded-2xl border border-white/[0.09] bg-[#111114] px-5 py-8 sm:my-16 sm:px-9 sm:py-10 md:my-20 md:px-12 md:py-14 lg:grid-cols-12 lg:gap-12">
            <div className="relative lg:col-span-6">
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
                      autoCapitalize="none"
                      autoCorrect="off"
                      spellCheck={false}
                      className="w-full min-w-0 bg-transparent font-mono-v2 text-base text-white placeholder:text-[#52525B] focus:outline-none sm:text-sm"
                    />
                    <span className="shrink-0 select-none font-mono-v2 text-base text-[#8E8E98] sm:text-sm">
                      .sesifoto.my
                    </span>
                  </div>

                  <a
                    href={registerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group sf-btn-primary inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#C2410C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#A93709] sm:min-h-0 sm:rounded-full"
                  >
                    <span>{copy.ctaBtn}</span>
                    <ArrowRightIcon size={15} className="sf-arrow-right" />
                  </a>
                </div>

                <p className="mt-3 px-1 text-xs text-[#8E8E98]">
                  {copy.linkHelper}
                </p>
              </form>
            </div>
          </div>
        </V2Reveal>

        <div className="h-px w-full bg-white/[0.08]" aria-hidden="true" />

        {/* Editorial Navigation Grid */}
        <div className="grid grid-cols-2 gap-8 py-10 sm:grid-cols-12 sm:gap-10 sm:py-14">
          <div className="col-span-2 sm:col-span-5">
            <Link
              to="/"
              onClick={(e) => {
                if (location.pathname === '/') {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              className="inline-flex items-center"
            >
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
                  <Link
                    to={`/#${item.id}`}
                    onClick={(e) => {
                      if (location.pathname === '/') {
                        e.preventDefault();
                        scrollTo(item.id);
                      }
                    }}
                    className="text-sm text-[#D4D4D8] transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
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
                  href={getWhatsAppSupportUrl(language, 'support')}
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

          <div className="flex items-center gap-2">
            <div
              role="group"
              aria-label="Footer language switcher"
              className="flex items-center gap-1"
            >
              {(['bm', 'en'] as const).map((code) => {
                const selected = language === code;
                return (
                  <button
                    key={code}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setLanguage(code)}
                    className={`inline-flex min-h-[40px] items-center rounded-md px-2.5 uppercase transition-colors ${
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
              className="inline-flex min-h-[40px] items-center rounded-md px-2.5 text-xs font-medium text-[#8E8E98] transition-colors hover:text-white"
            >
              {copy.backToTop}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
