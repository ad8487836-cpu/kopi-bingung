// ==================================================
// [FITUR: KONEKSI SUPABASE]
// Ganti 'url' dan 'anonKey' dengan milik project Supabase Anda (Settings -> API).
// Jika belum diisi, website otomatis memakai LocalStorage agar tetap berjalan lancar.
// ==================================================
const SUPABASE_CONFIG = {
  // Ganti dengan Project URL & Anon Public Key dari Supabase Dashboard
  // (Settings -> API)
  url: 'https://bibltvpityebedqhbgap.supabase.co',
  anonKey: 'sb_publishable_BUQWQe0tKyum74V3ODMgNA_LOQEAU5Y',
  table: 'orders',
};

let supabaseClient = null;
let isSupabaseReady = false;

// Inisialisasi klien Supabase apabila URL dan Anon Key sudah valid
function initSupabase() {
  const validUrl =
    SUPABASE_CONFIG.url &&
    SUPABASE_CONFIG.url.startsWith('https://') &&
    !SUPABASE_CONFIG.url.includes('MASUKKAN_');
  const validKey =
    SUPABASE_CONFIG.anonKey &&
    SUPABASE_CONFIG.anonKey.length > 20 &&
    !SUPABASE_CONFIG.anonKey.includes('MASUKKAN_');

  if (validUrl && validKey && window.supabase) {
    supabaseClient = window.supabase.createClient(
      SUPABASE_CONFIG.url,
      SUPABASE_CONFIG.anonKey
    );
    isSupabaseReady = true;
  } else {
    isSupabaseReady = false;
  }
  updateDbStatusBadge();
}

function updateDbStatusBadge() {
  const badge = document.querySelector('#db-status-badge');
  if (!badge) return;
  if (isSupabaseReady) {
    badge.textContent = 'Supabase Cloud Terhubung';
    badge.classList.add('connected');
  } else {
    badge.textContent = 'Mode Lokal (Isi Supabase URL & Key untuk Cloud)';
    badge.classList.remove('connected');
  }
}

// ==================================================
// [FITUR: PROMO BULANAN TANGGAL 11 & 12]
// Mengecek tanggal hari ini dari perangkat; otomatis aktif diskon 50% pada tanggal 11 & 12.
// Tersedia variabel 'simulatePromo' untuk tombol simulasi demo di banner atas.
// ==================================================
const PROMO_DAYS = [11, 12];
const PROMO_DISCOUNT_PERCENT = 50;
let simulatePromo = false;

// Cek apakah tanggal hari ini adalah tanggal 11 atau 12
function isRealPromoDate() {
  const today = new Date().getDate();
  return PROMO_DAYS.includes(today);
}

function isPromoActive() {
  return isRealPromoDate() || simulatePromo;
}

// Hitung harga satuan setelah diskon 50% jika promo sedang aktif
function getDiscountedPrice(price) {
  if (!isPromoActive()) return price;
  return Math.round(price * ((100 - PROMO_DISCOUNT_PERCENT) / 100));
}

function getNextPromoLabel() {
  const now = new Date();
  const day = now.getDate();
  if (PROMO_DAYS.includes(day)) {
    return `HARI INI (Tanggal ${day}): Diskon 50% aktif untuk semua menu & produk!`;
  }
  if (day < 11) {
    const diff = 11 - day;
    return `Diskon 50% setiap tanggal 11 & 12 (${diff} hari lagi menuju promo!)`;
  }
  return 'Diskon 50% setiap tanggal 11 & 12 bulan depan — aktif otomatis!';
}

function updatePromoBannerUI() {
  const banner = document.querySelector('#promo-banner');
  const pill = document.querySelector('#promo-pill');
  const text = document.querySelector('#promo-text');
  const simBtn = document.querySelector('#toggle-promo-sim');

  const active = isPromoActive();
  banner.classList.toggle('active-promo', active);

  if (active) {
    pill.textContent = simulatePromo && !isRealPromoDate() ? 'SIMULASI 11–12 AKTIF' : 'PROMO AKTIF 50%';
    text.innerHTML = `${
      simulatePromo && !isRealPromoDate()
        ? 'Mode demo aktif: semua harga otomatis '
        : 'Selamat menikmati! Hari ini semua harga '
    }<strong>DISKON 50%</strong>!`;
  } else {
    pill.textContent = 'PROMO BULANAN';
    text.textContent = getNextPromoLabel();
  }

  simBtn.classList.toggle('on', simulatePromo);
  simBtn.textContent = simulatePromo ? 'Matikan Simulasi' : 'Simulasi Tgl 11–12';
}

// ==================================================
// [FITUR: DATA KATALOG]
// Menyimpan daftar menu minuman dan produk biji kopi kemasan yang dirender dinamis.
// ==================================================
const MENU_ITEMS = [
  {
    id: 'menu-espresso',
    name: 'Espresso',
    category: 'klasik',
    categoryLabel: 'Kopi Klasik',
    price: 15000,
    desc: 'Ekstraksi murni biji kopi pilihan dengan crema tebal dan aroma kuat.',
    image: 'gambar/espresso.jpg',
    fallback:
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=400&h=400&q=80',
  },
  {
    id: 'menu-cappuccino',
    name: 'Cappuccino',
    category: 'susu',
    categoryLabel: 'Berbasis Susu',
    price: 25000,
    desc: 'Perpaduan seimbang espresso, steamed milk hangat, dan busa susu lembut.',
    image: 'gambar/Cappucino.jpg',
    fallback:
      'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=400&h=400&q=80',
  },
  {
    id: 'menu-cafe-latte',
    name: 'Cafe Latte',
    category: 'susu',
    categoryLabel: 'Berbasis Susu',
    price: 25000,
    desc: 'Rasa kopi creamy dengan porsi susu lebih banyak dan sentuhan manis alami.',
    image: 'gambar/caffe lathe.jpg',
    fallback:
      'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=400&h=400&q=80',
  },
  {
    id: 'menu-americano',
    name: 'Americano',
    category: 'klasik',
    categoryLabel: 'Kopi Klasik',
    price: 20000,
    desc: 'Shot espresso yang dipadukan air panas atau es untuk rasa ringan dan segar.',
    image: 'gambar/Americano.jpg',
    fallback:
      'https://images.unsplash.com/photo-1551030173-122aabc4489c?auto=format&fit=crop&w=400&h=400&q=80',
  },
  {
    id: 'menu-moccacino',
    name: 'Moccacino',
    category: 'spesial',
    categoryLabel: 'Racikan Spesial',
    price: 28000,
    desc: 'Kombinasi espresso, cokelat hitam premium, dan susu hangat yang memanjakan.',
    image: 'gambar/Moccacino.jpg',
    fallback:
      'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=400&h=400&q=80',
  },
  {
    id: 'menu-macchiato',
    name: 'Macchiato',
    category: 'spesial',
    categoryLabel: 'Racikan Spesial',
    price: 22000,
    desc: 'Espresso tegas dengan sentuhan foam susu tipis di permukaan cangkir.',
    image: 'gambar/Macciatho.jpg',
    fallback:
      'https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=400&h=400&q=80',
  },
  // [FITUR: MENU CEMILAN KLASIK] 5 pilihan cemilan pendamping kopi
  {
    id: 'snack-kentang-goreng',
    name: 'Kentang Goreng',
    category: 'cemilan',
    categoryLabel: 'Cemilan Klasik',
    price: 15000,
    desc: 'Potongan kentang renyah keemasan disajikan hangat dengan saus sambal & tomat.',
    image:
      'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=400&h=400&q=80',
    fallback: 'gambar/item menu.avif',
  },
  {
    id: 'snack-pisang-keju',
    name: 'Pisang Goreng Keju',
    category: 'cemilan',
    categoryLabel: 'Cemilan Klasik',
    price: 16000,
    desc: 'Pisang kepok manis digoreng crispy dengan topping parutan keju & susu kental manis.',
    image:
      'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=400&h=400&q=80',
    fallback: 'gambar/item menu.avif',
  },
  {
    id: 'snack-roti-bakar',
    name: 'Roti Bakar Cokelat',
    category: 'cemilan',
    categoryLabel: 'Cemilan Klasik',
    price: 18000,
    desc: 'Roti tebal panggang mentega dengan isian cokelat lumer yang lembut.',
    image:
      'https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=400&h=400&q=80',
    fallback: 'gambar/item menu.avif',
  },
  {
    id: 'snack-singkong-goreng',
    name: 'Singkong Goreng',
    category: 'cemilan',
    categoryLabel: 'Cemilan Klasik',
    price: 12000,
    desc: 'Singkong empuk merekah berbumbu bawang putih gurih, cocok teman ngopi sore.',
    image:
      'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=400&h=400&q=80',
    fallback: 'gambar/item menu.avif',
  },
  {
    id: 'snack-tahu-crispy',
    name: 'Tahu Crispy',
    category: 'cemilan',
    categoryLabel: 'Cemilan Klasik',
    price: 14000,
    desc: 'Tahu goreng renyah berbalut bumbu gurih disajikan dengan cabai rawit segar.',
    image:
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&h=400&q=80',
    fallback: 'gambar/item menu.avif',
  },
];

