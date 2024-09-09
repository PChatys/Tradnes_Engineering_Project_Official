<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Http\Requests\OrderArchiveRequest;
use App\Models\Order_Archive;
use Illuminate\Http\Request;
use App\Models\Detail_Order;

class RestApiOrderArchiveController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(OrderArchiveRequest $request)
    {
        $data = $request->validated();  

        $order = Detail_Order::find($data['order_id']);
        if(!$order)
        {
            return $responseContent = json_encode(['success' => false,'message' => 'Brak zamówienia w bazie danych!'], JSON_UNESCAPED_UNICODE,404);
        }

        $order_archive = new Order_Archive();
        $order_archive->order_id = $data['order_id'];
        $order_archive = $order->payment_id;
        $order_archive = $order -> total;
        $order_archive = $order -> status;
        // tu zaczyna się problem

    }

    /**
     * Display the specified resource.
     */
    public function show(Order_Archive $order_Archive)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Order_Archive $order_Archive)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Order_Archive $order_Archive)
    {
        //
    }
}
