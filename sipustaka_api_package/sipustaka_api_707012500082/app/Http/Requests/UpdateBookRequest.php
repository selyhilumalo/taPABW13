<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateBookRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        // 'sometimes' = boleh tidak dikirim, tetapi kalau dikirim tidak boleh kosong/salah
        return [
            'judul' => ['sometimes', 'required', 'string', 'max:150'],
            'penulis' => ['sometimes', 'required', 'string', 'max:100'],
            'penerbit' => ['sometimes', 'required', 'string', 'max:100'],
            'tahun_terbit' => ['sometimes', 'required', 'integer', 'between:1900,'.date('Y')],
            'stok' => ['sometimes', 'required', 'integer', 'min:0'],
            'cover' => ['nullable', 'file', 'mimes:jpg,jpeg,png', 'max:2048'],
        ];
    }

    public function messages(): array
    {
        return (new StoreBookRequest)->messages();
    }
}
