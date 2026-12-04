'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { isPlatCantik } = require('../src/lib/platCantik');

describe('isPlatCantik', () => {
  it('mendeteksi angka kembar', () => {
    const hasil = isPlatCantik('B 7777 ABC');
    assert.equal(hasil.cantik, true);
    assert.ok(hasil.pola.includes('kembar'));
  });

  it('mendeteksi urut naik', () => {
    const hasil = isPlatCantik('DK 1234 AB');
    assert.equal(hasil.cantik, true);
    assert.ok(hasil.pola.includes('urut-naik'));
  });

  it('mendeteksi urut turun', () => {
    const hasil = isPlatCantik('B 4321 ABC');
    assert.equal(hasil.cantik, true);
    assert.ok(hasil.pola.includes('urut-turun'));
  });

  it('mendeteksi palindrom', () => {
    const hasil = isPlatCantik('B 1221 ABC');
    assert.equal(hasil.cantik, true);
    assert.ok(hasil.pola.includes('palindrom'));
  });

  it('angka kembar sekaligus palindrom dilaporkan dua-duanya', () => {
    const hasil = isPlatCantik('B 1111 ABC');
    assert.ok(hasil.pola.includes('kembar'));
    assert.ok(hasil.pola.includes('palindrom'));
  });

  it('nomor biasa bukan plat cantik', () => {
    const hasil = isPlatCantik('B 4826 ABC');
    assert.equal(hasil.cantik, false);
    assert.deepEqual(hasil.pola, []);
  });

  it('plat tidak valid bukan plat cantik', () => {
    const hasil = isPlatCantik('ZZ 7777 ABC');
    assert.equal(hasil.cantik, false);
    assert.equal(hasil.nomor, 7777);
  });

  it('plat diplomatik bukan plat cantik', () => {
    assert.equal(isPlatCantik('CD 12 34').cantik, false);
  });
});
