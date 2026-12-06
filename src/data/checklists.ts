import { ChecklistItem, TimelineItem } from '../types';

export const DEFAULT_DOCUMENTS: ChecklistItem[] = [
  // Dokumen Wajib (9)
  { id: 'doc-1', category: 'Dokumen Wajib', label: 'Paspor (masa berlaku > 6 bulan)', checked: false },
  { id: 'doc-2', category: 'Dokumen Wajib', label: 'Visa umrah digital', checked: false },
  { id: 'doc-3', category: 'Dokumen Wajib', label: 'Tiket pesawat (e-ticket PP)', checked: false },
  { id: 'doc-4', category: 'Dokumen Wajib', label: 'Bukti booking hotel (PDF / screenshot)', checked: false },
  { id: 'doc-5', category: 'Dokumen Wajib', label: 'Buku kuning vaksin meningitis & polio', checked: false },
  { id: 'doc-6', category: 'Dokumen Wajib', label: 'Buku nikah (jika bersama pasangan)', checked: false },
  { id: 'doc-7', category: 'Dokumen Wajib', label: 'Akte lahir anak (jika membawa anak)', checked: false },
  { id: 'doc-8', category: 'Dokumen Wajib', label: 'Kartu Keluarga (KK)', checked: false },
  { id: 'doc-9', category: 'Dokumen Wajib', label: 'KTP', checked: false },
  // Keuangan (3)
  { id: 'doc-10', category: 'Keuangan', label: 'Kartu debit VISA aktif internasional (Jago / Jenius)', checked: false },
  { id: 'doc-11', category: 'Keuangan', label: 'Uang cash Riyal (SAR)', checked: false },
  { id: 'doc-12', category: 'Keuangan', label: 'Dana cadangan darurat 500–1.000 SAR', checked: false },
  // Booking & Transport (5)
  { id: 'doc-13', category: 'Booking & Transport', label: 'Konfirmasi hotel Madinah', checked: false },
  { id: 'doc-14', category: 'Booking & Transport', label: 'Konfirmasi hotel Makkah', checked: false },
  { id: 'doc-15', category: 'Booking & Transport', label: 'Booking transport bandara–hotel', checked: false },
  { id: 'doc-16', category: 'Booking & Transport', label: 'Tafweej (surat izin kendaraan)', checked: false },
  { id: 'doc-17', category: 'Booking & Transport', label: 'Kontak WhatsApp driver', checked: false },
];

export const DEFAULT_PACKING: ChecklistItem[] = [
  // Pakaian & Ibadah (8)
  { id: 'pack-1', category: 'Pakaian & Ibadah', label: 'Kain ihram (pria)', checked: false },
  { id: 'pack-2', category: 'Pakaian & Ibadah', label: 'Mukena travel (wanita)', checked: false },
  { id: 'pack-3', category: 'Pakaian & Ibadah', label: 'Gamis / jubah', checked: false },
  { id: 'pack-4', category: 'Pakaian & Ibadah', label: 'Baju koko & celana longgar', checked: false },
  { id: 'pack-5', category: 'Pakaian & Ibadah', label: 'Sandal jepit nyaman', checked: false },
  { id: 'pack-6', category: 'Pakaian & Ibadah', label: 'Kaos kaki', checked: false },
  { id: 'pack-7', category: 'Pakaian & Ibadah', label: 'Pakaian tidur', checked: false },
  { id: 'pack-8', category: 'Pakaian & Ibadah', label: 'Sajadah travel', checked: false },
  // Perlengkapan Mandi & Kesehatan (8)
  { id: 'pack-9', category: 'Mandi & Kesehatan', label: 'Mesin cukur / gunting kecil (bagasi)', checked: false },
  { id: 'pack-10', category: 'Mandi & Kesehatan', label: 'Sabun & sampo travel (tanpa parfum saat ihram)', checked: false },
  { id: 'pack-11', category: 'Mandi & Kesehatan', label: 'Sunblock', checked: false },
  { id: 'pack-12', category: 'Mandi & Kesehatan', label: 'Lip balm / pelembab bibir', checked: false },
  { id: 'pack-13', category: 'Mandi & Kesehatan', label: 'Tisu basah & kering', checked: false },
  { id: 'pack-14', category: 'Mandi & Kesehatan', label: 'Masker cadangan', checked: false },
  { id: 'pack-15', category: 'Mandi & Kesehatan', label: 'Vitamin harian', checked: false },
  { id: 'pack-16', category: 'Mandi & Kesehatan', label: 'Obat pribadi (paracetamol, flu, lambung)', checked: false },
  // Elektronik (4)
  { id: 'pack-17', category: 'Elektronik', label: 'Power bank (wajib masuk kabin)', checked: false },
  { id: 'pack-18', category: 'Elektronik', label: 'Travel adaptor universal (kaki tiga)', checked: false },
  { id: 'pack-19', category: 'Elektronik', label: 'Charger HP', checked: false },
  { id: 'pack-20', category: 'Elektronik', label: 'Kabel USB cadangan', checked: false },
  // Masak & Hemat (4)
  { id: 'pack-21', category: 'Masak & Hemat', label: 'Rice cooker mini (opsional)', checked: false },
  { id: 'pack-22', category: 'Masak & Hemat', label: 'Bumbu instan vacuum / lauk kering', checked: false },
  { id: 'pack-23', category: 'Masak & Hemat', label: 'Mie instan / makanan kering', checked: false },
  { id: 'pack-24', category: 'Masak & Hemat', label: 'Alat laundry portable (opsional)', checked: false },
  // Koper & Tas (8)
  { id: 'pack-25', category: 'Koper & Tas', label: 'Koper bagasi besar (28–32 inci)', checked: false },
  { id: 'pack-26', category: 'Koper & Tas', label: 'Koper kabin (20–21 inci)', checked: false },
  { id: 'pack-27', category: 'Koper & Tas', label: 'Tas selempang kecil (dokumen + HP)', checked: false },
  { id: 'pack-28', category: 'Koper & Tas', label: 'Tas dokumen khusus (organizer)', checked: false },
  { id: 'pack-29', category: 'Koper & Tas', label: 'Gembok TSA', checked: false },
  { id: 'pack-30', category: 'Koper & Tas', label: 'Kantong sandal untuk ke masjid', checked: false },
  { id: 'pack-31', category: 'Koper & Tas', label: 'Payung lipat kecil', checked: false },
  { id: 'pack-32', category: 'Koper & Tas', label: 'Kacamata hitam', checked: false },
];

