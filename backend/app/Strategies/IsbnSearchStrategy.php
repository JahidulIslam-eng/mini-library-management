<?php

namespace App\Strategies;

use App\Models\Book;
use Illuminate\Database\Eloquent\Collection;

class IsbnSearchStrategy implements BookSearchStrategy
{
    public function search(string $keyword): Collection
    {
        return Book::where('isbn', 'LIKE', "%{$keyword}%")
            ->get();
    }
}
