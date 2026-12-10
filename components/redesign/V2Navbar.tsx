import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { redesignNavCopy } from './redesignNavCopy';
import { MenuToggleIcon } from './Icons';

export interface V2NavbarProps {
  transparentAtTop?: boolean;
}

export const V2Navbar: React.FC<V2NavbarProps> = ({ transparentAtTop = false }) => {
  const { language, setLanguage } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const navCopy = redesignNavCopy[language];
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const [scrolled, setScrolled] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.scrollY > 16 : false
  );
  const pendingScrollIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (!transparentAtTop || typeof window === 'undefined') {
      setScrolled(true);
      return;
    }

    const syncScroll = () => {
      const next = window.scrollY > 16;
      setScrolled((prev) => (prev === next ? prev : next));
    };

    syncScroll();
    window.addEventListener('scroll', syncScroll, { passive: true });
    return () => window.removeEventListener('scroll', syncScroll);
  }, [transparentAtTop]);

  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveId('');
      return;
    }
    const ids = navCopy.links.map((item) => item.id);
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
  }, [navCopy.links, location.pathname]);

  useLayoutEffect(() => {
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
      window.scrollTo({ top: scrollY, left: 0, behavior: 'instant' as ScrollBehavior });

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

  const isTransparent = transparentAtTop && !scrolled && !menuOpen;

  return (
    <>
      <header
        className={`top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
          menuOpen
            ? 'fixed inset-x-0 border-b border-transparent bg-transparent'
            : transparentAtTop
            ? isTransparent
              ? 'fixed inset-x-0 border-b border-transparent bg-transparent'
              : 'fixed inset-x-0 border-b border-white/[0.06] bg-[#09090B]/80 backdrop-blur-md md:backdrop-blur-xl'
            : 'sticky border-b border-white/[0.06] bg-[#09090B]/80 backdrop-blur-md md:backdrop-blur-xl'
        }`}
      >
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
            {navCopy.links.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className={`relative py-1 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-white'
                      : isTransparent
                      ? 'text-white/85 hover:text-white'
                      : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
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
              className={`relative grid grid-cols-2 items-center rounded-full border p-0.5 transition-colors duration-300 ${
                isTransparent
                  ? 'border-white/25 bg-black/15'
                  : 'border-white/[0.08] bg-white/[0.03]'
              }`}
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute top-0.5 bottom-0.5 left-0.5 w-[calc(50%-2px)] rounded-full bg-[#C2410C] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  language === 'en' ? 'translate-x-full' : 'translate-x-0'
                }`}
              />
              {(['bm', 'en'] as const).map((code) => {
                const selected = language === code;
                return (
                  <button
                    key={code}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setLanguage(code)}
                    className={`relative z-10 rounded-full px-2.5 py-1 text-xs font-medium uppercase transition-colors duration-200 ${
                      selected
                        ? 'text-white'
                        : isTransparent
                        ? 'text-white/80 hover:text-white'
                        : 'text-[#94949E] hover:text-white'
                    }`}
                  >
                    <span>{code}</span>
                  </button>
                );
              })}
            </div>

            <a
              href="https://office.sesifoto.my/login"
              target="_blank"
              rel="noopener noreferrer"
              className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors duration-200 hover:bg-white/[0.08] hover:text-white ${
                isTransparent ? 'text-white/90' : 'text-[#D4D4D8]'
              }`}
            >
              {navCopy.signIn}
            </a>

            <a
              href="https://office.sesifoto.my/register"
              target="_blank"
              rel="noopener noreferrer"
              className={`sf-btn-primary rounded-full bg-[#C2410C] px-4 py-1.5 text-sm font-semibold text-white hover:bg-[#A93709] ${
                isTransparent ? 'border border-white/25' : ''
              }`}
            >
              {navCopy.cta}
            </a>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <a
              href="https://office.sesifoto.my/register"
              target="_blank"
              rel="noopener noreferrer"
              className={`sf-btn-primary inline-flex min-h-[40px] items-center rounded-full bg-[#C2410C] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#A93709] ${
                isTransparent ? 'border border-white/25' : ''
              }`}
            >
              {navCopy.cta}
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="v2-mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-white/[0.08] p-2 text-[#F4F4F5] transition-colors hover:bg-white/[0.04]"
            >
              <MenuToggleIcon open={menuOpen} />
            </button>
          </div>
        </div>
      </header>
      {!transparentAtTop && menuOpen && <div className="h-16 md:hidden" aria-hidden="true" />}

      {/* Mobile full height menu */}
      <div
        id="v2-mobile-menu"
        aria-hidden={!menuOpen}
        inert={!menuOpen ? true : undefined}
        className={`fixed inset-0 z-40 h-[100dvh] overscroll-contain overflow-y-auto bg-[#09090B]/98 backdrop-blur-md text-[#F4F4F5] transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex min-h-full flex-col items-center justify-between gap-6 px-6 pt-20 pb-8 text-center">
          <nav
            aria-label="Mobile navigation"
            className="flex flex-1 flex-col items-center justify-center gap-2"
          >
            {navCopy.links.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                style={{ transitionDelay: menuOpen ? `${Math.min(idx * 50, 250)}ms` : '0ms' }}
                className={`min-h-[44px] px-4 py-2 text-center text-2xl font-semibold text-[#F4F4F5] transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="w-full max-w-xs shrink-0 space-y-4 border-t border-white/[0.06] pt-5">
            <div className="flex items-center justify-center gap-4 text-xs font-medium text-[#A1A1AA]">
              <Link
                to="/directory"
                onClick={() => setMenuOpen(false)}
                className="inline-flex min-h-[36px] items-center hover:text-white"
              >
                {navCopy.directoryLabel}
              </Link>
              <span aria-hidden="true" className="text-white/20">·</span>
              <Link
                to="/news"
                onClick={() => setMenuOpen(false)}
                className="inline-flex min-h-[36px] items-center hover:text-white"
              >
                {language === 'bm' ? 'Berita' : 'Updates'}
              </Link>
            </div>

            <div className="flex items-center justify-center gap-2">
              {(['bm', 'en'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={language === code}
                  onClick={() => setLanguage(code)}
                  className={`min-h-[40px] rounded-full border px-4 py-2 text-xs font-medium uppercase transition-colors ${
                    language === code
                      ? 'border-[#C2410C] bg-[#C2410C] text-white'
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
                className="sf-btn-secondary flex min-h-[44px] items-center justify-center rounded-full border border-white/[0.1] py-2.5 text-sm font-medium text-white hover:border-white/[0.2] hover:bg-white/[0.05]"
              >
                {navCopy.signIn}
              </a>
              <a
                href="https://office.sesifoto.my/register"
                target="_blank"
                rel="noopener noreferrer"
                className="sf-btn-primary flex min-h-[44px] items-center justify-center rounded-full bg-[#C2410C] py-2.5 text-sm font-semibold text-white hover:bg-[#A93709]"
              >
                {navCopy.cta}
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
