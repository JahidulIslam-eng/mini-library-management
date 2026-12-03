<?php

namespace App\Observers;

use App\Models\BorrowRecord;
use Illuminate\Support\Facades\Log;

class BorrowRecordObserver
{
    /**
     * Handle the BorrowRecord "created" event.
     */
    public function created(BorrowRecord $borrowRecord): void
    {
        Log::info('Book issued successfully', [
            'borrow_record_id' => $borrowRecord->id,
            'book_id' => $borrowRecord->book_id,
            'member_id' => $borrowRecord->member_id,
        ]);
    }

    /**
     * Handle the BorrowRecord "updated" event.
     */
    public function updated(BorrowRecord $borrowRecord): void
    {
        if (
            $borrowRecord->wasChanged('status') &&
            $borrowRecord->status === 'returned'
        ) {
            Log::info('Book returned successfully', [
                'borrow_record_id' => $borrowRecord->id,
                'book_id' => $borrowRecord->book_id,
                'member_id' => $borrowRecord->member_id,
            ]);
        }
    }
}