const PRODUCT_ITEMS = [
  {
    id: 'prod-gayo',
    name: 'Arabika Gayo Aceh',
    origin: 'Aceh Tengah • 250g',
    roast: 'Medium Roast',
    notes: 'Caramel, Citrus, Floral',
    rating: 4,
    price: 30000,
    originalPrice: 55000,
    desc: 'Biji kopi arabika dataran tinggi Gayo dengan profil sangrai medium yang menghasilkan aroma karamel lembut dan tingkat keasaman seimbang.',
    image:
      'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=600&h=600&q=80',
    fallback: 'gambar/item menu.avif',
  },
  {
    id: 'prod-temanggung',
    name: 'Robusta Temanggung',
    origin: 'Jawa Tengah • 250g',
    roast: 'Medium-Dark Roast',
    notes: 'Dark Chocolate, Nutty',
    rating: 4,
    price: 35000,
    originalPrice: 60000,
    desc: 'Karakter body tebal dengan sentuhan cokelat hitam dan kacang panggang. Cocok untuk seduhan tubruk maupun campuran espresso susu.',
    image:
      'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?auto=format&fit=crop&w=600&h=600&q=80',
    fallback: 'gambar/item menu.avif',
  },
  {
    id: 'prod-house-blend',
    name: 'House Blend Bingung',
    origin: 'Racikan Khas • 250g',
    roast: 'Signature Roast',
    notes: 'Brown Sugar, Cocoa, Smooth',
    rating: 5,
    price: 40000,
    originalPrice: 65000,
    desc: 'Perpaduan 70% Arabika dan 30% Robusta pilihan khas Kopi Bingung yang seimbang, wangi, dan mudah dinikmati kapan saja.',
    image:
      'https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?auto=format&fit=crop&w=600&h=600&q=80',
    fallback: 'gambar/item menu.avif',
  },
];

// ==================================================
// [FITUR: STATE & FUNGSI BANTU]
// Penyimpanan state aktif (keranjang, pesanan, filter, pencarian) dan helper format Rupiah/tanggal.
// ==================================================
const CART_STORAGE_KEY = 'kopi_bingung_cart_v1';
const ORDERS_DB_KEY = 'kopi_bingung_orders_v1';
const WHATSAPP_NUMBER = '6287728138386';
// [FITUR: INFO PEMBAYARAN] Nomor e-wallet & nama merchant untuk DANA, GoPay, dan QRIS
const PAYMENT_INFO = {
  DANA: { number: '0877-2813-8386', holder: 'Kopi Bingung Pamekasan' },
  GoPay: { number: '0877-2813-8386', holder: 'Kopi Bingung Pamekasan' },
  QRIS: { merchant: 'Kopi Bingung — Proppo, Pamekasan' },
};
// [FITUR: KONFIGURASI WIFI KEDAI] Ubah SSID & password sesuai Wi-Fi asli kedai
const WIFI_ACCESS = {
  ssid: 'KopiBingung_Guest',
  password: 'ngopisantai2027',
  encryption: 'WPA',
};
const ORDER_STATUSES = ['Menunggu', 'Diproses', 'Selesai', 'Dibatalkan'];

let cart = loadJSON(CART_STORAGE_KEY, []);
let orders = loadJSON(ORDERS_DB_KEY, []);
let activeCategory = 'semua';
let activeOrderFilter = 'semua';
let searchQuery = '';
let selectedProduct = null;
let modalQty = 1;
let lastConfirmedOrder = null;
let selectedReviewRating = 5;
const THEME_STORAGE_KEY = 'kopi_bingung_theme_v1';
const REVIEWS_STORAGE_KEY = 'kopi_bingung_reviews_v1';
const itemVariants = {}; // { [itemId]: { temp: 'Ice'|'Hot', sugar: 'Normal'|'Less Sugar'|'No Sugar' } }
const DEFAULT_REVIEWS = [
  {
    name: 'Raka Pratama',
    rating: 5,
    comment: 'Cafe Latte dan Pisang Goreng Kejunya juara! Tempatnya nyaman buat ngerjain tugas.',
    date: '2026-12-18',
  },
  {
    name: 'Siti Aisyah',
    rating: 5,
    comment: 'Promo tanggal 11–12 diskon 50% beneran worth it. Pelayanannya cepat dan ramah.',
    date: '2026-12-12',
  },
  {
    name: 'Dimas Putra',
    rating: 4,
    comment: 'House Blend Bingung wanginya mantap, cocok buat diseduh di rumah.',
    date: '2026-12-05',
  },
];
let reviews = loadJSON(REVIEWS_STORAGE_KEY, DEFAULT_REVIEWS);

function loadJSON(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function formatRupiah(amount) {
  return 'Rp ' + Number(amount).toLocaleString('id-ID');
}

function formatDateTime(isoString) {
  const date = new Date(isoString);
  return date.toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function generateOrderId() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = String(Math.floor(Math.random() * 900 + 100));
  return `KB-${y}${m}${d}-${rand}`;
}

function getAllCatalogItems() {
  return [...MENU_ITEMS, ...PRODUCT_ITEMS];
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showToast(message, type = 'default') {
  const container = document.querySelector('#toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    toast.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
    setTimeout(() => toast.remove(), 250);
  }, 2900);
}

function bumpBadge(selector) {
  const badge = document.querySelector(selector);
  if (!badge) return;
  badge.classList.remove('bump');
  void badge.offsetWidth;
  badge.classList.add('bump');
  setTimeout(() => badge.classList.remove('bump'), 250);
}

function renderStars(rating) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    html += `<i data-feather="star" class="${i <= rating ? 'star-full' : ''}"></i>`;
  }
  return html;
}

// ==================================================
// [FITUR: RENDER MENU & PRODUK]
// Menampilkan kartu menu/produk sesuai pencarian & kategori, lengkap dengan harga diskon bila aktif.
// ==================================================
function renderMenu() {
  const grid = document.querySelector('#menu-grid');
  const query = searchQuery.trim().toLowerCase();
  const promoOn = isPromoActive();

  const filtered = MENU_ITEMS.filter((item) => {
    const matchCategory = activeCategory === 'semua' || item.category === activeCategory;
    const matchQuery =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.desc.toLowerCase().includes(query) ||
      item.categoryLabel.toLowerCase().includes(query);
    return matchCategory && matchQuery;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state">Tidak ada menu yang cocok dengan pencarian Anda.</div>`;
    return;
  }

  grid.innerHTML = filtered
    .map((item) => {
      const finalPrice = getDiscountedPrice(item.price);
      const priceHtml = promoOn
        ? `${formatRupiah(finalPrice)} <span class="price-strike">${formatRupiah(item.price)}</span>`
        : formatRupiah(item.price);

      return `
      <div class="menu-card">
        ${promoOn ? '<span class="discount-ribbon">-50%</span>' : ''}
        <img
          src="${item.image}"
          onerror="this.src='${item.fallback}'"
          alt="${item.name}"
          class="menu-card-img"
        />
        <span class="menu-card-badge">${item.categoryLabel}</span>
        <h3 class="menu-card-title">${item.name}</h3>
        <p class="menu-card-desc">${item.desc}</p>
        <p class="menu-card-price">${priceHtml}</p>
        ${
          item.category !== 'cemilan'
            ? (() => {
                const v = itemVariants[item.id] || { temp: 'Ice', sugar: 'Normal' };
                return `
                  <div class="variant-group">
                    <div class="variant-row">
                      <button type="button" class="variant-pill ${v.temp === 'Ice' ? 'active' : ''}" data-var-id="${item.id}" data-var-type="temp" data-var-val="Ice">Ice</button>
                      <button type="button" class="variant-pill ${v.temp === 'Hot' ? 'active' : ''}" data-var-id="${item.id}" data-var-type="temp" data-var-val="Hot">Hot</button>
                    </div>
                    <div class="variant-row">
                      <button type="button" class="variant-pill ${v.sugar === 'Normal' ? 'active' : ''}" data-var-id="${item.id}" data-var-type="sugar" data-var-val="Normal">Normal</button>
                      <button type="button" class="variant-pill ${v.sugar === 'Less Sugar' ? 'active' : ''}" data-var-id="${item.id}" data-var-type="sugar" data-var-val="Less Sugar">Less Sugar</button>
                      <button type="button" class="variant-pill ${v.sugar === 'No Sugar' ? 'active' : ''}" data-var-id="${item.id}" data-var-type="sugar" data-var-val="No Sugar">No Sugar</button>
                    </div>
                  </div>
                `;
              })()
            : ''
        }
        <button type="button" class="btn btn-primary card-add-btn" data-add-id="${item.id}">
          <i data-feather="plus-circle"></i>
          <span>Tambah ke Keranjang</span>
        </button>
      </div>
    `;
    })
    .join('');

  feather.replace();
}

function renderProducts() {
  const grid = document.querySelector('#products-grid');
  const query = searchQuery.trim().toLowerCase();
  const promoOn = isPromoActive();

  const filtered = PRODUCT_ITEMS.filter((item) => {
    return (
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.origin.toLowerCase().includes(query) ||
      item.notes.toLowerCase().includes(query)
    );
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state">Tidak ada produk biji kopi yang cocok dengan pencarian Anda.</div>`;
    return;
  }

  grid.innerHTML = filtered
    .map((item) => {
      const finalPrice = getDiscountedPrice(item.price);
      const strikePrice = promoOn ? item.price : item.originalPrice;

      return `
      <div class="product-card">
        ${promoOn ? '<span class="discount-ribbon">-50%</span>' : ''}
        <div class="product-icons">
          <button type="button" data-add-id="${item.id}" aria-label="Tambah ${item.name} ke keranjang">
            <i data-feather="shopping-cart"></i>
          </button>
          <button type="button" data-detail-id="${item.id}" aria-label="Lihat detail ${item.name}">
            <i data-feather="eye"></i>
          </button>
        </div>
        <div class="product-image">
          <img
            src="${item.image}"
            onerror="this.src='${item.fallback}'"
            alt="${item.name}"
          />
        </div>
        <div class="product-content">
          <div class="product-origin">${item.origin}</div>
          <h3>${item.name}</h3>
          <p class="product-note">${item.notes}</p>
          <div class="product-stars">${renderStars(item.rating)}</div>
          <div class="product-price">
            ${formatRupiah(finalPrice)}
            <span class="price-strike">${formatRupiah(strikePrice)}</span>
          </div>
        </div>
      </div>
    `;
    })
    .join('');

  feather.replace();
}

function updateSearchStatus() {
  const statusEl = document.querySelector('#search-status');
  if (searchQuery.trim()) {
    statusEl.hidden = false;
    statusEl.textContent = `Menampilkan hasil untuk "${searchQuery.trim()}"`;
  } else {
    statusEl.hidden = true;
    statusEl.textContent = '';
  }
}

// ==================================================
// [FITUR: CRUD KERANJANG BELANJA]
// Tambah item, ubah qty (+/-), hapus item, kosongkan keranjang, dan hitung subtotal/diskon/total.
// ==================================================
// Tambah item ke keranjang (atau tambah jumlah jika sudah ada)
function addToCart(itemId, qty = 1) {
  const item = getAllCatalogItems().find((entry) => entry.id === itemId);
  if (!item) return;

  // Untuk menu kopi (bukan cemilan/biji kopi), sertakan varian Hot/Ice & level gula
  let cartKey = item.id;
  let displayName = item.name;
  if (item.category && item.category !== 'cemilan') {
    const v = itemVariants[item.id] || { temp: 'Ice', sugar: 'Normal' };
    cartKey = `${item.id}__${v.temp}_${v.sugar.replace(/\s+/g, '')}`;
    displayName = `${item.name} (${v.temp}, ${v.sugar})`;
  }

  const existing = cart.find((entry) => entry.id === cartKey);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      id: cartKey,
      name: displayName,
      price: item.price,
      image: item.image,
      fallback: item.fallback,
      qty,
    });
  }

  saveJSON(CART_STORAGE_KEY, cart);
  renderCart();
  bumpBadge('#cart-badge');
  showToast(`${displayName} ditambahkan ke keranjang`, 'success');
}

