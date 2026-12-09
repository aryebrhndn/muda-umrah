export interface EbookBlock {
  type: 'heading' | 'paragraph' | 'bullets' | 'steps' | 'tip' | 'warning' | 'quote' | 'template' | 'apps';
  title?: string;
  text?: string;
  items?: string[];
  apps?: { name: string; role: string }[];
}

export interface EbookChapter {
  id: string;
  numberLabel: string;
  title: string;
  subtitle?: string;
  summary: string;
  image: string;
  roadmapStep?: number; // 1..10
  blocks: EbookBlock[];
}

export interface RoadmapStep {
  step: number;
  title: string;
  summary: string;
  chapterId: string;
  image: string;
}

export const ROADMAP_STEPS: RoadmapStep[] = [
  { step: 1, title: 'Urus Paspor', summary: 'Minimal 2 kata, masa berlaku > 6 bulan, via M-Paspor', chapterId: 'ch-2', image: '/guide-illustrations/ch-2.jpg' },
  { step: 2, title: 'Waktu, Rute & Budget', summary: 'Pilih musim, Madinah/Makkah dulu, timeline H-90', chapterId: 'ch-3', image: '/guide-illustrations/ch-3.jpg' },
  { step: 3, title: 'Beli Tiket Pesawat', summary: 'Pantau promo 2–3 bulan, CGK/KUL & cek terminal', chapterId: 'ch-4', image: '/guide-illustrations/ch-4.jpg' },
  { step: 4, title: 'Booking Hotel', summary: 'Wajib terdaftar di Nusuk · aturan 1 visa = 1 bed', chapterId: 'ch-5', image: '/guide-illustrations/ch-5.jpg' },
  { step: 5, title: 'Urus Visa & Siskopatuh', summary: 'Lewat PPIU resmi, cek keaslian via visa.mofa.gov.sa', chapterId: 'ch-6', image: '/guide-illustrations/ch-6.jpg' },
  { step: 6, title: 'Pesan Transportasi', summary: 'Paket mobil 3 rute + Tafweej H-3, Careem & HHR', chapterId: 'ch-7', image: '/guide-illustrations/ch-7.jpg' },
  { step: 7, title: 'Packing Perlengkapan', summary: 'Dokumen wajib di tas selempang, adaptor kaki 3', chapterId: 'ch-8', image: '/guide-illustrations/ch-8.jpg' },
  { step: 8, title: 'Siapkan Dana', summary: 'Cash Riyal + debit VISA aktif luar negeri + darurat', chapterId: 'ch-9', image: '/guide-illustrations/ch-9.jpg' },
  { step: 9, title: 'Selama di Tanah Suci', summary: 'Bandara → Raudhah Nusuk → Makkah → ALL Indonesia', chapterId: 'ch-10', image: '/guide-illustrations/ch-10.jpg' },
  { step: 10, title: 'Laksanakan Ibadah Umrah', summary: 'Miqat → Tawaf 7× → Sa’i 7× → Tahallul', chapterId: 'ch-11', image: '/guide-illustrations/ch-11.jpg' },
];

