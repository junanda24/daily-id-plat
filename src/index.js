'use strict';

const { normalisasiPlat } = require('./lib/normalisasi');
const { validasiPlat } = require('./lib/validasi');
const { lookupWilayah, listWilayah, cariWilayah } = require('./lib/wilayah');
const { parsePlat } = require('./lib/parse');
const { cekGanjilGenap, ganjilGenapHariIni } = require('./lib/ganjilGenap');
const { isPlatCantik } = require('./lib/platCantik');

module.exports = {
  normalisasiPlat,
  validasiPlat,
  lookupWilayah,
  listWilayah,
  cariWilayah,
  parsePlat,
  cekGanjilGenap,
  ganjilGenapHariIni,
  isPlatCantik,
};
