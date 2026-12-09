// Data awal usaha. Dipakai oleh prisma/seed.ts dan sebagai cadangan jika database belum di-seed.
// Setelah website jalan, semua data ini bisa diubah dari dashboard admin.

export const DEFAULT_BUSINESS = {
  name: "The Edge Harau Glamping",
  tagline: "Glamping mewah di kaki tebing Lembah Harau",
  description:
    "The Edge Harau Glamping adalah penginapan glamping dengan 17 tenda mewah di Lembah Harau, Kabupaten Lima Puluh Kota, Sumatera Barat. Tenda-tenda kami berdiri di antara tebing cadas setinggi ±150 meter, dekat aliran sungai, dengan udara yang sejuk dan suasana yang tenang — cocok untuk keluarga, pasangan, komunitas, sampai gathering kantor.",
  address:
    "Lubuak Limpato, Jl. Lembah Harau, Tarantang, Kec. Harau, Kab. Lima Puluh Kota, Sumatera Barat 26271",
  mapsShareUrl: "https://share.google/BEQgas2Nf5d3PMVFT",
  mapsListingUrl:
    "https://www.google.com/maps/place/The+Edge+Harau+Glamping/@-0.1048199,100.6659177,3z/data=!4m9!3m8!1s0x2e2aada14ccfaedf:0x11f1b64f87898dac!5m2!4m1!1i2!8m2!3d-0.1048199!4d100.6659177!16s%2Fg%2F11sfr8rdz3?hl=id&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
  latitude: -0.1048199,
  longitude: 100.6659177,
  whatsapp1: "081220002301",
  whatsapp2: "081220002302",
  instagramUrl: "https://www.instagram.com/theedgeharau/",
  tiktokUrl: "https://www.tiktok.com/@theedgeharauglamping",
  checkInTime: "14:00",
  checkOutTime: "12:00",
  receptionNote: "Resepsionis 24 jam",
  googleRating: 4.5,
  googleReviewCount: 590,
  priceDisclaimer: "Harga dapat berubah, konfirmasi via WhatsApp.",
};

export type BusinessData = typeof DEFAULT_BUSINESS;

export const DEFAULT_CATEGORIES = [
  { name: "Tenda", slug: "tenda", description: "Pilihan tenda glamping untuk 2 sampai 6 orang.", sortOrder: 1 },
  { name: "Paket & Kuliner", slug: "paket-kuliner", description: "Paket BBQ dan kafe/restoran di area glamping.", sortOrder: 2 },
  { name: "Aktivitas", slug: "aktivitas", description: "Kegiatan seru di sekitar Lembah Harau.", sortOrder: 3 },
];

