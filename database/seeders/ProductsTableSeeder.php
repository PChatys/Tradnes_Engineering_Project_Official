<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Support\Facades\DB;
use Illuminate\Database\Seeder;

use Faker\Factory as Faker;

class ProductsTableSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {

        $faker = Faker::create();

        // Przykładowe dane
        $products = [
            [
                'seller_id' => 1, 
                'name' => 'Laptop XYZ',
                'description' => $faker->text(2000),
                'price' => 1499.99,
                'quantity' => 10,
                'condition' => 'Nowy',
                'category_id' => 1 
            ],
            [
                'seller_id' => 1, 
                'name' => 'Smartfon ABC',
                'description' => $faker->text(2000),
                'price' => 799.99,
                'quantity' => 20,
                'condition' => 'Używany',
                'category_id' => 1 
            ],
        ];

        // Wstaw dane do tabeli
        DB::table('products')->insert($products);
    }
}
