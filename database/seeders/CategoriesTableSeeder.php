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
    public function run()
    {
        $main_categories = [
             /* 1  */['name' => 'Elektronika'],
             /* 2  */['name' => 'Moda'],
             /* 3  */['name' => 'Dom i Ogród'],
             /* 4  */['name' => 'Dziecko'],
             /* 5  */['name' => 'Sport i Turystyka'],
             /* 6  */['name' => 'Motoryzacja'],
             /* 7  */['name' => 'Zdrowie i Uroda'],
             /* 8  */['name' => 'Supermarket'],
             /* 9  */['name' => 'Kultura i Rozrywka'],
             /* 10 */['name' => 'Biuro i Szkoła'],
             /* 11 */['name' => 'Hobby i Kolekcje'],
        ];

        DB::table('main_categories')->insert($main_categories);

        $group_categories = [
            // Elektronika
            /* 1  */['name' => 'Telefony i akcesoria', 'main_category_id' => 1],
            /* 2  */['name' => 'Komputery', 'main_category_id' => 1],
            /* 3  */['name' => 'RTV i AGD', 'main_category_id' => 1],
            /* 4  */['name' => 'Fotografia i kamery', 'main_category_id' => 1],
            /* 5  */['name' => 'Konsole', 'main_category_id' => 1],
            /* 6  */['name' => 'Telewizory', 'main_category_id' => 1],

            // Moda
            /* 7  */['name' => 'Odzież męska', 'main_category_id' => 2],
            /* 8  */['name' => 'Odzież damska', 'main_category_id' => 2],
            /* 9  */['name' => 'Odzież dziecięca', 'main_category_id' => 2],

            // Dom i Ogród
            /* 10 */['name' => 'Wyposażenie wnętrz', 'main_category_id' => 3],
            /* 11 */['name' => 'Narzędzia', 'main_category_id' => 3],
            /* 12 */['name' => 'Oświetlenie', 'main_category_id' => 3],
            /* 13 */['name' => 'Ogród', 'main_category_id' => 3],

            // Dziecko
            /* 14 */['name' => 'Zabawki', 'main_category_id' => 4],
            /* 15 */['name' => 'Wózki i foteliki', 'main_category_id' => 4],
            /* 16 */['name' => 'Artykuły szkolne', 'main_category_id' => 4],
            /* 17 */['name' => 'Zdrowie i higiena', 'main_category_id' => 4],

            // Sport i Turystyka
            /* 18 */['name' => 'Rowery i hulajnogi', 'main_category_id' => 5],
            /* 19 */['name' => 'Turystyka i camping', 'main_category_id' => 5],
            /* 20 */['name' => 'Bieganie', 'main_category_id' => 5],
            /* 21 */['name' => 'Sporty walki', 'main_category_id' => 5],
            /* 22 */['name' => 'Sporty ekstremalne', 'main_category_id' => 5],
            /* 23 */['name' => 'Sporty wodne', 'main_category_id' => 5],
            /* 24 */['name' => 'Sporty towarzyskie', 'main_category_id' => 5],
            /* 25 */['name' => 'Odzież sportowa', 'main_category_id' => 5],
            /* 26 */['name' => 'Sprzęt sportowy', 'main_category_id' => 5],
            
            // Motoryzacja
            /* 27 */['name' => 'Części samochodowe', 'main_category_id' => 6],
            /* 28 */['name' => 'Akcesoria samochodowe', 'main_category_id' => 6],
            /* 29 */['name' => 'Warsztat', 'main_category_id' => 6],
            /* 30 */['name' => 'Motocykle i quady', 'main_category_id' => 6],

            // Zdrowie i Uroda
            /* 31 */['name' => 'Kosmetyki', 'main_category_id' => 7],
            /* 32 */['name' => 'Pielęgnacja ciała', 'main_category_id' => 7],
            /* 33 */['name' => 'Perfumy', 'main_category_id' => 7],
            /* 34 */['name' => 'Higiena osobista', 'main_category_id' => 7],
            /* 35 */['name' => 'Domowa apteczka', 'main_category_id' => 7],

            // Supermarket
            /* 36 */['name' => 'Artykuły spożywcze', 'main_category_id' => 8],
            /* 37 */['name' => 'Napoje', 'main_category_id' => 8],
            /* 38 */['name' => 'Środki czystości', 'main_category_id' => 8],
            /* 39 */['name' => 'Artykuły dla zwierząt', 'main_category_id' => 8],

            // Kultura i Rozrywka
            /* 40 */['name' => 'Gry', 'main_category_id' => 9],
            /* 41 */['name' => 'Książki', 'main_category_id' => 9],
            /* 42 */['name' => 'Instrumenty', 'main_category_id' => 9],
            /* 43 */['name' => 'Muzyka', 'main_category_id' => 9],
            /* 44 */['name' => 'Filmy', 'main_category_id' => 9],

            // Biuro i Szkoła
            /* 45 */['name' => 'Artykuły biurowe', 'main_category_id' => 10],
            /* 46 */['name' => 'Przybory szkolne', 'main_category_id' => 10],

            // Hobby i Kolekcje
            /* 47 */['name' => 'Modele i kolekcjonerstwo', 'main_category_id' => 11],
            /* 48  */['name' => 'Rękodzieło', 'main_category_id' => 11],

        ];

        DB::table('group_categories')->insert($group_categories);

        $categories = [
            // Telefony i akcesoria
            /* 1  */['name' => 'Smartfony', 'group_category_id' => 1],  
            /* 2  */['name' => 'Smartwache', 'group_category_id' => 1],  
            /* 3  */['name' => 'Tablety', 'group_category_id' => 1],  
            /* 4  */['name' => 'Akcesoria GSM', 'group_category_id' => 1],  
            /* 5  */['name' => 'Etui, pokrowce i obudowy', 'group_category_id' => 1], 

            ['name' => 'Gaming Laptops', 'group_category_id' => 2],
            ['name' => 'T-Shirts', 'group_category_id' => 3],    
            ['name' => 'Dresses', 'group_category_id' => 4],     
            ['name' => 'Sofas', 'group_category_id' => 5],     
        ];

        DB::table('categories')->insert($categories);
    }



}
