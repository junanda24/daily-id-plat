# Proposal: id-plat — Parser & Info Plat Nomor Kendaraan Indonesia

## Apa ini

`id-plat` adalah npm package zero-dependency untuk membaca plat nomor kendaraan
Indonesia. Satu panggil `parsePlat('B 1234 ABC')` dan langsung dapat: kode wilayah,
provinsi, daftar kota/kabupaten, detail kota dari huruf seri (untuk kode yang
datanya terverifikasi), ganjil/genap, sampai status ganjil-genap Jakarta untuk
tanggal tertentu. Plus CLI `id-plat` buat cek cepat dari terminal.

## Kenapa ide ini mengejutkan

Semua orang Indonesia bisa baca plat nomor, tapi hampir tidak ada yang tahu
plat itu menyimpan data lengkap: kode depan = wilayah, huruf pertama seri =
kota/kabupaten spesifik (misal `B ... P` = Jakarta Pusat, `B ... Z` = Depok).
Game TEBAK PLAT! (2026-10-20) membuktikan orang penasaran soal ini, tapi itu
cuma game. Belum ada package npm yang mengubah rasa penasaran itu jadi library
beneran yang bisa dipakai developer: validasi form STNK, autofill kota asal
kendaraan di aplikasi jual-beli mobil/motor bekas, sampai cek ganjil-genap
sebelum berangkat kerja. Data kode wilayah 58 kode + aturan ganjil-genap
Pergub DKI 88/2019 + deteksi plat cantik, semua offline, tanpa API key.

## Kenapa bentuk output ini

- **npm package, bukan web app.** Developer yang butuh ini sedang membangun
  aplikasi (marketplace motor bekas, sistem parkir, form asuransi). Mereka butuh
  fungsi, bukan halaman web. Web app untuk cek satu plat sudah sekelas utilitas
  receh; library dengan data 58 wilayah + aturan ganjil-genap + CLI = produk
  yang bisa dipakai ulang.
- **Frontend-only / zero-dependency.** Semua data statis dan deterministik.
  Backend tidak dibutuhkan; menambah backend cuma biar kelihatan canggih.
- **Rotasi bentuk output.** 2 hari terakhir game (FOTOKOPI!, TAMBAL BAN!) dan
  web app (KOS vs KPR!, CEK KHODAM!). Package npm terakhir 2026-11-29
  (pajak-kendaraan). Hari ini giliran npm lagi, dan topiknya nyambung dengan
  pajak-kendaraan: sama-sama data kendaraan Indonesia.

## Uji standar TERCENGANG

"Kalau Junan lihat jam 5 pagi, senyum kaget atau cuma 'oh'?" — Senyum kaget:
plat `B 1234 PQR` ternyata bisa dibedah sampai "Jakarta Pusat" cuma dari satu
huruf seri, dan `cekGanjilGenap` langsung jawab boleh lewat atau tidak hari
ini. Bukan kalkulator generik, bukan konverter. Ini data nyata Indonesia yang
belum ada package-nya.

## Bukan utilitas receh — cek bar

- Bukan satu fungsi: 8 fungsi publik + CLI + data 58 wilayah + 4 peta seri
  kota/kabupaten + aturan ganjil-genap + deteksi pola plat cantik.
- Ada state/data yang bertahan: data wilayah terstruktur, bisa di-query,
  bisa dicari (`cariWilayah('Bandung')`).
- Alur end-to-end: input plat mentah (berantakan, huruf kecil, tanpa spasi)
  → normalisasi → validasi → info lengkap → keputusan ganjil-genap.

## Anti-AI-slop

Copy README ditulis dari fakta: angka 58 kode, nama aturan Pergub DKI 88/2019,
sumber data (Traveloka, Gridoto, Suzuki, Agitya 2025-2026). Tidak ada klaim
tanpa sumber, tidak ada kata "seamless", "robust", "revolutionary", atau
trikolon kosong.

## IP check

Semua data adalah fakta publik (kode wilayah TNKB, aturan ganjil-genap).
Tidak ada gambar, logo, atau aset pihak ketiga. Tidak ada karakter berlisensi.

## Kepatuhan standar

Mengikuti `CODE_STANDARDS.md` (Airbnb JS: const, ===, named exports, file
<300 baris, Inggris untuk kode) dan `ARCHITECTURE.md` (data terpisah dari
logic di `src/data/`, logic bisnis di `src/lib/`, tanpa secret, tanpa backend).
