<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreLoanRequest;
use App\Http\Requests\UpdateLoanRequest;
use App\Models\Loan;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class LoanController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $loans = Loan::with(['book:id,judul', 'user:id,name'])
            ->where('user_id', $request->user()->id)
            ->latest()
            ->get();

        return response()->json(['data' => $loans]);
    }

    public function show(Request $request, Loan $loan): JsonResponse
    {
        if ($loan->user_id !== $request->user()->id) {
            return response()->json([
                'message' => 'Anda hanya boleh melihat peminjaman milik sendiri.',
            ], 403);
        }

        return response()->json(['data' => $loan->load(['book:id,judul', 'user:id,name'])]);
    }

    public function store(StoreLoanRequest $request): JsonResponse
    {
        $loan = Loan::create([
            ...$request->validated(),
            'user_id' => $request->user()->id, // selalu milik pengguna yang sedang login
            'status' => $request->input('status', 'Dipinjam'),
        ]);

        return response()->json([
            'message' => 'Peminjaman berhasil dicatat.',
            'data' => $loan->load(['book:id,judul', 'user:id,name']),
        ], 201);
    }

    // Kepemilikan dicek di UpdateLoanRequest::authorize() -> 403
    public function update(UpdateLoanRequest $request, Loan $loan): JsonResponse
    {
        $loan->update($request->validated());

        return response()->json([
            'message' => 'Peminjaman berhasil diperbarui.',
            'data' => $loan->fresh()->load(['book:id,judul', 'user:id,name']),
        ]);
    }

    public function destroy(Request $request, Loan $loan): JsonResponse
    {
        if ($loan->user_id !== $request->user()->id) {
            return response()->json([
                'message' => 'Anda hanya boleh menghapus peminjaman milik sendiri.',
            ], 403);
        }

        $loan->delete();

        return response()->json(['message' => 'Peminjaman berhasil dihapus.']);
    }
}
