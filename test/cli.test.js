'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const path = require('node:path');

const BIN = path.join(__dirname, '..', 'bin', 'id-plat.js');

function jalankan(...args) {
  return execFileSync('node', [BIN, ...args], { encoding: 'utf8' });
}

describe('CLI id-plat', () => {
  it('menampilkan info lengkap satu plat', () => {
    const out = jalankan('B 1234 PQR');
    assert.match(out, /B 1234 PQR/);
    assert.match(out, /DKI Jakarta/);
    assert.match(out, /Jakarta Pusat/);
    assert.match(out, /genap/);
  });

  it('--help menampilkan bantuan', () => {
    const out = jalankan('--help');
    assert.match(out, /Pemakaian/);
    assert.match(out, /--ganjil-genap/);
    assert.match(out, /--list/);
  });

  it('--list menampilkan 58 kode wilayah', () => {
    const out = jalankan('--list');
    assert.match(out, /58 kode/);
    assert.match(out, /DK\s+Bali/);
    assert.match(out, /B\s+DKI Jakarta/);
  });

  it('--ganjil-genap menampilkan status hari ini', () => {
    const out = jalankan('--ganjil-genap', 'B 1235 ABC');
    assert.match(out, /B 1235 ABC/);
    assert.match(out, /Status\s+:/);
    assert.match(out, /Jam berlaku/);
  });

  it('plat cantik ditandai di output', () => {
    const out = jalankan('B 7777 ABC');
    assert.match(out, /Plat cantik\s+: ya \(kembar/);
  });

  it('plat tidak valid keluar dengan kode 1', () => {
    assert.throws(() => jalankan('ZZ 1234 ABC'), (err) => err.status === 1);
  });
});
