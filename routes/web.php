<?php

use App\Http\Controllers\EndpointController;
use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;

Route::inertia('/', 'welcome', [
    'canRegister' => Features::enabled(Features::registration()),
])->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    // Route::inertia('dashboard', 'dashboard')->name('dashboard');
    Route::get('/dashboard', [EndpointController::class, 'index'])->name('dashboard');

    // API အသစ်ထည့်မယ်
    Route::post('/endpoints', [EndpointController::class, 'store'])->name('endpoints.store');

    // API ကို ပြန်ဖျက်မယ်
    Route::delete('/endpoints/{endpoint}', [EndpointController::class, 'destroy'])->name('endpoints.destroy');
});

require __DIR__ . '/settings.php';
