<?php

namespace App\Http\Requests;

use App\Models\User;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Contracts\Validation\Validator;
use Illuminate\Http\Exceptions\HttpResponseException;
use Illuminate\Validation\Rules;

class UpdateUserDataRequest extends FormRequest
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
    // Pobranie id użytkownika z danych wejściowych
    $user_id = $this->input('id');

    // Jeśli id nie jest przekazane, rzucamy wyjątek
    if (!$user_id) {
        return [
            'id' => 'required|integer|exists:users,id', // Dodajemy walidację, by id było wymagane
        ];
    } else {
        // Wyszukaj użytkownika po id
        $user = User::find($user_id);
        $user_account_type = $user->type;

        // Inicjalizacja zasad walidacji
        $rules = [
            'id' => 'required|integer|exists:users,id',
        ];

        // Dodaj zasady walidacji w zależności od typu użytkownika
        if ($user_account_type == 1) {
            $rules = array_merge($rules, [
                'name' => 'string|max:20',
                'surname' => 'string|max:50',
                'street' => 'string|max:50',
                'house_number' => 'string|max:15',
                'apartment_number' => 'string|max:15',
                'city' => 'string|max:50',
                'zip_code' => 'string|max:10',
            ]);
        } elseif ($user_account_type == 2) {
            $rules = array_merge($rules, [
                'company_name' => 'string|max:50',
                'street' => 'string|max:50',
                'house_number' => 'string|max:15',
                'local_number' => 'string|max:15',
                'city' => 'string|max:50',
                'zip_code' => 'string|max:10',
                'NIP' => 'string|max:20|unique:company',
            ]);
        }

        return $rules;
    }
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
        $user_id = $this->input('id');
        $user = User::find($user_id);
        $user_account_type = $user->type;
        dd($user_account_type);
        $rules= [

            'id.required' => 'Identyfikator użytkownika jest wymagany.',
            'id.integer' => 'Identyfikator użytkownika musi być liczbą całkowitą.',

        ];

       


        return $rules;
    }
}
