export interface PrayerBlock {
  title: string;
  arabic: string;
  latin: string;
  translation: string;
  source?: string;
  note?: string;
}

export interface TawafRound {
  round: number;
  theme: string;
  arabic: string;
  latin: string;
  translation: string;
  source: string;
  extra: string;
}

export const MIQAT_DATA = {
  routes: [
    {
      route: 'Rute Madinah Dulu',
      place: 'Masjid Dzulhulaifah (Bir Ali)',
      detail: 'Mandi sunnah & pakai ihram di hotel Madinah, lalu shalat sunnah & niat umrah di Masjid Bir Ali sebelum ke Makkah.',
    },
    {
      route: 'Rute Jeddah / Makkah Dulu',
      place: 'Yalamlam / Qarnul Manazil (Di Pesawat)',
      detail: 'Ganti pakaian ihram saat transit atau di pesawat. Pilot akan mengumumkan 15–30 menit sebelum garis miqat.',
    },
  ],
  steps: [
    'Mandi sunnah ihram, potong kuku, dan gunakan wewangian di badan (bukan di kain ihram) sebelum berniat.',
    'Pria mengenakan 2 lembar kain ihram tanpa jahitan; wanita memakai pakaian syar’i menutup aurat (tanpa cadar & sarung tangan).',
    'Ucapkan niat umrah tepat di Miqat. Sejak niat diucapkan, larangan ihram resmi berlaku.',
    'Perbanyak bacaan Talbiyah sepanjang perjalanan menuju Masjidil Haram hingga mulai Tawaf.',
  ],
  niat: {
    title: 'Niat Umrah',
    arabic: 'لَبَّيْكَ اللَّهُمَّ عُمْرَةً',
    latin: "Labbaikallāhumma 'umratan",
    translation: 'Aku penuhi panggilan-Mu ya Allah untuk menunaikan umrah.',
  } as PrayerBlock,
  talbiyah: {
    title: 'Bacaan Talbiyah',
    arabic:
      'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيْكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيْكَ لَكَ',
    latin:
      'Labbaikallāhumma labbaik, labbaika lā syarīka laka labbaik. Innal ḥamda wan-ni‘mata laka wal-mulk, lā syarīka lak.',
    translation:
      'Aku penuhi panggilan-Mu ya Allah, aku penuhi panggilan-Mu. Tiada sekutu bagi-Mu. Sesungguhnya segala puji, nikmat, dan kerajaan hanya milik-Mu. Tiada sekutu bagi-Mu.',
    note: 'Pria melafalkan dengan suara lantang, wanita cukup pelan terdengar sendiri.',
  } as PrayerBlock,
};

