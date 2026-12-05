import React, { useEffect, useState } from 'react';
import {
    Zap, Calendar as CalendarIcon, LayoutDashboard, Users, CreditCard,
    FileText, Settings, ChevronRight, ChevronLeft, Bell, Moon, Sun,
    ChevronsUpDown, Plus, Search, Filter, MoreHorizontal, TrendingUp, ExternalLink, Lightbulb
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTranslations } from '../translations';
import { useTheme } from '../contexts/ThemeContext';
import StudioLogo from './StudioLogo';

const SVG_STUDIOS = [
    { src: "/img/artsy.svg", name: "ARTSY STUDIO", link: "https://studiorayakuantan.sesifoto.my" },
    { src: "/img/candyfilm.svg", name: "CANDYFILM STUDIO", link: "https://studiorayashahalam.sesifoto.my" },
    { src: "/img/filll the frame.svg", name: "FILL THE FRAME STUDIO", link: "https://filltheframestudio.sesifoto.my" },
    { src: "/img/fovra.svg", name: "FOVRA STUDIO", link: "https://fovrastudio.sesifoto.my" },
    { src: "/img/kotak.svg", name: "Studio Raya Kotak", link: "https://studiorayakotak.sesifoto.my" },
    { src: "/img/memora.svg", name: "Memora Studio", link: "https://memorastudio.sesifoto.my" },
    { src: "/img/mendoniaa.svg", name: "Studio Mendoniaaa Raya 3.0", link: "https://mendoniaaaraya.sesifoto.my" },
    { src: "/img/picxel.svg", name: "Picxel Studio", link: "https://picxelstudio.sesifoto.my" },
    { src: "/img/portret lux.svg", name: "Potret Raya Luxe", link: "https://potretrayaluxe2026edition.sesifoto.my" },
    { src: "/img/pov.svg", name: "pov studio", link: "https://povstudio.sesifoto.my" },
    { src: "/img/prominence.svg", name: "prominence production", link: "https://studioraya26.sesifoto.my" },
    { src: "/img/rawsoul.svg", name: "Rawsoul Studio", link: "https://rawsoulstudio.sesifoto.my" },
    { src: "/img/recce.svg", name: "Recce Studio", link: "https://reccestudio.sesifoto.my" },
    { src: "/img/rona.svg", name: "RONA STUDIO", link: "https://rona.sesifoto.my" },
    { src: "/img/rswc.svg", name: "RAYA STUDIO By RSWC", link: "https://rswcrayastudio.sesifoto.my" },
    { src: "/img/spd.svg", name: "Spdproduction", link: "https://spdproduction.sesifoto.my" },
    { src: "/img/stitch shutter.svg", name: "Stitch & Shutter Studio", link: "https://stitchshutter.sesifoto.my" },
    { src: "/img/studio deru.svg", name: "Studio Deru", link: "https://studioderu.sesifoto.my" },
    { src: "/img/studio perlis.svg", name: "STUDIO PERLIS", link: "https://perlis.sesifoto.my" },
    { src: "/img/usulfoto.svg", name: "Usul Foto", link: "https://usulfoto.sesifoto.my" },
    { src: "/img/vd.svg", name: "Visual Diaries Photography", link: "https://www.instagram.com/the_visualdiaries/" }
];

