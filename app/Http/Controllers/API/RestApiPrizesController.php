<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Prizes;
use Illuminate\Http\Request;
use App\Http\Requests\PrizeRequest;
use App\Http\Requests\UpdatePrizeRequest;
use App\Models\Prizes_Used;

class RestApiPrizesController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $prizes = Prizes::all();
        return response()->json($prizes);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(PrizeRequest $request)
    {
        $data = $request->validated();
        $prizes = new Prizes();
        $prizes->seller_id = $data['seller_id'];
        $prizes->min_points = $data['min_points'];
        $prizes->type_discount = $data['type_discount'];
        $prizes->discount = $data['discount'];
        $prizes->name = $data['name'];
        $prizes->start_date = $data['start_date'];
        $prizes->end_date = $data['end_date'];
        $prizes->save();
        return $responseContent = json_encode(['success' => true,'message' => 'Nagroda została dodana pomyślnie!'], JSON_UNESCAPED_UNICODE,200);    

    
    }

    /**
     * Display the specified resource.
     */
    public function show(Prizes $prizes)
    {
        
    }

    /**
     * Update the specified resource in storage.
     */
    public function update($id, UpdatePrizeRequest $request)
    {
        $data = $request->validated();
        $prizes = Prizes::find($id);
        if($prizes != null)
        {
            $prizes->seller_id = $data['seller_id']??$prizes->seller_id;
            $prizes->min_points = $data['min_points']??$prizes->min_points;
            $prizes->type_discount = $data['type_discount']??$prizes->type_discount;
            $prizes->discount = $data['discount']??$prizes->discount;
            $prizes->name = $data['name']??$prizes->name;
            $prizes->start_date = $data['start_date']??$prizes->start_date;
            $prizes->end_date = $data['end_date']??$prizes->end_date;
            $prizes->save();
            return $responseContent = json_encode(['success' => true,'message' => 'Nagroda została zaktualizowana pomyślnie!'], JSON_UNESCAPED_UNICODE,200);
        }
        else
        {
            return $responseContent = json_encode(['success' => true,'message' => 'Nagroda nie została znaleziona'], JSON_UNESCAPED_UNICODE,404);
        }     
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        $prizes = Prizes::find($id);
        if($prizes != null)
        {
            $prize_used = Prizes_Used::where('prize_id',$id)->get();
            $prizes->delete();
            return $responseContent = json_encode(['success' => true,'message' => 'Nagroda została usunięta pomyślnie!'], JSON_UNESCAPED_UNICODE,200);
        }
        else
        {
            return $responseContent = json_encode(['success' => true,'message' => 'Nagroda nie została znaleziona'], JSON_UNESCAPED_UNICODE,404);
        }
    }
}
