<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Http\Requests\PointClientRequest;
use App\Http\Requests\PointRequest;
use App\Http\Requests\PointSellerAndClientRequest;
use App\Models\Point;
use Illuminate\Http\Request;
use App\Http\Requests\UpdatePointRequest;

class RestApiPointController extends Controller
{

    protected $perPage = 20;  // Number of records per page

    /**
     * Display a listing of the resource.
     */
    public function index()
    {

        $points = Point::paginate($this->perPage);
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

        $search = Point::where('client_id', $data['client_id'])->where('seller_id', $data['seller_id'])->first();
        if($search != null)
        {
            $points =$search->points;
            $search->points += $data['points'];
            $search->save();

        }
        else
        {
            $points = new Point();
            $points->points = $data['points'];
            $points->client_id = $data['client_id'];
            $points->seller_id = $data['seller_id'];
            $points->save();
        }
        return $responseContent = json_encode(['success' => true,'message' => 'Punkty zostały dodane pomyślnie!'], JSON_UNESCAPED_UNICODE,200);    
    }

    /**
     * Display the specified resource.
     */
    public function show_point_for_user(PointClientRequest $request)
    {
        $data = $request->validated();

        $points = Point::with([
            'seller.company' => function($query){
                $query->select('company_id','name');
            }, 
            ])->where('client_id', $data['client_id'])->paginate($this->perPage);
        if($points)
        {
            return response()->json($points);
        }
        else
        {
            return $responseContent = json_encode(['success' => false,'message' => 'Brak punktów w bazie danych dla danego użytkownika!'], JSON_UNESCAPED_UNICODE,404);
        }   
        
    }

    public function show_point_for_user_shop(PointSellerAndClientRequest $request)
    {
        $data = $request->validated();

        $points = Point::where('client_id', $data['client_id'])->where('seller_id', $data['seller_id'])->first();
        if($points)
        {
            return response()->json($points);
        }
        else
        {
            return $responseContent = json_encode(['success' => false,'message' => 'Brak punktów w bazie danych dla danego użytkownika!'], JSON_UNESCAPED_UNICODE,404);
        } 

        
    }




    /**
     * Update the specified resource in storage.
     */
    public function update($id , UpdatePointRequest $request)
    {
        //No update
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        
        $points = Point::find($id);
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
