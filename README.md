# Portfolio GitHub Pages — Bug Fixer

Halaman portofolio statis untuk dipasang **gratis** di GitHub Pages:

- **English:** `https://sholihin.github.io/`
- **Bahasa Indonesia:** `https://sholihin.github.io/id/`

Keduanya memakai satu template "bengkel kode" yang sama — lengkap dengan **pilihan bahasa (ID / EN)**
dan **mode malam / siang**.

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

Link `mailto:` sudah otomatis membawa subjek + kerangka pesan, jadi klien cuma perlu mengisi.
Subjeknya `Bug fix request` di versi English dan `Lapor bug` di versi Indonesia; kerangka pesannya
ikut bahasa halaman. Tombol **Copy email address** / **Salin alamat email** menyalin alamat email.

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
- Coba tombol **ID | EN** di header: harus pindah antara `/` dan `/id/` dengan isi yang benar.
- Coba tombol mode **malam / siang** (ikon matahari/bulan): warna berubah, dan pilihan itu tetap kepakai setelah refresh atau pindah bahasa.
- Klik semua tombol: email (harus terbuka aplikasi email dengan kerangka pesan), WhatsApp (kalau diisi), LinkedIn/GitHub (kalau diisi), Copy email.
- Tambahkan URL-nya di profil LinkedIn, bio, dan portofolio Upwork/Freelancer/Fiverr.
- Pastikan email di `config.js` benar. Ini kesalahan paling gampang terjadi sebelum publish.

---

## 4. Bagian case study (belum ditampilkan)

Di `index.html` dan `id/index.html` (antara bagian About dan Pricing) ada komentar penanda `CASE STUDIES` — section-nya
sengaja **belum ditampilkan** karena demo repo #1 (Laravel, F1-1) dan #2 (Node.js, F1-4) belum dibuat.
Halaman belum mengklaim case study yang belum ada — ini disengaja, jangan pasang angka karangan.

Setelah kedua demo selesai dan angkanya nyata:

1. Buat `<section class="section" id="case-studies">` di `index.html` (dan versi Indonesianya di
   `id/index.html` kalau mau dua bahasa) berisi hanya hasil ukur yang benar-benar terjadi.
2. Ganti `USERNAME/REPO-1` / `USERNAME/REPO-2` dengan repo asli.
3. Tambahkan link `Case studies` di `<nav class="nav">` dan di footer.
4. Commit/upload ulang.

Section "What I fix", "How I work" (contoh handover), dan papan servis di hero aman dipakai sekarang:
tiket diberi label **"Example ticket"** / **"Contoh tiket"** dan **"not client work"** / **"bukan hasil kerja klien"**.

---

## 5. Preview di komputer sendiri

```bash
cd "/home/mohamad/Documents/Default Project/portfolio"
python3 -m http.server 8790 --bind 127.0.0.1
# English:          http://127.0.0.1:8790/
# Bahasa Indonesia: http://127.0.0.1:8790/id/
```

File statis juga bisa dibuka langsung dengan klik dua kali `index.html` / `id/index.html`.
Lewat server lokal lebih disarankan supaya pilihan tema dan tombol salin email berjalan sama
seperti di GitHub Pages.

---

## 6. Cara update nanti

- **Lewat browser:** buka file di repo GitHub → ikon pensil (Edit) → ganti isinya → Commit.
  Untuk upload ulang file baru: Add file → Upload files (file lama akan ditimpa).
- **Lewat git:** edit file di folder ini → `git add . && git commit -m "update" && git push`.

Tidak perlu build, tidak ada `npm install`.

---

## 7. Bahasa & tema (dua halaman, satu template)

| | English (`/`) | Bahasa Indonesia (`/id/`) |
|---|---|---|
| Bahasa | `lang="en"`, teks Inggris + 1 catatan lokal untuk klien Indonesia | `lang="id"`, teks Indonesia |
| Template | "Bengkel kode" (sama) | "Bengkel kode" (sama) |
| File | `index.html` | `id/index.html` |
| Subjek email | `Bug fix request` | `Lapor bug` |
| Tombol salin | `Copied: ...` | `Tersalin: ...` |
| Tombol kembali ke atas | `Back to top ↑` | `Kembali ke atas ↑` |

