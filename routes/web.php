<?php

use App\Http\Controllers\Admin\AttendanceValidationController;
use App\Http\Controllers\Admin\BookController;
use App\Http\Controllers\Admin\BorrowingController;
use App\Http\Controllers\Admin\CategoryController;
use App\Http\Controllers\Admin\DashboardController as AdminDashboardController;
use App\Http\Controllers\Admin\ReportController;
use App\Http\Controllers\Member\AttendanceController;
use App\Http\Controllers\Member\CatalogController;
use App\Http\Controllers\Member\DashboardController as MemberDashboardController;
use App\Http\Controllers\ProfileController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome');
});

// Member routes (student & staff)
Route::middleware(['auth', 'role:student,staff'])->prefix('member')->group(function () {
    Route::get('/dashboard', [MemberDashboardController::class, 'index'])->name('member.dashboard');
    Route::get('/attendance', [AttendanceController::class, 'index'])->name('member.attendance');
    Route::post('/attendance', [AttendanceController::class, 'store'])->name('member.attendance.store');
    Route::get('/catalog', [CatalogController::class, 'index'])->name('member.catalog');
    Route::get('/catalog/{book}', [CatalogController::class, 'show'])->name('member.catalog.show');
    Route::post('/catalog/{book}/borrow', [CatalogController::class, 'borrow'])->name('member.catalog.borrow');
});

// Admin routes
Route::middleware(['auth', 'role:admin'])->prefix('petugas')->group(function () {
    Route::get('/dashboard', [AdminDashboardController::class, 'index'])->name('admin.dashboard');

    // Attendance Validation
    Route::get('/attendances', [AttendanceValidationController::class, 'index'])->name('admin.attendances');
    Route::patch('/attendances/{attendance}/approve', [AttendanceValidationController::class, 'approve'])->name('admin.attendances.approve');
    Route::patch('/attendances/{attendance}/decline', [AttendanceValidationController::class, 'decline'])->name('admin.attendances.decline');

    // Categories
    Route::get('/categories', [CategoryController::class, 'index'])->name('admin.categories.index');
    Route::post('/categories', [CategoryController::class, 'store'])->name('admin.categories.store');
    Route::put('/categories/{category}', [CategoryController::class, 'update'])->name('admin.categories.update');
    Route::delete('/categories/{category}', [CategoryController::class, 'destroy'])->name('admin.categories.destroy');

    // Books
    Route::get('/books', [BookController::class, 'index'])->name('admin.books.index');
    Route::get('/books/create', [BookController::class, 'create'])->name('admin.books.create');
    Route::post('/books', [BookController::class, 'store'])->name('admin.books.store');
    Route::get('/books/{book}/edit', [BookController::class, 'edit'])->name('admin.books.edit');
    Route::put('/books/{book}', [BookController::class, 'update'])->name('admin.books.update');
    Route::delete('/books/{book}', [BookController::class, 'destroy'])->name('admin.books.destroy');

    // Borrowings
    Route::get('/borrowings', [BorrowingController::class, 'index'])->name('admin.borrowings.index');
    Route::get('/borrowings/confirm', [BorrowingController::class, 'confirm'])->name('admin.borrowings.confirm');
    Route::post('/borrowings/search', [BorrowingController::class, 'search'])->name('admin.borrowings.search');
    Route::post('/borrowings/process', [BorrowingController::class, 'process'])->name('admin.borrowings.process');
    Route::patch('/borrowings/{borrowing}/return', [BorrowingController::class, 'returnBook'])->name('admin.borrowings.return');

    // Reports
    Route::get('/reports', [ReportController::class, 'index'])->name('admin.reports');
});

// Profile routes
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
