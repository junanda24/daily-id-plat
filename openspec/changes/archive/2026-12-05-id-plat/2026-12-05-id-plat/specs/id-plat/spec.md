# Spec: id-plat

## Capability: parse & info plat nomor Indonesia

### R1 — Normalisasi input

- **R1.1 (SHALL):** `normalisasiPlat(input)` SHALL menerima string plat dalam
  bentuk apa pun (huruf kecil/besar, spasi berlebih, tanpa spasi, tanda hubung)
  dan mengembalikan bentuk baku `KODE NOMOR SERI`, misal `b1234abc` →
  `B 1234 ABC`.
- **R1.2 (SHALL):** Input bukan string atau string kosong SHALL menghasilkan
  error `TypeError` / hasil validasi gagal, bukan crash diam-diam.

### R2 — Validasi format

- **R2.1 (SHALL):** `validasiPlat(plat)` SHALL menerima format TNKB sipil:
  kode wilayah 1–2 huruf, nomor 1–4 digit, seri 1–3 huruf
  (contoh: `B 1234 ABC`, `AB 123 CD`, `L 1 A`).
- **R2.2 (SHALL):** `validasiPlat` SHALL menerima format khusus: `CD 12 34`
  (diplomatik) dan `RI 1` s.d. `RI 99` (pejabat negara).
- **R2.3 (SHALL):** Format di luar itu (kode 3 huruf, nomor 0 digit, nomor
  5 digit, karakter aneh) SHALL ditolak dengan `valid: false` dan `alasan`
  berbahasa Indonesia yang spesifik.

### R3 — Lookup wilayah (58 kode)

- **R3.1 (SHALL):** `lookupWilayah(kode)` SHALL mengembalikan objek wilayah
  `{ kode, provinsi, pulau, daerah, kotaKabupaten }` untuk 58 kode wilayah
  yang terverifikasi (daftar lengkap di `src/data/wilayah.js`).
- **R3.2 (SHALL):** Kode yang tidak dikenal SHALL mengembalikan `null`.
- **R3.3 (SHALL):** `listWilayah()` SHALL mengembalikan semua 58 entri.
- **R3.4 (SHALL):** `cariWilayah(kataKunci)` SHALL mencari berdasarkan nama
  provinsi/kota (case-insensitive, substring), mengembalikan array yang
  mungkin kosong.

### R4 — parsePlat (fungsi utama)

- **R4.1 (SHALL):** `parsePlat(plat)` SHALL mengembalikan satu objek lengkap:
  `valid`, `input`, `ternormalisasi`, `kodeWilayah`, `nomor`, `seri`,
  `ganjilGenap` (`'ganjil'`/`'genap'`), `jenis` (`'sipil'`/`'diplomatik'`/
  `'pejabat'`), dan `wilayah` (objek R3 atau `null`).
- **R4.2 (SHALL):** WHEN kode wilayah dikenal THEN `wilayah` terisi lengkap.
  WHEN kode tidak dikenal THEN `valid` false dengan alasan kode tidak dikenal.
- **R4.3 (SHALL):** WHEN huruf seri pertama punya peta kota (kode B, F, D, AB)
  THEN `wilayah.detailSeri` berisi nama kota/kabupaten spesifik.
  WHEN tidak ada peta THEN `detailSeri` bernilai `null` (bukan tebakan).

### R5 — Ganjil-genap Jakarta (Pergub DKI 88/2019)

- **R5.1 (SHALL):** `cekGanjilGenap(plat, tanggal)` SHALL menentukan boleh/tidak
  lewat berdasarkan tanggal: ganjil di tanggal ganjil, genap di tanggal genap.
- **R5.2 (SHALL):** WHEN tanggal jatuh Sabtu/Minggu THEN hasil `berlaku: false`,
  `boleh: true`, alasan "akhir pekan".
- **R5.3 (SHALL):** WHEN jam (dari objek Date) di luar 06.00–10.00 dan
  16.00–21.00 THEN `berlaku: false`, `boleh: true`, alasan "di luar jam
  ganjil-genap". WHEN jam tepat 00.00.00 (tanggal saja, tanpa jam) THEN jam
  TIDAK dicek (`jamDicek: false`) dan keputusan memakai aturan tanggal saja.
- **R5.4 (SHALL):** WHEN tanggal ada di opsi `tanggalLibur` (array
  `YYYY-MM-DD`) THEN `berlaku: false`, alasan "hari libur".
- **R5.5 (SHALL):** WHEN plat diplomatik/pejabat atau format tidak valid THEN
  hasil menjelaskan tidak berlaku / tidak bisa dicek, bukan jawaban ngawur.
- **R5.6 (SHALL):** `ganjilGenapHariIni(plat)` SHALL memakai tanggal hari ini.

### R6 — Plat cantik

- **R6.1 (SHALL):** `isPlatCantik(plat)` SHALL mendeteksi pola pada nomor:
  `kembar` (semua digit sama), `urut-naik` (1234), `urut-turun` (4321),
  `palindrom` (1221). Satu nomor bisa punya beberapa pola sekaligus.
- **R6.2 (SHALL):** Nomor tanpa pola SHALL menghasilkan `{ cantik: false,
  pola: [] }`.

### R7 — CLI

- **R7.1 (SHALL):** Bin `id-plat` SHALL mencetak info lengkap untuk satu plat
  dari argumen, dan `--help` menjelaskan pemakaian.
- **R7.2 (SHALL):** `id-plat --list` SHALL mencetak daftar 58 kode wilayah.
- **R7.3 (SHALL):** `id-plat --ganjil-genap "B 1235 ABC"` SHALL mencetak status
  ganjil-genap hari ini.

### R8 — Packaging & distribusi

- **R8.1 (SHALL):** Package SHALL menyediakan CommonJS (`index.js`) dan ESM
  (`index.mjs`) dengan hasil yang identik, plus `index.d.ts`.
- **R8.2 (SHALL):** `npm test` (node --test) SHALL hijau, `npm pack --dry-run`
  SHALL sukses, dan install lokal dari tarball SHALL bisa dipakai sesuai README.
- **R8.3 (SHALL):** Package SHALL zero-dependency, Node >= 18.
- **R8.4 (SHALL):** Nama npm `id-plat` SHALL terverifikasi belum dipakai
  (registry mengembalikan 404 pada 2026-12-05).

## Skenario WHEN/THEN (ringkas)

- WHEN pengguna memanggil `parsePlat('b 1234 abc')` THEN hasil
  `ternormalisasi: 'B 1234 ABC'`, `wilayah.provinsi` mengandung 'Jakarta',
  `ganjilGenap: 'genap'`.
- WHEN pengguna memanggil `parsePlat('B 1234 PQR')` THEN
  `wilayah.detailSeri: 'Jakarta Pusat'`.
- WHEN pengguna memanggil `parsePlat('ZZ 1234 ABC')` THEN `valid: false`,
  alasan menyebut kode wilayah tidak dikenal.
- WHEN pengguna memanggil `cekGanjilGenap('B 1235 ABC', new Date('2026-12-05T08:00:00'))`
  (Sabtu) THEN `berlaku: false`, `boleh: true`.
- WHEN pengguna memanggil `isPlatCantik('B 7777 ABC')` THEN `cantik: true`,
  `pola` mengandung `'kembar'`.
