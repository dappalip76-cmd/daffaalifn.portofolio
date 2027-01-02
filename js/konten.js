/*
  SEMUA TEKS WEBSITE ADA DI FILE INI.
  Ubah hanya tulisan di dalam tanda kutip "...".
  Jangan hapus tanda kutip, koma, atau kurung.
*/
/* ===== 1. NAMA DAN HALAMAN PEMBUKA ===== */
const PEMBUKA = {
  namaDepan: "Daffa Alif",
  namaBelakang: "Natrifahrizal",
  kalimat:
    "Seorang mahasiswa Manajemen Produksi Siaran STMM Yogyakarta dengan kemampuan yang baik dalam penyiaran dan berfokus pada kepemimpinan produksi. Berpengalaman di bidang produksi siaran televisi atau radio, broadcasting, dan multimedia, mencakup manajemen kru, penjadwalan, dan alur kerja pra hingga pascaproduksi.",
};

/* ===== 2. JUDUL-JUDUL ===== */
const JUDUL = {
  tabBrowser: "Portofolio Daffa Alif Natrifahrizal",
  tentang: "Tentang Saya",
  karya: "Working Experience",
  broadcast: "Broadcast",
  desain: "Graphic Design",
  foto: "Photography",
  kontak: "Mari Bekerja Bersama",
};

/* ===== 3. TENTANG SAYA ===== */
const TENTANG = {
  cerita:
    "Hallo ! Saya Daffa Alif Natrifahrizal, biasa di sapa Dappa. Saya mahasiswa Manajemen Produksi Siaran di Sekolah Tinggi Multimedia Yogyakarta dengan ketertarikan pada produksi televisi dan radio. Saya terbiasa dalam menyusun konsep program atau sebuah acara mulai dari pra produksi sampai dengan pasca produksi, saya juga terbiasa mengelola kru dan memastikan komunikasi agar setiap bagian tim divisi bergerak sesuai rencana / timeline. Bagi saya dalam hal penyiaran bukan sekedar menayangkan sesuatu, tetapi juga menjadi salah satu media komunikasi yang relevan dan berkesan bagi para penonton maupun pendengar. Kemampuan desain grafis, fotografi, dan videografi menjadi nilai tambah saya dalam mewujudkan sebuah program siaran.",
  rincian: [
    ["Pendidikan", "Penyiaran, Sekolah Tinggi Multimedia Yogyakarta"],
    ["Bidang", "Broadcast, Desain Grafis, Fotografi, Videografi"],
    [
      "Perangkat",
      "CorelDRAW, Photoshop, Premiere Pro, Lightroom, DaVinci Resolve, CapCut, Canva",
    ],
    ["Organization Experience", "MMTC Radio Yogyakarta, Head Of Technical Division, 2025/2026"],
  ],
};

