<?php

namespace App\Http\Controllers\Member;

use App\Http\Controllers\Controller;
use App\Models\Attendance;
use App\Models\Book;
use App\Models\Borrowing;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;
use Inertia\Inertia;

class CatalogController extends Controller
{
    public function index(Request $request)
    {
        $query = Book::with(['category', 'author', 'publisher'])
            ->withCount(['copies as available_stock' => function ($q) {
                $q->where('condition', 'good')->where('status', 'available');
            }]);

        if ($request->filled('search')) {
            $query->where('title', 'like', '%' . $request->search . '%');
        }

        if ($request->filled('category_id')) {
            $query->where('category_id', $request->category_id);
        }

        $books = $query->latest()->paginate(12)->withQueryString();
        $categories = Category::all();

        // Check if user has approved attendance for today
        $hasApprovedAttendance = Attendance::where('user_id', Auth::id())
            ->whereDate('created_at', today())
            ->where('status', 'approved')
            ->exists();

        return Inertia::render('Member/Catalog', [
            'books' => $books,
            'categories' => $categories,
            'filters' => $request->only(['search', 'category_id']),
            'hasApprovedAttendance' => $hasApprovedAttendance,
        ]);
    }

    public function show(Book $book)
    {
        $book->load(['category', 'author', 'publisher']);
        $book->loadCount(['copies as available_stock' => function ($q) {
            $q->where('condition', 'good')->where('status', 'available');
        }]);

        $hasApprovedAttendance = Attendance::where('user_id', Auth::id())
            ->whereDate('created_at', today())
            ->where('status', 'approved')
            ->exists();

        // Check if user already has a pending borrowing
        $hasPendingBorrowing = Borrowing::where('user_id', Auth::id())
            ->where('status', 'pending')
            ->exists();

        return Inertia::render('Member/CatalogDetail', [
            'book' => $book,
            'hasApprovedAttendance' => $hasApprovedAttendance,
            'hasPendingBorrowing' => $hasPendingBorrowing,
        ]);
    }

    public function borrow(Book $book)
    {
        $user = Auth::user();

        // Validate attendance
        $hasApproved = Attendance::where('user_id', $user->id)
            ->whereDate('created_at', today())
            ->where('status', 'approved')
            ->exists();

        if (!$hasApproved) {
            return back()->withErrors(['borrow' => 'Anda harus memiliki presensi yang disetujui hari ini.']);
        }

        // Check pending borrowings
        $hasPending = Borrowing::where('user_id', $user->id)
            ->where('status', 'pending')
            ->exists();

        if ($hasPending) {
            return back()->withErrors(['borrow' => 'Anda masih memiliki peminjaman pending.']);
        }

        // Check available copies
        $availableCopy = $book->copies()
            ->where('condition', 'good')
            ->where('status', 'available')
            ->exists();

        if (!$availableCopy) {
            return back()->withErrors(['borrow' => 'Tidak ada salinan buku yang tersedia.']);
        }

        // Generate unique transaction code
        $transactionCode = 'TRX-' . strtoupper(Str::random(6));
        while (Borrowing::where('transaction_code', $transactionCode)->exists()) {
            $transactionCode = 'TRX-' . strtoupper(Str::random(6));
        }

        $borrowing = Borrowing::create([
            'user_id' => $user->id,
            'transaction_code' => $transactionCode,
            'status' => 'pending',
            'expired_at' => now()->addMinutes(10),
        ]);

        return back()->with('success', 'Peminjaman berhasil dibuat! Kode transaksi: ' . $transactionCode);
    }
}
