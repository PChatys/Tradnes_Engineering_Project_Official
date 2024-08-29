<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Conditions_for_awarding_points;
use Illuminate\Http\Request;
use App\Http\Requests\ConditionsForAwardingPointsRequest;
use App\Http\Requests\UpdateConditionsForAwardingPointsRequest;
use Illuminate\Validation\ConditionalRules;

class RestApiConditionsForAwardingPointsController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $conditions_for_awarding_points = Conditions_for_awarding_points::select('id','seller_id','amount_divisor','points','start_date','end_date')->get();
        if($conditions_for_awarding_points->isEmpty())
        {
            return $responseContent = json_encode(['success' => false,'message' => 'Brak warunków przyznawania punktów w bazie danych!'], JSON_UNESCAPED_UNICODE,404);
        }
        else{  return response()->json($conditions_for_awarding_points); }
        
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(ConditionsForAwardingPointsRequest $request)
    {
        $data = $request->validated();
        $conditions_for_awarding_points = new Conditions_for_awarding_points();
        $conditions_for_awarding_points->seller_id = $data['seller_id'];
        $conditions_for_awarding_points->amount_divisor = $data['amount_divisor'];
        $conditions_for_awarding_points->points = $data['points'];
        $conditions_for_awarding_points->start_date = $data['start_date'];
        $conditions_for_awarding_points->end_date = $data['end_date'];
        $conditions_for_awarding_points->save();
        return $responseContent = json_encode(['success' => true,'message' => 'Warunki przyznawania punktów zostały dodane pomyślnie!'], JSON_UNESCAPED_UNICODE,200);    
    }
    

    /**
     * Display the specified resource.
     */
    public function show($id)
    {
        $conditions_for_awarding_points = Conditions_for_awarding_points::select('id','seller_id','amount_divisor','points','start_date','end_date')->where('id',$id)->get();
        if($conditions_for_awarding_points->isEmpty())
        {
            return $responseContent = json_encode(['success' => false,'message' => 'Warunki przyznawania punktów nie istnieją!'], JSON_UNESCAPED_UNICODE,404);
        }
        else{ return response()->json($conditions_for_awarding_points); }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update($id , UpdateConditionsForAwardingPointsRequest $request)
    {
        $conditions_for_awarding_points = Conditions_for_awarding_points::find($id);
        $data = $request->validated();

        if($conditions_for_awarding_points != null)
        {
            $conditions_for_awarding_points->seller_id = $data['seller_id']??$conditions_for_awarding_points->seller_id;
            $conditions_for_awarding_points->amount_divisor = $data['amount_divisor']??$conditions_for_awarding_points->amount_divisor;
            $conditions_for_awarding_points->points = $data['points']??$conditions_for_awarding_points->points;
            $conditions_for_awarding_points->start_date = $data['start_date']??$conditions_for_awarding_points->start_date;
            $conditions_for_awarding_points->end_date = $data['end_date']??$conditions_for_awarding_points->end_date;
            $conditions_for_awarding_points->save();
            return $responseContent = json_encode(['success' => true,'message' => 'Warunki przyznawania punktów zostały zaktualizowane pomyślnie!'], JSON_UNESCAPED_UNICODE,200);    
        }
        else
        {
            return $responseContent = json_encode(['success' => false,'message' => 'Warunki przyznawania punktów nie istnieją!'], JSON_UNESCAPED_UNICODE,404);    
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Conditions_for_awarding_points $conditions_for_awarding_points)
    {
        $conditions_for_awarding_points = Conditions_for_awarding_points::find($conditions_for_awarding_points);
        if($conditions_for_awarding_points != null)
        {
            $conditions_for_awarding_points->delete();
            return $responseContent = json_encode(['success' => true,'message' => 'Warunki przyznawania punktów zostały usunięte pomyślnie!'], JSON_UNESCAPED_UNICODE,200);    
        }
        else
        {
            return $responseContent = json_encode(['success' => false,'message' => 'Warunki przyznawania punktów nie istnieją!'], JSON_UNESCAPED_UNICODE,404);    
        }
    }

    public function show_by_seller($id)
    {
        $conditions_for_awarding_points = Conditions_for_awarding_points::select('id','seller_id','amount_divisor','points','start_date','end_date')->where('seller_id',$id)->get();
        if($conditions_for_awarding_points->isEmpty())
        {
            return $responseContent = json_encode(['success' => false,'message' => 'Brak warunków przyznawania punktów dla danego sprzedawcy!'], JSON_UNESCAPED_UNICODE,404);
        }
        else{  return response()->json($conditions_for_awarding_points); }
    }
}
