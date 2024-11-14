<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Http\Requests\UserArchiveRequest;
use App\Models\User_Archive;
use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Client;
use App\Models\Seller;
use App\Models\Company;
use App\Models\Image_Company;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;

use App\Http\Controllers\API\RestApiMessageArchiveController;
use App\Models\Employee;

class RestApiUserArchiveController extends Controller
{
    /**
     * Store a newly created resource in storage.
     */
    public function store(UserArchiveRequest $request)
    {
        $user_session_id = Auth::id();

        if($user_session_id != $request->user_id && Client::where('user_id',$user_session_id)->exists() == false || Seller::where('user_id',$user_session_id)->exists() == false && $user_session_id!= $request->user_id || Employee::where('user_id',$user_session_id)->exists() == false){
            return $responseContent = json_encode(['success' => false,'message' => 'Brak dostępu'], JSON_UNESCAPED_UNICODE,403);
        }
        // Start a database transaction
        DB::beginTransaction();

        try {
            $data = $request->validated();
            $user_id = $data['user_id'];
            
            // Archive user
            $archive_user_Controller = new RestApiMessageArchiveController();
            $archive_user_Controller->archive_users($user_id);

            $user = User::find($user_id);
            if ($user != null) {
                // Delete client
                $client = Client::where('user_id', $user_id)->first();
                if ($client) { 
                    $client->delete(); 
                }

                // Delete seller
                $seller = Seller::where('user_id', $user_id)->first();
                if ($seller) {
                    $seller->delete();

                    $company_id = $seller->company_id;
                    $company = Company::find($company_id);
                    if ($company) { 
                        $company->delete(); 
                    }

                    $image_company = Image_Company::where('company_id', $company_id)->first();
                    if ($image_company) {
                        $image_company->delete();
                    }
                }

                $user->delete();

                // Commit the transaction
                DB::commit();

                return response()->json(['success' => true, 'message' => 'Użytkownik został usunięty.'], 200, [], JSON_UNESCAPED_UNICODE);
            } else {
                // Rollback the transaction
                DB::rollBack();

                return response()->json(['success' => false, 'message' => 'Nie znaleziono użytkownika'], 404, [], JSON_UNESCAPED_UNICODE);
            }
        } catch (\Exception $e) {
            // Rollback the transaction in case of error
            DB::rollBack();

            // Log the error message or handle it as needed
            return response()->json(['success' => false, 'message' => 'Wystąpił błąd podczas usuwania użytkownika'], 500, [], JSON_UNESCAPED_UNICODE);
        }
    }

   
}
