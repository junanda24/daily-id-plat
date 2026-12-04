'use strict';

// Contoh pemakaian id-plat — jalankan dengan: node example.js
const {
  parsePlat,
  lookupWilayah,
  cariWilayah,
  listWilayah,
  cekGanjilGenap,
  isPlatCantik,
} = require('./index.js');

// 1. Bedah satu plat sampai ke daerahnya.
console.log(parsePlat('B 1234 PQR'));
// -> ternormalisasi 'B 1234 PQR', wilayah.provinsi 'DKI Jakarta',
//    wilayah.detailSeri 'Jakarta Pusat', ganjilGenap 'genap'.

// 2. Input berantakan tetap kebaca.
console.log(parsePlat('b1234abc').ternormalisasi); // 'B 1234 ABC'

// 3. Cari wilayah berdasarkan nama kota.
console.log(cariWilayah('Bandung').map((w) => w.kode)); // ['D']

// 4. Daftar semua kode wilayah (58 kode).
console.log(`Jumlah kode wilayah: ${listWilayah().length}`);

// 5. Cek ganjil-genap Jakarta untuk tanggal tertentu.
//    2026-12-07 adalah Senin; jam 08.00 masuk jam berlaku.
console.log(cekGanjilGenap('B 1235 ABC', new Date('2026-12-07T08:00:00')));
// -> boleh: true (tanggal 7 ganjil, plat 1235 ganjil)

// 6. Deteksi plat cantik.
console.log(isPlatCantik('B 7777 ABC')); // { cantik: true, pola: ['kembar'] }
console.log(isPlatCantik('DK 1234 AB')); // { cantik: true, pola: ['urut-naik'] }

// 7. Lookup langsung per kode.
console.log(lookupWilayah('DK').provinsi); // 'Bali'
