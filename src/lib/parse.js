'use strict';

const { validasiPlat } = require('./validasi');
const { lookupWilayah } = require('./wilayah');
const { cariDetailSeri } = require('../data/seri');

/**
 * Bedah satu plat nomor sampai ke info lengkapnya.
 *
 * @param {string} plat - Plat nomor, bentuk apa pun ('b1234abc' juga bisa).
 * @returns {{
 *   valid: boolean, alasan: string|null, input: string,
 *   ternormalisasi: string|null, kodeWilayah: string|null,
 *   nomor: number|null, seri: string|null,
 *   ganjilGenap: 'ganjil'|'genap'|null,
 *   jenis: 'sipil'|'diplomatik'|'pejabat'|null,
 *   wilayah: object|null
 * }}
 *
 * `wilayah` berisi `{ kode, provinsi, pulau, daerah, kotaKabupaten,
 * detailSeri }`. `detailSeri` adalah kota/kabupaten spesifik dari huruf
 * pertama seri (hanya untuk kode B, F, D, AB); null bila tidak ada datanya.
 */
function parsePlat(plat) {
  const hasil = validasiPlat(plat);
  const dasar = {
    valid: hasil.valid,
    alasan: hasil.alasan,
    input: typeof plat === 'string' ? plat : String(plat),
    ternormalisasi: hasil.ternormalisasi,
    kodeWilayah: hasil.kodeWilayah,
    nomor: hasil.nomor,
    seri: hasil.seri,
    ganjilGenap: null,
    jenis: hasil.jenis,
    wilayah: null,
  };

  if (!hasil.valid) return dasar;

  if (hasil.jenis === 'diplomatik') {
    dasar.wilayah = {
      kode: 'CD', provinsi: 'Korps Diplomatik', pulau: '-',
      daerah: 'Perwakilan diplomatik asing di Indonesia',
      kotaKabupaten: [], detailSeri: null,
    };
    return dasar;
  }

  if (hasil.jenis === 'pejabat') {
    dasar.wilayah = {
      kode: 'RI', provinsi: 'Pejabat Negara', pulau: '-',
      daerah: 'Kendaraan pejabat negara Republik Indonesia',
      kotaKabupaten: [], detailSeri: null,
    };
    return dasar;
  }

  // Sipil: paritas dari digit terakhir nomor registrasi (0 = genap).
  dasar.ganjilGenap = hasil.nomor % 2 === 1 ? 'ganjil' : 'genap';

  const wilayah = lookupWilayah(hasil.kodeWilayah);
  if (!wilayah) {
    dasar.valid = false;
    dasar.alasan = `Kode wilayah '${hasil.kodeWilayah}' tidak dikenal. `
      + 'Periksa lagi huruf depan platnya.';
    return dasar;
  }

  const detailSeri = hasil.seri
    ? cariDetailSeri(hasil.kodeWilayah, hasil.seri[0])
    : null;

  dasar.wilayah = { ...wilayah, detailSeri };
  return dasar;
}

module.exports = { parsePlat };
