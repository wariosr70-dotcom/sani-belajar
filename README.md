# 🧠 Sani Belajar - Aplikasi Asisten Pembelajaran

Aplikasi web progresif (PWA) yang dapat diinstal di **Android 5+**, iOS, dan Desktop untuk membantu siswa menganalisis soal, berlatih pola angka, dan memahami logika dengan mudah.

## ✨ Fitur Utama

### 🔍 Analisis Soal
- Deteksi otomatis jenis soal (Pola Angka, Logika, Matematika, Umum)
- Analisis detail dengan penjelasan langkah demi langkah
- Perhitungan otomatis untuk deret aritmatika dan geometri
- Saran dan tips untuk setiap jenis soal

### 🎲 Latihan Soal
- 8+ soal latihan siap pakai
- Soal diambil secara acak
- Jawaban dengan penjelasan lengkap
- Progress tersimpan otomatis

### 🪟 Mode Mengambang (Floating Window)
- Jalankan aplikasi dalam jendela kecil
- Seret ke mana saja di layar Android
- Kompatibel dengan Android 5+
- Preferensi tersimpan otomatis

### 📱 Fitur Mobile Lanjutan
- **Responsif**: Bekerja di Android 5+, tablet, desktop
- **Offline**: Berfungsi tanpa koneksi internet (PWA)
- **Installable**: Install langsung dari browser
- **Native-like**: Interface seperti aplikasi asli Android
- **Touch Optimized**: Dioptimalkan untuk sentuhan
- **Lightweight**: Ukuran kecil (~100 KB)

## 📋 Kompatibilitas

| Platform | Browser | Versi Minimum | Status |
|----------|---------|----------------|--------|
| Android | Chrome | 5.0 | ✅ Supported |
| Android | Samsung Internet | 5.0 | ✅ Supported |
| Android | Firefox | 5.0 | ✅ Supported |
| iOS | Safari | 11.3 | ✅ Supported |
| Windows | Chrome/Edge | 5.0 | ✅ Supported |
| Mac | Safari/Chrome | 5.0 | ✅ Supported |

## 🚀 Cara Menggunakan

### Install di Android 5+

#### Metode 1: Tombol Install (Recommended)
1. Buka di Chrome atau Samsung Internet
2. Tunggu tombol **⬇️** muncul di header
3. Tap tombol install
4. Konfirmasi instalasi
5. Aplikasi akan muncul di launcher

#### Metode 2: Manual (Semua Browser)
1. Buka di browser Android
2. Menu (3 titik) → **Tambahkan ke layar utama** atau **Install app**
3. Confirm instalasi

#### Metode 3: Bookmark (Android 5-6 yang tidak support PWA)
1. Buka di browser
2. Bookmark halaman
3. Edit bookmark → Pilih "Buka di layar penuh"

### Install di iOS

1. Buka di **Safari** (penting: Safari saja)
2. Tap **Share** (panah ke atas)
3. Scroll ke bawah → **Add to Home Screen**
4. Nama: `Sani Belajar`
5. Tap **Add**

### Install di Desktop (Windows/Mac/Linux)

#### Chrome / Edge
1. Buka situs di Chrome atau Edge
2. Klik ikon install di address bar
3. Klik **Install**
4. Aplikasi terbuka dalam window terpisah

## 🎲 Mode Mengambang (Android)

### Cara Mengaktifkan
1. Buka aplikasi
2. Klik tombol **↗️** (Floating)
3. Tombol berubah menjadi **⬅️** (kembali normal)

### Cara Menggunakan
- **Seret**: Tarik header untuk memindahkan window
- **Ubah ukuran**: Tap & hold, seret pinggir (jika support)
- **Kembali normal**: Klik **⬅️** atau klik 2x header

## 📁 Struktur File

```
sani-belajar/
├── index.html      # Aplikasi utama (single file)
├── manifest.json   # Konfigurasi PWA
├── sw.js           # Service Worker (offline support)
├── README.md       # Dokumentasi
└── INSTALL.md      # Panduan instalasi detail
```

## 🛠️ Teknologi

- **HTML5** - Struktur responsif
- **CSS3** - Design modern dengan gradient
- **JavaScript Vanilla** - Kompatibel Android 5+
- **PWA** - Progressive Web App
- **Service Worker** - Offline & caching
- **LocalStorage** - Simpan preferensi

## 📚 Soal Latihan Bawaan

| No | Soal | Jawaban | Tipe |
|----|------|---------|------|
| 1 | 2, 4, 8, 16, ... | 32 | Geometri |
| 2 | 1, 3, 6, 10, ... | 15 | Segitiga |
| 3 | 5, 10, 20, 40, ... | 80 | Geometri |
| 4 | 1, 1, 2, 3, 5, 8, ... | 13 | Fibonacci |
| 5 | 100, 81, 64, 49, ... | 36 | Kuadrat |
| 6 | Jika A→B, B→C, maka A→? | C | Logika |
| 7 | Senin + 10 hari = ? | Kamis | Aritmatika |
| 8 | 3, 6, 11, 18, 27, ... | 38 | Kuadratik |

## 🔧 Development

### Setup Lokal

```bash
# Clone repository
git clone https://github.com/wariosr70-dotcom/sani-belajar.git
cd sani-belajar

# Jalankan server lokal
# Python 3
python -m http.server 8000

# Atau Node.js
npx http-server -p 8000

# Akses: http://localhost:8000
```

### Testing PWA

1. Buka DevTools (F12)
2. Tab **Application** → **Service Workers**
3. Centang **Offline**
4. Refresh halaman
5. Aplikasi harus tetap berfungsi

## 📦 Deploy

### GitHub Pages (Gratis)

1. Push ke GitHub:
```bash
git push origin main
```

2. Settings → Pages → Branch: `main`
3. Akses: `https://username.github.io/sani-belajar`

### Netlify (Gratis)

1. Connect repository
2. Build command: (kosong)
3. Publish directory: `./` (root)
4. Deploy!

### Vercel (Gratis)

1. Import repository
2. Framework: `Other`
3. Deploy!

## 🐛 Troubleshooting

| Masalah | Solusi |
|---------|--------|
| Tombol install tidak muncul | Clear cache (Ctrl+Shift+Del), reload |
| Service Worker error | DevTools → Application → Clear storage |
| Aplikasi crash | Uninstall & install ulang |
| Floating window tidak muncul | Update browser ke versi terbaru |
| Offline tidak bekerja | Cek manifest.json & sw.js tersedia |

## 📄 Lisensi

MIT License - Bebas digunakan dan dimodifikasi

## 👨‍💻 Author

Dibuat oleh **wariosr70-dotcom** untuk membantu siswa belajar lebih efektif.

## 🤝 Kontribusi

Jika ada saran atau bug, silakan buat issue atau pull request di GitHub.

---

**Selamat Belajar! 🎓**
