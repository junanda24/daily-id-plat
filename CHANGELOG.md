# Changelog — id-plat

## 1.0.0 — 2026-12-05

- Rilis pertama.
- `parsePlat`: bedah plat sampai provinsi, kota/kabupaten, detail kota dari
  huruf seri (B, F, D, AB), dan ganjil/genap.
- Data 58 kode wilayah (Sumatera 11, Jawa 22, Bali & Nusa Tenggara 6,
  Kalimantan 5, Sulawesi 9, Maluku & Papua 5).
- `cekGanjilGenap` / `ganjilGenapHariIni`: aturan Pergub DKI 88/2019
  (Senin-Jumat, 06.00-10.00 & 16.00-21.00 WIB, opsi tanggal libur).
- `isPlatCantik`: pola kembar, urut-naik, urut-turun, palindrom.
- `lookupWilayah`, `listWilayah`, `cariWilayah`, `validasiPlat`,
  `normalisasiPlat`.
- CLI `id-plat` (cek plat, `--ganjil-genap`, `--list`, `--help`).
- Dukungan CommonJS + ESM + TypeScript definitions. Zero-dependency.
