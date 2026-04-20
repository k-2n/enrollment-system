<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class EnrollmentRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'parent.full_name' => 'required|string|max:255',
            'parent.email' => 'required|email|max:255',
            'parent.contact_number' => 'required|string|max:32',
            
            'child.first_name' => 'required|string|max:255',
            'child.middle_name' => 'nullable|string|max:255',
            'child.last_name' => 'required|string|max:255',
            'child.suffix' => 'nullable|string|max:255',
            'child.birthdate' => 'required|date',

            'child.relationship' => 'required|string|max:255',
        ];
    }
}
