<?php

namespace App\Http\Controllers\Member;

use App\Http\Controllers\Controller;
use App\Models\Attendance;
use App\Models\Borrowing;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        $user->load($user->role === 'student' ? 'studentProfile' : 'staffProfile');

        $todayAttendance = Attendance::where('user_id', $user->id)
            ->whereDate('created_at', today())
            ->latest()
            ->first();

        $activeBorrowings = Borrowing::where('user_id', $user->id)
            ->whereIn('status', ['pending', 'active'])
            ->with('bookCopy.book')
            ->latest()
            ->get();

        $totalBorrowed = Borrowing::where('user_id', $user->id)
            ->where('status', 'active')
            ->count();

        return Inertia::render('Member/Dashboard', [
            'user' => $user,
            'todayAttendance' => $todayAttendance,
            'activeBorrowings' => $activeBorrowings,
            'totalBorrowed' => $totalBorrowed,
        ]);
    }
}