export const DEFAULT_TIMELINE: TimelineItem[] = [
  // H-6 Bulan (4)
  { id: 'tl-1', milestone: 'H-6 Bulan', label: 'Urus paspor baru / perpanjang (minimal 2 kata)', checked: false },
  { id: 'tl-2', milestone: 'H-6 Bulan', label: 'Vaksin meningitis & polio', checked: false },
  { id: 'tl-3', milestone: 'H-6 Bulan', label: 'Riset musim & waktu terbaik berangkat', checked: false },
  { id: 'tl-4', milestone: 'H-6 Bulan', label: 'Mulai nabung rutin sesuai target biaya', checked: false },
  // H-4 Bulan (3)
  { id: 'tl-5', milestone: 'H-4 Bulan', label: 'Berburu & booking tiket pesawat PP', checked: false },
  { id: 'tl-6', milestone: 'H-4 Bulan', label: 'Tentukan rute: Madinah dulu atau Makkah dulu', checked: false },
  { id: 'tl-7', milestone: 'H-4 Bulan', label: 'Bandingkan lokasi & harga hotel', checked: false },
  // H-3 Bulan (3)
  { id: 'tl-8', milestone: 'H-3 Bulan', label: 'Booking hotel Madinah & Makkah', checked: false },
  { id: 'tl-9', milestone: 'H-3 Bulan', label: 'Pastikan hotel terdaftar resmi di Nusuk', checked: false },
  { id: 'tl-10', milestone: 'H-3 Bulan', label: 'Booking transport (sewa mobil / HHR Train)', checked: false },
  // H-2 Bulan (3)
  { id: 'tl-11', milestone: 'H-2 Bulan', label: 'Urus visa umrah & Siskopatuh via provider resmi', checked: false },
  { id: 'tl-12', milestone: 'H-2 Bulan', label: 'Kirim paspor, tiket PP & voucher hotel ke provider', checked: false },
  { id: 'tl-13', milestone: 'H-2 Bulan', label: 'Aktifkan transaksi luar negeri kartu debit VISA', checked: false },
  // H-1 Bulan (4)
  { id: 'tl-14', milestone: 'H-1 Bulan', label: 'Tukar uang cash Riyal (SAR)', checked: false },
  { id: 'tl-15', milestone: 'H-1 Bulan', label: 'Lengkapi perlengkapan yang belum punya', checked: false },
  { id: 'tl-16', milestone: 'H-1 Bulan', label: 'Scan & simpan backup digital semua dokumen', checked: false },
  { id: 'tl-17', milestone: 'H-1 Bulan', label: 'Cek berat & kapasitas koper', checked: false },
  // H-1 Minggu (4)
  { id: 'tl-18', milestone: 'H-1 Minggu', label: 'Konfirmasi ulang reservasi hotel & transport', checked: false },
  { id: 'tl-19', milestone: 'H-1 Minggu', label: 'Chat driver H-3 untuk minta dokumen Tafweej', checked: false },
  { id: 'tl-20', milestone: 'H-1 Minggu', label: 'Cek persyaratan izin Raudhah di aplikasi Nusuk', checked: false },
  { id: 'tl-21', milestone: 'H-1 Minggu', label: 'Print cadangan visa, e-ticket & voucher hotel', checked: false },
  // H-1 Hari (4)
  { id: 'tl-22', milestone: 'H-1 Hari', label: 'Final packing & kunci koper dengan gembok TSA', checked: false },
  { id: 'tl-23', milestone: 'H-1 Hari', label: 'Charge penuh HP, power bank & gadget', checked: false },
  { id: 'tl-24', milestone: 'H-1 Hari', label: 'Konfirmasi driver H-24 jam & minta kontak langsung', checked: false },
  { id: 'tl-25', milestone: 'H-1 Hari', label: 'Pastikan seluruh dokumen wajib di tas selempang', checked: false },
];

export const EXPENSE_CATEGORIES = [
  'Dokumen & Visa',
  'Tiket Pesawat',
  'Hotel',
  'Transportasi',
  'Makan & Minum',
  'Belanja & Oleh-oleh',
  'Ibadah & Sumbangan',
  'Lainnya',
];
