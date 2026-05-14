import MemberLayout from '@/Layouts/MemberLayout';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function CatalogDetail({ book, hasApprovedAttendance, hasPendingBorrowing }) {
    const { flash } = usePage().props;
    const [borrowing, setBorrowing] = useState(false);
    const [transactionCode, setTransactionCode] = useState(null);

    const canBorrow = hasApprovedAttendance && !hasPendingBorrowing && book.available_stock > 0;

    const handleBorrow = () => {
        setBorrowing(true);
        router.post(route('member.catalog.borrow', book.id), {}, {
            preserveScroll: true,
            onSuccess: (page) => {
                // Extract TRX code from flash message
                const msg = page.props?.flash?.success || '';
                const match = msg.match(/TRX-[A-Z0-9]+/);
                if (match) setTransactionCode(match[0]);
                setBorrowing(false);
            },
            onError: () => setBorrowing(false),
        });
    };

    return (
        <MemberLayout title="Detail Buku">
            <Head title={book.title} />

            {/* Transaction code modal */}
            {transactionCode && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                    <div className="bg-slate-900 border border-white/[0.1] rounded-2xl p-8 max-w-sm w-full text-center">
                        <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-500/20 flex items-center justify-center mb-4">
                            <svg className="w-8 h-8 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        </div>
                        <h3 className="text-white text-xl font-bold mb-2">Peminjaman Berhasil!</h3>
                        <p className="text-slate-400 text-sm mb-4">Tunjukkan kode ini ke petugas perpustakaan dalam 10 menit</p>
                        <div className="bg-white/[0.06] border border-white/[0.1] rounded-xl p-4 mb-6">
                            <p className="text-slate-500 text-xs mb-1">Kode Transaksi</p>
                            <p className="text-3xl font-bold font-mono text-blue-400 tracking-wider">{transactionCode}</p>
                        </div>
                        <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-amber-500/10 border border-amber-500/20 mb-6">
                            <svg className="w-4 h-4 text-amber-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            <p className="text-amber-400 text-xs">Kode kedaluwarsa dalam 10 menit</p>
                        </div>
                        <Link href={route('member.dashboard')} className="block w-full py-3 bg-gradient-to-r from-violet-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg shadow-violet-600/20 hover:from-violet-500 hover:to-purple-500 transition-all">
                            Kembali ke Dashboard
                        </Link>
                    </div>
                </div>
            )}

            <div className="max-w-4xl mx-auto">
                <Link href={route('member.catalog')} className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-sm mb-6 transition-colors">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>
                    Kembali ke Katalog
                </Link>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Cover */}
                    <div className="md:col-span-1">
                        <div className="aspect-[3/4] rounded-2xl bg-gradient-to-br from-violet-500/10 to-purple-500/10 border border-white/[0.06] overflow-hidden">
                            {book.cover_path ? (
                                <img src={`/storage/${book.cover_path}`} alt={book.title} className="w-full h-full object-cover" />
                            ) : (
                                <div className="flex items-center justify-center h-full">
                                    <svg className="w-20 h-20 text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={0.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Details */}
                    <div className="md:col-span-2 space-y-6">
                        <div className="rounded-2xl bg-white/[0.04] border border-white/[0.06] p-6">
                            <h1 className="text-2xl font-bold text-white mb-2">{book.title}</h1>

                            <div className="flex flex-wrap gap-2 mb-4">
                                <span className="px-3 py-1 rounded-lg bg-purple-500/15 text-purple-400 text-xs font-medium">{book.category?.name}</span>
                                {book.publication_year && <span className="px-3 py-1 rounded-lg bg-white/[0.06] text-slate-400 text-xs">{book.publication_year}</span>}
                            </div>

                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <div>
                                    <p className="text-slate-500 text-xs mb-1">Penulis</p>
                                    <p className="text-white text-sm font-medium">{book.author?.name || '-'}</p>
                                </div>
                                <div>
                                    <p className="text-slate-500 text-xs mb-1">Penerbit</p>
                                    <p className="text-white text-sm font-medium">{book.publisher?.name || '-'}</p>
                                </div>
                            </div>

                            {book.synopsis && (
                                <div className="mb-6">
                                    <p className="text-slate-500 text-xs mb-2">Sinopsis</p>
                                    <p className="text-slate-300 text-sm leading-relaxed">{book.synopsis}</p>
                                </div>
                            )}

                            {/* Stock info */}
                            <div className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/[0.04] mb-6">
                                <div className="text-center">
                                    <p className={`text-3xl font-bold ${book.available_stock > 0 ? 'text-emerald-400' : 'text-red-400'}`}>{book.available_stock}</p>
                                    <p className="text-slate-500 text-xs">Tersedia</p>
                                </div>
                                <div className="w-px h-10 bg-white/[0.06]" />
                                <div className="flex-1">
                                    <p className={`text-sm font-medium ${book.available_stock > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                                        {book.available_stock > 0 ? 'Buku tersedia untuk dipinjam' : 'Semua eksemplar sedang dipinjam'}
                                    </p>
                                </div>
                            </div>

                            {/* Borrow button */}
                            {!hasApprovedAttendance && (
                                <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-amber-500/10 border border-amber-500/20 mb-4">
                                    <svg className="w-4 h-4 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>
                                    <p className="text-amber-400 text-xs">Presensi harus disetujui terlebih dahulu</p>
                                </div>
                            )}

                            {hasPendingBorrowing && (
                                <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-blue-500/10 border border-blue-500/20 mb-4">
                                    <svg className="w-4 h-4 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                    <p className="text-blue-400 text-xs">Anda masih memiliki peminjaman yang pending</p>
                                </div>
                            )}

                            <button
                                onClick={handleBorrow}
                                disabled={!canBorrow || borrowing}
                                className="w-full py-3.5 bg-gradient-to-r from-violet-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg shadow-violet-600/20 hover:from-violet-500 hover:to-purple-500 transition-all disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                {!canBorrow && (
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" /></svg>
                                )}
                                {borrowing ? 'Memproses...' : canBorrow ? 'Pinjam Buku' : 'Tidak Dapat Meminjam'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </MemberLayout>
    );
}