export const DEFAULT_PRODUCTS = [
  {
    name: "Jenggala Tent",
    slug: "jenggala-tent",
    category: "tenda",
    shortDescription: "Tenda A-frame untuk 2–3 orang dengan kasur double dan kamar mandi pribadi.",
    description:
      "Jenggala Tent adalah tenda A-frame yang hangat dan nyaman untuk pasangan atau keluarga kecil. Di dalamnya ada kasur double, kamar mandi pribadi, Wi-Fi, serta perlengkapan teh dan kopi. Dari teras tenda, Anda bisa langsung menikmati pemandangan tebing Lembah Harau.",
    priceWeekday: 450000,
    priceWeekend: 550000,
    priceLabel: null,
    capacity: 3,
    features: ["Kapasitas 2–3 orang", "Kasur double", "Kamar mandi pribadi", "Wi-Fi", "Teh & kopi"],
    imageUrl: "/images/placeholder/tenda-jenggala.svg",
    imageAlt: "Ilustrasi sementara Jenggala Tent di Lembah Harau",
    isFeatured: true,
    isBookable: true,
    sortOrder: 1,
  },
  {
    name: "Saujana Tent",
    slug: "saujana-tent",
    category: "tenda",
    shortDescription: "Tenda lebih lega untuk maksimal 4 orang, dengan kamar mandi pribadi.",
    description:
      "Saujana Tent menawarkan ruang yang lebih lega untuk maksimal 4 orang. Cocok untuk keluarga atau rombongan kecil yang ingin menginap nyaman dengan kamar mandi pribadi dan Wi-Fi, dikelilingi suasana alam Lembah Harau.",
    priceWeekday: 550000,
    priceWeekend: 650000,
    priceLabel: null,
    capacity: 4,
    features: ["Maksimal 4 orang", "Kamar mandi pribadi", "Wi-Fi"],
    imageUrl: "/images/placeholder/tenda-saujana.svg",
    imageAlt: "Ilustrasi sementara Saujana Tent di Lembah Harau",
    isFeatured: true,
    isBookable: true,
    sortOrder: 2,
  },
  {
    name: "Sahamparan Tent",
    slug: "sahamparan-tent",
    category: "tenda",
    shortDescription: "Tenda keluarga untuk maksimal 6 orang.",
    description:
      "Sahamparan Tent adalah tenda keluarga untuk maksimal 6 orang. Pilihan tepat untuk liburan bersama keluarga besar atau teman-teman. Harga mulai sekitar Rp700.000 per malam — silakan konfirmasi tarif terbaru melalui WhatsApp.",
    priceWeekday: 700000,
    priceWeekend: null,
    priceLabel: "Mulai ±Rp700.000 / malam",
    capacity: 6,
    features: ["Maksimal 6 orang", "Tenda keluarga"],
    imageUrl: "/images/placeholder/tenda-sahamparan.svg",
    imageAlt: "Ilustrasi sementara Sahamparan Tent untuk keluarga",
    isFeatured: true,
    isBookable: true,
    sortOrder: 3,
  },
  {
    name: "Swastamita (A) Tent",
    slug: "swastamita-a-tent",
    category: "tenda",
    shortDescription: "Tenda premium dengan kamar mandi pribadi dan Wi-Fi.",
    description:
      "Swastamita (A) Tent adalah pilihan tenda premium kami. Nikmati pengalaman menginap paling istimewa dengan kamar mandi pribadi, Wi-Fi, dan pemandangan tebing Lembah Harau yang megah.",
    priceWeekday: 1000000,
    priceWeekend: 1200000,
    priceLabel: null,
    capacity: null,
    features: ["Tenda premium", "Kamar mandi pribadi", "Wi-Fi"],
    imageUrl: "/images/placeholder/tenda-swastamita.svg",
    imageAlt: "Ilustrasi sementara Swastamita (A) Tent premium",
    isFeatured: true,
    isBookable: true,
    sortOrder: 4,
  },
  {
    name: "Paket BBQ",
    slug: "paket-bbq",
    category: "paket-kuliner",
    shortDescription: "BBQ yang disiapkan langsung oleh staf di depan tenda Anda.",
    description:
      "Lengkapi malam Anda dengan Paket BBQ yang disiapkan langsung di depan tenda. Cocok dinikmati bersama keluarga atau teman sambil menikmati udara malam Lembah Harau. Tanyakan pilihan paket dan harganya melalui WhatsApp.",
    priceWeekday: null,
    priceWeekend: null,
    priceLabel: "Tanyakan harga via WhatsApp",
    capacity: null,
    features: ["Disiapkan di depan tenda", "Cocok untuk keluarga & rombongan"],
    imageUrl: "/images/placeholder/bbq.svg",
    imageAlt: "Ilustrasi sementara paket BBQ di depan tenda",
    isFeatured: false,
    isBookable: false,
    sortOrder: 5,
  },
  {
    name: "Kafe & Restoran",
    slug: "kafe-restoran",
    category: "paket-kuliner",
    shortDescription: "Makanan dan minuman di area glamping — salah satu favorit tamu: nasi goreng.",
    description:
      "Kafe dan restoran kami menyediakan makanan dan minuman untuk tamu. Salah satu menu yang sering disebut tamu adalah nasi goreng. Tanyakan menu lengkap melalui WhatsApp atau langsung di resepsionis.",
    priceWeekday: null,
    priceWeekend: null,
    priceLabel: "Lihat menu di lokasi",
    capacity: null,
    features: ["Makanan & minuman", "Menu favorit: nasi goreng"],
    imageUrl: "/images/placeholder/kafe.svg",
    imageAlt: "Ilustrasi sementara kafe di The Edge Harau Glamping",
    isFeatured: false,
    isBookable: false,
    sortOrder: 6,
  },
  {
    name: "Aktivitas Alam",
    slug: "aktivitas-alam",
    category: "aktivitas",
    shortDescription: "Api unggun, ATV, sepeda, dan perahu karet di sekitar Lembah Harau.",
    description:
      "Isi liburan Anda dengan berbagai aktivitas: api unggun di malam hari, ATV, bersepeda, hingga perahu karet. Ketersediaan dan biaya tiap aktivitas dapat ditanyakan melalui WhatsApp.",
    priceWeekday: null,
    priceWeekend: null,
    priceLabel: "Tanyakan harga via WhatsApp",
    capacity: null,
    features: ["Api unggun", "ATV", "Sepeda", "Perahu karet"],
    imageUrl: "/images/placeholder/api-unggun.svg",
    imageAlt: "Ilustrasi sementara api unggun di malam hari",
    isFeatured: false,
    isBookable: false,
    sortOrder: 7,
  },
];