export const EBOOK_CHAPTERS: EbookChapter[] = [
  {
    id: 'ch-0',
    numberLabel: 'Pengantar',
    title: 'Kenapa Umrah Mandiri & Cara Memulainya?',
    subtitle: 'Merancang perjalanan ke Baitullah secara tenang, transparan, dan terstruktur',
    summary: 'Makna umrah mandiri yang tenang, 5 fase nyata persiapan, dan cara memakai aplikasi ini.',
    image: '/guide-illustrations/ch-0.jpg',
    blocks: [
      {
        type: 'quote',
        text: '“Kalau Allah sudah memanggil, tidak ada perjalanan yang terlalu jauh. Umrah mandiri bukan soal nekat, melainkan soal persiapan rapi agar ibadah lebih tenang dan sesuai kemampuan.”',
      },
      {
        type: 'paragraph',
        text: 'Banyak calon jamaah menunda niat umrah karena merasa biaya paket selalu tinggi atau jadwal rombongan terlalu padat dan terburu-buru—terutama bagi keluarga muda, orang tua, atau pekerja yang butuh jadwal fleksibel. Melalui perencanaan mandiri yang terstruktur, kamu bisa mengatur sendiri ritme ibadah, pilihan hotel, hingga transparansi anggaran.',
      },
      {
        type: 'steps',
        title: '5 Fase Nyata Persiapan di Lapangan',
        items: [
          'Urus Paspor Lebih Awal: Pastikan paspor aktif minimal 2 kata sebelum berburu tiket promo.',
          'Tentukan Musim, Rute & Anggaran: Pilih waktu terbaik (low season/dingin), rute Madinah atau Makkah dulu, dan hitung biaya.',
          'Amankan Tiket, Hotel Nusuk & Visa: Pesan tiket PP, booking hotel terdaftar Nusuk, lalu proses visa umrah & Siskopatuh via PPIU resmi.',
          'Siapkan Transportasi, Packing & Dana: Booking mobil 3 rute (termasuk Tafweej H-3), susun barang bawaan, dan siapkan Riyal serta kartu debit VISA.',
          'Berangkat, Beribadah & Pulang Tenang: Gunakan panduan lapangan selama di Madinah–Makkah dan tab Ibadah offline saat Tawaf & Sa’i.',
        ],
      },
      {
        type: 'bullets',
        title: 'Yang Kamu Dapatkan di Aplikasi Mandiri Umrah',
        items: [
          '13 Bab Panduan Lengkap: Urutan langkah menyeluruh dari legalitas, biaya, teknis Nusuk/Siskopatuh/Tafweej, hingga pulang ke Indonesia.',
          'Alat Perencanaan di Tab Rencana: Checklist dokumen & barang, kalkulator biaya & tabungan, konverter SAR, pengeluaran, kompas kiblat, dan 82 rekomendasi produk umrah.',
          'Panduan Ibadah Offline di Tab Ibadah: Teks Arab besar, latin, arti, serta penghitung putaran +1 Tawaf & Sa’i tanpa perlu sinyal internet.',
          'Template Chat & Daftar Aplikasi: Pesan WhatsApp bahasa Inggris siap salin dan 11 aplikasi wajib di Arab Saudi.',
        ],
      },
      {
        type: 'tip',
        title: 'Cara Pakai Panduan Ini',
        text: 'Baca berurutan dari Bab 1 sampai Bab 12, tandai tiap bab yang selesai dibaca, gunakan tombol A+ di pojok kanan atas bila ingin tulisan lebih besar, dan langsung praktikkan lewat tab Rencana.',
      },
    ],
  },
  {
    id: 'ch-1',
    numberLabel: 'Bab 1',
    title: 'Kenalan dengan Umrah Mandiri',
    summary: 'Dua gaya perjalanan, dasar hukum resmi UU No. 14/2025, 5 syarat wajib, dan perbandingan biaya.',
    image: '/guide-illustrations/ch-1.jpg',
    blocks: [
      {
        type: 'paragraph',
        text: 'Umrah mandiri adalah perjalanan ibadah umrah tanpa membeli paket rombongan travel, di mana jamaah merancang sendiri tiket pesawat, hotel, transportasi lokal, dan jadwal harian—sementara penerbitan visa umrah tetap diproses melalui provider/PPIU resmi yang terdaftar di Kementerian Agama RI.',
      },
      {
        type: 'bullets',
        title: 'Dua Gaya Umrah Mandiri',
        items: [
          'Tipe Hemat (Budget Traveler): Mengincar tiket promo low season, menginap di hotel nyaman berjarak 700–900 meter (jalan kaki / shuttle), masak ringan di kamar, dan memakai transportasi publik atau kereta cepat.',
          'Tipe Nyaman (Slow & Family Umrah): Memilih kamar keluarga atau apartemen berdapur, hotel bintang 4–5 berjarak 400–500 meter dari pelataran masjid, penerbangan direct/full-service, dan ritme santai untuk keluarga, anak, atau orang tua.',
        ],
      },
      {
        type: 'heading',
        title: 'Dasar Hukum & 5 Syarat Wajib Umrah Mandiri',
      },
      {
        type: 'paragraph',
        text: 'Di Indonesia, umrah mandiri telah diakui dan dilindungi secara hukum melalui UU No. 14 Tahun 2025 selama menggunakan jalur visa resmi Nusuk (bukan menyalahgunakan visa ziarah/turis ilegal). Selaras dengan UU No. 8 Tahun 2019, pencatatan keberangkatan dan penerbitan visa tetap dilakukan melalui PPIU resmi berizin Kemenag RI.',
      },
      {
        type: 'steps',
        title: '5 Syarat Wajib (Pasal 87A UU No. 14/2025)',
        items: [
          'Beragama Islam.',
          'Memiliki paspor aktif dengan masa berlaku minimal 6 bulan sejak jadwal keberangkatan/kepulangan.',
          'Memiliki tiket pesawat pulang–pergi (PP) dengan jadwal keberangkatan dan kepulangan yang jelas.',
          'Memiliki surat keterangan sehat dari dokter / vaksinasi wajib sesuai ketentuan kesehatan perjalanan.',
          'Memiliki visa umrah dan bukti pemesanan akomodasi/hotel resmi yang tercatat melalui penyedia layanan terdaftar Kemenag RI.',
        ],
      },
      {
        type: 'heading',
        title: 'Alur Perjalanan & Perbandingan dengan Paket Travel',
      },
      {
        type: 'paragraph',
        text: 'Secara teknis, alur perjalanan umrah mandiri sama seperti bepergian ke luar negeri pada umumnya (seperti ke Singapura atau Malaysia). Proses imigrasi di bandara Arab Saudi biasanya hanya memakan waktu sekitar 15–25 menit selama dokumen lengkap. Bagi pemula, kamu tetap bebas menyewa muthawif lokal harian (sering kali mahasiswa Indonesia di Makkah/Madinah) khusus saat pelaksanaan ibadah umrah.',
      },
      {
        type: 'bullets',
        title: 'Kelebihan & Tantangan Umrah Mandiri',
        items: [
          'Hemat 25–40% Biaya: Paket travel Rp 30 jutaan sering kali bisa ditekan menjadi ± Rp 20–22 juta dengan kelas hotel setara, tanpa biaya tambahan tak terduga (tip wajib, laundry mahal, atau biaya rombongan).',
          'Jadwal Bebas & Tidak Tergesa: Tidak perlu menunggu 40 orang rombongan naik turun bus selama 2–3 jam; cocok bila membawa orang tua atau anak kecil.',
          'Bebas Pilihan Makan: Tidak bosan dengan menu prasmanan hotel; bisa kulineran lokal (20–30 SAR / ± Rp 90–135 ribu per porsi) atau masak hemat di kamar.',
          'Tantangan yang Perlu Disiapkan: Butuh ketelitian mengecek aturan Nusuk, mengurus booking sendiri, dan membiasakan diri memakai aplikasi seperti Nusuk, Careem, dan Google Maps.',
        ],
      },
      {
        type: 'tip',
        title: 'Perlindungan Jamaah',
        text: 'Selalu simpan bukti transaksi resmi tiket, hotel, dan invoice provider visa. Jamaah umrah mandiri memiliki hak pelaporan kepada Kementerian Agama bila terjadi wanprestasi layanan dari penyedia resmi.',
      },
    ],
  },
  {
    id: 'ch-2',
    numberLabel: 'Bab 2',
    title: 'Urus Paspor Dulu, Jangan Nanti',
    summary: 'Syarat dokumen baru/perpanjangan, aturan 2 kata (Endorsement), 5 langkah M-Paspor & biaya resmi.',
    image: '/guide-illustrations/ch-2.jpg',
    roadmapStep: 1,
    blocks: [
      {
        type: 'paragraph',
        text: 'Paspor adalah fondasi paling awal. Tanpa nomor paspor aktif, kamu tidak bisa langsung membeli promo tiket pesawat maupun mengajukan visa. Saat ini paspor Indonesia memiliki pilihan masa berlaku hingga 10 tahun, sehingga mengurusnya jauh hari adalah langkah paling aman.',
      },
      {
        type: 'bullets',
        title: 'Dokumen Wajib Pengajuan Paspor Baru',
        items: [
          'e-KTP Asli: Masih berlaku (atau Surat Keterangan Perekaman e-KTP sah dari Disdukcapil).',
          'Kartu Keluarga (KK): Pastikan penulisan nama, tanggal lahir, dan nama orang tua seragam dengan KTP.',
          'Salah Satu Dokumen Pendukung: Akta Kelahiran, Buku Nikah, atau Ijazah yang mencantumkan nama lengkap, tempat/tanggal lahir, dan nama orang tua.',
          'Perpanjangan Paspor (terbit ≥ 2009): Cukup membawa e-KTP dan paspor lama asli.',
        ],
      },
      {
        type: 'warning',
        title: 'Aturan Wajib Minimal 2 Kata pada Nama (Endorsement)',
        text: 'Imigrasi Arab Saudi dan maskapai internasional mewajibkan nama penumpang minimal terdiri dari 2 kata. Jika nama di KTP/paspor hanya 1 kata (atau singkatan tidak jelas), ajukan layanan Endorsement penambahan nama ayah/kakek di kantor imigrasi sejak awal agar tidak gagal saat checkout tiket atau pengurusan visa.',
      },
      {
        type: 'steps',
        title: '5 Langkah Pengajuan via Aplikasi M-Paspor',
        items: [
          'Install & Daftar M-Paspor: Unduh aplikasi resmi M-Paspor di Play Store/App Store, daftar akun, dan verifikasi OTP email.',
          'Ajukan Permohonan: Pilih tujuan "Umrah", pilih layanan Reguler (± 4 hari kerja) atau Percepatan (selesai hari yang sama), unggah foto dokumen, lalu pilih kantor imigrasi dan jadwal kedatangan.',
          'Bayar Kode Billing Maksimal 2 Jam: Segera bayar melalui m-banking, ATM, atau kantor pos dalam batas waktu 2 jam setelah kode terbit—jika lewat, antrean otomatis hangus.',
          'Datang ke Kantor Imigrasi: Bawa seluruh dokumen asli dan fotokopi 1–2 lembar untuk sesi foto, sidik jari, dan wawancara singkat (± 30–60 menit).',
          'Ambil Paspor & Cek Data: Paspor umumnya jadi dalam 3–4 hari kerja. Periksa ulang ejaan nama dan tanggal lahir agar 100% sama dengan KTP/KK sebelum meninggalkan loket.',
        ],
      },
      {
        type: 'bullets',
        title: 'Rincian Biaya Resmi Pembuatan Paspor (Imigrasi RI)',
        items: [
          'Paspor Biasa 48 Halaman (5 Tahun): Rp 350.000.',
          'Paspor Biasa 48 Halaman (10 Tahun): Rp 650.000.',
          'E-Paspor (5 Tahun): Rp 650.000.',
          'E-Paspor (10 Tahun — Direkomendasikan): Rp 950.000 — lebih awet dan mendukung jalur autogate bandara yang jauh lebih cepat.',
          'Layanan Percepatan (Jadi di Hari yang Sama): Tambahan biaya +Rp 1.000.000 di luar tarif buku paspor.',
        ],
      },
      {
        type: 'tip',
        title: 'Tips Rapi Dokumen Keluarga',
        text: 'Simpan dokumen asli dan fotokopi dalam map bening terpisah per anggota keluarga, lalu scan seluruh halaman biodata paspor ke HP dan Google Drive. Pastikan masa berlaku paspor masih > 6 bulan dari tanggal kepulangan.',
      },
    ],
  },
  {
    id: 'ch-3',
    numberLabel: 'Bab 3',
    title: 'Tentukan Waktu, Rute & Budget',
    summary: 'Perbandingan 4 musim, rute Madinah/Makkah, patokan biaya realistis & timeline mundur H-90.',
    image: '/guide-illustrations/ch-3.jpg',
    roadmapStep: 2,
    blocks: [
      {
        type: 'bullets',
        title: 'Memilih Musim Berangkat yang Tepat',
        items: [
          'Low Season (Muharram, Safar, Rabiul Awal, Syawal / sekitar Juli–November): Harga tiket dan hotel bisa 30–40% lebih hemat, masjid & Raudhah lebih lengang. Bulan Oktober sering menjadi favorit karena cuaca mulai melunak.',
          'Musim Dingin (November–Februari): Suhu Madinah sejuk (10–20°C) dan Makkah hangat nyaman—sangat ideal untuk orang tua dan anak-anak, meski harga sedikit naik saat libur akhir tahun.',
          'Musim Panas (Mei–Agustus): Suhu siang bisa mencapai 45–50°C tetapi antrean relatif lebih longgar; wajib bawa payung/topi, kacamata hitam, face mist, dan sering minum Zamzam.',
          'Bulan Ramadhan: Pahala berlipat dan atmosfer sangat istimewa, namun tarif tiket dan hotel melonjak 2–3× lipat (hotel menara jam bisa mencapai Rp 20+ juta/malam) dengan kepadatan tertinggi.',
        ],
      },
      {
        type: 'heading',
        title: 'Urutan Rute & Pilihan Penerbangan',
      },
      {
        type: 'bullets',
        items: [
          'Madinah Dulu (Direkomendasikan untuk Pemula, Keluarga & Lansia): Setelah terbang ± 9 jam, jamaah bisa istirahat dan adaptasi lebih tenang di Madinah, lalu ambil miqat dengan nyaman di Masjid Bir Ali sebelum ke Makkah.',
          'Makkah Dulu: Lebih ringkas dan terkadang lebih hemat transport untuk solo/teman, tetapi harus siap mengganti kain ihram dan berniat miqat di pesawat sebelum mendarat di Jeddah.',
          'Direct vs Transit: Penerbangan direct (Saudia, Garuda, ± 8–9 jam) paling nyaman untuk anak & orang tua. Penerbangan transit (Malaysia Airlines, Qatar, Turkish, AirAsia) sering lebih murah—hindari durasi transit lebih dari 4 jam jika membawa keluarga.',
        ],
      },
      {
        type: 'bullets',
        title: 'Patokan Anggaran Realistis Umrah Mandiri',
        items: [
          'Tiket Pesawat PP (CGK–JED/MED): Normal Rp 13–18 juta | Low season (Sep–Des) Rp 9–12 juta | Promo/start KUL Rp 6–8 juta.',
          'Hotel per Kamar/Malam: Bintang 3 (500–800 m) Rp 700 ribu–1 juta | Bintang 4–5 dekat pelataran Rp 1,5–3 juta | Apartemen/guest house Rp 400–600 ribu.',
          'Visa Umrah + Siskopatuh + Asuransi: Rp 2,7–3,5 juta per orang melalui PPIU resmi.',
          'Makan & Jajan Harian: Resto Arab/India 25–40 SAR (± Rp 100–180 ribu) | Masak sendiri di kamar 5–10 SAR (± Rp 20–40 ribu) | Kopi/camilan 5–10 SAR. Siapkan ekstra Rp 1–2 juta bila ingin banyak kulineran.',
        ],
      },
      {
        type: 'steps',
        title: 'Timeline Persiapan Mundur (H-90 sampai Hari H)',
        items: [
          'H-90 Hari: Pastikan seluruh paspor aktif dan mulai kumpulkan tabungan sesuai target kalkulator.',
          'H-75 Hari: Pantau harga tiket mingguan di Skyscanner/Google Flights dan buat daftar incaran hotel.',
          'H-60 Hari: Beli tiket pesawat PP, finalisasi anggaran + dana cadangan, serta lakukan vaksinasi meningitis & polio (bawa fotokopi KTP, KK & paspor).',
          'H-45 Hari: Booking hotel yang sudah terverifikasi Nusuk, proses visa & Siskopatuh ke PPIU resmi, dan buat folder digital "Dokumen Umroh".',
          'H-30 Hari: Cek ulang seluruh konfirmasi booking, tukar uang Riyal (SAR) awal, dan lengkapi perlengkapan (ihram, mukena, sandal, kantong sandal, sajadah travel).',
          'H-21 Hari: Susun itinerary harian dan install aplikasi penting (Nusuk, Careem, HHR Train, Google Maps).',
          'H-14 Hari: Pastikan PDF visa sudah terbit & terverifikasi, masukkan berkas ke tas dokumen, dan bereskan tagihan rumah tangga sebelum berangkat.',
          'H-7 Hari: Mulai packing terpisah (bagasi vs kabin), siapkan obat pribadi, dan cetak cadangan dokumen kertas.',
          'H-3 sampai H-1 Hari: Kurangi aktivitas berat, cek cuaca Madinah–Makkah, potong kuku/rapikan rambut, istirahat cukup, dan perbanyak dzikir. Pada Hari H, tiba di bandara 3–4 jam sebelum terbang.',
        ],
      },
      {
        type: 'tip',
        title: 'Langsung Simulasikan di Aplikasi',
        text: 'Gunakan tab Rencana → Keuangan → Biaya untuk menghitung estimasi total keluarga, lalu tekan "Jadikan Target Nabung" agar target tabungan otomatis terpasang.',
      },
    ],
  },
  {
    id: 'ch-4',
    numberLabel: 'Bab 4',
    title: 'Strategi Tiket Pesawat',
    summary: '4 trik tiket murah (termasuk rute KLIA), Full Service vs LCC, panduan 4 terminal & cara Skyscanner.',
    image: '/guide-illustrations/ch-4.jpg',
    roadmapStep: 3,
    blocks: [
      {
        type: 'paragraph',
        text: 'Tiket pesawat mengambil porsi terbesar (35–45%) dari total anggaran umrah mandiri. Kuncinya adalah fleksibel pada tanggal berangkat dan memahami pola promo maskapai—misalnya Saudia Airlines kerap menggelar flash sale sekitar bulan Agustus untuk jadwal penerbangan September–Desember.',
      },
      {
        type: 'steps',
        title: '4 Trik Berburu Tiket Hemat',
        items: [
          'Cek Opsi Start dari Kuala Lumpur (KUL): Tiket KUL–JED saat promo sering jatuh jauh lebih murah dibanding langsung CGK–JED. Kamu bisa beli CGK–KUL terpisah (± Rp 700–900 ribu), tiba 1–2 hari lebih awal, dan menginap nyaman di area Kota Warisan (10–15 menit dari KLIA, mulai ± Rp 400 ribu/malam).',
          'Ikuti Komunitas Promo Umrah Mandiri: Info error fare dan flash sale sering beredar cepat di grup Telegram/WhatsApp/Facebook komunitas umrah mandiri.',
          'Pesan 2–3 Bulan Sebelum Berangkat: Rentang H-60 sampai H-90 umumnya memberi kombinasi harga terbaik sebelum kursi murah habis.',
          'Pantau Akun Resmi Maskapai & Siapkan Saldo: Saat maskapai besar (seperti Saudia) menggelar promo diskon hingga 50% (dari Rp 16–18 juta menjadi ~Rp 12 juta), kursi cepat habis—pastikan kartu debit/kredit siap transaksi.',
        ],
      },
      {
        type: 'bullets',
        title: 'Perbandingan Full Service vs LCC',
        items: [
          'Maskapai Full Service (Saudia, Garuda Indonesia, Qatar Airways, Emirates): Harga sudah mencakup bagasi 23–30 kg, makan di pesawat, hiburan layar, dan umumnya jatah air Zamzam 5L saat pulang.',
          'Maskapai LCC / Bertarif Rendah (Flynas, Scoot, IndiGo, AirAsia): Harga awal tampak murah, tetapi bagasi tercatat, pilih kursi, dan makanan dikenakan biaya tambahan—selalu hitung total akhir sebelum checkout.',
        ],
      },
      {
        type: 'bullets',
        title: 'Kenali 4 Terminal Bandara Tujuan di Arab Saudi',
        items: [
          'Bandara Madinah (MED — Prince Mohammad bin Abdulaziz): Hanya 1 terminal, alur ringkas, imigrasi relatif cepat, jarak ke area Masjid Nabawi ± 25–30 menit.',
          'Bandara Jeddah Terminal 1 (King Abdulaziz): Terminal utama yang modern dan terhubung langsung dengan stasiun Kereta Cepat Haramain (HHR) menuju Makkah maupun Madinah.',
          'Bandara Jeddah Terminal Haji: Khusus penerbangan umrah/haji tertentu (termasuk sebagian flight Garuda); tidak memiliki akses langsung kereta HHR.',
          'Bandara Jeddah Terminal Utara: Umumnya dipakai maskapai LCC (Flynas, Scoot, IndiGo); fasilitas lebih sederhana dan lokasi terpisah—selalu cek terminal di e-ticket sebelum pesan jemputan.',
        ],
      },
      {
        type: 'steps',
        title: '6 Langkah Praktis Mencari Tiket di Skyscanner',
        items: [
          'Buka situs atau aplikasi Skyscanner (skyscanner.co.id), pilih rute CGK/KUL menuju JED/MED (atau pilih Multi-Kota: pulang dari kota berbeda).',
          'Pilih tampilan "Whole Month / Sepanjang Bulan" pada kalender tanggal untuk langsung melihat tanggal dengan tarif terendah.',
          'Aktifkan lonceng Price Alert (Peringatan Harga) agar mendapat notifikasi email saat harga turun di bawah target (misal < Rp 8–10 juta).',
          'Bandingkan durasi transit, terminal pendaratan, dan apakah tarif sudah termasuk bagasi.',
          'Gunakan patokan: Rp 11–12 juta PP sudah tergolong bagus untuk direct/full-service; di bawah Rp 8 juta termasuk promo sangat istimewa.',
          'Lakukan pembayaran langsung di situs resmi maskapai atau OTA bereputasi besar (seperti Trip.com)—hindari situs agen tidak dikenal yang rawan kendala refund/reschedule.',
        ],
      },
    ],
  },
  {
    id: 'ch-5',
    numberLabel: 'Bab 5',
    title: 'Booking Hotel Madinah & Makkah',
    summary: 'Alur approval Nusuk, aturan 1 visa = 1 bed, cegah cancel sepihak, tips lokasi & 3 jalur booking.',
    image: '/guide-illustrations/ch-5.jpg',
    roadmapStep: 4,
    blocks: [
      {
        type: 'warning',
        title: 'Wajib Terdaftar di Nusuk & Aturan 1 Visa = 1 Bed',
        text: 'Alur resmi visa adalah: Booking hotel → Provider visa input data hotel & tanggal ke sistem Nusuk → Pihak hotel menyetujui (approve) di Nusuk → Visa terbit. Jika hotel tidak terdaftar resmi di Nusuk atau jumlah tempat tidur (bed) kurang dari jumlah jamaah (misal 5 orang hanya pesan kamar Triple), visa dapat tertunda atau ditolak.',
      },
      {
        type: 'steps',
        title: 'Cara Memastikan Hotel Aman untuk Visa Nusuk',
        items: [
          'Cek nama hotel di aplikasi Nusuk atau daftar referensi resmi (seperti tfamanasek.com/daftar-hotel-resmi-nusuk).',
          'Konfirmasikan nama hotel yang diincar kepada provider visa/PPIU sebelum melunasi pembayaran penuh.',
          'Pastikan kapasitas bed sesuai jumlah pemohon visa: Double/Twin (2 orang), Triple (3 orang), Quad (4 orang), atau gabungkan kamar sesuai jumlah anggota keluarga.',
          'Hindari listing hotel baru yang sangat murah tanpa ulasan jelas karena berisiko belum aktif di sistem Nusuk.',
        ],
      },
      {
        type: 'bullets',
        title: 'Mencegah Pembatalan Sepihak & Memilih Lokasi Ideal',
        items: [
          'Pilih Prepaid / Non-Refundable Saat Musim Ramai: Pada peak season (Ramadhan, Desember–Januari), reservasi "Free Cancellation / Pay at Property" lebih rentan dibatalkan sepihak. Tarif terbayar di muka lebih mengunci kamar langsung di sistem hotel.',
          'Lokasi di Madinah: Hotel bintang 3–5 di sekitar Masjid Nabawi umumnya hanya berjarak 2–5 menit jalan kaki. Utamakan sisi menghadap kiblat / dekat gerbang utama sesuai akses jamaah pria & wanita.',
          'Lokasi di Makkah: Ring 1 / pelataran (seperti area Zamzam Tower / Clock Tower) paling dekat tetapi mahal; Ring 2–3 jauh lebih hemat dan menyediakan free shuttle bus 24 jam (cek kontur jalan di Google Maps agar tidak menanjak curam jika jalan kaki).',
          'Fasilitas Penting Keluarga & Lansia: Pertimbangkan kamar dengan kitchenette/dapur kecil untuk masak hemat, akses mesin cuci (laundry luar ± 15 SAR/kg), dan lift yang memadai untuk stroller atau kursi roda.',
        ],
      },
      {
        type: 'bullets',
        title: '3 Jalur Booking Hotel yang Umum Dipakai',
        items: [
          'Aplikasi / Situs Resmi Jaringan Hotel (ALL – Accor, Hilton, Marriott): Sering lebih murah jutaan rupiah dibanding OTA bila dipesan 2–3 bulan sebelumnya. Pada aplikasi ALL, alurnya: pesan kamar → tunggu email invoice resmi hotel → klik tautan bayar → lunasi via QR/kartu VISA.',
          'OTA Internasional Tepercaya (Trip.com, Booking.com, Agoda): Praktis membandingkan ratusan hotel sekaligus, proses cepat, dan dukungan pelanggan responsif (Trip.com banyak dipilih jamaah mandiri).',
          'Broker Allotment Terpercaya: Terkadang menawarkan harga khusus untuk hotel populer, namun wajib pastikan kredibilitasnya melalui rekomendasi komunitas tepercaya agar terhindar dari penipuan.',
        ],
      },
      {
        type: 'tip',
        title: 'Daftar 11 Hotel Terdekat Masjid Nabawi',
        text: 'Lihat daftar 11 hotel populer yang dekat dengan pelataran Masjid Nabawi beserta panduan mencari hotel hemat di Bab 12 (Lampiran).',
      },
    ],
  },
  {
    id: 'ch-6',
    numberLabel: 'Bab 6',
    title: 'Visa Umrah & Siskopatuh',
    summary: 'Peran Visa & Siskopatuh, 5 tahap penerbitan (1–3 hari), estimasi biaya & cek keaslian MOFA.',
    image: '/guide-illustrations/ch-6.jpg',
    roadmapStep: 5,
    blocks: [
      {
        type: 'paragraph',
        text: 'Visa Umrah adalah izin masuk resmi Arab Saudi (berlaku ± 30 hari) yang diproses melalui provider/PPIU berizin—tidak diajukan perorangan langsung ke kedutaan. Sementara Siskopatuh adalah sistem pencatatan resmi jamaah umrah oleh Kementerian Agama RI untuk perlindungan dan pendataan keberangkatan.',
      },
      {
        type: 'bullets',
        title: '3 Dokumen Syarat Wajib & Estimasi Biaya',
        items: [
          'Paspor Aktif: Scan halaman biodata dengan masa berlaku minimal 6 bulan dan nama minimal 2 kata.',
          'Tiket Pesawat PP: E-ticket keberangkatan dan kepulangan yang jelas.',
          'Bukti Booking Hotel Nusuk: Voucher hotel Madinah & Makkah dengan jumlah bed sesuai jumlah jamaah.',
          'Estimasi Biaya Resmi: Sekitar Rp 2.700.000 – Rp 3.500.000 per orang (umumnya sudah mencakup Visa Umrah, pendaftaran Siskopatuh, dan asuransi perjalanan Saudi).',
        ],
      },
      {
        type: 'steps',
        title: '5 Langkah Pengurusan hingga Verifikasi Visa',
        items: [
          'Kirim Dokumen Lengkap ke PPIU Resmi: Pastikan seluruh ejaan nama pada paspor, tiket, dan hotel cocok 100%.',
          'Pendaftaran Siskopatuh: Provider mendaftarkan data jamaah ke sistem Kemenag RI (walau tidak selalu dicek fisik setiap keberangkatan, tetap dianjurkan demi kepatuhan bila ada pemeriksaan acak).',
          'Input ke Sistem Nusuk & Persetujuan Hotel: Provider memasukkan paket hotel ke Nusuk lalu menunggu persetujuan dari pihak hotel.',
          'Penerbitan PDF Visa: Umumnya terbit dalam 1–3 hari kerja (bisa 2–7 hari saat musim padat). Simpan versi PDF di HP sekaligus cetak 1–2 lembar.',
          'Verifikasi Keaslian Mandiri (Wajib): Scan barcode di bagian bawah PDF visa, lalu cek di situs resmi visa.mofa.gov.sa/visaservices/searchvisa menggunakan Nomor Paspor + Nama Depan + Kewarganegaraan Indonesia.',
        ],
      },
      {
        type: 'warning',
        title: 'Catatan Pembaruan Kebijakan Visa Saudi',
        text: 'Pemerintah Arab Saudi sempat mengumumkan perluasan izin umrah bagi pemegang berbagai jenis visa aktif (mulai akhir 2025), namun implementasi teknis bagi WNI dapat berubah sewaktu-waktu. Selalu konfirmasi ketentuan terbaru ke PPIU resmi atau sumber resmi Kemenag & Nusuk sebelum finalisasi.',
      },
    ],
  },
  {
    id: 'ch-7',
    numberLabel: 'Bab 7',
    title: 'Transportasi Umrah Mandiri',
    summary: 'Sewa mobil 3 rute + alur Tafweej H-3, taksi online Careem/Uber, dan Kereta Cepat Haramain (HHR).',
    image: '/guide-illustrations/ch-7.jpg',
    roadmapStep: 6,
    blocks: [
      {
        type: 'paragraph',
        text: 'Transportasi antarkota di Arab Saudi (Bandara–Madinah–Makkah–Jeddah) sangat tertata. Idealnya pesan sewa mobil minimal 1 minggu sebelum berangkat dari Indonesia, sedangkan tiket Kereta Cepat Haramain (HHR) bisa dipesan H-3 sampai H-5 sebelum perjalanan.',
      },
      {
        type: 'bullets',
        title: '3 Opsi Utama Transportasi di Arab Saudi',
        items: [
          '1. Sewa Mobil + Driver (Paling Praktis untuk Keluarga): Pilih armada sesuai jumlah penumpang & koper—Sedan/Camry (2–3 orang, koper ringan), Hyundai H1/Staria/Hiace (1–2 keluarga), atau GMC/Coaster/Bus (rombongan besar). Umumnya bayar tunai (cash SAR) langsung ke driver dan bersedia singgah Miqat di Bir Ali.',
          '2. Taksi Online (Careem / Uber): Tarif transparan dan pasti di aplikasi—sangat praktis untuk perjalanan dalam kota seperti ke Masjid Quba, Jabal Uhud, pusat oleh-oleh, atau kulineran.',
          '3. Kereta Cepat Haramain (HHR Train): Melaju 300 km/jam menghubungkan Madinah–Jeddah–Makkah dalam ± 2 jam. Fasilitas lengkap (AC dingin, mushola, kafetaria, lift lansia), sangat nyaman untuk pasangan/solo dengan koper ringkas, tetapi kurang praktis bila membawa banyak koper besar bersama anak kecil.',
        ],
      },
      {
        type: 'steps',
        title: '6 Langkah Aman Booking Mobil + Surat Tafweej',
        items: [
          'Hubungi agen transportasi Saudi via WhatsApp (gunakan template pesan bahasa Inggris di Bab 12 / tab Template & App).',
          'Negosiasikan Paket 3 Rute Sekaligus (Bandara Madinah → Hotel Madinah → Hotel Makkah via Bir Ali → Bandara Jeddah) agar tarif jauh lebih hemat dibanding pesan satuan.',
          'Kirim detail nomor penerbangan, jam mendarat, jumlah penumpang, jumlah koper, dan tipe mobil yang diinginkan.',
          'Minta konfirmasi tertulis berisi total harga final dan kode booking.',
          'Pada H-3 Keberangkatan: Kirim foto/scan visa umrah agar agen menerbitkan surat Tafweej (surat izin resmi kendaraan pengangkut jamaah umrah di bandara—umumnya gratis dari agen transport).',
          'Pada H-1 (24 Jam Sebelum Mendarat): Konfirmasi ulang jadwal penjemputan serta minta nama driver, nomor WhatsApp aktif, dan nomor plat kendaraan.',
        ],
      },
      {
        type: 'tip',
        title: 'Template Chat Siap Salin',
        text: 'Seluruh 4 template pesan WhatsApp bahasa Inggris (1 rute, paket 3 rute, minta Tafweej H-3, dan konfirmasi driver H-24 jam) sudah tersedia di segmen "Template & App" pada tab Panduan ini.',
      },
    ],
  },
  {
    id: 'ch-8',
    numberLabel: 'Bab 8',
    title: 'Packing & Perlengkapan Efisien',
    summary: 'Strategi sesuai fasilitas hotel, pembagian 3 tas, perawatan iklim gurun & perlengkapan wajib.',
    image: '/guide-illustrations/ch-8.jpg',
    roadmapStep: 7,
    blocks: [
      {
        type: 'paragraph',
        text: 'Kunci packing yang nyaman adalah ringkas, sesuai lama menginap, dan menyesuaikan fasilitas hotel. Jangan penuhi koper sejak berangkat agar masih tersedia ruang untuk oleh-oleh saat pulang.',
      },
      {
        type: 'bullets',
        title: 'Sesuaikan Barang dengan Fasilitas Hotel',
        items: [
          'Hotel Tanpa Dapur / Mesin Cuci: Bawa rice cooker mini, bumbu/lauk kering vacuum, serta tas cuci manual atau mesin cuci & pengering lipat portable (jauh lebih hemat dibanding laundry luar ± 15 SAR/kg).',
          'Hotel Apartemen / Suite Lengkap: Bila sudah tersedia dapur, kulkas, dan mesin cuci, cukup bawa bumbu instan Indonesia dan camilan favorit.',
          'Perjalanan Singkat (7–10 Hari Tanpa Cuci): Maksimalkan jatah bagasi untuk membawa pakaian ganti yang cukup agar tidak repot mencuci.',
        ],
      },
      {
        type: 'bullets',
        title: 'Pembagian 3 Jenis Tas yang Disarankan',
        items: [
          'Tas Selempang Kecil (Wajib Menempel di Badan): Paspor asli, print visa/e-ticket/hotel, buku kuning vaksin, uang cash SAR, kartu debit VISA, HP, charger, lip balm, dan kantong sandal. Jangan pernah taruh dokumen penting di koper bagasi.',
          'Koper Kabin (20–21 Inci): Kain ihram/mukena, 1–2 stel baju ganti saat transit, obat pribadi, sajadah tipis, camilan, dan power bank (power bank dilarang masuk bagasi).',
          'Koper Bagasi (28–32 Inci + Gembok TSA): Pakaian utama (gamis/jubah/koko/celana longgar), sandal cadangan, payung lipat, kacamata hitam, perlengkapan mandi, gunting/alat cukur tahallul, dan perlengkapan masak/laundry.',
        ],
      },
      {
        type: 'bullets',
        title: 'Perawatan Iklim Gurun, Kesehatan & Elektronik',
        items: [
          'Perawatan Iklim Kering: Udara Saudi sangat kering—wajib bawa lip balm (simpan di tas selempang, oles tiap keluar ruangan), pelembab wajah/kulit, sunblock, tisu basah/kering, dan masker cadangan.',
          'Obat Pribadi & Vitamin: Bawa paracetamol, obat flu/batuk, asam mefenamat/pereda nyeri, obat lambung, dan vitamin harian sesuai kebutuhan keluarga.',
          'Elektronik Wajib: Travel adaptor universal kaki tiga (colokan listrik Saudi menggunakan tipe G/UK), charger HP, dan kabel USB cadangan.',
          'Bekal Selera Indonesia: Bawa sambal sachet, abon, kering kentang, ikan kaleng, atau bumbu nasi goreng instan—menu sarapan hotel di Makkah terkadang terasa kurang cocok bagi sebagian lidah Indonesia.',
        ],
      },
      {
        type: 'tip',
        title: 'Gunakan Checklist Interaktif & Daftar Produk',
        text: 'Centang 32 item barang bawaan di tab Rencana → Checklist → Barang, dan lihat 82 referensi perlengkapan di tab Rencana → Alat → Rekomendasi Produk Umroh.',
      },
    ],
  },
  {
    id: 'ch-9',
    numberLabel: 'Bab 9',
    title: 'Dana & Metode Pembayaran',
    summary: 'Kombinasi Cash SAR & Debit VISA contactless, dana darurat 500–1.000 SAR & tips bank digital.',
    image: '/guide-illustrations/ch-9.jpg',
    roadmapStep: 8,
    blocks: [
      {
        type: 'paragraph',
        text: 'Hampir seluruh minimarket (seperti Bin Dawood), restoran, apotek, hingga toko oleh-oleh di Madinah dan Makkah sudah menerima pembayaran kartu/tap (contactless). Mengombinasikan uang tunai Riyal dan kartu debit VISA adalah cara paling aman, praktis, dan transparan.',
      },
      {
        type: 'bullets',
        title: '2 Sumber Pembayaran Utama & Dana Darurat',
        items: [
          'Uang Tunai Riyal (SAR): Tukar secukupnya di Indonesia sebelum berangkat untuk membayar driver transport jarak jauh, tip (10–15 SAR), sedekah, dan pedagang pasar tradisional. Money changer resmi dekat Nabawi juga buka hingga malam; tarik tunai ATM Saudi umumnya dikenakan biaya admin ± Rp 25.000/transaksi.',
          'Dana Darurat Tunai (500–1.000 SAR / ± Rp 2–4 Juta): Simpan terpisah di dua tempat berbeda (sebagian di dompet/tas badan, sebagian di koper terkunci) sebagai antisipasi kendala kartu.',
          'Kartu Debit VISA Aktif Internasional: Gunakan untuk makan harian, belanja supermarket, dan oleh-oleh agar tidak perlu membawa terlalu banyak uang tunai.',
        ],
      },
      {
        type: 'bullets',
        title: 'Rekomendasi Kartu Debit yang Praktis Dipakai di Saudi',
        items: [
          'Bank Digital VISA (Bank Jago / Jenius): Sangat praktis karena punya sakelar transaksi internasional langsung di aplikasi, mendukung tap-to-pay tanpa PIN, notifikasi saldo real-time, kurs kompetitif, serta fitur blokir kartu instan bila hilang.',
          'Kartu Debit VISA Bank Konvensional (misal Mandiri VISA): Juga dapat digunakan dengan lancar selama fitur transaksi luar negeri sudah aktif.',
          'Catatan Apple Pay: Saat ini kartu bank terbitan Indonesia umumnya belum mendukung Apple Pay di terminal EDC Saudi, sehingga tetap wajib membawa kartu debit fisik.',
        ],
      },
      {
        type: 'warning',
        title: 'Aktifkan Transaksi Internasional Minimal H-7',
        text: 'Pastikan fitur transaksi luar negeri, contactless, dan batas limit harian kartu debit sudah diaktifkan lewat aplikasi bank atau CS sebelum terbang ke Arab Saudi.',
      },
      {
        type: 'tip',
        title: 'Pantau Pengeluaran & Kurs Offline',
        text: 'Catat setiap belanja SAR/IDR di tab Rencana → Keuangan → Pengeluaran, dan cek cepat harga Riyal ke Rupiah secara offline di sub-menu Kurs SAR.',
      },
    ],
  },
  {
    id: 'ch-10',
    numberLabel: 'Bab 10',
    title: 'Step-by-Step Selama Perjalanan',
    summary: 'Alur lengkap dari H-1 terbang, tiba di Saudi, 3 cara masuk Raudhah, hingga isi ALL Indonesia saat pulang.',
    image: '/guide-illustrations/ch-10.jpg',
    roadmapStep: 9,
    blocks: [
      {
        type: 'steps',
        title: '1. Menjelang Keberangkatan & Tiba di Arab Saudi',
        items: [
          'H-1 Berangkat: Jika berasal dari luar kota, pertimbangkan menginap 1 malam dekat bandara (15–30 menit dari CGK, atau Kota Warisan dekat KLIA). Konfirmasi driver + nomor plat pada H-24 jam, dan pilih penerbangan malam bila membawa anak agar bisa tidur di pesawat.',
          'Tiba di Bandara Saudi: Langsung menuju antrean imigrasi (± 15–25 menit), ambil bagasi, aktifkan eSIM/SIM lokal, lalu hubungi driver via WhatsApp untuk titik jemput.',
          'Perjalanan ke Hotel: Cocokkan nama & alamat hotel sebelum turun dari mobil. Bayar ongkos tunai SAR pas ditambah tip ringan 10–15 SAR bila driver membantu mengangkat koper.',
          'Fokus Ibadah Hari Pertama: Jika mendarat di Jeddah dalam keadaan ihram, langsung check-in dan laksanakan umrah. Jika mendarat di Madinah dulu, fokuskan ibadah di Masjid Nabawi (pahala shalat 1.000×) dan ikuti shalat jenazah yang rutin dilaksanakan setiap selesai shalat fardhu; ziarah ke Masjid Quba, Jabal Uhud, Qiblatain, atau Jabal Rahmah praktis memakai Careem.',
        ],
      },
      {
        type: 'bullets',
        title: '2. Tiga Cara Legal Masuk Raudhah (Masjid Nabawi)',
        items: [
          'Tasreh melalui Provider Visa: Sebagian PPIU membantu mendaftarkan jadwal rombongan/tasreh ke sistem Nusuk.',
          'Booking Reguler di Aplikasi Nusuk: Buka menu "Visit Rawdah", masukkan nomor paspor & visa, lalu pilih slot tanggal/jam yang tersedia.',
          'Nusuk Instant Track (Instant Visit Permit): Saat sudah berada di sekitar area Masjid Nabawi, buka aplikasi Nusuk secara berkala—slot izin masuk hari yang sama sering muncul setiap 20–30 menit.',
        ],
      },
      {
        type: 'steps',
        title: '3. Persiapan Pulang ke Indonesia (H-3 sampai Bandara)',
        items: [
          'Isi Arrival Card ALL Indonesia (Wajib H-3): Akses allindonesia.imigrasi.go.id (gratis), lengkapi formulir kedatangan, lalu screenshot barcode QR-nya untuk pemindaian Bea Cukai & Karantina setibanya di Indonesia.',
          'Packing & Timbang Koper (H-1): Gunakan timbangan koper digital agar tidak melebihi batas bagasi (umumnya 23 kg/orang). Konfirmasi juga jemputan transport bandara H-1.',
          'Akses Pintu Hotel Makkah: Hotel berpagar di area Makkah sering mewajibkan bukti check-out (gate access receipt) difoto dan dikirim ke driver agar mobil diizinkan masuk lobi.',
          'Beli Air Zamzam Resmi 5 Liter: Beli air Zamzam kemasan resmi di konter luar pintu keberangkatan Bandara Jeddah (bawa paspor & e-ticket; maskapai seperti Saudia/Garuda umumnya memberi bagasi Zamzam 5L gratis per orang), lalu serahkan di jalur oversized baggage setelah check-in.',
          'Stroller & Evaluasi Biaya: Stroller anak bisa masuk bagasi atau diberi tag khusus (gate-check) agar dikembalikan di pintu pesawat saat mendarat. Sesampainya di rumah, cek mutasi bank digital untuk mengevaluasi pos pengeluaran terbesar sebagai bekal perjalanan berikutnya.',
        ],
      },
    ],
  },
  {
    id: 'ch-11',
    numberLabel: 'Bab 11',
    title: 'Panduan Praktis Ibadah Umrah',
    summary: 'Urutan praktis 4 rukun umrah (Miqat, Tawaf, Sa’i, Tahallul), catatan wudhu & opsi muthawif.',
    image: '/guide-illustrations/ch-11.jpg',
    roadmapStep: 10,
    blocks: [
      {
        type: 'paragraph',
        text: 'Rangkaian ibadah umrah pada dasarnya sangat ringkas dan dapat diselesaikan dengan tenang dalam 2–4 jam. Jangan terburu-buru; jaga kekhusyukan, atur ritme napas, dan dahulukan keselamatan keluarga serta orang tua. Jika ingin pendamping ibadah lokal di Makkah, sewa muthawif berkisar ± 300 SAR per sesi.',
      },
      {
        type: 'steps',
        title: 'Urutan 5 Tahap Rangkaian Ibadah Umrah',
        items: [
          '1. Miqat & Niat Ihram: Dari Madinah ambil miqat di Masjid Bir Ali (Dzulhulaifah); jika langsung ke Jeddah/Makkah ambil miqat di pesawat. Mandi sunnah, potong kuku, pakai pakaian ihram tanpa wewangian di kain (pria 2 lembar kain tanpa pakaian berjahit/celana dalam; wanita pakaian syar’i longgar), ucapkan niat "Labbaikallāhumma ‘umratan", lalu perbanyak Talbiyah sampai mulai Tawaf.',
          '2. Tawaf 7 Putaran: Masuk Masjidil Haram dengan doa masuk masjid, mulai sejajar garis Hajar Aswad dengan posisi Ka’bah di sisi kiri (berlawanan jarum jam). Pria disunnahkan idhthiba’ (bahu kanan terbuka). Antara Rukun Yamani dan Hajar Aswad baca doa "Rabbanā ātinā fid-dunyā ḥasanah...".',
          '3. Shalat Sunnah 2 Rakaat & Minum Zamzam: Setelah 7 putaran, tutup kembali bahu kanan pria, menuju belakang Maqam Ibrahim (atau area masjid mana pun yang lapang), shalat sunnah 2 rakaat (Al-Kafirun & Al-Ikhlas), lalu minum air Zamzam sambil berdoa.',
          '4. Sa’i 7 Lintasan (Shafa–Marwah): Dimulai dari bukit Shafa menuju Marwah (hitungan ganjil 1, 3, 5, 7 berakhir di Marwah; genap 2, 4, 6 berakhir di Shafa). Di puncak Shafa & Marwah menghadap Ka’bah sambil berdzikir 3× dan berdoa; pria berlari kecil (raml) di area lampu hijau.',
          '5. Tahallul (Penutup): Setelah selesai lintasan ke-7 di Marwah, pria mencukur habis (gundul — paling utama) atau memendekkan rambut merata; wanita memotong ujung rambut ± 1 ruas jari. Ibadah umrah selesai dan seluruh larangan ihram gugur.',
        ],
      },
      {
        type: 'warning',
        title: 'Catatan Penting Soal Wudhu Saat Ihram & Tawaf',
        text: 'Batal wudhu di perjalanan menuju Makkah tidak membatalkan ihram (cukup berwudhu kembali). Namun dalam pelaksanaan Tawaf, jamaah wajib dalam keadaan suci berwudhu. Sementara saat Sa’i diutamakan tetap berwudhu, meski sah bila batal di tengah jalan.',
      },
      {
        type: 'tip',
        title: 'Buka Tab Ibadah (100% Offline di Masjidil Haram)',
        text: 'Saat sudah di Masjidil Haram, langsung buka menu Ibadah di bar bawah untuk membaca seluruh teks Arab besar, latin, arti, doa pilihan 7 putaran, serta tombol penghitung +1 Tawaf & Sa’i yang berjalan sepenuhnya offline.',
      },
    ],
  },
  {
    id: 'ch-12',
    numberLabel: 'Bab 12',
    title: 'Lampiran: Checklist, Hotel, Template & Aplikasi',
    summary: 'Master checklist 11 tahap, 11 hotel dekat Nabawi, 4 template chat WA & 11 aplikasi wajib Saudi.',
    image: '/guide-illustrations/ch-12.jpg',
    blocks: [
      {
        type: 'steps',
        title: 'Master Checklist 11 Tahap Umrah Mandiri',
        items: [
          'Persiapan Awal: Niat, paspor aktif ≥ 6 bulan (min. 2 kata), vaksin meningitis & polio, dan rencana tabungan.',
          'Tiket Pesawat: Pantau promo, cocokkan rute & terminal bandara, simpan e-ticket PP.',
          'Hotel: Verifikasi terdaftar resmi di Nusuk, pastikan 1 visa = 1 bed, simpan voucher cetak & digital.',
          'Visa & Siskopatuh: Proses via PPIU resmi, lalu cek keaslian barcode di visa.mofa.gov.sa.',
          'Transportasi: Pesan paket mobil 3 rute atau HHR Train, minta Tafweej H-3 & kontak driver H-24 jam.',
          'Keuangan: Tukar cash SAR, pisahkan dana darurat 500–1.000 SAR, aktifkan transaksi luar negeri kartu VISA.',
          'Barang Bawaan: Pisahkan dokumen di tas selempang, power bank di kabin, dan adaptor kaki 3.',
          'Ibadah Umrah: Pahami 4 rukun (Miqat, Tawaf, Sa’i, Tahallul) & siapkan tab Ibadah offline.',
          'Ziarah & Ibadah Tambahan: Jadwalkan Raudhah (Nusuk), Masjid Quba, Jabal Uhud, Baqi’, dan Jabal Rahmah.',
          'Persiapan Pulang: Isi ALL Indonesia (H-3), timbang koper H-1 (≤ 23 kg), dan beli Zamzam resmi 5L.',
          'Setelah Pulang: Evaluasi catatan pengeluaran dan simpan arsip dokumen perjalanan.',
        ],
      },
      {
        type: 'heading',
        title: 'Template Chat WhatsApp Transportasi (Siap Salin)',
      },
      {
        type: 'template',
        title: '1. Pesan Transport 1 Rute (Bandara → Hotel)',
        text: `Assalamu'alaikum, I would like to book private transport for Umrah:
- Date & Arrival Time: [DD Month YYYY, HH:MM]
- Flight Number: [e.g., SV817]
- Route: [Madinah / Jeddah Airport] to [Hotel Name]
- Passengers: [X adults, X kids] + [X suitcases]
- Car Type: [Sedan / Staria / Hiace]

Could you please share the total price and confirm availability? Thank you.`,
      },
      {
        type: 'template',
        title: '2. Pesan Paket 3 Rute Sekaligus (Hemat)',
        text: `Assalamu'alaikum, I would like to book a 3-route Umrah transport package:
1. [Date]: Madinah Airport → [Madinah Hotel]
2. [Date]: [Madinah Hotel] → [Makkah Hotel] (with Miqat stop at Bir Ali)
3. [Date]: [Makkah Hotel] → Jeddah Airport (Terminal 1)

Passengers: [X people], Luggage: [X bags].
Car preference: [Staria / Hiace / GMC].
Please let me know the best package price including Tafweej. Jazakallah khair.`,
      },
      {
        type: 'template',
        title: '3. Minta Dokumen Tafweej (Kirim H-3)',
        text: `Assalamu'alaikum, our arrival is in 3 days ([Date]). Could you please send the official Tafweej document for our booking under the name [Your Name]? Thank you very much.`,
      },
      {
        type: 'template',
        title: '4. Konfirmasi & Minta Kontak Driver (Kirim H-24 Jam)',
        text: `Assalamu'alaikum, confirming our pickup tomorrow ([Date], Flight [Number]) at [Airport/Hotel]. Could you please share the driver's name, WhatsApp number, and car plate number? Thank you.`,
      },
      {
        type: 'heading',
        title: 'Referensi 11 Hotel Populer Dekat Masjid Nabawi',
      },
      {
        type: 'bullets',
        title: '11 Hotel Area Pelataran Masjid Nabawi (Madinah)',
        items: [
          'Anwar Al Madinah Mövenpick — Sangat dekat area pelataran & pusat belanja bawah tanah.',
          'InterContinental Dar Al Iman — Akses langsung ke pelataran Masjid Nabawi.',
          'Taiba Front Hotel — Lokasi strategis tepat di depan gerbang utama.',
          'Makarem Suite View Madinah — Pilihan nyaman dengan opsi suite keluarga.',
          'Madinah Hilton — Salah satu favorit jamaah Indonesia di sisi utara.',
          'Dar Al-Taqwa Hotel — Sangat dekat gerbang wanita & akses tenang.',
          'Sofitel Shahd Al Madinah — Jaringan Accor dengan kamar modern & keluarga.',
          'Dallah Taibah Hotel — Akses jalan kaki sangat singkat ke gerbang utama.',
          'Maden Hotel — Dekat pelataran dengan fasilitas lengkap.',
          'Millennium Al Aqeeq Hotel — Pilihan nyaman bintang 5 di area Markaziyah.',
          'The Oberoi Madinah — Kategori mewah tepat di sisi utara masjid.',
        ],
      },
      {
        type: 'steps',
        title: '4 Langkah Cari Hotel Hemat & Aman di Madinah–Makkah',
        items: [
          'Buka Trip.com, Booking.com, Agoda, atau aplikasi resmi hotel (seperti ALL – Accor) lalu masukkan kota, tanggal, dan jumlah tamu.',
          'Urutkan berdasarkan jarak terdekat ke masjid dan cek waktu jalan kaki nyata (walking minutes) di Google Maps.',
          'Di Madinah, perhatikan sisi menghadap kiblat/gerbang utama (area Utara dekat Pintu 326–338 paling dekat jamaah wanita & rute Raudhah; Selatan/Barat cepat untuk jamaah pria).',
          'Sebelum membayar, pastikan jumlah bed sesuai (Triple/Quad untuk keluarga) dan konfirmasi ke provider visa bahwa hotel terdaftar aktif di Nusuk.',
        ],
      },
      {
        type: 'apps',
        title: '11 Aplikasi Wajib Jamaah Umrah Mandiri',
        apps: [
          { name: 'Nusuk', role: 'Izin Raudhah (Visit Rawdah & Instant Permit) & info resmi Haramain' },
          { name: 'Careem', role: 'Taksi online tarif transparan untuk ziarah & mobilitas dalam kota' },
          { name: 'Google Maps', role: 'Navigasi gerbang masjid, jarak jalan kaki hotel & kuliner sekitar' },
          { name: 'Google Translate / ChatGPT', role: 'Komunikasi praktis dengan driver/petugas & evaluasi pengeluaran' },
          { name: 'M-Paspor', role: 'Pendaftaran antrean & pengurusan paspor resmi Imigrasi RI' },
          { name: 'Skyscanner', role: 'Pantau kalender Whole Month & pasang Price Alert promo tiket' },
          { name: 'Trip.com', role: 'Bandingkan hotel Makkah–Madinah, baca ulasan & cek jarak' },
          { name: 'ALL – Accor', role: 'Booking langsung jaringan hotel Accor (Pullman, Mövenpick, Sofitel)' },
          { name: 'HHR Train', role: 'Pesan tiket Kereta Cepat Haramain Madinah ↔ Jeddah ↔ Makkah' },
          { name: 'HungerStation / Keeta', role: 'Pesan antar makanan langsung ke lobi hotel di Saudi' },
          { name: 'ALL Indonesia (Web)', role: 'Isi Arrival Card wajib gratis H-3 sebelum pulang (allindonesia.imigrasi.go.id)' },
        ],
      },
      {
        type: 'warning',
        title: 'Disclaimer Informasi Umum',
        text: 'Seluruh estimasi biaya, persyaratan visa, kebijakan Nusuk/Siskopatuh, dan layanan aplikasi pihak ketiga merupakan informasi umum yang dapat berubah sewaktu-waktu mengikuti regulasi resmi Pemerintah Arab Saudi dan Kementerian Agama RI. Selalu lakukan konfirmasi ulang ke instansi atau PPIU resmi menjelang keberangkatan.',
      },
    ],
  },
];
