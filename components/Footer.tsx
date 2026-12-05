import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTranslations } from '../translations';
import { useTheme } from '../contexts/ThemeContext';

interface FooterProps {
  hideCtaBanner?: boolean;
}

const Footer: React.FC<FooterProps> = ({ hideCtaBanner = false }) => {
  const { isChanging } = useLanguage();
  const t = useTranslations();
  const { theme } = useTheme();
  const year = new Date().getFullYear();

  return (
    <footer className={`relative overflow-hidden border-t border-slate-200 dark:border-white/5 bg-gradient-to-b from-slate-50 via-white to-white dark:from-studio-black dark:via-studio-black dark:to-[#050505] ${hideCtaBanner ? 'pt-16 md:pt-20' : 'pt-10 sm:pt-14 md:pt-20'} pb-10 transition-colors duration-500`}>
      {/* PRE-FOOTER CTA CARD */}
      {!hideCtaBanner && (
        <div className="relative z-10 mb-12 px-4 sm:mb-14 sm:px-6 md:mb-20">
          <div className="mx-auto max-w-5xl">
            <div className="rounded-[1.75rem] border border-slate-200/80 bg-white px-6 py-12 text-center shadow-sm dark:border-white/10 dark:bg-[#141416] sm:px-10 sm:py-16">
              <p className="text-xs font-medium tracking-wide text-orange-400/90">
                {t.footer.ctaBanner.badge}
              </p>

              <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-slate-950 dark:text-white sm:text-4xl md:text-5xl">
                {t.footer.ctaBanner.titleLine1}
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400 md:text-lg">
                {t.footer.ctaBanner.titleLine2}
              </p>

              <div className="mt-8 flex justify-center">
                <a
                  href="https://office.sesifoto.my/register"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#C2410C] px-7 py-3.5 text-base font-semibold text-white transition-colors duration-300 hover:bg-[#9A3412] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-500"
                >
                  <span>{t.footer.ctaBanner.primaryCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className={`relative z-10 max-w-7xl mx-auto px-6 transition-all duration-500 ${isChanging ? 'opacity-0 blur-sm' : 'opacity-100 blur-0'}`}>
        <div className="flex flex-col items-center text-center">

          {/* Logo & Tagline */}
          <div className="flex flex-col items-center gap-4 mb-8">
            <a href="#" className="flex items-center gap-3">
              <div className="h-10 flex items-center justify-center">
                <img
                  src={theme === 'dark' ? "/img/sesifoto-logo-dark.webp" : "/img/sesifoto-logo-light.webp"}
                  alt="SesiFoto Logo"
                  width={160}
                  height={40}
                  className="h-full w-auto object-contain"
                />
              </div>
            </a>
            <p className="text-slate-600 dark:text-slate-500 text-base font-medium max-w-lg">
              {t.footer.taglineLine1}
            </p>
          </div>



          {/* Footer Links */}
          <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-3 mb-6 text-sm font-medium">
            <a href="https://office.sesifoto.my/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors">
              {t.footer.links.privacy}
            </a>
            <div className="hidden sm:block w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700"></div>
            <a href="https://office.sesifoto.my/terms-of-service" target="_blank" rel="noopener noreferrer" className="text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors">
              {t.footer.links.terms}
            </a>
          </div>

          {/* Copyright & Builder Info */}
          <div className="border-t border-slate-200 dark:border-white/5 pt-8 w-full flex flex-col items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <p>© {year} SesiFoto by Infyra Ventures. {t.footer.rights}</p>
            <p className="text-xs text-slate-500">SSM 202503136836</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
