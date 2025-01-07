<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;


use App\Jobs\ChangeSizeQuantityDownJob;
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
            'Oczekiwanie na płatność', 
            'Płatność anulowana', 
            'Oczekiwanie na potwierdzenie'
        ])
        ->where('updated_at', '<', now('Europe/Warsaw')->subDay()) // Zamówienia starsze niż 1 dzień
        ->get();
        
    foreach ($orders as $order) {
        logger('Zamówienia do usunięcia: ' . $orders->count());
        // Uruchomienie zadania w kolejce
        ChangeSizeQuantityUpJob::dispatch($order->order_id);
    }

    $this->info('Zadanie wykonane: usunięto zamówienia starsze niż 1 dzień.');
})->describe('Usuwa stare zamówienia o statusie "Oczekiwanie na płatność", "Płatność anulowana", "Oczekiwanie na potwierdzenie".')->everyMinute();


