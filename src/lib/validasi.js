'use strict';

const { normalisasiPlat } = require('./normalisasi');

// TNKB sipil: kode wilayah 1-2 huruf, nomor 1-4 digit, seri 1-3 huruf.
// Contoh: 'B 1234 ABC', 'AB 123 CD', 'L 1 A'.
const POLA_SIPIL = /^([A-Z]{1,2}) (\d{1,4}) ([A-Z]{1,3})$/;
// Diplomatik: 'CD' + kode negara 2-3 digit + nomor urut 1-3 digit.
const POLA_DIPLOMATIK = /^CD (\d{2,3}) (\d{1,3})$/;
// Pejabat negara: 'RI' + 1-2 digit. Contoh: 'RI 1', 'RI 17'.
const POLA_PEJABAT = /^RI (\d{1,2})$/;

/**
 * Validasi format plat nomor (hanya format, tanpa cek kode wilayah).
 *
 * @param {string} plat - Plat nomor, bentuk apa pun.
 * @returns {{ valid: boolean, alasan: string|null, jenis: string|null,
 *   ternormalisasi: string|null, kodeWilayah: string|null,
 *   nomor: number|null, seri: string|null }}
 */
function validasiPlat(plat) {
  let ternormalisasi;
  try {
    ternormalisasi = normalisasiPlat(plat);
  } catch (err) {
    return {
      valid: false, alasan: err.message, jenis: null,
      ternormalisasi: null, kodeWilayah: null, nomor: null, seri: null,
    };
  }

  const diplomatik = POLA_DIPLOMATIK.exec(ternormalisasi);
  if (diplomatik) {
    return {
      valid: true, alasan: null, jenis: 'diplomatik',
      ternormalisasi, kodeWilayah: 'CD',
      nomor: Number(diplomatik[2]), seri: diplomatik[1],
    };
  }

  const pejabat = POLA_PEJABAT.exec(ternormalisasi);
  if (pejabat) {
    return {
      valid: true, alasan: null, jenis: 'pejabat',
      ternormalisasi, kodeWilayah: 'RI',
      nomor: Number(pejabat[1]), seri: null,
    };
  }

  const sipil = POLA_SIPIL.exec(ternormalisasi);
  if (sipil) {
    return {
      valid: true, alasan: null, jenis: 'sipil',
      ternormalisasi, kodeWilayah: sipil[1],
      nomor: Number(sipil[2]), seri: sipil[3],
    };
  }

  return {
    valid: false,
    alasan: 'Format plat tidak dikenal. Format yang benar: KODE NOMOR SERI '
      + '(contoh: B 1234 ABC), CD 12 34 untuk diplomatik, atau RI 1 untuk pejabat.',
    jenis: null, ternormalisasi, kodeWilayah: null, nomor: null, seri: null,
  };
}

module.exports = { validasiPlat, POLA_SIPIL, POLA_DIPLOMATIK, POLA_PEJABAT };
