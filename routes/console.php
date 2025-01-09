<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;


use App\Jobs\ChangeSizeQuantityDownJob;
use App\Jobs\SendOrderSummaryEmail;
use App\Jobs\ChangeSizeQuantityUpJob;
use Illuminate\Support\Facades\Schedule;
use App\Models\Detail_Order;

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
        SendOrderSummaryEmail::dispatch($order->order_id);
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
        SendOrderSummaryEmail::dispatch($order->order_id);
    }

    $this->info('Zadanie wykonane: wysłano e-mail o dokonaniu zapłaty dla zamówień oczekujących na płatność starszych niż 1 godzina.');
})->describe('Wysyła e-mail o dokonaniu zapłaty dla zamówień o statusie "Oczekuje na płatność", które są starsze niż 1 godzina.')->everyMinute();


