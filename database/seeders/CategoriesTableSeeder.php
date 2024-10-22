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

        DB::table('main_categories')->truncate();
        DB::table('group_categories')->truncate();
        DB::table('categories')->truncate();


        $main_categories = [
            'Elektronika', 'Moda', 'Dom i Ogród', 'Dziecko', 'Sport i Turystyka', 'Motoryzacja', 'Zdrowie i Uroda', 'Supermarket',
            'Kultura i Rozrywka', 'Biuro i Szkoła', 'Hobby i Kolekcje', 'Inne'
        ];

        foreach ($main_categories as $category) {
            DB::table('main_categories')->insert(['name' => $category]);
        }

        $group_categories = [
            // Elektronika
            ['Telefony i akcesoria', 1], ['Komputery', 1], ['AGD', 1], ['Fotografia i kamery', 1], ['Konsole', 1], 
            ['Telewizory i akcesoria', 1], ['Inne', 1],
            
            // Moda
            ['Odzież męska', 2], ['Odzież damska', 2], ['Odzież dziecięca', 2], ['Inne', 2],
            
            // Dom i Ogród
            ['Wyposażenie wnętrz', 3], ['Narzędzia', 3], ['Oświetlenie', 3], ['Ogród', 3], ['Inne', 3],

            // Dziecko
            ['Zabawki', 4], ['Wózki i foteliki', 4], ['Artykuły szkolne', 4], ['Zdrowie i higiena', 4], ['Inne', 4],

            // Sport i Turystyka
            ['Rowery i hulajnogi', 5], ['Turystyka i camping', 5], ['Bieganie', 5], ['Sporty walki', 5], ['Sporty ekstremalne', 5], 
            ['Sporty wodne', 5], ['Sporty towarzyskie', 5], ['Odzież sportowa', 5], ['Sprzęt sportowy', 5], ['Inne', 5],

            // Motoryzacja
            ['Części samochodowe', 6], ['Akcesoria samochodowe', 6], ['Warsztat', 6], ['Motocykle i quady', 6], ['Inne', 6],

            // Zdrowie i Uroda
            ['Kosmetyki', 7], ['Pielęgnacja ciała', 7], ['Perfumy', 7], ['Higiena osobista', 7], ['Domowa apteczka', 7], ['Inne', 7],

            // Supermarket
            ['Artykuły spożywcze', 8], ['Napoje', 8], ['Środki czystości', 8], ['Artykuły dla zwierząt', 8], ['Inne', 8],

            // Kultura i Rozrywka
            ['Gry', 9], ['Książki', 9], ['Instrumenty', 9], ['Muzyka', 9], ['Filmy', 9], ['Inne', 9],    
            
            // Biuro i Szkoła
            ['Artykuły biurowe', 10], ['Przybory szkolne', 10], ['Inne', 10],

            // Hobby i Kolekcje
            ['Modele i kolekcjonerstwo', 11], ['Rękodzieło', 11], ['Inne', 11],

            // Inne
            ['Inne', 12],
        ];

        foreach ($group_categories as $category) {
            DB::table('group_categories')->insert([
                'name' => $category[0], 
                'main_category_id' => $category[1]
            ]);
        }

        $categories = [
            // -------------------- Elektronika -------------------- //
            // Telefony i akcesoria
            ['Smartfony', 1], ['Smartwache', 1], ['Tablety', 1],  ['Akcesoria GSM', 1], ['Etui, pokrowce i obudowy', 1], ['Inne', 1],   

            // Komputery
            ['Laptopy', 2], ['Części do laptopów', 2], ['Komputery Stacjonarne', 2],  ['Podzespoły komputerowe', 2],
            ['Drukarki i skanery', 2], ['Inne', 2],  

            // AGD
            ['Lodówki', 3],  ['Pralki', 3],  ['Kuchenki', 3],  ['Suszarki do ubrań', 3],  ['Odkurzacze', 3],  ['Laptopy', 3],
            ['Laptopy', 3],  ['Inne', 3],

            // Fotografia i kamery
            ['Aparaty cyfrowe', 4], ['Obiektywy', 4], ['Akcesoria fotograficzne', 4], ['Inne', 4],

            // Konsole
            ['Konsole Xbox one', 5], ['Konsole Xbox Series X/S', 5], ['Konsole PlayStation 5', 5], ['Konsole Playstation 4', 5], 
            ['Konsole Nintendo Switch', 5], ['Inne', 5],

            // Telewizory i akcesoria
            ['Telewizory', 6], ['Projektory', 6], ['Słuchawki', 6], ['Audio domowe', 6], ['Kino domowe', 6], ['Inne', 6],

            // Inne
            ['Inne', 7],

            // -------------------- Moda -------------------- //
            // Odzież męska
            ['Buty męskie', 8], ['Bielizna Męska', 8], ['T-shirty męskie', 8], ['Bluzy męskie', 8], ['Kurtki męskie', 8], ['Spodnie męskie', 8], 
            ['Czapki męskie', 8], ['Akcesoria męskie', 8], ['Inne', 8],

            //Odzież damska
            ['Buty damskie', 9], ['Bielizna damska', 9], ['Bluzki damskie', 9], ['Kurtki damskie', 9], ['Spodnie damskie', 9], ['Torebki', 9], 
            ['Biżuteria damska', 9], ['Czapki damskie', 9], ['Akcesoria Damskie', 9], ['Inne', 9],

            // Odzież dziecięca
            ['Buty dziecięce', 10], ['Odzież niemowlęca', 10], ['Bielizna dziecięca', 10], ['T-shirty dziecięce', 10], ['Czapki dziecięce', 10], 
            ['Kurtki dziecięce', 10], ['Piżamy dziecięce', 10], ['Inne', 10],

            //Inne
            ['Inne', 11],

            // -------------------- Dom i Ogród -------------------- //
            // Wyposażenie wnętrz
            ['Przybory kuchenne', 12], ['Inne', 12], ['Inne', 12], ['Inne', 12], ['Inne', 12], ['Inne', 12], ['Inne', 12],
            // Narzędzia
            // Oświetlenie
            // Ogród
            // Inne

            // -------------------- Inne -------------------- //
            ['Inne', 60],
        ];

        foreach ($categories as $category) {
            DB::table('categories')->insert([
                'name' => $category[0], 
                'group_category_id' => $category[1]
            ]);
        }
    }



}
