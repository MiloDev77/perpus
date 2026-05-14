<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\BookCopy;
use App\Models\Borrowing;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class BorrowingController extends Controller
{
    public function index()
    {
        $borrowings = Borrowing::with(['user.studentProfile', 'user.staffProfile', 'bookCopy.book', 'admin'])
            ->latest()
            ->paginate(15);

        return Inertia::render('Admin/Borrowings/Index', [
            'borrowings' => $borrowings,
        ]);
    }

    public function confirm()
    {
        return Inertia::render('Admin/Borrowings/Confirm');
    }

    public function search(Request $request)
    {
        $request->validate([
            'transaction_code' => 'required|string',
        ]);

        $borrowing = Borrowing::with(['user.studentProfile', 'user.staffProfile'])
            ->where('transaction_code', $request->transaction_code)
            ->where('status', 'pending')
            ->where('expired_at', '>', now())
            ->first();

        if (!$borrowing) {
            return back()->withErrors(['transaction_code' => 'Transaksi tidak ditemukan, sudah diproses, atau sudah kedaluwarsa.']);
        }

        return Inertia::render('Admin/Borrowings/Confirm', [
            'borrowing' => $borrowing->load(['user.studentProfile', 'user.staffProfile']),
        ]);
    }

    public function process(Request $request)
    {
        $request->validate([
            'borrowing_id' => 'required|exists:borrowings,id',
            'book_code' => 'required|string|exists:book_copies,book_code',
        ]);

        $borrowing = Borrowing::findOrFail($request->borrowing_id);

        if ($borrowing->status !== 'pending') {
            return back()->withErrors(['book_code' => 'Peminjaman ini sudah diproses.']);
        }

        if ($borrowing->expired_at < now()) {
            $borrowing->update(['status' => 'expired']);
            return back()->withErrors(['book_code' => 'Transaksi sudah kedaluwarsa.']);
        }

        $bookCopy = BookCopy::where('book_code', $request->book_code)
            ->where('status', 'available')
            ->where('condition', 'good')
            ->first();

        if (!$bookCopy) {
            return back()->withErrors(['book_code' => 'Buku dengan kode ini tidak tersedia atau rusak.']);
        }

        DB::transaction(function () use ($borrowing, $bookCopy) {
            $borrowing->update([
                'book_copy_id' => $bookCopy->id,
                'admin_id' => Auth::id(),
                'borrow_date' => now()->toDateString(),
                'due_date' => now()->addDays(7)->toDateString(),
                'status' => 'active',
            ]);

            $bookCopy->update(['status' => 'borrowed']);
        });

        return redirect()->route('admin.borrowings.index')->with('success', 'Peminjaman berhasil dikonfirmasi!');
    }

    public function returnBook(Borrowing $borrowing)
    {
        if ($borrowing->status !== 'active') {
            return back()->withErrors(['error' => 'Peminjaman ini tidak aktif.']);
        }

        DB::transaction(function () use ($borrowing) {
            $borrowing->update(['status' => 'returned']);
            if ($borrowing->bookCopy) {
                $borrowing->bookCopy->update(['status' => 'available']);
            }
        });

        return back()->with('success', 'Buku berhasil dikembalikan!');
    }
}
