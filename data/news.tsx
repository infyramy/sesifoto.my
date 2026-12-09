import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight, Calendar, CheckCircle2, CreditCard, MapPin, Server, Settings, ShieldCheck, TrendingUp, Users } from 'lucide-react';

export interface NewsItem {
    id: string;
    isVisible: boolean;
    title: {
        en: string;
        bm: string;
    };
    date: string;
    category: 'announcement' | 'feature' | 'article';
    summary: {
        en: string;
        bm: string;
    };
    slug: string;
    content: {
        en: React.ReactNode;
        bm: React.ReactNode;
    };
}

export const NEWS_DATA: NewsItem[] = [
    {
        id: 'system-uptime-high-traffic',
        isVisible: true,
        title: {
            en: '24/7 Uptime Monitoring and Peak-Season Slot Protection',
            bm: 'Pemantauan Uptime 24/7 dan Kunci Slot Waktu Puncak'
        },
        date: '9 Dec 2026',
        category: 'announcement',
        slug: 'system-uptime-high-traffic',
        summary: {
            en: 'Monitored continuously with Uptime Kuma and backed by instant checkout slot locking so dozens of clients can book at the same time without double bookings.',
            bm: 'Dipantau berterusan dengan Uptime Kuma dan dilengkapi kunci slot masa nyata supaya ramai pelanggan boleh booking serentak tanpa pertindihan.'
        },
        content: {
            bm: (
                <div className="space-y-8">
                    <div className="rounded-2xl border border-emerald-500/25 bg-[#111114] p-5 sm:p-6">
                        <div className="flex items-center gap-2 text-xs font-medium text-emerald-400 mb-2">
                            <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                            <span>Dipantau dengan Uptime Kuma</span>
                        </div>
                        <h3 className="text-base font-semibold text-white mb-2">Laman tempahan kekal aktif walaupun trafik naik mendadak.</h3>
                        <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
                            Semasa studio membuka slot musim Raya atau hujung minggu, ramai pelanggan masuk pada minit yang sama. sesifoto memantau kesihatan sistem 24/7 melalui Uptime Kuma dan memegang slot secara automatik sebaik sahaja pelanggan mula membuat bayaran.
                        </p>
                    </div>

                    <section>
                        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white mb-3">Apa yang dipantau secara berterusan</h2>
                        <div className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5 sm:p-6">
                            <dl className="divide-y divide-white/[0.07] text-sm">
                                <div className="flex flex-wrap items-baseline justify-between gap-2 py-3 first:pt-0">
                                    <dt className="font-medium text-white">Website booking studio</dt>
                                    <dd className="font-mono-v2 text-xs text-emerald-400">Aktif 24 jam</dd>
                                </div>
                                <div className="flex flex-wrap items-baseline justify-between gap-2 py-3">
                                    <dt className="font-medium text-white">Pengesahan bayaran CHIP</dt>
                                    <dd className="font-mono-v2 text-xs text-emerald-400">Masa nyata</dd>
                                </div>
                                <div className="flex flex-wrap items-baseline justify-between gap-2 py-3 last:pb-0">
                                    <dt className="font-medium text-white">Resit e-mel &amp; pas QR</dt>
                                    <dd className="font-mono-v2 text-xs text-emerald-400">Automatik</dd>
                                </div>
                            </dl>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white mb-3">Bagaimana sesifoto elak double booking bila ramai serentak</h2>
                        <div className="grid gap-4 sm:grid-cols-3">
                            <div className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5">
                                <span className="font-mono-v2 text-xs text-[#FF8A5C]">01 · Checkout</span>
                                <h3 className="mt-2 font-semibold text-white text-sm">Slot dipegang sementara</h3>
                                <p className="mt-1.5 text-xs text-[#A1A1AA] leading-relaxed">Sebaik sahaja pelanggan tekan untuk bayar, slot itu terus dipegang supaya tidak boleh dipilih pelanggan lain.</p>
                            </div>
                            <div className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5">
                                <span className="font-mono-v2 text-xs text-[#FF8A5C]">02 · Trafik serentak</span>
                                <h3 className="mt-2 font-semibold text-white text-sm">Pelawat lain lihat baki kosong</h3>
                                <p className="mt-1.5 text-xs text-[#A1A1AA] leading-relaxed">Pengunjung lain pada masa yang sama terus nampak slot terbuka lain tanpa keliru atau bertindih.</p>
                            </div>
                            <div className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5">
                                <span className="font-mono-v2 text-xs text-emerald-400">03 · Bayaran sah</span>
                                <h3 className="mt-2 font-semibold text-white text-sm">Slot dikunci automatik</h3>
                                <p className="mt-1.5 text-xs text-[#A1A1AA] leading-relaxed">Apabila CHIP sahkan bayaran, tempahan terus masuk jadual studio dan QR check-in dijana serta-merta.</p>
                            </div>
                        </div>
                    </section>
                </div>
            ),
            en: (
                <div className="space-y-8">
                    <div className="rounded-2xl border border-emerald-500/25 bg-[#111114] p-5 sm:p-6">
                        <div className="flex items-center gap-2 text-xs font-medium text-emerald-400 mb-2">
                            <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                            <span>Monitored with Uptime Kuma</span>
                        </div>
                        <h3 className="text-base font-semibold text-white mb-2">Always ready when booking launches go live.</h3>
                        <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
                            When studios announce Raya slots or weekend promos, dozens of clients open the booking page at the exact same minute. Sesifoto monitors service availability 24/7 with Uptime Kuma and holds slots the moment a client enters checkout.
                        </p>
                    </div>

                    <section>
                        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white mb-3">What stays monitored around the clock</h2>
                        <div className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5 sm:p-6">
                            <dl className="divide-y divide-white/[0.07] text-sm">
                                <div className="flex flex-wrap items-baseline justify-between gap-2 py-3 first:pt-0">
                                    <dt className="font-medium text-white">Studio booking pages</dt>
                                    <dd className="font-mono-v2 text-xs text-emerald-400">Online 24/7</dd>
                                </div>
                                <div className="flex flex-wrap items-baseline justify-between gap-2 py-3">
                                    <dt className="font-medium text-white">CHIP payment callbacks</dt>
                                    <dd className="font-mono-v2 text-xs text-emerald-400">Real time</dd>
                                </div>
                                <div className="flex flex-wrap items-baseline justify-between gap-2 py-3 last:pb-0">
                                    <dt className="font-medium text-white">Receipts &amp; QR passes</dt>
                                    <dd className="font-mono-v2 text-xs text-emerald-400">Automated</dd>
                                </div>
                            </dl>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white mb-3">How concurrent slot protection works</h2>
                        <div className="grid gap-4 sm:grid-cols-3">
                            <div className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5">
                                <span className="font-mono-v2 text-xs text-[#FF8A5C]">01 · Checkout</span>
                                <h3 className="mt-2 font-semibold text-white text-sm">Slot held immediately</h3>
                                <p className="mt-1.5 text-xs text-[#A1A1AA] leading-relaxed">As soon as a client moves to pay, the timeslot is temporarily held so nobody else can pick it.</p>
                            </div>
                            <div className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5">
                                <span className="font-mono-v2 text-xs text-[#FF8A5C]">02 · Busy launches</span>
                                <h3 className="mt-2 font-semibold text-white text-sm">Other visitors guided cleanly</h3>
                                <p className="mt-1.5 text-xs text-[#A1A1AA] leading-relaxed">Concurrent visitors see the remaining open timeslots without clashes or stale availability.</p>
                            </div>
                            <div className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5">
                                <span className="font-mono-v2 text-xs text-emerald-400">03 · Verified</span>
                                <h3 className="mt-2 font-semibold text-white text-sm">Locked permanently</h3>
                                <p className="mt-1.5 text-xs text-[#A1A1AA] leading-relaxed">Once CHIP confirms the payment, the booking locks in your calendar and issues the client&apos;s QR pass.</p>
                            </div>
                        </div>
                    </section>
                </div>
            )
        }
    },
    {
        id: 'direct-payouts-chip-guide',
        isVisible: true,
        title: {
            en: 'Direct FPX & Card Payouts via CHIP at 0% Commission',
            bm: 'Cara Bayaran FPX & Kad CHIP Masuk Terus ke Akaun Bank Studio (0% Komisen)'
        },
        date: '4 Dec 2026',
        category: 'article',
        slug: 'direct-payouts-chip-guide',
        summary: {
            en: 'Understand how customer FPX and card payments settle directly into your verified studio bank account via CHIP while Sesifoto takes 0% commission.',
            bm: 'Ketahui bagaimana bayaran FPX dan kad pelanggan disahkan melalui CHIP dan disalurkan terus ke akaun bank studio anda tanpa komisen daripada sesifoto.'
        },
        content: {
            bm: (
                <div className="space-y-8">
                    <div className="rounded-2xl border border-[#EA580C]/25 bg-[#111114] p-5 sm:p-6">
                        <h3 className="text-base font-semibold text-[#FF8A5C] mb-2">sesifoto tidak memegang duit pelanggan.</h3>
                        <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
                            Salah satu soalan paling kerap daripada pemilik studio baharu ialah ke mana duit tempahan masuk. Semua bayaran FPX dan kad diproses oleh <strong className="text-white">CHIP</strong> dan terus disalurkan ke akaun bank studio yang telah disahkan, dengan <strong className="text-white">0% komisen daripada sesifoto</strong>.
                        </p>
                    </div>

                    <section>
                        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white mb-4">Aliran bayaran dari pelanggan ke akaun bank</h2>
                        <div className="grid gap-4 sm:grid-cols-3">
                            <div className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5">
                                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#EA580C]/30 bg-[#EA580C]/10 text-[#FF8A5C] mb-3">
                                    <CreditCard size={18} />
                                </div>
                                <h3 className="font-semibold text-white text-sm">1. Pelanggan buat bayaran</h3>
                                <p className="mt-1.5 text-xs text-[#A1A1AA] leading-relaxed">Pilih deposit atau full payment dan bayar melalui perbankan internet FPX atau kad terus di booking page.</p>
                            </div>
                            <div className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5">
                                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-400 mb-3">
                                    <ShieldCheck size={18} />
                                </div>
                                <h3 className="font-semibold text-white text-sm">2. Disahkan oleh CHIP</h3>
                                <p className="mt-1.5 text-xs text-[#A1A1AA] leading-relaxed">CHIP mengesahkan transaksi secara automatik tanpa admin perlu semak screenshot resit bank secara manual.</p>
                            </div>
                            <div className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5">
                                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.12] bg-white/[0.04] text-white mb-3">
                                    <CheckCircle2 size={18} />
                                </div>
                                <h3 className="font-semibold text-white text-sm">3. Masuk akaun bank studio</h3>
                                <p className="mt-1.5 text-xs text-[#A1A1AA] leading-relaxed">Dana disalurkan terus ke akaun bank studio anda mengikut jadual settlement CHIP.</p>
                            </div>
                        </div>
                    </section>

                    <section className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5 sm:p-6">
                        <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-white mb-4">Kelebihan untuk operasi studio</h2>
                        <dl className="divide-y divide-white/[0.07] text-sm">
                            <div className="py-3 first:pt-0">
                                <dt className="font-medium text-white">Deposit atau Full Payment</dt>
                                <dd className="mt-1 text-[#A1A1AA]">Studio tentukan sendiri sama ada pelanggan perlu bayar deposit dahulu atau bayar penuh semasa membuat tempahan.</dd>
                            </div>
                            <div className="py-3">
                                <dt className="font-medium text-white">Tiada potongan peratus sesifoto</dt>
                                <dd className="mt-1 text-[#A1A1AA]">Bayaran langganan Pelan Studio adalah tetap. Sama ada studio terima 30 atau 500 tempahan sebulan, sesifoto ambil 0% komisen.</dd>
                            </div>
                            <div className="py-3 last:pb-0">
                                <dt className="font-medium text-white">Resit rasmi &amp; rekod jualan automatik</dt>
                                <dd className="mt-1 text-[#A1A1AA]">Setiap bayaran berjaya menjana resit e-mel kepada pelanggan dan terus direkodkan dalam laporan jualan CSV di dashboard.</dd>
                            </div>
                        </dl>
                    </section>
                </div>
            ),
            en: (
                <div className="space-y-8">
                    <div className="rounded-2xl border border-[#EA580C]/25 bg-[#111114] p-5 sm:p-6">
                        <h3 className="text-base font-semibold text-[#FF8A5C] mb-2">Sesifoto never holds customer funds.</h3>
                        <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
                            One of the first questions studio owners ask is where client money goes. Every FPX and card checkout runs through your connected <strong className="text-white">CHIP</strong> merchant account and settles directly into your verified studio bank account with <strong className="text-white">0% commission taken by Sesifoto</strong>.
                        </p>
                    </div>

                    <section>
                        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white mb-4">How each checkout settles</h2>
                        <div className="grid gap-4 sm:grid-cols-3">
                            <div className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5">
                                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#EA580C]/30 bg-[#EA580C]/10 text-[#FF8A5C] mb-3">
                                    <CreditCard size={18} />
                                </div>
                                <h3 className="font-semibold text-white text-sm">1. Client pays online</h3>
                                <p className="mt-1.5 text-xs text-[#A1A1AA] leading-relaxed">Customers pay deposit or full balance via FPX online banking or card directly on your studio booking page.</p>
                            </div>
                            <div className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5">
                                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-400 mb-3">
                                    <ShieldCheck size={18} />
                                </div>
                                <h3 className="font-semibold text-white text-sm">2. Authorized by CHIP</h3>
                                <p className="mt-1.5 text-xs text-[#A1A1AA] leading-relaxed">CHIP verifies the payment automatically so admins never have to verify transfer screenshots in a bank app.</p>
                            </div>
                            <div className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5">
                                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.12] bg-white/[0.04] text-white mb-3">
                                    <CheckCircle2 size={18} />
                                </div>
                                <h3 className="font-semibold text-white text-sm">3. Settled to studio bank</h3>
                                <p className="mt-1.5 text-xs text-[#A1A1AA] leading-relaxed">Funds pay out straight to your studio bank account according to CHIP&apos;s standard settlement schedule.</p>
                            </div>
                        </div>
                    </section>

                    <section className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5 sm:p-6">
                        <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-white mb-4">Why studios prefer direct CHIP payouts</h2>
                        <dl className="divide-y divide-white/[0.07] text-sm">
                            <div className="py-3 first:pt-0">
                                <dt className="font-medium text-white">Flexible deposit or full payment</dt>
                                <dd className="mt-1 text-[#A1A1AA]">Configure packages to collect an upfront booking deposit or the full session total during checkout.</dd>
                            </div>
                            <div className="py-3">
                                <dt className="font-medium text-white">Zero percentage fee per booking</dt>
                                <dd className="mt-1 text-[#A1A1AA]">Your Studio Plan fee stays flat whether your studio processes 30 or 500 sessions a month.</dd>
                            </div>
                            <div className="py-3 last:pb-0">
                                <dt className="font-medium text-white">Instant email receipt &amp; clean accounting</dt>
                                <dd className="mt-1 text-[#A1A1AA]">Verified checkouts immediately attach the client&apos;s QR reception pass and log the order in your CSV sales export.</dd>
                            </div>
                        </dl>
                    </section>
                </div>
            )
        }
    },
    {
        id: 'photographer-scheduling-payouts',
        isVisible: true,
        title: {
            en: 'Photographer Scheduling, Google Calendar Sync & Auto-Payouts',
            bm: 'Jadual Photographer, Sync Google Calendar & Kiraan Upah Automatik'
        },
        date: '24 Nov 2026',
        category: 'feature',
        slug: 'photographer-scheduling-payouts',
        summary: {
            en: 'Assign shoots or let photographers claim open sessions, calculate fixed or percentage crew pay per checked-in shoot, and push confirmed slots straight to Google Calendar.',
            bm: 'Agih tugasan shoot atau buka slot untuk dituntut, kira upah tetap atau peratus secara automatik bagi setiap sesi, dan sync terus ke Google Calendar studio.'
        },
        content: {
            bm: (
                <div className="space-y-8">
                    <div className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5 sm:p-6">
                        <h3 className="text-base font-semibold text-white mb-2">Tak perlu kira jumlah sesi photographer hujung bulan secara manual.</h3>
                        <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
                            Setiap tempahan yang telah disahkan dan selesai check-in di sesifoto terus mengira upah photographer mengikut kadar yang studio tetapkan, sambil menyelaras jadual pasukan melalui Google Calendar.
                        </p>
                    </div>

                    <section className="grid gap-4 sm:grid-cols-2">
                        <div className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5">
                            <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#EA580C]/30 bg-[#EA580C]/10 text-[#FF8A5C] mb-4">
                                <Users size={18} />
                            </div>
                            <h3 className="font-semibold text-white text-base mb-1.5">Agih atau tuntut slot terbuka</h3>
                            <p className="text-sm text-[#A1A1AA] leading-relaxed">Admin boleh tetapkan photographer bertugas terus pada tempahan, atau buka slot untuk dituntut oleh photographer dalam pasukan.</p>
                        </div>

                        <div className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5">
                            <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-400 mb-4">
                                <Calendar size={18} />
                            </div>
                            <h3 className="font-semibold text-white text-base mb-1.5">Sync dua hala Google Calendar</h3>
                            <p className="text-sm text-[#A1A1AA] leading-relaxed">Setiap sesi yang disahkan terus masuk ke Google Calendar studio dan jadual pasukan secara masa nyata.</p>
                        </div>
                    </section>

                    <section className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5 sm:p-6">
                        <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-white mb-4">Tetapan upah &amp; eksport laporan</h2>
                        <dl className="divide-y divide-white/[0.07] text-sm">
                            <div className="py-3 first:pt-0">
                                <dt className="font-medium text-white">Kadar peratus atau bayaran tetap</dt>
                                <dd className="mt-1 text-[#A1A1AA]">Pilih peraturan upah ikut kesesuaian studio, contohnya 40%, 50%, atau jumlah tetap seperti RM60 bagi setiap sesi selesai.</dd>
                            </div>
                            <div className="py-3">
                                <dt className="font-medium text-white">Ringkasan baki bersih studio</dt>
                                <dd className="mt-1 text-[#A1A1AA]">Dashboard memaparkan upah jurugambar dan baki bersih studio bagi setiap sesi tanpa perlu kiraan dalam spreadsheet.</dd>
                            </div>
                            <div className="py-3 last:pb-0">
                                <dt className="font-medium text-white">Satu klik eksport CSV &amp; Excel</dt>
                                <dd className="mt-1 text-[#A1A1AA]">Muat turun rekod lengkap jualan dan tugasan kru untuk urusan pembayaran dan akaun bulanan.</dd>
                            </div>
                        </dl>
                    </section>
                </div>
            ),
            en: (
                <div className="space-y-8">
                    <div className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5 sm:p-6">
                        <h3 className="text-base font-semibold text-white mb-2">Stop counting completed shoots in spreadsheets every month.</h3>
                        <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
                            Every confirmed and checked-in shoot in Sesifoto automatically totals photographer payouts according to your studio&apos;s pay rule while syncing schedules straight into Google Calendar.
                        </p>
                    </div>

                    <section className="grid gap-4 sm:grid-cols-2">
                        <div className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5">
                            <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#EA580C]/30 bg-[#EA580C]/10 text-[#FF8A5C] mb-4">
                                <Users size={18} />
                            </div>
                            <h3 className="font-semibold text-white text-base mb-1.5">Assign crew or open slot claims</h3>
                            <p className="text-sm text-[#A1A1AA] leading-relaxed">Assign specific photographers directly to bookings or let available team photographers claim open shoot slots.</p>
                        </div>

                        <div className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5">
                            <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-400 mb-4">
                                <Calendar size={18} />
                            </div>
                            <h3 className="font-semibold text-white text-base mb-1.5">Two-way Google Calendar sync</h3>
                            <p className="text-sm text-[#A1A1AA] leading-relaxed">Confirmed sessions appear on your studio Google Calendar in real time so your whole team stays aligned.</p>
                        </div>
                    </section>

                    <section className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5 sm:p-6">
                        <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-white mb-4">Payout rules &amp; accounting exports</h2>
                        <dl className="divide-y divide-white/[0.07] text-sm">
                            <div className="py-3 first:pt-0">
                                <dt className="font-medium text-white">Fixed rate or percentage split</dt>
                                <dd className="mt-1 text-[#A1A1AA]">Configure crew pay rules per session, such as a 40% split, 50% split, or a flat rate like RM60 per checked-in shoot.</dd>
                            </div>
                            <div className="py-3">
                                <dt className="font-medium text-white">Live studio net visibility</dt>
                                <dd className="mt-1 text-[#A1A1AA]">Track both photographer payouts and studio net retained per session directly inside the dashboard.</dd>
                            </div>
                            <div className="py-3 last:pb-0">
                                <dt className="font-medium text-white">One-click CSV and Excel export</dt>
                                <dd className="mt-1 text-[#A1A1AA]">Download clean monthly shoot logs and sales summaries for payroll and bookkeeping.</dd>
                            </div>
                        </dl>
                    </section>
                </div>
            )
        }
    },
    {
        id: 'automated-notifications-workflow',
        isVisible: true,
        title: {
            en: 'Email Receipts, QR Passes, WhatsApp Reminders & Telegram Alerts in One Flow',
            bm: 'Resit E-mel, Pas QR, WhatsApp Reminder & Alert Telegram Secara Automatik'
        },
        date: '10 Nov 2026',
        category: 'feature',
        slug: 'automated-notifications-workflow',
        summary: {
            en: 'How every booking automatically triggers an email receipt with QR check-in pass, a 24-hour WhatsApp reminder, and instant Telegram alerts for studio owners.',
            bm: 'Bagaimana setiap tempahan menghantar resit e-mel bersama pas QR, WhatsApp reminder 24 jam sebelum sesi, serta alert Telegram kepada pemilik studio.'
        },
        content: {
            bm: (
                <div className="space-y-8">
                    <div className="rounded-2xl border border-emerald-500/25 bg-[#111114] p-5 sm:p-6">
                        <h3 className="text-base font-semibold text-emerald-300 mb-2">Pelanggan dan team studio sentiasa maklum tanpa perlu kejar mesej.</h3>
                        <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
                            Dari saat bayaran disahkan sehingga hari sesi foto, sesifoto menjalankan tiga saluran notifikasi automatik supaya risiko pelanggan terlupa slot dapat dikurangkan dan admin tidak perlu hantar peringatan secara manual.
                        </p>
                    </div>

                    <section className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5 sm:p-6">
                        <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-white mb-4">Aliran notifikasi automatik</h2>
                        <dl className="divide-y divide-white/[0.07] text-sm">
                            <div className="py-4 first:pt-0">
                                <dt className="font-medium text-white flex items-center gap-2">
                                    <span className="font-mono-v2 text-xs text-emerald-400">01</span>
                                    <span>Resit rasmi &amp; pas QR check-in (E-mel)</span>
                                </dt>
                                <dd className="mt-1.5 text-[#A1A1AA] leading-relaxed">Dihantar terus ke e-mel pelanggan sebaik bayaran disahkan melalui CHIP. Pelanggan hanya perlu tunjuk pas QR tersebut di kaunter studio.</dd>
                            </div>
                            <div className="py-4">
                                <dt className="font-medium text-white flex items-center gap-2">
                                    <span className="font-mono-v2 text-xs text-[#FF8A5C]">02</span>
                                    <span>Notifikasi booking baharu (Telegram &amp; WhatsApp Studio)</span>
                                </dt>
                                <dd className="mt-1.5 text-[#A1A1AA] leading-relaxed">Pemilik studio dan admin menerima alert tempahan baharu secara percuma di Telegram atau melalui nombor WhatsApp dalaman studio.</dd>
                            </div>
                            <div className="py-4 last:pb-0">
                                <dt className="font-medium text-white flex items-center gap-2">
                                    <span className="font-mono-v2 text-xs text-emerald-400">03</span>
                                    <span>WhatsApp reminder 24 jam sebelum sesi</span>
                                </dt>
                                <dd className="mt-1.5 text-[#A1A1AA] leading-relaxed">Satu hari sebelum tarikh penggambaran, sistem menghantar peringatan automatik beserta waktu dan lokasi studio untuk elak kes terlepas sesi.</dd>
                            </div>
                        </dl>
                    </section>
                </div>
            ),
            en: (
                <div className="space-y-8">
                    <div className="rounded-2xl border border-emerald-500/25 bg-[#111114] p-5 sm:p-6">
                        <h3 className="text-base font-semibold text-emerald-300 mb-2">Clients and studio teams stay updated automatically.</h3>
                        <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
                            From payment verification right through shoot day, Sesifoto runs three automated notification channels so clients never miss their slot and admins do not have to chase reminders manually.
                        </p>
                    </div>

                    <section className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5 sm:p-6">
                        <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-white mb-4">How the notification flow works</h2>
                        <dl className="divide-y divide-white/[0.07] text-sm">
                            <div className="py-4 first:pt-0">
                                <dt className="font-medium text-white flex items-center gap-2">
                                    <span className="font-mono-v2 text-xs text-emerald-400">01</span>
                                    <span>Official receipt &amp; QR pass (Email)</span>
                                </dt>
                                <dd className="mt-1.5 text-[#A1A1AA] leading-relaxed">Sent straight to the customer&apos;s inbox as soon as CHIP confirms payment. Clients show the attached QR code at your reception counter.</dd>
                            </div>
                            <div className="py-4">
                                <dt className="font-medium text-white flex items-center gap-2">
                                    <span className="font-mono-v2 text-xs text-[#FF8A5C]">02</span>
                                    <span>Instant new booking alert (Telegram &amp; Studio WhatsApp)</span>
                                </dt>
                                <dd className="mt-1.5 text-[#A1A1AA] leading-relaxed">Owners and admins receive instant booking notifications on Telegram for free, or to your private studio WhatsApp alert number.</dd>
                            </div>
                            <div className="py-4 last:pb-0">
                                <dt className="font-medium text-white flex items-center gap-2">
                                    <span className="font-mono-v2 text-xs text-emerald-400">03</span>
                                    <span>24-hour WhatsApp shoot reminder</span>
                                </dt>
                                <dd className="mt-1.5 text-[#A1A1AA] leading-relaxed">One day before the session, Sesifoto automatically reminds the customer of their exact shoot slot and studio location to cut down no-shows.</dd>
                            </div>
                        </dl>
                    </section>
                </div>
            )
        }
    },
    {
        id: 'peak-season-studio-playbook',
        isVisible: true,
        title: {
            en: 'Peak-Season Studio Playbook: Preventing Double Bookings & Counter Queues',
            bm: 'Panduan Musim Puncak: Elak Double Booking dan Kaunter Sesak'
        },
        date: '28 Oct 2026',
        category: 'article',
        slug: 'peak-season-studio-playbook',
        summary: {
            en: 'A practical setup checklist for Malaysian photography studios handling festive seasons: Shared Timing for multi-theme rooms, Buka Puasa break locks, special weekend pricing, and 1-second QR check-in.',
            bm: 'Senarai semak praktikal untuk studio fotografi menguruskan musim puncak: Shared Timing bilik berkongsi, rehat berbuka puasa, harga hujung minggu, dan QR check-in di kaunter.'
        },
        content: {
            bm: (
                <div className="space-y-8">
                    <div className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5 sm:p-6">
                        <h3 className="text-base font-semibold text-white mb-2">Susun jadual studio sebelum buka tempahan musim perayaan.</h3>
                        <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
                            Masalah paling biasa waktu musim Raya atau hujung minggu bukan kekurangan pelanggan, tetapi set berkongsi bilik yang bertindih, kru tidak sempat berbuka atau kemas set, dan kaunter depan sesak mencari nombor telefon. Empat tetapan dalam sesifoto ini membantu selesaikan isu tersebut sebelum slot dibuka.
                        </p>
                    </div>

                    <section className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5 sm:p-6">
                        <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-white mb-4">4 tetapan wajib sebelum musim puncak</h2>
                        <dl className="divide-y divide-white/[0.07] text-sm">
                            <div className="py-4 first:pt-0">
                                <dt className="font-medium text-white">1. Shared timing untuk beberapa set dalam ruang sama</dt>
                                <dd className="mt-1 text-[#A1A1AA] leading-relaxed">Jika dua atau tiga tema menggunakan bilik yang sama, aktifkan shared timing supaya apabila satu tema ditempah pada pukul 2:00 PM, slot waktu yang sama bagi tema lain automatik ditutup.</dd>
                            </div>
                            <div className="py-4">
                                <dt className="font-medium text-white">2. Waktu rehat berulang, berbuka puasa &amp; hari tutup</dt>
                                <dd className="mt-1 text-[#A1A1AA] leading-relaxed">Kunci waktu solat, rehat tengah hari, berbuka puasa, atau masa susun prop secara berulang di semua set sekaligus supaya kru sentiasa ada ruang bernafas.</dd>
                            </div>
                            <div className="py-4">
                                <dt className="font-medium text-white">3. Harga khas weekday, weekend &amp; early bird</dt>
                                <dd className="mt-1 text-[#A1A1AA] leading-relaxed">Tetapkan caj puncak hujung minggu atau diskaun early bird mengikut tarikh tertentu terus dalam sistem tanpa perlu ubah harga secara manual.</dd>
                            </div>
                            <div className="py-4 last:pb-0">
                                <dt className="font-medium text-white">4. Imbas pas QR di kaunter check-in</dt>
                                <dd className="mt-1 text-[#A1A1AA] leading-relaxed">Bila pelanggan tiba di studio, scan pas QR dari resit e-mel mereka untuk sahkan ketibaan dalam sesaat, atau rekod pelanggan walk-in terus ke dashboard.</dd>
                            </div>
                        </dl>
                    </section>
                </div>
            ),
            en: (
                <div className="space-y-8">
                    <div className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5 sm:p-6">
                        <h3 className="text-base font-semibold text-white mb-2">Configure your studio rules before festive bookings open.</h3>
                        <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
                            The biggest bottlenecks during Raya and peak weekends are overlapping shoots in shared rooms, missed crew meal breaks, and long front-desk queues checking phone numbers. Setting up these four rules in Sesifoto keeps peak days calm.
                        </p>
                    </div>

                    <section className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5 sm:p-6">
                        <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-white mb-4">4 essentials before opening peak slots</h2>
                        <dl className="divide-y divide-white/[0.07] text-sm">
                            <div className="py-4 first:pt-0">
                                <dt className="font-medium text-white">1. Shared Timing for multi-theme rooms</dt>
                                <dd className="mt-1 text-[#A1A1AA] leading-relaxed">When two or three shoot themes share one physical room, link them under Shared Timing so booking 2:00 PM for one theme automatically blocks 2:00 PM across the rest.</dd>
                            </div>
                            <div className="py-4">
                                <dt className="font-medium text-white">2. Recurring break gaps &amp; blackout dates</dt>
                                <dd className="mt-1 text-[#A1A1AA] leading-relaxed">Block Buka Puasa breaks, prayer gaps, set resets, and studio off-days across your schedule once instead of editing slots day by day.</dd>
                            </div>
                            <div className="py-4">
                                <dt className="font-medium text-white">3. Special Pricing for weekends &amp; early birds</dt>
                                <dd className="mt-1 text-[#A1A1AA] leading-relaxed">Apply weekday rates, weekend peak surcharges, or capped promo voucher codes automatically on selected dates.</dd>
                            </div>
                            <div className="py-4 last:pb-0">
                                <dt className="font-medium text-white">4. 1-second QR check-in at reception</dt>
                                <dd className="mt-1 text-[#A1A1AA] leading-relaxed">Scan each client&apos;s unique QR pass from their email receipt when they arrive, or log walk-in bookings straight from the counter desk.</dd>
                            </div>
                        </dl>
                    </section>
                </div>
            )
        }
    },
    {
        id: 'sesifoto-continuity',
        isVisible: true,
        title: {
            en: 'Sesifoto Continues Full Operations with Flexible 1, 3, and 12-Month Plans',
            bm: 'sesifoto Kekal Beroperasi dengan Pilihan Pelan 1, 3 & 12 Bulan'
        },
        date: '1 May 2026',
        category: 'announcement',
        slug: 'sesifoto-continuity-3-months',
        summary: {
            en: 'Sesifoto continues running 24/7 beyond peak season with one complete Studio Plan, 0% commission per booking, and flexible 1, 3, or 12-month billing cycles.',
            bm: 'Sistem tempahan sesifoto terus berjalan melepasi musim Raya dengan satu Pelan Studio lengkap, 0% komisen, serta tempoh langganan 1, 3, atau 12 bulan.'
        },
        content: {
            bm: (
                <div className="space-y-8">
                    <div className="rounded-2xl border border-[#EA580C]/25 bg-[#111114] p-5 sm:p-6">
                        <h3 className="text-base font-semibold text-[#FF8A5C] mb-2">Operasi berterusan melepasi musim Raya.</h3>
                        <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
                            Terima kasih kepada semua studio yang menguruskan tempahan musim Raya bersama sesifoto. Semua booking page, jadual slot, QR check-in, dan rekod pelanggan terus berjalan tanpa gangguan melepasi bulan April.
                        </p>
                    </div>

                    <section>
                        <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed mb-5">
                            Selari dengan keperluan studio sepanjang tahun, kami menyatukan semua fungsi ke dalam satu pelan mudah tanpa had fungsi:
                        </p>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5">
                                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-400 mb-4">
                                    <Server size={18} />
                                </div>
                                <h4 className="font-semibold text-white text-base mb-1.5">1. Sistem kekal aktif 24/7</h4>
                                <p className="text-sm text-[#A1A1AA] leading-relaxed">Website booking, pengesahan bayaran CHIP, sync Google Calendar, dan semua data studio anda kekal berjalan seperti biasa.</p>
                            </div>

                            <div className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5">
                                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#EA580C]/30 bg-[#EA580C]/10 text-[#FF8A5C] mb-4">
                                    <TrendingUp size={18} />
                                </div>
                                <h4 className="font-semibold text-white text-base mb-1.5">2. Satu Pelan Studio, 0% komisen</h4>
                                <p className="text-sm text-[#A1A1AA] leading-relaxed">Tiada lagi pecahan pelan PRO atau PRIME. Semua fungsi disertakan dalam satu pelan dengan 0% komisen daripada sesifoto setiap kali booking masuk.</p>
                            </div>
                        </div>
                    </section>

                    <section className="rounded-2xl border border-white/[0.09] bg-[#111114] p-6 sm:p-8 text-center">
                        <span className="inline-flex items-center rounded-full border border-[#EA580C]/35 bg-[#EA580C]/10 px-3 py-1 text-[11px] font-medium text-[#FF8A5C] mb-4">Pelan Studio</span>
                        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white mb-3">Satu pelan. Semua fungsi.</h2>
                        <p className="text-sm sm:text-base text-[#A1A1AA] mb-8 max-w-xl mx-auto leading-relaxed">
                            Pilih tempoh langganan ikut musim dan aliran tunai studio anda. Anda boleh renew bila perlu atau pause apabila studio bercuti.
                        </p>

                        <div className="grid gap-4 sm:grid-cols-3 text-left">
                            <div className="rounded-2xl border border-white/[0.08] bg-[#0B0B0D] p-5">
                                <div className="flex items-baseline justify-between gap-2">
                                    <h3 className="font-semibold text-sm text-white">1 bulan</h3>
                                </div>
                                <div className="mt-3 text-3xl font-semibold tracking-tight text-white tabular-nums">RM149</div>
                                <p className="mt-1.5 text-xs text-[#8E8E98]">RM149 sebulan · Sesuai untuk mula</p>
                            </div>

                            <div className="rounded-2xl border border-[#EA580C]/45 bg-[#0B0B0D] p-5">
                                <div className="flex items-baseline justify-between gap-2">
                                    <h3 className="font-semibold text-sm text-white">3 bulan</h3>
                                    <span className="font-mono-v2 text-[11px] text-[#FF8A5C] tabular-nums">Jimat RM48</span>
                                </div>
                                <div className="mt-3 flex items-baseline gap-2">
                                    <span className="text-3xl font-semibold tracking-tight text-[#FF8A5C] tabular-nums">RM399</span>
                                    <span className="font-mono-v2 text-xs text-[#71717A] line-through tabular-nums">RM447</span>
                                </div>
                                <p className="mt-1.5 text-xs text-[#A1A1AA]">Bersamaan RM133 sebulan</p>
                            </div>

                            <div className="rounded-2xl border border-white/[0.08] bg-[#0B0B0D] p-5">
                                <div className="flex items-baseline justify-between gap-2">
                                    <h3 className="font-semibold text-sm text-white">12 bulan</h3>
                                    <span className="font-mono-v2 text-[11px] text-emerald-400 tabular-nums">Jimat RM600</span>
                                </div>
                                <div className="mt-3 flex items-baseline gap-2">
                                    <span className="text-3xl font-semibold tracking-tight text-white tabular-nums">RM1,188</span>
                                    <span className="font-mono-v2 text-xs text-[#71717A] line-through tabular-nums">RM1,788</span>
                                </div>
                                <p className="mt-1.5 text-xs text-[#8E8E98]">Bersamaan RM99 sebulan</p>
                            </div>
                        </div>

                        <p className="mt-6 text-xs text-[#8E8E98] leading-relaxed">
                            Termasuk: Unlimited booking · Bayaran FPX &amp; kad melalui CHIP · Resit e-mel &amp; QR check-in · Sync Google Calendar · WhatsApp reminder 24 jam · Jadual &amp; upah photographer
                        </p>

                        <div className="mt-7">
                            <Link
                                to="/#v2-pricing"
                                className="group sf-btn-primary inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#C2410C] px-6 py-2.5 text-sm font-semibold text-white no-underline hover:bg-[#A93709] hover:text-white"
                            >
                                <span>Lihat butiran harga</span>
                                <ArrowRight size={15} className="sf-arrow-right" />
                            </Link>
                        </div>
                    </section>
                </div>
            ),
            en: (
                <div className="space-y-8">
                    <div className="rounded-2xl border border-[#EA580C]/25 bg-[#111114] p-5 sm:p-6">
                        <h3 className="text-base font-semibold text-[#FF8A5C] mb-2">Built to run past seasonal peaks.</h3>
                        <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
                            Thank you to every studio that handled their peak season bookings on Sesifoto. All booking pages, studio calendars, QR reception passes, and client records continue running smoothly beyond April.
                        </p>
                    </div>

                    <section>
                        <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed mb-5">
                            To keep pricing simple year-round, every studio now runs on one complete plan with zero locked features:
                        </p>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5">
                                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-400 mb-4">
                                    <Server size={18} />
                                </div>
                                <h4 className="font-semibold text-white text-base mb-1.5">1. Continuous 24/7 Operations</h4>
                                <p className="text-sm text-[#A1A1AA] leading-relaxed">Your booking site, slot locks, CHIP direct settlements, Google Calendar sync, and studio records continue operating without interruption.</p>
                            </div>

                            <div className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5">
                                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#EA580C]/30 bg-[#EA580C]/10 text-[#FF8A5C] mb-4">
                                    <TrendingUp size={18} />
                                </div>
                                <h4 className="font-semibold text-white text-base mb-1.5">2. One Studio Plan, 0% Commission</h4>
                                <p className="text-sm text-[#A1A1AA] leading-relaxed">No separate PRO or PRIME split. Every subscribing studio receives the complete feature set with 0% commission per booking from Sesifoto.</p>
                            </div>
                        </div>
                    </section>

                    <section className="rounded-2xl border border-white/[0.09] bg-[#111114] p-6 sm:p-8 text-center">
                        <span className="inline-flex items-center rounded-full border border-[#EA580C]/35 bg-[#EA580C]/10 px-3 py-1 text-[11px] font-medium text-[#FF8A5C] mb-4">Studio Plan</span>
                        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white mb-3">Simple, complete pricing.</h2>
                        <p className="text-sm sm:text-base text-[#A1A1AA] mb-8 max-w-xl mx-auto leading-relaxed">
                            Pick the billing cycle that fits your studio calendar. Every capability is included, and you can renew or pause anytime.
                        </p>

                        <div className="grid gap-4 sm:grid-cols-3 text-left">
                            <div className="rounded-2xl border border-white/[0.08] bg-[#0B0B0D] p-5">
                                <div className="flex items-baseline justify-between gap-2">
                                    <h3 className="font-semibold text-sm text-white">1 month</h3>
                                </div>
                                <div className="mt-3 text-3xl font-semibold tracking-tight text-white tabular-nums">RM149</div>
                                <p className="mt-1.5 text-xs text-[#8E8E98]">RM149 / month · Flexible start</p>
                            </div>

                            <div className="rounded-2xl border border-[#EA580C]/45 bg-[#0B0B0D] p-5">
                                <div className="flex items-baseline justify-between gap-2">
                                    <h3 className="font-semibold text-sm text-white">3 months</h3>
                                    <span className="font-mono-v2 text-[11px] text-[#FF8A5C] tabular-nums">Save RM48</span>
                                </div>
                                <div className="mt-3 flex items-baseline gap-2">
                                    <span className="text-3xl font-semibold tracking-tight text-[#FF8A5C] tabular-nums">RM399</span>
                                    <span className="font-mono-v2 text-xs text-[#71717A] line-through tabular-nums">RM447</span>
                                </div>
                                <p className="mt-1.5 text-xs text-[#A1A1AA]">RM133 / month equivalent</p>
                            </div>

                            <div className="rounded-2xl border border-white/[0.08] bg-[#0B0B0D] p-5">
                                <div className="flex items-baseline justify-between gap-2">
                                    <h3 className="font-semibold text-sm text-white">12 months</h3>
                                    <span className="font-mono-v2 text-[11px] text-emerald-400 tabular-nums">Save RM600</span>
                                </div>
                                <div className="mt-3 flex items-baseline gap-2">
                                    <span className="text-3xl font-semibold tracking-tight text-white tabular-nums">RM1,188</span>
                                    <span className="font-mono-v2 text-xs text-[#71717A] line-through tabular-nums">RM1,788</span>
                                </div>
                                <p className="mt-1.5 text-xs text-[#8E8E98]">RM99 / month equivalent</p>
                            </div>
                        </div>

                        <p className="mt-6 text-xs text-[#8E8E98] leading-relaxed">
                            Includes: Unlimited bookings · FPX &amp; card via CHIP · Email receipts &amp; QR passes · Google Calendar live sync · 24h WhatsApp reminders · Photographer scheduling &amp; pay
                        </p>

                        <div className="mt-7">
                            <Link
                                to="/#v2-pricing"
                                className="group sf-btn-primary inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#C2410C] px-6 py-2.5 text-sm font-semibold text-white no-underline hover:bg-[#A93709] hover:text-white"
                            >
                                <span>View full pricing</span>
                                <ArrowRight size={15} className="sf-arrow-right" />
                            </Link>
                        </div>
                    </section>
                </div>
            )
        }
    },
    {
        id: 'founder-story-2026',
        isVisible: true,
        title: {
            en: "Founder's Note: How We Built sesifoto from Scratch",
            bm: 'Catatan Pengasas: Bagaimana Kami Membina sesifoto dari Kosong'
        },
        date: '16 Feb 2026',
        category: 'article',
        slug: 'founder-story-journey',
        summary: {
            en: 'From managing one-off Docker setups and surviving a 24-hour downtime in Year 1 to rebuilding Sesifoto from scratch for Malaysian photography studios.',
            bm: 'Dari cabaran tahun pertama dan gangguan 24 jam hingga keputusan membina semula sesifoto dari awal untuk studio fotografi di Malaysia.'
        },
        content: {
            bm: (
                <div className="space-y-8">
                    <div className="rounded-2xl border border-[#EA580C]/25 bg-[#111114] p-5 sm:p-6">
                        <h3 className="text-base font-semibold text-[#FF8A5C] mb-2">Jam 11 malam, WhatsApp masih tidak berhenti berbunyi.</h3>
                        <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
                            Setiap musim Raya, masalah yang sama berulang bagi pemilik studio: pelanggan tanya harga, minta tukar tarikh, dan hantar resit deposit yang tenggelam dalam ratusan mesej. Kami di Infyra Ventures membina sesifoto bukan sekadar sebagai borang tempahan, tetapi hasil pengajaran di lapangan supaya operasi studio tempatan lebih teratur.
                        </p>
                    </div>

                    <section>
                        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white mb-4">Pasukan di sebalik sesifoto</h2>
                        <div className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5 sm:p-6">
                            <dl className="divide-y divide-white/[0.07] text-sm">
                                <div className="py-3 first:pt-0">
                                    <dt className="font-medium text-white">Zahirul Iman · UI/UX &amp; Produk</dt>
                                    <dd className="mt-1 text-[#A1A1AA] leading-relaxed">Mengetuai reka bentuk produk dan pengalaman pengguna, serta jurugambar sambilan untuk majlis perkahwinan dan acara yang membawa pengalaman sebenar dari lapangan.</dd>
                                </div>
                                <div className="py-3">
                                    <dt className="font-medium text-white">Haqeem Solehan · Pembangun Full-Stack &amp; Infrastruktur</dt>
                                    <dd className="mt-1 text-[#A1A1AA] leading-relaxed">Menguruskan keselamatan sistem, pelayan, pengesahan bayaran, dan kestabilan aliran teknikal keseluruhan platform.</dd>
                                </div>
                                <div className="py-3 last:pb-0">
                                    <dt className="font-medium text-white">Ammar Hamzi · Produk &amp; AI</dt>
                                    <dd className="mt-1 text-[#A1A1AA] leading-relaxed">Menyertai pasukan pada tahun kedua untuk memperkemaskan pengurusan produk, automasi, dan pembangunan ciri baharu.</dd>
                                </div>
                            </dl>
                        </div>
                    </section>

                    <section className="grid gap-4 sm:grid-cols-2">
                        <div className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5">
                            <span className="font-mono-v2 text-xs text-[#8E8E98]">Tahun 1</span>
                            <h3 className="mt-2 font-semibold text-white text-base">10 studio pertama &amp; pengajaran mahal</h3>
                            <p className="mt-2 text-sm text-[#A1A1AA] leading-relaxed">
                                Pada tahun pertama, kami pasang Docker container berasingan untuk setiap studio dan cuba penuhi pelbagai permintaan khas. Kesannya sistem sukar dikawal dan pernah tergendala hampir 24 jam. Namun di akhir musim Raya, sistem tetap menguruskan lebih <strong className="text-white">RM300,000</strong> nilai tempahan.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-[#EA580C]/30 bg-[#111114] p-5">
                            <span className="font-mono-v2 text-xs text-[#FF8A5C]">Tahun 2 (2026)</span>
                            <h3 className="mt-2 font-semibold text-white text-base">Bina semula dari kosong</h3>
                            <p className="mt-2 text-sm text-[#A1A1AA] leading-relaxed">
                                Selepas 3 hingga 4 bulan perancangan R&amp;D bersama pemilik studio dan 1.5 bulan pembangunan intensif, kami melancarkan versi baharu pada <strong className="text-white">11 Januari 2026</strong> dengan fokus pada satu aliran kerja yang terbukti stabil untuk semua studio.
                            </p>
                        </div>
                    </section>

                    <section className="rounded-2xl border border-white/[0.09] bg-[#111114] p-6 text-center">
                        <p className="font-mono-v2 text-xs text-[#8E8E98]">Pencapaian setakat 16 Feb 2026</p>
                        <div className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-white tabular-nums">RM 300,000+</div>
                        <p className="mt-2 text-sm text-[#A1A1AA] max-w-lg mx-auto leading-relaxed">
                            Nilai transaksi tempahan yang diproses sebelum bulan puasa bermula, menyamai keseluruhan jumlah tahun pertama dalam tempoh yang jauh lebih singkat.
                        </p>
                    </section>

                    <section className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5 sm:p-6">
                        <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-white mb-4">Pengajaran utama yang membentuk sesifoto</h2>
                        <dl className="divide-y divide-white/[0.07] text-sm">
                            <div className="py-3 first:pt-0">
                                <dt className="font-medium text-white">Aliran kerja yang jelas lebih penting daripada ratusan fungsi</dt>
                                <dd className="mt-1 text-[#A1A1AA]">Penyesuaian berlebihan melambatkan kestabilan. Satu aliran tempahan yang kemas membantu semua studio bergerak lebih pantas.</dd>
                            </div>
                            <div className="py-3">
                                <dt className="font-medium text-white">Kestabilan &amp; backup data tidak boleh dikompromi</dt>
                                <dd className="mt-1 text-[#A1A1AA]">Apabila ramai pelanggan tempah serentak, pelayan yang stabil, API WhatsApp rasmi, dan backup berkala memberi ketenangan kepada pemilik studio.</dd>
                            </div>
                            <div className="py-3 last:pb-0">
                                <dt className="font-medium text-white">Sokongan pelanggan adalah sebahagian daripada produk</dt>
                                <dd className="mt-1 text-[#A1A1AA]">Membina sistem hanyalah separuh daripada kerja. Separuh lagi ialah membimbing studio semasa setup dan musim puncak.</dd>
                            </div>
                        </dl>
                    </section>
                </div>
            ),
            en: (
                <div className="space-y-8">
                    <div className="rounded-2xl border border-[#EA580C]/25 bg-[#111114] p-5 sm:p-6">
                        <h3 className="text-base font-semibold text-[#FF8A5C] mb-2">It is 11:00 PM, and WhatsApp still will not stop buzzing.</h3>
                        <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
                            Every Raya season brings the same pressure for photography studios: clients asking prices, requesting date changes, and sending deposit receipts buried under hundreds of chats. We built Sesifoto at Infyra Ventures from real lessons on the ground so local studio operations stay organized.
                        </p>
                    </div>

                    <section>
                        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white mb-4">The team behind Sesifoto</h2>
                        <div className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5 sm:p-6">
                            <dl className="divide-y divide-white/[0.07] text-sm">
                                <div className="py-3 first:pt-0">
                                    <dt className="font-medium text-white">Zahirul Iman · UI/UX &amp; Product Design</dt>
                                    <dd className="mt-1 text-[#A1A1AA] leading-relaxed">Leads product and UX design while working as a part-time wedding and event photographer, bringing direct field experience into the workflow.</dd>
                                </div>
                                <div className="py-3">
                                    <dt className="font-medium text-white">Haqeem Solehan · Full-Stack &amp; Infrastructure</dt>
                                    <dd className="mt-1 text-[#A1A1AA] leading-relaxed">Leads security, server architecture, payment verification, and core technical reliability across the platform.</dd>
                                </div>
                                <div className="py-3 last:pb-0">
                                    <dt className="font-medium text-white">Ammar Hamzi · Product &amp; AI</dt>
                                    <dd className="mt-1 text-[#A1A1AA] leading-relaxed">Joined in Year 2 to strengthen product management, automation, and new platform capabilities.</dd>
                                </div>
                            </dl>
                        </div>
                    </section>

                    <section className="grid gap-4 sm:grid-cols-2">
                        <div className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5">
                            <span className="font-mono-v2 text-xs text-[#8E8E98]">Year 1</span>
                            <h3 className="mt-2 font-semibold text-white text-base">First 10 studios &amp; hard lessons</h3>
                            <p className="mt-2 text-sm text-[#A1A1AA] leading-relaxed">
                                In our first year, we deployed separate Docker containers per studio and accepted heavy one-off customizations. That complexity caused a painful nearly 24-hour downtime, yet our system still processed over <strong className="text-white">RM300,000</strong> in Raya bookings.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-[#EA580C]/30 bg-[#111114] p-5">
                            <span className="font-mono-v2 text-xs text-[#FF8A5C]">Year 2 (2026)</span>
                            <h3 className="mt-2 font-semibold text-white text-base">Rebuilt from scratch</h3>
                            <p className="mt-2 text-sm text-[#A1A1AA] leading-relaxed">
                                After 3 to 4 months of workflow research with studio owners and 1.5 months of focused engineering, we launched the rebuilt platform on <strong className="text-white">11 January 2026</strong> around one clean, reliable standard workflow.
                            </p>
                        </div>
                    </section>

                    <section className="rounded-2xl border border-white/[0.09] bg-[#111114] p-6 text-center">
                        <p className="font-mono-v2 text-xs text-[#8E8E98]">Milestone by 16 Feb 2026</p>
                        <div className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-white tabular-nums">RM 300,000+</div>
                        <p className="mt-2 text-sm text-[#A1A1AA] max-w-lg mx-auto leading-relaxed">
                            Booking volume processed before the fasting month even began, matching all of Year 1 in a fraction of the time.
                        </p>
                    </section>

                    <section className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5 sm:p-6">
                        <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-white mb-4">Core lessons that shape Sesifoto</h2>
                        <dl className="divide-y divide-white/[0.07] text-sm">
                            <div className="py-3 first:pt-0">
                                <dt className="font-medium text-white">One proven workflow beats a thousand toggles</dt>
                                <dd className="mt-1 text-[#A1A1AA]">Over-customization slows progress and breaks stability. A single well-tested booking flow helps every studio move faster.</dd>
                            </div>
                            <div className="py-3">
                                <dt className="font-medium text-white">Stability &amp; backups are non-negotiable</dt>
                                <dd className="mt-1 text-[#A1A1AA]">Peak slot launches demand resilient servers, the Official Meta WhatsApp API, and strict data backups.</dd>
                            </div>
                            <div className="py-3 last:pb-0">
                                <dt className="font-medium text-white">Customer guidance is half the product</dt>
                                <dd className="mt-1 text-[#A1A1AA]">Shipping software is only 50% of the job. Supporting studio teams through setup and peak days completes it.</dd>
                            </div>
                        </dl>
                    </section>
                </div>
            )
        }
    },
    {
        id: 'studio-directory',
        isVisible: true,
        title: {
            en: 'New Feature: Public Studio Directory is Now Live',
            bm: 'Ciri baharu: Direktori Studio awam kini aktif'
        },
        date: '12 Feb 2026',
        category: 'feature',
        slug: 'studio-directory',
        summary: {
            en: 'Clients can now browse registered photography studios across Malaysia by state and go straight to each studio booking page with no login required.',
            bm: 'Pelanggan kini boleh cari studio fotografi mengikut negeri di seluruh Malaysia dan terus masuk ke website booking tanpa perlu log masuk.'
        },
        content: {
            bm: (
                <div className="space-y-8">
                    <div className="rounded-2xl border border-emerald-500/25 bg-[#111114] p-5 sm:p-6">
                        <h3 className="text-base font-semibold text-emerald-300 mb-2">Direktori Studio Awam</h3>
                        <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
                            Setiap studio yang melengkapkan profil dan pakej di sesifoto kini disenaraikan di halaman awam <strong className="text-white">Direktori Studio</strong> supaya pelanggan boleh menemui studio anda dan terus buat tempahan.
                        </p>
                    </div>

                    <section>
                        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white mb-3">Kenapa direktori ini disediakan?</h2>
                        <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                            Pelanggan sering mencari studio terdekat mengikut lokasi sebelum musim perayaan atau sesi keluarga. Di halaman direktori, mereka boleh semak studio berdaftar tanpa perlu log masuk dan terus ke website booking rasmi studio pilihan.
                        </p>
                    </section>

                    <section className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5 sm:p-6">
                        <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-white mb-4">Cara ia membantu studio dan pelanggan</h2>
                        <dl className="divide-y divide-white/[0.07] text-sm">
                            <div className="py-3 first:pt-0">
                                <dt className="font-medium text-white">Tapisan mengikut negeri</dt>
                                <dd className="mt-1 text-[#A1A1AA]">Pelanggan boleh pilih negeri di peta atau senarai untuk lihat studio di kawasan sekitar mereka.</dd>
                            </div>
                            <div className="py-3">
                                <dt className="font-medium text-white">Carian pantas</dt>
                                <dd className="mt-1 text-[#A1A1AA]">Cari studio mengikut nama, bandar, atau alamat penuh.</dd>
                            </div>
                            <div className="py-3">
                                <dt className="font-medium text-white">Terus ke website booking studio</dt>
                                <dd className="mt-1 text-[#A1A1AA]">Setiap kad terus membuka link booking studio supaya pelanggan boleh pilih set, semak slot, dan bayar deposit sendiri.</dd>
                            </div>
                            <div className="py-3 last:pb-0">
                                <dt className="font-medium text-white">Disenaraikan secara automatik</dt>
                                <dd className="mt-1 text-[#A1A1AA]">Lengkapkan profil studio, alamat, dan sekurang-kurangnya satu set dalam dashboard untuk dipaparkan.</dd>
                            </div>
                        </dl>
                    </section>

                    <div className="pt-2">
                        <Link
                            to="/directory"
                            className="group sf-btn-primary inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#C2410C] px-6 py-2.5 text-sm font-semibold text-white no-underline hover:bg-[#A93709] hover:text-white"
                        >
                            <MapPin size={15} />
                            <span>Lihat direktori studio</span>
                            <ArrowRight size={15} className="sf-arrow-right" />
                        </Link>
                    </div>
                </div>
            ),
            en: (
                <div className="space-y-8">
                    <div className="rounded-2xl border border-emerald-500/25 bg-[#111114] p-5 sm:p-6">
                        <h3 className="text-base font-semibold text-emerald-300 mb-2">Public Studio Directory</h3>
                        <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
                            Every photography studio with a completed profile and package setup on Sesifoto is now listed on the <strong className="text-white">Studio Directory</strong> so new clients can discover your studio and book directly.
                        </p>
                    </div>

                    <section>
                        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white mb-3">Why we built the directory</h2>
                        <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                            Clients often look for studios near their area before Raya or for family portraits. Instead of searching across scattered social links, anyone can browse active studios by state with no login required and go straight to a live booking page.
                        </p>
                    </section>

                    <section className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5 sm:p-6">
                        <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-white mb-4">Key capabilities</h2>
                        <dl className="divide-y divide-white/[0.07] text-sm">
                            <div className="py-3 first:pt-0">
                                <dt className="font-medium text-white">Filter by Malaysian state</dt>
                                <dd className="mt-1 text-[#A1A1AA]">Select any state on the map or list to narrow down studios nearby.</dd>
                            </div>
                            <div className="py-3">
                                <dt className="font-medium text-white">Quick studio search</dt>
                                <dd className="mt-1 text-[#A1A1AA]">Look up studios by studio name, city, or street address.</dd>
                            </div>
                            <div className="py-3">
                                <dt className="font-medium text-white">Direct link to booking page</dt>
                                <dd className="mt-1 text-[#A1A1AA]">Every card links directly to that studio&apos;s booking site so clients can pick themes, check live slots, and pay deposit online.</dd>
                            </div>
                            <div className="py-3 last:pb-0">
                                <dt className="font-medium text-white">Included for active studios</dt>
                                <dd className="mt-1 text-[#A1A1AA]">Complete your studio profile, location details, and at least one package inside your dashboard to appear automatically.</dd>
                            </div>
                        </dl>
                    </section>

                    <div className="pt-2">
                        <Link
                            to="/directory"
                            className="group sf-btn-primary inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#C2410C] px-6 py-2.5 text-sm font-semibold text-white no-underline hover:bg-[#A93709] hover:text-white"
                        >
                            <MapPin size={15} />
                            <span>Browse studio directory</span>
                            <ArrowRight size={15} className="sf-arrow-right" />
                        </Link>
                    </div>
                </div>
            )
        }
    },
    {
        id: 'whatsapp-update',
        isVisible: true,
        title: {
            en: 'Announcement: Official Meta WhatsApp API Integration',
            bm: 'Pengumuman: Peralihan ke WhatsApp API Rasmi Meta'
        },
        date: '10 Feb 2026',
        category: 'announcement',
        slug: 'whatsapp-update',
        summary: {
            en: 'Sesifoto has transitioned to the Official Meta WhatsApp API for reliable booking alerts and 24h reminders, starting with 400 free messages per studio.',
            bm: 'sesifoto kini menggunakan WhatsApp API Rasmi Meta supaya reminder dan notifikasi tempahan dihantar dengan stabil, lengkap dengan 400 mesej percuma untuk setiap studio.'
        },
        content: {
            bm: (
                <div className="space-y-8">
                    <div className="rounded-2xl border border-[#EA580C]/25 bg-[#111114] p-5 sm:p-6">
                        <h3 className="text-base font-semibold text-[#FF8A5C] mb-2">Peralihan ke Official Meta WhatsApp API</h3>
                        <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
                            Untuk mengelakkan nombor perkhidmatan disekat dan memastikan WhatsApp reminder sampai tepat pada masanya semasa tempahan tinggi, sesifoto kini menggunakan integrasi <strong className="text-white">Official Meta WhatsApp API</strong>.
                        </p>
                    </div>

                    <section>
                        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white mb-3">Caj pada kadar kos sebenar</h2>
                        <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                            Meta mengenakan caj bagi setiap mesej melalui API rasmi. sesifoto <strong className="text-white">tidak mengambil keuntungan</strong> daripada caj mesej ini dan mengekalkan harga kredit pada kadar kos sebenar untuk studio.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white mb-3">Kuota permulaan percuma</h2>
                        <div className="rounded-2xl border border-emerald-500/25 bg-[#111114] p-5">
                            <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
                                Setiap studio menerima <strong className="text-emerald-400">400 mesej percuma</strong> pada permulaan, ditanggung sepenuhnya oleh sesifoto.
                            </p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white mb-3">Pakej topup mesej</h2>
                        <p className="text-sm sm:text-base text-[#A1A1AA] mb-5 leading-relaxed">
                            Selepas kuota percuma habis digunakan, studio boleh tambah kredit WhatsApp mengikut jumlah tempahan:
                        </p>

                        <div className="overflow-hidden rounded-2xl border border-white/[0.09] bg-[#111114]">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="border-b border-white/[0.08] bg-[#0B0B0D]">
                                        <th className="py-3 px-4 text-xs font-medium text-[#8E8E98]">Harga</th>
                                        <th className="py-3 px-4 text-xs font-medium text-[#8E8E98]">Mesej</th>
                                        <th className="py-3 px-4 text-xs font-medium text-[#8E8E98]">Anggaran Tempahan</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/[0.07] text-[#D4D4D8] tabular-nums">
                                    <tr>
                                        <td className="py-3.5 px-4 font-medium text-white">RM50</td>
                                        <td className="py-3.5 px-4">800</td>
                                        <td className="py-3.5 px-4 text-[#A1A1AA]">~266 tempahan</td>
                                    </tr>
                                    <tr className="bg-[#EA580C]/[0.06]">
                                        <td className="py-3.5 px-4 font-medium text-white">RM100</td>
                                        <td className="py-3.5 px-4 font-semibold text-[#FF8A5C]">1,600</td>
                                        <td className="py-3.5 px-4 text-[#D4D4D8]">~533 tempahan</td>
                                    </tr>
                                    <tr>
                                        <td className="py-3.5 px-4 font-medium text-white">RM200</td>
                                        <td className="py-3.5 px-4">3,200</td>
                                        <td className="py-3.5 px-4 text-[#A1A1AA]">~1,066 tempahan</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <p className="text-xs text-[#8E8E98] mt-3 mb-6">*Anggaran 3 mesej per tempahan: Pengesahan bayaran, Peringatan 24 jam, dan Notifikasi Studio.</p>

                        <div className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5 sm:p-6">
                            <h3 className="font-semibold text-white mb-3 text-sm">Cara tambah kredit</h3>
                            <ol className="list-decimal list-inside space-y-2 text-[#A1A1AA] text-sm mb-4">
                                <li>Pilih pakej kredit WhatsApp di dashboard studio.</li>
                                <li>Klik butang <span className="font-mono-v2 text-xs text-white bg-[#0B0B0D] border border-white/[0.08] px-1.5 py-0.5 rounded">Purchase</span>.</li>
                                <li>Selesaikan bayaran melalui gerbang pembayaran yang disediakan.</li>
                                <li>Baki mesej akan dikemas kini secara automatik selepas bayaran disahkan.</li>
                            </ol>

                            <div className="flex gap-3 rounded-xl border border-[#EA580C]/25 bg-[#0B0B0D] p-3.5">
                                <AlertTriangle size={16} className="text-[#FF8A5C] shrink-0 mt-0.5" />
                                <p className="text-xs text-[#D4D4D8] leading-relaxed">
                                    Nota: Pastikan baki mesej mencukupi jika anda mengaktifkan penghantaran WhatsApp automatik.
                                </p>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white mb-3">Saluran percuma yang tetap berjalan</h2>
                        <p className="text-sm sm:text-base text-[#A1A1AA] mb-4 leading-relaxed">
                            Jika studio tidak menggunakan kredit WhatsApp tambahan, tempahan dan notifikasi asas <strong className="text-white">tetap berjalan seperti biasa</strong> melalui dua saluran percuma ini:
                        </p>
                        <div className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5">
                            <dl className="divide-y divide-white/[0.07] text-sm">
                                <div className="py-3 first:pt-0">
                                    <dt className="font-medium text-white">Resit e-mel automatik</dt>
                                    <dd className="mt-1 text-[#A1A1AA]">Pelanggan tetap menerima resit bayaran dan pas QR check-in melalui e-mel secara percuma.</dd>
                                </div>
                                <div className="py-3 last:pb-0">
                                    <dt className="font-medium text-white">Notifikasi Telegram</dt>
                                    <dd className="mt-1 text-[#A1A1AA]">Pemilik studio dan admin boleh menerima alert tempahan baharu secara percuma di Telegram.</dd>
                                </div>
                            </dl>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white mb-3">Tetapan notifikasi dalam dashboard</h2>
                        <p className="text-sm sm:text-base text-[#A1A1AA] mb-4 leading-relaxed">
                            Kawal notifikasi yang ingin dihantar pada bila-bila masa di menu:
                        </p>
                        <p className="font-mono-v2 text-xs sm:text-sm text-[#D4D4D8] bg-[#111114] border border-white/[0.08] px-4 py-2.5 rounded-xl inline-block mb-6">
                            Settings &gt; Integration &gt; WhatsApp &gt; <span className="text-[#FF8A5C]">Automated Notification</span>
                        </p>

                        <div className="space-y-4">
                            <div className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5">
                                <h3 className="font-semibold text-white mb-2 flex items-center gap-2 text-base">
                                    <Settings size={16} className="text-[#8E8E98]" />
                                    Studio WhatsApp Number
                                </h3>
                                <p className="text-[#A1A1AA] text-sm leading-relaxed">
                                    Masukkan nombor WhatsApp untuk terima alert tempahan baharu. Nombor ini <span className="font-medium text-white">untuk kegunaan dalaman sahaja</span> dan tidak dipaparkan kepada pelanggan.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5">
                                <h3 className="font-semibold text-white mb-2 flex items-center gap-2 text-base">
                                    <CheckCircle2 size={16} className="text-[#22C55E]" />
                                    Pilihan automasi
                                </h3>
                                <p className="text-[#A1A1AA] text-sm mb-4">
                                    Hidupkan atau matikan mana-mana jenis mesej berikut mengikut aliran kerja studio anda:
                                </p>
                                <dl className="divide-y divide-white/[0.07] border-t border-white/[0.08] text-sm">
                                    <div className="py-3">
                                        <dt className="font-medium text-white">Payment Confirmation (Customer)</dt>
                                        <dd className="mt-0.5 text-xs text-[#8E8E98]">Hantar pengesahan tempahan dan butiran sesi kepada pelanggan selepas bayaran berjaya.</dd>
                                    </div>
                                    <div className="py-3">
                                        <dt className="font-medium text-white">New Booking Alert (Studio)</dt>
                                        <dd className="mt-0.5 text-xs text-[#8E8E98]">Alert terus ke nombor WhatsApp studio setiap kali ada tempahan baharu.</dd>
                                    </div>
                                    <div className="py-3 last:pb-0">
                                        <dt className="font-medium text-white">24-Hour Reminder</dt>
                                        <dd className="mt-0.5 text-xs text-[#8E8E98]">WhatsApp reminder automatik kepada pelanggan 24 jam sebelum sesi foto bermula.</dd>
                                    </div>
                                </dl>
                            </div>
                        </div>
                    </section>

                    <div className="pt-6 mt-8 border-t border-white/[0.08] text-center">
                        <p className="text-sm text-[#8E8E98]">Perlukan bantuan tetapan WhatsApp atau Telegram? Hubungi team sesifoto melalui WhatsApp.</p>
                    </div>
                </div>
            ),
            en: (
                <div className="space-y-8">
                    <div className="rounded-2xl border border-[#EA580C]/25 bg-[#111114] p-5 sm:p-6">
                        <h3 className="text-base font-semibold text-[#FF8A5C] mb-2">Why we switched to Meta&apos;s Official API</h3>
                        <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
                            To avoid number bans and keep 24-hour shoot reminders arriving reliably during peak booking volume, Sesifoto now sends WhatsApp notifications through the <strong className="text-white">Official Meta WhatsApp API</strong>.
                        </p>
                    </div>

                    <section>
                        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white mb-3">At-cost message pricing</h2>
                        <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                            Meta charges a per-message fee on the official API. Sesifoto <strong className="text-white">adds zero markup</strong> to message credits and passes them through at actual cost to support studios.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white mb-3">Free starter quota</h2>
                        <div className="rounded-2xl border border-emerald-500/25 bg-[#111114] p-5">
                            <p className="text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
                                Every studio starts with <strong className="text-emerald-400">400 free messages</strong> covered by Sesifoto.
                            </p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white mb-3">Topup packages</h2>
                        <p className="text-sm sm:text-base text-[#A1A1AA] mb-5 leading-relaxed">
                            Once your free starter messages are used up, you can purchase topup packs based on your booking volume:
                        </p>

                        <div className="overflow-hidden rounded-2xl border border-white/[0.09] bg-[#111114]">
                            <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                    <tr className="border-b border-white/[0.08] bg-[#0B0B0D]">
                                        <th className="py-3 px-4 text-xs font-medium text-[#8E8E98]">Price</th>
                                        <th className="py-3 px-4 text-xs font-medium text-[#8E8E98]">Messages</th>
                                        <th className="py-3 px-4 text-xs font-medium text-[#8E8E98]">Booking Capacity</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/[0.07] text-[#D4D4D8] tabular-nums">
                                    <tr>
                                        <td className="py-3.5 px-4 font-medium text-white">RM50</td>
                                        <td className="py-3.5 px-4">800</td>
                                        <td className="py-3.5 px-4 text-[#A1A1AA]">~266 bookings</td>
                                    </tr>
                                    <tr className="bg-[#EA580C]/[0.06]">
                                        <td className="py-3.5 px-4 font-medium text-white">RM100</td>
                                        <td className="py-3.5 px-4 font-semibold text-[#FF8A5C]">1,600</td>
                                        <td className="py-3.5 px-4 text-[#D4D4D8]">~533 bookings</td>
                                    </tr>
                                    <tr>
                                        <td className="py-3.5 px-4 font-medium text-white">RM200</td>
                                        <td className="py-3.5 px-4">3,200</td>
                                        <td className="py-3.5 px-4 text-[#A1A1AA]">~1,066 bookings</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <p className="text-xs text-[#8E8E98] mt-3 mb-6">*Estimated at 3 messages per booking: Confirmation, 24-Hour Reminder, &amp; Studio Alert.</p>

                        <div className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5 sm:p-6">
                            <h3 className="font-semibold text-white mb-3 text-sm">How to topup</h3>
                            <ol className="list-decimal list-inside space-y-2 text-[#A1A1AA] text-sm mb-4">
                                <li>Select a message package in your studio dashboard.</li>
                                <li>Click the <span className="font-mono-v2 text-xs text-white bg-[#0B0B0D] border border-white/[0.08] px-1.5 py-0.5 rounded">Purchase</span> button.</li>
                                <li>Complete payment via the checkout gateway.</li>
                                <li>Message credits are added to your balance automatically.</li>
                            </ol>

                            <div className="flex gap-3 rounded-xl border border-[#EA580C]/25 bg-[#0B0B0D] p-3.5">
                                <AlertTriangle size={16} className="text-[#FF8A5C] shrink-0 mt-0.5" />
                                <p className="text-xs text-[#D4D4D8] leading-relaxed">
                                    Note: Keep a positive balance whenever automated WhatsApp notifications are enabled so reminders continue sending smoothly.
                                </p>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white mb-3">Free channels included</h2>
                        <p className="text-sm sm:text-base text-[#A1A1AA] mb-4 leading-relaxed">
                            Even if you choose not to top up paid WhatsApp credits, your studio operations <strong className="text-white">keep running normally</strong> with these two free channels:
                        </p>
                        <div className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5">
                            <dl className="divide-y divide-white/[0.07] text-sm">
                                <div className="py-3 first:pt-0">
                                    <dt className="font-medium text-white">Automatic email receipts</dt>
                                    <dd className="mt-1 text-[#A1A1AA]">Clients continue receiving payment receipts and QR check-in passes by email at no cost.</dd>
                                </div>
                                <div className="py-3 last:pb-0">
                                    <dt className="font-medium text-white">Telegram studio alerts</dt>
                                    <dd className="mt-1 text-[#A1A1AA]">Studio owners and admins can receive instant new-booking alerts on Telegram for free.</dd>
                                </div>
                            </dl>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white mb-3">Notification controls</h2>
                        <p className="text-sm sm:text-base text-[#A1A1AA] mb-4 leading-relaxed">
                            Toggle each notification rule anytime from your studio dashboard:
                        </p>
                        <p className="font-mono-v2 text-xs sm:text-sm text-[#D4D4D8] bg-[#111114] border border-white/[0.08] px-4 py-2.5 rounded-xl inline-block mb-6">
                            Settings &gt; Integration &gt; WhatsApp &gt; <span className="text-[#FF8A5C]">Automated Notification</span>
                        </p>

                        <div className="space-y-4">
                            <div className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5">
                                <h3 className="font-semibold text-white mb-2 flex items-center gap-2 text-base">
                                    <Settings size={16} className="text-[#8E8E98]" />
                                    Studio WhatsApp Number
                                </h3>
                                <p className="text-[#A1A1AA] text-sm leading-relaxed">
                                    Add the WhatsApp number that should receive internal booking alerts. This number stays <span className="font-medium text-white">private to your team</span> and is not shown to customers.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-white/[0.09] bg-[#111114] p-5">
                                <h3 className="font-semibold text-white mb-2 flex items-center gap-2 text-base">
                                    <CheckCircle2 size={16} className="text-[#22C55E]" />
                                    Notification options
                                </h3>
                                <p className="text-[#A1A1AA] text-sm mb-4">
                                    Enable only the messages your studio needs:
                                </p>
                                <dl className="divide-y divide-white/[0.07] border-t border-white/[0.08] text-sm">
                                    <div className="py-3">
                                        <dt className="font-medium text-white">Payment Confirmation (Customer)</dt>
                                        <dd className="mt-0.5 text-xs text-[#8E8E98]">Send booking confirmation and session details right after payment completes.</dd>
                                    </div>
                                    <div className="py-3">
                                        <dt className="font-medium text-white">New Booking Alert (Studio)</dt>
                                        <dd className="mt-0.5 text-xs text-[#8E8E98]">Ping your studio WhatsApp number whenever a new booking comes in.</dd>
                                    </div>
                                    <div className="py-3 last:pb-0">
                                        <dt className="font-medium text-white">24-Hour Reminder</dt>
                                        <dd className="mt-0.5 text-xs text-[#8E8E98]">Send an automated reminder to the client 24 hours before shoot time.</dd>
                                    </div>
                                </dl>
                            </div>
                        </div>
                    </section>

                    <div className="pt-6 mt-8 border-t border-white/[0.08] text-center">
                        <p className="text-sm text-[#8E8E98]">Need help connecting WhatsApp or Telegram alerts? Message the Sesifoto support team anytime.</p>
                    </div>
                </div>
            )
        }
    }
];

export const VISIBLE_NEWS_DATA = NEWS_DATA.filter((item) => item.isVisible);