// Ubah kuantitas item (+1 / -1); hapus otomatis jika jumlah <= 0
function updateCartQty(itemId, delta) {
  const existing = cart.find((entry) => entry.id === itemId);
  if (!existing) return;

  existing.qty += delta;
  if (existing.qty <= 0) {
    cart = cart.filter((entry) => entry.id !== itemId);
  }
  saveJSON(CART_STORAGE_KEY, cart);
  renderCart();
}

// Hapus satu item tertentu dari keranjang
function removeFromCart(itemId) {
  cart = cart.filter((entry) => entry.id !== itemId);
  saveJSON(CART_STORAGE_KEY, cart);
  renderCart();
  showToast('Item dihapus dari keranjang');
}

// Hitung subtotal, persentase/nominal diskon, dan total akhir keranjang
function getCartPricing() {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discountPercent = isPromoActive() ? PROMO_DISCOUNT_PERCENT : 0;
  const discountAmount = Math.round(subtotal * (discountPercent / 100));
  const total = subtotal - discountAmount;
  return { subtotal, discountPercent, discountAmount, total };
}

function getCartCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function renderCart() {
  const container = document.querySelector('#cart-items');
  const subtotalEl = document.querySelector('#cart-subtotal');
  const discountRowEl = document.querySelector('#cart-discount-row');
  const discountEl = document.querySelector('#cart-discount');
  const totalEl = document.querySelector('#cart-total');
  const badgeEl = document.querySelector('#cart-badge');
  const footerEl = document.querySelector('#cart-footer');

  const pricing = getCartPricing();
  badgeEl.textContent = getCartCount();
  subtotalEl.textContent = formatRupiah(pricing.subtotal);

  if (pricing.discountPercent > 0 && pricing.subtotal > 0) {
    discountRowEl.hidden = false;
    discountEl.textContent = `-${formatRupiah(pricing.discountAmount)}`;
  } else {
    discountRowEl.hidden = true;
  }

  totalEl.textContent = formatRupiah(pricing.total);

  if (cart.length === 0) {
    footerEl.style.display = 'none';
    container.innerHTML = `
      <div class="cart-empty">
        <i data-feather="shopping-bag"></i>
        <p>Keranjang pesanan masih kosong.<br />Yuk pilih kopi favoritmu!</p>
      </div>
    `;
    feather.replace();
    return;
  }

  footerEl.style.display = 'block';
  container.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <img src="${item.image}" onerror="this.src='${item.fallback}'" alt="${item.name}" />
        <div class="item-detail">
          <h4>${item.name}</h4>
          <div class="item-price">${formatRupiah(item.price)}</div>
          <div class="qty-control">
            <button type="button" data-qty-minus="${item.id}" aria-label="Kurangi jumlah">−</button>
            <span>${item.qty}</span>
            <button type="button" data-qty-plus="${item.id}" aria-label="Tambah jumlah">+</button>
          </div>
        </div>
        <button type="button" class="remove-item" data-remove-id="${item.id}" aria-label="Hapus item">
          <i data-feather="trash-2"></i>
        </button>
      </div>
    `
    )
    .join('');

  feather.replace();
}

// ==================================================
// [FITUR: DATABASE PESANAN - SUPABASE + LOCALSTORAGE]
// Mengambil, menyimpan, mengubah status, menghapus pesanan, serta export data ke file CSV.
// ==================================================
function normalizeOrderFromDb(row) {
  return {
    id: row.order_code || row.id,
    createdAt: row.created_at || row.createdAt || new Date().toISOString(),
    customerName: row.customer_name || row.customerName || '-',
    contact: row.contact || '-',
    method: row.method || 'Dine-in',
    note: row.note || '-',
    status: row.status || 'Menunggu',
    items: Array.isArray(row.items) ? row.items : [],
    subtotal: Number(row.subtotal ?? row.total ?? 0),
    discountPercent: Number(row.discount_percent ?? row.discountPercent ?? 0),
    discountAmount: Number(row.discount_amount ?? row.discountAmount ?? 0),
    total: Number(row.total ?? 0),
  };
}

// Ambil semua pesanan dari Supabase (atau dari cache LocalStorage bila offline)
async function fetchOrdersFromDatabase() {
  if (!isSupabaseReady) {
    orders = loadJSON(ORDERS_DB_KEY, []);
    renderOrdersBadge();
    return;
  }

  try {
    const { data, error } = await supabaseClient
      .from(SUPABASE_CONFIG.table)
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    orders = (data || []).map(normalizeOrderFromDb);
    saveJSON(ORDERS_DB_KEY, orders);
    renderOrdersBadge();
  } catch (err) {
    console.error('Supabase fetch error:', err);
    showToast('Gagal memuat dari Supabase, menampilkan cache lokal', 'error');
    orders = loadJSON(ORDERS_DB_KEY, []);
    renderOrdersBadge();
  }
}

// Simpan pesanan baru ke Supabase dan cache lokal
async function saveOrderToDatabase({ customerName, contact, method, note }) {
  const pricing = getCartPricing();
  const orderCode = generateOrderId();
  const itemsPayload = cart.map((item) => ({
    id: item.id,
    name: item.name,
    price: item.price,
    qty: item.qty,
    subtotal: item.price * item.qty,
  }));

  const localOrder = {
    id: orderCode,
    createdAt: new Date().toISOString(),
    customerName,
    contact: contact || '-',
    method,
    note: note || '-',
    status: 'Menunggu',
    items: itemsPayload,
    subtotal: pricing.subtotal,
    discountPercent: pricing.discountPercent,
    discountAmount: pricing.discountAmount,
    total: pricing.total,
  };

  if (isSupabaseReady) {
    const { error } = await supabaseClient.from(SUPABASE_CONFIG.table).insert({
      order_code: orderCode,
      customer_name: customerName,
      contact: contact || '-',
      method,
      note: note || '-',
      status: 'Menunggu',
      items: itemsPayload,
      subtotal: pricing.subtotal,
      discount_percent: pricing.discountPercent,
      discount_amount: pricing.discountAmount,
      total: pricing.total,
    });

    if (error) {
      console.error('Supabase insert error:', error);
      throw new Error('Gagal menyimpan ke Supabase: ' + error.message);
    }
  }

  orders.unshift(localOrder);
  saveJSON(ORDERS_DB_KEY, orders);
  renderOrdersBadge();
  bumpBadge('#orders-badge');
  return localOrder;
}

// Perbarui status pesanan (Menunggu/Diproses/Selesai/Dibatalkan)
async function updateOrderStatus(orderId, newStatus) {
  if (isSupabaseReady) {
    const { error } = await supabaseClient
      .from(SUPABASE_CONFIG.table)
      .update({ status: newStatus })
      .eq('order_code', orderId);

    if (error) {
      showToast('Gagal mengubah status di Supabase', 'error');
      return;
    }
  }

  const target = orders.find((o) => o.id === orderId);
  if (target) {
    target.status = newStatus;
    saveJSON(ORDERS_DB_KEY, orders);
  }
  renderOrdersDatabase();
  showToast(`Status ${orderId} diubah ke ${newStatus}`, 'success');
}

// Hapus satu pesanan berdasarkan order_code
async function deleteOrder(orderId) {
  if (isSupabaseReady) {
    const { error } = await supabaseClient
      .from(SUPABASE_CONFIG.table)
      .delete()
      .eq('order_code', orderId);

    if (error) {
      showToast('Gagal menghapus pesanan di Supabase', 'error');
      return;
    }
  }

  orders = orders.filter((o) => o.id !== orderId);
  saveJSON(ORDERS_DB_KEY, orders);
  renderOrdersDatabase();
  showToast(`Pesanan ${orderId} dihapus`);
}

// Kosongkan seluruh riwayat pesanan di Supabase dan LocalStorage
async function clearAllOrders() {
  if (orders.length === 0) return;

  if (isSupabaseReady) {
    const { error } = await supabaseClient
      .from(SUPABASE_CONFIG.table)
      .delete()
      .neq('order_code', '');

    if (error) {
      showToast('Gagal mengosongkan tabel Supabase', 'error');
      return;
    }
  }

  orders = [];
  saveJSON(ORDERS_DB_KEY, orders);
  renderOrdersDatabase();
  showToast('Semua data pesanan berhasil dihapus');
}

function renderOrdersBadge() {
  const badge = document.querySelector('#orders-badge');
  if (badge) {
    badge.textContent = orders.length;
  }
}

// Unduh seluruh data pesanan menjadi file CSV siap buka di Excel
function exportOrdersToCSV() {
  if (orders.length === 0) {
    showToast('Belum ada pesanan untuk diexport', 'error');
    return;
  }

  const header = [
    'ID Pesanan',
    'Waktu',
    'Nama Pemesan',
    'Kontak/Meja',
    'Metode',
    'Daftar Item',
    'Catatan',
    'Subtotal (Rp)',
    'Diskon (%)',
    'Potongan (Rp)',
    'Total (Rp)',
    'Status',
  ];
  const rows = orders.map((order) => {
    const itemsText = order.items.map((i) => `${i.name} x${i.qty}`).join('; ');
    return [
      order.id,
      formatDateTime(order.createdAt),
      order.customerName,
      order.contact,
      order.method,
      itemsText,
      order.note,
      order.subtotal,
      order.discountPercent,
      order.discountAmount,
      order.total,
      order.status,
    ]
      .map((val) => `"${String(val).replace(/"/g, '""')}"`)
      .join(',');
  });

  const csvContent = '\uFEFF' + [header.join(','), ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `database-pesanan-kopi-bingung.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast('Database pesanan berhasil diexport ke CSV', 'success');
}

// Render kartu statistik dan daftar pesanan di modal database
function renderOrdersDatabase() {
  updateDbStatusBadge();
  renderOrdersBadge();

  const statsEl = document.querySelector('#orders-stats');
  const listEl = document.querySelector('#orders-list');

  const totalOrders = orders.length;
  const activeCount = orders.filter(
    (o) => o.status === 'Menunggu' || o.status === 'Diproses'
  ).length;
  const doneCount = orders.filter((o) => o.status === 'Selesai').length;
  const totalRevenue = orders
    .filter((o) => o.status !== 'Dibatalkan')
    .reduce((sum, o) => sum + o.total, 0);

  statsEl.innerHTML = `
    <div class="order-stat-card">
      <span>Total Pesanan</span>
      <strong>${totalOrders}</strong>
    </div>
    <div class="order-stat-card">
      <span>Menunggu / Diproses</span>
      <strong>${activeCount}</strong>
    </div>
    <div class="order-stat-card">
      <span>Pesanan Selesai</span>
      <strong>${doneCount}</strong>
    </div>
    <div class="order-stat-card highlight">
      <span>Total Pendapatan</span>
      <strong>${formatRupiah(totalRevenue)}</strong>
    </div>
  `;

  const filtered =
    activeOrderFilter === 'semua'
      ? orders
      : orders.filter((o) => o.status === activeOrderFilter);

  if (filtered.length === 0) {
    listEl.innerHTML = `
      <div class="empty-state">
        ${
          orders.length === 0
            ? 'Belum ada pesanan. Yuk checkout!'
            : `Tidak ada pesanan dengan status "${activeOrderFilter}".`
        }
      </div>
    `;
    return;
  }

  listEl.innerHTML = filtered
    .map((order) => {
      const statusClass = `status-${order.status.toLowerCase()}`;
      const optionsHtml = ORDER_STATUSES.map(
        (st) =>
          `<option value="${st}" ${order.status === st ? 'selected' : ''}>${st}</option>`
      ).join('');

      const itemsHtml = order.items
        .map(
          (i) => `
          <div class="order-items-row">
            <span>${escapeHTML(i.name)} × ${i.qty}</span>
            <span>${formatRupiah(i.subtotal)}</span>
          </div>
        `
        )
        .join('');

      const discountHtml =
        order.discountAmount > 0
          ? `
          <div class="order-items-row discount-line">
            <span>Diskon ${order.discountPercent}% (Promo Tgl 11–12)</span>
            <span>-${formatRupiah(order.discountAmount)}</span>
          </div>
        `
          : '';

      return `
        <article class="order-card">
          <div class="order-card-top">
            <div>
              <span class="order-id">${escapeHTML(order.id)}</span>
              <span class="order-time">${formatDateTime(order.createdAt)}</span>
            </div>
            <span class="status-pill ${statusClass}">${escapeHTML(order.status)}</span>
          </div>

          <div class="order-card-body">
            <div class="order-meta">
              <p><strong>Pemesan:</strong> ${escapeHTML(order.customerName)}</p>
              <p><strong>Kontak / Meja:</strong> ${escapeHTML(order.contact)}</p>
              <p><strong>Metode:</strong> ${escapeHTML(order.method)}</p>
              <p><strong>Catatan:</strong> ${escapeHTML(order.note)}</p>
            </div>
            <div class="order-items-table">
              ${itemsHtml}
              ${discountHtml}
            </div>
          </div>

          <div class="order-card-footer">
            <div class="order-total">Total: ${formatRupiah(order.total)}</div>
            <div class="order-controls">
              <button
                type="button"
                class="order-print-btn"
                data-print-order="${escapeHTML(order.id)}"
                aria-label="Cetak struk ${escapeHTML(order.id)}"
                title="Cetak Struk"
              >
                <i data-feather="printer"></i>
              </button>
              <select
                class="order-status-select"
                data-status-order="${escapeHTML(order.id)}"
                aria-label="Ubah status pesanan ${escapeHTML(order.id)}"
              >
                ${optionsHtml}
              </select>
              <button
                type="button"
                class="order-delete-btn"
                data-delete-order="${escapeHTML(order.id)}"
                aria-label="Hapus pesanan ${escapeHTML(order.id)}"
                title="Hapus pesanan"
              >
                <i data-feather="trash-2"></i>
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  feather.replace();
}

