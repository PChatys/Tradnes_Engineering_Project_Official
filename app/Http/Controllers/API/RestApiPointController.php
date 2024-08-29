<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Http\Requests\PointRequest;
use App\Models\Points;
use Illuminate\Http\Request;
use App\Http\Requests\UpdatePointRequest;

class RestApiPointController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {

        $points = Points::all();
        if ($points->isEmpty()) {
            return $responseContent = json_encode(['success' => false, 'message' => 'Brak punktów w bazie danych!'], JSON_UNESCAPED_UNICODE, 404);
        } else {
            return response()->json($points);
        }
        
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(PointRequest $request)
    {
        $data = $request->validated();
        $points = new Points();
        $points->user_id = $data['user_id'];
        $points->points = $data['points'];
        $points->client_id = $data['client_id'];
        $points->seller_id = $data['seller_id'];
        $points->save();
        return $responseContent = json_encode(['success' => true,'message' => 'Punkty zostały dodane pomyślnie!'], JSON_UNESCAPED_UNICODE,200);    
    
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(Points $points)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update($id , UpdatePointRequest $request)
    {
        $data = $request->validated();
        $points = Points::find($id);
        if($points != null)
        {
            $points->user_id = $data['user_id']??$points->user_id;
            $points->points = $data['points']??$points->points;
            $points->client_id = $data['client_id']??$points->client_id;
            $points->seller_id = $data['seller_id']??$points->seller_id;
            $points->save();
            return $responseContent = json_encode(['success' => true,'message' => 'Punkty zostały zaktualizowane pomyślnie!'], JSON_UNESCAPED_UNICODE,200);    
        }
        else
        {
            return $responseContent = json_encode(['success' => false,'message' => 'Punkty nie zostały zaktualizowane!'], JSON_UNESCAPED_UNICODE,404);    
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        
        $points = Points::find($id);
        if($points != null)
        {
            $points->delete();
            return $responseContent = json_encode(['success' => true,'message' => 'Punkty zostały usunięte pomyślnie!'], JSON_UNESCAPED_UNICODE,200);    
        }
        else
        {
            return $responseContent = json_encode(['success' => false,'message' => 'Punkty nie zostały usunięte!'], JSON_UNESCAPED_UNICODE,404);    
        }
    }
}
