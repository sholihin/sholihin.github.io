# Portfolio GitHub Pages — Bug Fixer

Halaman portofolio statis untuk dipasang **gratis** di GitHub Pages:

- **English:** `https://sholihin.github.io` (template editorial, hangat — untuk pasar internasional)
- **Bahasa Indonesia:** `https://sholihin.github.io/id/` (template "bengkel kode", gelap — untuk klien lokal & biar kamu gampang membaca isinya)

Tanpa server, tanpa database, tanpa framework, tanpa CDN, tanpa Google Fonts,
tanpa analytics. Semua file ada di folder ini. Biaya: **Rp0**.

---

## 1. Yang wajib diganti dulu (2 menit)

Buka `assets/js/config.js`, isi:

| Field | Isi |
|---|---|
| `name` | Nama kamu (default: `Sholihin`) |
| `email` | Sudah diisi `mohamad.sholihin.it@gmail.com` — ganti kalau mau pakai alamat lain |
| `whatsapp` | Opsional. Format internasional tanpa `+`, mis. `6281234567890`. Kalau kosong, tombol WhatsApp otomatis disembunyikan |
| `linkedin` | Opsional. Kosongkan kalau belum ada |
| `github` | Sudah diisi `https://github.com/sholihin` — kosongkan `""` kalau tidak mau ditampilkan |

Link `mailto:` sudah otomatis membawa subjek + kerangka pesan ("What I need fixed…"),
jadi klien cuma perlu mengisi. Tombol **Copy email address** menyalin alamat email.

> Di `index.html` dan `id/index.html` masing-masing ada 6 link email cadangan (`mailto:mohamad.sholihin.it@gmail.com...`)
> untuk pengunjung yang mematikan JavaScript. Kalau nanti kamu mengganti email, ganti juga alamat itu
> (cari `mohamad.sholihin.it@gmail.com` di kedua file). Kalau JavaScript aktif, link selalu diambil dari
> `config.js`; link WhatsApp/LinkedIn/GitHub yang kosong otomatis disembunyikan di kedua versi.

> Setelah repo sudah di GitHub dan file diubah, jangan lupa commit/upload ulang.

---

## 2. Publish ke GitHub Pages

### Opsi A — lewat browser (tanpa git)

1. Daftar/masuk GitHub (gratis). Username yang dipilih akan jadi alamat situs.
2. Buat repository baru bernama **persis** `sholihin.github.io` (Public).
   Username GitHub-mu `sholihin`, jadi alamatnya jadi `https://sholihin.github.io`.
   (Kalau nama repo lain, alamatnya jadi `https://sholihin.github.io/<nama-repo>/` dan tetap gratis.)
3. Di repo: **Add file → Upload files**. Drag **`index.html`**, folder **`assets`**, dan folder **`id`** (beserta seluruh isinya) ke root repo, lalu **Commit changes**.
   - Penting: `index.html` harus di root repo, bukan di dalam folder `portfolio/`. Folder `id/` jadi alamat `/id/`.
4. **Settings → Pages → Build and deployment**:
   - Source: `Deploy from a branch`
   - Branch: `main`, folder `/ (root)` → **Save**
5. Tunggu 1–3 menit, buka `https://sholihin.github.io`.
   Kalau masih 404, tunggu sebentar lalu refresh; cek Actions tab kalau perlu.

### Opsi B — lewat terminal (git)

```bash
cd "/home/mohamad/Documents/Default Project/portfolio"
git init -b main
git add .
git commit -m "Portfolio: bug fixer"
git remote add origin https://github.com/sholihin/sholihin.github.io.git
git push -u origin main
```

Lalu selesaikan langkah Settings → Pages seperti Opsi A. (Login GitHub diperlukan saat push;
tidak ada yang di-push otomatis dari sini.)

---

## 3. Cek setelah online

- Buka di HP juga — tampilan mobile sudah diuji di lebar 390px dan 320px.
- Klik semua tombol: email (harus terbuka aplikasi email dengan kerangka pesan), WhatsApp (kalau diisi), LinkedIn/GitHub (kalau diisi), Copy email.
- Tambahkan URL-nya di profil LinkedIn, bio, dan portofolio Upwork/Freelancer/Fiverr.
- Pastikan email di `config.js` benar. Ini kesalahan paling gampang terjadi sebelum publish.

---

## 4. Bagian case study (masih dikomentari)

Di `index.html`, blok `<section id="case-studies">` sengaja **dikomentari** (`<!-- ... -->`)
karena demo repo #1 (Laravel, F1-1) dan #2 (Node.js, F1-4) belum dibuat. Halaman belum
mengklaim case study yang belum ada — ini disengaja, jangan pasang angka karangan.

Setelah kedua demo selesai dan angkanya nyata:

