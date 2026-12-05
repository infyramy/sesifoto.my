import React, { useEffect, useRef, useState } from 'react';
import { Studio } from '../data/studios';
import { useLanguage } from '../contexts/LanguageContext';

interface MalaysiaMapProps {
  onStateSelect: (state: string | null) => void;
  selectedState: string | null;
  studios: Studio[];
}

const STATE_ID_MAP: Record<string, string> = {
  MY01: 'johor',
  MY02: 'kedah',
  MY03: 'kelantan',
  MY04: 'melaka',
  MY05: 'negeri-sembilan',
  MY06: 'pahang',
  MY07: 'pulau-pinang',
  MY08: 'perak',
  MY09: 'perlis',
  MY10: 'selangor',
  MY11: 'terengganu',
  MY12: 'sabah',
  MY13: 'sarawak',
  MY14: 'kuala-lumpur',
  MY15: 'labuan',
  MY16: 'putrajaya',
};

export const STATE_NAMES: Record<string, string> = {
  johor: 'Johor',
  kedah: 'Kedah',
  kelantan: 'Kelantan',
  melaka: 'Melaka',
  'negeri-sembilan': 'Negeri Sembilan',
  pahang: 'Pahang',
  'pulau-pinang': 'Pulau Pinang',
  perak: 'Perak',
  perlis: 'Perlis',
  selangor: 'Selangor',
  terengganu: 'Terengganu',
  sabah: 'Sabah',
  sarawak: 'Sarawak',
  'kuala-lumpur': 'Kuala Lumpur',
  labuan: 'Labuan',
  putrajaya: 'Putrajaya',
};

const LABEL_POSITIONS: Record<string, { cx: number; cy: number }> = {
  MY01: { cx: 219.2, cy: 262.2 },
  MY02: { cx: 93.7, cy: 80.9 },
  MY03: { cx: 156.5, cy: 118.5 },
  MY04: { cx: 170.3, cy: 249.2 },
  MY05: { cx: 164.6, cy: 226.1 },
  MY06: { cx: 174.6, cy: 183.5 },
  MY07: { cx: 83.1, cy: 106.1 },
  MY08: { cx: 108.6, cy: 128.6 },
  MY09: { cx: 73.4, cy: 55.2 },
  MY10: { cx: 131.5, cy: 198.2 },
  MY11: { cx: 196.7, cy: 122 },
  MY12: { cx: 839.8, cy: 111.7 },
  MY13: { cx: 698.6, cy: 239.9 },
  MY14: { cx: 140.3, cy: 210.9 },
  MY15: { cx: 766.6, cy: 109.9 },
  MY16: { cx: 140.6, cy: 220.8 },
};

