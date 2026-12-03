<?php

namespace App\Observers;

use App\Models\Book;
use App\Models\BorrowRecord;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class BorrowRecordObserver
{
    // When a borrow record is created
    public function created(BorrowRecord $borrowRecord): void
    {
        if ($borrowRecord->status !== 'borrowed') {
            return;
        }

        $book = Book::whereKey($borrowRecord->book_id)
            ->lockForUpdate()
            ->firstOrFail();

        if ($book->quantity < 1) {
            throw ValidationException::withMessages([
                'book_id' => 'This book is not available.',
            ]);
        }

        $book->decrement('quantity');
    }

    // When a borrow record is updated
    public function updated(BorrowRecord $borrowRecord): void
    {
        $oldStatus = $borrowRecord->getOriginal('status');
        $newStatus = $borrowRecord->status;

        $oldBookId = (int) $borrowRecord->getOriginal('book_id');
        $newBookId = (int) $borrowRecord->book_id;

        $releaseOldBook =
            $oldStatus === 'borrowed' &&
            ($newStatus === 'returned' || $oldBookId !== $newBookId);

        $consumeNewBook =
            $newStatus === 'borrowed' &&
            ($oldStatus !== 'borrowed' || $oldBookId !== $newBookId);

        if (!$releaseOldBook && !$consumeNewBook) {
            return;
        }

        $bookIds = collect([$oldBookId, $newBookId])
            ->unique()
            ->sort()
            ->values();

        $books = Book::whereIn('id', $bookIds)
            ->orderBy('id')
            ->lockForUpdate()
            ->get()
            ->keyBy('id');

        if ($consumeNewBook) {
            $newBook = $books->get($newBookId);

            if (!$newBook) {
                throw ValidationException::withMessages([
                    'book_id' => 'Selected book was not found.',
                ]);
            }

            if ($newBook->quantity < 1) {
                throw ValidationException::withMessages([
                    'book_id' => 'This book is not available.',
                ]);
            }
        }

        if ($releaseOldBook) {
            $oldBook = $books->get($oldBookId);

            if ($oldBook) {
                $oldBook->increment('quantity');
            }
        }

        if ($consumeNewBook) {
            $books->get($newBookId)->decrement('quantity');
        }
    }

    // When a borrow record is deleted
    public function deleted(BorrowRecord $borrowRecord): void
    {
        if ($borrowRecord->status !== 'borrowed') {
            return;
        }

        $book = Book::whereKey($borrowRecord->book_id)
            ->lockForUpdate()
            ->first();

        if ($book) {
            $book->increment('quantity');
        }
    }
}
