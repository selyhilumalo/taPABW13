<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreBookRequest;
use App\Http\Requests\UpdateBookRequest;
use App\Models\Book;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Symfony\Component\HttpFoundation\Response;

class BookController extends Controller
{
    // GET /api/books (publik) - dukung pencarian ?q=
    public function index(Request $request): JsonResponse
    {
        $q = trim((string) $request->query('q', ''));

        $books = Book::query()
            ->when($q !== '', fn ($query) => $query->where(function ($sub) use ($q) {
                $sub->where('judul', 'like', "%{$q}%")
                    ->orWhere('penulis', 'like', "%{$q}%")
                    ->orWhere('penerbit', 'like', "%{$q}%");
            }))
            ->orderBy('id')
            ->get();

        return response()->json(['data' => $books]);
    }

    // GET /api/books/{book} (publik)
    public function show(Book $book): JsonResponse
    {
        return response()->json(['data' => $book]);
    }

    // POST /api/books (wajib login, form-data jika menyertakan cover)
    public function store(StoreBookRequest $request): JsonResponse
    {
        $data = $request->safe()->except('cover');

        if ($request->hasFile('cover')) {
            // disimpan di disk 'local' = storage/app/private (tidak bisa diakses langsung lewat URL)
            $data['cover'] = $request->file('cover')->store('covers', 'local');
        }

        $book = Book::create($data);

        return response()->json([
            'message' => 'Buku berhasil ditambahkan.',
            'data' => $book,
        ], 201);
    }

    // POST /api/books/{book} + field _method=PUT (wajib login)
    public function update(UpdateBookRequest $request, Book $book): JsonResponse
    {
        $data = $request->safe()->except('cover');

        if ($request->hasFile('cover')) {
            // hapus sampul lama saat diganti
            if ($book->cover) {
                Storage::disk('local')->delete($book->cover);
            }
            $data['cover'] = $request->file('cover')->store('covers', 'local');
        }

        $book->update($data);

        return response()->json([
            'message' => 'Buku berhasil diperbarui.',
            'data' => $book->fresh(),
        ]);
    }

    // DELETE /api/books/{book} (wajib login)
    public function destroy(Book $book): JsonResponse
    {
        // sampul ikut terhapus bersama bukunya
        if ($book->cover) {
            Storage::disk('local')->delete($book->cover);
        }

        $book->delete();

        return response()->json(['message' => 'Buku berhasil dihapus.']);
    }

    // GET /api/books/{book}/cover (publik) - membuka file sampul dari folder private
    public function cover(Book $book): Response|JsonResponse
    {
        if (! $book->cover || ! Storage::disk('local')->exists($book->cover)) {
            return response()->json(['message' => 'Sampul tidak ditemukan.'], 404);
        }

        return Storage::disk('local')->response($book->cover);
    }
}
