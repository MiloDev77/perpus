import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';
import { useState, useRef, useEffect } from 'react';

function CreatableSelect({ label, options, value, onChange, placeholder }) {
    const [query, setQuery] = useState(value || '');
    const [open, setOpen] = useState(false);
    const ref = useRef(null);
    const filtered = options.filter(o => o.name.toLowerCase().includes(query.toLowerCase()));

    useEffect(() => {
        const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    useEffect(() => { setQuery(value || ''); }, [value]);

    return (
        <div ref={ref} className="relative">
            <label className="block text-sm font-medium text-blue-200/80 mb-2">{label}</label>
            <input type="text" value={query} onChange={(e) => { setQuery(e.target.value); onChange(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)} placeholder={placeholder} className="w-full px-4 py-3 bg-white/[0.06] border border-white/[0.1] rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all" />
            {open && query && (
                <div className="absolute z-20 w-full mt-1 bg-slate-800 border border-white/10 rounded-xl shadow-2xl max-h-48 overflow-y-auto">
                    {filtered.map((o) => (
                        <button key={o.id} type="button" onClick={() => { setQuery(o.name); onChange(o.name); setOpen(false); }} className="w-full text-left px-4 py-2.5 text-sm text-slate-200 hover:bg-white/[0.06] transition-colors">{o.name}</button>
                    ))}
                    {filtered.length === 0 && (
                        <div className="px-4 py-2.5 text-sm text-emerald-400 flex items-center gap-2">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
                            Buat baru: "{query}"
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export default function BooksEdit({ book, categories, authors, publishers }) {
    const { data, setData, post, processing, errors } = useForm({
        _method: 'PUT',
        title: book.title || '',
        category_id: book.category_id || '',
        author_name: book.author?.name || '',
        publisher_name: book.publisher?.name || '',
        publication_year: book.publication_year || '',
        synopsis: book.synopsis || '',
        cover: null,
    });

    const [preview, setPreview] = useState(book.cover_path ? `/storage/${book.cover_path}` : null);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        setData('cover', file);
        if (file) {
            const reader = new FileReader();
            reader.onload = (ev) => setPreview(ev.target.result);
            reader.readAsDataURL(file);
        }
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.books.update', book.id), { forceFormData: true });
    };

    return (
        <AdminLayout title="Edit Buku">
            <Head title="Edit Buku" />

            <form onSubmit={submit} className="max-w-4xl">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 space-y-6">
                        <div className="rounded-2xl bg-white/[0.04] border border-white/[0.06] p-6 space-y-5">
                            <h3 className="text-white font-semibold">Informasi Buku</h3>

                            <div>
                                <label className="block text-sm font-medium text-blue-200/80 mb-2">Judul</label>
                                <input type="text" value={data.title} onChange={(e) => setData('title', e.target.value)} className="w-full px-4 py-3 bg-white/[0.06] border border-white/[0.1] rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all" />
                                {errors.title && <p className="text-red-400 text-xs mt-2">{errors.title}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-blue-200/80 mb-2">Kategori</label>
                                <select value={data.category_id} onChange={(e) => setData('category_id', e.target.value)} className="w-full px-4 py-3 bg-white/[0.06] border border-white/[0.1] rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all [&>option]:bg-slate-800">
                                    <option value="">Pilih kategori...</option>
                                    {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                                </select>
                                {errors.category_id && <p className="text-red-400 text-xs mt-2">{errors.category_id}</p>}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <CreatableSelect label="Penulis" options={authors} value={data.author_name} onChange={(v) => setData('author_name', v)} placeholder="Ketik atau pilih..." />
                                <CreatableSelect label="Penerbit" options={publishers} value={data.publisher_name} onChange={(v) => setData('publisher_name', v)} placeholder="Ketik atau pilih..." />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-blue-200/80 mb-2">Tahun Terbit</label>
                                <input type="number" value={data.publication_year} onChange={(e) => setData('publication_year', e.target.value)} min="1900" max={new Date().getFullYear()} className="w-full px-4 py-3 bg-white/[0.06] border border-white/[0.1] rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all" />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-blue-200/80 mb-2">Sinopsis</label>
                                <textarea value={data.synopsis} onChange={(e) => setData('synopsis', e.target.value)} rows={4} className="w-full px-4 py-3 bg-white/[0.06] border border-white/[0.1] rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all resize-none" />
                            </div>
                        </div>

                        {/* Existing copies display */}
                        {book.copies && book.copies.length > 0 && (
                            <div className="rounded-2xl bg-white/[0.04] border border-white/[0.06] p-6">
                                <h3 className="text-white font-semibold mb-4">Eksemplar Buku</h3>
                                <div className="space-y-2">
                                    {book.copies.map((copy) => (
                                        <div key={copy.id} className="flex items-center gap-3 px-4 py-3 bg-white/[0.03] rounded-xl">
                                            <span className="font-mono text-blue-400 text-sm">{copy.book_code}</span>
                                            <span className={`px-2 py-0.5 rounded-md text-xs font-medium ${copy.condition === 'good' ? 'bg-emerald-500/15 text-emerald-400' : 'bg-red-500/15 text-red-400'}`}>{copy.condition}</span>
                                            <span className={`px-2 py-0.5 rounded-md text-xs font-medium ${copy.status === 'available' ? 'bg-blue-500/15 text-blue-400' : 'bg-amber-500/15 text-amber-400'}`}>{copy.status}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="space-y-6">
                        <div className="rounded-2xl bg-white/[0.04] border border-white/[0.06] p-6">
                            <h3 className="text-white font-semibold mb-4">Cover</h3>
                            <div onClick={() => document.getElementById('cover-edit').click()} className="aspect-[3/4] rounded-xl border-2 border-dashed border-white/[0.1] flex items-center justify-center cursor-pointer hover:border-blue-500/30 hover:bg-blue-500/5 transition-all overflow-hidden">
                                {preview ? (
                                    <img src={preview} alt="Cover" className="w-full h-full object-cover" />
                                ) : (
                                    <div className="text-center p-4">
                                        <svg className="w-10 h-10 mx-auto text-slate-600 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M18 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75z" /></svg>
                                        <p className="text-slate-500 text-xs">Klik untuk upload</p>
                                    </div>
                                )}
                            </div>
                            <input id="cover-edit" type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                        </div>

                        <button type="submit" disabled={processing} className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl shadow-lg shadow-blue-600/20 hover:from-blue-500 hover:to-indigo-500 transition-all disabled:opacity-50">
                            {processing ? 'Menyimpan...' : 'Perbarui Buku'}
                        </button>
                    </div>
                </div>
            </form>
        </AdminLayout>
    );
}
