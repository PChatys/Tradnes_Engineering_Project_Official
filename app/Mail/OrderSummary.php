<?php
namespace App\Mail;

use App\Models\Detail_Order;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Log;

class OrderSummary extends Mailable
{
    use Queueable, SerializesModels;

    public $order;

    /**
     * Create a new message instance.
     *
     * @param Detail_Order $order
     */
    public function __construct(Detail_Order $order)
    {
        $this->order = $order;
    }

    /**
     * Build the message.
     *
     * @return $this
     */
    public function build()
    {
        $message = $this->subject('Podsumowanie Twojego zamówienia')
        ->view('emails.order_summary')
        ->with([
            'order' => $this->order,
        ]);
### Wrocic tu jutro !!!!!
foreach ($this->order->list_order_items as $item) {
    if ($item->product->main_image) {
        // Pobierz ścieżkę obrazu
        $imagePath = parse_url($item->product->main_image->path, PHP_URL_PATH);

        // Jeśli ścieżka obrazu nie zawiera '/product_img', dodajemy ją
        if (strpos($imagePath, '/product_img') === false) {
            $imagePath = '/product_img' . $imagePath;
        }

        // Jeśli ścieżka obrazu już zawiera 'storage', nie dodajemy go ponownie
        if (strpos($imagePath, '/storage') === false) {
            $imagePath = '/storage' . $imagePath;  // Dodajemy 'storage' tylko raz
        }

        // Generujemy absolutną ścieżkę
        $absolutePath = public_path($imagePath);  // Public path bez podwójnego 'storage'

        // Sprawdzamy, czy plik istnieje
        if (file_exists($absolutePath)) {
            $mimeType = mime_content_type($absolutePath) ?: 'application/octet-stream';

            // Dołączamy plik do wiadomości e-mail
            $message->attach($absolutePath, [
                'as' => $item->product->main_image->image_proper_name,
                'mime' => $mimeType,
                'content_id' => basename($absolutePath),
            ]);
        } else {
            Log::error("Plik nie istnieje dla zamówienia ID: {$this->order->order_id}, produkt ID: {$item->product->product_id}");
            Log::info("Generowana ścieżka: " . $absolutePath);
        }
    } else {
        Log::error("Brak obrazu dla zamówienia ID: {$this->order->order_id}, produkt ID: {$item->product_id}");
    }
}



    return $message;
    }
}




 // return $this->subject('Podsumowanie Twojego zamówienia')
        //             ->view('emails.order_summary')
        //             ->with([
        //                 'order' => $this->order,
        //                 'items' => $this->order->list_order_items, // Przekazanie szczegółów produktów
        //             ]);
       ####################################################################################################
?>







