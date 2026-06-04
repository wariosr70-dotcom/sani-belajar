# 📦 Panduan Instalasi Sani Belajar

## 🔗 Akses Online

**Link Aplikasi:** https://wariosr70-dotcom.github.io/sani-belajar

Buka link di atas dengan browser Android 5+, iOS, atau Desktop Anda.

---

## 🤖 Install di Android 5+

### Metode 1: PWA Install (Recommended untuk Android 7+)

**Chrome / Samsung Internet**
1. Buka aplikasi di browser
2. Tunggu hingga tombol **⬇️** (Download) muncul di header
3. **Tap tombol ⬇️**
4. Tap **"Install"** di dialog yang muncul
5. Aplikasi akan ditambahkan ke launcher Android
6. Buka dari app drawer seperti aplikasi normal

**Firefox**
1. Buka aplikasi di Firefox
2. Menu (3 titik) → **"Tambah ke layar utama"**
3. Pilih "Aplikasi web"  
4. Confirm

### Metode 2: Add to Home Screen (Android 5-6)

1. Buka di Chrome/Samsung Internet
2. Menu (⋯) → **"Tambahkan ke layar utama"** / **"Install app"**
3. Berikan nama: `Sani Belajar`
4. Tap **"Tambah"**
5. Icon akan muncul di home screen

### Metode 3: Bookmark Layar Penuh (Fallback)

Jika metode di atas tidak tersedia:

1. Buka aplikasi
2. Menu → **"Bookmark"** / **"Tambah bookmark"**
3. Nama: `Sani Belajar`
4. Tap & hold bookmark → **"Edit"** → **"Buka di layar penuh"**
5. Bookmark akan seperti aplikasi

---

## 🍎 Install di iOS / iPadOS

**Perlu menggunakan Safari (sangat penting!)**

1. Buka **Safari**
2. Kunjungi: https://wariosr70-dotcom.github.io/sani-belajar
3. Tap tombol **Share** (panah ke atas dari bawah)
4. Scroll ke bawah → Tap **"Add to Home Screen"**
5. Nama: `Sani Belajar` (bisa disesuaikan)
6. Tap **"Add"** di pojok kanan atas
7. Icon akan muncul di home screen

**Catatan:**
- Chrome/Firefox di iOS tidak support PWA install
- Harus menggunakan Safari
- iOS 11.3+ required

---

## 💻 Install di Desktop (Windows / Mac / Linux)

### Google Chrome

1. Buka https://wariosr70-dotcom.github.io/sani-belajar
2. Klik **ikon install** di address bar (sebelah favorit)
3. Klik **"Install"**
4. Aplikasi akan membuka dalam window terpisah
5. Shortcut dibuat di desktop (Windows) atau Applications (Mac)

### Microsoft Edge

1. Buka aplikasi di Edge
2. Klik **ikon install** di address bar
3. Klik **"Install"**
4. Proses sama seperti Chrome

### Firefox

Firefox belum fully support PWA install. Gunakan:
- Bookmark layar penuh (Ctrl+D)
- Atau gunakan Chrome/Edge

---

## 🔌 Penggunaan Offline

### Aktivasi Offline

1. **Buka aplikasi sekali dengan koneksi internet**
   - Service Worker akan cache semua file
   - Indikator di DevTools (F12) → Application → Service Workers

2. **Setelah cache, aplikasi berfungsi tanpa internet**
   - Nyalakan mode airplane
   - Matikan WiFi & data
   - Aplikasi tetap berjalan normal

### Cek Status Offline

**DevTools (Chrome/Edge):**
1. Buka DevTools (F12)
2. Tab: **Application**
3. Bagian: **Service Workers**
4. Jika status hijau "running" = aktif
5. Centang **"Offline"** untuk test

---

## 🪟 Mode Mengambang (Android)

### Mengaktifkan

