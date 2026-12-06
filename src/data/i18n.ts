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
      notes: string;
      backup: string;
      exportJson: string;
      importJson: string;
    };
  }
> = {
  id: {
    tabs: { home: 'Beranda', plan: 'Rencana', worship: 'Ibadah', guide: 'Panduan' },
    home: {
      tagline: 'Umrah Mandiri',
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
      products: 'Belanja',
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
      notes: 'Catatan & Doa Pribadi',
      backup: 'Backup Data',
      exportJson: 'Ekspor JSON',
      importJson: 'Impor JSON',
    },
  },
  ms: {
    tabs: { home: 'Utama', plan: 'Rancang', worship: 'Ibadah', guide: 'Panduan' },
    home: {
      tagline: 'Umrah Mandiri',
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
      products: 'Produk',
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
      notes: 'Nota & Doa Peribadi',
      backup: 'Sandaran Data',
      exportJson: 'Eksport JSON',
      importJson: 'Import JSON',
    },
  },
  en: {
    tabs: { home: 'Home', plan: 'Plan', worship: 'Worship', guide: 'Guide' },
    home: {
      tagline: 'Independent Umrah',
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
      products: 'Gear',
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
      notes: 'Personal Notes & Duas',
      backup: 'Data Backup',
      exportJson: 'Export JSON',
      importJson: 'Import JSON',
    },
  },
};
