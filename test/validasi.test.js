'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { validasiPlat } = require('../src/lib/validasi');

describe('validasiPlat — sipil', () => {
  it('menerima format baku 1-2 huruf + 1-4 digit + 1-3 huruf', () => {
    const hasil = validasiPlat('B 1234 ABC');
    assert.equal(hasil.valid, true);
    assert.equal(hasil.jenis, 'sipil');
    assert.equal(hasil.kodeWilayah, 'B');
    assert.equal(hasil.nomor, 1234);
    assert.equal(hasil.seri, 'ABC');
  });

  it('menerima nomor 1 digit dan seri 1 huruf', () => {
    const hasil = validasiPlat('L 1 A');
    assert.equal(hasil.valid, true);
    assert.equal(hasil.nomor, 1);
    assert.equal(hasil.seri, 'A');
  });

  it('menerima kode 2 huruf dan nomor 4 digit', () => {
    const hasil = validasiPlat('AB 123 CD');
    assert.equal(hasil.valid, true);
    assert.equal(hasil.kodeWilayah, 'AB');
  });
});

describe('validasiPlat — khusus', () => {
  it('menerima plat diplomatik CD', () => {
    const hasil = validasiPlat('CD 12 34');
    assert.equal(hasil.valid, true);
    assert.equal(hasil.jenis, 'diplomatik');
    assert.equal(hasil.kodeWilayah, 'CD');
    assert.equal(hasil.nomor, 34);
  });

  it('menerima plat pejabat RI', () => {
    const hasil = validasiPlat('RI 1');
    assert.equal(hasil.valid, true);
    assert.equal(hasil.jenis, 'pejabat');
    assert.equal(hasil.nomor, 1);
  });
});

describe('validasiPlat — ditolak', () => {
  it('menolak kode 3 huruf', () => {
    assert.equal(validasiPlat('BBB 1234 ABC').valid, false);
  });

  it('menolak nomor 5 digit', () => {
    assert.equal(validasiPlat('B 12345 ABC').valid, false);
  });

  it('menolak plat tanpa nomor', () => {
    assert.equal(validasiPlat('B ABC').valid, false);
  });

  it('menolak karakter aneh dan string kosong', () => {
    assert.equal(validasiPlat('B @123 ABC').valid, false);
    assert.equal(validasiPlat('').valid, false);
  });

  it('alasan penolakan berbahasa Indonesia', () => {
    const hasil = validasiPlat('B 12345 ABC');
    assert.match(hasil.alasan, /Format plat tidak dikenal/);
    assert.equal(hasil.ternormalisasi, 'B 12345 ABC');
  });
});
