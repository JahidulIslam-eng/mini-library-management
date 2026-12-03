<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use App\Models\BorrowRecord;
use App\Observers\BorrowRecordObserver;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        //
    }

    public function boot(): void
    {
        BorrowRecord::observe(BorrowRecordObserver::class);
    }
}

