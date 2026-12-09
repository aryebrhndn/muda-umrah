import { Lang } from '../types';

export const UI_TEXT: Record<
  Lang,
  {
    tabs: { home: string; plan: string; worship: string; guide: string };
    home: {
      tagline: string;
      savingsLabel: string;
      continueRead: string;
      readDone: string;
      checklist: string;
      expenses: string;
      ibadah: string;
      rateQibla: string;
      quickTools: string;
      services: string;
      nextAgenda: string;
      noAgenda: string;
      addAgenda: string;
    };
    plan: {
      title: string;
      sections: { checklist: string; finance: string; schedule: string; tools: string };
      docs: string;
      packing: string;
      timeline: string;
      cost: string;
      savings: string;
      expenses: string;
      currency: string;
      itinerary: string;
      souvenirs: string;
      qibla: string;
      products: string;
    };
    worship: {
      title: string;
      steps: { miqat: string; tawaf: string; sai: string; tahallul: string };
    };
    guide: {
      title: string;
      chapters: string;
      roadmap: string;
      appendix: string;
      markDone: string;
      done: string;
      nextChapter: string;
      finishEbook: string;
      copy: string;
      copied: string;
    };
    profile: {
      title: string;
      language: string;
      install: string;
      installed: string;
      guidebookTitle: string;
      guidebookMeta: string;
      notes: string;
      backup: string;
      exportJson: string;
      importJson: string;
      resetData: string;
      resetConfirmTitle: string;
      resetConfirmDesc: string;
      resetCancel: string;
      resetConfirmBtn: string;
      resetDone: string;
    };
  }
