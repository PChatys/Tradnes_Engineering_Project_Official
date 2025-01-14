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
        return [
            'id.required' => 'Pole id jest wymagane',
            'id.integer' => 'Pole id musi być liczbą',
            'id.exists' => 'Podany id nie istnieje',
            'name.string' => 'Pole name musi być tekstem',
            'name.max' => 'Pole name nie może być dłuższe niż :max znaków',
            'surname.string' => 'Pole surname musi być tekstem',
            'surname.max' => 'Pole surname nie może być dłuższe niż :max znaków',
            'street.string' => 'Pole street musi być tekstem',
            'street.max' => 'Pole street nie może być dłuższe niż :max znaków',
            'house_number.string' => 'Pole house_number musi być tekstem',
            'house_number.max' => 'Pole house_number nie może być dłuższe niż :max znaków',
            'apartment_number.string' => 'Pole apartment_number musi być tekstem',
            'apartment_number.max' => 'Pole apartment_number nie może być dłuższe niż :max znaków',
            'city.string' => 'Pole city musi być tekstem',
            'city.max' => 'Pole city nie może być dłuższe niż :max znaków',
            'zip_code.string' => 'Pole zip_code musi być tekstem',
            'zip_code.max' => 'Pole zip_code nie może być dłuższe niż :max znaków',
            'company_name.string' => 'Pole company_name musi być tekstem',
            'company_name.max' => 'Pole company_name nie może być dłuższe niż :max znaków',
            'local_number.string' => 'Pole local_number musi być tekstem',
            'local_number.max' => 'Pole local_number nie może być dłuższe niż :max znaków',
            'NIP.string' => 'Pole NIP musi być tekstem',
            'NIP.max' => 'Pole NIP nie może być dłuższe niż :max znaków',
            'NIP.unique' => 'Podany NIP jest już zajęty',
        ];
    }
}
