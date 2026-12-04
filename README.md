# id-plat

Parser dan info plat nomor kendaraan Indonesia. Satu panggil
`parsePlat('B 1234 ABC')` dan langsung ketahuan: plat itu dari mana, kota
atau kabupaten apa (untuk kode yang huruf serinya terpetakan), ganjil atau
genap, sampai boleh lewat di Jakarta hari ini atau tidak.

## Kenapa package ini ada

Plat nomor Indonesia menyimpan data yang hampir tidak pernah dibaca orang.
Kode depan menunjukkan wilayah pendaftaran, dan huruf pertama seri di
belakang angka menunjukkan kota atau kabupaten spesifik. Contoh: `B 1234 PQR`
itu Jakarta Pusat, bukan sekadar "Jakarta". Package ini mengubah pengetahuan
yang biasanya cuma dihafal petugas Samsat jadi fungsi yang bisa dipakai
aplikasi apa pun: validasi form STNK, autofill kota asal kendaraan di
marketplace motor bekas, sampai cek ganjil-genap sebelum berangkat kerja.

Semua data statis dan bekerja offline. Tidak ada API key, tidak ada request
jaringan, tidak ada dependency.

## Fitur

- `parsePlat`: bedah satu plat: kode wilayah, nomor, seri, ganjil/genap,
  jenis (sipil/diplomatik/pejabat), dan objek wilayah lengkap.
- Data **58 kode wilayah** se-Indonesia: provinsi, pulau, daerah cakupan,
  dan daftar kota/kabupaten utama.
- **Detail kota dari huruf seri** untuk kode B, F, D, dan AB. Contoh:
  `B ... P` = Jakarta Pusat, `B ... Z` = Depok, `F ... B` = Kota Bogor,
  `AB ... E` = Sleman.
- **Ganjil-genap Jakarta** sesuai Pergub DKI Jakarta 88/2019: Senin-Jumat
  (kecuali libur), pukul 06.00-10.00 dan 16.00-21.00 WIB. Bisa dicek untuk
  tanggal dan jam apa pun, dengan opsi daftar hari libur.
- **Deteksi plat cantik**: pola kembar (7777), urut naik (1234), urut turun
  (4321), palindrom (1221).
- Validasi format TNKB sipil, plat diplomatik (`CD 12 34`), dan plat pejabat
  (`RI 1`). Input berantakan (`b1234abc`, `B-1234-ABC`) tetap diterima.
- CLI `id-plat` untuk cek cepat dari terminal.
- CommonJS + ESM + TypeScript definitions. Zero-dependency, Node >= 18.

## Install

Package ini belum diterbitkan ke registry npm (keputusan ada di pemilik
repo). Install langsung dari GitHub:

```bash
npm i github:junanda24/daily-id-plat
```

Atau pakai langsung dari repo ini:

```bash
git clone https://github.com/junanda24/daily-id-plat.git
cd daily-id-plat
npm test
```

## Cara pakai

```js
const { parsePlat, cekGanjilGenap, isPlatCantik } = require('id-plat');

// Bedah satu plat
parsePlat('B 1234 PQR');
// {
//   valid: true,
//   ternormalisasi: 'B 1234 PQR',
//   kodeWilayah: 'B',
//   nomor: 1234,
//   seri: 'PQR',
//   ganjilGenap: 'genap',
//   jenis: 'sipil',
//   wilayah: {
//     kode: 'B',
//     provinsi: 'DKI Jakarta',
//     pulau: 'Jawa',
//     daerah: 'Jabodetabek (Jakarta, Depok, Tangerang, Bekasi)',
//     kotaKabupaten: ['Jakarta Pusat', 'Jakarta Barat', ...],
//     detailSeri: 'Jakarta Pusat'   // dari huruf seri 'P'
//   }
// }

// Input berantakan tetap kebaca
parsePlat('b1234abc').ternormalisasi; // 'B 1234 ABC'

// Cek ganjil-genap untuk Senin 7 Desember 2026, jam 08.00
cekGanjilGenap('B 1235 ABC', new Date(2026, 11, 7, 8, 0, 0));
// { boleh: true, berlaku: true, tanggal: '2026-12-07',
//   alasan: 'Tanggal 7 (ganjil) cocok dengan plat ganjil: boleh lewat.', ... }

// Deteksi plat cantik
isPlatCantik('B 7777 ABC'); // { cantik: true, pola: ['kembar', 'palindrom'] }
isPlatCantik('DK 1234 AB'); // { cantik: true, pola: ['urut-naik'] }
```

ESM juga bisa:

```js
import { parsePlat } from 'id-plat';
parsePlat('AB 1234 EFG').wilayah.detailSeri; // 'Kabupaten Sleman'
```

### CLI

```bash
npx id-plat "B 1234 PQR"              # bedah satu plat
npx id-plat --ganjil-genap "B 1235 ABC"  # cek boleh lewat hari ini atau tidak
npx id-plat --list                    # daftar 58 kode wilayah
npx id-plat --help
```

## API

