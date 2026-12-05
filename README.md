# MindMate 🌿
### Aplikasi Pemantauan Kesehatan Mental Mahasiswa Berbasis Web

MindMate merupakan aplikasi berbasis web yang dirancang untuk membantu mahasiswa memantau dan memahami kondisi kesehatan mental mereka, khususnya dalam menghadapi aktivitas akademik dan kehidupan sehari-hari.

Aplikasi ini menyediakan berbagai fitur untuk membantu mahasiswa mengenali pola emosional, memantau beban akademik, serta melakukan refleksi terhadap kondisi kesehatan mental melalui self-assessment dan pencatatan suasana hati.

MindMate bertujuan untuk meningkatkan kesadaran mahasiswa terhadap pentingnya menjaga kesehatan mental melalui platform yang sederhana, interaktif, dan mudah digunakan.

---

## ✨ Fitur Utama

### 1. Dashboard
Menampilkan ringkasan kondisi pengguna, seperti catatan suasana hati, aktivitas akademik, dan akses cepat menuju fitur aplikasi.

### 2. Self-Assessment
Memungkinkan pengguna melakukan refleksi terhadap kondisi emosional dan tekanan akademik melalui serangkaian pertanyaan. Sistem menghitung skor berdasarkan jawaban pengguna dan menyimpan hasil assessment sebagai riwayat.

### 3. Mood Tracker
Membantu pengguna mencatat suasana hati sehari-hari serta mengamati perubahan pola emosional dari waktu ke waktu.

### 4. Academic Workload
Membantu pengguna mengelola tugas akademik, memantau tenggat waktu, dan mencatat beban kegiatan perkuliahan.

### 5. Stress Radar
Menyajikan gambaran visual mengenai faktor-faktor yang berpotensi memengaruhi tingkat stres berdasarkan data pengguna.

### 6. Mental Health Journey
Menampilkan perjalanan kesehatan mental pengguna melalui visualisasi data mood dan riwayat Self-Assessment. Pengguna dapat melihat kembali hasil refleksi yang pernah dilakukan.

### 7. Early Warning
Memberikan informasi atau peringatan berdasarkan pola data yang tercatat agar pengguna lebih memperhatikan kondisi kesehatan mentalnya.

### 8. Articles & Tips
Menyediakan informasi edukatif dan tips praktis seputar kesehatan mental serta kesejahteraan mahasiswa.

### 9. Counseling Service
Menyediakan tampilan antarmuka terkait layanan konseling sebagai bagian dari prototype aplikasi. Fitur ini belum terhubung dengan konselor profesional.

### 10. Notification System
Menyediakan notifikasi internal untuk memberikan informasi dan pengingat kepada pengguna.

Fitur ini mendukung:
- Menampilkan daftar notifikasi.
- Menampilkan jumlah notifikasi yang belum dibaca.
- Menandai notifikasi sebagai sudah dibaca.
- Menandai seluruh notifikasi sebagai sudah dibaca.
- Menghapus notifikasi.
- Menyimpan riwayat notifikasi menggunakan Local Storage.

### 11. Daily Reminder
Menghasilkan pengingat harian secara otomatis ketika pengguna membuka aplikasi. Sistem memeriksa tanggal untuk mencegah munculnya notifikasi yang sama lebih dari satu kali dalam sehari.

### 12. Profile & Settings
Memungkinkan pengguna mengelola informasi profil dan preferensi aplikasi, termasuk pengaturan tampilan yang tersedia.

---

## 🛠️ Teknologi yang Digunakan

MindMate dikembangkan menggunakan beberapa teknologi berikut:

- **HTML5** — Membangun struktur halaman aplikasi.
- **CSS3** — Mengatur tampilan, desain, dan layout aplikasi.
- **JavaScript** — Mengelola logika dan interaksi aplikasi.
- **Chart.js** — Menampilkan visualisasi data dalam bentuk grafik.
- **Local Storage** — Menyimpan data pengguna secara lokal pada browser.

---

## 📂 Struktur Project

Project MindMate disusun menggunakan file HTML, CSS, dan JavaScript yang saling terhubung.

```text
Website-MindMate/
│
├── assets/
│   └── logo.png
│
├── css/
│   ├── articles.css
│   ├── assessment.css
│   ├── counseling.css
│   ├── journey.css
│   ├── mood-tracker.css
│   ├── profile.css
│   ├── settings.css
│   ├── stress-radar.css
│   └── workload.css
│
├── js/
│   ├── articles.js
│   ├── assessment.js
│   ├── counseling.js
│   ├── journey.js
│   ├── mood-tracker.js
│   ├── notif.js
│   ├── profile.js
│   ├── settings.js
│   ├── stress-radar.js
│   └── workload.js
│
├── pages/
│   ├── articles.html
│   ├── assessment.html
│   ├── counseling.html
│   ├── journey.html
│   ├── mood-tracker.html
│   ├── profile.html
│   ├── settings.html
│   ├── stress-radar.html
│   └── workload.html
│
├── index.html
├── script.js
├── style.css
└── README.md
```

