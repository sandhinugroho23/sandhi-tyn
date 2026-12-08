// Ekspor data dari S. Journal (1/12/2026)
const DEFAULT_AUTHOR_PASSWORD = "123";
const DEFAULT_AUTH = {
  "passwordHash": ""
};
const DEFAULT_SUPABASE = {
  "url": "https://vtrogppzywwjtgrsttaj.supabase.co",
  "anonKey": "sb_publishable_zINPUnN4CkOtlwMYHLSNXg_GEXeoSLK"
};

const DEFAULT_PROFILE = {
  "name": "Sandhi",
  "avatarUrl": "assets/g1.jpeg",
  "role": "Pengembang Web, Desainer UI/UX & Penulis",
  "location": "Indonesia",
  "status": "● Terbuka untuk kolaborasi",
  "bio": "Saya menulis untuk menjernihkan pikiran dan mendokumentasikan hal-hal yang saya pelajari di dunia pengembangan web, antarmuka pengguna, dan rekayasa perangkat lunak. Situs ini adalah ruang kurasi artikel dan catatan belajar saya.",
  "email": "sandhitiyan23@gmail.com",
  "github": "https://github.com",
  "youtube": "https://youtube.com",
  "instagram": "https://instagram.com",
  "twitter": "https://x.com",
  "quote": "“Menulis adalah cara paling jujur untuk menguji apakah kita benar-benar memahami sesuatu.”",
  "quoteNote": "Catatan saya ",
  "topics": [
    "Desain UI/UX",
    "Frontend Architecture",
    "JavaScript Modern",
    "Web Performance",
    "Produktivitas",
    "Catatan Belajar"
  ],
  "timeline": [
    {
      "year": "2024 — Kini",
      "title": "UIN Salatiga",
      "desc": "Masuk kuliah tahun 2024 dan menempuh pendidikan tinggi di UIN Salatiga sambil mendalami pengembangan web serta penulisan artikel."
    },
    {
      "year": "2021 — 2024",
      "title": "Sekolah Menengah Atas (SMA)",
      "desc": "Menyelesaikan jenjang pendidikan menengah atas serta memperluas minat di bidang teknologi dan literasi."
    },
    {
      "year": "2018 — 2021",
      "title": "Sekolah Menengah Pertama (SMP)",
      "desc": "Menempuh pendidikan menengah pertama dan mulai aktif mengeksplorasi dunia digital serta komputer."
    },
    {
      "year": "2012 — 2018",
      "title": "Sekolah Dasar (SD)",
      "desc": "Menyelesaikan pendidikan dasar sebagai fondasi awal belajar, membaca, dan menulis."
    }
  ],
  "hobbies": [
    {
      "icon": "📚",
      "title": "Membaca",
      "desc": "Membaca buku, artikel, dan berbagai bacaan menarik untuk menambah wawasan."
    },
    {
      "icon": "🎬",
      "title": "Menonton Film",
      "desc": "Menikmati beragam genre film sebagai hiburan."
    },
    {
      "icon": "🎮",
      "title": "Bermain Game",
      "desc": "Mengisi waktu luang dengan bermain game untuk menyegarkan pikiran."
    },
    {
      "icon": "🎣",
      "title": "Memancing",
      "desc": "Melatih kesabaran sambil menikmati suasana alam terbuka yang tenang."
    }
  ],
  "linkedin": "https://linkedin.com"
};

