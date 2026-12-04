'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { parsePlat } = require('../src/lib/parse');

describe('parsePlat — sipil', () => {
  it('membongkar plat Jakarta sampai provinsi', () => {
    const hasil = parsePlat('B 1234 ABC');
    assert.equal(hasil.valid, true);
    assert.equal(hasil.ternormalisasi, 'B 1234 ABC');
    assert.equal(hasil.kodeWilayah, 'B');
    assert.equal(hasil.nomor, 1234);
    assert.equal(hasil.seri, 'ABC');
    assert.equal(hasil.ganjilGenap, 'genap');
    assert.equal(hasil.jenis, 'sipil');
    assert.equal(hasil.wilayah.provinsi, 'DKI Jakarta');
  });

  it('menentukan ganjil dari digit terakhir nomor', () => {
    assert.equal(parsePlat('B 1235 ABC').ganjilGenap, 'ganjil');
    assert.equal(parsePlat('B 1230 ABC').ganjilGenap, 'genap'); // 0 = genap
  });

  it('menerima input berantakan', () => {
    const hasil = parsePlat('b1234abc');
    assert.equal(hasil.valid, true);
    assert.equal(hasil.ternormalisasi, 'B 1234 ABC');
  });

  it('membaca detail seri Jakarta Pusat dari huruf P', () => {
    assert.equal(parsePlat('B 1234 PQR').wilayah.detailSeri, 'Jakarta Pusat');
  });

  it('membaca detail seri Depok dari huruf Z', () => {
    assert.equal(parsePlat('B 1234 ZZZ').wilayah.detailSeri, 'Kota Depok');
  });

  it('membaca detail seri Kota Bekasi dari huruf K', () => {
    assert.equal(parsePlat('B 1234 KLM').wilayah.detailSeri, 'Kota Bekasi');
  });

  it('membaca detail seri Kota Bogor dari rentang A-E', () => {
    assert.equal(parsePlat('F 1234 BCD').wilayah.detailSeri, 'Kota Bogor');
  });

  it('membaca detail seri Kabupaten Cianjur dari rentang W-Z', () => {
    assert.equal(parsePlat('F 1234 XYZ').wilayah.detailSeri, 'Kabupaten Cianjur');
  });

  it('membaca detail seri Kota Bandung dari rentang A-M', () => {
    assert.equal(parsePlat('D 1234 JKL').wilayah.detailSeri, 'Kota Bandung');
  });

  it('membaca detail seri Kota Cimahi dari huruf S/T', () => {
    assert.equal(parsePlat('D 1234 STU').wilayah.detailSeri, 'Kota Cimahi');
  });

  it('membaca detail seri Sleman dari huruf E', () => {
    assert.equal(parsePlat('AB 1234 EFG').wilayah.detailSeri, 'Kabupaten Sleman');
  });

  it('detailSeri null bila huruf seri tidak ada di peta', () => {
    // Huruf A tidak terpetakan untuk kode B.
    assert.equal(parsePlat('B 1234 ABC').wilayah.detailSeri, null);
    // Kode DK tidak punya peta seri sama sekali.
    assert.equal(parsePlat('DK 1234 ABC').wilayah.detailSeri, null);
  });

  it('menolak kode wilayah yang tidak dikenal', () => {
    const hasil = parsePlat('ZZ 1234 ABC');
    assert.equal(hasil.valid, false);
    assert.match(hasil.alasan, /tidak dikenal/);
  });
});

describe('parsePlat — khusus', () => {
  it('mengenali plat diplomatik', () => {
    const hasil = parsePlat('CD 12 34');
    assert.equal(hasil.valid, true);
    assert.equal(hasil.jenis, 'diplomatik');
    assert.equal(hasil.wilayah.provinsi, 'Korps Diplomatik');
  });

  it('mengenali plat pejabat', () => {
    const hasil = parsePlat('RI 17');
    assert.equal(hasil.valid, true);
    assert.equal(hasil.jenis, 'pejabat');
  });
});
