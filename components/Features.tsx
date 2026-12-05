import React from 'react';
import GlassCard from './ui/GlassCard';
import Reveal from './ui/Reveal';
import { useLanguage } from '../contexts/LanguageContext';
import { useTranslations } from '../translations';
import { LayoutDashboard, Calendar, CheckCircle2, ShieldCheck, FileSpreadsheet, Ticket, ArrowRight, Download, Search, Filter, Users, MessageCircle, PhoneCall } from 'lucide-react';
import { sanitizeRichHtml } from '../utils/sanitizeHtml';
import bookingFormImage from '../assets/feature-cards/booking-form.webp';
import exportDataImage from '../assets/feature-cards/export-data.webp';
import automaticReceiptImage from '../assets/feature-cards/automatic-receipt.webp';
import quickSearchImage from '../assets/feature-cards/quick-search.webp';
import googleCalendarImage from '../assets/feature-cards/google-calendar.webp';
import telegramNotificationImage from '../assets/feature-cards/telegram-notification.webp';
import voucherManagementImage from '../assets/feature-cards/voucher-management.webp';
import whatsappAutomationImage from '../assets/feature-cards/whatsapp-automation.webp';
import photographerPayrollImage from '../assets/feature-cards/photographer-payroll.webp';
import leadManagementImage from '../assets/feature-cards/lead-management.webp';

const rawFeatureImages = [
   bookingFormImage,
   exportDataImage,
   automaticReceiptImage,
   quickSearchImage,
   googleCalendarImage,
   telegramNotificationImage,
   voucherManagementImage,
   whatsappAutomationImage,
   photographerPayrollImage,
   leadManagementImage,
];

const getRawFeatureImage = (title: string) => {
   const normalized = title.toLowerCase();
   let index = -1;

   if (normalized.includes('borang') || normalized.includes('booking form')) index = 0;
   else if (normalized.includes('eksport') || normalized.includes('export')) index = 1;
   else if (normalized.includes('resit') || normalized.includes('receipt') || normalized.includes('invoice')) index = 2;
   else if (normalized.includes('carian') || normalized.includes('search')) index = 3;
   else if (normalized.includes('calendar')) index = 4;
   else if (normalized.includes('telegram')) index = 5;
   else if (normalized.includes('baucar') || normalized.includes('voucher')) index = 6;
   else if (normalized.includes('whatsapp')) index = 7;
   else if (normalized.includes('jurugambar') || normalized.includes('photographer') || normalized.includes('payout')) index = 8;
   else if (normalized.includes('lead')) index = 9;

   return index >= 0 ? rawFeatureImages[index] : null;
};

