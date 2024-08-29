<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Http\Requests\PrizeUsedRequest;
use App\Models\Prizes_Used;
use Illuminate\Http\Request;
use App\Http\Requests\UpdatePrizeUsedRequest;

class RestApiPrizeUsedController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $prizes_used = Prizes_Used::all();
        if( $prizes_used->isEmpty())
        {
            return $responseContent = json_encode(['success' => false,'message' => 'Brak użytych nagród w bazie danych!'], JSON_UNESCAPED_UNICODE,404);
        }
        else{ return response()->json($prizes_used); }
       
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(PrizeUsedRequest $request)
    {
        $data = $request->validated();
        $prizes_used = new Prizes_Used();
        $prizes_used->prize_id = $data['prize_id'];
        $prizes_used->user_id = $data['user_id'];
        $prizes_used->used_date = $data['used_date'];
        $prizes_used->save();
        return $responseContent = json_encode(['success' => true,'message' => 'Nagroda została dodana pomyślnie!'], JSON_UNESCAPED_UNICODE,200);    
    }
    /**
     * Display the specified resource.
     */
    public function show(Prizes_Used $prizes_Used)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update($id, UpdatePrizeUsedRequest $request)
    {
        $data = $request->validated();
        $prizes_used = Prizes_Used::find($id);
        if($prizes_used != null)
        {
            $prizes_used->prize_id = $data['prize_id']??$prizes_used->prize_id;
            $prizes_used->user_id = $data['user_id']??$prizes_used->user_id;
            $prizes_used->used_date = $data['used_date']??$prizes_used->used_date;
            $prizes_used->save();
            return $responseContent = json_encode(['success' => true,'message' => 'Nagroda została zaktualizowana pomyślnie!'], JSON_UNESCAPED_UNICODE,200);    
        }
        else
        {
            return $responseContent = json_encode(['success' => false,'message' => 'Nagroda nie istnieje!'], JSON_UNESCAPED_UNICODE,404);    
        }
        
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        
        $prizes_used = Prizes_Used::find($id);
        if($prizes_used != null)
        {
            $prizes_used->delete();
            return $responseContent = json_encode(['success' => true,'message' => 'Nagroda została usunięta pomyślnie!'], JSON_UNESCAPED_UNICODE,200);    
        }
        else
        {
            return $responseContent = json_encode(['success' => false,'message' => 'Nagroda nie istnieje!'], JSON_UNESCAPED_UNICODE,404);    
        }
    }
}
