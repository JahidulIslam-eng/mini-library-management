<?php

namespace App\Strategies;

use App\Models\Book;
use Illuminate\Database\Eloquent\Collection;

class AuthorSearchStrategy implements BookSearchStrategy
{
    public function search(string $keyword): Collection
    {
        return Book::where('author', 'LIKE', "%{$keyword}%")
            ->get();
    }
}