const BentoIllustration = ({ title, description, tier, bgClass, textClass, icon }: { title: string, description?: string, tier?: string, bgClass: string, textClass: string, icon: React.ReactNode }) => {
   const normalized = title.toLowerCase();
   const rawImage = getRawFeatureImage(title);
   const isPrime = tier === 'prime';

   const Wrapper = ({ children, align = 'center' }: { children: React.ReactNode, align?: 'center' | 'end' | 'start' }) => (
      <div className={`w-full h-44 md:h-48 rounded-t-2xl opacity-90 bg-gradient-to-br ${bgClass} overflow-hidden flex items-${align} justify-center p-4 relative`}>
         <div className={`absolute top-4 left-4 w-9 h-9 rounded-xl bg-white/70 dark:bg-black/30 backdrop-blur-md flex items-center justify-center shadow-sm border border-white/50 dark:border-white/10 z-30 ${textClass}`}>
            {icon}
         </div>
         {children}
      </div>
   );

   if (rawImage && description) {
      return (
         <div
            className="relative flex h-full min-w-0 w-full flex-col overflow-hidden rounded-[1.4rem] border border-white/10 bg-[#141416] sm:rounded-[1.75rem]"
            style={{ contain: 'layout paint style' }}
         >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1A1A1E]">
               <img
                  src={rawImage}
                  alt={`${title} feature concept`}
                  loading="lazy"
                  decoding="async"
                  width={960}
                  height={720}
                  className="relative z-10 h-full w-full object-cover object-center"
               />
               <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-[#141416] via-[#141416]/75 to-transparent" />
            </div>

            <div className="relative flex flex-1 flex-col px-5 pb-5 pt-4 sm:px-6 sm:pb-6 sm:pt-5">
               <h4 className="mb-2 text-lg font-semibold leading-tight text-white sm:text-xl">{title}</h4>
               <p className="text-sm leading-relaxed text-zinc-400">{description}</p>
            </div>
         </div>
      );
   }

   if (normalized.includes('borang') || normalized.includes('booking form')) {
      return (
         <Wrapper align="end">
            <div className="w-36 h-28 bg-white/95 dark:bg-zinc-800/95 rounded-t-xl shadow-xl p-3 flex flex-col gap-2 relative z-10 transition-transform group-hover:-translate-y-2 duration-500">
               <div className="w-16 h-2 bg-slate-200 dark:bg-zinc-600 rounded"></div>
               <div className="w-full h-5 bg-slate-100 dark:bg-zinc-700/50 rounded"></div>
               <div className="w-full h-5 bg-slate-100 dark:bg-zinc-700/50 rounded"></div>
               <div className="w-full h-7 bg-orange-500 rounded mt-auto flex items-center justify-center">
                  <div className="w-8 h-1 bg-white/50 rounded flex-shrink-0"></div>
               </div>
            </div>
         </Wrapper>
      );
   }

   if (normalized.includes('eksport') || normalized.includes('export')) {
      return (
         <Wrapper>
            <div className="w-40 h-24 bg-white/95 dark:bg-zinc-800/95 rounded-lg shadow-xl flex flex-col overflow-hidden relative z-10 transition-transform group-hover:scale-105 duration-500 hover:rotate-1">
               <div className="h-5 bg-amber-500 flex items-center px-2 gap-1.5">
                  <div className="w-2.5 h-2.5 bg-white/50 rounded-sm"></div>
                  <div className="w-16 h-1 bg-white/50 rounded"></div>
               </div>
               <div className="flex-1 flex flex-col p-2 gap-1.5">
                  {[1, 2, 3].map(i => (
                     <div key={i} className="flex gap-1.5 pb-1">
                        <div className="h-2 w-8 bg-slate-200 dark:bg-zinc-600 rounded"></div>
                        <div className="h-2 w-16 bg-slate-100 dark:bg-zinc-700 rounded"></div>
                        <div className="h-2 w-6 bg-slate-200 dark:bg-zinc-600 rounded"></div>
                     </div>
                  ))}
               </div>
            </div>
         </Wrapper>
      );
   }

   if (normalized.includes('resit') || normalized.includes('receipt') || normalized.includes('invoice')) {
      return (
         <Wrapper>
            <div className="w-28 bg-white/95 dark:bg-zinc-800/95 rounded-lg shadow-xl p-4 flex flex-col items-center gap-2 relative z-10 transition-transform group-hover:-translate-y-2 duration-500">
               <div className="w-6 h-6 bg-rose-500 rounded-full flex items-center justify-center mb-1 shadow-md">
                  <CheckCircle2 className="w-4 h-4 text-white" />
               </div>
               <div className="w-16 h-1.5 bg-slate-300 dark:bg-zinc-500 rounded"></div>
               <div className="w-12 h-1 bg-slate-200 dark:bg-zinc-600 rounded"></div>
               <div className="w-full border-t border-dashed border-slate-300 dark:border-zinc-700 my-1"></div>
               <div className="w-full flex justify-between">
                  <div className="w-10 h-1 bg-slate-200 dark:bg-zinc-600 rounded"></div>
                  <div className="w-8 h-1 bg-rose-400 rounded"></div>
               </div>
            </div>
         </Wrapper>
      );
   }

   if (normalized.includes('carian') || normalized.includes('search')) {
      return (
         <Wrapper>
            <div className="flex flex-col items-center justify-center w-full gap-3 relative z-10 min-w-full">
               <div className="w-full max-w-[160px] h-8 bg-white/95 dark:bg-zinc-800/95 rounded-full shadow-lg flex items-center px-3 gap-2 transition-transform group-hover:-translate-y-1 duration-500 mx-auto">
                  <Search className="w-3.5 h-3.5 text-orange-400" />
                  <div className="w-16 h-1.5 bg-slate-200 dark:bg-zinc-600 rounded"></div>
                  <div className="ml-auto w-3 h-3 bg-slate-100 dark:bg-zinc-700 rounded text-[8px] flex items-center justify-center text-slate-400">⌘</div>
               </div>
               <div className="w-full max-w-[140px] bg-white/90 dark:bg-zinc-800/90 rounded-xl shadow-lg flex items-center px-2 py-2 gap-2 backdrop-blur-sm -mt-1 opacity-70 group-hover:opacity-100 transition-opacity mx-auto">
                  <div className="w-5 h-5 rounded-full bg-orange-100 dark:bg-orange-900/50 flex-shrink-0"></div>
                  <div className="flex flex-col gap-1 w-full">
                     <div className="w-16 h-1.5 bg-slate-300 dark:bg-zinc-500 rounded"></div>
                     <div className="w-10 h-1.5 bg-slate-200 dark:bg-zinc-700 rounded"></div>
                  </div>
               </div>
            </div>
         </Wrapper>
      );
   }

   if (normalized.includes('calendar')) {
      return (
         <Wrapper>
            <div className="w-40 h-28 bg-white/95 dark:bg-zinc-800/95 rounded-xl shadow-xl flex flex-col overflow-hidden relative z-10 transition-transform group-hover:scale-105 duration-500 group-hover:-rotate-1">
               <div className="h-6 bg-red-500 flex items-center px-3 justify-between">
                  <div className="w-16 h-1.5 bg-white/90 rounded"></div>
                  <div className="flex gap-1">
                     <div className="w-1.5 h-1.5 rounded-full bg-white/50"></div>
                     <div className="w-1.5 h-1.5 rounded-full bg-white/50"></div>
                  </div>
               </div>
               <div className="flex-1 grid grid-cols-4 grid-rows-3 gap-[3px] p-2 bg-slate-50 dark:bg-zinc-900">
                  {Array.from({ length: 12 }).map((_, i) => (
                     <div key={i} className={`rounded-sm ${i === 2 || i === 9 ? 'bg-red-400 shadow-sm' : 'bg-white dark:bg-zinc-800'}`}></div>
                  ))}
               </div>
            </div>
         </Wrapper>
      );
   }

   if (normalized.includes('telegram')) {
      return (
         <Wrapper>
            <div className="relative z-10 transition-transform group-hover:-translate-y-2 group-hover:scale-105 duration-500">
               <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center shadow-lg absolute -right-3 -bottom-3 z-20 border-2 border-white dark:border-zinc-800 transition-transform duration-300 group-hover:rotate-[15deg]">
                  <MessageCircle className="w-5 h-5 text-white" />
               </div>
               <div className="w-36 bg-white/95 dark:bg-zinc-800/95 rounded-2xl rounded-br-sm shadow-xl p-3 flex flex-col gap-2 relative z-10">
                  <div className="flex items-center gap-2">
                     <div className="w-5 h-5 rounded-full bg-amber-100 dark:bg-amber-900/50"></div>
                     <div className="w-12 h-1.5 bg-slate-300 dark:bg-zinc-500 rounded"></div>
                  </div>
                  <div className="w-full h-1.5 bg-slate-200 dark:bg-zinc-600 rounded mt-1"></div>
                  <div className="w-2/3 h-1.5 bg-slate-200 dark:bg-zinc-600 rounded"></div>
               </div>
            </div>
         </Wrapper>
      );
   }

   if (normalized.includes('baucar') || normalized.includes('voucher')) {
      return (
         <Wrapper>
            <div className="w-40 h-20 bg-white/95 dark:bg-zinc-800/95 rounded-xl flex shadow-xl relative overflow-hidden z-10 transition-transform group-hover:scale-105 group-hover:rotate-2 duration-500">
               <div className="w-5 h-5 rounded-full bg-slate-50 dark:bg-zinc-900 absolute -left-2.5 top-1/2 -translate-y-1/2 shadow-inner"></div>
               <div className="w-5 h-5 rounded-full bg-slate-50 dark:bg-zinc-900 absolute -right-2.5 top-1/2 -translate-y-1/2 shadow-inner"></div>

               <div className="w-1/3 h-full border-r border-dashed border-slate-300 dark:border-zinc-700 flex items-center justify-center bg-orange-50 dark:bg-orange-500/10">
                  <span className="text-2xl font-black text-orange-500">%</span>
               </div>
               <div className="flex-1 flex flex-col justify-center pl-3 pr-4 gap-2">
                  <div className="w-12 h-2.5 bg-slate-700 dark:bg-zinc-300 rounded"></div>
                  <div className="w-full h-1.5 bg-slate-200 dark:bg-zinc-600 rounded"></div>
                  <div className="flex gap-1 mt-1">
                     <div className="w-4 h-1 bg-slate-200 dark:bg-zinc-600 rounded"></div>
                     <div className="w-4 h-1 bg-slate-200 dark:bg-zinc-600 rounded"></div>
                  </div>
               </div>
            </div>
         </Wrapper>
      );
   }

   if (normalized.includes('whatsapp')) {
      return (
         <Wrapper>
            <div className="w-40 bg-white/95 dark:bg-zinc-800/95 rounded-2xl rounded-bl-sm shadow-xl p-3 flex flex-col gap-2 relative z-10 border-l-[4px] border-l-rose-500 transition-transform group-hover:-translate-y-2 duration-500">
               <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-rose-500 flex items-center justify-center"><PhoneCall className="w-2.5 h-2.5 text-white" /></div>
                  <div className="w-16 h-1.5 bg-slate-700 dark:bg-zinc-300 rounded"></div>
               </div>
               <div className="w-full h-1.5 bg-slate-200 dark:bg-zinc-600 rounded mt-1"></div>
               <div className="w-full h-1.5 bg-slate-200 dark:bg-zinc-600 rounded"></div>
               <div className="w-16 h-1.5 bg-slate-200 dark:bg-zinc-600 rounded"></div>
            </div>
         </Wrapper>
      );
   }

   if (normalized.includes('jurugambar') || normalized.includes('photographer') || normalized.includes('payout')) {
      return (
         <Wrapper align="end">
            <div className="w-full max-w-[180px] h-28 bg-white/95 dark:bg-zinc-800/95 rounded-t-xl shadow-xl flex flex-col relative z-10 transition-transform group-hover:-translate-y-2 duration-500">
               <div className="flex gap-1.5 p-3 pb-2">
                  <div className="w-5 h-5 rounded-full bg-red-100 dark:bg-red-500/30 relative z-30 shadow-sm border border-white dark:border-zinc-700"></div>
                  <div className="w-5 h-5 rounded-full bg-red-200 dark:bg-red-500/40 -ml-3 relative z-20 shadow-sm border border-white dark:border-zinc-700"></div>
                  <div className="w-5 h-5 rounded-full bg-red-300 dark:bg-red-500/50 -ml-3 relative z-10 shadow-sm border border-white dark:border-zinc-700"></div>
               </div>
               <div className="flex-1 flex items-end justify-between gap-1.5 p-3 px-4 pt-0">
                  <div className="w-full h-8 bg-slate-100 dark:bg-zinc-700 rounded-t-md"></div>
                  <div className="w-full h-12 bg-red-400 rounded-t-md shadow-sm group-hover:h-14 transition-all duration-500"></div>
                  <div className="w-full h-6 bg-slate-100 dark:bg-zinc-700 rounded-t-md"></div>
                  <div className="w-full h-10 bg-slate-100 dark:bg-zinc-700 rounded-t-md"></div>
               </div>
            </div>
         </Wrapper>
      );
   }

   if (normalized.includes('lead')) {
      return (
         <Wrapper>
            <div className="w-40 bg-white/95 dark:bg-zinc-800/95 rounded-xl shadow-xl p-3 flex flex-col gap-3 relative z-10 transition-transform group-hover:scale-105 duration-500">
               <div className="flex justify-between items-center">
                  <div className="w-12 h-2 bg-slate-700 dark:bg-zinc-300 rounded"></div>
                  <div className="bg-amber-100 dark:bg-amber-500/20 p-1.5 rounded-md"><Filter className="w-3 h-3 text-amber-500" /></div>
               </div>
               <div className="flex flex-col gap-1.5 mt-1">
                  <div className="w-full rounded p-1.5 bg-slate-50 dark:bg-zinc-800/50 flex justify-between items-center">
                     <div className="w-8 h-1.5 bg-slate-200 dark:bg-zinc-600 rounded"></div>
                     <div className="w-6 h-1.5 bg-amber-400 rounded"></div>
                  </div>
                  <div className="w-full rounded p-1.5 bg-amber-50 dark:bg-amber-500/5 flex justify-between items-center">
                     <div className="w-10 h-1.5 bg-slate-200 dark:bg-zinc-600 rounded"></div>
                     <div className="w-8 h-1.5 bg-amber-500 rounded"></div>
                  </div>
               </div>
            </div>
         </Wrapper>
      );
   }

   // Default Generic Layout
   return (
      <Wrapper>
         <div className="w-20 h-20 bg-white/95 dark:bg-zinc-800/95 rounded-2xl shadow-xl flex items-center justify-center relative z-10 transition-transform group-hover:rotate-6 duration-500">
            <ShieldCheck className="w-8 h-8 text-slate-400" />
         </div>
      </Wrapper>
   );
};

