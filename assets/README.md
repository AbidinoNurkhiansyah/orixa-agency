# Assets Directory

Daftar folder aset untuk proyek Orixa Agency:

## Struktur Folder:
- `/images`: Untuk file gambar lokal (png, jpg, webp) yang diimpor langsung ke dalam komponen.
- `/icons`: Untuk file ikon khusus.
- `/svgs`: Untuk file SVG yang akan diproses atau digunakan sebagai komponen.
- `/fonts`: Untuk font lokal jika tidak menggunakan Google Fonts atau `next/font`.

## Perbedaan dengan folder `/public`:
- **`/assets`**: Digunakan untuk file yang perlu diolah oleh sistem build (Webpack/Turbo) atau yang diimpor secara eksplisit dalam kode (`import logo from '@/assets/images/logo.png'`).
- **`/public`**: Digunakan untuk file statis yang bisa diakses langsung via URL (seperti `favicon.ico`, `robots.txt`, atau gambar latar belakang yang dipanggil via CSS URL).

Gunakan `/assets` untuk keamanan tipe (*type-safety*) dan optimasi build bila memungkinkan.