### Keterangan Struktur Folder

- `assets/` — Menyimpan aset visual aplikasi, seperti logo.
- `css/` — Menyimpan stylesheet untuk masing-masing halaman.
- `js/` — Menyimpan JavaScript untuk mengatur fungsionalitas setiap fitur.
- `pages/` — Menyimpan halaman HTML selain halaman utama.
- `index.html` — Halaman utama aplikasi.
- `script.js` — Mengatur interaksi dan fungsionalitas utama aplikasi.
- `style.css` — Mengatur styling utama aplikasi.
- `README.md` — Dokumentasi project MindMate.

---

## 🚀 Cara Menjalankan Project

Untuk menjalankan MindMate secara lokal, ikuti langkah-langkah berikut.

### Persyaratan

- Visual Studio Code.
- Ekstensi Live Server.
- Web browser.

### Instalasi

1. Clone repository:

   ```bash
   git clone https://github.com/BlackLillyy/Website-MindMate.git
   ```

2. Masuk ke direktori project:

   ```bash
   cd Website-MindMate
   ```

3. Buka folder project menggunakan Visual Studio Code.

4. Buka file `index.html`.

5. Jalankan aplikasi menggunakan ekstensi Live Server.

6. Aplikasi akan terbuka secara otomatis melalui browser.

---

## 💾 Penyimpanan Data

MindMate menggunakan **Local Storage** sebagai media penyimpanan data pada browser.

Dengan Local Storage, data tertentu dapat tetap tersimpan meskipun halaman aplikasi dimuat ulang.

Data yang disimpan meliputi:

- Informasi profil pengguna.
- Preferensi aplikasi.
- Riwayat Mood Tracker.
- Riwayat Self-Assessment.
- Data tugas akademik.
- Riwayat notifikasi.
- Status Daily Reminder.

Hasil Self-Assessment disimpan sebagai riwayat dan dapat ditampilkan kembali melalui halaman Mental Health Journey.

Karena menggunakan Local Storage, data hanya tersimpan pada browser dan perangkat yang digunakan. Data belum dapat disinkronkan secara otomatis ke perangkat lain.

---

## 🔔 Sistem Notifikasi

MindMate memiliki sistem notifikasi internal untuk memberikan pengingat dan informasi kepada pengguna.

Sistem ini memiliki beberapa kemampuan, yaitu:

- Menampilkan notifikasi melalui dropdown pada aplikasi.
- Menampilkan jumlah notifikasi yang belum dibaca.
- Menandai notifikasi sebagai sudah dibaca.
- Menandai seluruh notifikasi sebagai sudah dibaca.
- Menghapus notifikasi.
- Menyimpan riwayat notifikasi menggunakan Local Storage.
- Membuat Daily Reminder secara otomatis ketika aplikasi dibuka.

**Catatan:** Daily Reminder hanya berjalan ketika pengguna membuka aplikasi. Sistem belum mendukung notifikasi otomatis ketika website dalam keadaan tertutup atau push notification.

---

## ⚠️ Batasan Sistem

MindMate saat ini masih berada pada tahap prototype berbasis front-end. Oleh karena itu, terdapat beberapa batasan sistem:

- Belum menggunakan backend dan database.
- Belum memiliki sistem autentikasi pengguna yang terintegrasi.
- Penyimpanan data masih menggunakan Local Storage.
- Data belum dapat disinkronkan antarperangkat.
- Hasil Self-Assessment digunakan sebagai sarana refleksi pribadi, bukan diagnosis klinis.
- Stress Radar dan Early Warning memberikan informasi berdasarkan data aplikasi, bukan hasil pemeriksaan profesional.
- Counseling Service masih berupa prototype dan belum menyediakan akses langsung kepada konselor profesional.
- Sistem notifikasi masih terbatas pada notifikasi internal aplikasi.

MindMate tidak ditujukan untuk menggantikan layanan kesehatan mental profesional maupun konsultasi medis.

---

## 🔮 Pengembangan Selanjutnya

Beberapa pengembangan yang berpotensi dilakukan pada versi berikutnya meliputi:

- Integrasi backend dan database.
- Pengembangan pengelolaan dan sinkronisasi data.
- Pengembangan laporan kesehatan mental yang lebih komprehensif.
- Integrasi dengan layanan konseling profesional.
- Peningkatan fungsionalitas sistem notifikasi.
- Peningkatan keamanan dan privasi data pengguna.

---

## 👩‍💻 Pengembang

**Alhayu Navisa Nuha**

Project ini dikembangkan sebagai aplikasi berbasis web yang berfokus pada pemantauan kesehatan mental mahasiswa.

GitHub: [@BlackLillyy](https://github.com/BlackLillyy)

---

## 📄 Lisensi

Project ini dikembangkan untuk keperluan pembelajaran dan akademik.