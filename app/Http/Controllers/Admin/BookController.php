<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Author;
use App\Models\Book;
use App\Models\BookCopy;
use App\Models\Category;
use App\Models\Publisher;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class BookController extends Controller
{
    public function index(Request $request)
    {
        $query = Book::with(['category', 'author', 'publisher'])
            ->withCount('copies')
            ->withCount(['copies as available_stock' => function ($q) {
                $q->where('condition', 'good')->where('status', 'available');
            }]);

        if ($request->filled('search')) {
            $query->where('title', 'like', '%' . $request->search . '%');
        }

        $books = $query->latest()->paginate(10)->withQueryString();

        return Inertia::render('Admin/Books/Index', [
            'books' => $books,
            'filters' => $request->only(['search']),
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Books/Create', [
            'categories' => Category::all(),
            'authors' => Author::all(),
            'publishers' => Publisher::all(),
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'category_id' => 'required|exists:categories,id',
            'author_name' => 'required|string|max:255',
            'publisher_name' => 'required|string|max:255',
            'publication_year' => 'nullable|integer|min:1900|max:' . date('Y'),
            'synopsis' => 'nullable|string',
            'cover' => 'nullable|image|max:2048',
            'book_codes' => 'required|array|min:1',
            'book_codes.*' => 'required|string|distinct|unique:book_copies,book_code',
        ]);

        DB::transaction(function () use ($request) {
            // Find or create author
            $author = Author::firstOrCreate(['name' => $request->author_name]);

            // Find or create publisher
            $publisher = Publisher::firstOrCreate(['name' => $request->publisher_name]);

            // Handle cover upload
            $coverPath = null;
            if ($request->hasFile('cover')) {
                $coverPath = $request->file('cover')->store('covers', 'public');
            }

            // Create book
            $book = Book::create([
                'title' => $request->title,
                'category_id' => $request->category_id,
                'author_id' => $author->id,
                'publisher_id' => $publisher->id,
                'publication_year' => $request->publication_year,
                'synopsis' => $request->synopsis,
                'cover_path' => $coverPath,
            ]);

            // Create book copies
            foreach ($request->book_codes as $code) {
                BookCopy::create([
                    'book_id' => $book->id,
                    'book_code' => $code,
                    'condition' => 'good',
                    'status' => 'available',
                ]);
            }
        });

        return redirect()->route('admin.books.index')->with('success', 'Buku berhasil ditambahkan!');
    }

    public function edit(Book $book)
    {
        $book->load(['copies', 'category', 'author', 'publisher']);

        return Inertia::render('Admin/Books/Edit', [
            'book' => $book,
            'categories' => Category::all(),
            'authors' => Author::all(),
            'publishers' => Publisher::all(),
        ]);
    }

    public function update(Request $request, Book $book)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'category_id' => 'required|exists:categories,id',
            'author_name' => 'required|string|max:255',
            'publisher_name' => 'required|string|max:255',
            'publication_year' => 'nullable|integer|min:1900|max:' . date('Y'),
            'synopsis' => 'nullable|string',
            'cover' => 'nullable|image|max:2048',
        ]);

        $author = Author::firstOrCreate(['name' => $request->author_name]);
        $publisher = Publisher::firstOrCreate(['name' => $request->publisher_name]);

        $data = [
            'title' => $request->title,
            'category_id' => $request->category_id,
            'author_id' => $author->id,
            'publisher_id' => $publisher->id,
            'publication_year' => $request->publication_year,
            'synopsis' => $request->synopsis,
        ];

        if ($request->hasFile('cover')) {
            if ($book->cover_path) {
                Storage::disk('public')->delete($book->cover_path);
            }
            $data['cover_path'] = $request->file('cover')->store('covers', 'public');
        }

        $book->update($data);

        return redirect()->route('admin.books.index')->with('success', 'Buku berhasil diperbarui!');
    }

    public function destroy(Book $book)
    {
        if ($book->cover_path) {
            Storage::disk('public')->delete($book->cover_path);
        }
        $book->delete();

        return back()->with('success', 'Buku berhasil dihapus!');
    }
}
