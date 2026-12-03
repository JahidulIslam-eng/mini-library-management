<?php

namespace App\Http\Controllers;

use App\Models\Book;
use App\Factories\BookSearchFactory;
use Illuminate\Http\Request;

class BookController extends Controller
{
    // View all books
    public function index()
    {
        return response()->json(
            Book::latest()->get()
        );
    }

    // Add a new book
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:200',
            'author' => 'required|string|max:150',
            'isbn' => 'required|string|max:50|unique:books,isbn',
            'quantity' => 'required|integer|min:0',
        ]);

        $book = Book::create($validated);

        return response()->json([
            'message' => 'Book added successfully.',
            'book' => $book,
        ], 201);
    }

    // View a single book
    public function show(Book $book)
    {
        return response()->json($book);
    }

    // Update a book
    public function update(Request $request, Book $book)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:200',
            'author' => 'required|string|max:150',
            'isbn' => 'required|string|max:50|unique:books,isbn,' . $book->id,
            'quantity' => 'required|integer|min:0',
        ]);

        $book->update($validated);

        return response()->json([
            'message' => 'Book updated successfully.',
            'book' => $book,
        ]);
    }

    // Delete a book
    public function destroy(Book $book)
    {
        if ($book->borrowRecords()->where('status', 'borrowed')->exists()) {
            return response()->json([
                'message' => 'Cannot delete a book with active borrow records.',
            ], 422);
        }

        $book->delete();

        return response()->json([
            'message' => 'Book deleted successfully.',
        ]);
    }

    // Search books using Factory and Strategy
    public function search(Request $request)
    {
        $validated = $request->validate([
            'type' => 'required|in:title,author,isbn',
            'keyword' => 'required|string|max:255',
        ]);

        $strategy = BookSearchFactory::make($validated['type']);

        $books = $strategy->search($validated['keyword']);

        return response()->json($books);
    }
}
