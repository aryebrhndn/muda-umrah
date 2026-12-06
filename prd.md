# Product Requirements Document (PRD) — Muda Umrah

| Metadata | Detail |
| :--- | :--- |
| **Nama Produk** | **Muda Umrah** |
| **Platform** | Progressive Web App (PWA) — Mobile-First Web App (iOS & Android Installable) |
| **Versi Dokumen** | `v1.0` (Draft Awal — Berbasis Analisis Referensi *Slow Umroh*) |
| **Tanggal** | 24 November 2026 |
| **Bahasa Utama** | Bahasa Indonesia (`ID`) *(opsional ekspansi: `MS`, `EN`)* |
| **Status** | Menunggu Review & Finalisasi Keputusan Produk |

---

## 1. Ringkasan Eksekutif & Visi Produk

**Muda Umrah** adalah aplikasi web progresif (PWA) pendamping umrah mandiri (*independent umrah*) yang dirancang khusus untuk generasi Muslim muda Indonesia. Aplikasi ini menyatukan panduan edukasi terstruktur (Ebook & Roadmap), perangkat perencanaan finansial dan logistik, panduan ibadah interaktif yang dapat digunakan secara *offline* di Tanah Suci, serta ruang catatan personal dalam satu antarmuka mobile yang ringan dan cepat.

### Masalah yang Diselesaikan
1. **Kebingungan alur umrah mandiri**: Calon jamaah muda sering tidak tahu urutan proses yang benar (paspor → rute & budget → tiket → hotel Nusuk → visa/Siskopatuh → transport/Tafweej → ibadah).
2. **Perencanaan biaya & tabungan tercecer**: Estimasi tiket, hotel Madinah/Makkah, visa, makan, konversi Riyal (SAR), dan catatan pengeluaran sering tersebar di banyak aplikasi atau catatan terpisah.
3. **Kebutuhan panduan ibadah praktis & offline di Tanah Suci**: Saat Tawaf dan Sa'i, jamaah membutuhkan bacaan Arab, latin, terjemahan, dan penghitung putaran/lintasan yang cepat diakses tanpa bergantung pada sinyal internet yang stabil.
4. **Checklist & catatan rentan terlupa**: Dokumen wajib, barang bawaan, itinerary harian, doa titipan, dan daftar oleh-oleh membutuhkan manajemen praktis dalam satu tempat.

---

## 2. Target Pengguna & Persona

### Persona Utama — *Independent Young Pilgrim* (20–38 tahun)
- Profesional muda, mahasiswa tingkat akhir, kreator, atau pekerja remote yang ingin menunaikan umrah mandiri dengan budget terukur dan jadwal fleksibel.
- Terbiasa menggunakan aplikasi mobile modern, mencari transparansi biaya, dan menyukai panduan yang praktis (*step-by-step*), tidak kaku, dan ramah pemula.

### Persona Sekunder — *Young Family / Small Group Planner* (2–6 orang)
- Pasangan muda atau rombongan keluarga/teman kecil yang merencanakan umrah mandiri bersama dan butuh kalkulator pembagian biaya per orang, estimasi kamar hotel, serta checklist kolektif.

---

## 3. Analisis Referensi (*Slow Umroh*) & Peningkatan untuk Muda Umrah

PRD ini disusun berdasarkan audit menyeluruh terhadap seluruh 5 tab dan sub-fitur pada referensi *Slow Umroh*. Tabel berikut merangkum struktur inti yang diadopsi sekaligus celah UX yang akan disempurnakan pada **Muda Umrah**:

