<?php

namespace App\Jobs;

use App\Mail\OrderSummary;
use App\Models\Detail_Order;
use Illuminate\Bus\Queueable;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;
use Illuminate\Queue\SerializesModels;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\Jobs\Job;

class SendOrderSummaryEmail implements ShouldQueue
{
    use Dispatchable, Queueable, SerializesModels;

    protected $orderId;

    /**
     * Create a new job instance.
     *
     * @param int $orderId
     */
    public function __construct(string $orderId)
    {
        $this->orderId = $orderId;
    }

    /**
     * Execute the job.
     *
     * @return void
     */
    public function handle()
    {
        logger('Wysyłanie e-maila z podsumowaniem zamówienia.');
        try {
            // Pobranie szczegółów zamówienia z bazy danych
            $order = Detail_Order::where('order_id', $this->orderId)->with('list_order_items.product.main_image', 'user.client')->first();

            if (!$order) {
                Log::error("Zamówienie o ID {$this->orderId} nie zostało znalezione.");
                return;
            }

            // Pobranie adresu e-mail użytkownika
            $email = $order->user->email;
            Log::info("Próba wysłania e-maila z podsumowaniem zamówienia.", [
                'order_id' => $this->orderId,
                'email' => $email,
            ]);
            // Wysłanie e-maila z podsumowaniem zamówienia
            Mail::to($email)->send(new OrderSummary($order));

            Log::info("E-mail z podsumowaniem zamówienia został wysłany.", [
                'order_id' => $this->orderId,
                'email' => $email,
            ]);
        } catch (\Exception $e) {
            // Logowanie błędu
            Log::error('Błąd przy wysyłaniu e-maila z podsumowaniem zamówienia.', [
                'order_id' => $this->orderId,
                'error' => $e->getMessage(),
            ]);
        }
    }
}