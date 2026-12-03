<?php

namespace App\Http\Controllers;

use App\Models\BorrowRecord;
use App\Services\BorrowService;
use Illuminate\Http\Request;

class BorrowController extends Controller
{
    protected BorrowService $borrowService;

    public function __construct(BorrowService $borrowService)
    {
        $this->borrowService = $borrowService;
    }

    // View all borrow records
    public function index()
    {
        $records = BorrowRecord::with(['book', 'member'])
            ->latest()
            ->get();

        return response()->json($records);
    }

    // View recent borrow records
    public function recent()
    {
        $records = BorrowRecord::with(['book', 'member'])
            ->latest()
            ->take(5)
            ->get();

        return response()->json($records);
    }

    // Issue a book
    public function store(Request $request)
    {
        $validated = $request->validate([
            'book_id' => 'required|exists:books,id',
            'member_id' => 'required|exists:members,id',
            'issue_date' => 'required|date',
            'due_date' => 'required|date|after_or_equal:issue_date',
        ]);

        $record = $this->borrowService->issueBook($validated);

        return response()->json([
            'message' => 'Book issued successfully.',
            'borrow_record' => $record->load(['book', 'member']),
        ], 201);
    }

    // Update borrow record
    public function update(Request $request, BorrowRecord $borrowRecord)
    {
        $validated = $request->validate([
            'book_id' => 'required|exists:books,id',
            'member_id' => 'required|exists:members,id',
            'issue_date' => 'required|date',
            'due_date' => 'required|date|after_or_equal:issue_date',
        ]);

        $record = $this->borrowService->updateBorrowRecord(
            $borrowRecord->id,
            $validated
        );

        return response()->json([
            'message' => 'Borrow record updated successfully.',
            'borrow_record' => $record,
        ]);
    }

    // Return a book
    public function returnBook(BorrowRecord $borrowRecord)
    {
        $record = $this->borrowService->returnBook($borrowRecord->id);

        return response()->json([
            'message' => 'Book returned successfully.',
            'borrow_record' => $record->load(['book', 'member']),
        ]);
    }

    // Delete borrow record
    public function destroy(BorrowRecord $borrowRecord)
    {
        $this->borrowService->deleteBorrowRecord($borrowRecord->id);

        return response()->json([
            'message' => 'Borrow record deleted successfully.',
        ]);
    }
}