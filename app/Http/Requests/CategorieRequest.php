<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Contracts\Validation\Validator;
use Illuminate\Http\Exceptions\HttpResponseException;


class CategorieRequest extends FormRequest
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
            'name' => 'required|string|max:50',
        
            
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
            'name.required' => 'Pole nazwa jest wymagane',
            'name.string' => 'Pole nazwa musi być typu string',
            'name.max' => 'Pole nazwa może zawierać maksymalnie 50 znaków',
            
            
        ];
        return $rules;
    }
}
