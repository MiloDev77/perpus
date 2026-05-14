import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm, router } from '@inertiajs/react';
import { useState, useRef, useEffect } from 'react';

// Creatable select component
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

    return (
        <div ref={ref} className="relative">
            <label className="block text-sm font-medium text-blue-200/80 mb-2">{label}</label>
            <input
                type="text"
                value={query}
                onChange={(e) => { setQuery(e.target.value); onChange(e.target.value); setOpen(true); }}
                onFocus={() => setOpen(true)}
                placeholder={placeholder}
                className="w-full px-4 py-3 bg-white/[0.06] border border-white/[0.1] rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
            />
            {open && query && (
                <div className="absolute z-20 w-full mt-1 bg-slate-800 border border-white/10 rounded-xl shadow-2xl max-h-48 overflow-y-auto">
                    {filtered.map((o) => (
                        <button key={o.id} type="button" onClick={() => { setQuery(o.name); onChange(o.name); setOpen(false); }} className="w-full text-left px-4 py-2.5 text-sm text-slate-200 hover:bg-white/[0.06] transition-colors">
                            {o.name}
                        </button>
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

export default function BooksCreate({ categories, authors, publishers }) {
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        category_id: '',
        author_name: '',
        publisher_name: '',
        publication_year: '',
        synopsis: '',
        cover: null,
        book_codes: [''],
    });

    const [preview, setPreview] = useState(null);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        setData('cover', file);
        if (file) {
            const reader = new FileReader();
            reader.onload = (ev) => setPreview(ev.target.result);
            reader.readAsDataURL(file);
        }
    };

    const addBookCode = () => setData('book_codes', [...data.book_codes, '']);

    const removeBookCode = (index) => {
        if (data.book_codes.length > 1) {
            setData('book_codes', data.book_codes.filter((_, i) => i !== index));
        }
    };

    const updateBookCode = (index, value) => {
        const updated = [...data.book_codes];
        updated[index] = value;
        setData('book_codes', updated);
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.books.store'), {
            forceFormData: true,
        });
    };

    return (
        <AdminLayout title="Tambah Buku">
            <Head title="Tambah Buku" />

            <form onSubmit={submit} className="max-w-4xl">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Main Info */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="rounded-2xl bg-white/[0.04] border border-white/[0.06] p-6 space-y-5">
                            <h3 className="text-white font-semibold flex items-center gap-2">
                                <svg className="w-5 h-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" /></svg>
                                Informasi Buku
                            </h3>

                            <div>
                                <label className="block text-sm font-medium text-blue-200/80 mb-2">Judul Buku</label>
                                <input type="text" value={data.title} onChange={(e) => setData('title', e.target.value)} placeholder="Masukkan judul buku..." className="w-full px-4 py-3 bg-white/[0.06] border border-white/[0.1] rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all" />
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
                                <CreatableSelect label="Penulis" options={authors} value={data.author_name} onChange={(v) => setData('author_name', v)} placeholder="Ketik atau pilih penulis..." />
                                <CreatableSelect label="Penerbit" options={publishers} value={data.publisher_name} onChange={(v) => setData('publisher_name', v)} placeholder="Ketik atau pilih penerbit..." />
                            </div>
                            {errors.author_name && <p className="text-red-400 text-xs">{errors.author_name}</p>}
                            {errors.publisher_name && <p className="text-red-400 text-xs">{errors.publisher_name}</p>}

                            <div>
                                <label className="block text-sm font-medium text-blue-200/80 mb-2">Tahun Terbit</label>
                                <input type="number" value={data.publication_year} onChange={(e) => setData('publication_year', e.target.value)} placeholder="2024" min="1900" max={new Date().getFullYear()} className="w-full px-4 py-3 bg-white/[0.06] border border-white/[0.1] rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all" />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-blue-200/80 mb-2">Sinopsis</label>
                                <textarea value={data.synopsis} onChange={(e) => setData('synopsis', e.target.value)} rows={4} placeholder="Deskripsi singkat tentang buku..." className="w-full px-4 py-3 bg-white/[0.06] border border-white/[0.1] rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all resize-none" />
                            </div>
                        </div>

                        {/* Book Codes */}
                        <div className="rounded-2xl bg-white/[0.04] border border-white/[0.06] p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-white font-semibold flex items-center gap-2">
                                    <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 013.75 9.375v-4.5z" /></svg>
                                    Kode Eksemplar (Barcode)
                                </h3>
                                <button type="button" onClick={addBookCode} className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/15 text-emerald-400 rounded-lg text-xs font-medium hover:bg-emerald-500/25 transition-all">
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
                                    Tambah
                                </button>
                            </div>
                            <div className="space-y-3">
                                {data.book_codes.map((code, index) => (
                                    <div key={index} className="flex gap-2">
                                        <div className="flex items-center justify-center w-10 text-slate-500 text-sm font-medium">{index + 1}</div>
                                        <input
                                            type="text"
                                            value={code}
                                            onChange={(e) => updateBookCode(index, e.target.value)}
                                            placeholder="Scan atau masukkan kode barcode..."
                                            className="flex-1 px-4 py-3 bg-white/[0.06] border border-white/[0.1] rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all font-mono"
                                        />
                                        {data.book_codes.length > 1 && (
                                            <button type="button" onClick={() => removeBookCode(index)} className="p-3 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all">
                                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>
                            {errors.book_codes && <p className="text-red-400 text-xs mt-2">{errors.book_codes}</p>}
                            {Object.keys(errors).filter(k => k.startsWith('book_codes.')).map(k => (
                                <p key={k} className="text-red-400 text-xs mt-1">{errors[k]}</p>
                            ))}
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Cover Upload */}
                        <div className="rounded-2xl bg-white/[0.04] border border-white/[0.06] p-6">
                            <h3 className="text-white font-semibold mb-4">Cover Buku</h3>
                            <div
                                onClick={() => document.getElementById('cover-input').click()}
                                className="aspect-[3/4] rounded-xl border-2 border-dashed border-white/[0.1] flex items-center justify-center cursor-pointer hover:border-blue-500/30 hover:bg-blue-500/5 transition-all overflow-hidden"
                            >
                                {preview ? (
                                    <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                                ) : (
                                    <div className="text-center p-4">
                                        <svg className="w-10 h-10 mx-auto text-slate-600 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M18 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75z" /></svg>
                                        <p className="text-slate-500 text-xs">Klik untuk upload</p>
                                        <p className="text-slate-600 text-xs">Max 2MB</p>
                                    </div>
                                )}
                            </div>
                            <input id="cover-input" type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                            {errors.cover && <p className="text-red-400 text-xs mt-2">{errors.cover}</p>}
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl shadow-lg shadow-blue-600/20 hover:from-blue-500 hover:to-indigo-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {processing ? (
                                <span className="flex items-center justify-center gap-2">
                                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>
                                    Menyimpan...
                                </span>
                            ) : 'Simpan Buku'}
                        </button>
                    </div>
                </div>
            </form>
        </AdminLayout>
    );
}
