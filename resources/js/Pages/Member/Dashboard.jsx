import MemberLayout from '@/Layouts/MemberLayout';
import { Head, Link } from '@inertiajs/react';

const statusColors = {
    pending: 'bg-amber-500/15 text-amber-400 border-amber-500/20',
    active: 'bg-blue-500/15 text-blue-400 border-blue-500/20',
    returned: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
    expired: 'bg-red-500/15 text-red-400 border-red-500/20',
    approved: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
    declined: 'bg-red-500/15 text-red-400 border-red-500/20',
};

export default function Dashboard({ user, todayAttendance, activeBorrowings, totalBorrowed }) {
    return (
        <MemberLayout title="Dashboard">
            <Head title="Dashboard" />

            {/* Welcome */}
            <div className="rounded-2xl bg-gradient-to-r from-violet-500/10 to-purple-500/10 border border-violet-500/10 p-6 mb-6">
                <h2 className="text-xl font-bold text-white">
                    Selamat datang, {user?.student_profile?.full_name || user?.staff_profile?.full_name || user?.username}! 👋
                </h2>
                <p className="text-violet-300/60 mt-1 text-sm">
                    {user?.role === 'student'
                        ? `Kelas ${user?.student_profile?.grade} - ${user?.student_profile?.major}`
                        : user?.staff_profile?.department || 'Staff'
                    }
                </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                <div className="rounded-2xl bg-white/[0.04] border border-white/[0.06] p-5">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-violet-500/15 flex items-center justify-center">
                            <svg className="w-5 h-5 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" /></svg>
                        </div>
                        <div>
                            <p className="text-slate-500 text-xs">Presensi Hari Ini</p>
                            <p className="text-white font-bold">
                                {todayAttendance ? (
                                    <span className={`px-2 py-0.5 rounded-md text-xs font-medium ${statusColors[todayAttendance.status]}`}>
                                        {todayAttendance.status === 'pending' ? 'Menunggu' : todayAttendance.status === 'approved' ? 'Disetujui' : 'Ditolak'}
                                    </span>
                                ) : <span className="text-slate-600 text-sm">Belum presensi</span>}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="rounded-2xl bg-white/[0.04] border border-white/[0.06] p-5">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-blue-500/15 flex items-center justify-center">
                            <svg className="w-5 h-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
                        </div>
                        <div>
                            <p className="text-slate-500 text-xs">Buku Dipinjam</p>
                            <p className="text-white font-bold text-lg">{totalBorrowed}</p>
                        </div>
                    </div>
                </div>

                <div className="rounded-2xl bg-white/[0.04] border border-white/[0.06] p-5">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-emerald-500/15 flex items-center justify-center">
                            <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0" /></svg>
                        </div>
                        <div>
                            <p className="text-slate-500 text-xs">Username</p>
                            <p className="text-white font-bold font-mono">{user?.username}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                <Link href={route('member.attendance')} className="flex items-center gap-4 p-5 rounded-2xl bg-white/[0.04] border border-white/[0.06] hover:bg-white/[0.07] transition-all duration-200 group">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg shadow-violet-500/20 group-hover:scale-110 transition-transform">
                        <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" /></svg>
                    </div>
                    <div>
                        <p className="text-white font-semibold">Presensi</p>
                        <p className="text-slate-500 text-sm">Ambil foto selfie & geolokasi</p>
                    </div>
                    <svg className="w-5 h-5 text-slate-600 ml-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
                </Link>

                <Link href={route('member.catalog')} className="flex items-center gap-4 p-5 rounded-2xl bg-white/[0.04] border border-white/[0.06] hover:bg-white/[0.07] transition-all duration-200 group">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">
                        <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
                    </div>
                    <div>
                        <p className="text-white font-semibold">Katalog Buku</p>
                        <p className="text-slate-500 text-sm">Cari & pinjam buku</p>
                    </div>
                    <svg className="w-5 h-5 text-slate-600 ml-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
                </Link>
            </div>

            {/* Active Borrowings */}
            {activeBorrowings && activeBorrowings.length > 0 && (
                <div className="rounded-2xl bg-white/[0.04] border border-white/[0.06] overflow-hidden">
                    <div className="px-6 py-4 border-b border-white/[0.06]">
                        <h3 className="text-white font-semibold">Peminjaman Aktif</h3>
                    </div>
                    <div className="divide-y divide-white/[0.04]">
                        {activeBorrowings.map((b) => (
                            <div key={b.id} className="flex items-center gap-4 px-6 py-4">
                                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                                    <svg className="w-5 h-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25v14.25" /></svg>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-white text-sm font-medium">{b.book_copy?.book?.title || 'Menunggu konfirmasi'}</p>
                                    <p className="text-slate-500 text-xs font-mono">{b.transaction_code}</p>
                                </div>
                                <span className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${statusColors[b.status]}`}>
                                    {b.status === 'pending' ? 'Pending' : b.status === 'active' ? 'Aktif' : b.status}
                                </span>
                                {b.due_date && (
                                    <span className="text-slate-500 text-xs hidden sm:block">
                                        Kembali: {new Date(b.due_date).toLocaleDateString('id-ID')}
                                    </span>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </MemberLayout>
    );
}
