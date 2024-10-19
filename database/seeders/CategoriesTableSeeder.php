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
        $main_categories = [
            ['name' => 'Main_1'],
            ['name' => 'Main_2'],
        ];

        $group_categories = [
            ['name' => 'Telewizory', 'main_category_id' => 1],
            ['name' => 'Smartfony', 'main_category_id' => 1],
            ['name' => 'AGD', 'main_category_id' => 2],
            ['name' => 'Meble', 'main_category_id' => 2],
        ];


         // Przykładowe kategorie
         $categories = [
            ['name' => 'Dom', 'group_category_id' => 1],
            ['name' => 'Elektronika', 'group_category_id' => 1],
            ['name' => 'Sony', 'group_category_id' => 1],
            ['name' => 'Apple', 'group_category_id' => 2],
            ['name' => 'Xiaomi', 'group_category_id' => 2],
            ['name' => 'Huawei', 'group_category_id' => 2],
            ['name' => 'Bosch', 'group_category_id' => 3],
            ['name' => 'Siemens', 'group_category_id' => 3],
            ['name' => 'Whirlpool', 'group_category_id' => 3],
            ['name' => 'Ikea', 'group_category_id' => 4],
            ['name' => 'Black Red White', 'group_category_id' => 4],
            ['name' => 'Abra', 'group_category_id' => 4],
         ];

        // Wstaw dane do tabeli
        DB::table('main_categories')->insert($main_categories);
        DB::table('group_categories')->insert($group_categories);
        DB::table('categories')->insert($categories);
    }
}
