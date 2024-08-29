<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Sellers;
use App\Models\Company;
use Illuminate\Http\Request;

class RestApiSellerController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $sellers = Sellers::with('company')->get();
        if($sellers->isEmpty())
        {
            return $responseContent = json_encode(['success' => false,'message' => 'Brak sprzedawców w bazie danych!'], JSON_UNESCAPED_UNICODE,404);
        }
        else{  return response()->json($sellers); }

        
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        // Register is controler
    }

    /**
     * Display the specified resource.
     */
    public function show(Sellers $sellers)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Sellers $sellers)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Sellers $sellers)
    {
        //
    }
}
