export interface ProductItem {
  id: string;
  name: string;
  category: 'Masak & Dapur' | 'Laundry & Pakaian' | 'Perlengkapan Ibadah' | 'Koper & Penerbangan';
  note: string;
  searchQuery: string;
}

export const PRODUCT_CATEGORIES: ProductItem['category'][] = [
  'Masak & Dapur',
  'Laundry & Pakaian',
  'Perlengkapan Ibadah',
  'Koper & Penerbangan',
];

export const RECOMMENDED_PRODUCTS: ProductItem[] = [
  // Masak & Dapur
  { id: 'p-1', category: 'Masak & Dapur', name: 'Panci Listrik Multifungsi 1.2L', note: 'Praktis rebus mie, sup & telur di kamar', searchQuery: 'panci listrik multifungsi travel' },
  { id: 'p-2', category: 'Masak & Dapur', name: 'Rice Cooker Mini 0.8–1 Liter', note: 'Hemat makan harian di Madinah & Makkah', searchQuery: 'rice cooker mini travel 1 liter' },
  { id: 'p-3', category: 'Masak & Dapur', name: 'Teko Listrik Silikon Lipat', note: 'Ringkas masuk koper untuk seduh kopi/teh', searchQuery: 'teko listrik lipat silikon travel' },
  { id: 'p-4', category: 'Masak & Dapur', name: 'Kompor Induksi Mini Travel', note: 'Opsi masak di hotel tanpa dapur', searchQuery: 'kompor induksi mini portable' },
  { id: 'p-5', category: 'Masak & Dapur', name: 'Food Container Kedap Udara', note: 'Simpan lauk kering & bekal ke masjid', searchQuery: 'food container kedap udara travel' },
  { id: 'p-6', category: 'Masak & Dapur', name: 'Mangkok Silikon Lipat', note: 'Anti pecah & hemat ruang koper', searchQuery: 'mangkok silikon lipat travel' },
  { id: 'p-7', category: 'Masak & Dapur', name: 'Sendok Garpu Travel Set', note: 'Stainless ringan dengan kotak simpan', searchQuery: 'sendok garpu sumpit travel set' },
  { id: 'p-8', category: 'Masak & Dapur', name: 'Termos Air Panas Mini 350ml', note: 'Bawa air hangat atau Zamzam', searchQuery: 'termos air panas mini 350ml' },
  { id: 'p-9', category: 'Masak & Dapur', name: 'Lauk Kering & Sambal Vacuum', note: 'Kering kentang, abon & sambal siap santap', searchQuery: 'lauk kering umroh vacuum' },
  { id: 'p-10', category: 'Masak & Dapur', name: 'Sabun Cuci Piring Sachet + Spons Mini', note: 'Untuk cuci alat makan di wastafel hotel', searchQuery: 'spons cuci piring mini travel' },

  // Laundry & Pakaian
  { id: 'p-11', category: 'Laundry & Pakaian', name: 'Tas Cuci Pakaian Manual (Scrubba)', note: 'Cuci ringan tanpa mesin di kamar', searchQuery: 'tas cuci pakaian travel portable' },
  { id: 'p-12', category: 'Laundry & Pakaian', name: 'Mesin Cuci Portable Lipat', note: 'Cocok untuk perjalanan > 10 hari', searchQuery: 'mesin cuci mini portable lipat' },
  { id: 'p-13', category: 'Laundry & Pakaian', name: 'Tali Jemuran Travel Elastis', note: 'Dengan penjepit baju anti jatuh', searchQuery: 'tali jemuran travel elastis penjepit' },
  { id: 'p-14', category: 'Laundry & Pakaian', name: 'Detergen Lembaran (Laundry Sheets)', note: 'Anti tumpah & lolos kabin pesawat', searchQuery: 'detergen lembaran laundry sheets' },
  { id: 'p-15', category: 'Laundry & Pakaian', name: 'Kantong Laundry Waterproof', note: 'Pisahkan pakaian kotor & bersih di koper', searchQuery: 'kantong laundry waterproof travel' },
  { id: 'p-16', category: 'Laundry & Pakaian', name: 'Handuk Microfiber Cepat Kering', note: 'Ringan & kering dalam hitungan jam', searchQuery: 'handuk microfiber travel cepat kering' },
  { id: 'p-17', category: 'Laundry & Pakaian', name: 'Setrika Uap Portable Mini', note: 'Rapikan gamis & koko sebelum ke masjid', searchQuery: 'setrika uap portable mini travel' },
  { id: 'p-18', category: 'Laundry & Pakaian', name: 'Hanger Lipat Travel (Set 5 pcs)', note: 'Gantung pakaian di kamar hotel', searchQuery: 'hanger lipat travel portable' },

  // Perlengkapan Ibadah
  { id: 'p-19', category: 'Perlengkapan Ibadah', name: 'Kain Ihram Pria Premium Katun', note: 'Menyerap keringat & tidak mudah melorot', searchQuery: 'kain ihram pria katun premium' },
  { id: 'p-20', category: 'Perlengkapan Ibadah', name: 'Sabuk Ihram Pria (Tanpa Jahitan)', note: 'Ada saku aman untuk kunci/uang kecil', searchQuery: 'sabuk ihram pria umroh' },
  { id: 'p-21', category: 'Perlengkapan Ibadah', name: 'Mukena Travel Parasut Korea', note: 'Sangat ringkas masuk tas selempang', searchQuery: 'mukena travel mini parasut korea' },
  { id: 'p-22', category: 'Perlengkapan Ibadah', name: 'Sajadah Travel Tipis Anti-Slip', note: 'Praktis dipakai di pelataran masjid', searchQuery: 'sajadah travel pocket tipis' },
  { id: 'p-23', category: 'Perlengkapan Ibadah', name: 'Tasbih Digital Jari (Silent)', note: 'Bantu dzikir selama tawaf & sa’i', searchQuery: 'tasbih digital jari silent' },
  { id: 'p-24', category: 'Perlengkapan Ibadah', name: 'Botol Semprot Air Wudhu 100ml', note: 'Praktis wudhu di pesawat atau saat darurat', searchQuery: 'botol semprot wudhu umroh 100ml' },
  { id: 'p-25', category: 'Perlengkapan Ibadah', name: 'Kaos Kaki Wudhu Anti-Slip', note: 'Nyaman berjalan di lantai marmer', searchQuery: 'kaos kaki wudhu anti slip umroh' },
  { id: 'p-26', category: 'Perlengkapan Ibadah', name: 'Kantong Sandal Serut Ringan', note: 'Wajib bawa sandal masuk masjid agar tidak hilang', searchQuery: 'kantong sandal umroh serut' },
  { id: 'p-27', category: 'Perlengkapan Ibadah', name: 'Gunting Lipat Mini Tahallul', note: 'Simpan di bagasi pesawat (bukan kabin)', searchQuery: 'gunting lipat mini tahallul' },

  // Koper & Penerbangan
  { id: 'p-28', category: 'Koper & Penerbangan', name: 'Koper Bagasi 28 Inci Hardcase', note: 'Kapasitas pas untuk pakaian & oleh-oleh', searchQuery: 'koper 28 inch hardcase tsa' },
  { id: 'p-29', category: 'Koper & Penerbangan', name: 'Koper Kabin 20 Inci', note: 'Muat ihram, baju ganti & gadget penting', searchQuery: 'koper kabin 20 inch ringan' },
  { id: 'p-30', category: 'Koper & Penerbangan', name: 'Packing Cubes Organizer (Set 6)', note: 'Koper rapi, mudah cari barang di hotel', searchQuery: 'packing cubes organizer koper' },
  { id: 'p-31', category: 'Koper & Penerbangan', name: 'Vacuum Bag Pakaian Manual', note: 'Hemat ruang koper hingga 50%', searchQuery: 'vacuum bag pakaian travel tanpa pompa' },
  { id: 'p-32', category: 'Koper & Penerbangan', name: 'Timbangan Koper Digital Portable', note: 'Cegah kelebihan bagasi 23 kg saat pulang', searchQuery: 'timbangan koper digital portable' },
  { id: 'p-33', category: 'Koper & Penerbangan', name: 'Gembok Koper TSA Kombinasi', note: 'Aman & standar pemeriksaan bandara', searchQuery: 'gembok koper tsa kombinasi' },
  { id: 'p-34', category: 'Koper & Penerbangan', name: 'Passport Holder RFID + Slot SIM', note: 'Simpan paspor, visa & kartu debit rapi', searchQuery: 'passport holder rfid organizer' },
  { id: 'p-35', category: 'Koper & Penerbangan', name: 'Bantal Leher Memory Foam', note: 'Tidur nyaman di penerbangan 9+ jam', searchQuery: 'bantal leher memory foam travel' },
  { id: 'p-36', category: 'Koper & Penerbangan', name: 'Travel Adaptor Universal Kaki 3', note: 'Colokan listrik Saudi menggunakan tipe G (UK)', searchQuery: 'travel adaptor universal kaki 3 uk' },
];
