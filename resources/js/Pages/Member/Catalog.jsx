import MemberLayout from '@/Layouts/MemberLayout';
import { Head, Link, router } from '@inertiajs/react';

export default function Catalog({ books, categories, filters, hasApprovedAttendance }) {
    const handleSearch = (e) => {
        router.get(route('member.catalog'), { ...filters, search: e.target.value }, { preserveState: true, replace: true });
    };

    const handleCategoryFilter = (id) => {
        router.get(route('member.catalog'), { ...filters, category_id: id || '' }, { preserveState: true, replace: true });
    };

    return (
        <MemberLayout title="Katalog Buku">
            <Head title="Katalog Buku" />

            {/* Attendance notice */}
            {!hasApprovedAttendance && (
                <div className="flex items-center gap-3 px-5 py-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 mb-6">
                    <svg className="w-5 h-5 text-amber-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126z" /></svg>
                    <div>
                        <p className="text-amber-400 text-sm font-medium">Presensi diperlukan</p>
                        <p className="text-amber-400/60 text-xs">Anda harus melakukan presensi terlebih dahulu dan disetujui admin untuk dapat meminjam buku.</p>
                    </div>
                    <Link href={route('member.attendance')} className="ml-auto px-4 py-2 bg-amber-500/20 text-amber-400 rounded-lg text-xs font-medium hover:bg-amber-500/30 transition-all flex-shrink-0">
                        Presensi
                    </Link>
                </div>
            )}

            {/* Search & filter */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                    <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg>
                    <input
                        type="text"
                        defaultValue={filters?.search}
                        onChange={handleSearch}
                        placeholder="Cari judul buku..."
                        className="w-full pl-11 pr-4 py-3 bg-white/[0.06] border border-white/[0.1] rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-all"
                    />
                </div>
                <div className="flex gap-2 flex-wrap">
                    <button
                        onClick={() => handleCategoryFilter('')}
                        className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${!filters?.category_id ? 'bg-violet-500/20 text-violet-400' : 'bg-white/[0.04] text-slate-400 hover:bg-white/[0.08]'}`}
                    >
                        Semua
                    </button>
                    {categories?.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => handleCategoryFilter(cat.id)}
                            className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${String(filters?.category_id) === String(cat.id) ? 'bg-violet-500/20 text-violet-400' : 'bg-white/[0.04] text-slate-400 hover:bg-white/[0.08]'}`}
                        >
                            {cat.name}
                        </button>
                    ))}
                </div>
            </div>

            {/* Books Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {books.data?.map((book) => (
                    <Link
                        key={book.id}
                        href={route('member.catalog.show', book.id)}
                        className="group rounded-2xl bg-white/[0.04] border border-white/[0.06] overflow-hidden hover:bg-white/[0.06] hover:border-violet-500/20 transition-all duration-300"
                    >
                        {/* Cover */}
                        <div className="aspect-[3/4] bg-gradient-to-br from-violet-500/5 to-purple-500/5 relative overflow-hidden">
                            {book.cover_path ? (
                                <img src={`/storage/${book.cover_path}`} alt={book.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            ) : (
                                <div className="flex items-center justify-center h-full">
                                    <svg className="w-16 h-16 text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={0.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
                                </div>
                            )}
                            {/* Stock badge */}
                            <div className="absolute top-3 right-3">
                                <span className={`px-2.5 py-1 rounded-lg text-xs font-bold backdrop-blur-md ${book.available_stock > 0 ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'}`}>
                                    {book.available_stock > 0 ? `${book.available_stock} tersedia` : 'Habis'}
                                </span>
                            </div>
                        </div>

                        {/* Info */}
                        <div className="p-4">
                            <p className="text-white font-medium text-sm line-clamp-2 group-hover:text-violet-300 transition-colors">{book.title}</p>
                            <p className="text-slate-500 text-xs mt-1">{book.author?.name}</p>
                            <div className="flex items-center gap-2 mt-2">
                                <span className="px-2 py-0.5 rounded-md bg-purple-500/10 text-purple-400 text-[10px] font-medium">{book.category?.name}</span>
                                {book.publication_year && <span className="text-slate-600 text-[10px]">{book.publication_year}</span>}
                            </div>
                        </div>
                    </Link>
                ))}
            </div>

            {books.data?.length === 0 && (
                <div className="flex flex-col items-center justify-center py-20 rounded-2xl bg-white/[0.04] border border-white/[0.06]">
                    <svg className="w-16 h-16 text-slate-700 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={0.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
                    <p className="text-slate-400 font-medium">Tidak ada buku ditemukan</p>
                </div>
            )}

            {/* Pagination */}
            {books.last_page > 1 && (
                <div className="flex justify-center gap-2 mt-8">
                    {books.links.map((link, i) => (
                        <button key={i} disabled={!link.url} onClick={() => link.url && router.get(link.url, {}, { preserveScroll: true })} className={`px-3 py-1.5 rounded-lg text-sm ${link.active ? 'bg-violet-500/20 text-violet-400' : 'text-slate-400 hover:bg-white/[0.05]'} ${!link.url ? 'opacity-30 cursor-not-allowed' : ''}`} dangerouslySetInnerHTML={{ __html: link.label }} />
                    ))}
                </div>
            )}
        </MemberLayout>
    );
}
