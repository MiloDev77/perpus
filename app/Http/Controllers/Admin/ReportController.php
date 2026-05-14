<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Attendance;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ReportController extends Controller
{
    public function index(Request $request)
    {
        $query = Attendance::with(['user.studentProfile', 'user.staffProfile']);

        if ($request->filled('type')) {
            $query->whereHas('user', function ($q) use ($request) {
                $q->where('role', $request->type);
            });
        }

        if ($request->filled('grade')) {
            $query->whereHas('user.studentProfile', function ($q) use ($request) {
                $q->where('grade', $request->grade);
            });
        }

        if ($request->filled('major')) {
            $query->whereHas('user.studentProfile', function ($q) use ($request) {
                $q->where('major', $request->major);
            });
        }

        if ($request->filled('date_from')) {
            $query->whereDate('created_at', '>=', $request->date_from);
        }

        if ($request->filled('date_to')) {
            $query->whereDate('created_at', '<=', $request->date_to);
        }

        $attendances = $query->latest()->paginate(15)->withQueryString();

        // Get distinct majors for cascading dropdown
        $majors = \App\Models\StudentProfile::select('major')
            ->distinct()
            ->orderBy('major')
            ->pluck('major');

        return Inertia::render('Admin/Reports', [
            'attendances' => $attendances,
            'filters' => $request->only(['type', 'grade', 'major', 'date_from', 'date_to']),
            'majors' => $majors,
        ]);
    }
}
