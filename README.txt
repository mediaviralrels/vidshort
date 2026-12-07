VIDHUB — GITHUB PAGES
=====================

ISI PAKET
- index.html   : halaman utama dan daftar video
- video.html   : halaman pemutar video
- videos.json  : daftar video (edit file ini untuk menambah/menghapus video)
- style.css    : desain responsif hitam-merah
- script.js    : pencarian, kategori, pagination 12 video/halaman
- player.js    : pemutar video dan rekomendasi
- ads.js       : script Popunder Monetag

PENGATURAN IKLAN
- Popunder Monetag: zone 12388465
- Script: https://llvpn.com/tag.min.js
- Direct Link: https://uplcm.com/4/11962718
Tombol sponsor di halaman pemutar memakai Direct Link. Popunder dimuat satu kali pada setiap halaman; frekuensi tayang tetap mengikuti pengaturan Monetag.

CARA MENAMBAHKAN VIDEO
Buka videos.json dan isi dengan format JSON seperti ini:

[
  {
    "id": "video-001",
    "title": "Judul Video Pertama",
    "category": "Terbaru",
    "description": "Deskripsi singkat video.",
    "src": "https://alamat-cdn-kamu/video.mp4",
    "thumbnail": "https://alamat-gambar-kamu/thumbnail.jpg",
    "duration": "02:35"
  },
  {
    "id": "video-002",
    "title": "Judul Video Kedua",
    "category": "Trending",
    "description": "Deskripsi video kedua.",
    "src": "https://alamat-cdn-kamu/video-kedua.mp4",
    "thumbnail": "https://alamat-gambar-kamu/thumb-kedua.jpg",
    "duration": "01:48"
  }
]

Catatan:
- Ganti semua alamat contoh dengan URL video dan thumbnail milikmu.
- Pastikan URL video bisa diakses publik dan server CDN mendukung pemutaran MP4/CORS/range request.
- Jangan menaruh koma setelah objek terakhir dalam array JSON.
- Video tidak autoplay.

TAUTAN KOMUNITAS
Di index.html, ganti:
- USERNAME_TELEGRAM
- USERNAME_WHATSAPP
dengan tautan komunitas milikmu.

GITHUB PAGES
1. Upload semua file ke root repository.
2. Buka Settings > Pages.
3. Pilih Deploy from a branch, branch main, folder /(root).
4. Simpan dan tunggu proses deploy selesai.

DOMAIN
File CNAME tidak diisi karena domain untuk website ini belum ditentukan.
Jika memakai custom domain, buat file bernama CNAME di root repository dan isi satu baris dengan domain milikmu (contoh: www.domainkamu.com). Jangan gunakan contoh tersebut sebagai domain asli.

PENGINGAT KEPATUHAN IKLAN
Jangan meminta pengunjung mengklik iklan, jangan membuat klik palsu, dan jangan memaksa redirect atau membuka banyak tab. Gunakan iklan sesuai kebijakan Monetag dan pantau kualitas traffic serta pengalaman pengunjung.

CATATAN FORMAT VIDEO
File MOV juga dimasukkan. Dukungan MOV bergantung pada codec/browser; jika tidak dapat diputar, ubah ke MP4 H.264/AAC atau ganti URL dengan versi MP4.
