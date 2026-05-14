import AdminLayout from '@/Layouts/AdminLayout';
import { Head, router } from '@inertiajs/react';
import { useState } from 'react';

const statusColors = {
    pending: 'bg-amber-500/15 text-amber-400',
    approved: 'bg-emerald-500/15 text-emerald-400',
    declined: 'bg-red-500/15 text-red-400',
};

export default function Reports({ attendances, filters, majors }) {
    const [form, setForm] = useState({
        type: filters?.type || '',
        grade: filters?.grade || '',
        major: filters?.major || '',
        date_from: filters?.date_from || '',
        date_to: filters?.date_to || '',
    });

    const handleFilter = () => {
        router.get(route('admin.reports'), form, { preserveState: true, replace: true });
    };

    const handleReset = () => {
        const empty = { type: '', grade: '', major: '', date_from: '', date_to: '' };
        setForm(empty);
        router.get(route('admin.reports'), empty, { preserveState: true, replace: true });
    };

    const selectClass = "w-full px-4 py-3 bg-white/[0.06] border border-white/[0.1] rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all [&>option]:bg-slate-800";
    const inputClass = "w-full px-4 py-3 bg-white/[0.06] border border-white/[0.1] rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all";

    return (
        <AdminLayout title="Laporan Presensi">
            <Head title="Laporan" />

            {/* Filters */}
            <div className="rounded-2xl bg-white/[0.04] border border-white/[0.06] p-6 mb-6">
                <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 01-.659 1.591l-5.432 5.432a2.25 2.25 0 00-.659 1.591v2.927a2.25 2.25 0 01-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 00-.659-1.591L3.659 7.409A2.25 2.25 0 013 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0112 3z" /></svg>
                    Filter
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                    {/* Type */}
                    <div>
                        <label className="block text-xs text-slate-500 mb-1.5">Tipe</label>
                        <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value, grade: '', major: '' })} className={selectClass}>
                            <option value="">Semua</option>
                            <option value="student">Siswa</option>
                            <option value="staff">Staff</option>
                        </select>
                    </div>

                    {/* Grade - only for student */}
                    <div>
                        <label className="block text-xs text-slate-500 mb-1.5">Kelas</label>
                        <select value={form.grade} onChange={(e) => setForm({ ...form, grade: e.target.value })} disabled={form.type !== 'student'} className={`${selectClass} disabled:opacity-30`}>
                            <option value="">Semua</option>
                            <option value="10">10</option>
                            <option value="11">11</option>
                            <option value="12">12</option>
                        </select>
                    </div>

                    {/* Major - only for student */}
                    <div>
                        <label className="block text-xs text-slate-500 mb-1.5">Jurusan</label>
                        <select value={form.major} onChange={(e) => setForm({ ...form, major: e.target.value })} disabled={form.type !== 'student'} className={`${selectClass} disabled:opacity-30`}>
                            <option value="">Semua</option>
                            {majors?.map((m) => <option key={m} value={m}>{m}</option>)}
                        </select>
                    </div>

                    {/* Date From */}
                    <div>
                        <label className="block text-xs text-slate-500 mb-1.5">Dari Tanggal</label>
                        <input type="date" value={form.date_from} onChange={(e) => setForm({ ...form, date_from: e.target.value })} className={inputClass} />
                    </div>

                    {/* Date To */}
                    <div>
                        <label className="block text-xs text-slate-500 mb-1.5">Sampai Tanggal</label>
                        <input type="date" value={form.date_to} onChange={(e) => setForm({ ...form, date_to: e.target.value })} className={inputClass} />
                    </div>
                </div>

                <div className="flex gap-3 mt-4">
                    <button onClick={handleFilter} className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium rounded-xl text-sm shadow-lg shadow-blue-600/20 hover:from-blue-500 hover:to-indigo-500 transition-all">
                        Terapkan Filter
                    </button>
                    <button onClick={handleReset} className="px-6 py-2.5 bg-white/[0.06] text-slate-300 rounded-xl text-sm font-medium hover:bg-white/[0.1] transition-all">
                        Reset
                    </button>
                </div>
            </div>

            {/* Results Table */}
            <div className="rounded-2xl bg-white/[0.04] border border-white/[0.06] overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="text-left text-xs text-slate-500 uppercase tracking-wider border-b border-white/[0.06]">
                                <th className="px-6 py-4 font-medium">#</th>
                                <th className="px-6 py-4 font-medium">Nama</th>
                                <th className="px-6 py-4 font-medium">Username</th>
                                <th className="px-6 py-4 font-medium">Tipe</th>
                                <th className="px-6 py-4 font-medium">Kelas/Dept</th>
                                <th className="px-6 py-4 font-medium">Koordinat</th>
                                <th className="px-6 py-4 font-medium">Status</th>
                                <th className="px-6 py-4 font-medium">Waktu</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/[0.04]">
                            {attendances.data?.map((att, i) => (
                                <tr key={att.id} className="hover:bg-white/[0.02] transition-colors">
                                    <td className="px-6 py-4 text-sm text-slate-500">{(attendances.current_page - 1) * attendances.per_page + i + 1}</td>
                                    <td className="px-6 py-4 text-white text-sm font-medium">{att.user?.student_profile?.full_name || att.user?.staff_profile?.full_name || '-'}</td>
                                    <td className="px-6 py-4 text-slate-400 text-sm font-mono">{att.user?.username}</td>
                                    <td className="px-6 py-4"><span className="px-2 py-0.5 rounded-md bg-purple-500/10 text-purple-400 text-xs font-medium capitalize">{att.user?.role}</span></td>
                                    <td className="px-6 py-4 text-slate-300 text-sm">
                                        {att.user?.role === 'student'
                                            ? `${att.user?.student_profile?.grade} - ${att.user?.student_profile?.major}`
                                            : att.user?.staff_profile?.department || '-'
                                        }
                                    </td>
                                    <td className="px-6 py-4 text-slate-500 text-xs font-mono">{att.latitude ? `${Number(att.latitude).toFixed(4)}, ${Number(att.longitude).toFixed(4)}` : '-'}</td>
                                    <td className="px-6 py-4"><span className={`px-2.5 py-1 rounded-lg text-xs font-medium ${statusColors[att.status]}`}>{att.status}</span></td>
                                    <td className="px-6 py-4 text-slate-400 text-sm">{new Date(att.created_at).toLocaleString('id-ID')}</td>
                                </tr>
                            ))}
                            {attendances.data?.length === 0 && (
                                <tr><td colSpan={8} className="px-6 py-12 text-center text-slate-500 text-sm">Tidak ada data presensi</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {attendances.last_page > 1 && (
                <div className="flex justify-center gap-2 mt-6">
                    {attendances.links.map((link, i) => (
                        <button key={i} disabled={!link.url} onClick={() => link.url && router.get(link.url, form, { preserveState: true })} className={`px-3 py-1.5 rounded-lg text-sm ${link.active ? 'bg-blue-500/20 text-blue-400' : 'text-slate-400 hover:bg-white/[0.05]'} ${!link.url ? 'opacity-30 cursor-not-allowed' : ''}`} dangerouslySetInnerHTML={{ __html: link.label }} />
                    ))}
                </div>
            )}
        </AdminLayout>
    );
}
