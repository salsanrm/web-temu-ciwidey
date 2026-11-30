/**
 * Data Dummy Katalog Layanan Terpadu TemuCiwidey (Project 1)
 * Struktur atribut utama selaras 100% dengan JSON Schema /api/services (Project 2)
 */

const TEMUCIWIDEY_SERVICES = [
  {
    id: 1,
    kode_layanan: 'CWD-TRP01',
    nama_layanan: 'One Day Trip Eksplorasi Kawah Putih & Rancabali',
    kategori: 'paket_wisata',
    lokasi: 'Kawah Putih, Ranca Upas & Perkebunan Teh Rancabali, Ciwidey',
    harga: 350000,
    harga_satuan: '/ peserta',
    durasi_atau_berlaku: '1 Hari (07.00 - 16.00 WIB)',
    kapasitas_atau_kuota: 'Min. 4 Peserta',
    fasilitas_include: [
      'Transportasi Lokal Ciwidey',
      'Tiket Masuk Destinasi',
      'Dokumentasi Foto Softfile',
      'Local Guide'
    ],
    status: 'tersedia',
    deskripsi:
      'Paket wisata harian menyusuri keindahan alam Ciwidey dari kawah vulkanik hingga hamparan kebun teh dengan fasilitas lengkap dan pendampingan pemandu lokal berpengalaman.',
    gambar: 'assets/images/trp-kawah-putih.jpg',
    detail_khusus: {
      rute_destinasi: 'Terminal/Stasiun Bandung Selatan -> Kawah Putih -> Savana Ranca Upas -> Perkebunan Teh Rancabali -> Sentra Oleh-Oleh Ciwidey',
      rundown_singkat: [
        '07.00 WIB: Penjemputan peserta di titik kumpul Ciwidey / Soreang',
        '08.30 WIB: Eksplorasi kawah belerang & spot foto Dermaga Ponton Kawah Putih',
        '11.30 WIB: Interaksi rusa & makan siang khas Sunda di Ranca Upas',
        '13.30 WIB: Tea walk santai di Kebun Teh Rancabali',
        '15.30 WIB: Belanja stroberi & oleh-oleh, perjalanan kembali selesai 16.00 WIB'
      ],
      fasilitas_exclude: ['Makan siang pribadi (opsional paket resto)', 'Pengeluaran pribadi & wahana berbayar tambahan'],
      titik_kumpul: 'Alun-Alun Ciwidey / Exit Tol Soroja (Soreang)'
    }
  },
  {
    id: 2,
    kode_layanan: 'CWD-TRP02',
    nama_layanan: 'Ciwidey Sunrise Tea Walk & Glamping Experience',
    kategori: 'paket_wisata',
    lokasi: 'Bukit Sunan Ibu, Perkebunan Teh Rancabali & Glamping Lakeside',
    harga: 525000,
    harga_satuan: '/ peserta',
    durasi_atau_berlaku: '2 Hari 1 Malam',
    kapasitas_atau_kuota: 'Maks. 12 Peserta (Sisa 3 Slot)',
    fasilitas_include: [
      'Tenda Glamping Kapasitas 4 Orang',
      'Sarapan Pagi & Teh Hangat Khas Ciwidey',
      'Sunrise Guide Sunan Ibu',
      'Api Unggun & Barbeque Malam'
    ],
    status: 'kuota_terbatas',
    deskripsi:
      'Pengalaman menginap bernuansa alam di dataran tinggi Ciwidey lengkap dengan trekking pagi menyusuri perkebunan teh berkabut dan menikmati matahari terbit dari puncak Sunan Ibu.',
    gambar: 'assets/images/trp-tea-walk.jpg',
    detail_khusus: {
      rute_destinasi: 'Basecamp Rancabali -> Lakeside Glamping Area -> Puncak Sunrise Sunan Ibu -> Jalur Tea Walk Rancabali',
      rundown_singkat: [
        'Hari 1 (14.00 WIB): Check-in area glamping & welcome drink bandrek hangat',
        'Hari 1 (19.00 WIB): Api unggun, jagung bakar, dan makan malam barbeque',
        'Hari 2 (04.30 WIB): Perjalanan menuju Sunan Ibu Sunrise Point',
        'Hari 2 (07.30 WIB): Sarapan & tea walk menyusuri hamparan kebun teh',
        'Hari 2 (11.00 WIB): Persiapan check-out & penutupan trip'
      ],
      fasilitas_exclude: ['Transportasi dari luar Bandung', 'Sewa jaket tebal tambahan'],
      titik_kumpul: 'Area Parkir Utama Rancabali Tea Resort, Ciwidey'
    }
  },
  {
    id: 3,
    kode_layanan: 'CWD-DOC01',
    nama_layanan: 'Paket Dokumentasi Trip & Family Photography Ciwidey',
    kategori: 'jasa_dokumentasi',
    lokasi: 'Area Wisata Ciwidey (Kawah Putih, Ranca Upas, Rancabali)',
    harga: 650000,
    harga_satuan: '/ sesi',
    durasi_atau_berlaku: '4 Jam Sesi Liputan',
    kapasitas_atau_kuota: '1 Fotografer Profesional',
    fasilitas_include: [
      '60+ Foto Edited High-Res',
      'Seluruh File Mentah (Google Drive)',
      'Kamera Mirrorless Full-Frame',
      'Arahan Pose & Spot Terbaik'
    ],
    status: 'tersedia',
    deskripsi:
      'Layanan fotografer lokal profesional untuk mengabadikan momen liburan keluarga, pasangan, maupun rombongan wisata di spot-spot ikonik Ciwidey dengan hasil warna estetik.',
    gambar: 'assets/images/doc-family-trip.jpg',
    detail_khusus: {
      durasi_sesi: '4 Jam Efektif di Lokasi (Fleksibel Pagi 07.00-11.00 atau Sore 13.00-17.00)',
      jumlah_output: 'Minimal 60 foto tone warna natural edited + seluruh foto original (200+ file) dikirim H+1 via Google Drive',
      perangkat: 'Sony Alpha A7 III, Lensa Prime 35mm f/1.4 & Zoom 24-70mm f/2.8, Reflektor Cahaya',
      area_liputan: 'Kawah Putih, Hutan Mati, Ranca Upas, Kebun Teh Rancabali, dan Situ Patenggang'
    }
  },
  {
    id: 4,
    kode_layanan: 'CWD-DOC02',
    nama_layanan: 'Cinematic Drone & Reels Video Production Ciwidey',
    kategori: 'jasa_dokumentasi',
    lokasi: 'Seluruh Destinasi Ciwidey & Situ Patenggang',
    harga: 1250000,
    harga_satuan: '/ produksi',
    durasi_atau_berlaku: '6 Jam Sesi Produksi',
    kapasitas_atau_kuota: '2 Kru (Pilot Drone & Videografer)',
    fasilitas_include: [
      '1 Video Cinematic 1-3 Menit (4K)',
      '2 Video Reels Vertikal Siap Posting',
      'Pengambilan Gambar Drone Aerial',
      'Color Grading & Audio Mixing'
    ],
    status: 'kuota_terbatas',
    deskripsi:
      'Produksi video sinematik menggunakan drone dan kamera stabilizer untuk kebutuhan dokumentasi gathering kantor, prewedding, atau konten kreator di lanskap pegunungan Ciwidey.',
    gambar: 'assets/images/doc-drone-reels.jpg',
    detail_khusus: {
      durasi_sesi: '6 Jam Produksi Multi-Spot dengan Briefing Konsep Sebelum Hari-H',
      jumlah_output: '1 Video Highlight Cinematic 4K (1-3 menit) + 2 Video Vertikal Reels/TikTok (30-45 detik), selesai maksimal H+3',
      perangkat: 'DJI Mavic 3 Pro Drone, Kamera Cinema 4K, Motorized Gimbal RS3 Pro, Wireless Mic',
      area_liputan: 'Seluruh kawasan wisata Ciwidey, Rancabali, Kawah Rengganis, dan Situ Patenggang (mengikuti zona aman terbang)'
    }
  },
  {
    id: 5,
    kode_layanan: 'CWD-TKT01',
    nama_layanan: 'E-Ticket Masuk Kawah Putih & Sunan Ibu Sunrise',
    kategori: 'tiket_wisata',
    lokasi: 'Kawasan Wisata Kawah Putih, Sugihmukti, Ciwidey',
    harga: 85000,
    harga_satuan: '/ tiket',
    durasi_atau_berlaku: 'Berlaku 1 Hari Kunjungan (07.00 - 17.00 WIB)',
    kapasitas_atau_kuota: 'Tersedia 120 Kuota/Hari',
    fasilitas_include: [
      'Tiket Masuk Kawasan Kawah Putih',
      'Akses Jembatan Kayu Sunan Ibu',
      'Asuransi Pengunjung Wisata',
      'Voucher Minuman Hangat di Shelter'
    ],
    status: 'tersedia',
    deskripsi:
      'Tiket masuk resmi berbasis digital untuk menikmati pesona danau kawah belerang Kawah Putih serta panorama matahari terbit dari gardu pandang Sunan Ibu tanpa antre loket fisik.',
    gambar: 'assets/images/tkt-kawah-putih.jpg',
    detail_khusus: {
      lokasi_wahana: 'Gerbang Utama Wisata Kawah Putih & Spot Sunrise Sunan Ibu, Desa Sugihmukti, Pasirjambu - Ciwidey',
      jam_operasional: '07.00 - 17.00 WIB (Akses Sunan Ibu dibuka mulai pukul 04.30 WIB)',
      ketentuan_eticket: 'Tunjukkan kode pemesanan & kartu identitas di loket fast-track TemuCiwidey untuk penukaran gelang akses resmi.',
      masa_berlaku: 'Berlaku khusus pada tanggal kunjungan yang dipilih (tidak dapat diuangkan kembali / non-refundable)'
    }
  },
  {
    id: 6,
    kode_layanan: 'CWD-TKT02',
    nama_layanan: 'E-Ticket Ranca Upas Penangkaran Rusa & Kolam Air Panas',
    kategori: 'tiket_wisata',
    lokasi: 'Kampung Cai Ranca Upas, Alam Endah, Ciwidey',
    harga: 65000,
    harga_satuan: '/ tiket',
    durasi_atau_berlaku: 'Berlaku 1 Hari Kunjungan (08.00 - 17.00 WIB)',
    kapasitas_atau_kuota: 'Tersedia 85 Kuota/Hari',
    fasilitas_include: [
      'Tiket Masuk Kampung Cai Ranca Upas',
      'Akses Area Penangkaran Rusa',
      'Tiket Kolam Pemandian Air Panas Alami',
      '1 Paket Pakan Wortel Rusa'
    ],
    status: 'tersedia',
    deskripsi:
      'E-ticket terpadu untuk berinteraksi langsung dengan rusa jinak di padang savana Ranca Upas sekaligus relaksasi di kolam pemandian air panas alami khas pegunungan Ciwidey.',
    gambar: 'assets/images/tkt-ranca-upas.svg',
    detail_khusus: {
      lokasi_wahana: 'Kampung Cai Ranca Upas, Jl. Raya Ciwidey - Patengan KM 11, Alam Endah, Ciwidey',
      jam_operasional: '08.00 - 17.00 WIB setiap hari (Kolam air panas beroperasi hingga 18.00 WIB)',
      ketentuan_eticket: 'Scan / tunjukkan e-ticket di pos loket gerbang Ranca Upas untuk mendapatkan voucher wortel dan tiket kolam air panas.',
      masa_berlaku: 'Berlaku untuk 1 kali masuk pada tanggal kunjungan terpilih (anak usia di atas 3 tahun wajib memiliki tiket)'
    }
  }
];

if (typeof window !== 'undefined') {
  window.TEMUCIWIDEY_SERVICES = TEMUCIWIDEY_SERVICES;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = TEMUCIWIDEY_SERVICES;
}
