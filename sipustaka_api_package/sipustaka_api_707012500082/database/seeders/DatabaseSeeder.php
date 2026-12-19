<?php

namespace Database\Seeders;

use App\Models\Book;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(['email' => 'user1@sipustaka.test'], [
            'name' => 'Pengguna Satu',
            'password' => 'password123',
        ]);

        User::updateOrCreate(['email' => 'user2@sipustaka.test'], [
            'name' => 'Pengguna Dua',
            'password' => 'password123',
        ]);

        $books = [
            ['Laravel untuk Pemula', 'Budi Santoso', 'Informatika', 2021, 10],
            ['Pemrograman Web dengan PHP', 'Siti Aminah', 'Andi Publisher', 2020, 8],
            ['Basis Data MySQL', 'Rudi Hartono', 'Gramedia', 2019, 6],
            ['Algoritma dan Struktur Data', 'Dewi Lestari', 'Erlangga', 2018, 12],
            ['Jaringan Komputer', 'Agus Pratama', 'Informatika', 2022, 5],
        ];

        foreach ($books as [$judul, $penulis, $penerbit, $tahun, $stok]) {
            Book::updateOrCreate(['judul' => $judul], [
                'penulis' => $penulis,
                'penerbit' => $penerbit,
                'tahun_terbit' => $tahun,
                'stok' => $stok,
            ]);
        }
    }
}