export const TAWAF_DATA = {
  disclaimer:
    'Doa di tiap putaran berikut adalah pilihan dari Al-Qur’an & Hadits shahih untuk memudahkan kekhusyukan, bukan ketentuan wajib. Kamu bebas berdoa dengan bahasa apa pun.',
  enterMosque: {
    title: 'Doa Masuk Masjidil Haram',
    arabic: 'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',
    latin: 'Allāhummaftaḥ lī abwāba raḥmatik',
    translation: 'Ya Allah, bukakanlah bagiku pintu-pintu rahmat-Mu.',
    source: 'HR. Muslim no. 713',
  } as PrayerBlock,
  startHajarAswad: {
    title: '1. Memulai dari Garis Hajar Aswad',
    arabic: 'بِسْمِ اللَّهِ وَاللَّهُ أَكْبَرُ',
    latin: 'Bismillāhi wallāhu akbar',
    translation: 'Dengan nama Allah, dan Allah Maha Besar.',
    note: 'Hadapkan badan ke Hajar Aswad, lambaikan tangan kanan (tanpa mencium tangan), lalu berjalan memutari Ka’bah berlawanan arah jarum jam (Ka’bah di sisi kiri). Pria disunnahkan idhthiba’ (bahu kanan terbuka).',
  } as PrayerBlock,
  rukunYamani: {
    title: '2. Rukun Yamani → Hajar Aswad (Tiap Putaran)',
    arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    latin: 'Rabbanā ātinā fid-dunyā ḥasanatan wa fil-ākhirati ḥasanatan wa qinā ‘adzāban-nār',
    translation:
      'Ya Tuhan kami, berilah kami kebaikan di dunia dan kebaikan di akhirat, serta lindungilah kami dari siksa api neraka.',
    source: 'QS. Al-Baqarah: 201 · HR. Abu Dawud no. 1892',
  } as PrayerBlock,
  rounds: [
    {
      round: 1,
      theme: 'Ampunan & Taubat',
      arabic: 'رَبَّنَا ظَلَمْنَا أَنْفُسَنَا وَإِنْ لَمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ',
      latin: 'Rabbanā ẓalamnā anfusanā wa in lam taghfir lanā wa tarḥamnā lanakūnanna minal-khāsirīn',
      translation:
        'Ya Tuhan kami, kami telah menzalimi diri kami sendiri. Jika Engkau tidak mengampuni kami dan memberi rahmat kepada kami, niscaya kami termasuk orang-orang yang rugi.',
      source: "QS. Al-A'raf: 23",
      extra: 'Mohon ampun atas dosa masa lalu, kesalahan kepada orang tua, dan kelalaian ibadah.',
    },
    {
      round: 2,
      theme: 'Keimanan & Keteguhan Hati',
      arabic: 'رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِنْ لَدُنْكَ رَحْمَةً إِنَّكَ أَنْتَ الْوَهَّابُ',
      latin: 'Rabbanā lā tuzigh qulūbanā ba‘da idz hadaitanā wa hab lanā min ladunka raḥmatan innaka antal-wahhāb',
      translation:
        'Ya Tuhan kami, janganlah Engkau condongkan hati kami kepada kesesatan setelah Engkau beri petunjuk kepada kami, dan karuniakanlah rahmat dari sisi-Mu. Sungguh, Engkau Maha Pemberi.',
      source: 'QS. Ali Imran: 8',
      extra: 'Mintalah keistiqamahan iman, hati yang tenang, dan keteguhan dalam ketaatan.',
    },
    {
      round: 3,
      theme: 'Pasangan, Anak & Keluarga',
      arabic: 'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا',
      latin: 'Rabbanā hab lanā min azwājinā wa dzurriyyātinā qurrata a‘yunin waj‘alnā lil-muttaqīna imāmā',
      translation:
        'Ya Tuhan kami, anugerahkanlah kepada kami pasangan dan keturunan yang menjadi penyejuk hati, dan jadikanlah kami pemimpin bagi orang-orang yang bertakwa.',
      source: 'QS. Al-Furqan: 74',
      extra: 'Sebutkan nama orang tua, pasangan, anak, dan keluarga besar agar selalu dalam lindungan-Nya.',
    },
    {
      round: 4,
      theme: 'Kesehatan & Perlindungan',
      arabic:
        'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي',
      latin:
        'Allāhumma innī as-alukal-‘afwa wal-‘āfiyata fid-dunyā wal-ākhirah, Allāhumma innī as-alukal-‘afwa wal-‘āfiyata fī dīnī wa dunyāya wa ahlī wa mālī',
      translation:
        'Ya Allah, aku memohon ampunan dan keselamatan di dunia dan akhirat. Ya Allah, aku memohon ampunan dan keselamatan dalam agamaku, duniaku, keluargaku, dan hartaku.',
      source: 'HR. Abu Dawud no. 5074',
      extra: 'Berdoa untuk kesehatan fisik, mental, dan dijauhkan dari segala musibah.',
    },
    {
      round: 5,
      theme: 'Rezeki Halal & Keberkahan',
      arabic: 'رَبِّ إِنِّي لِمَا أَنْزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ',
      latin: 'Rabbi innī limā anzalta ilayya min khairin faqīr',
      translation: 'Ya Tuhanku, sesungguhnya aku sangat memerlukan kebaikan yang Engkau turunkan kepadaku.',
      source: 'QS. Al-Qashash: 24',
      extra: 'Mintalah rezeki halal yang luas, berkah pekerjaan/usaha, dan kemampuan kembali ke Baitullah.',
    },
    {
      round: 6,
      theme: 'Kemudahan Segala Urusan',
      arabic: 'رَبِّ اشْرَحْ لِي صَدْرِي، وَيَسِّرْ لِي أَمْرِي',
      latin: 'Rabbisyraḥ lī ṣadrī, wa yassir lī amrī',
      translation: 'Ya Tuhanku, lapangkanlah dadaku dan mudahkanlah urusanku.',
      source: 'QS. Thaha: 25–26',
      extra: 'Doakan kelancaran hajat hidup, karier, studi, dan titipan doa teman-temanmu.',
    },
    {
      round: 7,
      theme: 'Surga & Perlindungan Neraka',
      arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْجَنَّةَ وَأَعُوذُ بِكَ مِنَ النَّارِ',
      latin: 'Allāhumma innī as-alukal-jannata wa a‘ūdzu bika minan-nār',
      translation: 'Ya Allah, sesungguhnya aku memohon surga kepada-Mu dan aku berlindung kepada-Mu dari api neraka.',
      source: 'HR. Abu Dawud no. 792',
      extra: 'Tutup putaran ke-7 dengan memohon husnul khatimah dan dipertemukan kembali di surga bersama keluarga.',
    },
  ] as TawafRound[],
  afterTawaf: {
    maqamIbrahim: {
      title: 'Menuju Maqam Ibrahim',
      arabic: 'وَاتَّخِذُوا مِنْ مَقَامِ إِبْرَاهِيمَ مُصَلًّى',
      latin: 'Wattakhidzū min maqāmi Ibrāhīma muṣallā',
      translation: 'Dan jadikanlah sebagian Maqam Ibrahim sebagai tempat shalat.',
      source: 'QS. Al-Baqarah: 125 · HR. Muslim no. 1218',
      note: 'Tutup kembali bahu kanan (pria), lalu shalat sunnah 2 rakaat di belakang Maqam Ibrahim atau di area masjid mana pun yang nyaman.',
    } as PrayerBlock,
    surahs: [
      {
        name: 'Al-Fatihah',
        arabic:
          'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ۝ الرَّحْمَٰنِ الرَّحِيمِ ۝ مَالِكِ يَوْمِ الدِّينِ ۝ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
        latin:
          "Bismillāhir-raḥmānir-raḥīm. Al-ḥamdu lillāhi rabbil-‘ālamīn. Ar-raḥmānir-raḥīm. Māliki yaumid-dīn. Iyyāka na‘budu wa iyyāka nasta‘īn. Ihdināṣ-ṣirāṭal-mustaqīm. Ṣirāṭallażīna an‘amta ‘alaihim ghairil-maghḍūbi ‘alaihim wa laḍ-ḍāllīn.",
      },
      {
        name: 'Al-Kafirun (Rakaat 1)',
        arabic:
          'قُلْ يَا أَيُّهَا الْكَافِرُونَ ۝ لَا أَعْبُدُ مَا تَعْبُدُونَ ۝ وَلَا أَنْتُمْ عَابِدُونَ مَا أَعْبُدُ ۝ وَلَا أَنَا عَابِدٌ مَا عَبَدْتُمْ ۝ وَلَا أَنْتُمْ عَابِدُونَ مَا أَعْبُدُ ۝ لَكُمْ دِينُكُمْ وَلِيَ دِينِ',
        latin:
          "Qul yā ayyuhal-kāfirūn. Lā a‘budu mā ta‘budūn. Wa lā antum ‘ābidūna mā a‘bud. Wa lā ana ‘ābidum mā ‘abattum. Wa lā antum ‘ābidūna mā a‘bud. Lakum dīnukum wa liya dīn.",
      },
      {
        name: 'Al-Ikhlas (Rakaat 2)',
        arabic:
          'قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ',
        latin:
          'Qul huwallāhu aḥad. Allāhuṣ-ṣamad. Lam yalid wa lam yūlad. Wa lam yakul lahū kufuwan aḥad.',
      },
    ],
    afterSalat: {
      title: 'Doa Setelah Shalat Tawaf',
      arabic: 'رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنْتَ السَّمِيعُ الْعَلِيمُ',
      latin: 'Rabbanā taqabbal minnā innaka antas-samī‘ul-‘alīm',
      translation: 'Ya Tuhan kami, terimalah amal ibadah kami. Sungguh, Engkaulah Yang Maha Mendengar lagi Maha Mengetahui.',
      source: 'QS. Al-Baqarah: 127',
    } as PrayerBlock,
  },
};