const Features: React.FC = () => {
   const { isChanging } = useLanguage();
   const t = useTranslations();

   // Map bento icon by title so visual meaning stays correct even if card order changes
   const getBentoIcon = (title: string, tier?: string) => {
      const normalized = title.toLowerCase();

      if (normalized.includes('borang') || normalized.includes('booking form')) {
         return <LayoutDashboard className="w-5 h-5" />;
      }
      if (normalized.includes('eksport') || normalized.includes('export')) {
         return <Download className="w-5 h-5" />;
      }
      if (normalized.includes('resit') || normalized.includes('receipt') || normalized.includes('invoice')) {
         return <FileSpreadsheet className="w-5 h-5" />;
      }
      if (normalized.includes('carian') || normalized.includes('search')) {
         return <Search className="w-5 h-5" />;
      }
      if (normalized.includes('calendar')) {
         return <Calendar className="w-5 h-5" />;
      }
      if (normalized.includes('telegram')) {
         return <MessageCircle className="w-5 h-5" />;
      }
      if (normalized.includes('baucar') || normalized.includes('voucher')) {
         return <Ticket className="w-5 h-5" />;
      }
      if (normalized.includes('whatsapp')) {
         return <MessageCircle className="w-5 h-5" />;
      }
      if (normalized.includes('jurugambar') || normalized.includes('photographer') || normalized.includes('payout')) {
         return <Users className="w-5 h-5" />;
      }
      if (normalized.includes('lead')) {
         return <Filter className="w-5 h-5" />;
      }

      return tier === 'prime'
         ? <Filter className="w-5 h-5" />
         : <ShieldCheck className="w-5 h-5" />;
   };

   const getBentoStyle = (title: string, tier?: string) => {
      const normalized = title.toLowerCase();

      if (normalized.includes('borang') || normalized.includes('booking form')) {
         return { bg: "from-orange-50/80 to-orange-100/90 dark:from-orange-500/10 dark:to-orange-500/20", text: "text-orange-600 dark:text-orange-400" };
      }
      if (normalized.includes('eksport') || normalized.includes('export')) {
         return { bg: "from-amber-50/80 to-amber-100/90 dark:from-amber-500/10 dark:to-amber-500/20", text: "text-amber-600 dark:text-amber-400" };
      }
      if (normalized.includes('resit') || normalized.includes('receipt') || normalized.includes('invoice')) {
         return { bg: "from-rose-50/80 to-rose-100/90 dark:from-rose-500/10 dark:to-rose-500/20", text: "text-rose-600 dark:text-rose-400" };
      }
      if (normalized.includes('carian') || normalized.includes('search')) {
         return { bg: "from-orange-50/80 to-amber-50/90 dark:from-orange-500/10 dark:to-amber-500/15", text: "text-orange-600 dark:text-orange-400" };
      }
      if (normalized.includes('calendar')) {
         return { bg: "from-red-50/80 to-red-100/90 dark:from-red-500/10 dark:to-red-500/20", text: "text-red-600 dark:text-red-400" };
      }
      if (normalized.includes('telegram')) {
         return { bg: "from-amber-50/80 to-orange-50/90 dark:from-amber-500/10 dark:to-orange-500/15", text: "text-amber-600 dark:text-amber-400" };
      }
      if (normalized.includes('baucar') || normalized.includes('voucher')) {
         return { bg: "from-orange-100/70 to-orange-200/70 dark:from-orange-500/15 dark:to-orange-500/25", text: "text-orange-600 dark:text-orange-400" };
      }
      if (normalized.includes('whatsapp')) {
         return { bg: "from-rose-50/80 to-orange-50/90 dark:from-rose-500/10 dark:to-orange-500/15", text: "text-rose-600 dark:text-rose-400" };
      }
      if (normalized.includes('jurugambar') || normalized.includes('photographer') || normalized.includes('payout')) {
         return { bg: "from-red-50/80 to-orange-50/90 dark:from-red-500/10 dark:to-orange-500/15", text: "text-red-600 dark:text-red-400" };
      }
      if (normalized.includes('lead')) {
         return { bg: "from-amber-100/60 to-orange-100/70 dark:from-amber-500/15 dark:to-orange-500/20", text: "text-amber-600 dark:text-amber-400" };
      }

      return tier === 'prime'
         ? { bg: "from-orange-50/70 to-orange-100/70 dark:from-orange-500/10 dark:to-orange-500/20", text: "text-orange-600 dark:text-orange-400" }
         : { bg: "from-slate-50/70 to-orange-50/70 dark:from-slate-500/10 dark:to-orange-500/10", text: "text-orange-600 dark:text-orange-400" };
   };

   const toFormattedHtml = (text: string, emphasisClass: string) =>
      sanitizeRichHtml(
         text.replace(/\*(.*?)\*/g, `<em class="${emphasisClass}">$1</em>`)
      );

   return (
      <section id="features" className="py-16 md:py-24 relative bg-transparent overflow-hidden">

         <div className={`max-w-7xl mx-auto px-6 relative z-10 transition-all duration-500 ${isChanging ? 'opacity-0 blur-sm' : 'opacity-100 blur-0'}`}>

            {/* HEADER */}
            <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16 w-full px-4">
               <Reveal width="100%">
                  <h2 className="text-3xl md:text-5xl font-semibold tracking-tight mb-5 text-slate-900 dark:text-white leading-tight">
                     {t.features.titleLine1} <br />
                     <span className="text-slate-600 dark:text-zinc-400">
                        {t.features.titleLine2}
                     </span>
                  </h2>
               </Reveal>
               <Reveal delay={100} width="100%">
                  <p className="text-base md:text-lg text-slate-600 dark:text-zinc-400 leading-relaxed max-w-2xl mx-auto">
                     {t.features.subtitle}
                  </p>
               </Reveal>
            </div>

            {/* 5 PILLAR FEATURES */}
            <div className="flex flex-col gap-10 md:gap-12 mb-24">
               {t.features.list?.map((feature: any, index: number) => {
                  const isLeft = index % 2 === 0;

                  return (
                     <Reveal key={index} className="w-full">
                        {/* Card Container Wrapper */}
                        <div className="rounded-[1.75rem] border border-slate-200/80 bg-white dark:border-white/10 dark:bg-[#141416] p-6 md:p-10 lg:p-12 overflow-hidden relative">

                           <div className={`flex flex-col ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-10 md:gap-8 lg:gap-16 relative z-10`}>

                              {/* TEXT CONTENT */}
                              <div className="flex-1 w-full md:w-7/12 lg:w-1/2">
                                 <p className="mb-4 font-mono text-xs font-medium tracking-widest text-orange-400/90">
                                    0{index + 1}
                                 </p>

                                 <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 dark:text-white mb-4 leading-tight">
                                    {feature.title}
                                 </h3>

                                 <p className="text-base md:text-lg text-slate-600 dark:text-zinc-400 mb-6 leading-relaxed"
                                    dangerouslySetInnerHTML={{ __html: toFormattedHtml(feature.description, 'text-slate-700 dark:text-zinc-200 font-medium not-italic') }}
                                 />

                                 <ul className="space-y-3.5">
                                    {feature.checkpoints?.map((point: string, i: number) => (
                                       <li key={i} className="flex items-center gap-3 text-sm md:text-base text-slate-700 dark:text-zinc-300 font-medium">
                                          <div className="w-5 h-5 rounded-full bg-orange-500/15 flex items-center justify-center text-orange-400 shrink-0">
                                             <CheckCircle2 size={12} strokeWidth={2.5} />
                                          </div>
                                          <span dangerouslySetInnerHTML={{ __html: toFormattedHtml(point, 'text-slate-900 dark:text-white not-italic') }} />
                                       </li>
                                    ))}
                                 </ul>

                                 {/* Optional Demo Link */}
                                 {feature.demoLink && (
                                    <div className="mt-7">
                                       <a
                                          href={feature.demoLink}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="inline-flex items-center gap-2 rounded-full border border-orange-500/25 bg-orange-500/10 px-4 py-2 text-sm font-semibold text-[#c2410c] dark:text-orange-300 hover:bg-orange-500/15 transition-colors group/link"
                                       >
                                          {feature.demoLabel}
                                          <ArrowRight size={15} className="transition-transform duration-300 group-hover/link:translate-x-0.5" aria-hidden="true" />
                                       </a>
                                    </div>
                                 )}
                              </div>

                              <div className="flex-1 w-full md:w-5/12 lg:w-1/2">
                                 <div className="relative w-full aspect-[27/25] max-w-[420px] md:max-w-[320px] lg:max-w-[500px] mx-auto flex items-center justify-center">

                                    {/* CONDITIONAL MOCKUPS FOR ALL FEATURES */}
                                    {index === 0 && (
                                       <RemotionLoopMockup
                                          src="/remotion/AntimatedBookingPage.mp4"
                                          title={feature.title}
                                       />
                                    )}
                                    {index === 1 && (
                                       <RemotionLoopMockup
                                          src="/remotion/AnimatedBookingCard.mp4"
                                          title={feature.title}
                                       />
                                    )}
                                    {index === 2 && (
                                       <RemotionLoopMockup
                                          src="/remotion/AnimatedNotificationViews.mp4"
                                          title={feature.title}
                                       />
                                    )}
                                    {index === 3 && (
                                       <RemotionLoopMockup
                                          src="/remotion/AnimatedOperatingHours.mp4"
                                          title={feature.title}
                                       />
                                    )}
                                    {index === 4 && (
                                       <RemotionLoopMockup
                                          src="/remotion/AnimatedDashboard.mp4"
                                          title={feature.title}
                                       />
                                    )}

                                    {/* Fallback for safety or future items */}
                                    {![0, 1, 2, 3, 4].includes(index) && feature.image && (
                                       <GlassCard className={`p-3 bg-white/50 dark:bg-white/5 border border-white/60 dark:border-white/10 shadow-xl shadow-studio-primary/5 dark:shadow-none transition-transform duration-700 hover:scale-[1.02] ${isLeft ? 'rotate-y-2 hover:rotate-y-0' : '-rotate-y-2 hover:rotate-y-0'} origin-center h-full`}>
                                          <div className="relative w-full h-full bg-slate-100 dark:bg-slate-800 shadow-inner rounded-lg overflow-hidden">
                                             <img
                                                src={feature.image}
                                                alt={feature.title}
                                                className="w-full h-full object-cover"
                                                loading="lazy"
                                             />
                                             {/* Reflection Gloss */}
                                             <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-white/10 to-transparent skew-x-12 opacity-50 pointer-events-none"></div>
                                          </div>
                                       </GlassCard>
                                    )}

                                 </div>
                              </div>

                           </div>
                        </div>
                     </Reveal>
                  );
               })}
            </div>

            {/* NEW BENTO GRID SECTION */}
            {t.features.bentoGrid && (
               <div className="relative mt-14 max-w-7xl mx-auto px-0 sm:mt-16 sm:px-2 md:mt-28 lg:px-6">
                  <div className="relative z-10 text-center mb-10 sm:mb-12 md:mb-14 w-full max-w-4xl mx-auto px-4">
                     <Reveal width="100%">
                        <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 dark:text-white mb-3 leading-tight">{t.features.bentoGrid.title}</h3>
                     </Reveal>
                     <Reveal delay={100} width="100%">
                        <p className="text-base md:text-lg text-slate-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">{t.features.bentoGrid.subtitle}</p>
                     </Reveal>
                  </div>

                  <div className="relative z-10">
                     <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6" style={{ gridAutoRows: '1fr' }}>
                        {(t.features.bentoGrid.items || []).map((item: any, index: number) => {
                           const { bg, text } = getBentoStyle(item.title, 'all');
                           return (
                              <Reveal key={item.title} delay={(index + 1) * 75} width="100%" className="flex h-full">
                                 <div className="h-full w-full">
                                    <BentoIllustration title={item.title} description={item.description} tier="all" bgClass={bg} textClass={text} icon={getBentoIcon(item.title, 'all')} />
                                 </div>
                              </Reveal>
                           );
                        })}
                     </div>
                  </div>
               </div>
            )}

         </div>
      </section >
   );
};

