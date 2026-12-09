import React, { useEffect, useState } from 'react';
import { AlertCircle, MapPin, RefreshCw, Search } from 'lucide-react';
import MalaysiaMap, { STATE_NAMES } from './MalaysiaMap';
import StudioCard from './StudioCard';
import { STUDIOS_DATA, Studio } from '../data/studios';
import { toSafeBookingUrl } from '../utils/safeUrl';
import { useLanguage } from '../contexts/LanguageContext';
import { useSeoMeta } from '../utils/seo';
import { DIRECTORY_SEO_COPY, SITE_URL } from '../utils/seoRoutes';
import { V2Navbar } from './redesign/V2Navbar';
import { V2Footer } from './redesign/V2Footer';
import { V2Reveal } from './redesign/V2Reveal';

const deriveStateFromStudio = (apiStudio: any): Studio['state'] => {
  const slug = apiStudio.slug?.toLowerCase() || '';
  const known = STUDIOS_DATA.find((item) => item.id === slug);
  if (known) return known.state;

  const address = apiStudio.address?.toLowerCase() || '';

  if (slug.includes('perlis') || address.includes('perlis')) return 'perlis';
  if (slug.includes('kedah') || address.includes('kedah')) return 'kedah';
  if (slug.includes('penang') || slug.includes('pulau-pinang') || address.includes('penang') || address.includes('pulau pinang')) return 'pulau-pinang';
  if (slug.includes('perak') || address.includes('perak') || address.includes('ipoh')) return 'perak';
  if (slug.includes('selangor') || slug.includes('shahalam') || slug.includes('cyberjaya') || address.includes('selangor') || address.includes('shah alam') || address.includes('cyberjaya') || address.includes('ampang') || address.includes('sepang') || address.includes('kajang') || address.includes('semenyih') || address.includes('sungai buloh')) return 'selangor';
  if (slug.includes('kl') || slug.includes('kuala-lumpur') || address.includes('kuala lumpur')) return 'kuala-lumpur';
  if (slug.includes('putrajaya') || address.includes('putrajaya')) return 'putrajaya';
  if (slug.includes('negeri-sembilan') || address.includes('negeri sembilan') || address.includes('pajam')) return 'negeri-sembilan';
  if (slug.includes('melaka') || address.includes('melaka')) return 'melaka';
  if (slug.includes('johor') || address.includes('johor') || address.includes('masai') || address.includes('pasir gudang')) return 'johor';
  if (slug.includes('pahang') || slug.includes('kuantan') || address.includes('pahang') || address.includes('kuantan')) return 'pahang';
  if (slug.includes('terengganu') || address.includes('terengganu') || address.includes('jerteh')) return 'terengganu';
  if (slug.includes('kelantan') || address.includes('kelantan')) return 'kelantan';
  if (slug.includes('sabah') || address.includes('sabah')) return 'sabah';
  if (slug.includes('sarawak') || address.includes('sarawak')) return 'sarawak';
  if (slug.includes('labuan') || address.includes('labuan')) return 'labuan';

  return 'selangor';
};