export const SAI_DATA = {
  steps: [
    {
      title: '1. Menuju Bukit Shafa',
      arabic: 'إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ ۝ أَبْدَأُ بِمَا بَدَأَ اللَّهُ بِهِ',
      latin: 'Innaṣ-ṣafā wal-marwata min sya‘ā-irillāh. Abda-u bimā bada-allāhu bih.',
      translation:
        'Sesungguhnya Shafa dan Marwah adalah sebagian dari syiar Allah. Aku memulai dengan apa yang Allah mulai dengannya.',
      source: 'QS. Al-Baqarah: 158 · HR. Muslim',
      note: 'Dibaca sekali saja saat pertama kali mendekati bukit Shafa.',
    },
    {
      title: '2. Dzikir di Shafa & Marwah (3×)',
      arabic:
        'اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ أَنْجَزَ وَعْدَهُ وَنَصَرَ عَبْدَهُ وَهَزَمَ الْأَحْزَابَ وَحْدَهُ',
      latin:
        'Allāhu akbar (3×). Lā ilāha illallāhu waḥdahū lā syarīka lah, lahul-mulku wa lahul-ḥamdu wa huwa ‘alā kulli syai-in qadīr. Lā ilāha illallāhu waḥdah, anjaza wa‘dah, wa naṣara ‘abdah, wa hazamal-aḥzāba waḥdah.',
      translation:
        'Allah Maha Besar (3×). Tiada tuhan selain Allah semata, tiada sekutu bagi-Nya. Milik-Nya kerajaan dan segala puji, dan Dia Mahakuasa atas segala sesuatu. Dia menepati janji-Nya, menolong hamba-Nya, dan mengalahkan pasukan sekutu sendirian.',
      source: 'HR. Muslim no. 1218',
      note: 'Menghadap Ka’bah sambil angkat tangan, baca dzikir ini lalu berdoa pribadi. Ulangi 3 kali di setiap sampai Shafa & Marwah.',
    },
    {
      title: '3. Doa Sepanjang Perjalanan',
      arabic: 'رَبِّ اغْفِرْ وَارْحَمْ إِنَّكَ أَنْتَ الْأَعَزُّ الْأَكْرَمُ',
      latin: 'Rabbighfir warḥam innaka antal-a‘azzul-akram',
      translation: 'Ya Tuhanku, ampunilah dan rahmatilah aku. Sungguh Engkau Maha Perkasa lagi Maha Pemurah.',
      note: 'Pria disunnahkan berlari kecil (raml) di antara dua tanda lampu hijau. Wanita berjalan normal.',
    },
    {
      title: '4. Setelah Selesai Lintasan ke-7 di Marwah',
      arabic: 'رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنْتَ السَّمِيعُ الْعَلِيمُ',
      latin: 'Rabbanā taqabbal minnā innaka antas-samī‘ul-‘alīm',
      translation: 'Ya Tuhan kami, terimalah amal ibadah kami. Sungguh Engkau Maha Mendengar lagi Maha Mengetahui.',
      source: 'QS. Al-Baqarah: 127',
      note: 'Tidak perlu mengulang dzikir di akhir putaran ke-7. Langsung lanjutkan Tahallul.',
    },
  ] as PrayerBlock[],
};