1. Buka komentar blok `case-studies` di `index.html`, ganti angka contoh (3.2s → 0.2s, dll.)
   dengan hasil ukur kamu, dan ganti `USERNAME/REPO-1` / `USERNAME/REPO-2` dengan repo asli.
2. Tambahkan link `Case studies` di `<nav class="site-nav">` dan di footer.
3. Commit/upload ulang.

Section "What I fix", "How I work" (contoh handover), dan tiket contoh di hero aman dipakai
sekarang: tiket diberi label **"Example ticket"** dan **"Examples, not client work"**.

---

## 5. Preview di komputer sendiri

```bash
cd "/home/mohamad/Documents/Default Project/portfolio"
python3 -m http.server 8790 --bind 127.0.0.1
# buka http://127.0.0.1:8790
```

File statis juga bisa dibuka langsung dengan klik dua kali `index.html`.

---

## 6. Cara update nanti

- **Lewat browser:** buka file di repo GitHub → ikon pensil (Edit) → ganti isinya → Commit.
  Untuk upload ulang file baru: Add file → Upload files (file lama akan ditimpa).
- **Lewat git:** edit file di folder ini → `git add . && git commit -m "update" && git push`.

Tidak perlu build, tidak ada `npm install`.

---

## 7. Dua versi: English & Bahasa Indonesia

| | English (`/`) | Bahasa Indonesia (`/id/`) |
|---|---|---|
| Template | Editorial hangat (kertas krem, aksen amber), tiket contoh berputar | "Bengkel kode" gelap (navy, aksen lime), papan servis statis, terminal ringkasan |
| Untuk | Klien internasional (Freelancer/Fiverr/Contra/Upwork) | Klien lokal & kamu sendiri supaya paham isinya |
| Bahasa | Inggris sederhana + 1 catatan lokal | Indonesia santai-profesional |
| Isi | Sama: 6 jenis bug, cara kerja, tentang & stack, harga, FAQ, kontak | Sama, diterjemahkan + disesuaikan |
| File | `index.html`, `assets/css/style.css`, `assets/js/main.js` | `id/index.html`, `id/style.css`, `id/app.js` |

- Kedua versi memakai **satu sumber data**: `assets/js/config.js` (nama, email, WhatsApp, LinkedIn, GitHub).
  Ganti di situ, kedua halaman ikut berubah.
- Di footer masing-masing ada link ke versi satunya (`Bahasa Indonesia` ↔ `English version`).
- Email di halaman `/id/` memakai subjek **"Lapor bug"** dan kerangka pesan Bahasa Indonesia.
- Harga & janji di kedua versi sama — kalau mengubah salah satu, samakan yang lain.
- Halaman `/id/` juga belum menampilkan case study (sama seperti versi English) sampai demo repo F1-1/F1-4 nyata.

## 8. Isi halaman (bahasa Inggris sederhana)

| Bagian | Isi |
|---|---|
| Hero | Headline + 3 tiket contoh (slow page / memory leak / 500 error) yang berputar otomatis |
| Quick facts | Lokasi & zona waktu, first reply, fixed price, handover 5 baris |
| 01 What I fix | 6 jenis masalah: N+1/lambat, 500/crash, Node.js/memory leak, MySQL, webhook/integrasi, Vue/JS |
| 02 How I work | 4 langkah + contoh ringkasan 5 baris yang dikirim ke klien |
| 03 About & stack | Singkat, jujur ("fokus benerin, bukan bikin fitur baru") + daftar stack |
| 04 Pricing | Mulai $95 fixed / $25–30 per jam / audit mulai $150 + retainer $300/bln; catatan klien Indonesia (Rp300–750 ribu) |
| 05 FAQ | 6 pertanyaan yang biasanya ditanya klien |
| 06 Contact | Tombol email, copy email, WhatsApp (opsional) + daftar 3 hal yang perlu dikirim |

Halaman berbahasa Inggris (pasar Upwork/internasional), dengan satu catatan Bahasa Indonesia
untuk klien lokal. Tidak ada klaim jumlah tahun pengalaman, klien, atau testimoni yang dikarang.

## 9. Struktur file

```
portfolio/
├── index.html            ← versi English
├── README.md
├── .nojekyll             ← supaya GitHub Pages tidak memproses lewat Jekyll
├── assets/
│   ├── css/style.css     ← style versi English
│   ├── js/config.js      ← SATU sumber: nama, email, WhatsApp, LinkedIn, GitHub
│   ├── js/main.js        ← interaksi versi English
│   ├── fonts/            ← font lokal (tanpa Google Fonts), dipakai kedua versi
│   └── img/favicon.svg
└── id/
    ├── index.html        ← versi Bahasa Indonesia (template lain)
    ├── style.css
    └── app.js
```

Privasi: tidak ada cookie, analytics, atau request ke server lain. Satu-satunya request
eksternal terjadi kalau pengunjung mengklik link WhatsApp/LinkedIn/GitHub.
