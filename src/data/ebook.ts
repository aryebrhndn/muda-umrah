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
  { step: 1, title: 'Urus Paspor', summary: 'Minimal 2 kata, masa berlaku > 6 bulan', chapterId: 'ch-2', image: '/guide-illustrations/ch-2.jpg' },
  { step: 2, title: 'Waktu, Rute & Budget', summary: 'Pilih musim, Madinah/Makkah dulu, hitung biaya', chapterId: 'ch-3', image: '/guide-illustrations/ch-3.jpg' },
  { step: 3, title: 'Beli Tiket Pesawat', summary: 'Pantau promo 2–3 bulan sebelum berangkat', chapterId: 'ch-4', image: '/guide-illustrations/ch-4.jpg' },
  { step: 4, title: 'Booking Hotel', summary: 'Wajib terdaftar di Nusuk · 1 visa = 1 bed', chapterId: 'ch-5', image: '/guide-illustrations/ch-5.jpg' },
  { step: 5, title: 'Urus Visa & Siskopatuh', summary: 'Lewat provider resmi, syarat paspor + tiket + hotel', chapterId: 'ch-6', image: '/guide-illustrations/ch-6.jpg' },
  { step: 6, title: 'Pesan Transportasi', summary: 'Sewa mobil 3 rute sekaligus + minta Tafweej H-3', chapterId: 'ch-7', image: '/guide-illustrations/ch-7.jpg' },
  { step: 7, title: 'Packing Perlengkapan', summary: 'Dokumen wajib di tas selempang kabin', chapterId: 'ch-8', image: '/guide-illustrations/ch-8.jpg' },
  { step: 8, title: 'Siapkan Dana', summary: 'Cash Riyal + kartu debit VISA aktif luar negeri', chapterId: 'ch-9', image: '/guide-illustrations/ch-9.jpg' },
  { step: 9, title: 'Selama di Tanah Suci', summary: 'Bandara → hotel → ibadah → Raudhah → pulang', chapterId: 'ch-10', image: '/guide-illustrations/ch-10.jpg' },
  { step: 10, title: 'Laksanakan Ibadah Umrah', summary: 'Ihram → Tawaf → Sa’i → Tahallul', chapterId: 'ch-11', image: '/guide-illustrations/ch-11.jpg' },
];

