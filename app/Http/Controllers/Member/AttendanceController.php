<?php

namespace App\Http\Controllers\Member;

use App\Http\Controllers\Controller;
use App\Models\Attendance;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class AttendanceController extends Controller
{
    public function index()
    {
        $attendances = Attendance::where('user_id', Auth::id())
            ->latest()
            ->paginate(10);

        $todayAttendance = Attendance::where('user_id', Auth::id())
            ->whereDate('created_at', today())
            ->latest()
            ->first();

        return Inertia::render('Member/Attendance', [
            'attendances' => $attendances,
            'todayAttendance' => $todayAttendance,
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'photo' => 'required|string',
            'latitude' => 'required|numeric',
            'longitude' => 'required|numeric',
        ]);

        // Check if already submitted today
        $existing = Attendance::where('user_id', Auth::id())
            ->whereDate('created_at', today())
            ->first();

        if ($existing) {
            return back()->withErrors(['photo' => 'Anda sudah melakukan presensi hari ini.']);
        }

        // Decode base64 image and store
        $imageData = $request->input('photo');
        $image = str_replace('data:image/jpeg;base64,', '', $imageData);
        $image = str_replace('data:image/png;base64,', '', $image);
        $image = str_replace(' ', '+', $image);
        $imageName = 'attendances/' . Auth::id() . '_' . time() . '.jpg';
        Storage::disk('public')->put($imageName, base64_decode($image));

        Attendance::create([
            'user_id' => Auth::id(),
            'photo_path' => $imageName,
            'latitude' => $request->latitude,
            'longitude' => $request->longitude,
            'status' => 'pending',
        ]);

        return back()->with('success', 'Presensi berhasil dikirim! Menunggu verifikasi admin.');
    }
}
