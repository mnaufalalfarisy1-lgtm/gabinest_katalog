export const storeConfig = {
  brandName: 'Gabinest',
  brandSubtitle: 'Gabin Ice Cream',
  tagline: 'Renyah di Luar, Lumer Dingin di Dalam',
  whatsappNumber: '6281370577797',
  whatsappDisplay: '+62 813-7057-7797',
  instagramUsername: '@gabinestt',
  instagramUrl: 'https://instagram.com/gabinestt',
  poSchedule: 'PO Senin–Kamis • Ready Jumat–Sabtu',
  serviceArea: 'COD Area Kampus & Kirim Kost',
};

export const STORE_CONFIG = {
  ...storeConfig,
  whatsapp: storeConfig.whatsappNumber,
};

export function formatRupiah(amount) {
  return `Rp${Number(amount).toLocaleString('id-ID')}`;
}

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${STORE_CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const products = [
  {
    id: 'gabin-coklat',
    name: 'Gabin Ice Cream Coklat',
    shortName: 'Coklat',
    price: 10000,
    badge: 'Best Seller',
    accent: '#5C3317',
    pastelBg: '#F4EAE2',
    heroBg: '#9B5B2B',
    displayWord: 'COKLAT',
    toppingType: 'chocolate',
    // Ganti null menjadi '/images/gabin-coklat-cutout.png' jika PNG transparan sudah siap
    cutoutImage: null,
    description:
      'Gabin renyah berpadu es krim coklat pekat dengan taburan butiran choco chips melimpah.',
    image: '/images/gabin-coklat.jpg',
    weight: '±95 gr / pcs',
    ingredients: [
      'Biskuit gabin panggang gurih dan ekstra renyah',
      'Es krim dark cocoa pekat dengan susu segar',
      'Taburan choco chips melimpah di setiap sisi',
      'Tanpa pemanis buatan & dibuat fresh per batch',
    ],
    temperatureInfo:
      'Tahan sekitar 15–20 menit di suhu ruang. Simpan di dalam freezer (-18°C) dalam wadah kedap udara agar tahan hingga 14 hari.',
    servingTip:
      'Diamkan 2–3 menit setelah keluar dari freezer supaya es krim pas lumer dan lapisan gabin tetap garing saat digigit.',
  },
  {
    id: 'gabin-cookies-cream',
    name: 'Gabin Ice Cream Cookies & Cream',
    shortName: 'Cookies & Cream',
    price: 10000,
    badge: 'Favorit',
    accent: '#2C2F33',
    pastelBg: '#ECEEEF',
    heroBg: '#E2882A',
    displayWord: 'COOKIES',
    toppingType: 'oreo',
    // Ganti null menjadi '/images/gabin-cookies-cutout.png' jika PNG transparan sudah siap
    cutoutImage: null,
    description:
      'Es krim vanila creamy dengan remahan Oreo asli di antara lapisan biskuit gabin yang gurih.',
    image: '/images/gabin-cookies-cream.jpg',
    weight: '±95 gr / pcs',
    ingredients: [
      'Biskuit gabin susu panggang yang gurih renyah',
      'Es krim vanila creamy bertekstur lembut',
      'Remahan biskuit Oreo asli berlimpah di dalam es krim',
      'Susu segar pilihan & ekstrak vanila alami',
    ],
    temperatureInfo:
      'Tahan sekitar 15–20 menit di suhu ruang. Simpan di freezer (-18°C) dalam wadah tertutup rapat untuk kesegaran hingga 14 hari.',
    servingTip:
      'Teman paling pas buat nugas atau santai sore! Gunakan cooler bag atau ice gel bila menempuh perjalanan lebih dari 20 menit.',
  },
  {
    id: 'gabin-strawberry',
    name: 'Gabin Ice Cream Strawberry',
    shortName: 'Strawberry',
    price: 12000,
    badge: 'Signature',
    accent: '#E85D75',
    pastelBg: '#FDECEF',
    heroBg: '#DF725F',
    displayWord: 'STRAWBERRY',
    toppingType: 'strawberry',
    // Ganti null menjadi '/images/gabin-strawberry-cutout.png' jika PNG transparan sudah siap
    cutoutImage: null,
    description:
      'Es krim strawberry manis-segar yang lembut dan creamy, favorit pencinta rasa buah autentik.',
    image: '/images/gabin-strawberry.jpg',
    weight: '±95 gr / pcs',
    ingredients: [
      'Biskuit gabin renyah dengan aroma susu ringan',
      'Es krim strawberry creamy dengan sari buah asli',
      'Sensasi manis-asam segar alami yang tidak bikin enek',
      'Susu segar pilihan & tanpa pewarna berlebihan',
    ],
    temperatureInfo:
      'Tahan sekitar 15–20 menit di suhu ruang. Simpan di freezer (-18°C) dalam wadah kedap udara agar tahan hingga 14 hari.',
    servingTip:
      'Nikmati langsung dalam keadaan dingin beku-lembut untuk merasakan perpaduan rasa buah segar dan renyahnya gabin.',
  },
];

export const bundleProduct = {
  id: 'trio-gabinest',
  name: 'Trio Gabinest (Box Mix 3 Rasa)',
  shortName: 'Trio Gabinest',
  shortTitle: 'Trio Gabinest',
  subtitle: 'Box Mix 3 Rasa',
  contents: 'Isi 1 Coklat + 1 Cookies & Cream + 1 Strawberry',
  description:
    'Isi 1 Coklat + 1 Cookies & Cream + 1 Strawberry dalam satu box hemat untuk sharing atau stok kulkas.',
  originalPrice: 32000,
  price: 30000,
  savings: 2000,
  badge: 'Hemat Rp2.000',
  accent: '#1E1510',
  pastelBg: '#F5F3DC',
  heroBg: '#B5AC2A',
  displayWord: 'GABINEST',
  toppingType: 'mix',
  // Ganti null menjadi '/images/trio-gabinest-cutout.png' jika PNG transparan sudah siap
  cutoutImage: null,
  image: '/images/trio-gabinest.jpg',
  weight: 'Box Isi 3 Pcs',
  ingredients: [
    '1x Gabin Ice Cream Coklat',
    '1x Gabin Ice Cream Cookies & Cream',
    '1x Gabin Ice Cream Strawberry',
    'Dikemas rapi dengan box food-grade siap bawa',
  ],
  temperatureInfo:
    'Kemasan box tertutup membantu menjaga suhu dingin ±20–25 menit di perjalanan. Segera masukkan ke freezer setelah sampai.',
  servingTip:
    'Pas buat patungan bareng teman sekelas atau stok camilan dingin di kos selama seminggu.',
};

export const showcaseSlides = [...products, bundleProduct];

export const uspFeatures = [
  {
    id: 'cold-creamy',
    iconName: 'Snowflake',
    title: 'Dingin Creamy, Gabin Tetap Renyah',
    description:
      'Teknik pelapisan khusus menjaga biskuit gabin tetap kriuk meski menyelimuti es krim dingin yang lumer di mulut.',
  },
  {
    id: 'fresh-homemade',
    iconName: 'Sparkles',
    title: 'Bahan Pilihan & Made Fresh per Batch',
    description:
      'Dibuat homemade dengan dark cocoa pekat, Oreo asli, dan sari strawberry autentik tanpa pemanis buatan.',
  },
  {
    id: 'safe-pack',
    iconName: 'ShoppingBag',
    title: 'Packaging Rapi & Ramah Mahasiswa',
    description:
      'Harga ramah kantong mulai Rp10.000 dengan kemasan higienis yang praktis untuk dinikmati langsung atau dibawa pulang.',
  },
];

export const orderSteps = [
  {
    step: '01',
    iconName: 'ShoppingBag',
    title: 'Pilih Rasa atau Paket Hemat',
    description:
      'Geser carousel atau atur jumlah varian favoritmu langsung di katalog cepat.',
  },
  {
    step: '02',
    iconName: 'MessageCircle',
    title: 'Kirim Format Order via WhatsApp',
    description:
      'Buka keranjang, pilih metode pengiriman, lalu klik tombol WhatsApp—format pesan otomatis tersusun.',
  },
  {
    step: '03',
    iconName: 'Snowflake',
    title: 'COD Kampus / Terima Kondisi Dingin',
    description:
      'Pesanan disiapkan fresh sesuai jadwal PO atau stok harian dan diantar dalam kondisi dingin segar.',
  },
];

export const faqs = [
  {
    id: 'suhu-ruang',
    question: 'Berapa lama Gabin Ice Cream tahan di suhu ruang?',
    answer:
      'Gabinest tahan sekitar 15–20 menit di suhu ruang sebelum es krim mulai melunak. Untuk perjalanan lebih lama, kami sarankan langsung dimasukkan ke freezer setibanya di rumah/kos atau menambahkan cooler bag/ice gel. Di dalam freezer (-18°C) dalam wadah kedap udara, kualitasnya terjaga hingga 14 hari.',
  },
  {
    id: 'cod-kampus',
    question: 'Bagaimana cara pengiriman atau COD area kampus?',
    answer:
      'Kami menyediakan layanan COD gratis di titik temu area kampus pada jam yang disepakati saat konfirmasi WhatsApp, serta pengiriman kurir instan lokal agar es krim tetap sampai dalam keadaan dingin dan renyah.',
  },
  {
    id: 'jadwal-po',
    question: 'Kapan jadwal Pre-Order (PO) Gabinest dibuka?',
    answer:
      'Pre-Order rutin dibuka setiap hari Senin–Kamis, dan seluruh pesanan batch fresh akan ready untuk COD maupun pengiriman setiap Jumat–Sabtu. Terkadang tersedia juga stok harian terbatas—pantau update-nya di Instagram @gabinestt atau chat WhatsApp kami.',
  },
];
