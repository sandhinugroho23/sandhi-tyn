# S. Journal — Website Profil & Koleksi Artikel

Website personal bergaya editorial untuk mempublikasikan artikel yang sudah Anda tulis beserta profil penulis.

## Fitur Utama

- **Floating Pill Navbar (Scroll & Click Toggle)**:
  - Saat berada di atas halaman, navbar tampil penuh bersama logo **S**, tautan menu, pencarian, pengubah tema, dan tombol tulis.
  - Saat halaman digulir ke bawah (`scroll`), navbar menyusut halus menjadi ikon logo **S** saja agar fokus membaca terjaga.
  - Klik ikon **S** saat terlipat untuk membuka kembali daftar menu navigasi.
  - Menggulir ke bawah lagi akan melipat navbar kembali menjadi logo **S** saja.
- **Koleksi Artikel & Mode Baca Imersif**:
  - Pencarian real-time (`/` atau `Ctrl+K`), filter kategori, filter artikel tersimpan (bookmark), dan pengurutan.
  - Modal pembaca artikel dengan *reading progress bar*, pengatur ukuran huruf (`A-`, `A`, `A+`), serta navigasi artikel sebelum/sesudah.
- **Tambahkan Artikel & Edit Profil (Dilindungi Kata Sandi)**:
  - **Via Antarmuka Web**: Klik tombol **+ Tambah Artikel**, **+ Tempatkan Artikel Baru**, **+ Tulis**, atau **Edit Profil**, lalu masukkan kata sandi penulis yang sama (default: `sandhi123`). Setelah terbuka, tempel artikel Anda (mendukung Markdown dasar seperti `##`, `**tebal**`, `> kutipan`, list, dan blok kode) atau ubah data profil, lalu simpan. Anda juga dapat mengganti kata sandi lewat tombol **Ubah Sandi** di editor artikel atau menguncinya kembali dengan tombol **Kunci**. Gunakan tombol **Ekspor Data** di dalam menu **Edit Profil** untuk mengunduh file `data.js` terbaru.
  - **Via Kode (`data.js`)**: Edit `DEFAULT_AUTHOR_PASSWORD`, array `DEFAULT_ARTICLES`, dan objek `DEFAULT_PROFILE` di file `data.js`.
- **Profil Penulis (Bento Grid)** & **Tema Terang / Gelap**.
- **Total View Global Lintas Perangkat (Supabase)**:
  1. Buat project gratis di [Supabase](https://supabase.com).
  2. Buka **SQL Editor** di Supabase lalu jalankan isi file `supabase_setup.sql`.
  3. Ambil **Project URL** dan **Anon Key** (`Project Settings -> API`), lalu masukkan ke `DEFAULT_SUPABASE` di `data.js` atau melalui menu **Edit Profil** (lalu klik **Ekspor Data** dan timpa `data.js` di GitHub/Netlify).

## Cara Menjalankan

Buka `index.html` langsung di browser, atau jalankan server lokal:

```bash
python -m http.server 8080
```

Lalu buka `http://localhost:8080` di browser.
