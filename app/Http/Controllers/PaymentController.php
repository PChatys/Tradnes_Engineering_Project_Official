<?php

namespace App\Http\Controllers;

use App\Models\Detail_Order;
use Illuminate\Http\Request;
use OpenPayU_Order;
use App\Models\Payment;

class PaymentController extends Controller
{
    public function createPayment(Request $request)
    {

        //dd($request->all());
         // Download existing order based on ID
        $order = Detail_Order::with('user', 'payment')->where('order_id', $request->order_id)->first();

        if (!$order) {
            return response()->json([
                'status' => 'ERROR',
                'message' => 'Zamówienie nie zostało znalezione.',
            ], 404);
        }

        $order->payment->payment_type = ($request->input('type') === 'PBL' && $request->input('value') === 'blik') ? 'Blik' : 'PayU';
        $order->payment->save();

        
        // Przygotowanie danych do płatności
        $paymentData = [
            ############################################################################################################################################################
                                                #Pamiętaj o zmianie notifyUrl na adres swojej aplikacji, np. route('payment.notify') jezli to hosting lokalny to np. ngrok
            'notifyUrl' =>'https://3f7a-89-64-22-126.ngrok-free.app/payment/notify', // route('payment.notify'), // URL do obsługi powiadomień o statusie płatności ####
            ############################################################################################################################################################
            'continueUrl' => route('payment.success', ['orderId' => $order->order_id]), // URL do przekierowania po płatności
            'customerIp' => $request->ip(),
            'merchantPosId' => config('payu.pos_id'),
            'description' => 'Zakup zamówienia #' . $order->order_id,
            'currencyCode' => 'PLN',
            'totalAmount' => $order->total * 100, // Kwota w groszach
            'buyer' => [
                'email' => $order->user->email, 
                'firstName' => $order->name,
                'lastName' => $order->surname,
                'language' => 'pl',
                'phone' => $order->phone_number,
                'street' => $order->street,
                'houseNumber' => $order->house_number,
                'apartmentNumber' => $order->apartment_number,
                'city' => $order->city,
                'zipCode' => $order->zip_code,
            ],
        ];
        
        // Dodanie sekcji payMethods, jeśli warunek jest spełniony
        if ($request->input('type') === 'PBL' && $request->input('value') === 'blik') {
            $paymentData['payMethods'] = [
                "payMethod" => [
                    "type" => "PBL",
                    "value" => "blik"
                ]
            ];
        }

        // Inicjalization of payment
        $response = OpenPayU_Order::create($paymentData);

        if ($response->getStatus() == 'SUCCESS') {
             // Return redirectUri and redirect to payment page
            $redirectUrl = $response->getResponse()->redirectUri;
            return response()->json([
                'status' => 'SUCCESS',
                'message' => 'Płatność została zainicjowana, proszę przejść do płatności.',
                'redirectUri' => $redirectUrl,
                'order_id' => $order->id,  // Return order id
            ]);
        }

        return response()->json([
            'status' => 'ERROR',
            'message' => 'Nie udało się utworzyć płatności. Spróbuj ponownie.',
        ], 400);
    }

