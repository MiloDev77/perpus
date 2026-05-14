import { Head, Link, usePage } from '@inertiajs/react';

export default function Welcome() {
    const { auth } = usePage().props;

    const getDashboardUrl = () => {
        if (!auth?.user) return route('login');
        return auth.user.role === 'admin' ? route('admin.dashboard') : route('member.dashboard');
    };

    return (
        <>
            <Head title="Selamat Datang" />
            <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 relative overflow-hidden">
                {/* Decorative blobs */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
                    <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
                    <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-violet-500/5 rounded-full blur-3xl" />
                </div>

                {/* Header */}
                <header className="relative z-10 flex items-center justify-between px-6 lg:px-12 py-6">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/25">
                            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                            </svg>
                        </div>
                        <span className="text-white font-bold text-lg">Perpustakaan</span>
                    </div>
                    <div>
                        {auth?.user ? (
                            <Link href={getDashboardUrl()} className="px-5 py-2.5 bg-white/[0.08] hover:bg-white/[0.12] text-white rounded-xl text-sm font-medium border border-white/[0.1] transition-all">
                                Dashboard
                            </Link>
                        ) : (
                            <Link href={route('login')} className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl text-sm font-semibold shadow-lg shadow-blue-600/25 transition-all">
                                Masuk
                            </Link>
                        )}
                    </div>
                </header>

                {/* Hero */}
                <main className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-20 lg:py-32">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-xs font-medium mb-8">
                        <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        Sistem Perpustakaan Digital
                    </div>

                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white max-w-4xl leading-tight">
                        Perpustakaan
                        <span className="bg-gradient-to-r from-blue-400 via-violet-400 to-purple-400 bg-clip-text text-transparent"> Digital </span>
                        Sekolah
                    </h1>

                    <p className="mt-6 text-blue-200/50 text-lg max-w-2xl leading-relaxed">
                        Sistem manajemen perpustakaan modern dengan fitur presensi geolokasi, peminjaman real-time, dan pengelolaan koleksi buku yang efisien.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 mt-10">
                        <Link
                            href={auth?.user ? getDashboardUrl() : route('login')}
                            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold rounded-2xl shadow-2xl shadow-blue-600/25 transition-all text-lg"
                        >
                            {auth?.user ? 'Buka Dashboard' : 'Mulai Sekarang'} →
                        </Link>
                    </div>

                    {/* Feature cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24 max-w-5xl w-full">
                        {[
                            { title: 'Presensi Geolokasi', desc: 'Selfie dan verifikasi lokasi otomatis untuk keamanan', icon: 'M15 10.5a3 3 0 11-6 0 3 3 0 016 0z M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z', color: 'from-emerald-500 to-teal-600' },
                            { title: 'Peminjaman Real-time', desc: 'Sistem kode transaksi dengan validasi petugas langsung', icon: 'M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 00-3.7-3.7 48.678 48.678 0 00-7.324 0 4.006 4.006 0 00-3.7 3.7c-.017.22-.032.441-.046.662M19.5 12l3-3m-3 3l-3-3m-12 3c0 1.232.046 2.453.138 3.662a4.006 4.006 0 003.7 3.7 48.656 48.656 0 007.324 0 4.006 4.006 0 003.7-3.7c.017-.22.032-.441.046-.662M4.5 12l3 3m-3-3l-3 3', color: 'from-violet-500 to-purple-600' },
                            { title: 'Katalog Digital', desc: 'Jelajahi koleksi buku dengan pencarian dan filter cerdas', icon: 'M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25', color: 'from-blue-500 to-indigo-600' },
                        ].map((f, i) => (
                            <div key={i} className="p-6 rounded-2xl bg-white/[0.04] border border-white/[0.06] hover:bg-white/[0.07] transition-all duration-300 text-left group">
                                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center shadow-lg mb-4 group-hover:scale-110 transition-transform`}>
                                    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d={f.icon} /></svg>
                                </div>
                                <h3 className="text-white font-semibold mb-2">{f.title}</h3>
                                <p className="text-slate-400 text-sm">{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </main>

                {/* Footer */}
                <footer className="relative z-10 text-center py-8 text-blue-400/30 text-xs">
                    © 2026 Perpustakaan Digital. Built with Laravel, Inertia.js & React.
                </footer>
            </div>
        </>
    );
}