| Fungsi | Keterangan |
| --- | --- |
| `parsePlat(plat)` | Objek lengkap hasil bedah plat (fungsi utama). |
| `normalisasiPlat(plat)` | Ubah input apa pun jadi bentuk baku `KODE NOMOR SERI`. |
| `validasiPlat(plat)` | Cek format saja: `{ valid, alasan, jenis, ... }`. |
| `lookupWilayah(kode)` | Objek wilayah untuk satu kode, atau `null`. |
| `listWilayah()` | Semua 58 entri kode wilayah. |
| `cariWilayah(kataKunci)` | Cari wilayah berdasarkan nama provinsi/kota. |
| `cekGanjilGenap(plat, tanggal, opsi)` | Boleh lewat di Jakarta atau tidak pada tanggal/jam itu. |
| `ganjilGenapHariIni(plat, opsi)` | Sama, untuk hari ini (jam sekarang). |
| `isPlatCantik(plat)` | `{ cantik, pola }` untuk nomor plat. |

### `cekGanjilGenap`: detail aturan

Aturan yang dipakai adalah Pergub DKI Jakarta 88/2019: berlaku Senin-Jumat
kecuali hari libur nasional, pukul 06.00-10.00 dan 16.00-21.00 WIB, untuk
kendaraan bermotor roda empat atau lebih di ruas jalan yang ditetapkan.
Plat ganjil lewat di tanggal ganjil, plat genap di tanggal genap
(digit terakhir nomor; 0 dihitung genap).

- Akhir pekan dan hari libur: aturan tidak berlaku, semua plat boleh lewat.
- Di luar jam berlaku: aturan tidak berlaku.
- Tanggal tanpa jam (tepat 00.00.00): jam tidak dicek, keputusan memakai
  aturan tanggal saja (`jamDicek: false`).
- Plat diplomatik (`CD`) dan pejabat (`RI`) dikecualikan dari aturan.
- Daftar hari libur nasional **tidak** di-hardcode, karena berubah tiap
  tahun lewat SKB 3 Menteri. Masukkan lewat opsi:

```js
cekGanjilGenap('B 1235 ABC', new Date(2026, 11, 8, 8, 0, 0), {
  tanggalLibur: ['2026-12-08'],
});
```

## Data & sumber

- **58 kode wilayah** disilangkan dari tiga sumber yang diperbarui 2025:
  Gridoto/Otomotifnet ("Daftar Lengkap Plat Nomor Kendaraan di Indonesia"),
  Traveloka ("Daftar Kode Plat Nomor Polisi Seluruh Indonesia"), dan Suzuki
  Indonesia ("Daftar Lengkap Plat Nomor Seluruh Daerah di Indonesia").
- **Peta huruf seri** (huruf pertama seri ke kota/kabupaten) hanya tersedia
  untuk kode **B, F, D, AB** (sumber: Agitya, "Kode Plat Nomor Kendaraan",
  2026). Untuk kode lain, `detailSeri` bernilai `null`. Package ini tidak
  menebak data yang tidak terverifikasi.
- **Kode Papua mengikuti pemekaran 2022**: `DS` = Papua (Jayapura),
  `PA` = Papua Barat, `PB` = Papua Barat Daya.
- `daerah` adalah ringkasan cakupan kode dan `kotaKabupaten` adalah daftar
  kota/kabupaten utama, bukan sensus lengkap.

## Yang sengaja tidak dibuat

- **Cek pajak atau STNK online.** Itu butuh akses Samsat dan data pemilik
  kendaraan; di luar scope library offline.
- **Harga plat cantik.** Harga pasar berubah-ubah dan bukan data tetap.
- **Peta seri untuk 54 kode lain.** Data seri per kabupaten tidak
  terverifikasi seragam; menebak sama dengan mengarang.
- **Daftar libur nasional bawaan.** Berubah tiap tahun; caller yang
  menyediakan lewat opsi `tanggalLibur`.

## Mengembangkan dari source

```bash
npm test          # 68 test, node --test bawaan (tanpa framework)
npm pack --dry-run  # cek isi tarball sebelum publish
node example.js   # contoh pemakaian
```

## Struktur folder

```
id-plat/
  index.js / index.mjs / index.d.ts   # entry point CJS, ESM, types
  src/
    data/
      wilayah/    # 58 entri kode wilayah, dipecah per pulau
      seri.js     # peta huruf seri pertama -> kota/kab (B, F, D, AB)
    lib/
      normalisasi.js  validasi.js  wilayah.js
      parse.js  ganjilGenap.js  platCantik.js
    index.js      # agregator export
  bin/id-plat.js  # CLI
  test/           # 8 file test, 68 kasus
  example.js
```

## Tech stack

JavaScript murni (Node >= 18), zero-dependency, `node --test` untuk test.
Kode mengikuti standar Airbnb (const, `===`, named exports, file di bawah
300 baris).

## Link

- Repo: https://github.com/junanda24/daily-id-plat
- Rilis: 2026-12-05 (v1.0.0)
- Lisensi: MIT