// ==================================================
// [FITUR: MODAL DETAIL PRODUK & DATABASE]
// Membuka popup detail biji kopi dinamis dan menampilkan panel manajemen pesanan masuk.
// ==================================================
const itemDetailModal = document.querySelector('#item-detail-modal');
const checkoutModal = document.querySelector('#checkout-modal');
const ordersDbModal = document.querySelector('#orders-db-modal');
const thankyouModal = document.querySelector('#thankyou-modal');

// [FITUR: UCAPAN TERIMA KASIH & AKSES WIFI] Tampilkan struk singkat + QR/password Wi-Fi
function openThankYouModal(order) {
  lastConfirmedOrder = order;
  const msgEl = document.querySelector('#thankyou-message');
  const receiptEl = document.querySelector('#thankyou-receipt');
  const ssidEl = document.querySelector('#wifi-ssid');
  const passEl = document.querySelector('#wifi-password');
  const qrBox = document.querySelector('#wifi-qr-box');

  msgEl.innerHTML = `Terima kasih <strong>${escapeHTML(
    order.customerName
  )}</strong> telah memesan di <strong>Kopi Bingung</strong>! Pesanan Anda sedang kami siapkan — silakan nikmati akses Wi-Fi gratis di bawah ini.`;

  receiptEl.innerHTML = `
    <div><span>ID Pesanan</span><strong>${escapeHTML(order.id)}</strong></div>
    <div><span>Metode &amp; Bayar</span><strong>${escapeHTML(order.method)}</strong></div>
    <div><span>Status</span><strong>${escapeHTML(order.status)}</strong></div>
    <div><span>Total Bayar</span><span>${formatRupiah(order.total)}</span></div>
  `;

  ssidEl.textContent = WIFI_ACCESS.ssid;
  passEl.textContent = WIFI_ACCESS.password;

  // Payload standar QR Wi-Fi (otomatis terbaca kamera HP)
  const wifiPayload = `WIFI:T:${WIFI_ACCESS.encryption};S:${WIFI_ACCESS.ssid};P:${WIFI_ACCESS.password};;`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(
    wifiPayload
  )}`;

  qrBox.innerHTML = `
    <img
      src="${qrUrl}"
      alt="QR Code Wi-Fi ${escapeHTML(WIFI_ACCESS.ssid)}"
      onerror="this.parentElement.innerHTML='<svg viewBox=\'0 0 100 100\' xmlns=\'http://www.w3.org/2000/svg\'><rect width=\'100\' height=\'100\' fill=\'#fff\'/><rect x=\'8\' y=\'8\' width=\'26\' height=\'26\' fill=\'#1f1c19\'/><rect x=\'14\' y=\'14\' width=\'14\' height=\'14\' fill=\'#fff\'/><rect x=\'18\' y=\'18\' width=\'6\' height=\'6\' fill=\'#1f1c19\'/><rect x=\'66\' y=\'8\' width=\'26\' height=\'26\' fill=\'#1f1c19\'/><rect x=\'72\' y=\'14\' width=\'14\' height=\'14\' fill=\'#fff\'/><rect x=\'76\' y=\'18\' width=\'6\' height=\'6\' fill=\'#1f1c19\'/><rect x=\'8\' y=\'66\' width=\'26\' height=\'26\' fill=\'#1f1c19\'/><rect x=\'14\' y=\'72\' width=\'14\' height=\'14\' fill=\'#fff\'/><rect x=\'18\' y=\'76\' width=\'6\' height=\'6\' fill=\'#1f1c19\'/><rect x=\'42\' y=\'42\' width=\'16\' height=\'16\' fill=\'#9c6b3f\'/><rect x=\'66\' y=\'50\' width=\'10\' height=\'10\' fill=\'#1f1c19\'/><rect x=\'48\' y=\'72\' width=\'18\' height=\'12\' fill=\'#1f1c19\'/><rect x=\'74\' y=\'72\' width=\'12\' height=\'18\' fill=\'#1f1c19\'/></svg>'"
    />
  `;

  thankyouModal.classList.add('open');
  feather.replace();
}

function closeThankYouModal() {
  thankyouModal.classList.remove('open');
}

// Isi dan tampilkan modal detail sesuai produk yang diklik
function openProductDetail(productId) {
  const product = PRODUCT_ITEMS.find((p) => p.id === productId);
  if (!product) return;

  selectedProduct = product;
  modalQty = 1;

  const promoOn = isPromoActive();
  const finalPrice = getDiscountedPrice(product.price);
  const strikePrice = promoOn ? product.price : product.originalPrice;

  document.querySelector('#modal-img').src = product.image;
  document.querySelector('#modal-img').onerror = function () {
    this.src = product.fallback;
  };
  document.querySelector('#modal-img').alt = product.name;
  document.querySelector('#modal-tag').textContent = promoOn
    ? `${product.origin} • Diskon 50%`
    : product.origin;
  document.querySelector('#modal-title').textContent = product.name;
  document.querySelector('#modal-desc').textContent = product.desc;
  document.querySelector('#modal-specs').innerHTML = `
    <span class="spec-pill">Sangrai: ${product.roast}</span>
    <span class="spec-pill">Notes: ${product.notes}</span>
  `;
  document.querySelector('#modal-stars').innerHTML = renderStars(product.rating);
  document.querySelector('#modal-price').innerHTML = `
    ${formatRupiah(finalPrice)}
    <span class="price-strike">${formatRupiah(strikePrice)}</span>
  `;
  document.querySelector('#modal-qty').textContent = modalQty;

  itemDetailModal.classList.add('open');
  feather.replace();
}

function closeProductDetail() {
  itemDetailModal.classList.remove('open');
}

async function openOrdersDatabase() {
  navbarNav.classList.remove('active');
  searchForm.classList.remove('active');
  shoppingCart.classList.remove('active');

  if (!isAdminLoggedIn()) {
    showToast('Silakan login sebagai Admin untuk membuka Database Pesanan', 'error');
    openAccountModal('admin');
    return;
  }

  ordersDbModal.classList.add('open');
  await fetchOrdersFromDatabase();
  renderOrdersDatabase();
}

function closeOrdersDatabase() {
  ordersDbModal.classList.remove('open');
}

// ==================================================
// [FITUR: LOGIKA PEMBAYARAN DANA / GOPAY / QRIS]
// Mengambil metode pembayaran aktif dan menampilkan instruksi bayar dinamis
function getSelectedPaymentMethod() {
  const checked = document.querySelector('input[name="payment-method"]:checked');
  return checked ? checked.value : 'QRIS';
}

function renderPaymentInstruction() {
  const box = document.querySelector('#payment-instruction');
  if (!box) return;

  const method = getSelectedPaymentMethod();
  const totalText = formatRupiah(getCartPricing().total);

  document.querySelectorAll('.payment-card').forEach((card) => {
    const input = card.querySelector('input[name="payment-method"]');
    card.classList.toggle('active', input && input.value === method);
  });

  if (method === 'QRIS') {
    box.innerHTML = `
      <div class="qris-box">
        <div class="qris-code" aria-label="Kode QRIS Demo">
          <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <rect width="100" height="100" fill="#ffffff"/>
            <rect x="6" y="6" width="28" height="28" fill="#1f1c19"/>
            <rect x="12" y="12" width="16" height="16" fill="#ffffff"/>
            <rect x="16" y="16" width="8" height="8" fill="#1f1c19"/>
            <rect x="66" y="6" width="28" height="28" fill="#1f1c19"/>
            <rect x="72" y="12" width="16" height="16" fill="#ffffff"/>
            <rect x="76" y="16" width="8" height="8" fill="#1f1c19"/>
            <rect x="6" y="66" width="28" height="28" fill="#1f1c19"/>
            <rect x="12" y="72" width="16" height="16" fill="#ffffff"/>
            <rect x="16" y="76" width="8" height="8" fill="#1f1c19"/>
            <rect x="42" y="10" width="6" height="6" fill="#1f1c19"/>
            <rect x="52" y="14" width="6" height="10" fill="#1f1c19"/>
            <rect x="42" y="28" width="14" height="6" fill="#1f1c19"/>
            <rect x="10" y="42" width="12" height="6" fill="#1f1c19"/>
            <rect x="28" y="44" width="8" height="12" fill="#1f1c19"/>
            <rect x="44" y="44" width="12" height="12" fill="#9c6b3f"/>
            <rect x="64" y="42" width="10" height="6" fill="#1f1c19"/>
            <rect x="80" y="46" width="12" height="10" fill="#1f1c19"/>
            <rect x="44" y="64" width="6" height="12" fill="#1f1c19"/>
            <rect x="56" y="66" width="14" height="6" fill="#1f1c19"/>
            <rect x="76" y="66" width="16" height="6" fill="#1f1c19"/>
            <rect x="48" y="82" width="18" height="8" fill="#1f1c19"/>
            <rect x="74" y="78" width="10" height="14" fill="#1f1c19"/>
            <rect x="88" y="84" width="6" height="8" fill="#1f1c19"/>
          </svg>
        </div>
        <div class="qris-info">
          <strong>${PAYMENT_INFO.QRIS.merchant}</strong>
          <p>Scan menggunakan DANA, GoPay, OVO, ShopeePay, atau mobile banking. Total: <strong>${totalText}</strong></p>
          <p class="qris-note">*QRIS di atas bersifat simulasi untuk demo UAS (ganti dengan gambar QRIS asli jika digunakan live).</p>
        </div>
      </div>
    `;
  } else {
    const info = PAYMENT_INFO[method];
    box.innerHTML = `
      <div class="payment-wallet-box">
        <div>
          <span>Transfer ke ${method} a.n. ${info.holder}</span>
          <strong>${info.number}</strong>
          <span>Total Bayar: <b>${totalText}</b></span>
        </div>
        <button type="button" class="copy-pay-btn" data-copy-number="${info.number}">
          Salin Nomor
        </button>
      </div>
    `;
  }
}

// [FITUR: CHECKOUT & PESAN WHATSAPP]
// Menampilkan ringkasan total akhir (termasuk diskon 50%) dan menyusun teks pesan WhatsApp otomatis.
// ==================================================
// Susun format pesan pesanan otomatis untuk dikirim ke WhatsApp
function buildWhatsAppMessage(name, contact, method, note, orderId, paymentMethod) {
  const pricing = getCartPricing();
  const lines = [
    `Halo Kopi Bingung, saya ingin memesan${orderId ? ` (${orderId})` : ''}:`,
    ...cart.map(
      (item) => `- ${item.name} x${item.qty} (${formatRupiah(item.price * item.qty)})`
    ),
    '',
    `Subtotal: ${formatRupiah(pricing.subtotal)}`,
  ];

  if (pricing.discountAmount > 0) {
    lines.push(
      `Diskon ${pricing.discountPercent}% (Promo Tgl 11-12): -${formatRupiah(pricing.discountAmount)}`
    );
  }

  lines.push(
    `Total Bayar: ${formatRupiah(pricing.total)}`,
    `Nama: ${name || '-'}`,
    `Kontak/Meja: ${contact || '-'}`,
    `Metode: ${method}`,
    `Pembayaran: ${paymentMethod || getSelectedPaymentMethod()}`,
    `Catatan: ${note || '-'}`
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

function openCheckoutModal() {
  if (cart.length === 0) {
    showToast('Keranjang masih kosong!', 'error');
    return;
  }

  const pricing = getCartPricing();
  const summaryEl = document.querySelector('#checkout-summary');
  const discountHtml =
    pricing.discountAmount > 0
      ? `
      <div class="checkout-item-row checkout-discount-row">
        <span>Diskon ${pricing.discountPercent}% (Promo Tgl 11–12)</span>
        <span>-${formatRupiah(pricing.discountAmount)}</span>
      </div>
    `
      : '';

  summaryEl.innerHTML =
    cart
      .map(
        (item) => `
      <div class="checkout-item-row">
        <span>${item.name} × ${item.qty}</span>
        <span>${formatRupiah(item.price * item.qty)}</span>
      </div>
    `
      )
      .join('') +
    discountHtml +
    `
    <div class="checkout-total-row">
      <span>Total Pembayaran</span>
      <span>${formatRupiah(pricing.total)}</span>
    </div>
  `;

  const cust = getCustomerAccount();
  if (cust) {
    const nameInput = document.querySelector('#checkout-name');
    const phoneInput = document.querySelector('#checkout-phone');
    if (nameInput && !nameInput.value.trim()) nameInput.value = cust.name;
    if (phoneInput && !phoneInput.value.trim()) phoneInput.value = cust.phone;
  }

  renderPaymentInstruction();
  updateWhatsAppLink();
  shoppingCart.classList.remove('active');
  checkoutModal.classList.add('open');
}

function updateWhatsAppLink() {
  const name = document.querySelector('#checkout-name').value.trim();
  const contact = document.querySelector('#checkout-phone').value.trim();
  const method = document.querySelector('#checkout-method').value;
  const note = document.querySelector('#checkout-note').value.trim();
  const paymentMethod = getSelectedPaymentMethod();
  document.querySelector('#whatsapp-order-btn').href = buildWhatsAppMessage(
    name,
    contact,
    method,
    note,
    '',
    paymentMethod
  );
}

function closeCheckoutModal() {
  checkoutModal.classList.remove('open');
}

// ==================================================
// [FITUR: INTERAKSI & EVENT LISTENER]
// Mengatur klik hamburger, search, keranjang, tombol simulasi promo, validasi form & scroll.
// ==================================================
const navbar = document.querySelector('#navbar');
const navbarNav = document.querySelector('#navbar-nav');
const searchForm = document.querySelector('#search-form');
const searchBox = document.querySelector('#search-box');
const shoppingCart = document.querySelector('#shopping-cart');
const backToTopBtn = document.querySelector('#back-to-top');

const hm = document.querySelector('#hamburger-menu');
const sb = document.querySelector('#search-button');
const sc = document.querySelector('#shopping-cart-button');
const dbBtn = document.querySelector('#orders-db-button');

document.querySelector('#toggle-promo-sim').onclick = () => {
  simulatePromo = !simulatePromo;
  updatePromoBannerUI();
  renderMenu();
  renderProducts();
  renderCart();
  showToast(
    simulatePromo
      ? 'Simulasi promo tanggal 11–12 aktif (Diskon 50%)'
      : 'Simulasi dimatikan — kembali ke tanggal normal',
    simulatePromo ? 'success' : 'default'
  );
};

hm.onclick = (e) => {
  navbarNav.classList.toggle('active');
  searchForm.classList.remove('active');
  shoppingCart.classList.remove('active');
  e.preventDefault();
};

sb.onclick = (e) => {
  searchForm.classList.toggle('active');
  navbarNav.classList.remove('active');
  shoppingCart.classList.remove('active');
  if (searchForm.classList.contains('active')) {
    searchBox.focus();
  }
  e.preventDefault();
};

sc.onclick = (e) => {
  shoppingCart.classList.toggle('active');
  navbarNav.classList.remove('active');
  searchForm.classList.remove('active');
  e.preventDefault();
};

dbBtn.onclick = (e) => {
  openOrdersDatabase();
  e.preventDefault();
};

document.querySelector('#close-cart').onclick = () => {
  shoppingCart.classList.remove('active');
};

document.querySelector('#search-clear').onclick = () => {
  searchBox.value = '';
  searchQuery = '';
  updateSearchStatus();
  renderMenu();
  renderProducts();
  searchBox.focus();
};

searchBox.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  updateSearchStatus();
  renderMenu();
  renderProducts();
});

searchBox.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && searchQuery.trim()) {
    document.querySelector('#menu').scrollIntoView({ behavior: 'smooth' });
    searchForm.classList.remove('active');
  }
});

// Category filter clicks
document.querySelector('#menu-filters').addEventListener('click', (e) => {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return;

  document.querySelectorAll('#menu-filters .filter-btn').forEach((b) =>
    b.classList.remove('active')
  );
  btn.classList.add('active');
  activeCategory = btn.dataset.category;
  renderMenu();
});

// Orders status filter clicks
document.querySelector('#orders-status-filters').addEventListener('click', (e) => {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return;

  document.querySelectorAll('#orders-status-filters .filter-btn').forEach((b) =>
    b.classList.remove('active')
  );
  btn.classList.add('active');
  activeOrderFilter = btn.dataset.orderStatus;
  renderOrdersDatabase();
});

// Global click delegation
document.addEventListener('click', (e) => {
  const addBtn = e.target.closest('[data-add-id]');
  if (addBtn) {
    addToCart(addBtn.dataset.addId, 1);
    return;
  }

  const detailBtn = e.target.closest('[data-detail-id]');
  if (detailBtn) {
    openProductDetail(detailBtn.dataset.detailId);
    return;
  }

  const plusBtn = e.target.closest('[data-qty-plus]');
  if (plusBtn) {
    updateCartQty(plusBtn.dataset.qtyPlus, 1);
    return;
  }

  const minusBtn = e.target.closest('[data-qty-minus]');
  if (minusBtn) {
    updateCartQty(minusBtn.dataset.qtyMinus, -1);
    return;
  }

  const removeBtn = e.target.closest('[data-remove-id]');
  if (removeBtn) {
    removeFromCart(removeBtn.dataset.removeId);
    return;
  }

  const copyBtn = e.target.closest('[data-copy-number]');
  if (copyBtn) {
    const number = copyBtn.dataset.copyNumber;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(number.replace(/-/g, ''));
    }
    showToast(`Nomor ${number} berhasil disalin!`, 'success');
    return;
  }

  const varBtn = e.target.closest('[data-var-id]');
  if (varBtn) {
    const id = varBtn.dataset.varId;
    const type = varBtn.dataset.varType;
    const val = varBtn.dataset.varVal;
    if (!itemVariants[id]) itemVariants[id] = { temp: 'Ice', sugar: 'Normal' };
    itemVariants[id][type] = val;
    renderMenu();
    return;
  }

  const printBtn = e.target.closest('[data-print-order]');
  if (printBtn) {
    const found = orders.find((o) => o.id === printBtn.dataset.printOrder);
    if (found) printOrderReceipt(found);
    return;
  }

  const delOrderBtn = e.target.closest('[data-delete-order]');
  if (delOrderBtn) {
    deleteOrder(delOrderBtn.dataset.deleteOrder);
    return;
  }

  if (!hm.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove('active');
  }
  if (!sb.contains(e.target) && !searchForm.contains(e.target)) {
    searchForm.classList.remove('active');
  }
  if (!sc.contains(e.target) && !shoppingCart.contains(e.target)) {
    shoppingCart.classList.remove('active');
  }
});

// Status change in Orders Database
document.addEventListener('change', (e) => {
  const select = e.target.closest('[data-status-order]');
  if (select) {
    updateOrderStatus(select.dataset.statusOrder, select.value);
    return;
  }

  if (e.target.matches('input[name="payment-method"]')) {
    renderPaymentInstruction();
    updateWhatsAppLink();
  }
});

// Modal close controls
document.querySelector('#close-detail-modal').onclick = closeProductDetail;
document.querySelector('#close-checkout-modal').onclick = closeCheckoutModal;
document.querySelector('#close-orders-modal').onclick = closeOrdersDatabase;
document.querySelector('#close-thankyou-modal').onclick = closeThankYouModal;
document.querySelector('#thankyou-done-btn').onclick = closeThankYouModal;
document.querySelector('#thankyou-view-orders-btn').onclick = () => {
  closeThankYouModal();
  openOrdersDatabase();
};
thankyouModal.addEventListener('click', (e) => {
  if (e.target === thankyouModal) closeThankYouModal();
});
document.querySelector('#copy-wifi-btn').onclick = () => {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(WIFI_ACCESS.password);
  }
  showToast(`Password Wi-Fi "${WIFI_ACCESS.password}" disalin!`, 'success');
};

itemDetailModal.addEventListener('click', (e) => {
  if (e.target === itemDetailModal) closeProductDetail();
});

checkoutModal.addEventListener('click', (e) => {
  if (e.target === checkoutModal) closeCheckoutModal();
});

ordersDbModal.addEventListener('click', (e) => {
  if (e.target === ordersDbModal) closeOrdersDatabase();
});

// Detail modal qty & add
document.querySelector('#modal-qty-minus').onclick = () => {
  if (modalQty > 1) {
    modalQty -= 1;
    document.querySelector('#modal-qty').textContent = modalQty;
  }
};

document.querySelector('#modal-qty-plus').onclick = () => {
  modalQty += 1;
  document.querySelector('#modal-qty').textContent = modalQty;
};

document.querySelector('#modal-add-to-cart').onclick = () => {
  if (!selectedProduct) return;
  addToCart(selectedProduct.id, modalQty);
  closeProductDetail();
};

// Cart buttons
document.querySelector('#checkout-btn').onclick = openCheckoutModal;

document.querySelector('#clear-cart-btn').onclick = () => {
  if (cart.length === 0) return;
  cart = [];
  saveJSON(CART_STORAGE_KEY, cart);
  renderCart();
  showToast('Keranjang dikosongkan');
};

// Orders DB toolbar buttons
document.querySelector('#refresh-orders-btn').onclick = async () => {
  await fetchOrdersFromDatabase();
  renderOrdersDatabase();
  showToast('Data pesanan diperbarui');
};

document.querySelector('#export-csv-btn').onclick = exportOrdersToCSV;
document.querySelector('#clear-orders-btn').onclick = clearAllOrders;

// Checkout form live WhatsApp link & submit -> save to Supabase / local
['#checkout-name', '#checkout-phone', '#checkout-method', '#checkout-note'].forEach(
  (selector) => {
    document.querySelector(selector).addEventListener('input', updateWhatsAppLink);
    document.querySelector(selector).addEventListener('change', updateWhatsAppLink);
  }
);

document.querySelector('#checkout-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const submitBtn = document.querySelector('#submit-checkout-btn');
  const customerName = document.querySelector('#checkout-name').value.trim();
  const contact = document.querySelector('#checkout-phone').value.trim();
  const serviceMethod = document.querySelector('#checkout-method').value;
  const paymentMethod = getSelectedPaymentMethod();
  const method = `${serviceMethod} • ${paymentMethod}`;
  const note = document.querySelector('#checkout-note').value.trim();

  if (!customerName) {
    showToast('Mohon masukkan nama pemesan terlebih dahulu', 'error');
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = 'Menyimpan...';

  try {
    const savedOrder = await saveOrderToDatabase({
      customerName,
      contact,
      method,
      note,
    });

    cart = [];
    saveJSON(CART_STORAGE_KEY, cart);
    renderCart();
    closeCheckoutModal();
    document.querySelector('#checkout-form').reset();

    showToast(
      `Pesanan ${savedOrder.id} berhasil dikonfirmasi!`,
      'success'
    );
    openThankYouModal(savedOrder);
  } catch (err) {
    showToast(err.message || 'Gagal menyimpan pesanan', 'error');
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Simpan & Konfirmasi';
  }
});


// Keyboard Escape support
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeProductDetail();
    closeCheckoutModal();
    closeOrdersDatabase();
    closeThankYouModal();
    shoppingCart.classList.remove('active');
    searchForm.classList.remove('active');
    navbarNav.classList.remove('active');
  }
});

// Scroll effects: sticky navbar, active section link, back-to-top
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar-nav a');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  navbar.classList.toggle('scrolled', scrollY > 40);
  backToTopBtn.classList.toggle('visible', scrollY > 420);

  let current = 'home';
  sections.forEach((sec) => {
    const top = sec.offsetTop - 160;
    if (scrollY >= top) {
      current = sec.getAttribute('id');
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
});

backToTopBtn.onclick = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

// Initial boot
initSupabase();
updatePromoBannerUI();
renderMenu();
renderProducts();
renderCart();
fetchOrdersFromDatabase();


// ==================================================
// [FITUR: DARK MODE] Simpan & terapkan tema gelap/terang
// ==================================================
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const icon = document.querySelector('#theme-icon');
  if (icon) {
    icon.setAttribute('data-feather', theme === 'dark' ? 'sun' : 'moon');
    feather.replace();
  }
}

const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || 'light';
applyTheme(savedTheme);

document.querySelector('#theme-toggle').onclick = (e) => {
  e.preventDefault();
  const current = document.documentElement.getAttribute('data-theme') || 'light';
  const next = current === 'dark' ? 'light' : 'dark';
  localStorage.setItem(THEME_STORAGE_KEY, next);
  applyTheme(next);
  showToast(next === 'dark' ? 'Dark mode aktif' : 'Light mode aktif');
};

// ==================================================
// [FITUR: CETAK STRUK / NOTA KASIR] Cetak atau simpan PDF
// ==================================================
function printOrderReceipt(order) {
  if (!order) return;
  const rows = (order.items || [])
    .map(
      (i) =>
        `<tr><td>${escapeHTML(i.name)} x${i.qty}</td><td style="text-align:right">${formatRupiah(
          i.subtotal
        )}</td></tr>`
    )
    .join('');

  const discountRow =
    order.discountAmount > 0
      ? `<tr><td>Diskon ${order.discountPercent}% (Promo 11–12)</td><td style="text-align:right">-${formatRupiah(
          order.discountAmount
        )}</td></tr>`
      : '';

  const win = window.open('', '_blank', 'width=420,height=640');
  if (!win) {
    showToast('Izinkan popup browser untuk mencetak struk', 'error');
    return;
  }

  win.document.write(`<!DOCTYPE html>
  <html lang="id"><head><meta charset="UTF-8" /><title>Struk ${escapeHTML(order.id)}</title>
  <style>
    body { font-family: monospace; max-width: 320px; margin: 20px auto; color: #1f1c19; }
    h2, p { text-align: center; margin: 4px 0; }
    hr { border: none; border-top: 1px dashed #888; margin: 10px 0; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; }
    td { padding: 3px 0; }
    .total { font-weight: bold; font-size: 15px; }
    .wifi { margin-top: 12px; padding: 8px; border: 1px dashed #444; text-align: center; font-size: 12px; }
  </style></head><body>
    <h2>KOPI BINGUNG</h2>
    <p>Kec. Proppo, Pamekasan</p>
    <hr />
    <p style="text-align:left">ID: ${escapeHTML(order.id)}<br/>
    Waktu: ${formatDateTime(order.createdAt)}<br/>
    Pemesan: ${escapeHTML(order.customerName)}<br/>
    Metode: ${escapeHTML(order.method)}<br/>
    Status: ${escapeHTML(order.status)}</p>
    <hr />
    <table>${rows}${discountRow}</table>
    <hr />
    <table><tr class="total"><td>TOTAL</td><td style="text-align:right">${formatRupiah(
      order.total
    )}</td></tr></table>
    <div class="wifi">
      <strong>WIFI GRATIS PELANGGAN</strong><br/>
      SSID: ${escapeHTML(WIFI_ACCESS.ssid)}<br/>
      Password: ${escapeHTML(WIFI_ACCESS.password)}
    </div>
    <p style="margin-top:14px">Terima kasih sudah berkunjung!<br/>Sampai jumpa kembali.</p>
    <script>window.onload = () => { window.print(); };<\/script>
  </body></html>`);
  win.document.close();
}

document.querySelector('#thankyou-print-btn').onclick = () => {
  printOrderReceipt(lastConfirmedOrder);
};

// ==================================================
// [FITUR: LACAK STATUS PESANAN] Cari berdasarkan ID KB-...
// ==================================================
document.querySelector('#track-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const queryId = document.querySelector('#track-order-input').value.trim().toUpperCase();
  const resultEl = document.querySelector('#track-result');

  if (!queryId) {
    showToast('Masukkan ID Pesanan terlebih dahulu', 'error');
    return;
  }

  resultEl.hidden = false;
  resultEl.innerHTML = `<p style="text-align:center;color:var(--text-muted)">Mencari pesanan <strong>${escapeHTML(
    queryId
  )}</strong>...</p>`;

  await fetchOrdersFromDatabase();
  const found = orders.find((o) => String(o.id).toUpperCase() === queryId);

  if (!found) {
    resultEl.innerHTML = `<div class="empty-state">Pesanan dengan ID <strong>${escapeHTML(
      queryId
    )}</strong> tidak ditemukan. Pastikan ID sesuai struk Anda.</div>`;
    return;
  }

  const isDone = found.status === 'Selesai';
  const isProc = found.status === 'Diproses' || isDone;
  const isCancelled = found.status === 'Dibatalkan';

  resultEl.innerHTML = `
    <div class="track-timeline">
      <div class="timeline-step done">1. Menunggu</div>
      <div class="timeline-step ${isProc && !isCancelled ? 'done' : ''}">2. Diproses</div>
      <div class="timeline-step ${isDone ? 'done' : ''}">${
        isCancelled ? 'Dibatalkan' : '3. Selesai'
      }</div>
    </div>
    <div class="track-detail-box">
      <p><strong>ID Pesanan:</strong> ${escapeHTML(found.id)} — <strong>${escapeHTML(
        found.status
      )}</strong></p>
      <p><strong>Pemesan:</strong> ${escapeHTML(found.customerName)}</p>
      <p><strong>Metode &amp; Pembayaran:</strong> ${escapeHTML(found.method)}</p>
      <p><strong>Total Bayar:</strong> ${formatRupiah(found.total)}</p>
    </div>
  `;
});

// ==================================================
// [FITUR: TESTIMONI & RATING PELANGGAN] Render & simpan ulasan
// ==================================================
function renderReviews() {
  const grid = document.querySelector('#reviews-grid');
  const avgEl = document.querySelector('#avg-rating-text');
  if (!grid) return;

  const avg =
    reviews.length > 0
      ? (reviews.reduce((s, r) => s + Number(r.rating), 0) / reviews.length).toFixed(1)
      : '5.0';
  if (avgEl) avgEl.textContent = `${avg} / 5 (${reviews.length} ulasan)`;

  grid.innerHTML = reviews
    .map(
      (r) => `
      <article class="review-card">
        <div class="review-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div>
        <p class="review-comment">"${escapeHTML(r.comment)}"</p>
        <div class="review-author">${escapeHTML(r.name)}</div>
        <div class="review-date">${escapeHTML(r.date)}</div>
      </article>
    `
    )
    .join('');
}

document.querySelector('#rating-picker').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-rate]');
  if (!btn) return;
  selectedReviewRating = Number(btn.dataset.rate);
  document.querySelectorAll('#rating-picker .rate-star').forEach((star) => {
    star.classList.toggle('active', Number(star.dataset.rate) <= selectedReviewRating);
  });
});

const REVIEWS_TABLE = 'reviews';

async function fetchReviewsFromDatabase() {
  if (!isSupabaseReady) {
    renderReviews();
    return;
  }
  try {
    const { data, error } = await supabaseClient
      .from(REVIEWS_TABLE)
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    if (data && data.length > 0) {
      reviews = data.map((row) => ({
        name: row.name,
        rating: Number(row.rating),
        comment: row.comment,
        date: (row.created_at || new Date().toISOString()).slice(0, 10),
      }));
      saveJSON(REVIEWS_STORAGE_KEY, reviews);
    }
  } catch (err) {
    console.warn('Supabase reviews fetch fallback ke lokal:', err);
  }
  renderReviews();
}

document.querySelector('#review-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.querySelector('#review-name').value.trim();
  const comment = document.querySelector('#review-comment').value.trim();
  if (!name || !comment) {
    showToast('Mohon isi nama dan komentar ulasan', 'error');
    return;
  }

  const newReview = {
    name,
    rating: selectedReviewRating,
    comment,
    date: new Date().toISOString().slice(0, 10),
  };

  if (isSupabaseReady) {
    try {
      const { error } = await supabaseClient.from(REVIEWS_TABLE).insert({
        name: newReview.name,
        rating: newReview.rating,
        comment: newReview.comment,
      });
      if (error) throw error;
    } catch (err) {
      console.error('Supabase insert review error:', err);
      showToast('Gagal kirim ke server, disimpan lokal sementara', 'error');
    }
  }

  reviews.unshift(newReview);
  saveJSON(REVIEWS_STORAGE_KEY, reviews);
  renderReviews();
  e.target.reset();
  selectedReviewRating = 5;
  document.querySelectorAll('#rating-picker .rate-star').forEach((s) => s.classList.add('active'));
  showToast('Terima kasih! Ulasan Anda sudah ditampilkan.', 'success');
});

renderReviews();
fetchReviewsFromDatabase();

// ==================================================
// [FITUR: AKUN PELANGGAN & LOGIN ADMIN]
// Mode pelanggan ringan (LocalStorage) + proteksi halaman Database Pesanan untuk Admin
// ==================================================
const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: '1234',
};
const CUSTOMER_ACCOUNT_KEY = 'kopi_bingung_customer_v1';
const ADMIN_SESSION_KEY = 'kopi_bingung_admin_v1';

const accountModal = document.querySelector('#account-modal');
let activeAccountTab = 'customer';

function isAdminLoggedIn() {
  return localStorage.getItem(ADMIN_SESSION_KEY) === 'true';
}

function getCustomerAccount() {
  return loadJSON(CUSTOMER_ACCOUNT_KEY, null);
}

function updateAccountUI() {
  const accBtn = document.querySelector('#account-button');
  const dbNavBtn = document.querySelector('#orders-db-button');
  const customer = getCustomerAccount();
  const adminOn = isAdminLoggedIn();

  if (accBtn) {
    accBtn.classList.toggle('account-active', Boolean(customer || adminOn));
    if (adminOn) {
      accBtn.title = 'Admin Aktif (Klik untuk kelola akun)';
    } else if (customer) {
      accBtn.title = `Pelanggan: ${customer.name}`;
    } else {
      accBtn.title = 'Akun (Pelanggan / Admin)';
    }
  }

  if (dbNavBtn) {
    dbNavBtn.title = adminOn
      ? 'Database Pesanan (Admin Aktif)'
      : 'Database Pesanan (Perlu Login Admin)';
  }

  // Isi otomatis nama ulasan jika pelanggan sudah masuk
  const revNameInput = document.querySelector('#review-name');
  if (revNameInput && customer && !revNameInput.value.trim()) {
    revNameInput.value = customer.name;
  }
}

function switchAccountTab(tab) {
  activeAccountTab = tab;
  document.querySelectorAll('.account-tab').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.accountTab === tab);
  });
  document.querySelector('#account-panel-customer').hidden = tab !== 'customer';
  document.querySelector('#account-panel-admin').hidden = tab !== 'admin';
  renderAccountModal();
}

function renderCustomerOrderHistory() {
  const listEl = document.querySelector('#customer-history-list');
  const customer = getCustomerAccount();
  if (!listEl || !customer) return;

  const custName = customer.name.toLowerCase();
  const custPhone = customer.phone.replace(/\D/g, '');

  const mine = orders.filter((o) => {
    const matchName = String(o.customerName || '').toLowerCase() === custName;
    const oPhone = String(o.contact || '').replace(/\D/g, '');
    const matchPhone = custPhone && oPhone && oPhone === custPhone;
    return matchName || matchPhone;
  });

  if (mine.length === 0) {
    listEl.innerHTML = `<div class="empty-state" style="padding:1.8rem 1rem;font-size:1.2rem">Belum ada riwayat pesanan atas nama <strong>${escapeHTML(customer.name)}</strong>.</div>`;
    return;
  }

  listEl.innerHTML = mine
    .map(
      (o) => `
      <div class="history-mini-card">
        <div class="history-mini-top">
          <strong>${escapeHTML(o.id)}</strong>
          <span class="status-pill status-${o.status.toLowerCase()}">${escapeHTML(o.status)}</span>
        </div>
        <p>${formatDateTime(o.createdAt)} • ${escapeHTML(o.method)}</p>
        <p><strong>Total: ${formatRupiah(o.total)}</strong></p>
      </div>
    `
    )
    .join('');
}

function renderAccountModal() {
  const customer = getCustomerAccount();
  const custForm = document.querySelector('#customer-login-form');
  const custProfile = document.querySelector('#customer-profile-view');
  if (customer) {
    custForm.hidden = true;
    custProfile.hidden = false;
    document.querySelector('#customer-profile-name').textContent = customer.name;
    document.querySelector('#customer-profile-phone').textContent = customer.phone;
    renderCustomerOrderHistory();
  } else {
    custForm.hidden = false;
    custProfile.hidden = true;
  }

  const adminOn = isAdminLoggedIn();
  const adminForm = document.querySelector('#admin-login-form');
  const adminProfile = document.querySelector('#admin-profile-view');
  adminForm.hidden = adminOn;
  adminProfile.hidden = !adminOn;
}

async function openAccountModal(tab = 'customer') {
  navbarNav.classList.remove('active');
  searchForm.classList.remove('active');
  shoppingCart.classList.remove('active');
  switchAccountTab(tab);
  accountModal.classList.add('open');
  if (getCustomerAccount()) {
    await fetchOrdersFromDatabase();
    renderCustomerOrderHistory();
  }
}

function closeAccountModal() {
  accountModal.classList.remove('open');
}

function logoutAdmin() {
  localStorage.removeItem(ADMIN_SESSION_KEY);
  if (!getCustomerAccount()) {
    window.location.replace('login.html');
    return;
  }
  closeOrdersDatabase();
  updateAccountUI();
  renderAccountModal();
  showToast('Berhasil keluar dari akun Admin');
}

// Event listeners akun
document.querySelector('#account-button').onclick = (e) => {
  e.preventDefault();
  openAccountModal(isAdminLoggedIn() ? 'admin' : 'customer');
};

document.querySelector('#close-account-modal').onclick = closeAccountModal;
accountModal.addEventListener('click', (e) => {
  if (e.target === accountModal) closeAccountModal();
});

document.querySelectorAll('.account-tab').forEach((btn) => {
  btn.addEventListener('click', () => switchAccountTab(btn.dataset.accountTab));
});

document.querySelector('#customer-login-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.querySelector('#customer-acc-name').value.trim();
  const phone = document.querySelector('#customer-acc-phone').value.trim();
  if (!name || !phone) {
    showToast('Mohon isi nama lengkap dan nomor HP', 'error');
    return;
  }
  saveJSON(CUSTOMER_ACCOUNT_KEY, { name, phone });
  updateAccountUI();
  await fetchOrdersFromDatabase();
  renderAccountModal();
  e.target.reset();
  showToast(`Selamat datang, ${name}!`, 'success');
  closeAccountModal();
});

document.querySelector('#customer-logout-btn').onclick = () => {
  localStorage.removeItem(CUSTOMER_ACCOUNT_KEY);
  if (!isAdminLoggedIn()) {
    window.location.replace('login.html');
    return;
  }
  updateAccountUI();
  renderAccountModal();
  showToast('Berhasil keluar dari akun pelanggan');
};

document.querySelector('#admin-login-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const user = document.querySelector('#admin-username').value.trim();
  const pass = document.querySelector('#admin-password').value;

  if (user === ADMIN_CREDENTIALS.username && pass === ADMIN_CREDENTIALS.password) {
    localStorage.setItem(ADMIN_SESSION_KEY, 'true');
    e.target.reset();
    updateAccountUI();
    renderAccountModal();
    showToast('Login Admin berhasil!', 'success');
    closeAccountModal();
    openOrdersDatabase();
  } else {
    showToast('Username atau password admin salah', 'error');
  }
});

document.querySelector('#admin-open-db-btn').onclick = () => {
  closeAccountModal();
  openOrdersDatabase();
};

document.querySelector('#admin-logout-btn').onclick = logoutAdmin;
document.querySelector('#orders-admin-logout-btn').onclick = logoutAdmin;

// Tutup modal akun dengan tombol Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeAccountModal();
  }
});

updateAccountUI();

// Redirect ke login.html ditangani di <head> index.html