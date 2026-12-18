/**
 * Certificate assets. Every `file` points to the original image in
 * `data/sertifikat/` (nothing is renamed, moved or overwritten).
 *
 * `rotated: true` marks a photo that was taken sideways. CSS displays it
 * rotated 90° counter-clockwise so the text is readable without altering or
 * duplicating the original file.
 *
 * Titles, issuers and dates below were read directly from each certificate
 * image, not inferred from the file names.
 */
export const CERTIFICATES = [
  {
    id: 'pkl-unp',
    index: '01',
    file: '/data/sertifikat/sertifikat-magang-UNP-gedung_bagojong.jpeg',
    width: 939,
    height: 1280,
    rotated: true,
    feature: false,
    title: {
      id: 'Praktek Kerja Lapangan (PKL)',
      en: 'Field Work Practice (PKL)',
    },
    issuer: {
      id: 'SMK Nusatama Padang bekerja sama dengan Universitas Negeri Padang',
      en: 'SMK Nusatama Padang in cooperation with Universitas Negeri Padang',
    },
    date: {
      id: '2 April 2022',
      en: '2 April 2022',
    },
    period: {
      id: '10 Desember 2021 — 1 April 2022',
      en: '10 December 2021 — 1 April 2022',
    },
    description: {
      id: 'Ditempuh selama masa sekolah di SMK Nusatama Padang, kompetensi Akuntansi dan Keuangan Lembaga, bertempat di Lembaga Pengembangan Pembelajaran dan Penjaminan Mutu Universitas Negeri Padang.',
      en: 'Completed while studying at SMK Nusatama Padang in the Accounting and Finance programme, at the Learning Development and Quality Assurance Institute of Universitas Negeri Padang.',
    },
    tags: {
      id: ['PKL', 'Akuntansi & Keuangan'],
      en: ['Field work', 'Accounting & Finance'],
    },
    alt: {
      id: 'Sertifikat Praktek Kerja Lapangan atas nama Adrian Havis Yandisa dari SMK Nusatama Padang dan Universitas Negeri Padang, tertanggal 2 April 2022',
      en: 'Field Work Practice certificate for Adrian Havis Yandisa from SMK Nusatama Padang and Universitas Negeri Padang, dated 2 April 2022',
    },
  },
  {
    id: 'java-sololearn',
    index: '02',
    file: '/data/sertifikat/Sertifikat-java-Sololearn.jpeg',
    width: 1280,
    height: 884,
    rotated: false,
    feature: false,
    title: {
      id: 'Introduction to Java',
      en: 'Introduction to Java',
    },
    issuer: {
      id: 'Sololearn',
      en: 'Sololearn',
    },
    date: {
      id: '28 September 2024',
      en: '28 September 2024',
    },
    period: null,
    description: {
      id: 'Course certificate setelah menyelesaikan kursus Introduction to Java di Sololearn.',
      en: 'Course certificate for completing the Introduction to Java course on Sololearn.',
    },
    tags: {
      id: ['Kursus', 'Java'],
      en: ['Course', 'Java'],
    },
    alt: {
      id: 'Course certificate Sololearn untuk Adrian Havis, Introduction to Java, diterbitkan 28 September 2024',
      en: 'Sololearn course certificate for Adrian Havis, Introduction to Java, issued 28 September 2024',
    },
  },
  {
    id: 'secata',
    index: '03',
    file: '/data/sertifikat/secata.jpg',
    width: 2112,
    height: 3008,
    rotated: false,
    feature: false,
    title: {
      id: 'BINTALFISDIS Mahasiswa Baru',
      en: 'BINTALFISDIS for New Students',
    },
    issuer: {
      id: 'Komandan Sekolah Calon Tamtama B (Secata B) Rindam I/BB',
      en: 'Komandan Sekolah Calon Tamtama B (Secata B) Rindam I/BB',
    },
    date: {
      id: '7 Agustus 2024',
      en: '7 August 2024',
    },
    period: {
      id: '14 Juli — 7 Agustus 2024 · Hasil: Baik',
      en: '14 July — 7 August 2024 · Result: Baik (Good)',
    },
    description: {
      id: 'Pendidikan dan Latihan Pembinaan Mental Fisik Disiplin (BINTALFISDIS) Mahasiswa Baru Politeknik Negeri Padang, tahun akademik 2024/2025, di Secata B Rindam I/BB Padang Panjang. Nomor: S/2278/DIKLAT/VII/2024.',
      en: 'Education and Training for Mental, Physical, and Disciplinary Development (BINTALFISDIS) for new students of Politeknik Negeri Padang, academic year 2024/2025, held at Secata B Rindam I/BB Padang Panjang. Number: S/2278/DIKLAT/VII/2024.',
    },
    tags: {
      id: ['Pelatihan kampus', 'Disiplin'],
      en: ['Campus training', 'Discipline'],
    },
    alt: {
      id: 'Sertifikat BINTALFISDIS Mahasiswa Baru Politeknik Negeri Padang atas nama Adrian Havis Yandisa, Nomor S/2278/DIKLAT/VII/2024, hasil Baik',
      en: 'BINTALFISDIS certificate for new students of Politeknik Negeri Padang, awarded to Adrian Havis Yandisa, number S/2278/DIKLAT/VII/2024, result Baik',
    },
  },
  {
    id: 'imphnen',
    index: '04',
    file: '/data/sertifikat/member-imphnen.png',
    width: 2480,
    height: 1754,
    rotated: false,
    feature: false,
    title: {
      id: 'Sertifikat Member Resmi IMPHNEN',
      en: 'Official IMPHNEN Member Certificate',
    },
    issuer: {
      id: 'Komunitas IMPHNEN Sumatera Barat',
      en: 'IMPHNEN Community, West Sumatra',
    },
    date: {
      id: '8 Desember 2026',
      en: '8 December 2026',
    },
    period: null,
    description: {
      id: 'Terdaftar sebagai anggota resmi komunitas IMPHNEN Sumatera Barat dengan nama pengguna @adrian_havis.',
      en: 'Registered as an official member of the IMPHNEN community in West Sumatra under the username @adrian_havis.',
    },
    tags: {
      id: ['Komunitas', 'Keanggotaan'],
      en: ['Community', 'Membership'],
    },
    alt: {
      id: 'Sertifikat Member Resmi IMPHNEN atas nama Adrian Havis Yandisa, username @adrian_havis, bergabung 8 Desember 2026',
      en: 'Official IMPHNEN Member Certificate for Adrian Havis Yandisa, username @adrian_havis, joined 8 December 2026',
    },
  },
  {
    id: 'bps-pelalawan',
    index: '05',
    file: '/data/sertifikat/bps_kabupaten-pelalawan.jpg',
    width: 3510,
    height: 2482,
    rotated: false,
    feature: true,
    title: {
      id: 'Sertifikat Penghargaan — Peserta',
      en: 'Certificate of Appreciation — Participant',
    },
    issuer: {
      id: 'Badan Pusat Statistik (BPS) Kabupaten Pelalawan',
      en: 'Badan Pusat Statistik (BPS) Kabupaten Pelalawan',
    },
    date: {
      id: '26 November 2025',
      en: '26 November 2025',
    },
    period: {
      id: 'Literasi Statistik — BPS Goes to Campus',
      en: 'Literasi Statistik — BPS Goes to Campus',
    },
    description: {
      id: 'Diberikan sebagai peserta kegiatan “Literasi Statistik — BPS Goes to Campus” di Politeknik Negeri Padang (PNP) Kampus Pelalawan, yang diselenggarakan oleh BPS Kabupaten Pelalawan.',
      en: 'Awarded for taking part in “Literasi Statistik — BPS Goes to Campus” at Politeknik Negeri Padang (PNP) Pelalawan Campus, organised by BPS Kabupaten Pelalawan.',
    },
    tags: {
      id: ['Seminar', 'Literasi statistik'],
      en: ['Seminar', 'Statistical literacy'],
    },
    alt: {
      id: 'Sertifikat Penghargaan BPS Kabupaten Pelalawan untuk Adrian Havis Yandisa sebagai peserta Literasi Statistik — BPS Goes to Campus, 26 November 2025',
      en: 'Certificate of Appreciation from BPS Kabupaten Pelalawan for Adrian Havis Yandisa as a participant of Literasi Statistik — BPS Goes to Campus, 26 November 2025',
    },
  },
]
