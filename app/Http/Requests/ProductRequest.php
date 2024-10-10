<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Contracts\Validation\Validator;
use Illuminate\Http\Exceptions\HttpResponseException;


class ProductRequest extends FormRequest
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

            //'email' => 'required|string|lowercase|email|max:255|unique:users,email',
            'seller_id' => 'required|integer|exists:sellers,seller_id',
            'name' => 'required|string|max:255',
            'description' => 'required|string|max:2000',
            'price' => 'required|numeric',
            'quantity' => 'required|integer',
            'condition' => 'required|string',
            'category_id' => 'required|integer|exists:categories,category_id',
            'image_name' => 'required|string|max:255',
            'image_file' => 'required|image|mimes:jpeg,png,jpg|max:2048',
            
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
        $user_account_type = $this->input('user_type');
        $rules= [

            'seller_id.required' => 'Id sprzedawcy jest wymagane',
            'seller_id.exists' => 'Id sprzedawcy musi istnieć w tabeli sprzedawców',

            'name.required' => 'Nazwa produktu jest wymagana',
            'name.max' => 'Nazwa produktu nie może być dłuższa niż 255 znaków',

            'description.required' => 'Opis produktu jest wymagany',
            'description.max' => 'Opis produktu nie może być dłuższy niż 2000 znaków',

            'price.required' => 'Cena produktu jest wymagana',
            'price.numeric' => 'Cena produktu musi być liczbą',

            'quantity.required' => 'Ilość produktu jest wymagana',
            'quantity.integer' => 'Ilość produktu musi być liczbą całkowitą',

            'condition.required' => 'Stan produktu jest wymagany',

            'category_id.required' => 'Id kategorii produktu jest wymagane',
            'category_id.exists' => 'Id kategorii musi istnieć w tabeli kategorii',
            
            'image_name.required' => 'Nazwa obrazka jest wymagana',

        ];



        return $rules;
    }
}
