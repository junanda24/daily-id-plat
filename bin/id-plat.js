#!/usr/bin/env node
'use strict';

const { parsePlat } = require('../src/lib/parse');
const { listWilayah } = require('../src/lib/wilayah');
const { cekGanjilGenap } = require('../src/lib/ganjilGenap');
const { isPlatCantik } = require('../src/lib/platCantik');

const BANTUAN = `id-plat — cek plat nomor kendaraan Indonesia

Pemakaian:
  id-plat "B 1234 ABC"            Bedah satu plat sampai ke daerahnya
  id-plat --ganjil-genap "B 1235 ABC"
                                  Cek boleh lewat di Jakarta hari ini atau tidak
  id-plat --list                  Daftar 58 kode wilayah
  id-plat --help                  Tampilkan bantuan ini
`;

function tampilkanParse(plat) {
  const hasil = parsePlat(plat);
  if (!hasil.valid) {
    console.log(`Plat tidak valid: ${hasil.alasan}`);
    process.exitCode = 1;
    return;
  }
  console.log(`Plat          : ${hasil.ternormalisasi}`);
  console.log(`Jenis         : ${hasil.jenis}`);
  if (hasil.ganjilGenap) console.log(`Ganjil/genap   : ${hasil.ganjilGenap}`);
  if (hasil.wilayah) {
    console.log(`Provinsi      : ${hasil.wilayah.provinsi}`);
    console.log(`Daerah        : ${hasil.wilayah.daerah}`);
    if (hasil.wilayah.detailSeri) console.log(`Detail seri   : ${hasil.wilayah.detailSeri}`);
    if (hasil.wilayah.kotaKabupaten.length > 0) {
      console.log(`Kota/kab      : ${hasil.wilayah.kotaKabupaten.join(', ')}`);
    }
  }
  const cantik = isPlatCantik(plat);
  if (cantik.cantik) console.log(`Plat cantik   : ya (${cantik.pola.join(', ')})`);
}

function tampilkanGanjilGenap(plat) {
  const hasil = cekGanjilGenap(plat, new Date());
  console.log(`Plat          : ${plat}`);
  console.log(`Tanggal       : ${hasil.tanggal}`);
  console.log(`Status        : ${hasil.boleh ? 'BOLEH lewat' : 'TIDAK BOLEH lewat'}`);
  console.log(`Keterangan    : ${hasil.alasan}`);
  console.log(`Jam berlaku   : ${hasil.jamBerlaku} (Senin-Jumat, kecuali libur)`);
}

function tampilkanDaftar() {
  const daftar = listWilayah();
  console.log(`Kode wilayah plat nomor Indonesia (${daftar.length} kode):\n`);
  for (const w of daftar) {
    console.log(`${w.kode.padEnd(4)} ${w.provinsi} — ${w.daerah}`);
  }
}

function main(argv) {
  const args = argv.slice(2);
  if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
    console.log(BANTUAN);
    return;
  }
  if (args.includes('--list')) {
    tampilkanDaftar();
    return;
  }
  const indeksGanjilGenap = args.indexOf('--ganjil-genap');
  if (indeksGanjilGenap !== -1) {
    const plat = args[indeksGanjilGenap + 1];
    if (!plat) {
      console.error('Isi platnya dulu: id-plat --ganjil-genap "B 1235 ABC"');
      process.exitCode = 1;
      return;
    }
    tampilkanGanjilGenap(plat);
    return;
  }
  tampilkanParse(args.join(' '));
}

main(process.argv);
