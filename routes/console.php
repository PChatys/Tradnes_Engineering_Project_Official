<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;


use App\Jobs\ChangeSizeQuantityDownJob;
use App\Jobs\SendOrderSummaryEmail;
use App\Jobs\ChangeSizeQuantityUpJob;
use Illuminate\Support\Facades\Schedule;
use App\Models\Detail_Order;
use App\Models\Order_Seller;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote')->hourly();



//Schedule::job(new ChangeSizeQuantityDownJob())->everyMinute();

Artisan::command('schedule:delete-old-orders', function () {
    // Pobranie zamówień o określonych statusach
    $orders = Detail_Order::whereIn('order_status', [
            'Oczekuje na płatność', 
            'Płatność anulowana', 
            'Oczekuje na potwierdzenie'
        ])
        ->where('updated_at', '<', now('Europe/Warsaw')->subDay()) // Zamówienia starsze niż 1 dzień
        ->get();
        
    foreach ($orders as $order) {
        logger('Zamówienia do usunięcia: ' . $orders->count());
        // Uruchomienie zadania w kolejce
        ChangeSizeQuantityUpJob::dispatch($order->order_id);
        SendOrderSummaryEmail::dispatch($order->order_id , null , $order->order_status);
    }

    $this->info('Zadanie wykonane: usunięto zamówienia starsze niż 1 dzień.');
})->describe('Usuwa stare zamówienia o statusie "Oczekuje na płatność", "Płatność anulowana", "Oczekuje na potwierdzenie".')->everyMinute();



Artisan::command('schedule:send-payment-confirmation', function () {
    // Pobranie zamówień o statusie "Oczekuje na płatność" starszych niż 1 godzina
    $orders = Detail_Order::where('order_status', 'Oczekuje na płatność')
        ->where('updated_at', '<', now('Europe/Warsaw')->subHour()) // Zamówienia starsze niż 1 godzina
        ->get();
        
    foreach ($orders as $order) {
        // Wysyłanie wiadomości o dokonaniu zapłaty
        SendOrderSummaryEmail::dispatch($order->order_id , null , $order->order_status);
    }

    $this->info('Zadanie wykonane: wysłano e-mail o dokonaniu zapłaty dla zamówień oczekujących na płatność starszych niż 1 godzina.');
})->describe('Wysyła e-mail o dokonaniu zapłaty dla zamówień o statusie "Oczekuje na płatność", które są starsze niż 1 godzina.')->everyMinute();



Artisan::command('schedule:update-order-status', function () {
    // Pobierz zamówienia, które mają status "Zamówienie wysłane" lub "W trakcie częściowej wysyłki" i są starsze niż 2 godziny
    Detail_Order::whereIn('order_status', ['Zamówienie wysłane', 'W trakcie częściowej wysyłki'])
        ->where('updated_at', '<', now('Europe/Warsaw')->subHours(2))
        ->with('order_seller') // Ładowanie powiązanych sprzedawców
        ->chunk(100, function ($orders) {
            foreach ($orders as $order) {
                // Upewnij się, że relacja 'order_seller' nie jest pusta
                if ($order->order_seller->isEmpty()) {
                    $this->info("Brak sprzedawców dla zamówienia {$order->order_id}.");
                    continue; // Przejdź do następnego zamówienia, jeśli nie ma sprzedawców
                }

                $order_sellers = $order->order_seller;

                // Filtruj sprzedawców, którzy nie mają statusu "Zamówienie dostarczone"
                $filtered_sellers = $order_sellers->reject(function ($seller) {
                    return $seller->status_order === 'Zamówienie dostarczone';
                });

                // Jeśli wszyscy sprzedawcy mają status "Zamówienie dostarczone"
                if ($filtered_sellers->isEmpty()) {
                    $this->info("Wszystkie zamówienia dla zamówienia {$order->order_id} zostały dostarczone.");
                    continue; // Przejdź do następnego zamówienia
                }

                // Wybierz losowego sprzedawcę spośród przefiltrowanych
                $random_seller = $filtered_sellers->random();
                $random_seller->status_order = 'Zamówienie dostarczone';
                $random_seller->save();

                // Sprawdź, ilu sprzedawców zakończyło wysyłkę
                $total_sellers = $order_sellers->count();
                $delivered_count = $order_sellers->where('status_order', 'Zamówienie dostarczone')->count();

                // Zaktualizuj status zamówienia
                if ($delivered_count == $total_sellers) {
                    $order->order_status = 'Zamówienie dostarczone';
                } else {
                    $order->order_status = 'Zamówienie częściowo dostarczone';
                }
                $order->save();

                // Wyślij e-mail do użytkownika
                SendOrderSummaryEmail::dispatch($order->order_id, $random_seller->seller_id , $order->order_status);
            }
        });

    $this->info('Zadanie wykonane: zaktualizowano status zamówień starszych niż 2 godziny z losowym wyborem sprzedawcy.');
})->describe('Aktualizuje status zamówień o statusie "W trakcie wysyłki" lub "W trakcie częściowej wysyłki" starszych niż 2 godziny z losowym wyborem sprzedawcy.');

