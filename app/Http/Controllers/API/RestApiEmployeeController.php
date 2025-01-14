<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Http\Requests\EmployeeIDRequest;
use App\Models\Employee;
use Illuminate\Http\Request;

class RestApiEmployeeController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
    }

    public function showEmployee(EmployeeIDRequest $request)
    {
        $data = $request->validated();

        $user = Employee::with([
            'user' => function ($query) 
            {
                $query->select('id'); 
            }
        
        ])->where('employee_id', $data['employee_id'])->first();

        if($user === null)
        {
            return $responseContent = json_encode(['success' => false,'message' => 'Pracownik nie istnieje w bazie danych!'], JSON_UNESCAPED_UNICODE,404);
        }

        return response()->json([
            'success' => true,
            'employee' => $user,
        ]);
        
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
    public function show(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