const DirectoryPage: React.FC = () => {
  const { language } = useLanguage();
  const [selectedState, setSelectedState] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  const [studios, setStudios] = useState<Studio[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [fetchError, setFetchError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  const seoCopy = DIRECTORY_SEO_COPY[language];

  useSeoMeta({
    title: seoCopy.title,
    description:
      studios.length > 0
        ? language === 'bm'
          ? `Terokai ${studios.length}+ studio fotografi berdaftar di seluruh Malaysia, semak lokasi mengikut negeri, dan tempah slot penggambaran secara terus.`
          : `Browse ${studios.length}+ registered photography studios across Malaysia by state and book your session slot online directly.`
        : seoCopy.description,
    canonicalPath: '/directory',
    language,
    jsonLd: [
      {
        '@type': 'CollectionPage',
        name: seoCopy.collectionName,
        url: `${SITE_URL}/directory`,
        description: seoCopy.description,
        inLanguage: language === 'bm' ? 'ms-MY' : 'en-MY',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Sesifoto', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: seoCopy.breadcrumbLabel, item: `${SITE_URL}/directory` },
        ],
      },
    ],
  });

  const handleCardAction = (id: string) => {
    setActiveCardId((prev) => (prev === id ? null : id));
  };

  useEffect(() => {
    const controller = new AbortController();

    const fetchStudios = async () => {
      try {
        setIsLoading(true);
        setFetchError(false);
        const response = await fetch('https://api.sesifoto.my/public/studios', {
          signal: controller.signal,
          headers: { Accept: 'application/json' },
        });

        if (!response.ok) {
          throw new Error(`API responded with status ${response.status}.`);
        }

        const apiStudios = await response.json();
        if (!Array.isArray(apiStudios)) {
          throw new Error('Unexpected response format from studios API.');
        }

        const mappedStudios: Studio[] = apiStudios.map((apiStudio: any, index: number) => ({
          id: typeof apiStudio.slug === 'string' ? apiStudio.slug : `studio-${index}`,
          name: typeof apiStudio.studioName === 'string' ? apiStudio.studioName : 'Studio',
          state: deriveStateFromStudio(apiStudio),
          logo: typeof apiStudio.logo === 'string' ? apiStudio.logo : undefined,
          address: typeof apiStudio.address === 'string' ? apiStudio.address : undefined,
          bookingPageLink: toSafeBookingUrl(apiStudio.bookingPageLink),
          phone: typeof apiStudio.phoneNumber === 'string' ? apiStudio.phoneNumber : undefined,
          bookingOpen: typeof apiStudio.bookingOpen === 'boolean' ? apiStudio.bookingOpen : undefined,
        }));

        setStudios(mappedStudios);
      } catch (error) {
        if ((error as Error).name === 'AbortError') return;
        console.error('Failed to fetch studios from API:', error);
        setFetchError(true);
        setStudios([]);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchStudios();
    return () => controller.abort();
  }, [reloadKey]);

  const completeStudios = studios.filter(
    (s) => s.address && s.phone && s.id !== 'rangkaraya'
  );

  const availableStates = Array.from(
    new Set<string>(completeStudios.map((studio) => studio.state))
  ).sort((a, b) => (STATE_NAMES[a] || a).localeCompare(STATE_NAMES[b] || b));

  const filteredStudios = completeStudios.filter((studio) => {
    const matchesState = selectedState ? studio.state === selectedState : true;
    const query = searchQuery.trim().toLowerCase();
    const stateLabel = (STATE_NAMES[studio.state] || studio.state).toLowerCase();
    const matchesSearch =
      query === ''
        ? true
        : studio.name.toLowerCase().includes(query) ||
          (studio.address && studio.address.toLowerCase().includes(query)) ||
          studio.state.toLowerCase().includes(query) ||
          stateLabel.includes(query);
    return matchesState && matchesSearch;
  });

  const activeStateName = selectedState ? STATE_NAMES[selectedState] || selectedState : null;

  return (
    <div id="v2-top" className="sf-redesign min-h-screen overflow-x-clip bg-[#09090B] text-[#F4F4F5]">
      <V2Navbar />

      <main id="main-content" className="mx-auto max-w-6xl px-5 pt-12 pb-16 sm:px-6 sm:pt-16 md:pt-24 md:pb-28">
        {/* Clean Editorial Directory Header */}
        <V2Reveal>
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <h1 className="text-[34px] font-semibold leading-[1.06] tracking-[-0.04em] text-white sm:text-5xl md:text-6xl">
                {language === 'en' ? 'Studio directory.' : 'Direktori studio.'}
              </h1>
            </div>

            <div className="lg:col-span-5 lg:pb-1">
              <p className="text-base leading-relaxed text-[#A1A1AA]">
                {language === 'en'
                  ? 'Discover Malaysian photography studios powered by Sesifoto and book directly on their schedule.'
                  : 'Temui studio fotografi berdaftar di seluruh Malaysia dan tempah slot sesi secara terus.'}
              </p>
              {!isLoading && !fetchError && completeStudios.length > 0 && (
                <p className="mt-3 font-mono-v2 text-xs text-[#8E8E98] tabular-nums">
                  {completeStudios.length}{' '}
                  {language === 'en' ? 'verified studios nationwide' : 'studio berdaftar seluruh Malaysia'}
                </p>
              )}
            </div>
          </div>
        </V2Reveal>

        {/* Interactive State Map (hidden on tiny viewports where horizontal state chips work faster) */}
        <V2Reveal delayMs={60}>
          <div data-nosnippet className="mt-10 hidden sm:block md:mt-12">
            {isLoading ? (
              <div className="w-full rounded-2xl border border-white/[0.08] bg-[#0D0D10] p-6 md:p-8">
                <div className="h-56 w-full animate-pulse rounded-xl bg-white/[0.04] md:h-80" />
              </div>
            ) : (
              <MalaysiaMap
                selectedState={selectedState}
                onStateSelect={setSelectedState}
                studios={completeStudios}
              />
            )}
          </div>
        </V2Reveal>

        {/* Filter Bar: State Pills + Search Input */}
        <div id="studios-grid" className="mt-10 border-t border-white/[0.08] pt-8 md:mt-12">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-2.5">
              <MapPin size={18} className="shrink-0 text-[#EA580C]" />
              <h2 className="text-xl font-semibold tracking-tight text-[#F4F4F5] sm:text-2xl">
                {activeStateName
                  ? language === 'en'
                    ? `Studios in ${activeStateName}`
                    : `Studio di ${activeStateName}`
                  : language === 'en'
                    ? 'All studios'
                    : 'Semua studio'}
              </h2>
              <span
                data-nosnippet
                aria-hidden="true"
                className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 font-mono-v2 text-xs text-[#A1A1AA] tabular-nums"
              >
                {filteredStudios.length}
              </span>
            </div>

            <div className="relative w-full lg:w-80">
              <Search
                size={15}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#8E8E98]"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={language === 'en' ? 'Search studio or city...' : 'Cari nama studio atau lokasi...'}
                aria-label={language === 'en' ? 'Search studios' : 'Cari studio'}
                className="w-full rounded-full border border-white/[0.1] bg-[#111114] py-2.5 pl-10 pr-16 text-base text-white placeholder:text-[#52525B] transition-colors focus:border-[#EA580C]/70 focus:outline-none sm:text-sm"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 min-h-[36px] -translate-y-1/2 px-2 text-xs font-medium text-[#8E8E98] hover:text-white"
                >
                  {language === 'en' ? 'Clear' : 'Padam'}
                </button>
              )}
            </div>
          </div>

          {/* Horizontal State Filter Pills (single scrollable row on mobile) */}
          {!isLoading && availableStates.length > 0 && (
            <div
              data-nosnippet
              className="no-scrollbar mt-5 flex flex-nowrap gap-1.5 overflow-x-auto pb-1 md:flex-wrap md:overflow-visible md:pb-0"
            >
              <button
                type="button"
                aria-pressed={selectedState === null}
                onClick={(e) => {
                  e.currentTarget.scrollIntoView({
                    behavior: 'smooth',
                    inline: 'center',
                    block: 'nearest',
                  });
                  setSelectedState(null);
                }}
                className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-full border px-3.5 py-2 text-xs font-medium transition-colors sm:min-h-0 sm:py-1.5 ${
                  selectedState === null
                    ? 'border-[#C2410C] bg-[#C2410C] text-white'
                    : 'border-white/[0.08] bg-[#111114] text-[#A1A1AA] hover:border-white/[0.18] hover:text-white'
                }`}
              >
                {language === 'en' ? 'All states' : 'Semua'}
              </button>
              {availableStates.map((stateKey) => {
                const isSelected = selectedState === stateKey;
                return (
                  <button
                    key={stateKey}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={(e) => {
                      e.currentTarget.scrollIntoView({
                        behavior: 'smooth',
                        inline: 'center',
                        block: 'nearest',
                      });
                      setSelectedState(isSelected ? null : stateKey);
                    }}
                    className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-full border px-3.5 py-2 text-xs font-medium transition-colors sm:min-h-0 sm:py-1.5 ${
                      isSelected
                        ? 'border-[#C2410C] bg-[#C2410C] text-white'
                        : 'border-white/[0.08] bg-[#111114] text-[#A1A1AA] hover:border-white/[0.18] hover:text-white'
                    }`}
                  >
                    {STATE_NAMES[stateKey] || stateKey}
                  </button>
                );
              })}
            </div>
          )}

          {/* Studios Grid */}
          <div className="mt-8">
            {isLoading ? (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-white/[0.08] bg-[#111114] p-6"
                  >
                    <div className="flex items-start justify-between">
                      <div className="h-14 w-14 animate-pulse rounded-xl bg-white/[0.06]" />
                      <div className="h-6 w-24 animate-pulse rounded-full bg-white/[0.04]" />
                    </div>
                    <div className="mt-5 space-y-2">
                      <div className="h-5 w-2/3 animate-pulse rounded bg-white/[0.06]" />
                      <div className="h-3.5 w-1/2 animate-pulse rounded bg-white/[0.04]" />
                      <div className="h-8 w-full animate-pulse rounded bg-white/[0.03]" />
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-4">
                      <div className="flex gap-1.5">
                        <div className="h-9 w-16 animate-pulse rounded-lg bg-white/[0.04]" />
                        <div className="h-9 w-20 animate-pulse rounded-lg bg-white/[0.04]" />
                      </div>
                      <div className="h-9 w-24 animate-pulse rounded-full bg-white/[0.06]" />
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredStudios.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {filteredStudios.map((studio, idx) => (
                  <V2Reveal key={studio.id} delayMs={(idx % 3) * 50}>
                    <StudioCard
                      studio={studio}
                      activeId={activeCardId}
                      onToggleAction={handleCardAction}
                    />
                  </V2Reveal>
                ))}
              </div>
            ) : fetchError ? (
              <div className="rounded-2xl border border-white/[0.08] bg-[#0D0D10] px-6 py-16 text-center">
                <AlertCircle className="mx-auto mb-4 h-9 w-9 text-[#FB923C]" />
                <h3 className="text-base font-semibold text-[#F4F4F5]">
                  {language === 'en'
                    ? 'Unable to fetch studios right now'
                    : 'Tidak dapat memuatkan senarai studio buat masa ini'}
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm text-[#8E8E98]">
                  {language === 'en'
                    ? 'Our studio directory service is temporarily unavailable. Please try again in a moment.'
                    : 'Perkhidmatan direktori studio tidak dapat dicapai buat sementara waktu. Sila cuba sebentar lagi.'}
                </p>
                <button
                  type="button"
                  onClick={() => setReloadKey((prev) => prev + 1)}
                  className="sf-btn-primary mt-6 inline-flex items-center gap-2 rounded-full bg-[#C2410C] px-5 py-2 text-xs font-semibold text-white hover:bg-[#A93709]"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  {language === 'en' ? 'Try again' : 'Cuba lagi'}
                </button>
              </div>
            ) : completeStudios.length === 0 ? (
              <div className="rounded-2xl border border-white/[0.08] bg-[#0D0D10] px-6 py-16 text-center">
                <MapPin className="mx-auto mb-4 h-9 w-9 text-[#52525B]" />
                <h3 className="text-base font-semibold text-[#F4F4F5]">
                  {language === 'en'
                    ? 'No studios available at the moment'
                    : 'Tiada studio tersedia buat masa ini'}
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm text-[#8E8E98]">
                  {language === 'en'
                    ? 'Registered studios will appear here as soon as their public directory listing is ready.'
                    : 'Studio berdaftar akan dipaparkan di sini sebaik sahaja penyenaraian awam mereka tersedia.'}
                </p>
              </div>
            ) : (
              <div className="rounded-2xl border border-white/[0.08] bg-[#0D0D10] py-16 text-center">
                <Search className="mx-auto mb-4 h-9 w-9 text-[#52525B]" />
                <h3 className="text-base font-semibold text-[#F4F4F5]">
                  {language === 'en' ? 'No matching studios' : 'Tiada studio sepadan'}
                </h3>
                <p className="mt-2 text-sm text-[#8E8E98]">
                  {language === 'en'
                    ? 'Try clearing your search keyword or switching to all states.'
                    : 'Cuba padam carian atau pilih paparan semua negeri.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedState(null);
                    setSearchQuery('');
                  }}
                  className="sf-btn-primary mt-6 rounded-full bg-[#C2410C] px-5 py-2 text-xs font-semibold text-white hover:bg-[#A93709]"
                >
                  {language === 'en' ? 'Reset filters' : 'Tetapkan semula'}
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      <V2Footer />
    </div>
  );
};

export default DirectoryPage;
