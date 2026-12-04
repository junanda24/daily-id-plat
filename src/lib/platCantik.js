'use strict';

const { parsePlat } = require('./parse');

/**
 * Deteksi pola "plat cantik" pada bagian angka plat.
 * Pola yang dicek: kembar (1111), urut-naik (1234), urut-turun (4321),
 * palindrom (1221). Satu nomor bisa cocok dengan beberapa pola sekaligus.
 * Plat yang tidak valid (termasuk kode wilayah tidak dikenal) bukan plat
 * cantik, apa pun angkanya.
 *
 * @param {string} plat - Plat nomor kendaraan.
 * @returns {{ cantik: boolean, pola: string[], nomor: number|null,
 *   ternormalisasi: string|null }}
 */
function isPlatCantik(plat) {
  const hasil = parsePlat(plat);
  const dasar = {
    cantik: false, pola: [], nomor: hasil.nomor,
    ternormalisasi: hasil.ternormalisasi,
  };
  if (!hasil.valid || hasil.jenis !== 'sipil') return dasar;

  const angka = String(hasil.nomor);
  const digit = angka.split('').map(Number);
  const pola = [];

  if (digit.length > 1 && digit.every((d) => d === digit[0])) {
    pola.push('kembar');
  }

  if (digit.length > 1 && digit.every((d, i) => i === 0 || d === digit[i - 1] + 1)) {
    pola.push('urut-naik');
  }

  if (digit.length > 1 && digit.every((d, i) => i === 0 || d === digit[i - 1] - 1)) {
    pola.push('urut-turun');
  }

  if (digit.length > 1 && angka === [...angka].reverse().join('')) {
    pola.push('palindrom');
  }

  return { ...dasar, cantik: pola.length > 0, pola };
}

module.exports = { isPlatCantik };
