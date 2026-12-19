# Daftar Pengujian SiPustaka

Folder ini menyimpan bukti pengujian visual.

## Skenario

1. Daftar buku tanpa login.
2. Detail buku tanpa login.
3. Registrasi berhasil.
4. Login berhasil.
5. Login dengan password salah.
6. Refresh halaman saat login.
7. Logout.
8. Tambah buku.
9. Edit buku.
10. Hapus buku.
11. Upload sampul berhasil.
12. Tolak sampul lebih dari 2 MB.
13. Tolak format sampul selain JPG/JPEG/PNG.
14. Preview sampul sebelum upload.
15. Meminjam buku.
16. Melihat peminjaman milik sendiri.
17. Mengubah status menjadi Dikembalikan.
18. Menghapus peminjaman sendiri.
19. Pengguna lain menerima 403 saat mengakses peminjaman milik orang lain.
20. Validasi 422 ditampilkan pada form.
21. Kondisi backend tidak aktif menampilkan pesan network error.

## Hasil Otomatis

- Build frontend: berhasil.
- Lint frontend: tidak ada error; terdapat warning rekomendasi React.
- Route Laravel: berhasil terdaftar, termasuk `/api/auth/me`.
- PHPUnit Laravel: 2 test, 2 pass.
- Pint Laravel: passed.
- Login user1: berhasil.
- Refresh session `/api/auth/me`: berhasil.
- Daftar buku publik: berhasil.
- Daftar peminjaman hanya milik pengguna aktif: berhasil.
- Password salah: HTTP 401.
- Pengguna lain mengakses peminjaman orang lain: HTTP 403.
- CORS origin `http://localhost:5173`: berhasil.

Screenshot belum ditambahkan. Pengujian visual browser harus dilakukan melalui browser dan bukti harus disimpan di folder ini menggunakan nama yang mencerminkan skenario.