const DEFAULT_ARTICLES = [
  {
    "id": "art-1796138825460",
    "title": "2",
    "category": "2",
    "date": "2026-12-01",
    "tags": [],
    "coverUrl": "",
    "excerpt": "2",
    "content": "2",
    "featured": false
  },
  {
    "id": "art-1796138811566",
    "title": "1",
    "category": "1",
    "date": "2026-12-01",
    "tags": [],
    "coverUrl": "",
    "excerpt": "1",
    "content": "1",
    "featured": false
  },
  {
    "id": "art-1",
    "title": "Merancang Antarmuka Web yang Tenang, Fokus, dan Cepat Dipahami",
    "category": "Desain UI/UX",
    "date": "2026-11-24",
    "tags": [
      "ui-ux",
      "tipografi",
      "micro-interaction"
    ],
    "featured": false,
    "coverUrl": "",
    "excerpt": "Mengapa antarmuka terbaik sering kali terasa ringan dan tidak berisik—serta bagaimana ritme tipografi dan spasi membentuk kenyamanan pembaca.",
    "content": "Antarmuka yang baik tidak pernah memaksa pengguna berpikir keras hanya untuk menemukan apa yang mereka cari. Dalam merancang halaman baca atau jurnal pribadi, **kejelasan visual** jauh lebih berharga daripada dekorasi yang berlebihan.\n\n## 1. Hirarki Tipografi adalah Fondasi\n\nSaat seseorang membuka artikel, matanya mencari titik jangkar pertama: judul, kategori, lalu paragraf pembuka. Dengan membedakan karakter huruf judul (seperti *serif* editorial) dan teks antarmuka (*sans-serif* yang bersih), pembaca langsung merasakan batas antara navigasi dan isi bacaan.\n\n> \"Desain yang baik adalah desain yang sesedikit mungkin—memberi ruang bagi konten untuk bernapas.\"\n\n## 2. Interaksi Mikro yang Punya Tujuan\n\nAmbil contoh navigasi *floating pill* di bagian atas halaman ini. Saat pengguna mulai menggulir halaman ke bawah untuk membaca, bilah menu menyusut menjadi logo **S** saja agar ruang pandang tetap lega. Ketika dibutuhkan, satu klik langsung membukanya kembali.\n\n- Mengurangi distraksi saat membaca panjang\n- Tetap menjaga akses cepat ke semua menu\n- Memberi umpan balik taktil lewat transisi yang halus\n\n## 3. Konsistensi Ritme dan Kontras\n\nPastikan panjang baris ideal berada di kisaran 60–75 karakter per baris dengan `line-height` sekitar `1.7` hingga `1.85`. Kombinasi warna latar hangat atau gelap dengan kontras teks yang terjaga membuat mata tidak cepat lelah."
  },
  {
    "id": "art-2",
    "title": "Mengelola State Sederhana di Vanilla JavaScript Tanpa Library Berat",
    "category": "Teknologi",
    "date": "2026-11-12",
    "tags": [
      "javascript",
      "architecture",
      "frontend"
    ],
    "coverUrl": "",
    "excerpt": "Tidak semua proyek web membutuhkan framework besar. Memahami pola state terpusat dan render deterministik di JavaScript murni memberi fondasi yang kuat.",
    "content": "Sebelum melompat ke library atau framework kompleks, ada kepuasan tersendiri ketika kita membangun aplikasi interaktif murni menggunakan HTML, CSS, dan JavaScript standar browser.\n\n## Prinsip Satu Sumber Kebenaran (Single Source of Truth)\n\nAlih-alih memodifikasi DOM secara acak dari berbagai tempat, simpan seluruh kondisi aplikasi di dalam satu objek `state`, lalu panggil fungsi `render()` setiap kali state berubah.\n\n```javascript\nconst state = {\n  articles: [],\n  activeCategory: \"Semua\",\n  searchQuery: \"\"\n};\n\nfunction setCategory(category) {\n  state.activeCategory = category;\n  renderArticles();\n}\n```\n\n## Keuntungan Pendekatan Ini\n\n- **Mudah dilacak**: Kita selalu tahu data apa yang sedang tampil hanya dengan memeriksa objek `state`.\n- **Minim ketergantungan**: Tanpa proses build yang rumit, kode bisa langsung dijalankan di browser mana pun.\n- **Mudah dikembangkan**: Menambah fitur filter, bookmark, atau persistensi `localStorage` menjadi jauh lebih terstruktur.",
    "featured": true
  },
  {
    "id": "art-3",
    "title": "Catatan Belajar: Kebiasaan Mendokumentasikan Apa yang Baru Dipahami",
    "category": "Catatan Belajar",
    "date": "2026-10-29",
    "tags": [
      "belajar",
      "menulis",
      "refleksi"
    ],
    "featured": false,
    "coverUrl": "",
    "excerpt": "Sering kali kita merasa sudah paham setelah menonton tutorial, lalu lupa seminggu kemudian. Menulis artikel ringkas mengubah konsumsi pasif menjadi pemahaman nyata.",
    "content": "Ada perbedaan besar antara *mengenali* sebuah konsep dan *benar-benar memahaminya*. Saat membaca dokumentasi atau mengikuti kelas, otak kita mudah tertipu oleh rasa familiar.\n\n## Metode Penulisan Ulang dengan Bahasa Sendiri\n\nSetiap kali selesai mempelajari topik baru, cobalah menulis catatan 400–600 kata seolah-olah sedang menjelaskan ke teman satu tim. Jika ada bagian yang terasa kabur saat dijelaskan, di situlah celah pemahaman kita berada.\n\n1. Catat masalah awal yang ingin diselesaikan.\n2. Tuliskan langkah inti atau contoh kode paling sederhana.\n3. Rangkum kesalahan umum yang sempat ditemui beserta solusinya.\n\nKebiasaan kecil ini membuat arsip artikel pribadi berkembang menjadi *second brain* yang sangat berharga di masa depan."
  },
  {
    "id": "art-4",
    "title": "Checklist Cepat Meningkatkan Kecepatan dan Pengalaman Membaca di Web",
    "category": "Tutorial",
    "date": "2026-10-14",
    "tags": [
      "performance",
      "web",
      "checklist"
    ],
    "featured": false,
    "coverUrl": "",
    "excerpt": "Dari optimasi font, dukungan keyboard shortcut, hingga mode baca gelap/terang—langkah praktis agar pengunjung betah berlama-lama di blog pribadimu.",
    "content": "Kecepatan sebuah situs web bukan cuma soal angka Lighthouse, melainkan soal bagaimana situs tersebut terasa responsif di tangan pengguna sejak detik pertama.\n\n## Hal Praktis yang Langsung Terasa Dampaknya\n\n- **Sediakan mode terang & gelap**: Sebagian pembaca mengakses artikel di malam hari; tombol pengubah tema sangat membantu kenyamanan mata.\n- **Perhitungkan estimasi waktu baca**: Memberi tahu bahwa sebuah esai membutuhkan 3 atau 5 menit baca membantu pembaca memutuskan kapan harus membacanya.\n- **Tambahkan navigasi keyboard**: Pintasan seperti `/` untuk langsung fokus ke kolom pencarian dan `Esc` untuk menutup pembaca artikel membuat pengalaman terasa premium.\n\nDengan detail-detail kecil seperti ini, halaman artikel sederhana pun terasa seperti publikasi digital yang digarap dengan penuh perhatian."
  }
];
