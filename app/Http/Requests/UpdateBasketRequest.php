<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use  Illuminate\Contracts\Validation\Validator;
use Illuminate\Http\Exceptions\HttpResponseException;
use App\Models\Product;


class UpdateBasketRequest extends FormRequest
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

            'quantity' => 'required|integer',
            'id' => 'required|integer|exists:content_basket,id',
            'quantity' => [
                'integer',
                'min:1',
                function ($attribute, $value, $fail) {
                    // Download the product based on product_id
                    $product = Product::find($this->product_id);
                    
                    // Check if the product exists and if the available quantity in the warehouse is sufficient
                    if ($product && $value > $product->quantity) {
                        $fail('Ilość zamówionych produktów przekracza dostępny stan magazynowy.');
                    }
                },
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
            
            'quantity.integer' => 'Quantity musi być liczbą',
            'quantity.min' => 'Quantity musi być większe od 0',
            'quantity.required' => 'Quantity jest wymagane',

            'id.integer' => 'Id musi być liczbą',
            'id.required' => 'Id jest wymagane',
            'id.exists' => 'Id nie istnieje w bazie danych',
        ];
        return $rules;
    }
}
