<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Client;
use Illuminate\Http\Request;

class ClientsController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    protected $perPage = 20;
    public function index(Request $request)
    {
        $clients = Client::paginate($this->perPage);
        if($clients->isEmpty())
        {
            return $responseContent = json_encode(['success' => false,'message' => 'Brak klientów w bazie danych!'], JSON_UNESCAPED_UNICODE,404);
        }
        else{  return response()->json($clients); }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(Client $clients)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Client $clients)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        
    }
}
