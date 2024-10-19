<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Http\Requests\UserIDRequest;
use App\Models\Seller;
use App\Models\Company;
use Illuminate\Http\Request;
use App\Http\Requests\SellerIDRequest;

class RestApiSellerController extends Controller
{
    protected $perPage = 20; // Number of records per page
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $sellers = Seller::with('company')->paginate($this->perPage);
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
    public function show(UserIDRequest $request)
    {
        $data = $request->validated();

        $seller = Seller::with('company')->where('user_id', $data['user_id'])->first();

        if($seller === null)
        {
            return $responseContent = json_encode(['success' => false,'message' => 'Sprzedawca nie istnieje w bazie danych!'], JSON_UNESCAPED_UNICODE,404);
        }

        return response()->json([
            'success' => true,
            'seller' => $seller,
            'company' => $seller->company
        ]);
        
    }

    public function showUser(SellerIDRequest $request)
    {
        $data = $request->validated();

        $user = Seller::with([
            'company', 
            'user' => function ($query) 
            {
                $query->select('id'); 
            }
        
        ])->where('seller_id', $data['seller_id'])->first();

        if($user === null)
        {
            return $responseContent = json_encode(['success' => false,'message' => 'Sprzedawca nie istnieje w bazie danych!'], JSON_UNESCAPED_UNICODE,404);
        }

        return response()->json([
            'success' => true,
            'seller' => $user,
            'company' => $user->company,
        ]);
        
    }

    
   

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Seller $sellers)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Seller $sellers)
    {
        //
    }
}
