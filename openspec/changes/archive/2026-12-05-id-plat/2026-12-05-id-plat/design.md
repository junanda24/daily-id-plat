# Design: id-plat

## Stack

- **Bahasa:** JavaScript murni (Node >= 18), zero-dependency.
- **Test:** `node --test` bawaan Node (tanpa framework).
- **Distribusi:** CommonJS (`index.js`) + ESM (`index.mjs`) + TypeScript
  definitions (`index.d.ts`). `index.mjs` re-export dari `index.js` lewat
  `createRequire` agar satu sumber kebenaran.
- **CLI:** `bin/id-plat.js` (shebang node, tanpa dependency).

## Struktur (ikut ARCHITECTURE.md: data terpisah dari logic)

```
id-plat/
  package.json
  index.js            # CJS entry: re-export src/index.js
  index.mjs           # ESM entry: re-export via createRequire
  index.d.ts          # type definitions
  src/
    data/
      wilayah/       # 58 entri kode wilayah, dipecah per pulau + index.js
      seri.js        # peta huruf seri pertama -> kota/kab (B, F, D, AB)
    lib/
      normalisasi.js  # normalisasiPlat
      validasi.js     # validasiPlat (regex TNKB sipil + CD + RI)
      wilayah.js      # lookupWilayah, listWilayah, cariWilayah
      parse.js        # parsePlat (komposisi semua lib)
      ganjilGenap.js  # cekGanjilGenap, ganjilGenapHariIni (Pergub DKI 88/2019)
      platCantik.js   # isPlatCantik (kembar, urut-naik, urut-turun, palindrom)
    index.js          # agregator: export semua fungsi publik
  bin/
    id-plat.js        # CLI: cek plat, --list, --ganjil-genap, --help
  test/
    normalisasi.test.js
    validasi.test.js
    wilayah.test.js
    parse.test.js
    ganjilGenap.test.js
    platCantik.test.js
    cjs-esm.test.js
    cli.test.js
  example.js          # contoh pemakaian
  README.md CHANGELOG.md LICENSE .gitignore
```

## Keranjang state (lima keranjang ARCHITECTURE.md)

Package ini stateless: tidak ada state sama sekali. Semua fungsi murni
(input → output). Data wilayah adalah konstanta beku (`Object.freeze`),
bukan state yang berubah.

## Data wilayah — sumber & kejujuran

- 58 kode dari dua sumber silang: Gridoto/Otomotifnet dan Traveloka
  (keduanya diperbarui 2025), dilengkapi Suzuki (daftar per provinsi).
- Detail kota/kabupaten per kode: daftar utama, bukan sensus lengkap.
  README menyatakan ini eksplisit.
- Kode Papua mengikuti pemekaran 2022: `DS` Papua (Jayapura),
  `PA` Papua Barat, `PB` Papua Barat Daya. README mencantumkan catatan ini.
- Peta huruf seri pertama hanya untuk B, F, D, AB (sumber Agitya 2026).
  Kode lain: `detailSeri: null`, bukan tebakan.

## Aturan ganjil-genap (Pergub DKI Jakarta 88/2019)

- Berlaku Senin–Jumat, kecuali hari libur nasional, pukul 06.00–10.00 dan
  16.00–21.00 WIB, untuk mobil (roda 4+) di ruas jalan yang ditetapkan.
- Paritas dari digit terakhir nomor registrasi (0 = genap).
- Plat diplomatik (CD) dan pejabat (RI) dikecualikan.
- Fungsi menerima opsi `tanggalLibur: ['YYYY-MM-DD', ...]` karena daftar
  libur nasional berubah tiap tahun (SKB 3 Menteri) dan tidak di-hardcode.

## Pola plat cantik

Dicek pada bagian angka saja: `kembar` (1111), `urut-naik` (1234),
`urut-turun` (4321), `palindrom` (1221). Satu nomor bisa cocok beberapa pola.

## Keputusan yang disengaja TIDAK dibuat

- Tidak ada cek pajak/STNK online (butuh akses Samsat, di luar scope).
- Tidak ada data harga plat cantik (harga pasar, berubah-ubah).
- Tidak ada peta seri untuk 54 kode lain (data seri per kabupaten tidak
  terverifikasi seragam; menebak = fabricate).
- Tidak ada daftar libur nasional bawaan (berubah tiap tahun; caller yang
  menyediakan lewat opsi).