export const DEFAULT_GALLERY = [
  { title: "Deretan tenda glamping", alt: "Foto sementara deretan tenda glamping", imageUrl: "/images/placeholder/tenda-jenggala.svg", category: "Tenda", sortOrder: 1 },
  { title: "Tebing cadas Lembah Harau", alt: "Foto sementara tebing cadas Lembah Harau", imageUrl: "/images/placeholder/tebing.svg", category: "Alam", sortOrder: 2 },
  { title: "Api unggun malam hari", alt: "Foto sementara api unggun malam hari", imageUrl: "/images/placeholder/api-unggun.svg", category: "Aktivitas", sortOrder: 3 },
  { title: "Kolam renang", alt: "Foto sementara kolam renang", imageUrl: "/images/placeholder/kolam.svg", category: "Fasilitas", sortOrder: 4 },
  { title: "Interior tenda", alt: "Foto sementara interior tenda dengan kasur", imageUrl: "/images/placeholder/interior.svg", category: "Tenda", sortOrder: 5 },
  { title: "BBQ di depan tenda", alt: "Foto sementara BBQ di depan tenda", imageUrl: "/images/placeholder/bbq.svg", category: "Kuliner", sortOrder: 6 },
  { title: "Tenda keluarga", alt: "Foto sementara tenda keluarga", imageUrl: "/images/placeholder/tenda-sahamparan.svg", category: "Tenda", sortOrder: 7 },
  { title: "Aliran sungai", alt: "Foto sementara aliran sungai dekat tenda", imageUrl: "/images/placeholder/sungai.svg", category: "Alam", sortOrder: 8 },
];

// Resepsionis buka 24 jam setiap hari
export const DEFAULT_HOURS = [0, 1, 2, 3, 4, 5, 6].map((dayOfWeek) => ({
  dayOfWeek,
  openTime: "00:00",
  closeTime: "23:59",
  is24h: true,
  isClosed: false,
}));

export const HIGHLIGHTS = [
  { title: "View tebing ±150 m", text: "Tenda menghadap langsung tebing cadas Lembah Harau yang megah." },
  { title: "Tenda mewah & bersih", text: "Kasur nyaman dan kamar mandi pribadi dengan air panas." },
  { title: "Sejuk dekat sungai", text: "Berada dekat aliran sungai dengan udara pegunungan yang sejuk." },
  { title: "Fasilitas lengkap", text: "Kolam renang, area piknik, dan parkir gratis." },
  { title: "Staf ramah", text: "BBQ disiapkan langsung oleh staf di depan tenda Anda." },
  { title: "Untuk semua rombongan", text: "Cocok untuk keluarga, pasangan, komunitas, hingga gathering kantor." },
];