export const EBOOK_CHAPTERS: EbookChapter[] = [
  {
    id: 'ch-0',
    numberLabel: 'Pengantar',
    title: 'Kenapa Umrah Mandiri di Usia Muda?',
    subtitle: 'Memulai perjalanan ke Baitullah tanpa harus menunggu tua atau bingung soal biaya',
    summary: 'Alasan kuat merencanakan umrah mandiri lebih awal dan cara memakai panduan ini.',
    image: '/guide-illustrations/ch-0.jpg',
    blocks: [
      {
        type: 'quote',
        text: '“Umrah mandiri bukan soal nekat, tapi soal persiapan yang rapi agar ibadah lebih tenang, fleksibel, dan sesuai kemampuan.”',
      },
      {
        type: 'paragraph',
        text: 'Banyak anak muda menunda niat umrah karena merasa biayanya selalu mahal atau jadwal paket travel terlalu padat dan kaku. Padahal, dengan perencanaan yang terstruktur, umrah mandiri bisa diatur mulai dari ritme ibadah, pilihan hotel, hingga transparansi anggaran.',
      },
      {
        type: 'bullets',
        title: 'Yang Kamu Dapatkan di Panduan Muda Umrah',
        items: [
          'Urutan langkah nyata dari bikin paspor sampai pulang ke Indonesia.',
          'Strategi realistis menghemat 25–40% biaya tanpa mengorbankan kenyamanan.',
          'Panduan teknis Saudi terkini: Nusuk, Siskopatuh, Tafweej, HHR Train, dan ALL Indonesia.',
          'Template chat WhatsApp siap salin serta panduan ibadah yang bisa dibuka offline.',
        ],
      },
      {
        type: 'tip',
        title: 'Cara Pakai Ebook Ini',
        text: 'Baca berurutan dari Bab 1 sampai Bab 12, tandai tiap bab yang sudah selesai, dan langsung praktikkan lewat Checklist serta Kalkulator di tab Persiapan.',
      },
    ],
  },
  {
    id: 'ch-1',
    numberLabel: 'Bab 1',
    title: 'Kenalan dengan Umrah Mandiri',
    summary: 'Perbedaan gaya Hemat vs Santai, legalitas visa Nusuk & Siskopatuh, dan potensi hemat biaya.',
    image: '/guide-illustrations/ch-1.jpg',
    blocks: [
      {
        type: 'paragraph',
        text: 'Umrah mandiri adalah perjalanan ibadah umrah di mana kamu merancang sendiri jadwal, tiket pesawat, hotel, transportasi, dan ritme ibadah, sementara pengurusan visa umrah tetap dilakukan melalui provider/PPIU resmi.',
      },
      {
        type: 'bullets',
        title: 'Dua Gaya Umrah Mandiri',
        items: [
          'Gaya Hemat (Budget): Fokus efisiensi biaya lewat promo tiket, hotel ring 2/shuttle, masak ringan di kamar, dan transportasi publik/kereta.',
          'Gaya Santai (Slow Umrah): Fokus kenyamanan & fleksibilitas—menginap lebih lama (10–14 hari), hotel dekat masjid, ritme santai bersama pasangan/keluarga.',
        ],
      },
      {
        type: 'heading',
        title: 'Legalitas & Keamanan',
      },
      {
        type: 'paragraph',
        text: 'Umrah mandiri legal selama visa umrah diterbitkan resmi lewat sistem Nusuk dan tercatat pada Siskopatuh (Kemenag RI) melalui PPIU/provider resmi. Proses perjalanan dasarnya sama seperti perjalanan ke luar negeri pada umumnya, dan kamu tetap bebas menyewa muthawif harian di Makkah atau Madinah bila butuh pendamping ibadah.',
      },
      {
        type: 'tip',
        title: 'Potensi Efisiensi Biaya',
        text: 'Dengan mengatur sendiri tiket dan hotel, jamaah muda umumnya bisa menghemat sekitar 25–40% dibanding paket konvensional dengan kelas hotel yang setara.',
      },
    ],
  },
  {
    id: 'ch-2',
    numberLabel: 'Bab 2',
    title: 'Urus Paspor Dulu, Jangan Nanti',
    summary: 'Syarat M-Paspor, aturan minimal 2 kata pada nama, dan cek masa berlaku > 6 bulan.',
    image: '/guide-illustrations/ch-2.jpg',
    roadmapStep: 1,
    blocks: [
      {
        type: 'paragraph',
        text: 'Paspor adalah fondasi pertama. Tanpa nomor paspor aktif, kamu tidak bisa mengambil promo tiket pesawat maupun memproses visa. Saat ini masa berlaku paspor Indonesia hingga 10 tahun, jadi mengurusnya lebih awal adalah langkah paling aman.',
      },
      {
        type: 'bullets',
        title: 'Dokumen Wajib Pengajuan Paspor (via M-Paspor)',
        items: [
          'e-KTP yang masih berlaku.',
          'Kartu Keluarga (KK).',
          'Salah satu dokumen pendukung: Akta Kelahiran, Buku Nikah, atau Ijazah.',
          'Paspor lama (jika perpanjangan).',
        ],
      },
      {
        type: 'warning',
        title: 'Aturan Wajib Minimal 2 Kata pada Nama',
        text: 'Untuk keperluan visa Saudi, nama di paspor wajib minimal 2 kata. Jika nama di KTP hanya 1 kata, ajukan layanan Endorsement (penambahan nama ayah/kakek) di kantor imigrasi sejak awal.',
      },
      {
        type: 'tip',
        title: 'Cek Masa Berlaku',
        text: 'Pastikan masa berlaku paspor masih lebih dari 6 bulan sejak tanggal kepulangan yang direncanakan.',
      },
    ],
  },
  {
    id: 'ch-3',
    numberLabel: 'Bab 3',
    title: 'Tentukan Waktu, Rute & Budget',
    summary: 'Perbandingan musim berangkat, rute Madinah vs Makkah dulu, serta tips direct vs transit.',
    image: '/guide-illustrations/ch-3.jpg',
    roadmapStep: 2,
    blocks: [
      {
        type: 'bullets',
        title: 'Memilih Musim Berangkat',
        items: [
          'Low Season (Juli–November, terutama Oktober): Harga hotel dan tiket cenderung lebih bersahabat dan masjid lebih lengang.',
          'Musim Dingin (Desember–Februari): Cuaca sejuk dan nyaman, tetapi tarif hotel meningkat saat libur akhir tahun.',
          'Ramadhan: Pahala berlipat dan suasana luar biasa, namun tarif hotel dan kepadatan jamaah berada di titik tertinggi.',
          'Musim Panas (Mei–Agustus): Suhu siang tinggi (40°C+), cocok bagi yang beribadah fokus di dalam masjid ber-AC & waktu malam.',
        ],
      },
      {
        type: 'heading',
        title: 'Madinah Dulu vs Makkah Dulu',
      },
      {
        type: 'bullets',
        items: [
          'Madinah Dulu (Direkomendasikan untuk pemula & keluarga): Lebih tenang untuk adaptasi jetlag, miqat santai di Masjid Bir Ali sebelum ke Makkah.',
          'Makkah Dulu: Langsung menunaikan umrah saat tiba, tetapi harus siap berpakaian ihram dan berniat miqat di udara sebelum mendarat di Jeddah.',
        ],
      },
      {
        type: 'tip',
        title: 'Direct vs Transit',
        text: 'Penerbangan transit sering lebih murah, namun usahakan durasi transit tidak lebih dari 4 jam—terutama jika membawa orang tua atau anak kecil. Langsung simulasikan budgetmu di Kalkulator Biaya pada tab Persiapan.',
      },
    ],
  },
  {
    id: 'ch-4',
    numberLabel: 'Bab 4',
    title: 'Strategi Tiket Pesawat',
    summary: '4 trik berburu tiket promo CGK/KUL dan mengenal bandara Madinah & Jeddah.',
    image: '/guide-illustrations/ch-4.jpg',
    roadmapStep: 3,
    blocks: [
      {
        type: 'paragraph',
        text: 'Tiket pesawat mengambil porsi 35–45% dari total biaya umrah mandiri. Kuncinya adalah fleksibel di tanggal dan rajin memantau pola promo maskapai (misal flash sale Saudia sekitar Agustus untuk keberangkatan September–Desember).',
      },
      {
        type: 'steps',
        title: '4 Trik Berburu Tiket Hemat',
        items: [
          'Pantau harga 2–3 bulan sebelum keberangkatan lewat fitur Whole Month & Price Alert di Skyscanner.',
          'Bandingkan rute berangkat dari Jakarta (CGK) vs Kuala Lumpur (KUL)—start dari KUL sering hemat Rp 3–5 juta/orang saat promo.',
          'Bandingkan Full Service (bagasi 23–30 kg + makan + Zamzam 5L) vs LCC (cek tambahan harga bagasi sebelum checkout).',
          'Ikuti akun resmi maskapai dan komunitas umrah mandiri untuk info cepat flash sale.',
        ],
      },
      {
        type: 'bullets',
        title: 'Kenali Bandara Tujuan di Saudi',
        items: [
          'Bandara Madinah (MED): Ringkas, imigrasi relatif cepat, jarak ke area Masjid Nabawi ± 25–30 menit.',
          'Bandara Jeddah Terminal 1 (King Abdulaziz): Modern dan terhubung langsung dengan stasiun Kereta Cepat Haramain (HHR).',
          'Bandara Jeddah Terminal Haji / Utara: Biasanya untuk penerbangan tertentu/charter; cek terminal di e-ticket sebelum pesan jemputan.',
        ],
      },
    ],
  },
  {
    id: 'ch-5',
    numberLabel: 'Bab 5',
    title: 'Booking Hotel Madinah & Makkah',
    summary: 'Syarat hotel resmi Nusuk (1 visa = 1 bed) dan strategi pilih area Ring 1 vs Ring 2.',
    image: '/guide-illustrations/ch-5.jpg',
    roadmapStep: 4,
    blocks: [
      {
        type: 'warning',
        title: 'Wajib Terdaftar di Nusuk & Aturan 1 Visa = 1 Bed',
        text: 'Sebelum membayar hotel, pastikan nama hotel terdaftar resmi di sistem Nusuk (bisa dicek via Nusuk atau tfamanasek.com) dan jumlah bed sesuai dengan jumlah pemohon visa agar penerbitan visa tidak tertolak.',
      },
      {
        type: 'bullets',
        title: 'Tips Memilih Hotel Cerdas',
        items: [
          'Pilih tarif Prepaid / Non-Refundable yang terkonfirmasi dibanding Free Cancellation saat musim ramai untuk menghindari pembatalan sepihak.',
          'Di Madinah: Utamakan area utara/dekat pintu masuk sesuai gender (gerbang wanita di utara/timur) dan perhatikan arah kiblat/jarak jalan kaki.',
          'Di Makkah: Bandingkan Ring 1 (jalan kaki 3–7 menit, lebih mahal) vs Ring 2–3 dengan free shuttle bus 24 jam (hemat besar untuk budget muda).',
          'Jika berencana lebih dari 10 hari atau membawa keluarga, hotel dengan dapur kecil/apartemen sangat menghemat biaya makan.',
        ],
      },
    ],
  },
  {
    id: 'ch-6',
    numberLabel: 'Bab 6',
    title: 'Visa Umrah & Siskopatuh',
    summary: '5 langkah urus visa lewat PPIU resmi, estimasi biaya, dan cara cek keaslian QR visa.',
    image: '/guide-illustrations/ch-6.jpg',
    roadmapStep: 5,
    blocks: [
      {
        type: 'paragraph',
        text: 'Visa Umrah resmi berlaku 30 hari di Arab Saudi, sedangkan Siskopatuh adalah pencatatan resmi jamaah Indonesia oleh Kemenag RI. Keduanya diurus lewat provider/PPIU terpercaya dengan estimasi biaya sekitar Rp 2,7–3,5 juta per orang (mengikuti kurs dan kebijakan Saudi terkini).',
      },
      {
        type: 'steps',
        title: '5 Langkah Pengurusan Visa',
        items: [
          'Siapkan 3 syarat utama: scan paspor (> 6 bulan), e-ticket PP, dan voucher hotel terdaftar Nusuk.',
          'Pilih provider visa/PPIU resmi yang punya rekam jejak jelas dan transparan.',
          'Kirim dokumen dan lakukan pembayaran sesuai invoice resmi.',
          'Tunggu proses terbit (umumnya 2–7 hari kerja, tergantung antrean sistem Nusuk).',
          'Wajib verifikasi keaslian visa setelah PDF terbit dengan scan QR barcode atau cek di situs resmi visa.mofa.gov.sa.',
        ],
      },
      {
        type: 'warning',
        title: 'Catatan Kebijakan',
        text: 'Aturan hotel Nusuk dan masa berlaku visa Saudi bisa diperbarui sewaktu-waktu (termasuk pembaruan akhir 2025). Selalu konfirmasi aturan terbaru ke provider sebelum booking final.',
      },
    ],
  },
  {
    id: 'ch-7',
    numberLabel: 'Bab 7',
    title: 'Transportasi Umrah Mandiri',
    summary: 'Opsi sewa mobil 3 rute, Kereta Cepat Haramain (HHR), Careem, dan wajib surat Tafweej H-3.',
    image: '/guide-illustrations/ch-7.jpg',
    roadmapStep: 6,
    blocks: [
      {
        type: 'bullets',
        title: '3 Opsi Utama Transportasi di Saudi',
        items: [
          'Sewa Mobil + Driver (Sedan / Staria / Hiace / GMC): Paling praktis untuk rombongan 2–6 orang. Pesan minimal H-7.',
          'Kereta Cepat Haramain (HHR Train): Super cepat & nyaman untuk rute Madinah ↔ Makkah ↔ Bandara Jeddah T1 (pesan H-3 sampai H-5 via aplikasi HHR Train).',
          'Taksi Online (Careem / Uber): Tarif transparan untuk mobilitas dalam kota, ziarah sekitar, atau kulineran.',
        ],
      },
      {
        type: 'tip',
        title: 'Trik Hemat Sewa Mobil 3 Rute Sekaligus',
        text: 'Negosiasikan paket 3 rute langsung (Bandara Madinah → Hotel Madinah → Hotel Makkah via Bir Ali → Bandara Jeddah) agar jauh lebih hemat dibanding pesan satuan.',
      },
      {
        type: 'warning',
        title: 'Wajib Minta Tafweej (H-3) & Kontak Driver (H-1)',
        text: 'Tafweej adalah surat izin resmi kendaraan pengangkut jamaah umrah. Pastikan agen transport mengirimkan file Tafweej maksimal H-3 dan nomor WhatsApp driver maksimal H-24 jam sebelum mendarat. Template chat-nya ada di Bab 12.',
      },
    ],
  },
  {
    id: 'ch-8',
    numberLabel: 'Bab 8',
    title: 'Packing & Perlengkapan Efisien',
    summary: 'Pembagian tas selempang, kabin & bagasi agar ringkas, aman, dan muat oleh-oleh pulang.',
    image: '/guide-illustrations/ch-8.jpg',
    roadmapStep: 7,
    blocks: [
      {
        type: 'paragraph',
        text: 'Kunci packing anak muda adalah ringkas, fungsional, dan sesuai fasilitas hotel. Jangan bawa koper penuh sejak berangkat karena kamu butuh ruang untuk oleh-oleh saat pulang.',
      },
      {
        type: 'bullets',
        title: 'Pembagian Tas yang Disarankan',
        items: [
          'Tas Selempang Kecil (Selalu di Badan): Paspor, print visa/hotel, uang cash SAR, kartu debit VISA, HP, dan kantong sandal.',
          'Koper Kabin 20–21 inci: Kain ihram/mukena, 1–2 baju ganti, obat pribadi, dan power bank (power bank dilarang di bagasi).',
          'Koper Bagasi 28–32 inci: Pakaian utama, perlengkapan mandi, gunting/alat cukur, sandal cadangan, dan gembok TSA.',
        ],
      },
      {
        type: 'tip',
        title: 'Sesuaikan dengan Fasilitas Hotel',
        text: 'Jika hotel tidak punya dapur/laundry, membawa rice cooker mini, lauk kering vacuum, dan detergen lembaran bisa menghemat biaya makan & cuci cukup signifikan. Cek daftar lengkap 32 barang di tab Persiapan → Barang Bawaan.',
      },
    ],
  },
  {
    id: 'ch-9',
    numberLabel: 'Bab 9',
    title: 'Dana & Metode Pembayaran',
    summary: 'Kombinasi uang tunai Riyal (SAR), dana darurat, dan kartu debit VISA aktif luar negeri.',
    image: '/guide-illustrations/ch-9.jpg',
    roadmapStep: 8,
    blocks: [
      {
        type: 'paragraph',
        text: 'Di Arab Saudi, hampir seluruh minimarket, restoran, hingga toko oleh-oleh sudah menerima pembayaran kartu/tap (contactless). Menggabungkan uang tunai dan kartu debit VISA adalah strategi paling aman dan praktis.',
      },
      {
        type: 'bullets',
        title: 'Kombinasi Pembayaran Ideal',
        items: [
          'Cash Riyal (SAR): Tukar secukupnya di Indonesia untuk bayar driver, tip (10–15 SAR), sedekah, dan belanja pasar tradisional.',
          'Dana Darurat Tunai: Siapkan 500–1.000 SAR dan simpan terpisah di dua tempat (dompet & koper).',
          'Kartu Debit VISA Aktif Internasional: Bank digital seperti Bank Jago atau Jenius sangat praktis untuk transaksi contactless & cek mutasi real-time. (Catatan: Apple Pay kartu Indonesia belum didukung).',
        ],
      },
      {
        type: 'warning',
        title: 'Aktifkan Transaksi Luar Negeri Sebelum Terbang',
        text: 'Pastikan fitur transaksi internasional dan limit harian kartu debit sudah diaktifkan di aplikasi bank minimal H-7 sebelum berangkat.',
      },
    ],
  },
  {
    id: 'ch-10',
    numberLabel: 'Bab 10',
    title: 'Step-by-Step Selama Perjalanan',
    summary: 'Alur nyata dari H-1 terbang, tiba di Saudi, izin Raudhah Nusuk, hingga isi ALL Indonesia.',
    image: '/guide-illustrations/ch-10.jpg',
    roadmapStep: 9,
    blocks: [
      {
        type: 'steps',
        title: 'Alur Nyata di Lapangan',
        items: [
          'H-1 Berangkat: Konfirmasi driver, pertimbangkan menginap dekat bandara jika rumah jauh, dan pilih flight malam agar bisa istirahat di pesawat.',
          'Tiba di Bandara Saudi: Lewati imigrasi, ambil bagasi, aktifkan eSIM/SIM lokal, temui driver, dan siapkan cash SAR + tip ringan (10–15 SAR).',
          'Di Madinah: Fokus ibadah di Masjid Nabawi, atur jadwal masuk Raudhah, dan ziarah sekitar (Masjid Quba, Jabal Uhud) memakai Careem.',
          'Menuju Makkah: Pakai ihram di hotel Madinah, niat umrah di Bir Ali (atau di HHR saat lewat garis miqat), check-in hotel Makkah, istirahat sebentar lalu umrah.',
          'Persiapan Pulang (H-3): Isi Arrival Card ALL Indonesia (allindonesia.imigrasi.go.id), timbang koper (batas umum 23 kg), dan beli air Zamzam 5L di counter resmi bandara Jeddah (bawa paspor & e-ticket).',
        ],
      },
      {
        type: 'bullets',
        title: '3 Cara Legal Masuk Raudhah',
        items: [
          'Izin reguler melalui aplikasi Nusuk (menu Visit Rawdah — cek kuota berkala).',
          'Fitur Nusuk Instant Visit Permit saat sudah berada di area dekat Masjid Nabawi.',
          'Tasreh resmi melalui provider/PPIU jika tersedia pada jadwal keberangkatanmu.',
        ],
      },
    ],
  },
  {
    id: 'ch-11',
    numberLabel: 'Bab 11',
    title: 'Panduan Praktis Ibadah Umrah',
    summary: 'Ringkasan 4 rukun utama (Ihram, Tawaf 7 putaran, Sa’i 7 lintasan, Tahallul) yang tenang.',
    image: '/guide-illustrations/ch-11.jpg',
    roadmapStep: 10,
    blocks: [
      {
        type: 'paragraph',
        text: 'Rukun umrah sebenarnya sangat ringkas dan bisa diselesaikan dengan tenang dalam 2–4 jam. Jangan terburu-buru; jaga kekhusyukan dan kondisi fisik.',
      },
      {
        type: 'steps',
        title: 'Ringkasan 4 Rukun Utama',
        items: [
          'Ihram & Niat di Miqat: Mandi sunnah, kenakan ihram, lafalkan niat umrah di Miqat (Bir Ali atau di pesawat), lalu perbanyak Talbiyah.',
          'Tawaf 7 Putaran: Mulai dari garis Hajar Aswad (Ka’bah di sisi kiri), baca doa antara Rukun Yamani–Hajar Aswad, akhiri dengan shalat sunnah 2 rakaat di belakang Maqam Ibrahim & minum Zamzam.',
          'Sa’i 7 Lintasan: Dimulai dari bukit Shafa menuju Marwah (hitungan ganjil berakhir di Marwah, genap di Shafa, lintasan ke-7 berakhir di Marwah).',
          'Tahallul: Cukur habis atau pendekkan rambut merata (pria), potong ujung rambut ± 1 ruas jari (wanita). Ibadah umrah selesai!',
        ],
      },
      {
        type: 'tip',
        title: 'Buka Mode Panduan Interaktif',
        text: 'Saat sudah di Masjidil Haram, langsung buka tab Ibadah untuk membaca teks Arab besar, doa per putaran, serta tombol penghitung +1 Tawaf & Sa’i yang 100% bisa dipakai offline. Jika ingin pendamping lokal, sewa muthawif di Makkah berkisar ± 300 SAR.',
      },
    ],
  },
  {
    id: 'ch-12',
    numberLabel: 'Bab 12',
    title: 'Lampiran: Template Chat & Aplikasi',
    summary: '4 template pesan WhatsApp transport siap salin, 11 aplikasi wajib Saudi, dan tips area hotel.',
    image: '/guide-illustrations/ch-12.jpg',
    blocks: [
      {
        type: 'heading',
        title: 'Template Chat WhatsApp Transportasi',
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
        type: 'apps',
        title: '11 Aplikasi Wajib Jamaah Umrah Mandiri',
        apps: [
          { name: 'Nusuk', role: 'Izin Raudhah, jadwal kunjungan & info resmi Haramain' },
          { name: 'Careem', role: 'Taksi online tarif transparan di Saudi' },
          { name: 'Google Maps', role: 'Navigasi gerbang masjid, hotel & kuliner sekitar' },
          { name: 'Google Translate / ChatGPT', role: 'Komunikasi praktis dengan driver & petugas lokal' },
          { name: 'M-Paspor', role: 'Pendaftaran & antrean paspor Imigrasi RI' },
          { name: 'Skyscanner', role: 'Pantau promo & kalender harga tiket pesawat' },
          { name: 'Trip.com', role: 'Bandingkan hotel Makkah–Madinah & cek jarak' },
          { name: 'ALL – Accor', role: 'Booking langsung jaringan hotel Accor (Pullman/Mövenpick)' },
          { name: 'HHR Train', role: 'Pesan tiket Kereta Cepat Haramain Madinah ↔ Makkah' },
          { name: 'HungerStation / Keeta', role: 'Pesan antar makanan langsung ke lobi hotel' },
          { name: 'ALL Indonesia (Web)', role: 'Isi Arrival Card wajib H-3 sebelum pulang (allindonesia.imigrasi.go.id)' },
        ],
      },
      {
        type: 'bullets',
        title: 'Tips Cepat Pilih Area Hotel Dekat Masjid Nabawi',
        items: [
          'Area Utara (dekat Pintu 326–338): Akses paling dekat menuju area shalat jamaah wanita & rute masuk Raudhah.',
          'Area Selatan/Barat: Nyaman untuk akses cepat ke area jamaah pria dan minimarket sekitar pelataran.',
          'Selalu cek jarak jalan kaki nyata (walking minutes) di Google Maps sebelum membayar.',
        ],
      },
      {
        type: 'tip',
        title: 'Disclaimer',
        text: 'Seluruh estimasi harga, kebijakan visa, dan fitur aplikasi pihak ketiga dapat berubah sewaktu-waktu sesuai regulasi Arab Saudi & Indonesia. Selalu lakukan pengecekan ulang menjelang keberangkatan.',
      },
    ],
  },
];