> = {
  id: {
    tabs: { home: 'Beranda', plan: 'Rencana', worship: 'Ibadah', guide: 'Panduan' },
    home: {
      tagline: 'Panduan Umrah Pertamamu',
      savingsLabel: 'Progress Nabung',
      continueRead: 'Lanjut Baca',
      readDone: 'Semua bab selesai',
      checklist: 'Checklist',
      expenses: 'Pengeluaran',
      ibadah: 'Ibadah',
      rateQibla: 'Kurs & Kiblat',
      quickTools: 'Akses Cepat',
      services: 'Layanan WhatsApp',
      nextAgenda: 'Agenda Terdekat',
      noAgenda: 'Belum ada jadwal',
      addAgenda: 'Atur',
    },
    plan: {
      title: 'Rencana',
      sections: { checklist: 'Checklist', finance: 'Keuangan', schedule: 'Jadwal', tools: 'Alat' },
      docs: 'Dokumen',
      packing: 'Barang',
      timeline: 'Timeline',
      cost: 'Biaya',
      savings: 'Nabung',
      expenses: 'Pengeluaran',
      currency: 'Kurs SAR',
      itinerary: 'Itinerary',
      souvenirs: 'Oleh-oleh',
      qibla: 'Kiblat',
      products: 'Rekomendasi Produk Umroh',
    },
    worship: {
      title: 'Ibadah Umrah',
      steps: { miqat: 'Miqat', tawaf: 'Tawaf', sai: "Sa'i", tahallul: 'Tahallul' },
    },
    guide: {
      title: 'Panduan',
      chapters: 'Bab (13)',
      roadmap: 'Peta Alur',
      appendix: 'Template & App',
      markDone: 'Selesai',
      done: 'Tuntas',
      nextChapter: 'Selesai & Lanjut',
      finishEbook: 'Selesai · Daftar Bab',
      copy: 'Salin',
      copied: 'Tersalin',
    },
    profile: {
      title: 'Profil & Pengaturan',
      language: 'Bahasa',
      install: 'Install Aplikasi',
      installed: 'Aplikasi Terpasang',
      guidebookTitle: 'Panduan Penggunaan Aplikasi',
      guidebookMeta: 'Buku panduan lengkap & unduh PDF',
      notes: 'Catatan & Doa Pribadi',
      backup: 'Backup & Reset Data',
      exportJson: 'Ekspor JSON',
      importJson: 'Impor JSON',
      resetData: 'Reset Semua Data & Progres',
      resetConfirmTitle: 'Reset Semua Data?',
      resetConfirmDesc:
        'Seluruh centang checklist, progres bacaan Ebook, hitungan Tawaf/Sa’i, tabungan, pengeluaran, jadwal, oleh-oleh, dan catatan doa pribadi akan dikembalikan ke awal. Disarankan Ekspor JSON terlebih dahulu.',
      resetCancel: 'Batal',
      resetConfirmBtn: 'Ya, Reset Semua',
      resetDone: 'Semua data & progres berhasil direset.',
    },
  },
  ms: {
    tabs: { home: 'Utama', plan: 'Rancang', worship: 'Ibadah', guide: 'Panduan' },
    home: {
      tagline: 'Panduan Umrah Pertamamu',
      savingsLabel: 'Kemajuan Simpanan',
      continueRead: 'Sambung Baca',
      readDone: 'Semua bab selesai',
      checklist: 'Semakan',
      expenses: 'Belanja',
      ibadah: 'Ibadah',
      rateQibla: 'Kadar & Kiblat',
      quickTools: 'Akses Pantas',
      services: 'Perkhidmatan WA',
      nextAgenda: 'Jadual Seterusnya',
      noAgenda: 'Tiada jadual lagi',
      addAgenda: 'Urus',
    },
    plan: {
      title: 'Perancangan',
      sections: { checklist: 'Semakan', finance: 'Kewangan', schedule: 'Jadual', tools: 'Alat' },
      docs: 'Dokumen',
      packing: 'Barang',
      timeline: 'Garis Masa',
      cost: 'Kos',
      savings: 'Simpanan',
      expenses: 'Belanja',
      currency: 'Tukar SAR',
      itinerary: 'Itinerari',
      souvenirs: 'Buah Tangan',
      qibla: 'Kiblat',
      products: 'Rekomendasi Produk Umroh',
    },
    worship: {
      title: 'Ibadah Umrah',
      steps: { miqat: 'Miqat', tawaf: 'Tawaf', sai: "Sa'i", tahallul: 'Tahallul' },
    },
    guide: {
      title: 'Panduan',
      chapters: 'Bab (13)',
      roadmap: 'Peta Aliran',
      appendix: 'Templat & App',
      markDone: 'Selesai',
      done: 'Tamat',
      nextChapter: 'Selesai & Seterusnya',
      finishEbook: 'Selesai · Senarai Bab',
      copy: 'Salin',
      copied: 'Disalin',
    },
    profile: {
      title: 'Profil & Tetapan',
      language: 'Bahasa',
      install: 'Pasang Aplikasi',
      installed: 'Aplikasi Dipasang',
      guidebookTitle: 'Panduan Penggunaan Aplikasi',
      guidebookMeta: 'Buku panduan lengkap & muat turun PDF',
      notes: 'Nota & Doa Peribadi',
      backup: 'Sandaran & Set Semula Data',
      exportJson: 'Eksport JSON',
      importJson: 'Import JSON',
      resetData: 'Set Semula Semua Data',
      resetConfirmTitle: 'Set Semula Semua Data?',
      resetConfirmDesc:
        'Semua tanda semakan, kemajuan bacaan Ebook, kiraan Tawaf/Sa’i, simpanan, perbelanjaan, jadual, buah tangan dan nota peribadi akan dipadam ke asal. Disyorkan Eksport JSON dahulu.',
      resetCancel: 'Batal',
      resetConfirmBtn: 'Ya, Set Semula',
      resetDone: 'Semua data berjaya diset semula.',
    },
  },
  en: {
    tabs: { home: 'Home', plan: 'Plan', worship: 'Worship', guide: 'Guide' },
    home: {
      tagline: 'Your First Umrah Guide',
      savingsLabel: 'Savings Progress',
      continueRead: 'Continue',
      readDone: 'All chapters completed',
      checklist: 'Checklists',
      expenses: 'Expenses',
      ibadah: 'Worship',
      rateQibla: 'SAR & Qibla',
      quickTools: 'Quick Access',
      services: 'WhatsApp Services',
      nextAgenda: 'Next Schedule',
      noAgenda: 'No schedule yet',
      addAgenda: 'Plan',
    },
    plan: {
      title: 'Trip Plan',
      sections: { checklist: 'Checklists', finance: 'Finance', schedule: 'Schedule', tools: 'Tools' },
      docs: 'Docs',
      packing: 'Packing',
      timeline: 'Timeline',
      cost: 'Cost',
      savings: 'Savings',
      expenses: 'Expenses',
      currency: 'SAR Rate',
      itinerary: 'Itinerary',
      souvenirs: 'Souvenirs',
      qibla: 'Qibla',
      products: 'Umrah Product Picks',
    },
    worship: {
      title: 'Umrah Worship',
      steps: { miqat: 'Miqat', tawaf: 'Tawaf', sai: "Sa'i", tahallul: 'Tahallul' },
    },
    guide: {
      title: 'Guidebook',
      chapters: 'Chapters',
      roadmap: 'Roadmap',
      appendix: 'Templates',
      markDone: 'Done',
      done: 'Done',
      nextChapter: 'Done & Next',
      finishEbook: 'Done · Chapters',
      copy: 'Copy',
      copied: 'Copied',
    },
    profile: {
      title: 'Profile & Settings',
      language: 'Language',
      install: 'Install App',
      installed: 'App Installed',
      guidebookTitle: 'App User Guidebook',
      guidebookMeta: 'Full interactive guide & PDF download',
      notes: 'Personal Notes & Duas',
      backup: 'Data Backup & Reset',
      exportJson: 'Export JSON',
      importJson: 'Import JSON',
      resetData: 'Reset All Data & Progress',
      resetConfirmTitle: 'Reset All Data?',
      resetConfirmDesc:
        'All checklist ticks, reading progress, Tawaf/Sa’i counters, savings, expenses, itinerary, souvenirs, and personal notes will be cleared back to defaults. Export JSON first if you want a backup.',
      resetCancel: 'Cancel',
      resetConfirmBtn: 'Yes, Reset All',
      resetDone: 'All data & progress have been reset.',
    },
  },
};
