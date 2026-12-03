<?php

namespace App\Services;

use App\Models\BorrowRecord;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class BorrowService
{
    // Issue a book
    public function issueBook(array $data): BorrowRecord
    {
        return DB::transaction(function () use ($data) {
            $record = BorrowRecord::create([
                'book_id' => $data['book_id'],
                'member_id' => $data['member_id'],
                'issue_date' => $data['issue_date'],
                'due_date' => $data['due_date'],
                'status' => 'borrowed',
            ]);

            // Observer automatically decreases book quantity
            return $record->fresh(['book', 'member']);
        });
    }

    // Update borrow record
    public function updateBorrowRecord(
        int $borrowRecordId,
        array $data
    ): BorrowRecord {
        return DB::transaction(function () use ($borrowRecordId, $data) {
            $record = BorrowRecord::whereKey($borrowRecordId)
                ->lockForUpdate()
                ->firstOrFail();

            $record->update([
                'book_id' => $data['book_id'],
                'member_id' => $data['member_id'],
                'issue_date' => $data['issue_date'],
                'due_date' => $data['due_date'],
            ]);

            // Observer automatically adjusts quantity
            return $record->fresh(['book', 'member']);
        });
    }

    // Return a book
    public function returnBook(int $borrowRecordId): BorrowRecord
    {
        return DB::transaction(function () use ($borrowRecordId) {
            $record = BorrowRecord::whereKey($borrowRecordId)
                ->lockForUpdate()
                ->firstOrFail();

            if ($record->status === 'returned') {
                throw ValidationException::withMessages([
                    'borrow_record' => 'This book has already been returned.',
                ]);
            }

            $record->update([
                'return_date' => now()->toDateString(),
                'status' => 'returned',
            ]);

            // Observer automatically restores book quantity
            return $record->fresh(['book', 'member']);
        });
    }

    // Delete borrow record
    public function deleteBorrowRecord(int $borrowRecordId): bool
    {
        return DB::transaction(function () use ($borrowRecordId) {
            $record = BorrowRecord::whereKey($borrowRecordId)
                ->lockForUpdate()
                ->firstOrFail();

            // Observer restores quantity if record is still borrowed
            return (bool) $record->delete();
        });
    }
}
