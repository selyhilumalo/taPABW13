<?php

namespace App\Http\Requests;

use Illuminate\Auth\Access\AuthorizationException;
use Illuminate\Foundation\Http\FormRequest;

class UpdateLoanRequest extends FormRequest
{
    // Hanya pemilik peminjaman yang boleh mengubah -> selain itu 403
    public function authorize(): bool
    {
        return $this->route('loan')->user_id === $this->user()->id;
    }

    protected function failedAuthorization(): void
    {
        throw new AuthorizationException('Anda hanya boleh mengubah peminjaman milik sendiri.');
    }

    public function rules(): array
    {
        return [
            'book_id' => ['sometimes', 'required', 'integer', 'exists:books,id'],
            'tanggal_pinjam' => ['sometimes', 'required', 'date'],
            'tanggal_kembali' => ['nullable', 'date', 'after_or_equal:tanggal_pinjam'],
            'status' => ['sometimes', 'required', 'in:Dipinjam,Dikembalikan'],
        ];
    }

    public function messages(): array
    {
        return (new StoreLoanRequest)->messages();
    }
}