    public function notify(Request $request)
{
    // Download notification data from PayU
    $data = $request->json()->all();
    logger('PayU Notify:', $data);

    // Download description and status from order data
    $description = $data['order']['description'] ?? null;
    $status = $data['order']['status'] ?? null;

   
    $orderId = null;
    if ($description) {
        
        $parts = explode('#', $description);
        if (isset($parts[1])) {
            
            $orderId = $parts[1];
        }
    }

    logger("PayU Notify: orderId = {$orderId}, status = {$status}");

     // Validate notification data
    if (!$orderId || !$status) {
        logger('Błąd: Brak wymaganych danych w powiadomieniu PayU.');
        return response()->json([
            'status' => 'ERROR',
            'message' => 'Brak wymaganych danych w powiadomieniu.',
        ], 400);
    }

    // Download order from database
    $order = Detail_Order::with('payment')->where('order_id', $orderId)->first();

    if (!$order) {
        logger("Błąd: Zamówienie o ID {$orderId} nie zostało znalezione.");
        return response()->json([
            'status' => 'ERROR',
            'message' => 'Zamówienie nie zostało znalezione.',
        ], 404);
    }


    // Przeszukiwanie properties i pobranie wartości external_payment_id
    $externalPaymentId = null;
    foreach ($data['properties'] as $property) {
        if ($property['name'] === 'PAYMENT_ID') {
            $externalPaymentId = $property['value'] ?? null;
            break;
        }
    }


     // Update order status based on PayU status
    
    switch ($status) {
        case 'COMPLETED':
            $order->order_status = 'Zamówienie opłacone';
            $order->payment->status = 'Zamówienie opłacone';
            $order->payment->external_payment_id = $externalPaymentId;
            $order->payment->save();  // Zapisz zmiany w tabeli payment
            $transactionStatus = 'success';  // Ustawienie statusu transakcji na 'success'
            break;
    
        case 'CANCELED':
            $order->payment->status = 'Płatność anulowana';
            $order->payment->save();  // Zapisz zmiany w tabeli payment
            $transactionStatus = 'canceled';  // Ustawienie statusu transakcji na 'canceled'
            break;
    
        case 'PENDING':
            $order->order_status = 'Oczekiwanie na płatność';
            $order->payment->status = 'Oczekiwanie na płatność';
            $order->payment->save();  // Zapisz zmiany w tabeli payment
            $transactionStatus = 'pending';  // Ustawienie statusu transakcji na 'pending'
            break;
    
        case 'WAITING_FOR_CONFIRMATION':
            $order->order_status = 'Oczekiwanie na potwierdzenie';
            $order->payment->status = 'Oczekiwanie na potwierdzenie';
            $order->payment->external_payment_id = $externalPaymentId;
            $order->payment->save();  // Zapisz zmiany w tabeli payment
            $transactionStatus = 'waiting_for_confirmation';  // Ustawienie statusu transakcji na 'waiting_for_confirmation'
            break;
    
        default:
            $order->order_status = 'Nieznany błąd płatności';
            $transactionStatus = 'error';  // Ustawienie statusu transakcji na 'error' w przypadku błędu
            break;
    }
    
    // Zapisz zmiany w tabeli zamówienia
    $order->save();

    logger("Zamówienie ID {$orderId} zaktualizowane: status = {$transactionStatus}.");

    // Przekierowanie na continueUrl z odpowiednimi parametrami
    $continueUrl = route('payment.success', [
        'orderId' => $orderId,
        'status' => $transactionStatus,
    ]);

    return response()->json([
        'status' => 'SUCCESS',
        'message' => 'Status zamówienia zaktualizowany.',
        'continueUrl' => $continueUrl,
    ]);
}




//dd("Płatność zakończona sukcesem! ID zamówienia: $orderId");
public function success(Request $request)
{
    $orderId = $request->query('orderId');

    // Zapisz orderId do sesji
    session(['orderId' => $orderId]);

    // Przekierowanie na stronę z potwierdzeniem płatności
    return redirect()->route('payment.status');
}
    

public function download_status_payment(Request $request)
{
    
    // Pobierz zamówienie z relacją 'payment'
    $payment = Detail_Order::with('payment')->where('order_id', $request->orderId)->first();

    // Sprawdź, czy zamówienie istnieje
    if (is_null($payment)) {
        return $responseContent = json_encode(['success' => false,'message' => 'Zamówienie nie zostało znalezione!'], JSON_UNESCAPED_UNICODE,404);
    }

    // Zwrot odpowiedzi z danymi zamówienia
    return response()->json([
        'order_id' => $payment->order_id,
        'payment_status' => $payment->payment->status ?? 'Brak statusu płatności', // Bezpieczna nawigacja
        'payment_id' => $payment->payment->payment_id ?? 'Brak ID płatności', // Bezpieczna nawigacja
        'total'=> $payment->total,
        'uptade_at' => $payment->updated_at,
    ]);
}

}