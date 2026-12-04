'use strict';

const { WILAYAH } = require('../data/wilayah');

const PETA_KODE = new Map(WILAYAH.map((w) => [w.kode, w]));

/**
 * Cari wilayah berdasarkan kode plat.
 * @param {string} kode - Kode wilayah, misal 'B' atau 'DK'.
 * @returns {object|null} Objek wilayah, atau null bila kode tidak dikenal.
 */
function lookupWilayah(kode) {
  if (typeof kode !== 'string') return null;
  return PETA_KODE.get(kode.toUpperCase().trim()) || null;
}

/**
 * Daftar seluruh kode wilayah (58 entri).
 * @returns {Array<object>} Salinan array wilayah.
 */
function listWilayah() {
  return [...WILAYAH];
}

/**
 * Cari wilayah berdasarkan nama provinsi atau kota/kabupaten.
 * @param {string} kataKunci - Misal 'Bandung', 'Bali', 'Papua'.
 * @returns {Array<object>} Wilayah yang cocok (bisa kosong).
 */
function cariWilayah(kataKunci) {
  if (typeof kataKunci !== 'string' || kataKunci.trim() === '') return [];
  const kunci = kataKunci.toLowerCase().trim();
  return WILAYAH.filter((w) => {
    if (w.provinsi.toLowerCase().includes(kunci)) return true;
    if (w.daerah.toLowerCase().includes(kunci)) return true;
    return w.kotaKabupaten.some((kota) => kota.toLowerCase().includes(kunci));
  });
}

module.exports = { lookupWilayah, listWilayah, cariWilayah };
