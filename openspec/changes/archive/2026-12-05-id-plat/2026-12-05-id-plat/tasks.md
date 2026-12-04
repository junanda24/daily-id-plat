# Tasks: id-plat

- [ ] 1. Scaffold: package.json (nama `id-plat`, bin, exports, files, engines
  node >=18), LICENSE (MIT), .gitignore, CHANGELOG.md
- [ ] 2. Data: `src/data/wilayah.js` — 58 entri (kode, provinsi, pulau,
  daerah, kotaKabupaten), frozen
- [ ] 3. Data: `src/data/seri.js` — peta huruf seri pertama untuk B, F, D, AB
- [ ] 4. Lib: `src/lib/normalisasi.js` — normalisasiPlat
- [ ] 5. Lib: `src/lib/validasi.js` — validasiPlat (sipil + CD + RI)
- [ ] 6. Lib: `src/lib/wilayah.js` — lookupWilayah, listWilayah, cariWilayah
- [ ] 7. Lib: `src/lib/parse.js` — parsePlat
- [ ] 8. Lib: `src/lib/ganjilGenap.js` — cekGanjilGenap, ganjilGenapHariIni
- [ ] 9. Lib: `src/lib/platCantik.js` — isPlatCantik
- [ ] 10. Entry: `src/index.js`, `index.js`, `index.mjs`, `index.d.ts`
- [ ] 11. CLI: `bin/id-plat.js` (cek plat, --list, --ganjil-genap, --help)
- [ ] 12. Contoh: `example.js`
- [ ] 13. Test: 8 file test node --test (normalisasi, validasi, wilayah,
  parse, ganjilGenap, platCantik, cjs-esm, cli) — target 60+ kasus
- [ ] 14. Verify: `npm test` hijau, `npm pack --dry-run` sukses, install dari
  tarball + jalankan example
- [ ] 15. README lengkap (fitur, install, API, contoh, data & sumber, batasan)
- [ ] 16. Archive openspec change + git init + commit
- [ ] 17. Buat repo junanda24/daily-id-plat + push + verifikasi via API
- [ ] 18. Update BUILT.md + profile README GitHub + log harian
