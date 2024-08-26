<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Http\Requests\RegisterRequest;
use App\Http\Requests\UpdateUserDataRequest;
use App\Models\User;
use App\Models\Sellers;
use App\Models\Clients;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use App\Models\Company;
use App\Models\Image_Company;

class UserController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
  
        // Przykład: Zwrócenie listy użytkowników
        $users = User::all();
        return response()->json($users);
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
    public function show(User $user)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update($id, UpdateUserDataRequest $request)
    {
        // walidation request
        $user = User::find($id);

        //dd($data);
    
        // check if user exist
        if ($user) {
            $request->merge(['type' => $user->type]);
            $data = $request->validated();
            // update user
            /*$user->email = $data['email'];
            if (!empty($data['password'])) {
                $user->password = Hash::make($data['password']);
            }
                */
            
    
            // check type user
            $user_type = $user->type;
           
    
            if ($user_type == 1) { // typ client
                $client = Clients::where('user_id', $id)->first();
                if ($client) {
                    $client->name = $data['name'];
                    $client->surname = $data['surname'];
                    $client->street = $data['street'] ?? $client->street;
                    $client->house_number = $data['house_number'] ?? $client->house_number;
                    $client->apartment_number = $data['apartment_number'] ?? $client->apartment_number;
                    $client->city = $data['city'] ?? $client->city;
                    $client->zip_code = $data['zip_code'] ?? $client->zip_code;
                    $client->phone_number = $data['phone_number'] ?? $client->phone_number;
                    //dd($client);
                    $client->save();
                }

            } elseif ($user_type == 2) { // Type seller
                $seller = Sellers::where('user_id', $id)->first();
                if ($seller) {
                    $seller->name = $data['name'];
                    $seller->surname = $data['surname'];
                    $seller->phone_number = $data['phone_number'];
                    $seller->save();
    
                    $company = Company::where('id', $seller->company_id)->first();
                    if ($company) {
                        $company->name = $data['company_name'];
                        $company->street = $data['street'];
                        $company->house_number = $data['house_number'];
                        $company->local_number = $data['local_number'];
                        $company->city = $data['city'];
                        $company->zip_code = $data['zip_code'];
                        $company->NIP = $data['NIP'];
                        $company->save();
                    }
                }
            }
            $user->save();
            return response()->json(['message' => 'Uzytkownik zostal pomyslnie zaktualizowany'], 200);
        } else {
            return response()->json(['error' => 'Nie znaleziono uzytkownika'], 404);
        }
    }
    

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $user = User::find($id);
        if($user!=null)
        {
            // delete client 
            $client = Clients::where('user_id', $id)->first();
            if($client){$client->delete();}

            // delete seller
            $seller = Sellers::where('user_id', $id)->first();
            if($seller){
                $seller->delete();

                
                $comapny_id = $seller->company_id;
                $company = Company::find($comapny_id);
                if($company){$company->delete();}

                $image_company = Image_Company::where('company_id', $comapny_id)->first();
                if($image_company){$image_company->delete();}
            }

            $user->delete();
            return response()->json(['message' => 'Uzytkownik zostal pomyslnie usuniety']);
        }
        else
        {
            return response()->json(['message' => 'Nie znaleziono uzytkownika']);
        }
    }
}
