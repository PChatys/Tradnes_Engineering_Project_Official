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
        // Retrieve the user type from the request data
        
        // Base validation rules
        $user = User::find($this->input('id'));
        $user_account_type = $user->type;
        $rules = [
            'id' => 'required|integer',
            'type'=> 'integer',
            //'email' => 'string|lowercase|email|max:255|unique:users,email',
            //'password' => ['required', 'confirmed', Rules\Password::defaults()],
            'name' => 'required|string|max:20',
            'surname' => 'required|string|max:50',
            'phone_number' => 'nullable|string|max:15',
        ];

        
        if($user_account_type == 1)
        {
            $rules = array_merge($rules, [
                'name' => 'required|string|max:20',
                'surname' => 'required|string|max:50',
                'street' => 'nullable|string|max:50',
                'house_number' => 'nullable|string',
                'apartment_number' => 'nullable|string',
                'city' => 'nullable|string|max:50',
                'zip_code' => 'nullable|string|max:10',

            ]);

        }

        // Add conditional rules based on user type
        else if ($user_account_type == 2) {
            $rules = array_merge($rules, [
                'company_name' => 'required|string|max:50',
                'street' => 'required|string|max:50',
                'house_number' => 'required|string',
                'local_number' => 'required|string',
                'city' => 'required|string|max:50',
                'zip_code' => 'required|string|max:10',
                'NIP' => 'required|string|max:20|unique:company',
            ]);
        }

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
            //'email.email' => 'E-mail musi być poprawny.',
            //'email.unique' => 'E-mail jest już zajęty.',

            'password.required' => 'Hasło jest wymagane.',
            'password.confirmed' => 'Hasła nie są takie same.',
            'password.min' => 'Hasło musi mieć co najmniej 8 znaków.',

            'name.required' => 'Imię jest wymagane.',
            'surname.required' => 'Nazwisko jest wymagane.',
        ];

        if ($user_account_type === 'sellers') 
        {
            $rules = array_merge($rules, [
            'company_name.required' => 'Nazwa firmy jest wymagana.',
            'street.required' => 'Ulica jest wymagana.',
            
            'NIP.required' => 'NIP jest wymagany.',
            'NIP.unique' => 'NIP jest już zajęty.',
            ]);
        }

        return $rules;
    }
}
