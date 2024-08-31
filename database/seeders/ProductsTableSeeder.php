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
                'category_id' => 1  // Elektronika
            ],
            [
                'seller_id' => 1, 
                'name' => 'Smartfon ABC',
                'description' => $faker->text(2000),
                'price' => 799.99,
                'quantity' => 20,
                'condition' => 'Używany',
                'category_id' => 1  // Elektronika
            ],
            [
                'seller_id' => 1, 
                'name' => 'Telewizor 4K UltraHD',
                'description' => $faker->text(2000),
                'price' => 1299.99,
                'quantity' => 15,
                'condition' => 'Nowy',
                'category_id' => 1  // Elektronika
            ],
            [
                'seller_id' => 1, 
                'name' => 'Konsola do gier',
                'description' => $faker->text(2000),
                'price' => 499.99,
                'quantity' => 30,
                'condition' => 'Nowy',
                'category_id' => 1  // Elektronika
            ],
            [
                'seller_id' => 1, 
                'name' => 'Głośnik Bluetooth',
                'description' => $faker->text(2000),
                'price' => 99.99,
                'quantity' => 50,
                'condition' => 'Nowy',
                'category_id' => 1  // Elektronika
            ],
            [
                'seller_id' => 1, 
                'name' => 'Robot kuchenny',
                'description' => $faker->text(2000),
                'price' => 299.99,
                'quantity' => 25,
                'condition' => 'Nowy',
                'category_id' => 2  // Dom
            ],
            [
                'seller_id' => 1, 
                'name' => 'Odkurzacz automatyczny',
                'description' => $faker->text(2000),
                'price' => 399.99,
                'quantity' => 10,
                'condition' => 'Nowy',
                'category_id' => 2  // Dom
            ],
            [
                'seller_id' => 1, 
                'name' => 'Lodówka No Frost',
                'description' => $faker->text(2000),
                'price' => 999.99,
                'quantity' => 5,
                'condition' => 'Nowy',
                'category_id' => 2  // Dom
            ],
            [
                'seller_id' => 1, 
                'name' => 'Pralka EcoSmart',
                'description' => $faker->text(2000),
                'price' => 699.99,
                'quantity' => 8,
                'condition' => 'Nowy',
                'category_id' => 2  // Dom
            ],
            [
                'seller_id' => 1, 
                'name' => 'Mikser ręczny',
                'description' => $faker->text(2000),
                'price' => 49.99,
                'quantity' => 100,
                'condition' => 'Używany',
                'category_id' => 2  // Dom
            ],
        ];
        

        // Wstaw dane do tabeli
        DB::table('products')->insert($products);
    }
}