// ==========================================
// FEATURE MOCKUPS
// ==========================================

const RemotionLoopMockup: React.FC<{ src: string; title: string; poster?: string }> = ({ src, title }) => {
   const cacheKey = '20260307d';
   const resolvedSrc = `${src}?v=${cacheKey}`;
   const containerRef = React.useRef<HTMLDivElement | null>(null);
   const videoRef = React.useRef<HTMLVideoElement | null>(null);

   // Force muted + inline attributes on mount (required for autoplay policy)
   React.useEffect(() => {
      const video = videoRef.current;
      if (!video) return;
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;
      video.setAttribute('playsinline', 'true');
      video.setAttribute('webkit-playsinline', 'true');
   }, []);

   // Play when near viewport, pause when fully off-screen
   React.useEffect(() => {
      const container = containerRef.current;
      const video = videoRef.current;
      if (!container || !video) return;

      if (typeof IntersectionObserver === 'undefined') {
         requestAnimationFrame(() => video.play().catch(() => { }));
         return;
      }

      let playReq: number;
      const observer = new IntersectionObserver(
         ([entry]) => {
            if (entry.isIntersecting) {
               playReq = requestAnimationFrame(() => {
                  try {
                     const playPromise = video.play();
                     if (playPromise !== undefined) {
                        playPromise.catch(() => { });
                     }
                  } catch (e) { }
               });
            } else {
               requestAnimationFrame(() => {
                  try {
                     video.pause();
                  } catch (e) { }
               });
            }
         },
         { threshold: 0, rootMargin: '200px' } // Pre-play 200px before it enters the screen
      );

      observer.observe(container);
      return () => {
         cancelAnimationFrame(playReq);
         observer.disconnect();
      };
   }, []);

   // Resume when tab becomes visible if still in viewport
   React.useEffect(() => {
      const video = videoRef.current;
      if (!video) return;
      const onVisibility = () => {
         if (document.visibilityState !== 'visible') return;
         const container = containerRef.current;
         if (!container) return;
         const rect = container.getBoundingClientRect();
         if (rect.bottom > 0 && rect.top < window.innerHeight) video.play().catch(() => { });
      };
      document.addEventListener('visibilitychange', onVisibility);
      return () => document.removeEventListener('visibilitychange', onVisibility);
   }, []);

   return (
      <div ref={containerRef} className="w-full h-full rounded-[30px] overflow-hidden bg-transparent transform-gpu">
         <video
            ref={videoRef}
            src={resolvedSrc}
            muted
            loop
            playsInline
            controls={false}
            disablePictureInPicture
            disableRemotePlayback
            controlsList="nodownload nofullscreen noremoteplayback"
            tabIndex={-1}
            draggable={false}
            preload="none"
            className="w-full h-full object-contain pointer-events-none bg-transparent transform-gpu backface-visibility-hidden"
            aria-label={title}
         />
      </div>
   );
};

export default Features;
