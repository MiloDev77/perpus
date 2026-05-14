<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Attendance;
use App\Models\Book;
use App\Models\Borrowing;
use App\Models\User;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $stats = [
            'totalBooks' => Book::count(),
            'totalMembers' => User::whereIn('role', ['student', 'staff'])->count(),
            'activeBorrowings' => Borrowing::where('status', 'active')->count(),
            'pendingAttendances' => Attendance::where('status', 'pending')->count(),
            'pendingBorrowings' => Borrowing::where('status', 'pending')->count(),
        ];

        $recentBorrowings = Borrowing::with(['user.studentProfile', 'user.staffProfile', 'bookCopy.book'])
            ->latest()
            ->limit(5)
            ->get();

        return Inertia::render('Admin/Dashboard', [
            'stats' => $stats,
            'recentBorrowings' => $recentBorrowings,
        ]);
    }
}
