import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import { useState, useEffect } from 'react';

export default function BorrowingsConfirm({ borrowing }) {
    const searchForm = useForm({ transaction_code: '' });
    const processForm = useForm({ borrowing_id: '', book_code: '' });
    const [countdown, setCountdown] = useState(null);

    // Countdown timer for pending borrowing
    useEffect(() => {
        if (borrowing?.expired_at) {
            const timer = setInterval(() => {
                const diff = Math.max(0, Math.floor((new Date(borrowing.expired_at) - new Date()) / 1000));
                setCountdown(diff);
                if (diff <= 0) clearInterval(timer);
            }, 1000);
            return () => clearInterval(timer);
        }
    }, [borrowing]);

    const handleSearch = (e) => {
        e.preventDefault();
        searchForm.post(route('admin.borrowings.search'), { preserveScroll: true });
    };

    const handleProcess = (e) => {
        e.preventDefault();
        processForm.data.borrowing_id = borrowing.id;
        processForm.post(route('admin.borrowings.process'));
    };

    const formatTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

    return (
        <AdminLayout title="Konfirmasi Peminjaman">
            <Head title="Konfirmasi Peminjaman" />

            <div className="max-w-2xl mx-auto space-y-6">
                {/* Step 1: Search transaction */}
                <div className="rounded-2xl bg-white/[0.04] border border-white/[0.06] p-6">
                    <div className="flex items-center gap-3 mb-5">
                        <div className="w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-sm font-bold">1</div>
                        <h3 className="text-white font-semibold">Cari Transaksi</h3>
                    </div>

                    <form onSubmit={handleSearch} className="flex gap-3">
                        <input
                            type="text"
                            value={searchForm.data.transaction_code}
                            onChange={(e) => searchForm.setData('transaction_code', e.target.value.toUpperCase())}
                            placeholder="Masukkan kode transaksi (TRX-XXXXX)..."
                            className="flex-1 px-4 py-3 bg-white/[0.06] border border-white/[0.1] rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all font-mono tracking-wider"
                        />
                        <button type="submit" disabled={searchForm.processing} className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium rounded-xl shadow-lg shadow-blue-600/20 hover:from-blue-500 hover:to-indigo-500 transition-all disabled:opacity-50">
                            {searchForm.processing ? '...' : 'Cari'}
                        </button>
                    </form>
                    {searchForm.errors.transaction_code && (
                        <p className="mt-3 text-red-400 text-sm flex items-center gap-2">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" /></svg>
                            {searchForm.errors.transaction_code}
                        </p>
                    )}
                </div>

                {/* Step 2: Borrowing details & confirm */}
                {borrowing && (
                    <>
                        <div className="rounded-2xl bg-white/[0.04] border border-white/[0.06] p-6">
                            <div className="flex items-center justify-between mb-5">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-sm font-bold">2</div>
                                    <h3 className="text-white font-semibold">Detail Peminjaman</h3>
                                </div>
                                {countdown !== null && (
                                    <div className={`px-3 py-1.5 rounded-xl text-sm font-mono font-bold ${countdown > 120 ? 'bg-emerald-500/15 text-emerald-400' : countdown > 0 ? 'bg-amber-500/15 text-amber-400 animate-pulse' : 'bg-red-500/15 text-red-400'}`}>
                                        ⏱ {countdown > 0 ? formatTime(countdown) : 'EXPIRED'}
                                    </div>
                                )}
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 rounded-xl bg-white/[0.03]">
                                    <p className="text-slate-500 text-xs mb-1">Kode Transaksi</p>
                                    <p className="text-blue-400 font-mono font-bold text-lg">{borrowing.transaction_code}</p>
                                </div>
                                <div className="p-4 rounded-xl bg-white/[0.03]">
                                    <p className="text-slate-500 text-xs mb-1">Peminjam</p>
                                    <p className="text-white font-medium">{borrowing.user?.student_profile?.full_name || borrowing.user?.staff_profile?.full_name || borrowing.user?.username}</p>
                                </div>
                                <div className="p-4 rounded-xl bg-white/[0.03]">
                                    <p className="text-slate-500 text-xs mb-1">Username</p>
                                    <p className="text-slate-300 font-mono">{borrowing.user?.username}</p>
                                </div>
                                <div className="p-4 rounded-xl bg-white/[0.03]">
                                    <p className="text-slate-500 text-xs mb-1">Role</p>
                                    <p className="text-slate-300 capitalize">{borrowing.user?.role}</p>
                                </div>
                            </div>
                        </div>

                        {/* Step 3: Scan barcode */}
                        <div className="rounded-2xl bg-white/[0.04] border border-white/[0.06] p-6">
                            <div className="flex items-center gap-3 mb-5">
                                <div className="w-8 h-8 rounded-full bg-violet-500/20 text-violet-400 flex items-center justify-center text-sm font-bold">3</div>
                                <h3 className="text-white font-semibold">Scan Kode Buku</h3>
                            </div>

                            <form onSubmit={handleProcess}>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <svg className="w-5 h-5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 013.75 9.375v-4.5zM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 01-1.125-1.125v-4.5z" /></svg>
                                    </div>
                                    <input
                                        type="text"
                                        value={processForm.data.book_code}
                                        onChange={(e) => processForm.setData('book_code', e.target.value)}
                                        placeholder="Scan atau masukkan kode buku fisik..."
                                        className="w-full pl-12 pr-4 py-4 bg-white/[0.06] border border-white/[0.1] rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-all font-mono text-lg tracking-wider"
                                        autoFocus
                                    />
                                </div>
                                {processForm.errors.book_code && <p className="mt-2 text-red-400 text-sm">{processForm.errors.book_code}</p>}
                                {processForm.errors.borrowing_id && <p className="mt-2 text-red-400 text-sm">{processForm.errors.borrowing_id}</p>}

                                <button type="submit" disabled={processForm.processing || countdown === 0} className="w-full mt-4 py-3.5 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold rounded-xl shadow-lg shadow-emerald-600/20 hover:from-emerald-500 hover:to-teal-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed">
                                    {processForm.processing ? 'Memproses...' : 'Konfirmasi Peminjaman'}
                                </button>
                            </form>
                        </div>
                    </>
                )}
            </div>
        </AdminLayout>
    );
}