1. Buka aplikasi Sani Belajar
2. Klik tombol **↗️** di header kanan
3. Aplikasi akan mengecil jadi window kecil
4. Tombol berubah jadi **⬅️**

### Menggunakan

- **Seret**: Pegang header → seret ke posisi lain
- **Pindah**: Seret ke sisi layar untuk dock
- **Kembali normal**: Klik **⬅️** di header
- **Preferensi**: Otomatis tersimpan

---

## 🐛 Troubleshooting

### Tombol Install Tidak Muncul

**Penyebab:**
- PWA belum fully loaded
- Browser tidak support (gunakan Chrome/Edge/Samsung Internet)
- Android 5-6 mungkin tidak menampilkan tombol

**Solusi:**
1. Gunakan Chrome terbaru
2. Clear browser cache (Settings → Clear data)
3. Reload halaman (Ctrl+R atau Cmd+R)
4. Coba metode "Add to Home Screen" alternatif

### Service Worker Error / Not Working

**Clear Service Worker:**

1. Buka DevTools (F12)
2. Tab: Application
3. Service Workers
4. Klik "Unregister" di Sani Belajar
5. Caches Storage → Delete semua cache
6. Reload halaman (Ctrl+Shift+R) hard refresh

### Aplikasi Crash / Blank Screen

1. **Uninstall aplikasi**
   - Android: Settings → Apps → Sani Belajar → Uninstall
   - iOS: Tap & hold icon → Remove App → Delete App

2. **Clear cache**
   - Android: Settings → Apps → "Sani Belajar" (jika ada) → Clear Cache
   - iOS: Settings → Safari → Clear History & Website Data

3. **Install ulang**
   - Buka browser → https://wariosr70-dotcom.github.io/sani-belajar
   - Install ulang sesuai metode di atas

### Floating Window Tidak Muncul

1. Update browser ke versi terbaru
2. Clear browser cache
3. Gunakan Chrome atau Samsung Internet (support terbaik)
4. Android 5+ minimum

### Icon Tidak Muncul / Berubah-ubah

- Icon menggunakan SVG & emoji yang universal
- Jika tidak muncul, adalah masalah cache browser
- Clear cache & install ulang

### Tidak Bisa Install di iPhone

**Kemungkinan penyebab:**
1. Tidak menggunakan Safari (gunakan Safari, bukan Chrome)
2. iOS < 11.3 (upgrade iOS Anda)
3. Halaman tidak fully loaded

**Solusi:**
1. Tutup Safari sepenuhnya (Swipe up dari bawah)
2. Buka Safari lagi
3. Buka: https://wariosr70-dotcom.github.io/sani-belajar
4. Tunggu fully load
5. Share → Add to Home Screen

---

## 📊 Ukuran & Penggunaan

- **Ukuran aplikasi**: ~100 KB (setelah cache)
- **Storage offline**: ~200 KB per device
- **Ram usage**: Minimal (~20-30 MB)
- **Update**: Otomatis saat membuka (jika ada koneksi)

---

## ✅ Checklist Install Berhasil

- [x] Icon aplikasi muncul di launcher / home screen
- [x] Buka dari launcher seperti app normal
- [x] Tidak menunjukkan address bar & browser UI
- [x] Offline mode berfungsi (DevTools: offline mode)
- [x] Soal analisis & latihan bekerja normal
- [x] Mode floating bisa diaktifkan (Android)

---

## 📞 Support

Jika masalah tidak teratasi:

1. **Check DevTools Console** (F12 → Console)
   - Catat error message
   - Screenshot untuk reference

2. **Coba di browser berbeda**
   - Chrome vs Samsung Internet vs Firefox
   - Ini membantu isolasi masalah

3. **Update browser**
   - Play Store (Android) / App Store (iOS)
   - Cek versi di Settings

4. **Buat issue di GitHub**
   - https://github.com/wariosr70-dotcom/sani-belajar/issues
   - Sertakan detail error & device Anda

---

**Selamat menggunakan Sani Belajar! 🎓**
