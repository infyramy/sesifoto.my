import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ExternalLink, MapPin, MessageCircle, Navigation, Phone, X } from 'lucide-react';
import { Studio } from '../data/studios';
import { STATE_NAMES } from './MalaysiaMap';
import { useLanguage } from '../contexts/LanguageContext';
import { toSafeBookingUrl } from '../utils/safeUrl';

interface StudioCardProps {
  studio: Studio;
  activeId: string | null;
  onToggleAction: (id: string) => void;
}

const getDisplayHost = (url: string, fallbackSlug: string): string => {
  try {
    return new URL(url).hostname;
  } catch {
    return `${fallbackSlug}.sesifoto.my`;
  }
};

const StudioCard: React.FC<StudioCardProps> = ({ studio, activeId, onToggleAction }) => {
  const { language } = useLanguage();
  const cardRef = useRef<HTMLDivElement>(null);
  const [logoError, setLogoError] = useState(false);

  const safeBookingUrl = toSafeBookingUrl(studio.bookingPageLink);
  const displayHost = getDisplayHost(safeBookingUrl, studio.id);
  const dialPhone = studio.phone ? studio.phone.replace(/[^0-9+]/g, '') : '';
  const waPhone = dialPhone.replace(/[^0-9]/g, '');
  const stateLabel = STATE_NAMES[studio.state] || studio.state;

  const isAddressActive = activeId === `address-${studio.id}`;
  const isContactActive = activeId === `contact-${studio.id}`;

  const closeActions = () => onToggleAction('');

  useEffect(() => {
    setLogoError(false);
  }, [studio.logo]);

  useEffect(() => {
    if (!isAddressActive && !isContactActive) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (cardRef.current && !cardRef.current.contains(event.target as Node)) {
        closeActions();
      }
    };

    const timeoutId = setTimeout(() => {
      document.addEventListener('mousedown', handleClickOutside);
    }, 50);

    return () => {
      clearTimeout(timeoutId);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isAddressActive, isContactActive]);

  const isClosed = studio.bookingOpen === false;

  return (
    <article
      ref={cardRef}
      className={`group relative flex h-full flex-col overflow-visible rounded-2xl border border-white/[0.08] bg-[#111114] p-5 transition-colors duration-200 hover:border-white/[0.16] sm:p-6 ${
        isAddressActive || isContactActive ? 'z-40' : 'hover:z-20'
      }`}
    >
      {/* Top Row: Studio Profile Image + Booking Status */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/[0.1] bg-[#09090B]">
          {studio.logo && !logoError ? (
            <img
              src={studio.logo}
              alt={`${studio.name} profile`}
              loading="lazy"
              decoding="async"
              onError={() => setLogoError(true)}
              className="h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
            />
          ) : (
            <img
              src="/img/Asset 3.png"
              alt="Sesifoto default studio profile"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-contain p-2.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
            />
          )}
        </div>

        {typeof studio.bookingOpen === 'boolean' && (
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium ${
              studio.bookingOpen
                ? 'border-emerald-500/25 bg-emerald-500/10 text-emerald-300'
                : 'border-white/[0.08] bg-white/[0.03] text-[#71717A]'
            }`}
          >
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full ${
                studio.bookingOpen ? 'bg-emerald-400' : 'bg-[#52525B]'
              }`}
            />
            {studio.bookingOpen
              ? language === 'en'
                ? 'Open for booking'
                : 'Tempahan dibuka'
              : language === 'en'
                ? 'Booking closed'
                : 'Tempahan ditutup'}
          </span>
        )}
      </div>

      {/* Studio Title, Location & Domain */}
      <div className="mt-5">
        <h3 className="truncate text-lg font-semibold tracking-tight text-[#F4F4F5] transition-colors group-hover:text-white">
          {studio.name}
        </h3>

        <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#A1A1AA]">
          <span className="inline-flex items-center gap-1">
            <MapPin size={12} className="shrink-0 text-[#EA580C]" />
            <span>{stateLabel}</span>
          </span>
          <span className="text-[#3F3F46]" aria-hidden="true">
            ·
          </span>
          <span className="truncate font-mono-v2 text-[11px] text-[#71717A]">
            {displayHost}
          </span>
        </div>

        <p className="mt-3 line-clamp-2 min-h-[2.4rem] text-xs leading-relaxed text-[#71717A]">
          {studio.address || ''}
        </p>
      </div>

      {/* Single Unified Bottom Action Strip */}
      <div data-nosnippet className="mt-auto pt-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-4 sm:flex-nowrap">
          <div className="flex items-center gap-1.5">
            {studio.address && (
              <div className="relative">
                <button
                  type="button"
                  aria-expanded={isAddressActive}
                  aria-label={language === 'en' ? 'Directions' : 'Lokasi'}
                  onClick={() => onToggleAction(`address-${studio.id}`)}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors ${
                    isAddressActive
                      ? 'border-white/25 bg-white text-[#09090B]'
                      : 'border-white/[0.08] bg-white/[0.03] text-[#A1A1AA] hover:border-white/[0.16] hover:text-white'
                  }`}
                >
                  <Navigation size={13} />
                  <span>{language === 'en' ? 'Map' : 'Peta'}</span>
                </button>

                {isAddressActive && (
                  <div className="absolute bottom-full left-0 z-50 mb-2 w-48 max-w-[calc(100vw-3rem)] rounded-xl border border-white/[0.12] bg-[#16161B] p-1.5 shadow-xl">
                    <div className="mb-1 flex items-center justify-between border-b border-white/[0.06] px-2 pb-1.5">
                      <span className="text-[11px] font-medium text-[#71717A]">
                        {language === 'en' ? 'Directions' : 'Buka peta'}
                      </span>
                      <button
                        type="button"
                        onClick={closeActions}
                        aria-label="Close directions menu"
                        className="text-[#71717A] hover:text-white"
                      >
                        <X size={12} />
                      </button>
                    </div>
                    <a
                      href={`https://waze.com/ul?q=${encodeURIComponent(studio.address)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium text-[#E4E4E7] transition-colors hover:bg-white/[0.06] hover:text-white"
                    >
                      <span>Waze</span>
                      <ExternalLink size={11} className="text-[#71717A]" />
                    </a>
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(studio.address)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium text-[#E4E4E7] transition-colors hover:bg-white/[0.06] hover:text-white"
                    >
                      <span>Google Maps</span>
                      <ExternalLink size={11} className="text-[#71717A]" />
                    </a>
                  </div>
                )}
              </div>
            )}

            {studio.phone && (
              <div className="relative">
                <button
                  type="button"
                  aria-expanded={isContactActive}
                  aria-label={language === 'en' ? 'Contact' : 'Hubungi'}
                  onClick={() => onToggleAction(`contact-${studio.id}`)}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors ${
                    isContactActive
                      ? 'border-white/25 bg-white text-[#09090B]'
                      : 'border-white/[0.08] bg-white/[0.03] text-[#A1A1AA] hover:border-white/[0.16] hover:text-white'
                  }`}
                >
                  <Phone size={13} />
                  <span>{language === 'en' ? 'Contact' : 'Hubungi'}</span>
                </button>

                {isContactActive && (
                  <div className="absolute bottom-full left-0 z-50 mb-2 w-52 max-w-[calc(100vw-3rem)] rounded-xl border border-white/[0.12] bg-[#16161B] p-1.5 shadow-xl">
                    <div className="mb-1 flex items-center justify-between border-b border-white/[0.06] px-2 pb-1.5">
                      <span className="text-[11px] font-medium text-[#71717A]">
                        {language === 'en' ? 'Reach studio' : 'Hubungi studio'}
                      </span>
                      <button
                        type="button"
                        onClick={closeActions}
                        aria-label="Close contact menu"
                        className="text-[#71717A] hover:text-white"
                      >
                        <X size={12} />
                      </button>
                    </div>
                    <a
                      href={`https://wa.me/${waPhone}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium text-[#E4E4E7] transition-colors hover:bg-white/[0.06] hover:text-white"
                    >
                      <span className="inline-flex items-center gap-2">
                        <MessageCircle size={12} className="text-[#EA580C]" />
                        WhatsApp
                      </span>
                      <ExternalLink size={11} className="text-[#71717A]" />
                    </a>
                    <a
                      href={`tel:${dialPhone}`}
                      className="flex items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium text-[#E4E4E7] transition-colors hover:bg-white/[0.06] hover:text-white"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Phone size={12} className="text-[#A1A1AA]" />
                        {language === 'en' ? 'Call' : 'Telefon'}
                      </span>
                      <span className="font-mono-v2 text-[10px] text-[#71717A]">{studio.phone}</span>
                    </a>
                  </div>
                )}
              </div>
            )}
          </div>

          <a
            href={safeBookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-full px-4 text-xs font-semibold transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.98] ${
              isClosed
                ? 'border border-white/[0.1] bg-[#18181B] text-[#A1A1AA] hover:border-white/[0.18] hover:text-white'
                : 'bg-[#EA580C] text-white hover:bg-[#C2410C]'
            }`}
          >
            <span>
              {isClosed
                ? language === 'en'
                  ? 'View studio'
                  : 'Lihat laman'
                : language === 'en'
                  ? 'Book'
                  : 'Tempah'}
            </span>
            <ArrowRight size={13} />
          </a>
        </div>
      </div>
    </article>
  );
};

export default StudioCard;
