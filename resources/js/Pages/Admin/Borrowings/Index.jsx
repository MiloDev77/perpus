import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router } from '@inertiajs/react';

const statusColors = {
    pending: 'bg-amber-500/15 text-amber-400 border-amber-500/20',
    active: 'bg-blue-500/15 text-blue-400 border-blue-500/20',
    returned: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
    expired: 'bg-red-500/15 text-red-400 border-red-500/20',
};

const statusLabels = {
    pending: 'Pending',
    active: 'Aktif',
    returned: 'Dikembalikan',
    expired: 'Kedaluwarsa',
};

export default function BorrowingsIndex({ borrowings }) {
    const handleReturn = (id) => {
        if (confirm('Konfirmasi pengembalian buku?')) {
            router.patch(route('admin.borrowings.return', id), {}, { preserveScroll: true });
        }
    };

    return (
        <AdminLayout title="Daftar Peminjaman">
            <Head title="Peminjaman" />

            <div className="flex justify-end mb-4">
                <Link href={route('admin.borrowings.confirm')} className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium rounded-xl shadow-lg shadow-blue-600/20 hover:from-blue-500 hover:to-indigo-500 transition-all text-sm">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 013.75 9.375v-4.5z" /></svg>
                    Konfirmasi Peminjaman
                </Link>
            </div>

            <div className="rounded-2xl bg-white/[0.04] border border-white/[0.06] overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="text-left text-xs text-slate-500 uppercase tracking-wider border-b border-white/[0.06]">
                                <th className="px-6 py-4 font-medium">Kode Transaksi</th>
                                <th className="px-6 py-4 font-medium">Peminjam</th>
                                <th className="px-6 py-4 font-medium">Buku</th>
                                <th className="px-6 py-4 font-medium">Kode Buku</th>
                                <th className="px-6 py-4 font-medium">Tgl Pinjam</th>
                                <th className="px-6 py-4 font-medium">Tgl Kembali</th>
                                <th className="px-6 py-4 font-medium">Status</th>
                                <th className="px-6 py-4 font-medium text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/[0.04]">
                            {borrowings.data?.map((b) => (
                                <tr key={b.id} className="hover:bg-white/[0.02] transition-colors">
                                    <td className="px-6 py-4 font-mono text-blue-400 text-sm">{b.transaction_code}</td>
                                    <td className="px-6 py-4 text-white text-sm">{b.user?.student_profile?.full_name || b.user?.staff_profile?.full_name || b.user?.username}</td>
                                    <td className="px-6 py-4 text-slate-300 text-sm">{b.book_copy?.book?.title || '-'}</td>
                                    <td className="px-6 py-4 font-mono text-slate-400 text-sm">{b.book_copy?.book_code || '-'}</td>
                                    <td className="px-6 py-4 text-slate-400 text-sm">{b.borrow_date ? new Date(b.borrow_date).toLocaleDateString('id-ID') : '-'}</td>
                                    <td className="px-6 py-4 text-slate-400 text-sm">{b.due_date ? new Date(b.due_date).toLocaleDateString('id-ID') : '-'}</td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex px-2.5 py-1 rounded-lg text-xs font-medium border ${statusColors[b.status]}`}>{statusLabels[b.status]}</span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        {b.status === 'active' && (
                                            <button onClick={() => handleReturn(b.id)} className="px-3 py-1.5 bg-emerald-500/15 text-emerald-400 rounded-lg text-xs font-medium hover:bg-emerald-500/25 transition-all">
                                                Kembalikan
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                            {borrowings.data?.length === 0 && (
                                <tr><td colSpan={8} className="px-6 py-12 text-center text-slate-500 text-sm">Belum ada peminjaman</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {borrowings.last_page > 1 && (
                <div className="flex justify-center gap-2 mt-6">
                    {borrowings.links.map((link, i) => (
                        <button key={i} disabled={!link.url} onClick={() => link.url && router.get(link.url, {}, { preserveScroll: true })} className={`px-3 py-1.5 rounded-lg text-sm ${link.active ? 'bg-blue-500/20 text-blue-400' : 'text-slate-400 hover:bg-white/[0.05]'} ${!link.url ? 'opacity-30 cursor-not-allowed' : ''}`} dangerouslySetInnerHTML={{ __html: link.label }} />
                    ))}
                </div>
            )}
        </AdminLayout>
    );
}
