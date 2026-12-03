<?php

namespace App\Factories;

use App\Strategies\BookSearchStrategy;
use App\Strategies\TitleSearchStrategy;
use App\Strategies\AuthorSearchStrategy;
use App\Strategies\IsbnSearchStrategy;
use InvalidArgumentException;

class BookSearchFactory
{
    public static function make(string $type): BookSearchStrategy
    {
        return match (strtolower($type)) {
            'title' => new TitleSearchStrategy(),
            'author' => new AuthorSearchStrategy(),
            'isbn' => new IsbnSearchStrategy(),

            default => throw new InvalidArgumentException(
                'Invalid book search type.'
            ),
        };
    }
}
