import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link } from '@inertiajs/react';

const StatCard = ({ title, value, icon, gradient, shadowColor }) => (
    <div className="relative overflow-hidden rounded-2xl bg-white/[0.04] border border-white/[0.06] p-6 group hover:bg-white/[0.06] transition-all duration-300">
        <div className="flex items-start justify-between">
            <div>
                <p className="text-slate-400 text-sm font-medium">{title}</p>
                <p className="text-3xl font-bold text-white mt-2">{value}</p>
            </div>
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-lg ${shadowColor} group-hover:scale-110 transition-transform duration-300`}>
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
                </svg>
            </div>
        </div>
        <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${gradient} opacity-40`} />
    </div>
);

const statusColors = {
    pending: 'bg-amber-500/15 text-amber-400 border-amber-500/20',
    active: 'bg-blue-500/15 text-blue-400 border-blue-500/20',
    returned: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
    expired: 'bg-red-500/15 text-red-400 border-red-500/20',
};

export default function Dashboard({ stats, recentBorrowings }) {
    return (
        <AdminLayout title="Dashboard">
            <Head title="Admin Dashboard" />

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <StatCard title="Total Buku" value={stats.totalBooks} icon="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" gradient="from-blue-500 to-indigo-600" shadowColor="shadow-blue-500/20" />
                <StatCard title="Total Anggota" value={stats.totalMembers} icon="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" gradient="from-emerald-500 to-teal-600" shadowColor="shadow-emerald-500/20" />
                <StatCard title="Peminjaman Aktif" value={stats.activeBorrowings} icon="M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 00-3.7-3.7 48.678 48.678 0 00-7.324 0 4.006 4.006 0 00-3.7 3.7c-.017.22-.032.441-.046.662M19.5 12l3-3m-3 3l-3-3m-12 3c0 1.232.046 2.453.138 3.662a4.006 4.006 0 003.7 3.7 48.656 48.656 0 007.324 0 4.006 4.006 0 003.7-3.7c.017-.22.032-.441.046-.662M4.5 12l3 3m-3-3l-3 3" gradient="from-violet-500 to-purple-600" shadowColor="shadow-violet-500/20" />
                <StatCard title="Presensi Pending" value={stats.pendingAttendances} icon="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" gradient="from-amber-500 to-orange-600" shadowColor="shadow-amber-500/20" />
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <Link href={route('admin.attendances')} className="flex items-center gap-4 p-5 rounded-2xl bg-white/[0.04] border border-white/[0.06] hover:bg-white/[0.07] transition-all duration-200 group">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/15 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <svg className="w-5 h-5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                    <div>
                        <p className="text-white font-medium text-sm">Validasi Presensi</p>
                        <p className="text-slate-500 text-xs">{stats.pendingAttendances} menunggu</p>
                    </div>
                </Link>
                <Link href={route('admin.borrowings.confirm')} className="flex items-center gap-4 p-5 rounded-2xl bg-white/[0.04] border border-white/[0.06] hover:bg-white/[0.07] transition-all duration-200 group">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/15 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <svg className="w-5 h-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 013.75 9.375v-4.5z" /></svg>
                    </div>
                    <div>
                        <p className="text-white font-medium text-sm">Konfirmasi Peminjaman</p>
                        <p className="text-slate-500 text-xs">{stats.pendingBorrowings} pending</p>
                    </div>
                </Link>
                <Link href={route('admin.books.create')} className="flex items-center gap-4 p-5 rounded-2xl bg-white/[0.04] border border-white/[0.06] hover:bg-white/[0.07] transition-all duration-200 group">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/15 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
                    </div>
                    <div>
                        <p className="text-white font-medium text-sm">Tambah Buku</p>
                        <p className="text-slate-500 text-xs">Buku baru + eksemplar</p>
                    </div>
                </Link>
            </div>

            {/* Recent Borrowings */}
            <div className="rounded-2xl bg-white/[0.04] border border-white/[0.06] overflow-hidden">
                <div className="px-6 py-4 border-b border-white/[0.06] flex items-center justify-between">
                    <h3 className="text-white font-semibold">Peminjaman Terbaru</h3>
                    <Link href={route('admin.borrowings.index')} className="text-blue-400 text-sm hover:text-blue-300 transition-colors">Lihat Semua →</Link>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="text-left text-xs text-slate-500 uppercase tracking-wider">
                                <th className="px-6 py-3 font-medium">Kode</th>
                                <th className="px-6 py-3 font-medium">Peminjam</th>
                                <th className="px-6 py-3 font-medium">Buku</th>
                                <th className="px-6 py-3 font-medium">Status</th>
                                <th className="px-6 py-3 font-medium">Tanggal</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/[0.04]">
                            {recentBorrowings?.map((b) => (
                                <tr key={b.id} className="hover:bg-white/[0.02] transition-colors">
                                    <td className="px-6 py-4 text-sm font-mono text-blue-400">{b.transaction_code}</td>
                                    <td className="px-6 py-4 text-sm text-white">{b.user?.student_profile?.full_name || b.user?.staff_profile?.full_name || b.user?.username}</td>
                                    <td className="px-6 py-4 text-sm text-slate-300">{b.book_copy?.book?.title || '-'}</td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex px-2.5 py-1 rounded-lg text-xs font-medium border ${statusColors[b.status]}`}>{b.status}</span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-slate-400">{new Date(b.created_at).toLocaleDateString('id-ID')}</td>
                                </tr>
                            ))}
                            {(!recentBorrowings || recentBorrowings.length === 0) && (
                                <tr><td colSpan={5} className="px-6 py-8 text-center text-slate-500 text-sm">Belum ada data peminjaman</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </AdminLayout>
    );
}
