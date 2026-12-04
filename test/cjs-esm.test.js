'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');

describe('CJS dan ESM memberi hasil identik', () => {
  it('parsePlat sama di kedua entry point', async () => {
    const cjs = require('../index.js');
    const esm = await import('../index.mjs');
    const plat = 'B 1234 PQR';
    assert.deepEqual(esm.parsePlat(plat), cjs.parsePlat(plat));
    assert.deepEqual(esm.listWilayah().length, cjs.listWilayah().length);
    assert.deepEqual(
      esm.cekGanjilGenap('B 1235 ABC', new Date(2026, 11, 7, 8, 0, 0)),
      cjs.cekGanjilGenap('B 1235 ABC', new Date(2026, 11, 7, 8, 0, 0)),
    );
    assert.deepEqual(esm.isPlatCantik('B 7777 ABC'), cjs.isPlatCantik('B 7777 ABC'));
  });

  it('semua fungsi publik tersedia di kedua entry point', async () => {
    const cjs = require('../index.js');
    const esm = await import('../index.mjs');
    const fungsi = [
      'normalisasiPlat', 'validasiPlat', 'lookupWilayah', 'listWilayah',
      'cariWilayah', 'parsePlat', 'cekGanjilGenap', 'ganjilGenapHariIni',
      'isPlatCantik',
    ];
    for (const nama of fungsi) {
      assert.equal(typeof cjs[nama], 'function', `CJS: ${nama}`);
      assert.equal(typeof esm[nama], 'function', `ESM: ${nama}`);
    }
  });
});
