import AdminLayout from '@/Layouts/AdminLayout';
import { Head, router } from '@inertiajs/react';

const statusColors = {
    pending: 'bg-amber-500/15 text-amber-400',
    approved: 'bg-emerald-500/15 text-emerald-400',
    declined: 'bg-red-500/15 text-red-400',
};

export default function AttendanceValidation({ attendances }) {
    const handleApprove = (id) => {
        router.patch(route('admin.attendances.approve', id), {}, { preserveScroll: true });
    };

    const handleDecline = (id) => {
        router.patch(route('admin.attendances.decline', id), {}, { preserveScroll: true });
    };

    return (
        <AdminLayout title="Validasi Presensi">
            <Head title="Validasi Presensi" />

            {attendances.data.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 rounded-2xl bg-white/[0.04] border border-white/[0.06]">
                    <div className="w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center mb-4">
                        <svg className="w-8 h-8 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                    <p className="text-slate-400 text-lg font-medium">Tidak ada presensi pending</p>
                    <p className="text-slate-600 text-sm mt-1">Semua presensi sudah divalidasi</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                    {attendances.data.map((att) => (
                        <div key={att.id} className="rounded-2xl bg-white/[0.04] border border-white/[0.06] overflow-hidden hover:bg-white/[0.06] transition-all duration-300">
                            {/* Photo */}
                            <div className="aspect-[4/3] bg-slate-800 relative overflow-hidden">
                                <img
                                    src={`/storage/${att.photo_path}`}
                                    alt="Selfie presensi"
                                    className="w-full h-full object-cover"
                                    onError={(e) => { e.target.style.display = 'none'; }}
                                />
                                <div className="absolute top-3 right-3">
                                    <span className={`px-2.5 py-1 rounded-lg text-xs font-medium ${statusColors[att.status]}`}>
                                        {att.status}
                                    </span>
                                </div>
                            </div>

                            {/* Info */}
                            <div className="p-5">
                                <h3 className="text-white font-semibold">
                                    {att.user?.student_profile?.full_name || att.user?.staff_profile?.full_name || att.user?.username}
                                </h3>
                                <div className="mt-2 space-y-1">
                                    <p className="text-slate-400 text-sm flex items-center gap-2">
                                        <svg className="w-4 h-4 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0" /></svg>
                                        {att.user?.username} ({att.user?.role})
                                    </p>
                                    <p className="text-slate-400 text-sm flex items-center gap-2">
                                        <svg className="w-4 h-4 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>
                                        {att.latitude ? `${Number(att.latitude).toFixed(5)}, ${Number(att.longitude).toFixed(5)}` : '-'}
                                    </p>
                                    <p className="text-slate-400 text-sm flex items-center gap-2">
                                        <svg className="w-4 h-4 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                        {new Date(att.created_at).toLocaleString('id-ID')}
                                    </p>
                                </div>

                                {att.status === 'pending' && (
                                    <div className="flex gap-2 mt-4">
                                        <button
                                            onClick={() => handleApprove(att.id)}
                                            className="flex-1 py-2.5 px-4 bg-emerald-500/15 text-emerald-400 rounded-xl text-sm font-medium hover:bg-emerald-500/25 transition-all duration-200 flex items-center justify-center gap-2"
                                        >
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                                            Setujui
                                        </button>
                                        <button
                                            onClick={() => handleDecline(att.id)}
                                            className="flex-1 py-2.5 px-4 bg-red-500/15 text-red-400 rounded-xl text-sm font-medium hover:bg-red-500/25 transition-all duration-200 flex items-center justify-center gap-2"
                                        >
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                                            Tolak
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Pagination */}
            {attendances.last_page > 1 && (
                <div className="flex justify-center gap-2 mt-6">
                    {attendances.links.map((link, i) => (
                        <button
                            key={i}
                            disabled={!link.url}
                            onClick={() => link.url && router.get(link.url, {}, { preserveScroll: true })}
                            className={`px-3 py-1.5 rounded-lg text-sm transition-all ${link.active ? 'bg-blue-500/20 text-blue-400' : 'text-slate-400 hover:bg-white/[0.05]'} ${!link.url ? 'opacity-30 cursor-not-allowed' : ''}`}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                        />
                    ))}
                </div>
            )}
        </AdminLayout>
    );
}
