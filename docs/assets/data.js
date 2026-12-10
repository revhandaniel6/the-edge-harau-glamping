/*
 * DATA WEBSITE THE EDGE HARAU GLAMPING (versi GitHub Pages)
 * ----------------------------------------------------------
 * Ubah harga, teks, nomor, dan foto di file ini saja.
 * - Harga ditulis angka biasa tanpa titik, contoh: 450000
 * - Jika harga belum pasti, isi priceWeekday/priceWeekend dengan null dan tulis priceLabel.
 * - Setelah diubah, simpan (Commit changes) di GitHub. Website ter-update dalam 1-2 menit.
 */
window.SITE_DATA = {
  business: {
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
    whatsapp1: "081220002301", // nomor tujuan reservasi
    whatsapp2: "081220002302",
    instagramUrl: "https://www.instagram.com/theedgeharau/",
    tiktokUrl: "https://www.tiktok.com/@theedgeharauglamping",
    checkInTime: "14.00",
    checkOutTime: "12.00",
    receptionNote: "Resepsionis 24 jam",
    googleRating: "4,5",
    googleReviewCount: 590,
    priceDisclaimer: "Harga dapat berubah, konfirmasi via WhatsApp."
  },

  categories: [
    { slug: "tenda", name: "Tenda" },
    { slug: "paket-kuliner", name: "Paket & Kuliner" },
    { slug: "aktivitas", name: "Aktivitas" }
  ],

  products: [
    {
      slug: "jenggala-tent",
      name: "Jenggala Tent",
      category: "tenda",
      shortDescription: "Tenda A-frame untuk hingga 3 orang, double bed, kamar mandi dalam, termasuk sarapan 2 orang.",
      description:
        "Jenggala Tent adalah tenda A-frame yang hangat dan nyaman untuk pasangan atau keluarga kecil. Di dalamnya ada 1 double bed 180×200, kamar mandi di dalam tenda, Wi-Fi gratis, kettle, air mineral, dan tea table. Harga sudah termasuk sarapan untuk 2 orang. Dari teras tenda, Anda bisa langsung menikmati pemandangan tebing Lembah Harau.",
      priceWeekday: 450000,
      priceWeekend: 550000,
      priceLabel: null,
      capacity: 3,
      features: ["Kapasitas hingga 3 orang", "1 double bed 180×200", "Sarapan 2 orang", "Kamar mandi di dalam tenda", "Wi-Fi gratis", "Kettle, air mineral, teh"],
      image: "images/foto/tenda-tebing.svg",
      imageAlt: "Foto suasana area tenda The Edge Harau Glamping (bukan foto khusus tipe tenda ini)",
      featured: true,
      bookable: true
    },
    {
      slug: "saujana-tent",
      name: "Saujana Tent",
      category: "tenda",
      shortDescription: "Tenda lebih lega untuk maksimal 4 orang, dengan kamar mandi pribadi.",
      description:
        "Saujana Tent menawarkan ruang yang lebih lega untuk maksimal 4 orang. Cocok untuk keluarga atau rombongan kecil yang ingin menginap nyaman dengan kamar mandi pribadi dan Wi-Fi, dikelilingi suasana alam Lembah Harau.",
      priceWeekday: 550000,
      priceWeekend: 650000,
      priceLabel: null,
      capacity: 4,
      features: ["Maksimal 4 orang", "Kamar mandi pribadi", "Wi-Fi"],
      image: "images/foto/deretan-tenda.svg",
      imageAlt: "Foto suasana area tenda The Edge Harau Glamping (bukan foto khusus tipe tenda ini)",
      featured: true,
      bookable: true
    },
    {
      slug: "sahamparan-tent",
      name: "Sahamparan Tent",
      category: "tenda",
      shortDescription: "Tenda keluarga untuk hingga 6 orang, termasuk sarapan 4 orang.",
      description:
        "Sahamparan Tent adalah tenda keluarga untuk maksimal 6 orang. Pilihan tepat untuk liburan bersama keluarga besar atau teman-teman. Dilengkapi 2 double bed, kamar mandi di dalam tenda, dispenser, tea table, dan Wi-Fi. Harga sudah termasuk sarapan untuk 4 orang.",
      priceWeekday: 800000,
      priceWeekend: 900000,
      priceLabel: null,
      capacity: 6,
      features: ["Kapasitas hingga 6 orang", "2 double bed", "Sarapan 4 orang", "Kamar mandi di dalam tenda", "Wi-Fi", "Dispenser"],
      image: "images/foto/tenda-malam.svg",
      imageAlt: "Foto suasana area tenda The Edge Harau Glamping (bukan foto khusus tipe tenda ini)",
      featured: true,
      bookable: true
    },
    {
      slug: "swastamita-a-tent",
      name: "Swastamita (A) Tent",
      category: "tenda",
      shortDescription: "Tenda premium dengan kamar mandi pribadi dan Wi-Fi.",
      description:
        "Swastamita (A) Tent adalah pilihan tenda premium kami. Nikmati pengalaman menginap paling istimewa dengan kamar mandi pribadi, Wi-Fi, dan pemandangan tebing Lembah Harau yang megah.",
      priceWeekday: 1000000,
      priceWeekend: 1200000,
      priceLabel: null,
      capacity: null, // kapasitas belum dikonfirmasi
      features: ["Tenda premium", "Kamar mandi pribadi", "Wi-Fi"],
      image: "images/foto/dek-pemandangan.svg",
      imageAlt: "Foto suasana area tenda The Edge Harau Glamping (bukan foto khusus tipe tenda ini)",
      featured: true,
      bookable: true
    },
    {
      slug: "paket-bbq",
      name: "Paket BBQ",
      category: "paket-kuliner",
      shortDescription: "BBQ yang disiapkan langsung oleh staf di depan tenda Anda.",
      description:
        "Lengkapi malam Anda dengan Paket BBQ yang disiapkan langsung di depan tenda. Cocok dinikmati bersama keluarga atau teman sambil menikmati udara malam Lembah Harau. Tanyakan pilihan paket dan harganya melalui WhatsApp.",
      priceWeekday: null,
      priceWeekend: null,
      priceLabel: "Tanyakan harga via WhatsApp",
      capacity: null,
      features: ["Disiapkan di depan tenda", "Cocok untuk keluarga & rombongan"],
      image: "images/foto/bbq.svg",
      imageAlt: "Nampan isian BBQ siap dibakar di The Edge Harau",
      featured: false,
      bookable: false
    },
    {
      slug: "kafe-restoran",
      name: "Kafe & Restoran",
      category: "paket-kuliner",
      shortDescription: "Makanan dan minuman di area glamping — salah satu favorit tamu: nasi goreng.",
      description:
        "Kafe dan restoran kami menyediakan makanan dan minuman untuk tamu. Salah satu menu yang sering disebut tamu adalah nasi goreng. Tanyakan menu lengkap melalui WhatsApp atau langsung di resepsionis.",
      priceWeekday: null,
      priceWeekend: null,
      priceLabel: "Lihat menu di lokasi",
      capacity: null,
      features: ["Makanan & minuman", "Menu favorit: nasi goreng"],
      image: "images/foto/kafe-nasi-goreng.svg",
      imageAlt: "Nasi goreng di meja kafe dengan halaman tenda dan tebing Harau di belakang",
      featured: false,
      bookable: false
    },
    {
      slug: "aktivitas-alam",
      name: "Aktivitas Alam",
      category: "aktivitas",
      shortDescription: "Api unggun, ATV, sepeda, dan perahu karet di sekitar Lembah Harau.",
      description:
        "Isi liburan Anda dengan berbagai aktivitas: api unggun di malam hari, ATV, bersepeda, hingga perahu karet. Ketersediaan dan biaya tiap aktivitas dapat ditanyakan melalui WhatsApp.",
      priceWeekday: null,
      priceWeekend: null,
      priceLabel: "Tanyakan harga via WhatsApp",
      capacity: null,
      features: ["Api unggun", "ATV", "Sepeda", "Perahu karet"],
      image: "images/foto/api-unggun.svg",
      imageAlt: "Api unggun dan deretan tenda dengan tebing Lembah Harau",
      featured: false,
      bookable: false
    }
  ],

  // Galeri: foto asli dari pengunjung di Google Maps (sumber tercantum di "credit")
  gallery: [
    { title: "Tenda menyala di bawah tebing", alt: "Tenda glamping menyala di malam hari di bawah tebing Lembah Harau", image: "images/foto/tenda-malam.svg", category: "Tenda", credit: "@_ajrhy" },
    { title: "Deretan tenda glamping", alt: "Deretan tenda glamping dengan tebing hijau di belakangnya", image: "images/foto/deretan-tenda.svg", category: "Tenda", credit: "@basyirunadzir" },
    { title: "Tebing berkabut di pagi hari", alt: "Tebing Lembah Harau berkabut di atas halaman rumput dan deretan tenda", image: "images/foto/tebing-berkabut.svg", category: "Alam", credit: "@vinniafriyanti" },
    { title: "Dek pemandangan", alt: "Dek pemandangan menghadap deretan tenda dan perbukitan Harau", image: "images/foto/dek-pemandangan.svg", category: "Alam", credit: "@inchestg_" },
    { title: "Area api unggun", alt: "Area api unggun dengan bangku di depan deretan tenda", image: "images/foto/api-unggun.svg", category: "Aktivitas", credit: "@inggridmeijer" },
    { title: "Tenda dan tebing Harau", alt: "Halaman rumput, area api unggun, dan tenda dengan tebing Harau di belakang", image: "images/foto/tenda-tebing.svg", category: "Tenda", credit: "@ey.zzptri" },
    { title: "Interior tenda", alt: "Interior tenda dengan satu kasur besar dan dua kasur single berkepala jok kulit", image: "images/foto/interior-tenda.svg", category: "Tenda", credit: "Trisnanto Yuono (Google Maps)" },
    { title: "Interior tenda berkelambu", alt: "Kasur dengan kelambu putih di dalam tenda, taman terlihat dari jendela", image: "images/foto/interior-tenda-2.svg", category: "Tenda", credit: "Arie Stephanie (Google Maps)" },
    { title: "BBQ di panggangan arang", alt: "Ayam dan daging dipanggang di atas panggangan arang", image: "images/foto/bbq-panggangan.svg", category: "Kuliner", credit: "Aulia Candra (Google Maps)" },
    { title: "Nasi goreng di kafe", alt: "Nasi goreng di meja kafe menghadap halaman tenda dan tebing", image: "images/foto/kafe-nasi-goreng.svg", category: "Kuliner", credit: "Tyara Daniela (Google Maps)" },
    { title: "Kopi dari kafe", alt: "Secangkir kopi latte art di meja kayu", image: "images/foto/kafe-kopi.svg", category: "Kuliner", credit: "Rangga Harkaffi (Google Maps)" },
    { title: "Kolam renang", alt: "Foto sementara kolam renang", image: "images/kolam.svg", category: "Fasilitas", credit: "" },
    { title: "Paket BBQ", alt: "Nampan isian BBQ: sate, jagung, sosis, dan seafood siap dibakar", image: "images/foto/bbq.svg", category: "Kuliner", credit: "jelajahsumatra.com" }
  ],

  // Jam buka resepsionis per hari (0 = Minggu ... 6 = Sabtu)
  // Contoh jam terbatas: { day: 1, open: "08:00", close: "22:00" }; tutup: { day: 1, closed: true }
  hours: [
    { day: 0, is24h: true },
    { day: 1, is24h: true },
    { day: 2, is24h: true },
    { day: 3, is24h: true },
    { day: 4, is24h: true },
    { day: 5, is24h: true },
    { day: 6, is24h: true }
  ],

  highlights: [
    { title: "View tebing ±150 m", text: "Tenda menghadap langsung tebing cadas Lembah Harau yang megah." },
    { title: "Tenda mewah & bersih", text: "Kasur nyaman dan kamar mandi pribadi dengan air panas." },
    { title: "Sejuk dekat sungai", text: "Berada dekat aliran sungai dengan udara pegunungan yang sejuk." },
    { title: "Fasilitas lengkap", text: "Kolam renang, area piknik, dan parkir gratis." },
    { title: "Staf ramah", text: "BBQ disiapkan langsung oleh staf di depan tenda Anda." },
    { title: "Untuk semua rombongan", text: "Cocok untuk keluarga, pasangan, komunitas, hingga gathering kantor." }
  ]
};
