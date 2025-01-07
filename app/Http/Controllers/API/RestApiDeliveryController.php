<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Http\Requests\OrderRequest;
use App\Models\Delivery;
use Illuminate\Http\Request;
use App\Models\Order_Seller;

class RestApiDeliveryController extends Controller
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
    // public function store(Request $request)
    // {
    //     $order_seller = Order_Seller::where('order_id', $request->order_id)->get();

    //      // Create delivery label
    //      foreach ($order_seller as $seller) {
    //         $deliver = Delivery::create([
    //             'order_id' => $order_id,
    //             'user_id' => $order->user_id,
    //             'seller_id' => $seller->seller_id,
    //             'company_delivery' => $seller->company_delivery,
    //         ]);
    //     }
    // }

    /**
     * Display the specified resource.
     */
    public function show(Delivery $delivery)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Delivery $delivery)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Delivery $delivery)
    {
        //
    }
}
