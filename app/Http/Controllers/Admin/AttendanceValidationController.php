<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Attendance;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AttendanceValidationController extends Controller
{
    public function index()
    {
        $pendingAttendances = Attendance::with(['user.studentProfile', 'user.staffProfile'])
            ->where('status', 'pending')
            ->latest()
            ->paginate(10);

        return Inertia::render('Admin/AttendanceValidation', [
            'attendances' => $pendingAttendances,
        ]);
    }

    public function approve(Attendance $attendance)
    {
        $attendance->update(['status' => 'approved']);

        return back()->with('success', 'Presensi berhasil disetujui.');
    }

    public function decline(Attendance $attendance)
    {
        $attendance->update(['status' => 'declined']);

        return back()->with('success', 'Presensi ditolak.');
    }
}