| Area | Temuan pada Referensi (*Slow Umroh*) | Strategi di **Muda Umrah** |
| :--- | :--- | :--- |
| **Navigasi 5 Tab** | `Beranda`, `Ebook`, `Persiapan`, `Ibadah`, `Saya` | Dipertahankan dengan perbaikan: tap ulang tab aktif akan kembali ke halaman utama tab tersebut. |
| **Panduan Tawaf** | Hanya memiliki pemilih doa putaran `1`–`7` (tanpa tombol counter `+1` seperti di Sa'i) | Tambahkan **Penghitung Putaran Tawaf interaktif (`0/7`, `+1`, `Reset`)** yang sinkron dengan kartu doa per putaran. |
| **Checklist Dokumen & Timeline** | Tidak ada tombol tambah item custom atau konfirmasi saat reset | Izinkan tambah/hapus item custom pada checklist utama dan tambahkan modal konfirmasi sebelum *Reset*. |
| **Integrasi Keuangan** | Kalkulator Biaya, Kalkulator Nabung, dan Progress Nabung berdiri terpisah | Hubungkan secara opsional: tombol **"Gunakan sebagai Target Nabung"** dari Kalkulator Biaya ke Progress Nabung. |
| **Ebook Reader** | Tanpa pengaturan ukuran teks dan belum ada pencarian bab | Tambahkan kontrol ukuran teks (`A-` / `A+`) untuk kenyamanan membaca di layar HP. |
| **Keamanan Data Lokal** | Belum ada fitur ekspor/backup data; rawan hilang jika browser dibersihkan | Tambahkan fitur **Backup & Restore Data (JSON)** di tab `Saya` (dan/atau Cloud Sync di fase lanjut). |
| **Akses & PWA Sync** | Aktivasi via link bertoken `?l=<token>` + kode 6 digit (15 menit) untuk sinkronisasi ke Home Screen PWA | Disediakan sebagai spesifikasi modular agar bisa dipilih: model *License Token* atau *Akun/Publik*. |

---

## 4. Arsitektur Informasi & Peta Navigasi

```mermaid
flowchart TD
    Root["Muda Umrah PWA Shell (Bottom Nav 5 Tab)"]
    Root --> T1["1. Beranda"]
    Root --> T2["2. Ebook"]
    Root --> T3["3. Persiapan"]
    Root --> T4["4. Ibadah"]
    Root --> T5["5. Saya"]

    T1 --> T1A["Quick Access (6 Shortcut)"]
    T1 --> T1B["Highlight Panduan Ibadah (3)"]
    T1 --> T1C["Layanan Partner via WhatsApp (3)"]

    T2 --> T2A["Progress Bar Bacaan"]
    T2 --> T2B["Peta Alur 10 Langkah (Collapsible)"]
    T2 --> T2C["Daftar Bab (13 Bab) -> Reader"]
    T2 --> T2D["Link Ebook PDF Eksternal (Opsional)"]

    T3 --> T3A["Checklist: Dokumen, Barang, Timeline, Itinerary"]
    T3 --> T3B["Keuangan: Kalkulator Biaya, Nabung, Kurs SAR-IDR, Pengeluaran"]
    T3 --> T3C["Di Tanah Suci: Arah Kiblat"]
    T3 --> T3D["Belanja: Rekomendasi Produk (4 Kategori)"]

    T4 --> T4A["Diagram Urutan Rukun Umrah"]
    T4 --> T4B["Miqat & Niat Ihram"]
    T4 --> T4C["Panduan Tawaf (7 Putaran + Counter)"]
    T4 --> T4D["Panduan Sa'i (7 Lintasan + Counter)"]
    T4 --> T4E["Tahallul & Doa Pilihan"]

    T5 --> T5A["Pengaturan Bahasa"]
    T5 --> T5B["Sambungkan Layar Utama (PWA Sync)"]
    T5 --> T5C["Catatan & Doa Pribadi"]
    T5 --> T5D["Progress Nabung"]
    T5 --> T5E["Catatan Pengeluaran"]
    T5 --> T5F["Daftar Oleh-oleh"]
    T5 --> T5G["Backup & Restore Data"]
```

### Aturan Global Shell & Navigasi
- **Layout Mobile-First**: Kontainer utama dioptimalkan untuk layar mobile (`360px`–`480px`, terpusat dengan *max-width* `480px` saat dibuka di desktop).
- **Floating Bottom Navigation Bar**: 5 tab tetap (`Beranda`, `Ebook`, `Persiapan`, `Ibadah`, `Saya`) dengan ikon dan label aktif yang jelas.
- **Perilaku Sub-Halaman**:
  - Setiap sub-halaman menampilkan header sticky dengan tombol kembali (`<`), judul halaman, dan aksi kontekstual (misal: `Tandai Selesai` atau `Reset`).
  - Mengetuk tab bottom navigation yang sedang aktif saat berada di sub-halaman akan mengembalikan pengguna ke root tab tersebut.

---

## 5. Spesifikasi Fitur Lengkap (Functional Requirements)

### Modul 0: Akses Aplikasi, PWA & Sinkronisasi Home Screen

> **Catatan Arsitektur**: Model monetisasi/akses (Gratis Publik vs. Link Lisensi `?l=<token>` vs. Login Akun) masih menjadi poin keputusan pada Bagian 10. Spesifikasi di bawah mencakup mekanisme lisensi + pairing PWA seperti referensi agar siap digunakan bila Muda Umrah dijual sebagai produk digital/bundling ebook.

1. **Instalasi PWA & Offline-First**
   - Menyediakan Web App Manifest dinamis (`/manifest.webmanifest` atau `/api/manifest?l=<token>`), Apple Touch Icon, dan `theme-color` sesuai brand Muda Umrah.
   - Service Worker men-cache seluruh *app shell*, aset font (Latin & Arab), konten Ebook, dan seluruh panduan Ibadah agar **100% bisa dibuka tanpa koneksi internet**.
2. **Aktivasi Token Lisensi (Opsional — jika model berbayar/eksklusif)**
   - Pengguna mengakses tautan unik `https://<domain>/?l=<token>`.
   - Aplikasi memvalidasi token via `POST /api/activate`, mengikat sesi ke perangkat, dan menyimpan kredensial sesi secara lokal.
3. **Sambungkan Layar Utama (*Home Screen PWA Pairing*)**
   - Mengatasi keterbatasan isolasi storage iOS/Android antara browser (Safari/Chrome) dan aplikasi PWA yang di-install ke Home Screen.
   - Di tab `Saya`, pengguna dapat menekan **`Tampilkan kode`** untuk menghasilkan **kode 6 digit** yang berlaku **15 menit** dan terikat pada perangkat tersebut, lengkap dengan tombol **`Kode baru`** serta panduan singkat cara *Add to Home Screen*.

---

### Modul 1: Beranda (`Home`)

**Tujuan**: Memberikan akses tercepat (1–2 tap) ke fitur yang paling sering dipakai saat merencanakan maupun menjalankan umrah.

| Komponen | Spesifikasi Detail |
| :--- | :--- |
| **Header & Switcher Bahasa** | Branding **Muda Umrah**, subjudul panduan umrah mandiri, serta pemilih bahasa (`ID` default; opsional `MS` / `EN`). |
| **Quick-Access Grid (6 Kartu)** | Grid 3×2 berwarna lembut dengan ikon dan sublabel:<br>1. **Panduan Tawaf** (*Doa & hitungan putaran*) → ke `Ibadah > Tawaf`<br>2. **Kalkulator Biaya** (*Estimasi total*) → ke `Persiapan > Kalkulator Biaya`<br>3. **Checklist** (*Dokumen & barang*) → ke `Persiapan > Checklist Dokumen`<br>4. **Konversi SAR** (*SAR ↔ IDR*) → ke `Persiapan > Konversi Mata Uang`<br>5. **Budgeting** (*Rencana tabungan*) → ke `Persiapan > Kalkulator Nabung`<br>6. **Pengeluaran** (*Catat pengeluaran*) → ke `Persiapan > Catatan Pengeluaran` |
| **Section: Panduan Ibadah** | 3 kartu daftar horizontal menuju:<br>• **Miqat & Niat Ihram** (*Tata cara niat & talbiyah*)<br>• **Panduan Tawaf** (*7 putaran + doa per putaran*)<br>• **Panduan Sa'i** (*7 lintasan Shafa-Marwah*) |
| **Section: Layanan & Persiapan** | Kartu tautan eksternal (configurable via JSON/CMS) yang mengarah ke WhatsApp partner/admin Muda Umrah dengan pesan *prefilled*:<br>• **Transportasi Umroh Mandiri**<br>• **Pesan Muthowif**<br>• **Pesan Visa Umroh** |

**Acceptance Criteria**:
- Semua 6 kartu quick-access, 3 kartu ibadah, dan 3 kartu layanan dapat diklik dan mengarah ke rute/URL yang tepat tanpa reload penuh (kecuali deep link WhatsApp di tab/app baru).

---

### Modul 2: Ebook & Peta Alur (`Ebook`)

**Tujuan**: Menjadi kurikulum inti panduan umrah mandiri dari nol hingga pulang yang terstruktur, enak dibaca di HP, dan progresnya terpantau.

#### 2.1 Progress Tracker & Roadmap
- **Widget Progress Baca**: Menampilkan persentase (`Progress Baca X%`), progress bar visual, dan counter (`X dari 13 bab selesai`).
- **Peta Alur Umrah Mandiri (Collapsible Accordion)**:
  - Menampilkan **10 langkah berurutan** sesuai realita di lapangan. Setiap langkah dapat diklik untuk langsung membuka bab yang relevan:
    1. Urus Paspor
    2. Tentukan Waktu, Rute & Budget
    3. Beli Tiket Pesawat
    4. Booking Hotel *(terdaftar di Nusuk, ketentuan bed/visa)*
    5. Urus Visa & Siskopatuh
    6. Pesan Transportasi *(rute bandara/antar-kota & Tafweej)*
    7. Packing Perlengkapan
    8. Siapkan Dana *(Cash SAR & kartu debit/pembayaran internasional)*
    9. Berangkat & Selama di Tanah Suci
    10. Laksanakan Ibadah Umrah *(Ihram → Tawaf → Sa'i → Tahallul)*

#### 2.2 Daftar Bab (13 Bab — Konten Original Muda Umrah)
Struktur bab modular (konten teks ditulis original dengan gaya bahasa Muda Umrah):
- **Pengantar (Bab 0)**: Kisah & Mindset Umrah Mandiri untuk Anak Muda
- **Bab 1**: Kenalan dengan Umrah Mandiri (Perbedaan dengan Travel, Pro & Kontra)
- **Bab 2**: Urus Paspor & Dokumen Dasar
- **Bab 3**: Menentukan Waktu, Rute (Madinah/Makkah Dulu) & Estimasi Budget
- **Bab 4**: Strategi Berburu Tiket Pesawat
- **Bab 5**: Booking Hotel Madinah & Makkah (Tips Lokasi & Nusuk)
- **Bab 6**: Pembuatan Visa Umrah & Siskopatuh
- **Bab 7**: Transportasi Umrah Mandiri (Kereta Haramain, Mobil/Bus, Tafweej)
- **Bab 8**: Panduan & Checklist Perlengkapan
- **Bab 9**: Persiapan Dana, Tukar Riyal & Metode Pembayaran
- **Bab 10**: Step-by-Step Selama Perjalanan (Keberangkatan, Raudhah, Kepulangan)
- **Bab 11**: Panduan Praktis Ibadah Umrah
- **Bab 12**: Lampiran (Template Chat WhatsApp/Transport/Tafweej dengan tombol **`Salin`**, daftar aplikasi wajib seperti Nusuk/Google Maps/dll., direktori referensi, komunitas, disclaimer)
- **Kartu Akses Ebook PDF (Opsional)**: Tautan menuju versi PDF lengkap (misal Google Drive / download file).

#### 2.3 Pengalaman Baca (*Chapter Reader*)
- Header sticky: tombol kembali (`<`), judul bab, dan tombol toggle **`Tandai Selesai` / `Selesai ✓`**.
- **Badge Langkah Roadmap** (contoh: `LANGKAH 7 DARI 10`) untuk bab yang terpetakan ke peta alur.
- **Komponen Konten Kaya (Rich Content Blocks)**:
  - Blok kutipan (*highlight quote*), kartu langkah bernomor, callout tips (`💡`), callout peringatan (`⚠️`), tabel perbandingan, dan kotak template pesan dengan tombol **`Salin`** + toast feedback *"Berhasil disalin!"*.
- **Kontrol Kenyamanan Baca (Enhancement)**: Toggle ukuran teks (`Kecil` / `Normal` / `Besar`).
- **Navigasi Bawah Bab**: Tombol aksi utama **`Selesai & Lanjut · Bab <N+1>`** (otomatis menandai bab saat ini selesai dan membuka bab berikutnya; pada bab terakhir kembali ke daftar bab).

---

### Modul 3: Persiapan (`Prepare`)

Dikelompokkan menjadi 4 seksi utama: **Checklist**, **Kalkulator & Keuangan**, **Di Tanah Suci**, dan **Belanja**.

#### A. Checklist & Perencanaan (4 Fitur)

1. **Checklist Dokumen**
   - **Data Default**: 17 item terbagi dalam 3 kategori:
     - `Dokumen Wajib` (9 item: Paspor aktif ≥ 6 bulan, Visa Umrah, Tiket PP, Voucher Hotel Madinah & Makkah, Sertifikat Vaksin jika dipersyaratkan, Fotokopi/Scan digital, Pas foto, Kartu identitas/KTP, Asuransi perjalanan).
     - `Keuangan` (3 item: Cash SAR, Kartu debit/kredit aktif transaksi luar negeri, Dana darurat).
     - `Booking & Transport` (5 item: Konfirmasi transport bandara/antar-kota, Dokumen Tafweej, Aplikasi Nusuk & izin Raudhah, eSIM/Roaming, Kontak darurat).
   - **Fitur**: Progress bar `%` & jumlah selesai (`X dari Y item`), checkbox interaktif, tombol **`Tambah Item`** (enhancement), tombol **`Reset Semua Checklist`** (dengan dialog konfirmasi).

2. **Checklist Barang Bawaan**
   - **Data Default**: 32 item terbagi dalam 5 kategori:
     - `Pakaian & Ibadah` (8 item)
     - `Perlengkapan Mandi & Kesehatan` (8 item)
     - `Elektronik` (4 item)
     - `Masak & Hemat` (4 item)
     - `Koper & Tas` (8 item)
   - **Fitur**: Progress bar `%`, checkbox interaktif, tombol **`+ Tambah`** di setiap kategori untuk menambah barang custom, hapus item custom, dan **`Reset Semua Checklist`** (dengan konfirmasi).

3. **Timeline Persiapan**
   - **Data Default**: 7 milestone waktu dengan total 25 tugas yang dapat dicentang:
     - `H-6 Bulan` (4 item), `H-4 Bulan` (3 item), `H-3 Bulan` (3 item), `H-2 Bulan` (3 item), `H-1 Bulan` (4 item), `H-1 Minggu` (4 item), `H-1 Hari` (4 item).
   - **Fitur**: Checkbox per tugas, indikator progres keseluruhan & per milestone, tombol reset (dengan konfirmasi).

4. **Itinerary Perjalanan**
   - **Input Form**: `Nama Kegiatan` (teks wajib), `Tanggal` (date picker), `Jam` (time picker), opsional `Catatan/Lokasi`.
   - **Aksi**: Tambah kegiatan, edit kegiatan, hapus kegiatan, dan tandai selesai.
   - **Tampilan**: Daftar jadwal terurut kronologis berdasarkan tanggal & jam, dikelompokkan per tanggal, serta *empty state* yang ramah saat masih kosong.

#### B. Kalkulator & Keuangan (4 Fitur)

5. **Kalkulator Biaya Umrah**
   - **Input**:
     - `Jumlah Jamaah`: Pilihan cepat `1`–`6` (plus opsi input manual untuk >6).
     - `Harga tiket PP / orang` (default Rp `8.000.000`).
     - `Hotel Madinah` (harga per kamar/malam default Rp `700.000` + `Jumlah malam` default `7`).
     - `Hotel Makkah` (harga per kamar/malam default Rp `1.200.000` + `Jumlah malam` default `5`).
     - `Visa / orang` (default Rp `650.000`).
     - `Transport total` (default Rp `3.500.000`).
     - `Makan / hari / orang` (default Rp `150.000`, otomatis dikalikan total hari menginap).
     - `Oleh-oleh total` (default Rp `3.000.000`).
     - *(Opsional enhancement)* `Jumlah Kamar` (default 1 kamar per 1–4 orang, dapat disesuaikan).
   - **Output (Real-time)**:
     - Rincian subtotal tiap komponen (`Tiket pesawat`, `Hotel total`, `Visa`, `Transport`, `Makan`, `Oleh-oleh`).
     - **`GRAND TOTAL`** dan **`Estimasi Per Orang`**.
     - Tombol pintas **`Jadikan Target Nabung`** (mengisi nominal target di Kalkulator Nabung & Progress Nabung).

6. **Kalkulator Nabung**
   - **Input**: `Target biaya umroh` (default Rp `25.000.000`), `Sudah terkumpul` (default Rp `5.000.000`), `Nabung per bulan` (default Rp `2.000.000`).
   - **Output (Real-time)**:
     - Estimasi durasi (`X bulan`, dihitung $\lceil \max(0, \text{Target} - \text{Terkumpul}) / \text{Nabung per bulan} \rceil$).
     - Proyeksi `Bulan & Tahun` keberangkatan (contoh: `September 2027`).
     - Progress bar persentase terkumpul (`X%`) dan `Sisa yang perlu ditabung`.
     - Validasi edge case: jika sudah terkumpul ≥ target tampilkan status *"Target tercapai! Siap berangkat"*; jika nabung/bulan = 0 tampilkan pesan ramah tanpa error pembagian nol.

7. **Konversi Mata Uang (`SAR ↔ IDR`)**
   - **Input**:
     - `Kurs 1 SAR = ? IDR` (editable, default Rp `4.350`, tersinkron dengan kurs di Catatan Pengeluaran).
     - Field dua arah: mengetik di `Saudi Riyal (SAR)` langsung menghitung `Rupiah (IDR)` dan sebaliknya.
   - **Quick Reference Table**: 5 baris konversi cepat (`10`, `50`, `100`, `500`, `1.000 SAR`).

8. **Catatan Pengeluaran**
   - **Summary Card**: Total pengeluaran dalam `IDR` dan ekuivalen `≈ SAR`, total jumlah transaksi, kurs aktif, serta tombol **`Ubah Kurs`**.
   - **Input Form**:
     - Toggle mata uang (`🇸🇦 SAR` / `🇮🇩 IDR`).
     - `Deskripsi` (teks), `Nominal` (angka).
     - `Kategori` (8 pilihan): `Dokumen & Visa`, `Tiket Pesawat`, `Hotel`, `Transportasi`, `Makan & Minum`, `Belanja & Oleh-oleh`, `Ibadah & Sumbangan`, `Lainnya`.
     - `Tanggal` (default hari ini).
   - **Daftar Transaksi**: Menampilkan riwayat terbaru di atas, nominal asli + hasil konversi, badge kategori, filter per kategori (enhancement), serta tombol hapus transaksi. State berbagi penuh dengan tab `Saya`.

#### C. Di Tanah Suci (1 Fitur)

9. **Arah Kiblat**
   - **Fungsi**: Kompas interaktif melingkar (`U`, `S`, `T`, `B` + penunjuk ikon Ka'bah) berbasis Geolocation API (menghitung bearing ke koordinat Ka'bah `21.4225° N, 39.8262° E`) dan DeviceOrientation API.
   - **Output**: Derajat arah Kiblat dari Utara (contoh: `295° dari Utara`), status arah presisi (*haptic/highlight* hijau saat ponsel mengarah tepat ke Kiblat).
   - **Fallback**: Meminta izin lokasi & sensor secara eksplisit (termasuk `DeviceOrientationEvent.requestPermission()` untuk iOS Safari); jika dibuka di desktop atau sensor tidak tersedia, tampilkan perhitungan sudut Kiblat berbasis lokasi/kota dan panduan kalibrasi angka-8.

#### D. Belanja (1 Fitur)

10. **Rekomendasi Produk Umroh**
    - **Struktur**: 4 tab kategori yang dapat digeser/dipilih:
      1. `Masak & Dapur`
      2. `Laundry & Pakaian`
      3. `Perlengkapan Ibadah`
      4. `Koper & Penerbangan`
    - **Data & Pengelolaan**: Disimpan dalam konfigurasi terstruktur (`products.json` / CMS) berisi nama produk, deskripsi singkat/tips pemakaian, kategori, dan URL eksternal/affiliate marketplace (Shopee/Tokopedia) dengan label `"Lihat Produk →"`.
    - **Disclaimer**: Catatan bawah halaman bahwa harga dan stok mengikuti toko tujuan dan dapat berubah sewaktu-waktu.

---

### Modul 4: Ibadah (`Worship`)

**Tujuan**: Menjadi buku saku manasik & doa interaktif yang **100% tersedia offline**, mudah dibaca di bawah cahaya terang, dan meminimalkan kesalahan hitung putaran.

#### 4.1 Halaman Utama Tab Ibadah
- **Diagram `Urutan Rukun Umrah`**: Alur horizontal 4 tahap: `1. Ihram & Niat → 2. Tawaf → 3. Sa'i → 4. Tahallul`.
- **3 Kartu Panduan Utama**: `Miqat & Niat Ihram`, `Panduan Tawaf`, `Panduan Sa'i`.
- **Kartu Rukun & Doa Langsung**:
  - `Tahallul (Rukun 4)` — aturan memotong rambut pria & wanita + bacaan doa.
  - `Doa Minum Air Zamzam` — bacaan + catatan adab/fiqih.
  - `Doa Keluar Masjid` — bacaan Arab, Latin, Terjemahan.

#### 4.2 Sub-Panduan: `Miqat & Niat Ihram`
- Penjelasan lokasi Miqat sesuai rute perjalanan (Bir Ali untuk kedatangan via Madinah; Yalamlam / di pesawat untuk kedatangan via Jeddah).
- 4 langkah persiapan Ihram berurutan.
- Bacaan **`Doa Niat Umrah`** & **`Talbiyah`** lengkap (Arab, transliterasi Latin, terjemahan Indonesia, dan tips pengamalan).

#### 4.3 Sub-Panduan: `Panduan Tawaf`
- **Disclaimer Fiqih**: Menjelaskan bahwa doa khusus tiap putaran adalah panduan/pilihan untuk memudahkan jamaah, bukan ketentuan baku wajib, sehingga jamaah bebas berdoa dengan bahasa apa pun.
- **Visual Arah Tawaf**: Ilustrasi posisi Ka'bah, Hajar Aswad, Rukun Yamani, dan arah putaran berlawanan jarum jam.
- **Doa & Langkah Awal**: `Doa Masuk Masjidil Haram`, langkah `Memulai dari Hajar Aswad`, dan doa wajib/sunnah `Antara Rukun Yamani → Hajar Aswad` (QS Al-Baqarah: 201).
- **Penghitung & Pemilih Doa 7 Putaran (Interaktif — Upgraded)**:
  - Tombol cepat putaran **`1`–`7`** + widget **Penghitung Putaran (`0/7`, tombol `+1`, `Reset`)** yang otomatis menyinkronkan bacaan doa sesuai putaran aktif!
  - Setiap putaran menampilkan: Tema putaran, teks Arab (ukuran besar & jelas), transliterasi Latin, terjemahan Indonesia, sumber Quran/Hadits, serta `Doa tambahan`.
- **Langkah Pasca-Tawaf (Langkah 4–8)**:
  - `Sesudah Putaran Ketujuh`
  - `Menuju Maqam Ibrahim`
  - `Salat 2 Rakaat Setelah Tawaf` — dilengkapi tombol accordion **`Lihat Surah` / `Tutup`** untuk membaca full Arab & Latin `Al-Fatihah`, `Al-Kafirun`, dan `Al-Ikhlas`.
  - `Doa Setelah Salat`
  - `Minum Air Zamzam & Lanjut Sa'i` (dengan tombol pintas langsung ke `Panduan Sa'i`).

#### 4.4 Sub-Panduan: `Panduan Sa'i`
- **Visual Rute Shafa–Marwah**: Diagram lintasan ganjil (`1, 3, 5, 7` mulai dari Shafa) dan genap (`2, 4, 6` berakhir di Marwah) + penanda area lampu hijau (*raml* / lari kecil untuk pria).
- **Penghitung Lintasan Interaktif (`Penghitung Lintasan`)**:
  - Menampilkan `X/7`, status lintasan aktif (misal `Belum dimulai`, `Putaran 1: Shafa → Marwah`, ..., `Selesai 7/7 — Lanjut Tahallul`), tombol besar **`+1`**, dan tombol **`Reset`** (dengan konfirmasi bila > 0).
- **4 Kartu Langkah & Doa Sa'i**: Teks Arab, Latin, Terjemahan Indonesia, beserta rujukan dalil (`QS Al-Baqarah: 158`, `HR. Muslim`, `QS Al-Baqarah: 127`).

---

### Modul 5: Saya (`Me`)

**Tujuan**: Pusat pengaturan personalisasi, sinkronisasi perangkat, tabungan, catatan spiritual, dan daftar oleh-oleh.

| Fitur | Spesifikasi Detail |
| :--- | :--- |
| **1. Bahasa / Language** | Pemilih bahasa aplikasi (minimal `Indonesia`; siap untuk `Melayu` dan `English` melalui struktur i18n). |
| **2. Sambungkan Layar Utama** | Penjelasan cara install PWA ke Home Screen (iOS & Android) + generator kode pairing 6 digit (berlaku 15 menit, tombol `Kode baru`) jika fitur akses/lisensi diaktifkan. |
| **3. Catatan & Doa Pribadi** | Form `<textarea>` untuk menulis refleksi atau daftar titipan doa keluarga/teman, tombol `Simpan Catatan`, daftar catatan tersimpan lengkap dengan timestamp, aksi **Edit** dan **Hapus**. |
| **4. Progress Nabung** | Card ringkasan (`Terkumpul Rp X`, `Y%`, progress bar, `Target: Rp Z`), input ubah `Target (Rp)`, form `Tambah Tabungan` (`Keterangan (opsional)` + `Jumlah (Rp)` + tombol `+`), serta daftar riwayat setoran (dengan opsi hapus entri jika salah ketik). |
| **5. Catatan Pengeluaran** | Membuka modul `Catatan Pengeluaran` yang sama dengan tab `Persiapan` (100% shared state). |
| **6. Daftar Oleh-oleh** | Form tambah oleh-oleh (`Nama oleh-oleh / penerima`, `Jumlah`, `Catatan (opsional)`), daftar item dengan **checkbox status sudah dibeli** (enhancement) dan tombol hapus. |
| **7. Backup & Restore Data** *(Enhancement)* | Tombol `Ekspor Data (JSON)` dan `Impor Data (JSON)` agar data personal aman saat ganti HP atau membersihkan cache browser. |

---

## 6. Persyaratan Non-Fungsional (Non-Functional Requirements)

1. **Offline-First & Keandalan PWA**:
   - Seluruh halaman inti, Ebook, Ibadah (Tawaf, Sa'i, Miqat, Tahallul, Doa), Checklist, Kalkulator, dan Data Lokal harus bekerja penuh tanpa internet setelah kunjungan pertama.
   - Skor Lighthouse target: Performance ≥ 90, Accessibility ≥ 90, Best Practices ≥ 95, PWA Installable 100%.
2. **Desain Visual & Tipografi (Final — Identitas Khas Muda Umrah)**:
   - **Gaya Desain**: **Flat Design** murni — bersih, sederhana, tanpa bayangan berlebihan (`shadow-none`), mengandalkan garis tepi tipis `1px` dan kontras bidang warna yang tegas.
   - **Palet Warna**:
     - Dominan: **Putih bersih (`#FFFFFF` / `#F8FAFC`)** + **Kuning hangat (`#FACC15` / `#FEFCE8`)** sebagai identitas utama Muda Umrah.
     - Aksen: **Biru Abu / Slate (`#334155`, `#475569`, `#64748B`, `#E2E8F0`)** untuk navigasi, border, ikon, tipografi, dan aksen sekunder.
   - **Efisiensi Navigasi & Microcopy**: Penempatan tombol akses halaman terpusat dan ringkas (tidak bertebaran), teks petunjuk antarmuka dibuat seminimal mungkin agar tampilan bersih, sementara isi konten (Ebook, Ibadah, Checklist) tetap lengkap dan terstruktur rapi.
   - **Font**: `Plus Jakarta Sans` untuk antarmuka & isi konten Latin, serta **`Noto Naskh Arabic`** (`dir="rtl"`, ukuran besar, `line-height` longgar) agar aksara Arab & harakat sangat mudah dibaca.
   - **Ergonomi Mobile**: Touch target minimal `44×44px`, khususnya tombol `+1` pada counter Tawaf & Sa'i agar mudah ditekan satu tangan saat berjalan.
3. **Penyimpanan & Privasi Data**:
   - Data personal user disimpan secara persisten di perangkat (`localStorage` / `IndexedDB`) dengan skema versi (*schema versioning*) agar aman saat aplikasi di-update.
   - Tidak mengirim data catatan doa atau keuangan pribadi ke pihak ketiga.
4. **Keamanan**:
   - Sanitasi seluruh input pengguna (catatan, itinerary, pengeluaran, oleh-oleh) terhadap XSS.
   - Jika menggunakan sistem token `?l=<token>` dan pairing code 6-digit, validasi token dan rate-limiting wajib dilakukan di sisi server.

---

## 7. Model Data (Client State Schema)

Struktur data inti yang disimpan secara lokal (dengan key prefix `muda_umrah_v1_*`):

```typescript
interface MudaUmrahStore {
  settings: {
    language: 'id' | 'ms' | 'en';
    readerFontSize: 'sm' | 'md' | 'lg';
    sarToIdrRate: number; // default: 4350
  };
  ebook: {
    completedChapterIds: string[]; // e.g. ['intro', 'ch-1', ...]
    lastReadChapterId?: string;
  };
  checklists: {
    documents: { id: string; category: string; label: string; checked: boolean; isCustom?: boolean }[];
    packing: { id: string; category: string; label: string; checked: boolean; isCustom?: boolean }[];
    timeline: { id: string; milestone: string; label: string; checked: boolean }[];
  };
  itinerary: {
    id: string;
    title: string;
    date: string; // YYYY-MM-DD
    time: string; // HH:mm
    notes?: string;
    done?: boolean;
  }[];
  costCalculator: {
    pilgrims: number; // 1..6+
    flightPerPerson: number;
    madinahHotelPerNight: number;
    madinahNights: number;
    makkahHotelPerNight: number;
    makkahNights: number;
    visaPerPerson: number;
    transportTotal: number;
    foodPerDayPerPerson: number;
    souvenirTotal: number;
  };
  savings: {
    targetAmount: number;
    monthlySavingPlan: number;
    entries: { id: string; note: string; amount: number; createdAt: string }[];
  };
  expenses: {
    id: string;
    description: string;
    amount: number;
    currency: 'SAR' | 'IDR';
    category: string;
    date: string; // YYYY-MM-DD
  }[];
  worship: {
    tawafRound: number; // 0..7
    saiLap: number;     // 0..7
  };
  personalNotes: {
    id: string;
    content: string;
    createdAt: string;
    updatedAt: string;
  }[];
  souvenirs: {
    id: string;
    name: string;
    quantity: string;
    note?: string;
    bought: boolean;
  }[];
}
```

---

## 8. Rekomendasi Tech Stack & Arsitektur

| Lapisan | Rekomendasi Teknologi | Alasan |
| :--- | :--- | :--- |
| **Frontend Framework** | **Next.js (App Router)** atau **Vite + React + TypeScript** | Ekosistem matang, cepat, type-safe, mudah di-bundle sebagai PWA offline-first. |
| **Styling & UI** | **Tailwind CSS** + **Lucide Icons** | Cepat membangun antarmuka mobile-first yang rapi, ringan, dan konsisten. |
| **PWA & Offline** | **Vite Plugin PWA (Workbox)** atau **Serwist (Next.js)** | Precaching otomatis untuk mode offline penuh di Tanah Suci. |
| **State & Persistence** | **Zustand** (dengan `persist` middleware ke `localStorage`/IndexedDB) | Ringan, reaktif lintas tab (`Persiapan` ↔ `Saya`), mudah ditambah Backup JSON. |
| **Backend (Opsional)** | **Netlify Functions / Vercel Serverless + Supabase / Firebase** | Hanya dibutuhkan jika mengaktifkan sistem lisensi `?l=<token>`, kode pairing 6-digit, atau Cloud Sync akun. |
| **Deployment** | **Netlify** atau **Vercel** | HTTPS otomatis (syarat wajib PWA & Sensor Kompas/GPS), deploy cepat via Git. |

---

## 9. Roadmap & Fase Pengembangan

### Fase 1 — MVP Core (Aplikasi Siap Pakai & Offline-First)
- Setup proyek PWA (React/Next.js + TypeScript + Tailwind + Service Worker).
- Implementasi Global Shell & 5 Tab Navigation (`Beranda`, `Ebook`, `Persiapan`, `Ibadah`, `Saya`).
- Seluruh fitur **Ibadah** lengkap (Miqat & Niat, Tawaf + Counter 7 Putaran, Sa'i + Counter 7 Lintasan, Tahallul & Doa).
- Seluruh alat **Persiapan** (Checklist Dokumen, Barang Bawaan, Timeline, Itinerary, Kalkulator Biaya, Kalkulator Nabung, Konversi SAR↔IDR, Catatan Pengeluaran, Arah Kiblat).
- Seluruh fitur **Saya** (Catatan & Doa, Progress Nabung, Daftar Oleh-oleh, Pengeluaran, Backup/Restore JSON).
- Kerangka **Ebook** + Peta Alur 10 Langkah + Reader (menggunakan struktur bab & placeholder/draft konten awal).

### Fase 2 — Konten Original, Katalog & Monetisasi
- Penulisan & pengisian konten original lengkap **13 Bab Ebook Muda Umrah** + template chat WhatsApp/Tafweej.
- Pengisian katalog **Rekomendasi Produk Umroh** (4 kategori + link affiliate) dan nomor WhatsApp layanan partner (Transport, Muthowif, Visa).
- Implementasi sistem akses/lisensi (`?l=<token>` + 6-digit Home Screen pairing code) **atau** login akun (sesuai keputusan bisnis).

### Fase 3 — Polish & Pengembangan Lanjutan
- Dukungan multi-bahasa (`MS` Melayu & `EN` English) penuh.
- Audio pelafalan niat, talbiyah, dan doa-doa pilihan (bisa di-cache offline).
- Mode Gelap (*Dark Mode*) & opsional Cloud Sync lintas perangkat.

---

## 10. Metrik Keberhasilan (KPI) & Pertanyaan Terbuka

### Metrik Keberhasilan
- **PWA Install Rate**: ≥ 40% pengguna aktif menambahkan **Muda Umrah** ke Home Screen.
- **Offline Reliability**: 0% kegagalan akses halaman Ibadah & Checklist dalam kondisi *airplane mode*.
- **Engagement Persiapan**: Rata-rata pengguna menggunakan minimal 3 alat di tab `Persiapan` sebelum keberangkatan.
- **Ebook Completion Rate**: ≥ 50% pengguna menyelesaikan minimal 5 bab pertama dalam 14 hari.

### Keputusan yang Perlu Difinalisasi Sebelum Coding
1. **Model Akses Pengguna**: Apakah **Muda Umrah** akan dibuka gratis untuk publik, memakai sistem **link lisensi `?l=<token>` + kode 6 digit** (seperti *Slow Umroh*), atau memakai **Login Email/Google**?
2. **Bahasa pada Versi 1 (MVP)**: Fokus **Bahasa Indonesia (`ID`)** saja dulu atau langsung multi-bahasa (`ID`, `MS`, `EN`) sejak hari pertama?
3. **Sumber Konten Ebook**: Apakah kamu sudah punya materi naskah Ebook sendiri untuk 13 bab **Muda Umrah**, atau ingin dibuatkan draf/kerangka materi baru?
4. **Identitas Visual & Warna Brand**: Tetap bernuansa *warm cream/gold* yang elegan seperti referensi, atau ingin palet warna baru yang lebih *fresh/modern* khas anak muda (misal emerald/sage green + warm sand)?
5. **Integrasi Partner/Affiliate**: Apakah nomor WhatsApp layanan (Transport, Muthowif, Visa) dan link produk affiliate Shopee/Tokopedia sudah siap, atau disiapkan sebagai konfigurasi yang mudah diganti nanti?
