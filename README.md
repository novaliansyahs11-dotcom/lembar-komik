# Lembar Komik

Web baca komik Pepper&Carrot (David Revoy, CC BY 4.0) berbahasa Indonesia.

## Coba

Buka `public/index.html` di browser. Daftar episode memakai cadangan bawaan.

## Deploy ke Cloudflare

    npx wrangler login
    npx wrangler deploy

Setelah deploy, `/api/episodes` mengambil daftar terbaru dari API resmi, jadi episode baru muncul otomatis.

## Ganti sumber

Ubah objek `source` di `public/index.html` (`list`, `title`, `lang`, `img`, `link`). Pakai hanya sumber yang mengizinkan komiknya ditampilkan ulang.

Atribusi David Revoy di footer dan halaman baca wajib dipertahankan sesuai CC BY 4.0.