const Hero: React.FC = () => {
    const { language, isChanging } = useLanguage();
    const t = useTranslations();
    const { theme } = useTheme();
    const [loaded, setLoaded] = useState(false);
    const [disableHeavyMotion, setDisableHeavyMotion] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setLoaded(true), 100);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        if (typeof window === 'undefined' || typeof navigator === 'undefined') return;

        const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

        const updateMotionMode = () => {
            const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
            const saveData = Boolean(connection?.saveData);
            const effectiveType = connection?.effectiveType ?? '';
            const slowConnection = effectiveType === '2g' || effectiveType === 'slow-2g' || effectiveType === '3g';

            setDisableHeavyMotion(
                reducedMotionQuery.matches || saveData || slowConnection
            );
        };

        updateMotionMode();

        reducedMotionQuery.addEventListener?.('change', updateMotionMode);

        return () => {
            reducedMotionQuery.removeEventListener?.('change', updateMotionMode);
        };
    }, []);

    const getDelayClass = (delay: number) => {
        if (disableHeavyMotion) {
            return `transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`;
        }
        return `transform transition-[opacity,transform] duration-1000 ease-[cubic-bezier(0.2,0.8,0.2,1)] will-change-[opacity,transform] ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`;
    };

    return (
        <section className="relative pt-32 pb-12 lg:pt-48 lg:pb-0 overflow-hidden [perspective:2000px] transition-colors duration-500">
            {/* Background Ambience */}
            <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[radial-gradient(ellipse_at_top,rgba(194,65,12,0.10),transparent_52%)]" />

            <div className={`max-w-7xl mx-auto px-6 flex flex-col items-center text-center z-10 relative transition-all duration-500 ${isChanging ? 'opacity-0 blur-sm scale-[0.98]' : 'opacity-100 blur-0 scale-100'}`}>

                {/* Eyebrow */}
                <div style={{ transitionDelay: '0ms' }} className={`${getDelayClass(0)} relative z-10`}>
                    <p className="mb-4 text-xs font-medium tracking-wide text-orange-400/90">
                        {t.hero.badge}
                    </p>
                </div>

                {/* Title */}
                <div style={{ transitionDelay: '100ms' }} className={`${getDelayClass(100)} relative z-10 max-w-[680px]`}>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight leading-[1.08] mb-6 text-slate-950 dark:text-white">
                        {t.hero.titleLine1}
                        <br />
                        {t.hero.titleLine2}
                    </h1>
                </div>

                {/* Subtitle */}
                <div style={{ transitionDelay: '200ms' }} className={`${getDelayClass(200)} max-w-[680px]`}>
                    <p className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-zinc-300 mb-9 leading-relaxed font-normal">
                        {t.hero.subtitle}
                    </p>
                </div>

                {/* Buttons */}
                <div style={{ transitionDelay: '300ms' }} className={`${getDelayClass(300)} relative z-10 mb-14 md:mb-16`}>
                    <div className="flex flex-col sm:flex-row items-center gap-3.5 justify-center w-full relative">
                        <a
                            href="https://office.sesifoto.my/register"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-[220px] sm:w-auto px-7 py-3.5 bg-[#C2410C] text-white rounded-full font-semibold text-base hover:bg-[#9A3412] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-500 text-center flex items-center justify-center"
                        >
                            {t.hero.startTrial}
                        </a>
                        <a
                            href="https://office.sesifoto.my/login"
                            className="w-[220px] sm:w-auto px-7 py-3.5 bg-white dark:bg-[#18181B] text-slate-800 dark:text-white rounded-full font-semibold text-base hover:bg-slate-50 dark:hover:bg-[#222226] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-500 border border-slate-200 dark:border-white/15 text-center flex items-center justify-center"
                        >
                            <span>{t.hero.viewShowreel}</span>
                        </a>
                    </div>
                </div>

                {/* TRUSTED BY MARQUEE - Full Width Seamless Scroll */}
                <div className="relative w-screen max-w-none ml-[calc(50%-50vw)] mr-[calc(50%-50vw)] mb-6">
                    <div className="relative z-[60] w-full pt-0 pb-8 overflow-x-clip overflow-y-visible">
                        {/* Scrolling Content - Multiple Copies for Full Coverage */}
                        <div className={`flex w-max items-center text-center gap-6 select-none will-change-transform touch-pan-y ${disableHeavyMotion ? '' : 'hero-marquee-scroll hover:[animation-play-state:paused]'}`}>
                            {/* 2 copies for continuous scrolling coverage */}
                            {[...Array(disableHeavyMotion ? 1 : 2)].map((_, groupIndex) => (
                                <div key={groupIndex} className="flex items-center gap-6 flex-shrink-0">
                                    {/* Current Hardcoded Studios */}
                                    <StudioLogo src="/img/rangka.png" name="Rangka Studio" link="https://www.instagram.com/rangkastudio" />
                                    <StudioLogo
                                        src="/img/sedetik.png"
                                        name="Sedetik Studio"
                                        link="https://www.instagram.com/sedetik.studio/"
                                        wrapperClassName="min-w-[86px] md:min-w-[112px] w-[86px] md:w-[112px] h-10 md:h-14"
                                        imgClassName="max-h-10 md:max-h-14"
                                    />
                                    <StudioLogo
                                        src="/img/duo.PNG"
                                        name="The Duo Studio"
                                        link="https://linktr.ee/theduostudio.co"
                                        wrapperClassName="min-w-[86px] md:min-w-[112px] w-[86px] md:w-[112px] h-10 md:h-14"
                                        imgClassName="max-h-10 md:max-h-14"
                                    />
                                    <StudioLogo src="/img/gr.png" name="Golden Ring Studios" link="https://www.instagram.com/goldenring.studios/" />

                                    {/* 21 Placeholder SVGs */}
                                    {SVG_STUDIOS.map((studio, i) => (
                                        <StudioLogo
                                            key={`svg-${i}`}
                                            src={studio.src}
                                            name={studio.name}
                                            link={studio.link}
                                        />
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>



                {/* DYNAMIC THEME-AWARE INTERFACE */}
                <div className={`w-full max-w-6xl relative ${getDelayClass(400)}`}>
                    {/* Mockup Container */}
                    <div className={`rounded-2xl shadow-2xl overflow-hidden ring-1 relative z-10 flex text-left font-sans antialiased w-full md:h-[680px] transition-colors duration-500 ${theme === 'dark' ? 'bg-[#050505] ring-white/10' : 'bg-white ring-black/5'}`}>
                        {/* SIDEBAR */}
                        <Sidebar theme={theme} />

                        {/* MAIN CONTENT AREA */}
                        <div className={`flex-1 flex flex-col min-w-0 transition-colors duration-500 ${theme === 'dark' ? 'bg-[#0A0A0A]' : 'bg-[#FAFAFA]'}`}>
                            <DashboardView theme={theme} />
                        </div>
                    </div>
                </div>




            </div>

            {/* SOCIAL PROOF STATS - CLEAN CENTER ALIGNED */}
            <div style={{ transitionDelay: '400ms' }} className={`${getDelayClass(400)} relative z-10 mt-10 md:mt-14 mb-4 grid grid-cols-3 divide-x divide-slate-200 dark:divide-white/10 w-full max-w-5xl mx-auto px-3 md:px-0`}>

                {/* Stat 1 */}
                <div className="flex flex-col items-center justify-center px-2 sm:px-4 md:px-8">
                    <span className="text-xl sm:text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-1 md:mb-2 tracking-tight leading-none tabular-nums">
                        <span className="hidden md:inline">{t.hero.stats.studios.value}</span>
                        <span className="md:hidden">{t.hero.stats.studios.mobileValue ?? t.hero.stats.studios.value}</span>
                    </span>
                    <p className="uppercase font-medium text-slate-500 dark:text-zinc-400 text-[11px] sm:text-xs tracking-wider text-center leading-snug">
                        {t.hero.stats.studios.label}<br className="hidden md:block" />
                        <span className="text-slate-400 dark:text-zinc-500 block md:inline"> {t.hero.stats.studios.subLabel}</span>
                    </p>
                </div>

                {/* Stat 2 */}
                <div className="flex flex-col items-center justify-center px-2 sm:px-4 md:px-8">
                    <span className="text-xl sm:text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-1 md:mb-2 tracking-tight leading-none whitespace-nowrap tabular-nums">
                        {t.hero.stats.sales.value}
                    </span>
                    <p className="uppercase font-medium text-slate-500 dark:text-zinc-400 text-[11px] sm:text-xs tracking-wider leading-snug text-center">
                        {t.hero.stats.sales.label}<br className="hidden md:block" />
                        <span className="text-slate-400 dark:text-zinc-500 block md:inline"> {t.hero.stats.sales.subLabel}</span>
                    </p>
                </div>

                {/* Stat 3 */}
                <div className="flex flex-col items-center justify-center px-2 sm:px-4 md:px-8">
                    <span className="text-xl sm:text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-1 md:mb-2 tracking-tight leading-none tabular-nums">{t.hero.stats.origin.value}</span>
                    <p className="uppercase font-medium text-slate-500 dark:text-zinc-400 text-[11px] sm:text-xs tracking-wider text-center leading-snug">
                        {t.hero.stats.origin.label}
                    </p>
                </div>

            </div>

            <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-b from-transparent via-studio-paper/70 to-studio-paper dark:via-studio-black/60 dark:to-studio-black"></div>
        </section >
    );
};

// ==========================================
// SUB-COMPONENTS
// ==========================================

const Sidebar = ({ theme }: { theme: string }) => {
    const isDark = theme === 'dark';

    return (
        <div className={`hidden md:flex w-64 border-r flex-col shrink-0 transition-colors duration-500 ${isDark ? 'border-white/5 bg-black' : 'border-slate-200 bg-white'}`}>
            {/* Brand */}
            {/* <div className="h-16 flex items-center px-6">
                <span className={`font-black text-xl tracking-wide ${isDark ? 'text-white' : 'text-slate-900'}`}>SESIFOTO.MY</span>
            </div> */}
            <div className="h-16 flex items-center px-6">
                <img
                    src="/img/sesifoto-logo-dark.webp"
                    alt="SesiFoto Logo"
                    width={160}
                    height={40}
                    className={`h-8 w-auto object-contain ${isDark ? '' : 'invert brightness-0'}`}
                />
            </div>

            {/* Navigation */}
            <div className="flex-1 px-3 py-4 space-y-8 overflow-y-auto custom-scrollbar">
                {/* Main Group */}
                <div>
                    <p className={`px-3 text-[10px] font-medium uppercase tracking-wider mb-2 ${isDark ? 'text-zinc-500' : 'text-slate-400'}`}>Main</p>
                    <div className="space-y-0.5">
                        <NavItem icon={<LayoutDashboard size={14} />} label="Dashboard" active={true} theme={theme} />
                        <NavItem icon={<CalendarIcon size={14} />} label="Calendar" theme={theme} />
                        <NavItem icon={<FileText size={14} />} label="Bookings" theme={theme} />
                        <NavItem icon={<Users size={14} />} label="Photographer" theme={theme} />
                        <NavItem icon={<CreditCard size={14} />} label="Payments" theme={theme} />
                        <NavItem icon={<FileText size={14} />} label="Reports" theme={theme} />
                    </div>
                </div>

                {/* Settings Group */}
                <div>
                    <p className={`px-3 text-[10px] font-medium uppercase tracking-wider mb-2 ${isDark ? 'text-zinc-500' : 'text-slate-400'}`}>Settings</p>
                    <div className="space-y-0.5">
                        <NavItem icon={<Settings size={14} />} label="General" hasArrow theme={theme} />
                        <NavItem icon={<FileText size={14} />} label="Bookings" hasArrow theme={theme} />
                        <NavItem icon={<Zap size={14} />} label="Integrations" hasArrow theme={theme} />
                    </div>
                </div>
            </div>

            {/* Sidebar Footer - Agency Plan */}
            <div className={`p-4 border-t ${isDark ? 'border-white/5' : 'border-slate-100'}`}>
                <div className={`rounded-lg p-3 border ${isDark ? 'bg-zinc-900/50 border-white/5' : 'bg-slate-50 border-slate-200'}`}>
                    <div className="flex justify-between items-center mb-2">
                        <span className={`text-[9px] font-bold uppercase tracking-wider ${isDark ? 'text-zinc-500' : 'text-slate-400'}`}>CURRENT PLAN</span>
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                    </div>
                    <div className="flex justify-between items-center mb-4">
                        <span className="bg-studio-primary/15 text-orange-300 border border-studio-primary/30 text-[10px] font-semibold px-2 py-0.5 rounded-full">Studio Plan</span>
                        <ChevronRight size={12} className={isDark ? 'text-zinc-600' : 'text-slate-400'} />
                    </div>
                    <div className={`flex items-center gap-3 pt-3 border-t ${isDark ? 'border-white/5' : 'border-slate-200'}`}>
                        <div className={`w-8 h-8 rounded flex items-center justify-center text-xs font-bold ${isDark ? 'bg-zinc-800 text-zinc-400' : 'bg-slate-200 text-slate-500'}`}>SK</div>
                        <div className="flex-1 min-w-0">
                            <p className={`text-xs font-bold truncate ${isDark ? 'text-white' : 'text-slate-800'}`}>StudioKu</p>
                            <p className={`text-[10px] truncate ${isDark ? 'text-zinc-500' : 'text-slate-500'}`}>studio@infyra.my</p>
                        </div>
                        <ChevronsUpDown size={12} className={isDark ? 'text-zinc-600' : 'text-slate-400'} />
                    </div>
                </div>
            </div>
        </div>
    );
};

const NavItem = ({ icon, label, active = false, hasArrow = false, theme }: { icon: React.ReactNode, label: string, active?: boolean, hasArrow?: boolean, theme: string }) => {
    const isDark = theme === 'dark';

    // Active Styles
    const activeClass = isDark
        ? 'bg-zinc-900 border-zinc-800 text-white'
        : 'bg-orange-50 border-orange-100 text-slate-900';

    // Inactive Styles
    const inactiveClass = isDark
        ? 'hover:bg-zinc-900/50 border-transparent text-zinc-400 hover:text-zinc-200'
        : 'hover:bg-slate-50 border-transparent text-slate-500 hover:text-slate-800';

    const iconColor = active ? 'text-[#FF6B2C]' : (isDark ? 'text-zinc-500 group-hover:text-zinc-300' : 'text-slate-400 group-hover:text-slate-600');

    return (
        <div className={`flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer group transition-colors border ${active ? activeClass : inactiveClass}`}>
            <div className="flex items-center gap-3">
                <span className={iconColor}>{icon}</span>
                <span className="text-sm font-medium">{label}</span>
            </div>
            {active && <div className="w-1.5 h-1.5 rounded-full bg-[#FF6B2C]"></div>}
            {hasArrow && <ChevronRight size={14} className={isDark ? 'text-zinc-600' : 'text-slate-300'} />}
        </div>
    );
};


// VIEW: UNIFIED DASHBOARD (Theme Aware)
const DashboardView = ({ theme }: { theme: string }) => {
    const isDark = theme === 'dark';

    // Chart Data (7 Days) - Flat then spike
    // Using simple cubic bezier approximation for smooth curve
    // Points: (0,100), (20,100), (40,100), (60,90), (75,30), (90,20), (100,60)
    const chartPath = "M0,100 C20,100 40,100 50,100 C60,100 65,90 70,60 C75,30 85,15 90,25 C95,35 100,60 100,60";
    const chartArea = `${chartPath} L100,100 L0,100 Z`;

    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

    return (
        <div className={`flex flex-col h-full overflow-hidden font-sans ${isDark ? 'bg-black text-white' : 'bg-white text-slate-900'}`}>
            {/* Header */}
            <div className={`p-5 md:p-8 pb-0 shrink-0 flex flex-wrap items-start justify-between gap-3`}>
                <div>
                    <h2 className={`text-xl md:text-3xl font-bold mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>Overview</h2>
                    <p className={`text-xs md:text-sm ${isDark ? 'text-zinc-400' : 'text-slate-500'}`}>Welcome back, Studio Owner. Here's your daily breakdown.</p>
                </div>
                <div className="hidden sm:flex items-center gap-3">
                    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border ${isDark ? 'bg-zinc-900 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'}`}>
                        <LayoutDashboard size={14} />
                        <span className="text-sm font-medium">Overview</span>
                    </div>
                    <div className={`w-8 h-8 flex items-center justify-center rounded-lg border ${isDark ? 'border-white/10 text-zinc-500' : 'border-slate-200 text-slate-400'}`}>
                        <Lightbulb size={14} />
                    </div>
                    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border ${isDark ? 'bg-zinc-900 border-white/10 text-zinc-300' : 'bg-slate-50 border-slate-200 text-slate-600'}`}>
                        <span className="text-sm">Last 7 Days</span>
                        <ChevronRight className="rotate-90" size={12} />
                    </div>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className={`flex-1 p-5 md:p-8 overflow-y-auto grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 custom-scrollbar`}>

                {/* Left Column: Stats & Chart */}
                <div className="lg:col-span-2 flex flex-col gap-4 md:gap-6">
                    {/* Stats Row */}
                    <div className="grid grid-cols-2 gap-3 md:gap-6">
                        {/* Box 1: Total Sales */}
                        <div className={`p-4 md:p-6 rounded-2xl border ${isDark ? 'bg-[#0A0A0A] border-white/5' : 'bg-slate-50 border-slate-200'}`}>
                            <div className="flex justify-between items-start mb-3 md:mb-6">
                                <p className={`text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-zinc-400' : 'text-slate-500'}`}>TOTAL SALES</p>
                                <div className={`w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center ${isDark ? 'bg-orange-900/20 text-orange-500' : 'bg-orange-100 text-orange-600'}`}>
                                    <span className="font-sans text-[11px] font-bold">RM</span>
                                </div>
                            </div>
                            <h3 className={`text-xl md:text-3xl font-bold mb-1 md:mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>RM 730.00</h3>
                            <p className="text-[11px] md:text-xs font-semibold text-green-500 flex items-center gap-1">
                                <TrendingUp size={12} /> +24.8% <span className={`hidden sm:inline font-normal ${isDark ? 'text-zinc-500' : 'text-slate-400'}`}>vs last period</span>
                            </p>
                        </div>

                        {/* Box 2: Total Bookings */}
                        <div className={`p-4 md:p-6 rounded-2xl border ${isDark ? 'bg-[#0A0A0A] border-white/5' : 'bg-slate-50 border-slate-200'}`}>
                            <div className="flex justify-between items-start mb-3 md:mb-6">
                                <p className={`text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-zinc-400' : 'text-slate-500'}`}>TOTAL BOOKINGS</p>
                                <div className={`w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center ${isDark ? 'bg-blue-900/20 text-blue-500' : 'bg-blue-100 text-blue-600'}`}>
                                    <CalendarIcon size={14} />
                                </div>
                            </div>
                            <h3 className={`text-xl md:text-3xl font-bold mb-1 md:mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>3</h3>
                            <p className="text-[11px] md:text-xs font-semibold text-green-500 flex items-center gap-1">
                                <TrendingUp size={12} /> +12.5% <span className={`hidden sm:inline font-normal ${isDark ? 'text-zinc-500' : 'text-slate-400'}`}>vs last period</span>
                            </p>
                        </div>
                    </div>

                    {/* Sales Overview Chart */}
                    <div className={`flex-1 p-6 rounded-2xl border flex flex-col justify-between ${isDark ? 'bg-[#0A0A0A] border-white/5' : 'bg-slate-50 border-slate-200'}`}>
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <h4 className={`flex items-center gap-2 font-bold mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                                    <span className="text-orange-500"><Zap size={14} fill="currentColor" /></span>
                                    Sales Overview
                                </h4>
                                <p className={`text-xs ${isDark ? 'text-zinc-500' : 'text-slate-500'}`}>Revenue performance over time</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                                <span className={`text-xs ${isDark ? 'text-zinc-400' : 'text-slate-600'}`}>Revenue</span>
                            </div>
                        </div>

                        {/* Chart Area */}
                        <div className="relative h-48 w-full mt-4 flex flex-col justify-end">
                            <div className="flex-1 relative w-full mb-6">
                                {/* Grid Lines */}
                                <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                                    {[400, 300, 200, 100].map((val, i) => (
                                        <div key={i} className="flex items-center w-full">
                                            <span className={`text-[10px] w-12 ${isDark ? 'text-zinc-600' : 'text-slate-400'}`}>RM {val}</span>
                                            <div className={`h-px flex-1 ${isDark ? 'bg-white/5' : 'bg-slate-200'}`}></div>
                                        </div>
                                    ))}
                                </div>

                                {/* SVG Curve */}
                                <svg className="w-full h-full absolute inset-0 pl-12 pt-2" preserveAspectRatio="none" viewBox="0 0 100 100">
                                    <defs>
                                        <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
                                            <stop offset="0%" stopColor="#f97316" stopOpacity="0.5" />
                                            <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
                                        </linearGradient>
                                    </defs>
                                    <path d={chartArea} fill="url(#chartGradient)" />
                                    <path d={chartPath} fill="none" stroke="#f97316" strokeWidth="3" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>

                            {/* X-Axis Labels */}
                            <div className="flex justify-between pl-12 pr-0 text-[10px] text-zinc-500 font-medium uppercase tracking-wide">
                                {days.map((day, i) => (
                                    <span key={i}>{day}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Sidebar */}
                <div className={`p-6 rounded-2xl border flex flex-col ${isDark ? 'bg-[#0A0A0A] border-white/5' : 'bg-slate-50 border-slate-200'}`}>
                    <div className="mb-6">
                        <h3 className={`text-xl font-bold mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>Popular</h3>
                        <p className={`text-xs ${isDark ? 'text-zinc-500' : 'text-slate-500'}`}>Most booked items</p>
                    </div>

                    {/* Tabs */}
                    <div className={`flex p-1 rounded-lg mb-8 ${isDark ? 'bg-zinc-900 border border-white/5' : 'bg-white border border-slate-200'}`}>
                        <button className={`flex-1 py-1.5 text-xs font-medium rounded-md ${isDark ? 'bg-zinc-800 text-white shadow-sm' : 'bg-slate-100 text-slate-900'}`}>Themes</button>
                        <button className={`flex-1 py-1.5 text-xs font-medium rounded-md ${isDark ? 'text-zinc-500 hover:text-zinc-300' : 'text-slate-400 hover:text-slate-600'}`}>Add-ons</button>
                    </div>

                    {/* List */}
                    <div className="space-y-8 flex-1">
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <span className={`text-sm font-semibold flex gap-2 ${isDark ? 'text-white' : 'text-slate-800'}`}>
                                    <span className={`px-1.5 rounded text-[10px] flex items-center ${isDark ? 'bg-zinc-800 text-zinc-400' : 'bg-slate-200 text-slate-500'}`}>#1</span>
                                    Set Halaman Kampung
                                </span>
                                <span className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>67%</span>
                            </div>
                            <div className={`w-full h-1.5 rounded-full overflow-hidden ${isDark ? 'bg-zinc-800' : 'bg-slate-200'}`}>
                                <div className="h-full bg-[#f97316] w-[67%] rounded-full"></div>
                            </div>
                            <p className={`text-[10px] text-right mt-1 ${isDark ? 'text-zinc-600' : 'text-slate-400'}`}>2 bookings</p>
                        </div>

                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <span className={`text-sm font-semibold flex gap-2 ${isDark ? 'text-white' : 'text-slate-800'}`}>
                                    <span className={`px-1.5 rounded text-[10px] flex items-center ${isDark ? 'bg-zinc-800 text-zinc-400' : 'bg-slate-200 text-slate-500'}`}>#2</span>
                                    Set Ruang Mesra
                                </span>
                                <span className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>33%</span>
                            </div>
                            <div className={`w-full h-1.5 rounded-full overflow-hidden ${isDark ? 'bg-zinc-800' : 'bg-slate-200'}`}>
                                <div className="h-full bg-[#f97316] w-[33%] rounded-full"></div>
                            </div>
                            <p className={`text-[10px] text-right mt-1 ${isDark ? 'text-zinc-600' : 'text-slate-400'}`}>1 booking</p>
                        </div>
                    </div>

                    <button className="mt-auto flex items-center gap-2 text-xs text-[#f97316] font-medium hover:underline">
                        View Themes <ExternalLink size={12} />
                    </button>
                </div>

            </div>
        </div>
    );
};

export default Hero;
