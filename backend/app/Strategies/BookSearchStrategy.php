<?php

namespace App\Strategies;

use Illuminate\Database\Eloquent\Collection;

interface BookSearchStrategy
{
    public function search(string $keyword): Collection;
}
