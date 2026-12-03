<?php

namespace App\Services;

use App\Models\Book;
use App\Models\BorrowRecord;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class BorrowService
{
    // Issue a book
    public function issueBook(array $data): BorrowRecord
    {
        return DB::transaction(function () use ($data) {

            $book = Book::whereKey($data['book_id'])
                ->lockForUpdate()
                ->firstOrFail();

            if ($book->quantity < 1) {
                throw ValidationException::withMessages([
                    'book_id' => 'This book is not available.',
                ]);
            }

            $borrowRecord = BorrowRecord::create([
                'book_id' => $book->id,
                'member_id' => $data['member_id'],
                'issue_date' => $data['issue_date'],
                'due_date' => $data['due_date'],
                'status' => 'borrowed',
            ]);

            $book->decrement('quantity');

            return $borrowRecord;
        });
    }

    // Return a book
    public function returnBook(int $borrowRecordId): BorrowRecord
    {
        return DB::transaction(function () use ($borrowRecordId) {

            $borrowRecord = BorrowRecord::whereKey($borrowRecordId)
                ->lockForUpdate()
                ->firstOrFail();

            if ($borrowRecord->status === 'returned') {
                throw ValidationException::withMessages([
                    'borrow_record' => 'This book has already been returned.',
                ]);
            }

            $book = Book::whereKey($borrowRecord->book_id)
                ->lockForUpdate()
                ->firstOrFail();

            $borrowRecord->update([
                'return_date' => now()->toDateString(),
                'status' => 'returned',
            ]);

            $book->increment('quantity');

            return $borrowRecord;
        });
    }
}
