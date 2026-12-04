'use strict';

/**
 * Normalisasi plat nomor ke bentuk baku: `KODE NOMOR SERI`.
 * Menerima huruf kecil/besar, spasi berlebih, tanpa spasi, atau tanda hubung
 * dan titik sebagai pemisah. Karakter lain (misal '@') sengaja TIDAK
 * dibuang, supaya validasi format bisa menolaknya.
 *
 * @param {string} input - Plat mentah, misal 'b1234abc' atau 'B-1234-ABC'.
 * @returns {string} Bentuk baku, misal 'B 1234 ABC'.
 * @throws {TypeError} Bila input bukan string atau string kosong.
 */
function normalisasiPlat(input) {
  if (typeof input !== 'string') {
    throw new TypeError('Plat nomor harus berupa string.');
  }
  const bersih = input.toUpperCase().replace(/[\s\-.]+/g, ' ').trim();
  if (bersih.length === 0) {
    throw new TypeError('Plat nomor tidak boleh kosong.');
  }
  // Pecah tiap potongan jadi giliran huruf/angka, supaya 'B1234ABC'
  // menjadi 'B 1234 ABC'. Karakter aneh dipertahankan sebagai token
  // sendiri agar validasi format bisa menolaknya.
  const token = bersih
    .split(' ')
    .flatMap((bagian) => bagian.match(/[A-Z]+|\d+|[^A-Z0-9]+/g) || [])
    .join(' ');
  return token;
}

module.exports = { normalisasiPlat };
