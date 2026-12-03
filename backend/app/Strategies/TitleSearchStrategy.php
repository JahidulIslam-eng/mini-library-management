<?php

namespace App\Strategies;

use App\Models\Book;
use Illuminate\Database\Eloquent\Collection;

class TitleSearchStrategy implements BookSearchStrategy
{
    public function search(string $keyword): Collection
    {
        return Book::where('title', 'LIKE', "%{$keyword}%")
            ->get();
    }
}
