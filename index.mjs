import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const idPlat = require('./src/index.js');

export const {
  normalisasiPlat,
  validasiPlat,
  lookupWilayah,
  listWilayah,
  cariWilayah,
  parsePlat,
  cekGanjilGenap,
  ganjilGenapHariIni,
  isPlatCantik,
} = idPlat;

export default idPlat;
