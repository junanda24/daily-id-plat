'use strict';

/**
 * Peta huruf pertama seri (huruf belakang plat) ke kota/kabupaten spesifik.
 *
 * Hanya untuk kode yang datanya terverifikasi dari sumber yang sama
 * (Agitya, "Kode Plat Nomor Kendaraan", 2026). Kode lain sengaja tidak
 * ditebak: `detailSeri` akan bernilai null untuk kode tanpa peta.
 *
 * Format: { KODE: { HURUF: 'Nama Kota/Kab', ... } } atau rentang huruf
 * dalam bentuk string 'A-E' yang diuraikan saat runtime.
 */

const SERI_RANGES = Object.freeze({
  // B — Jabodetabek (huruf tunggal, kecuali yang tercantum)
  B: Object.freeze({
    P: 'Jakarta Pusat',
    B: 'Jakarta Barat',
    S: 'Jakarta Selatan',
    T: 'Jakarta Timur',
    U: 'Jakarta Utara',
    Z: 'Kota Depok',
    C: 'Kota Tangerang',
    V: 'Kota Tangerang',
    G: 'Kabupaten Tangerang',
    N: 'Kabupaten Tangerang',
    W: 'Kota Tangerang Selatan',
    M: 'Kota Tangerang Selatan',
    K: 'Kota Bekasi',
    F: 'Kabupaten Bekasi',
  }),
  // F — Bogor, Sukabumi, Cianjur (rentang huruf)
  F: Object.freeze({
    'A-E': 'Kota Bogor',
    'F-N': 'Kabupaten Bogor',
    'O,S,T': 'Kota Sukabumi',
    'U,V': 'Kabupaten Sukabumi',
    'W-Z': 'Kabupaten Cianjur',
  }),
  // D — Bandung Raya (rentang huruf)
  D: Object.freeze({
    'A-M': 'Kota Bandung',
    'V-Z': 'Kabupaten Bandung',
    'S,T': 'Kota Cimahi',
    'U,X': 'Kabupaten Bandung Barat',
  }),
  // AB — DI Yogyakarta (huruf tunggal)
  AB: Object.freeze({
    A: 'Kota Yogyakarta',
    F: 'Kota Yogyakarta',
    H: 'Kota Yogyakarta',
    I: 'Kota Yogyakarta',
    S: 'Kota Yogyakarta',
    B: 'Kabupaten Bantul',
    G: 'Kabupaten Bantul',
    J: 'Kabupaten Bantul',
    K: 'Kabupaten Bantul',
    T: 'Kabupaten Bantul',
    D: 'Kabupaten Gunung Kidul',
    M: 'Kabupaten Gunung Kidul',
    W: 'Kabupaten Gunung Kidul',
    E: 'Kabupaten Sleman',
    N: 'Kabupaten Sleman',
    Q: 'Kabupaten Sleman',
    Y: 'Kabupaten Sleman',
    Z: 'Kabupaten Sleman',
    C: 'Kabupaten Kulon Progo',
    L: 'Kabupaten Kulon Progo',
    P: 'Kabupaten Kulon Progo',
    V: 'Kabupaten Kulon Progo',
  }),
});

/**
 * Cari kota/kabupaten dari huruf pertama seri untuk satu kode wilayah.
 * @param {string} kode - Kode wilayah, misal 'B'.
 * @param {string} hurufSeri - Huruf pertama seri, misal 'P'.
 * @returns {string|null} Nama kota/kabupaten, atau null bila tidak ada peta.
 */
function cariDetailSeri(kode, hurufSeri) {
  const peta = SERI_RANGES[kode];
  if (!peta || !hurufSeri) return null;
  const huruf = hurufSeri.toUpperCase();

  // Cocokkan huruf tunggal dulu.
  if (Object.prototype.hasOwnProperty.call(peta, huruf)) return peta[huruf];

  // Lalu cocokkan rentang seperti 'A-E' atau daftar 'O,S,T'.
  for (const kunci of Object.keys(peta)) {
    if (!kunci.includes('-') && !kunci.includes(',')) continue;
    for (const bagian of kunci.split(',')) {
      const potong = bagian.trim();
      if (potong.includes('-')) {
        const [awal, akhir] = potong.split('-');
        if (huruf >= awal && huruf <= akhir) return peta[kunci];
      } else if (potong === huruf) {
        return peta[kunci];
      }
    }
  }
  return null;
}

module.exports = { SERI_RANGES, cariDetailSeri };
