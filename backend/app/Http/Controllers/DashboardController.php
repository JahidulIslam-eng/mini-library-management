<?php

namespace App\Http\Controllers;

use App\Models\Book;
use App\Models\Member;
use App\Models\BorrowRecord;

class DashboardController extends Controller
{
    public function stats()
    {
        return response()->json([
            'total_books' => Book::count(),

            'total_members' => Member::count(),

            'borrowed_books' => BorrowRecord::where(
                'status',
                'borrowed'
            )->count(),

            'available_books' => Book::sum('quantity'),
        ]);
    }
}