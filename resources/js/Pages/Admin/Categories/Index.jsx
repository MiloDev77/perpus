import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm, router } from '@inertiajs/react';
import { useState } from 'react';

export default function CategoriesIndex({ categories }) {
    const [editingId, setEditingId] = useState(null);
    const [editName, setEditName] = useState('');

    const { data, setData, post, processing, errors, reset } = useForm({ name: '' });

    const handleStore = (e) => {
        e.preventDefault();
        post(route('admin.categories.store'), {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    };

    const startEdit = (cat) => {
        setEditingId(cat.id);
        setEditName(cat.name);
    };

    const handleUpdate = (id) => {
        router.put(route('admin.categories.update', id), { name: editName }, {
            preserveScroll: true,
            onSuccess: () => setEditingId(null),
        });
    };

    const handleDelete = (id) => {
        if (confirm('Yakin ingin menghapus kategori ini?')) {
            router.delete(route('admin.categories.destroy', id), { preserveScroll: true });
        }
    };

    return (
        <AdminLayout title="Kategori">
            <Head title="Kategori" />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Form */}
                <div className="lg:col-span-1">
                    <div className="rounded-2xl bg-white/[0.04] border border-white/[0.06] p-6">
                        <h3 className="text-white font-semibold mb-4">Tambah Kategori</h3>
                        <form onSubmit={handleStore}>
                            <input
                                type="text"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                placeholder="Nama kategori..."
                                className="w-full px-4 py-3 bg-white/[0.06] border border-white/[0.1] rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all"
                            />
                            {errors.name && <p className="text-red-400 text-xs mt-2">{errors.name}</p>}
                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full mt-3 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium rounded-xl shadow-lg shadow-blue-600/20 hover:from-blue-500 hover:to-indigo-500 transition-all disabled:opacity-50"
                            >
                                Tambah
                            </button>
                        </form>
                    </div>
                </div>

                {/* Table */}
                <div className="lg:col-span-2">
                    <div className="rounded-2xl bg-white/[0.04] border border-white/[0.06] overflow-hidden">
                        <table className="w-full">
                            <thead>
                                <tr className="text-left text-xs text-slate-500 uppercase tracking-wider border-b border-white/[0.06]">
                                    <th className="px-6 py-4 font-medium">#</th>
                                    <th className="px-6 py-4 font-medium">Nama</th>
                                    <th className="px-6 py-4 font-medium">Jumlah Buku</th>
                                    <th className="px-6 py-4 font-medium text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/[0.04]">
                                {categories.data?.map((cat, i) => (
                                    <tr key={cat.id} className="hover:bg-white/[0.02] transition-colors">
                                        <td className="px-6 py-4 text-sm text-slate-400">{i + 1}</td>
                                        <td className="px-6 py-4">
                                            {editingId === cat.id ? (
                                                <div className="flex gap-2">
                                                    <input
                                                        type="text"
                                                        value={editName}
                                                        onChange={(e) => setEditName(e.target.value)}
                                                        className="flex-1 px-3 py-1.5 bg-white/[0.06] border border-white/[0.1] rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                                                        autoFocus
                                                        onKeyDown={(e) => e.key === 'Enter' && handleUpdate(cat.id)}
                                                    />
                                                    <button onClick={() => handleUpdate(cat.id)} className="px-3 py-1.5 bg-emerald-500/20 text-emerald-400 rounded-lg text-xs font-medium hover:bg-emerald-500/30">Simpan</button>
                                                    <button onClick={() => setEditingId(null)} className="px-3 py-1.5 bg-slate-500/20 text-slate-400 rounded-lg text-xs font-medium hover:bg-slate-500/30">Batal</button>
                                                </div>
                                            ) : (
                                                <span className="text-white text-sm font-medium">{cat.name}</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-400 text-xs font-medium">{cat.books_count} buku</span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            {editingId !== cat.id && (
                                                <div className="flex justify-end gap-2">
                                                    <button onClick={() => startEdit(cat)} className="p-2 rounded-lg text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 transition-all">
                                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487z" /></svg>
                                                    </button>
                                                    <button onClick={() => handleDelete(cat.id)} className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all">
                                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" /></svg>
                                                    </button>
                                                </div>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                                {categories.data?.length === 0 && (
                                    <tr><td colSpan={4} className="px-6 py-8 text-center text-slate-500 text-sm">Belum ada kategori</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {categories.last_page > 1 && (
                        <div className="flex justify-center gap-2 mt-4">
                            {categories.links.map((link, i) => (
                                <button key={i} disabled={!link.url} onClick={() => link.url && router.get(link.url, {}, { preserveScroll: true })} className={`px-3 py-1.5 rounded-lg text-sm ${link.active ? 'bg-blue-500/20 text-blue-400' : 'text-slate-400 hover:bg-white/[0.05]'} ${!link.url ? 'opacity-30 cursor-not-allowed' : ''}`} dangerouslySetInnerHTML={{ __html: link.label }} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </AdminLayout>
    );
}
