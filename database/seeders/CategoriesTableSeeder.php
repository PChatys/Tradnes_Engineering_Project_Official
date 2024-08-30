<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class CategoriesTableSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
         // Przykładowe kategorie
         $categories = [
            ['name' => 'Elektronika'],
            ['name' => 'Dom'],
        ];

        // Wstaw dane do tabeli
        DB::table('categories')->insert($categories);
    }
}