export const EXTRA_DUAS: Record<'tahallul' | 'zamzam' | 'leaveMosque', PrayerBlock> = {
  tahallul: {
    title: 'Tahallul (Rukun 4)',
    arabic: 'الْحَمْدُ لِلَّهِ الَّذِي قَضَى عَنَّا نُسُكَنَا',
    latin: 'Al-ḥamdu lillāhillażī qaḍā ‘annā nusukanā',
    translation: 'Segala puji bagi Allah yang telah menyempurnakan ibadah manasik kami.',
    note: 'Pria mencukur habis (gundul — paling utama) atau memendekkan rambut merata. Wanita memotong ujung rambut sepanjang satu ruas jari (± 1–2 cm). Setelah tahallul, seluruh larangan ihram selesai.',
  },
  zamzam: {
    title: 'Doa Minum Air Zamzam',
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا وَاسِعًا، وَشِفَاءً مِنْ كُلِّ دَاءٍ',
    latin: 'Allāhumma innī as-aluka ‘ilman nāfi‘an, wa rizqan wāsi‘an, wa syifā-an min kulli dā-in',
    translation: 'Ya Allah, aku memohon kepada-Mu ilmu yang bermanfaat, rezeki yang luas, dan kesembuhan dari segala penyakit.',
    source: 'HR. Ibnu Majah no. 3062',
    note: 'Minum sambil menghadap kiblat, baca Bismillah, dan niatkan hajat kebaikan.',
  },
  leaveMosque: {
    title: 'Doa Keluar Masjid',
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ',
    latin: 'Allāhumma innī as-aluka min faḍlik',
    translation: 'Ya Allah, sesungguhnya aku memohon sebagian dari karunia-Mu.',
    source: 'HR. Muslim no. 713',
  },
};
