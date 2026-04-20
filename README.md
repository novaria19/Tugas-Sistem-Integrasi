# KamiTrust - Enterprise CMS & Marketing Suite

Selamat datang di repositori **KamiTrust**! Proyek ini adalah sistem CRM (Customer Relationship Management) dan platform Pemasaran korporat yang dibangun menggunakan standar arsitektur *Enterprise* masa depan (*High Availability, Scalability, & Performance*).

## 🚀 Arsitektur Sistem

Proyek ini mengadopsi pendekatan *Microservices / Modular Monolith* berbasis *container* (Docker), yang menjamin stabilitas meski diterpa ribuan lalu lintas permintaan (TCP/HTTP) secara bersamaan:

- **Frontend:** Next.js (React) yang berfokus pada kecepatan muat (SSR/SSG).
- **Backend API:** NestJS (Node.js) diatur sebagai pengendali RESTful untuk 5 modul *Engine* inti.
- **Primary Database:** PostgreSQL (Master-Replica) untuk integritas *data pipeline* pemasaran dan perhitungan pendapatan afiliasi.
- **Cache & Message Broker:** Redis (BullMQ) untuk manajemen sesi, algoritma limitasi *rate*, serta antrean tugas *email blasts* berskala besar.
- **Reverse Proxy / Load Balancer:** Nginx dikonfigurasi dengan algoritma `least_conn` agar memori stabil selama penyebaran sistem (*Load Distribution*).

## 🏢 5 Fitur Modul Inti
1. **Pipeline & Manajemen Lead (CRM):** Sistem lacak interaksi prospek klien.
2. **Automated Email Campaigns:** Jalur kampanye yang tereksekusi tanpa menahan antarmuka berkat antrean asinkronus perantara (Redis).
3. **Analytics Dashboard:** Penjejak konversi dinamis.
4. **Landing Page Builder:** Fungsionalitas seret-dan-lepas (*drag-based canvas*) penyusunan UI promosi kilat.
5. **Afiliasi & Metrik Rujukan:** Pelacakan profit terintegrasi berbasis transparansi perhitungan *Referral*.

---

## ✨ Nilai *User-Friendly* (UX/UI Experience)

Kunci membedakan "Aplikasi Biasa" dengan "Produk *Enterprise* Premium" adalah antarmukanya. KamiTrust dirancang dengan empati yang tinggi terhadap penggunanya melalui prinsip *User-Friendly* berikut:

### 1. Hierarki Visual yang Jelas dan Menenangkan
Sistem tidak membombardir mata pengguna dengan layar dominan putih atau komponen kaku. Mengusung konsep **Dark-Mode Native** (tema gelap murni) berpadu nuansa warna aksen neon (Sapphire Blue & Amethyst Purple), seluruh rasio baca difokuskan agar *stakeholder* (B2B/Staf) tak cepat lelah ketika harus menatap layar analitik semalaman.

### 2. Estetika *Glassmorphism* (Bahan Kaca Interaktif)
Seluruh kartu metrik, palet kanvas, dan bingkai panel menggunakan properti visual "Bahan Kaca" (*Backdrop Blur*). Hal ini bukan sebatas kemewahan *(Gimmick)*, melainkan secara psikologis memberikan isyarat visual kepada pengguna akan letak informasi mana yang "timbul di atas permukaan", menciptakan tingkat persepsi kedalaman UI yang memandu mata secara alami tanpa usaha keras.

### 3. *Micro-Animations* & Indikator Arah yang Tegas
Aplikasi yang hebat terasa *hidup* saat disentuh.
- Mengarahkan *mouse* ke bilah kendali (Sidebar) akan memunculkan transisi iluminasi yang membimbing navigasi staf secara mulus.
- Berpindah antarmodul (CRM ke Pemasaran Email) terasa "Secepat Kedipan Mata" berkat logika arsitektur *Single Page Application* tanpa memuat ulang browser.
- Indikator pertumbuhan tabel/grafik bergerak progresif (*grow-up* animation) memberikan sensasi penghargaan psikologis ketika melihat profil target pemasaran (KPI) harian meningkat.

### 4. Zero-Clutter Layout (Tata Letak Bebas Pustaka Sulit)
Alih-alih menggunakan daftar tersembunyi (*Hamburger Menus*) yang memusingkan staf eksekutif, antarmuka KamiTrust dibangun persis di depan mata pengguna. Pencarian Prospek bisa diakses dari *Search Bar* global, Status Prospek dilabeli *Badge* tebal berkonsep layaknya rambu lalu lintas (*Hijau untuk Berkualitas, Merah untuk Gagal*).

---

## 🛠️ Panduan Memulai Cepat (Quick Start)

Karena dirancang dengan metode infrastruktur *Container-First*, sistem dapat dieksekusi tanpa konfigurasi silang yang rumit. Anda hanya membutuhkan **Docker**.

1. Klon repositori ini di perangkat produksi Anda.
2. Buka antarmuka Terminal (Command Line).
3. Eksekusi ekosistem penuh melalui:
   ```bash
   docker-compose up --build -d
   ```
4. Anda dapat langsung mengunjungi aplikasi lewat IP lokal utama `http://localhost:80`.

*Direkayasa untuk Performa, Dirancang untuk Kemudahan.*