- **Pindah bahasa:** tombol `ID | EN` di header (sebelah tombol tema), plus link silang di footer.
  Bahasa aktif ditandai dengan blok warna aksen.
- **Mode malam / siang:** tombol ikon matahari/bulan di header. Default **mode malam**. Pilihan
  disimpan di `localStorage` browser dengan nama `sholihin-theme`, jadi tetap kepakai saat refresh,
  pindah bahasa, atau balik lagi. Tidak ada cookie dan tidak ada yang dikirim ke server.
- **Satu sumber data:** `assets/js/config.js` (nama, email, WhatsApp, LinkedIn, GitHub) dipakai kedua halaman.
  Ganti di situ, kedua halaman ikut berubah.
- **Satu style:** `assets/css/bengkel.css` mengatur kedua halaman dan kedua mode (variabel warna ada di
  bagian atas file: `:root` untuk mode malam, `html[data-theme="light"]` untuk mode siang).
  Terminal ringkasan tetap gelap di kedua mode karena itu blok "kode".
- **Satu logika:** `assets/js/bengkel.js` membaca bahasa dari `<html lang>` lalu mengisi subjek/kerangka
  email, teks tombol salin, WhatsApp, mode malam/siang, reveal saat scroll, dan bayangan header.
- Harga & janji di kedua versi sama — kalau mengubah salah satu, samakan yang lain.
- Belum ada case study di kedua versi sampai demo repo F1-1/F1-4 nyata.
- Kalau mengganti atau menghapus file, jaga dua halaman tetap sinkron.

## 8. Isi halaman (bahasa Inggris sederhana)

| Bagian | Isi |
|---|---|
| Hero | Headline + papan servis statis berisi 3 tiket contoh (slow page / memory leak / 500 error), dilabeli contoh dan "bukan hasil kerja klien" |
| Quick facts | Lokasi & zona waktu, first reply, fixed price, handover 5 baris |
| 01 What I fix | 6 jenis masalah: N+1/lambat, 500/crash, Node.js/memory leak, MySQL, webhook/integrasi, Vue/JS |
| 02 How I work | 4 langkah + panel terminal berisi contoh ringkasan 5 baris yang dikirim ke klien |
| 03 About & stack | Singkat, jujur ("fokus benerin, bukan bikin fitur baru") + daftar stack |
| 04 Pricing | Mulai $95 fixed / $25–30 per jam / audit mulai $150 + retainer $300/bln; catatan klien Indonesia (Rp300–750 ribu) |
| 05 FAQ | 6 pertanyaan yang biasanya ditanya klien |
| 06 Contact | Tombol email, copy email, WhatsApp (opsional) + daftar 3 hal yang perlu dikirim |

Tidak ada klaim jumlah tahun pengalaman, klien, atau testimoni yang dikarang.

## 9. Struktur file

```
portfolio/
├── index.html            ← English
├── README.md
├── .nojekyll             ← supaya GitHub Pages tidak memproses lewat Jekyll
├── assets/
│   ├── css/bengkel.css   ← SATU style untuk kedua versi + mode malam/siang
│   ├── js/config.js      ← SATU sumber data: nama, email, WhatsApp, LinkedIn, GitHub
│   ├── js/bengkel.js     ← SATU logika: tema, bahasa, salin email, reveal, link opsional
│   ├── fonts/            ← font lokal (tanpa Google Fonts), dipakai kedua versi
│   └── img/favicon.svg
└── id/
    └── index.html        ← Bahasa Indonesia
```

Privasi: tidak ada cookie, analytics, atau request ke server lain. Satu-satunya penyimpanan di
browser adalah `localStorage` untuk pilihan mode malam/siang. Request eksternal baru terjadi kalau
pengunjung mengklik link WhatsApp/LinkedIn/GitHub.
