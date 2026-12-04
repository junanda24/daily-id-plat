'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { normalisasiPlat } = require('../src/lib/normalisasi');

describe('normalisasiPlat', () => {
  it('merapikan spasi dan huruf kecil', () => {
    assert.equal(normalisasiPlat('b 1234 abc'), 'B 1234 ABC');
    assert.equal(normalisasiPlat('  ab   123   cd  '), 'AB 123 CD');
  });

  it('menerima plat tanpa spasi dan dengan tanda hubung', () => {
    assert.equal(normalisasiPlat('b1234abc'), 'B 1234 ABC');
    assert.equal(normalisasiPlat('B-1234-ABC'), 'B 1234 ABC');
    assert.equal(normalisasiPlat('DK-1234-AB'), 'DK 1234 AB');
  });

  it('melempar TypeError untuk input bukan string atau kosong', () => {
    assert.throws(() => normalisasiPlat(1234), TypeError);
    assert.throws(() => normalisasiPlat(null), TypeError);
    assert.throws(() => normalisasiPlat('   '), TypeError);
    assert.throws(() => normalisasiPlat(''), TypeError);
  });
});
