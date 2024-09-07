<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Client;
use App\Models\Seller;
use App\Models\Company;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Support\Facades\Redirect;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log; // Add this line
use App\Models\Image_Company;

class RegisteredUserController extends Controller
{
    /**
     * Display the registration view.
     */
    public function create(): Response
    {
        return Inertia::render('Auth/Register');
    }

    /**
     * Handle an incoming registration request.
     *
     * @throws \Illuminate\Validation\ValidationException
     */
    public function store(Request $request): RedirectResponse{
        //Check user account type
        $user_account_type = $request->user_type;

        //Conver phone number to international format
        $phone_numer = $request->phone_number;
        $country_code = $request->country_code;
        $phone_number = $country_code .' '. $phone_numer;

        $request->validate([
            'email' => 'required|string|lowercase|email|max:255|unique:users,email',
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
        ]);
        
        $personalData = $request->only([
            'name' => 'required|string|max:20',
            'surname' => 'required|string|max:50',
            'phone_number' => 'nullable|string|max:15',
        ]);

        //Create user
        $user = User::create([
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'type' => $user_account_type == 'clients' ? 1 : 2,
        ]);



        if($user_account_type == 'clients'){
            //Create client with user_id
            Client::create([
                'user_id' => $user->id, 
                'name' => $request->name,
                'surname' => $request->surname,
                'street' => $request->street,
                'phone_number' => $phone_number,
                
            ]);

        
        }
        else if($user_account_type == 'sellers'){

            $companyData = $request->only([
                'company_name' => 'required|string|max:50',
                'street' => 'required|string|max:50',
                'house_number' => 'required|integer',
                'local_number' => 'required|integer',
                'city' => 'required|string|max:50',
                'zip_code' => 'required|string|max:10',
                'NIP' => 'required|string|max:20',
            ]);
            
           $company =  Company::create([
                'name' => $request->company_name,
                'street' => $request->street,
                'house_number' => $request->house_number,
                'local_number' => $request->local_number,
                'city' => $request->city,
                'zip_code' => $request->zip_code,
                'NIP' => $request->NIP,
            ]);

            //Create seller with user_id
            Seller::create([
                'user_id' => $user->id, 
                'company_id' => $company->company_id,
                'name' => $request->name,
                'surname' => $request->surname,
                'phone_number' => $phone_number,
            ]);

            Image_Company::create([
                'company_id' => $company->company_id,
                'image' => 'default.jpg',
            ]);
            
        }
        else{   return redirect()->back()->with('error', 'Nieprawidłowy rodzaj konta użytkownika'); }
    
    
        //dd($request->all());  // important to check if the data is being passed correctly
        event(new Registered($user));

        Auth::login($user);

        return redirect(route('dashboard', absolute: false));
    }

    public function store_api(Request $request){
        $myAPI_URL = 'http://127.0.0.1:8000/api/register/new';
        $response = Http::post($myAPI_URL, $request->all());
        Log::info('Response Status: ' . $response->status());
        Log::info('Response Body: ' . $response->body());
        return $response->json();
    }

        




    
}