const MalaysiaMap: React.FC<MalaysiaMapProps> = ({ onStateSelect, selectedState, studios }) => {
  const { language } = useLanguage();
  const [hoveredState, setHoveredState] = useState<string | null>(null);
  const [svgPaths, setSvgPaths] = useState<{ id: string; d: string }[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  const getStudioCount = (stateKey: string) =>
    studios.filter((studio) => studio.state === stateKey).length;

  useEffect(() => {
    fetch('/img/my.svg')
      .then((res) => res.text())
      .then((svgText) => {
        const parser = new DOMParser();
        const doc = parser.parseFromString(svgText, 'image/svg+xml');
        const featuresGroup = doc.getElementById('features');
        if (!featuresGroup) return;

        const paths: { id: string; d: string }[] = [];
        featuresGroup.querySelectorAll('path').forEach((pathEl) => {
          const id = pathEl.getAttribute('id');
          const d = pathEl.getAttribute('d');
          if (id && d) paths.push({ id, d });
        });
        setSvgPaths(paths);
      })
      .catch((err) => console.error('Failed to load map SVG:', err));
  }, []);

  const getStateKey = (svgId: string) => STATE_ID_MAP[svgId] || svgId;

  const getPathStyle = (svgId: string): React.CSSProperties => {
    const stateKey = getStateKey(svgId);
    const isActive = selectedState === stateKey;
    const isHovered = hoveredState === stateKey;
    const count = getStudioCount(stateKey);

    if (isActive) {
      return {
        fill: '#EA580C',
        stroke: 'rgba(255, 255, 255, 0.75)',
        strokeWidth: 1.2,
        transition: 'fill 0.2s ease, stroke 0.2s ease',
        cursor: 'pointer',
      };
    }
    if (isHovered) {
      return {
        fill: count > 0 ? '#FB923C' : '#3F3F46',
        stroke: 'rgba(255, 255, 255, 0.5)',
        strokeWidth: 0.9,
        transition: 'fill 0.2s ease, stroke 0.2s ease',
        cursor: 'pointer',
      };
    }
    return {
      fill: count > 0 ? '#222227' : '#16161A',
      stroke: 'rgba(255, 255, 255, 0.14)',
      strokeWidth: 0.55,
      transition: 'fill 0.2s ease, stroke 0.2s ease',
      cursor: 'pointer',
    };
  };

  const activeFocusKey = hoveredState || selectedState;
  const focusTitle = activeFocusKey
    ? STATE_NAMES[activeFocusKey] || activeFocusKey
    : language === 'bm'
      ? 'Seluruh Malaysia'
      : 'All Malaysia';
  const focusCount = activeFocusKey ? getStudioCount(activeFocusKey) : studios.length;

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0D0D10] p-4 sm:p-6 md:p-8"
    >
      {/* Top Info Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs text-[#71717A]">
            {language === 'bm' ? 'Pilih negeri di peta' : 'Explore by state'}
          </p>
          <div className="mt-1 flex items-baseline gap-2.5">
            <h2 className="text-lg font-semibold tracking-tight text-[#F4F4F5] sm:text-xl">
              {focusTitle}
            </h2>
            <span className="font-mono-v2 text-xs text-[#A1A1AA] tabular-nums">
              {focusCount} {focusCount === 1 ? 'studio' : 'studios'}
            </span>
          </div>
        </div>

        {selectedState && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onStateSelect(null);
            }}
            className="rounded-full border border-white/[0.1] bg-[#141417] px-3.5 py-1.5 text-xs font-medium text-[#D4D4D8] transition-colors hover:border-white/[0.2] hover:text-white"
          >
            {language === 'bm' ? 'Semua negeri' : 'All states'}
          </button>
        )}
      </div>

      {/* Interactive SVG Map */}
      <div className="mt-4 w-full">
        {svgPaths.length > 0 ? (
          <svg
            viewBox="10 30 920 290"
            className="h-auto w-full"
            role="img"
            aria-label={language === 'bm' ? 'Peta studio fotografi Malaysia' : 'Malaysian photography studios map'}
            onClick={() => onStateSelect(null)}
          >
            <g>
              {svgPaths.map(({ id, d }) => (
                <path
                  key={id}
                  d={d}
                  style={getPathStyle(id)}
                  onClick={(e) => {
                    e.stopPropagation();
                    const stateKey = getStateKey(id);
                    onStateSelect(selectedState === stateKey ? null : stateKey);
                  }}
                  onMouseEnter={() => setHoveredState(getStateKey(id))}
                  onMouseLeave={() => setHoveredState(null)}
                  onTouchStart={(e) => {
                    e.stopPropagation();
                    const stateKey = getStateKey(id);
                    setHoveredState(stateKey);
                    onStateSelect(selectedState === stateKey ? null : stateKey);
                  }}
                />
              ))}
            </g>

            <g>
              {Object.entries(LABEL_POSITIONS).map(([svgId, pos]) => {
                const stateKey = getStateKey(svgId);
                const isVisible = selectedState === stateKey || hoveredState === stateKey;
                return (
                  <g key={`label-${svgId}`} className="pointer-events-none">
                    {isVisible && (
                      <circle cx={pos.cx} cy={pos.cy} r="3.5" fill="#FDBA74" />
                    )}
                    <text
                      x={pos.cx}
                      y={pos.cy - 8}
                      textAnchor="middle"
                      dominantBaseline="auto"
                      className={`text-[7.5px] font-medium transition-opacity duration-200 ${
                        isVisible ? 'fill-[#F4F4F5] opacity-100' : 'fill-[#71717A] opacity-35'
                      }`}
                    >
                      {STATE_NAMES[stateKey]}
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>
        ) : (
          <div className="flex h-48 items-center justify-center font-mono-v2 text-xs text-[#71717A]">
            {language === 'bm' ? 'Memuatkan peta...' : 'Loading map...'}
          </div>
        )}
      </div>
    </div>
  );
};

export default MalaysiaMap;
