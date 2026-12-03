<?php

use Illuminate\Support\Facades\Route;

use App\Http\Controllers\BookController;
use App\Http\Controllers\MemberController;
use App\Http\Controllers\BorrowController;
use App\Http\Controllers\AuthController;
use Illuminate\Http\Request;
use App\Http\Controllers\DashboardController;


// Authentication
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::middleware('auth:sanctum')->group(function () {

Route::get('/user', function (Request $request) {
    return response()->json([
        'id' => $request->user()->id,
        'name' => $request->user()->name,
        'email' => $request->user()->email,
    ]);
});


Route::post('/logout', [AuthController::class, 'logout']);
Route::get('/dashboard/stats', [DashboardController::class, 'stats']);
Route::get('/dashboard/recent-borrow-records', [
    BorrowController::class,
    'recent'
]);
// Book Management
Route::get('/books/search', [BookController::class, 'search']);
Route::apiResource('books', BookController::class);

// Member Management
Route::get('/members/search', [MemberController::class, 'search']);
Route::apiResource('members', MemberController::class);

// Borrow and Return
Route::get('/borrow-records', [BorrowController::class, 'index']);

Route::post('/borrow-records', [BorrowController::class, 'store']);
Route::put('/borrow-records/{borrowRecord}', [BorrowController::class, 'update']);
Route::post(
    '/borrow-records/{borrowRecord}/return',
    [BorrowController::class, 'returnBook']
);
Route::delete('/borrow-records/{borrowRecord}', [BorrowController::class, 'destroy']);



});