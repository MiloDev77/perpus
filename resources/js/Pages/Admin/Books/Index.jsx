import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router } from '@inertiajs/react';

export default function BooksIndex({ books, filters }) {
    const handleSearch = (e) => {
        router.get(route('admin.books.index'), { search: e.target.value }, { preserveState: true, replace: true });
    };

    const handleDelete = (id) => {
        if (confirm('Yakin ingin menghapus buku ini?')) {
            router.delete(route('admin.books.destroy', id));
        }
    };

    return (
        <AdminLayout title="Manajemen Buku">
            <Head title="Buku" />

            {/* Header actions */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                    <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg>
                    <input
                        type="text"
                        defaultValue={filters?.search}
                        onChange={handleSearch}
                        placeholder="Cari judul buku..."
                        className="w-full pl-11 pr-4 py-3 bg-white/[0.06] border border-white/[0.1] rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                    />
                </div>
                <Link
                    href={route('admin.books.create')}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium rounded-xl shadow-lg shadow-blue-600/20 hover:from-blue-500 hover:to-indigo-500 transition-all"
                >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
                    Tambah Buku
                </Link>
            </div>

            {/* Books Table */}
            <div className="rounded-2xl bg-white/[0.04] border border-white/[0.06] overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="text-left text-xs text-slate-500 uppercase tracking-wider border-b border-white/[0.06]">
                                <th className="px-6 py-4 font-medium">Buku</th>
                                <th className="px-6 py-4 font-medium">Kategori</th>
                                <th className="px-6 py-4 font-medium">Penulis</th>
                                <th className="px-6 py-4 font-medium">Penerbit</th>
                                <th className="px-6 py-4 font-medium text-center">Eksemplar</th>
                                <th className="px-6 py-4 font-medium text-center">Tersedia</th>
                                <th className="px-6 py-4 font-medium text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/[0.04]">
                            {books.data?.map((book) => (
                                <tr key={book.id} className="hover:bg-white/[0.02] transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-14 rounded-lg bg-gradient-to-br from-blue-500/20 to-indigo-500/20 border border-white/[0.06] flex items-center justify-center flex-shrink-0 overflow-hidden">
                                                {book.cover_path ? (
                                                    <img src={`/storage/${book.cover_path}`} alt="" className="w-full h-full object-cover" />
                                                ) : (
                                                    <svg className="w-5 h-5 text-blue-400/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
                                                )}
                                            </div>
                                            <div>
                                                <p className="text-white text-sm font-medium">{book.title}</p>
                                                <p className="text-slate-500 text-xs">{book.publication_year || '-'}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4"><span className="px-2.5 py-1 rounded-lg bg-purple-500/10 text-purple-400 text-xs font-medium">{book.category?.name}</span></td>
                                    <td className="px-6 py-4 text-slate-300 text-sm">{book.author?.name}</td>
                                    <td className="px-6 py-4 text-slate-400 text-sm">{book.publisher?.name}</td>
                                    <td className="px-6 py-4 text-center text-slate-300 text-sm">{book.copies_count}</td>
                                    <td className="px-6 py-4 text-center">
                                        <span className={`px-2.5 py-1 rounded-lg text-xs font-medium ${book.available_stock > 0 ? 'bg-emerald-500/15 text-emerald-400' : 'bg-red-500/15 text-red-400'}`}>
                                            {book.available_stock}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end gap-2">
                                            <Link href={route('admin.books.edit', book.id)} className="p-2 rounded-lg text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 transition-all">
                                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487z" /></svg>
                                            </Link>
                                            <button onClick={() => handleDelete(book.id)} className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all">
                                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" /></svg>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {books.data?.length === 0 && (
                                <tr><td colSpan={7} className="px-6 py-12 text-center text-slate-500 text-sm">Belum ada buku</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {books.last_page > 1 && (
                <div className="flex justify-center gap-2 mt-6">
                    {books.links.map((link, i) => (
                        <button key={i} disabled={!link.url} onClick={() => link.url && router.get(link.url, {}, { preserveScroll: true })} className={`px-3 py-1.5 rounded-lg text-sm ${link.active ? 'bg-blue-500/20 text-blue-400' : 'text-slate-400 hover:bg-white/[0.05]'} ${!link.url ? 'opacity-30 cursor-not-allowed' : ''}`} dangerouslySetInnerHTML={{ __html: link.label }} />
                    ))}
                </div>
            )}
        </AdminLayout>
    );
}
