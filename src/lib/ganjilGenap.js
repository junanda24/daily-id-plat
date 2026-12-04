'use strict';

const { parsePlat } = require('./parse');

// Aturan ganjil-genap DKI Jakarta (Pergub DKI Jakarta 88/2019):
// Senin-Jumat (kecuali hari libur nasional), pukul 06.00-10.00 dan
// 16.00-21.00 WIB, untuk kendaraan bermotor roda empat atau lebih di ruas
// jalan yang ditetapkan. Plat ganjil lewat di tanggal ganjil, plat genap
// di tanggal genap. Plat diplomatik (CD) dan pejabat (RI) dikecualikan.
const JAM_PAGI = { mulai: 6, selesai: 10 };
const JAM_SORE = { mulai: 16, selesai: 21 };

function formatTanggal(date) {
  const tahun = date.getFullYear();
  const bulan = String(date.getMonth() + 1).padStart(2, '0');
  const hari = String(date.getDate()).padStart(2, '0');
  return `${tahun}-${bulan}-${hari}`;
}

function dalamJamBerlaku(date) {
  const jam = date.getHours() + date.getMinutes() / 60;
  const pagi = jam >= JAM_PAGI.mulai && jam < JAM_PAGI.selesai;
  const sore = jam >= JAM_SORE.mulai && jam < JAM_SORE.selesai;
  return pagi || sore;
}

/**
 * Cek apakah plat boleh melintas di Jakarta pada tanggal (dan jam) tertentu.
 *
 * @param {string} plat - Plat nomor kendaraan.
 * @param {Date} [tanggal=new Date()] - Tanggal (dan jam) yang dicek.
 *   Bila jam tepat 00.00.00, jam tidak dicek dan keputusan memakai aturan
 *   tanggal saja.
 * @param {object} [opsi] - Opsi tambahan.
 * @param {string[]} [opsi.tanggalLibur=[]] - Daftar hari libur nasional
 *   dalam format 'YYYY-MM-DD' (diubah tiap tahun lewat SKB 3 Menteri,
 *   jadi tidak di-hardcode di package ini).
 * @returns {{
 *   boleh: boolean, berlaku: boolean, alasan: string,
 *   ganjilGenap: 'ganjil'|'genap'|null,
 *   tanggal: string, jamDicek: boolean,
 *   jamBerlaku: string
 * }}
 */
function cekGanjilGenap(plat, tanggal = new Date(), opsi = {}) {
  const jamBerlaku = '06.00-10.00 & 16.00-21.00 WIB';
  const tanggalLibur = Array.isArray(opsi.tanggalLibur) ? opsi.tanggalLibur : [];

  if (!(tanggal instanceof Date) || Number.isNaN(tanggal.getTime())) {
    throw new TypeError('Tanggal harus berupa objek Date yang valid.');
  }

  const hasil = parsePlat(plat);
  const tanggalStr = formatTanggal(tanggal);
  const dasar = {
    boleh: false, berlaku: false, alasan: '',
    ganjilGenap: hasil.ganjilGenap, tanggal: tanggalStr,
    jamDicek: true, jamBerlaku,
  };

  if (!hasil.valid) {
    return { ...dasar, alasan: `Plat tidak valid: ${hasil.alasan}` };
  }

  if (hasil.jenis === 'diplomatik') {
    return { ...dasar, boleh: true, alasan: 'Plat diplomatik (CD) dibebaskan dari aturan ganjil-genap.' };
  }
  if (hasil.jenis === 'pejabat') {
    return { ...dasar, boleh: true, alasan: 'Plat pejabat negara (RI) dibebaskan dari aturan ganjil-genap.' };
  }

  const hari = tanggal.getDay(); // 0 = Minggu, 6 = Sabtu
  if (hari === 0 || hari === 6) {
    return { ...dasar, boleh: true, alasan: 'Akhir pekan: aturan ganjil-genap tidak berlaku.' };
  }

  if (tanggalLibur.includes(tanggalStr)) {
    return { ...dasar, boleh: true, alasan: 'Hari libur: aturan ganjil-genap tidak berlaku.' };
  }

  const jamDitentukan = tanggal.getHours() !== 0
    || tanggal.getMinutes() !== 0
    || tanggal.getSeconds() !== 0;
  if (jamDitentukan && !dalamJamBerlaku(tanggal)) {
    return { ...dasar, boleh: true, alasan: 'Di luar jam ganjil-genap (06.00-10.00 & 16.00-21.00 WIB).' };
  }
  if (!jamDitentukan) {
    dasar.jamDicek = false;
  }

  const tanggalGanjil = tanggal.getDate() % 2 === 1;
  const platGanjil = hasil.ganjilGenap === 'ganjil';
  const boleh = tanggalGanjil === platGanjil;
  return {
    ...dasar,
    berlaku: true,
    boleh,
    alasan: boleh
      ? `Tanggal ${tanggal.getDate()} (${tanggalGanjil ? 'ganjil' : 'genap'}) cocok dengan plat ${hasil.ganjilGenap}: boleh lewat.`
      : `Tanggal ${tanggal.getDate()} (${tanggalGanjil ? 'ganjil' : 'genap'}) tidak cocok dengan plat ${hasil.ganjilGenap}: tidak boleh lewat di jam ganjil-genap.`,
  };
}

/**
 * Cek status ganjil-genap plat untuk hari ini (jam sekarang).
 * @param {string} plat - Plat nomor kendaraan.
 * @param {object} [opsi] - Opsi yang sama dengan cekGanjilGenap.
 * @returns {object} Hasil yang sama dengan cekGanjilGenap.
 */
function ganjilGenapHariIni(plat, opsi = {}) {
  return cekGanjilGenap(plat, new Date(), opsi);
}

module.exports = { cekGanjilGenap, ganjilGenapHariIni, JAM_PAGI, JAM_SORE };