/* ===== 4. BROADCAST ===== */
const BROADCAST = [
  {
    judul: "Variety show TV BARISTA: Grebek Prestasi",
    sebagai: "Produser",
    deskripsi:
      "Variety show yang mengadaptasi budaya nongkrong anak muda dengan set coffee shop: obrolan ringan, tantangan seru bersama bintang tamu lintas bidang, dan interaksi spontan.",
    link: "https://www.youtube.com/live/zGSlfilM2Zg",
    foto: "broadcast-01-barista",
  },
  {
    judul: "Music show radio RUSTY ROCK: Tribute Rock",
    sebagai: "Produser",
    deskripsi:
      "Program musik bertema tribute untuk maestro pop rock dunia dan tanah air, dengan karya ikonik yang diinterpretasikan ulang oleh band lokal.",
    link: "https://youtu.be/hzaWzKB9WEc",
    foto: "broadcast-02-rusty",
  },
  {
    judul: "Podcast HARMONI KAMPUS: Pusat Perhatian",
    sebagai: "Creative",
    deskripsi:
      "Mengangkat krisis fase hidup dan perjuangan finansial Gen Z lewat kisah nyata seorang mahasiswi berprestasi, dengan ruang diskusi interaktif bagi pendengar.",
    link: "https://youtube.com/live/bei3ESeiRr8",
    foto: "broadcast-03-harmoni",
  },
  {
    judul: "Podcast Close Mic KALEIDOSKOP: Kaleidoshome",
    sebagai: "Technical Director",
    deskripsi:
      "Podcast spesial akhir tahun tentang anak muda, budaya, dan pariwisata Jogja, dilengkapi top report mengenai kondisi provinsi di penghujung tahun.",
    link: "https://www.youtube.com/live/pMrwPgE7a_g",
    foto: "broadcast-04-kaleido",
  },
  {
    judul: "Podcast Mixtape ENIGMARIS: Saksi Sunyi",
    sebagai: "Editor",
    deskripsi:
      "Episode kisah mistis nyata bersama FANA (Farrel dan Enna), dikemas menjadi narasi audio yang imersif.",
    link: "https://sptfy.bio/P6Zs4s",
    foto: "broadcast-05-enigma",
  },
  {
    judul: "FTV Senyuman Terakhir",
    sebagai: "Unit Manager",
    deskripsi:
      "Drama reflektif tentang dinamika masa muda, asmara, serta ambisi dan mimpi yang runtuh, dan bahwa kegagalan bukan akhir segalanya.",
    link: "https://drive.google.com/file/d/1saTrKXAByv3UTB6CzdotVSdbBV_ju2wL/view?usp=sharing",
    foto: "broadcast-06-senyuman",
  },
  {
    judul: "Siaran drama ARSIP TENGAH MALAM: Klakson Tiga Kali",
    sebagai: "Sound Effect",
    deskripsi:
      "Drama radio horor yang mengangkat mitos Ringroad lewat cerita perjalanan malam dan tata suara yang hidup.",
    link: "https://www.youtube.com/live/0NRfuRENavA?si=jI0_2zFqgAtvvzXH",
    foto: "broadcast-07-arsip",
  },
  {
    judul: "Konser music show LAND OF THE MUSIC: Jazz Bluez",
    sebagai: "Technical Support",
    deskripsi:
      "Konser yang memadukan penampilan live band Sliver dengan obrolan hangat bergaya podcast.",
    link: "https://youtu.be/uidEJHJciu4",
    foto: "broadcast-08-lotm",
  },
  {
    judul: "Company profile MMTC RADIO",
    sebagai: "Director of Photography",
    deskripsi:
      "Video profil tentang dunia siaran, kegiatan, dan suasana kekeluargaan di balik layar MMTC Radio untuk Angkatan 16 dan 17.",
    link: "https://youtu.be/2VZBi9istfA?si=_OVJ-coxNdZNuhZe",
    foto: "broadcast-09-mmtc",
  },
  {
    judul: "Live performance SENIN MALAM PARTY: DJ Kylie",
    sebagai: "Director of Photography dan Editor",
    deskripsi:
      "Obrolan seputar musik dan penampilan live DJ Kylie yang dikemas dengan konsep multicam.",
    link: "https://youtu.be/pjUb8iFL7mc?si=cPHDBVIRV06S-LZq",
    foto: "broadcast-10-senin",
  },
];

/* ===== 5. GRAPHIC DESIGN ===== */
const DESAIN = [
  {
    judul: "Brand design",
    deskripsi: "Merancang identitas visual yang sesuai nilai inti tiap usaha.",
    namaFoto: "brand",
    jumlahFoto: 4,
  },
  {
    judul: "Poster dan flyer",
    deskripsi: "Poster dan flyer promosi untuk media sosial dan acara.",
    namaFoto: "poster",
    jumlahFoto: 4,
  },
  {
    judul: "ID card acara",
    deskripsi: "ID card yang fungsional dan seragam untuk identifikasi tim.",
    namaFoto: "idcard",
    jumlahFoto: 2,
  },
];

/* ===== 6. PHOTOGRAPHY ===== */
const FOTO = [
  {
    judul: "Konser",
    deskripsi: "Menangkap momen, suasana, dan energi pertunjukan langsung.",
    namaFoto: "konser",
  },
  {
    judul: "Wisuda",
    deskripsi: "Mengabadikan momen dan emosi tulus perayaan kelulusan.",
    namaFoto: "wisuda",
  },
  {
    judul: "Pre-wedding",
    deskripsi: "Menangkap interaksi dan kehangatan pasangan.",
    namaFoto: "prewed",
  },
  {
    judul: "Produk",
    deskripsi: "Menonjolkan detail dan daya tarik produk.",
    namaFoto: "produk",
  },
];

/* ===== 7. KONTAK ===== */
const KONTAK = {
  ajakan: "Terbuka untuk magang, proyek lepas, dan kolaborasi.",
  email: "daffaalifnatrifahrizal@gmail.com",
  whatsapp: "081215289736",
  instagram: "dappalip_",
};
