# Memasang domain sendiri untuk Ujian Online (GitHub Pages)

GitHub Pages hanya bisa menampilkan halaman statis, sedangkan "otak" aplikasi tetap di Google Apps Script. Situs ini berisi **halaman mahasiswa versi kamera** (sama dengan file dari Panel Dosen → Pengaturan → "Agar kamera aktif saat ujian"). Halaman ini dibuka langsung di domain Anda, jadi webcam dan layar penuh berfungsi, sementara jawaban, foto, dan log tetap masuk ke Sheet dan Drive Anda.

## Tanpa membeli domain (yang dipakai sekarang)

Situs aktif gratis di **https://putr4iwan.github.io/ujian-online/**. Tidak perlu file CNAME, DNS, atau verifikasi domain. Cukup isi `config.js`, lalu simpan alamat itu di Panel Dosen (langkah 6). Bagian domain di bawah hanya untuk nanti jika Anda membeli domain.

| Alamat | Menuju |
|---|---|
| `https://putr4iwan.github.io/ujian-online/` | Halaman masuk mahasiswa |
| `https://putr4iwan.github.io/ujian-online/UAS-INS-2026` | Langsung ke ujian berkode itu |
| `https://putr4iwan.github.io/ujian-online/dosen` | Panel Dosen |

Alamat yang didapat bila memakai domain sendiri (contoh domain `ujian.kampus.ac.id`):

| Alamat | Menuju |
|---|---|
| `https://ujian.kampus.ac.id` | Halaman masuk mahasiswa (daftar ujian aktif) |
| `https://ujian.kampus.ac.id/UAS-INS-2026` | Langsung ke ujian berkode UAS-INS-2026 |
| `https://ujian.kampus.ac.id/?ujian=UAS-INS-2026` | Sama dengan di atas |
| `https://ujian.kampus.ac.id/dosen` | Dialihkan ke Panel Dosen di Apps Script (tetap butuh kata sandi) |

## 1. Isi dua file

1. **config.js**: ganti `https://script.google.com/macros/s/GANTI_DENGAN_ID_DEPLOYMENT/exec` dengan URL Web App Anda (Apps Script → Terapkan → Kelola deployment → salin URL aplikasi web). Halaman mahasiswa dan tautan /dosen membaca alamat ini.
2. **CNAME**: ganti isinya dengan domain Anda, satu baris saja, tanpa `https://`. Contoh: `ujian.kampus.ac.id`.

Pastikan Code.gs dan Index.html di Apps Script adalah versi terbaru (yang punya `doPost`), lalu **Kelola deployment → Edit → Versi baru**, akses **Siapa saja**.

## 2. Verifikasi domain di akun GitHub (layar di tangkapan layar Anda)

1. GitHub → foto profil → **Settings → Pages → Add a domain**.
2. Ketik domain utama (mis. `kampus.ac.id` atau `ujianmigas.my.id`) → **Add domain**.
3. GitHub menampilkan record **TXT** bernama `_github-pages-challenge-putr4iwan.<domain>` beserta nilainya.
4. Tambahkan record TXT itu di panel DNS penyedia domain Anda, tunggu beberapa menit, lalu klik **Verify**.

Langkah ini opsional tetapi disarankan: mencegah orang lain memakai domain Anda di GitHub Pages.

## 3. Buat repository dan unggah file

1. GitHub → **+ → New repository** → nama misalnya `ujian-online` → **Public** (GitHub Pages gratis butuh repo publik; file ini tidak berisi data rahasia) → **Create repository**.
2. Klik **uploading an existing file**, seret semua isi folder ini (`index.html`, `404.html`, `config.js`, `redirect.js`, `CNAME`, `.nojekyll`, folder `dosen`) → **Commit changes**.
   File `.nojekyll` tersembunyi di beberapa komputer; boleh dilewati jika sulit diunggah.
3. Repo → **Settings → Pages** → *Source*: **Deploy from a branch** → Branch **main**, folder **/ (root)** → **Save**.

## 4. Atur DNS di penyedia domain

**Jika memakai subdomain** (mis. `ujian.kampus.ac.id`), cukup satu record:

| Tipe | Nama/Host | Nilai |
|---|---|---|
| CNAME | `ujian` | `putr4iwan.github.io` |

**Jika memakai domain utama** (mis. `ujianmigas.my.id`), buat empat record A:

| Tipe | Nama/Host | Nilai |
|---|---|---|
| A | `@` | 185.199.108.153 |
| A | `@` | 185.199.109.153 |
| A | `@` | 185.199.110.153 |
| A | `@` | 185.199.111.153 |

Ditambah `CNAME` `www` → `putr4iwan.github.io` jika ingin `www.` juga bisa.

Untuk domain kampus (.ac.id) biasanya Anda harus meminta bagian IT/Pusat Data menambahkan record CNAME di atas.

## 5. Aktifkan domain dan HTTPS

1. Repo → **Settings → Pages → Custom domain** → isi domain yang sama dengan file CNAME → **Save**.
2. Tunggu hingga muncul centang hijau *DNS check successful* (beberapa menit sampai 24 jam).
3. Centang **Enforce HTTPS** (bisa baru aktif setelah sertifikat terbit, kadang hingga 1 jam).

## 6. Hubungkan ke Panel Dosen

Panel Dosen → **Pengaturan** → kartu **Agar kamera aktif saat ujian** → isi `https://ujian.kampus.ac.id/` (domain Anda) → **Simpan alamat**. Setelah itu tautan ujian di tab **Ujian** memakai domain Anda, dan mahasiswa yang membuka tautan lama /exec mendapat tombol pindah ke domain ini.

## Saat Index.html diperbarui

Ada dua cara, hasilnya sama:
- Panel Dosen → **Siapkan ulang file index.html** → unduh → unggah ke repo menimpa `index.html` lama, atau
- minta saya membuatkan ulang `index.html` untuk folder ini.

## Jika URL /exec berubah

Selama Anda memperbarui lewat **Kelola deployment → Edit → Versi baru**, URL tidak berubah. Jika terpaksa membuat deployment baru, cukup edit `config.js` di GitHub (ikon pensil) dan simpan. Domain tetap sama. (Jika `index.html` diambil dari Panel Dosen, alamatnya tertanam di file itu, jadi unduh ulang juga.)

## Masalah umum

- Halaman mahasiswa tidak memuat daftar ujian, atau /dosen menampilkan "Alamat aplikasi belum diatur": `config.js` belum diisi atau URL tidak berakhiran `/exec`.
- "Domain does not resolve": DNS belum menyebar, tunggu lalu klik *Check again*.
- Panel Dosen tidak perlu dirahasiakan alamatnya, tetapi jangan bagikan kata sandinya.
