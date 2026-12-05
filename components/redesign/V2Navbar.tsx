import React, { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from '../../contexts/LanguageContext';
import { redesignCopy } from './redesignCopy';
import { MenuToggleIcon } from './Icons';

export const V2Navbar: React.FC = () => {
  const { language, setLanguage } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const copy = redesignCopy[language];
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const pendingScrollIdRef = useRef<string | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveId('');
      return;
    }
    const ids = copy.nav.links.map((item) => item.id);
    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [copy.nav.links, location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const scrollY = window.scrollY;
    const htmlStyle = document.documentElement.style;
    const bodyStyle = document.body.style;
    const prevHtmlOverflow = htmlStyle.overflow;
    const prevBodyOverflow = bodyStyle.overflow;
    const prevBodyPosition = bodyStyle.position;
    const prevBodyTop = bodyStyle.top;
    const prevBodyLeft = bodyStyle.left;
    const prevBodyRight = bodyStyle.right;
    const prevBodyWidth = bodyStyle.width;

    htmlStyle.overflow = 'hidden';
    bodyStyle.overflow = 'hidden';
    bodyStyle.position = 'fixed';
    bodyStyle.top = `-${scrollY}px`;
    bodyStyle.left = '0';
    bodyStyle.right = '0';
    bodyStyle.width = '100%';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      htmlStyle.overflow = prevHtmlOverflow;
      bodyStyle.overflow = prevBodyOverflow;
      bodyStyle.position = prevBodyPosition;
      bodyStyle.top = prevBodyTop;
      bodyStyle.left = prevBodyLeft;
      bodyStyle.right = prevBodyRight;
      bodyStyle.width = prevBodyWidth;
      window.scrollTo(0, scrollY);

      const pendingId = pendingScrollIdRef.current;
      if (pendingId) {
        pendingScrollIdRef.current = null;
        window.requestAnimationFrame(() => {
          document.getElementById(pendingId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
    };
  }, [menuOpen]);

  const scrollTo = (id: string) => {
    if (location.pathname !== '/') {
      setMenuOpen(false);
      navigate(`/#${id}`);
      return;
    }
    if (menuOpen) {
      pendingScrollIdRef.current = id;
      setMenuOpen(false);
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleBrandClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      setMenuOpen(false);
      navigate('/');
      return;
    }
    if (menuOpen) {
      pendingScrollIdRef.current = 'v2-top';
      setMenuOpen(false);
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const pillTransition = reduceMotion
    ? { duration: 0 }
    : { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <>
      <header className="sticky top-0 z-50 bg-[#060608]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-6">
          <a
            href="/"
            onClick={handleBrandClick}
            className="flex items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
          >
            <img
              src="/img/sesifoto-logo-dark.webp"
              alt="Sesifoto"
              width={112}
              height={28}
              className="h-6 w-auto object-contain"
            />
          </a>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
            {copy.nav.links.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className={`relative py-1 text-sm font-medium transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#EA580C]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <div
              role="group"
              aria-label="Language toggle"
              className="flex items-center rounded-full border border-white/[0.08] bg-white/[0.03] p-0.5"
            >
              {(['bm', 'en'] as const).map((code) => {
                const selected = language === code;
                return (
                  <button
                    key={code}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setLanguage(code)}
                    className={`relative isolate rounded-full px-2.5 py-1 text-xs font-medium uppercase transition-colors duration-200 ${
                      selected ? 'text-white' : 'text-[#71717A] hover:text-white'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId={reduceMotion ? undefined : 'v2-nav-lang-pill'}
                        transition={pillTransition}
                        className="absolute inset-0 -z-10 rounded-full bg-[#EA580C]"
                      />
                    )}
                    <span>{code}</span>
                  </button>
                );
              })}
            </div>

            <a
              href="https://office.sesifoto.my/login"
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1.5 text-sm font-medium text-[#D4D4D8] transition-colors duration-200 hover:text-white"
            >
              {copy.nav.signIn}
            </a>

            <a
              href="https://office.sesifoto.my/register"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#EA580C] px-4 py-1.5 text-sm font-semibold text-white transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#C2410C] active:scale-[0.98]"
            >
              {copy.nav.cta}
            </a>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <a
              href="https://office.sesifoto.my/register"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#EA580C] px-3.5 py-1.5 text-xs font-semibold text-white transition-[background-color,transform] duration-200 active:scale-[0.98]"
            >
              {copy.nav.cta}
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="v2-mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex items-center justify-center rounded-lg border border-white/[0.08] p-2 text-[#F4F4F5] transition-colors hover:bg-white/[0.04]"
            >
              <MenuToggleIcon open={menuOpen} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full height menu */}
      <div
        id="v2-mobile-menu"
        aria-hidden={!menuOpen}
        inert={!menuOpen ? true : undefined}
        className={`fixed inset-0 z-40 h-[100dvh] touch-none overscroll-none overflow-hidden bg-[#09090B]/98 backdrop-blur-xl text-[#F4F4F5] transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex h-full flex-col items-center justify-between px-6 pt-20 pb-8 text-center">
          <nav
            aria-label="Mobile navigation"
            className="flex flex-1 flex-col items-center justify-center gap-4"
          >
            {copy.nav.links.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                style={{ transitionDelay: menuOpen ? `${Math.min(idx * 50, 250)}ms` : '0ms' }}
                className={`py-1.5 text-center text-2xl font-semibold text-[#F4F4F5] transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="w-full max-w-xs shrink-0 space-y-4 border-t border-white/[0.06] pt-6">
            <div className="flex items-center justify-center gap-2">
              {(['bm', 'en'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={language === code}
                  onClick={() => setLanguage(code)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium uppercase transition-colors ${
                    language === code
                      ? 'border-[#EA580C] bg-[#EA580C] text-white'
                      : 'border-white/[0.08] text-[#A1A1AA]'
                  }`}
                >
                  {code === 'bm' ? 'Bahasa Melayu' : 'English'}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <a
                href="https://office.sesifoto.my/login"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center rounded-full border border-white/[0.1] py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/[0.05]"
              >
                {copy.nav.signIn}
              </a>
              <a
                href="https://office.sesifoto.my/register"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center rounded-full bg-[#EA580C] py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#C2410C]"
              >
                {copy.nav.cta}
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
