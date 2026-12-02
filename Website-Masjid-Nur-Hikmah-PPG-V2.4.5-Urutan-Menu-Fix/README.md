# Website Masjid Nur Hikmah PPG — V2.2

Pembaruan dari V2 dengan struktur navigasi V2.1 dan dokumentasi sejarah/kegiatan yang dikirimkan pengurus.

## Struktur navigasi
Beranda · Profil · Sejarah · Jadwal Salat · Kegiatan · Layanan Jamaah · Edukasi & Dakwah · Galeri · Hubungi Takmir.

## Pembaruan V2.2
- Empat babak sejarah dengan slideshow foto masing-masing: RASA — Sajadah di Pendopo; Di Balik Sebuah Cita; Prihatin, Lalu Ikhlas; PANEMBAH — Masjid Berdiri.
- Ilustrasi geografis segitiga imajiner Kotagede–Kerta–Pleret, dengan Giwangan di sebelah barat Kotagede. Ilustrasi dinyatakan skematis, bukan peta administratif dan tidak berdasarkan skala.
- Bagian sejarah lokasi mencakup narasi Mataram Islam, masjid sebagai penanda permukiman, dan gagasan wisata sejarah jamaah.
- Kegiatan sosial dan program jamaah menggunakan dokumentasi foto yang diberikan. Foto kajian/pengajian diberi penanda dokumentasi sementara hingga foto yang tepat tersedia.
- Layanan jamaah difokuskan pada Zakat, Infak, Sedekah, serta Konsultasi & Informasi Jamaah.
- Bagian Keuangan/Transparansi disembunyikan sementara dari navigasi dan halaman publik sampai laporan resmi tersedia. Data keuangan lama tidak ditampilkan.
- Menu Edukasi & Dakwah membuka halaman baru; halaman zikir menggunakan judul Zikir Pagi & Petang.
- Foto dokumentasi dikompresi ke WebP untuk membantu performa halaman.

## Jadwal salat
Jadwal otomatis masih menggunakan API Aladhan untuk Yogyakarta (method 20). Cocokkan dengan jadwal resmi takmir.

## Menjalankan lokal
Buka `index.html` melalui browser. Pastikan folder `assets/`, `css/`, `js/`, dan file HTML pendukung tetap satu direktori.

## Catatan sebelum publikasi
- Periksa kembali urutan foto setiap babak dan narasi sejarah dengan arsip resmi/pengurus.
- Foto kajian/pengajian masih sementara dan perlu diganti setelah dokumentasi yang tepat tersedia.
- Nomor WhatsApp takmir dan tautan Google Maps perlu diisi/dikonfirmasi jika belum tersedia.
- Bagian keuangan tetap tidak ditampilkan sampai ada catatan resmi bendahara.


## V2.3 — Navigasi aktif dan panduan zikir
- Status menu aktif diselaraskan berdasarkan halaman dan section yang sedang dibuka; pada beranda mengikuti posisi scroll.
- Halaman Zikir Pagi & Petang dilengkapi tab terpisah, teks Arab, transliterasi, terjemahan, jumlah pengulangan, dalil, keutamaan, tautan sumber, dan checklist bacaan.
- Materi zikir mengambil rujukan antara lain Al-Qur’an, Sahih al-Bukhari 6306, Sunan Abi Dawud 5082 dan 5088. Tinjauan ustaz/takmir tetap dianjurkan sebelum publikasi resmi.


## V2.4 — Revisi tampilan publik
- Hero beranda memakai slideshow foto sebagai latar penuh dengan overlay untuk menjaga keterbacaan.
- Tombol donasi online di beranda disembunyikan sementara; CTA diarahkan ke Kegiatan dan Profil.
- Navigasi dibuat lebih adaptif untuk tablet/layar kecil dan dilengkapi atribut aksesibilitas.
- Metadata dasar halaman utama, Open Graph, canonical, sitemap.xml, dan robots.txt ditambahkan untuk membantu penemuan mesin pencari.


## V2.4.4 — Sinkronisasi navigasi aktif
- Penanda menu aktif mengikuti bagian halaman yang sedang berada di area pandang saat pengguna scroll.
- Klik menu anchor langsung memperbarui penanda aktif, lalu posisi scroll mengambil alih sinkronisasi.
- Menu aktif pada halaman terpisah tetap ditentukan berdasarkan halaman yang sedang dibuka.


## V2.4.5 — Urutan menu dan active state
- Menu Jadwal Salat dipindahkan tepat setelah Beranda, karena section jadwal berada tepat setelah hero beranda.
- Urutan pelacakan scroll disamakan dengan urutan section sebenarnya di HTML: jadwal, profil, sejarah, kegiatan, dakwah, kontak.
- Mencegah menu Jadwal Salat tetap aktif saat pengunjung sedang berada di bagian Sejarah.
