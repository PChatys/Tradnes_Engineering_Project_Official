<?php

namespace App\Http\Requests;

use App\Models\Shopping_session;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Contracts\Validation\Validator;
use Illuminate\Http\Exceptions\HttpResponseException;
use Illuminate\Support\Facades\DB;
use App\Models\Content_basket;



class OrderRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    /*
    public function authorize(): bool
    {
        return false;
    }
        */

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        // Retrieve the user type from the request data
        
        // Base validation rules
        $rules = [
            /* TO ZOSTANIE WYKORZYTSANE JAK PODŁĄCZYMY ZEWNĘTRZNE API Z FIRMĄ KURIERSKĄ !!!
            'sellers' => 'required|array',
            'sellers.*.seller_id' => 'required|integer|exists:users,id',
            'sellers.*couries_id' => 'required|integer|exists:couriers,id',
            'sellers.*couries.*.address' => 'required|string|max:255',
            'sellers.*couries.*.city' => 'required|string|max:255',
            'sellers.*couries.*.postal_code' => 'required|string|max:255',
            'sellers.*couries.*.phone' => 'required|string|max:255',
            'sellers.*couries.*.email' => 'required|email',
            'sellers.*couries.*.price' => 'required|numeric',
            */
            
            'user_id' => [
                'required',
                'integer',
                'exists:users,id',
                function ($attribute, $value, $fail) {
                    // Check if the user has a shopping session
                    $shoppingSessionExists = Shopping_session::where('user_id', $value)->exists();
                    if ($shoppingSessionExists) 
                    {
                        
                        // Check if the shopping session has items in the basket
                        $hasItems = Content_basket::join('basket', 'content_basket.basket_id', '=', 'basket.basket_id')
                                                ->join('shopping_sessions', 'basket.session_id', '=', 'shopping_sessions.session_id')
                                                ->where('shopping_sessions.user_id', $value)
                                                ->exists();
                        if(!$hasItems) 
                        {
                            $fail('Koszyk jest pusty dla podanego użytkownika.');
                        }
                    }
                    else{ $fail('Koszyk nie istnieje dla podanego użytkownika.'); }
                }
        
            ],
        ];
        


        return $rules;
    }

    public function failedValidation(Validator $validator)
    {
        $errors = $validator->errors();
        $response = response()->json([
            'success' => false,
            'message' => 'Błąd walidacji danych!',
            'data' => $errors
        ]);
    
       
        $responseContent = json_encode([
            'success' => false,
            'message' => 'Błąd walidacji danych!',
            'data' => $errors
        ], JSON_UNESCAPED_UNICODE);
    
        throw new HttpResponseException(response($responseContent, 422, [
            'Content-Type' => 'application/json; charset=utf-8'
        ]));
    }

    public function messages()
    {
        
        $rules= [

            'user_id.required' => 'Użytkownik jest wymagany',
            'user_id.integer' => 'Użytkownik musi być liczbą całkowitą',
            'user_id.exists' => 'Użytkownik nie istnieje',
            
        ];
        
        return $rules;
    }
}
