<?php

use Illuminate\Support\Facades\Schedule;
use App\Models\Borrowing;

// Expire pending borrowings that have passed their expired_at timestamp
Schedule::call(function () {
    Borrowing::where('status', 'pending')
        ->where('expired_at', '<', now())
        ->update(['status' => 'expired']);
})->everyMinute()->name('expire-pending-borrowings');
