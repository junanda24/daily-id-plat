'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { lookupWilayah, listWilayah, cariWilayah } = require('../src/lib/wilayah');

describe('lookupWilayah', () => {
  it('mengembalikan wilayah untuk kode yang dikenal', () => {
    const b = lookupWilayah('B');
    assert.equal(b.provinsi, 'DKI Jakarta');
    assert.equal(b.pulau, 'Jawa');
    assert.ok(b.kotaKabupaten.includes('Jakarta Pusat'));
  });

  it('menerima huruf kecil dan spasi', () => {
    assert.equal(lookupWilayah(' dk ').provinsi, 'Bali');
  });

  it('mengembalikan null untuk kode tidak dikenal', () => {
    assert.equal(lookupWilayah('ZZ'), null);
    assert.equal(lookupWilayah(''), null);
    assert.equal(lookupWilayah(123), null);
  });
});

describe('listWilayah', () => {
  it('memuat tepat 58 kode wilayah', () => {
    assert.equal(listWilayah().length, 58);
  });

  it('tidak ada kode yang duplikat', () => {
    const kode = listWilayah().map((w) => w.kode);
    assert.equal(new Set(kode).size, kode.length);
  });

  it('semua entri punya field wajib', () => {
    for (const w of listWilayah()) {
      assert.ok(typeof w.kode === 'string' && w.kode.length > 0);
      assert.ok(typeof w.provinsi === 'string' && w.provinsi.length > 0);
      assert.ok(typeof w.pulau === 'string' && w.pulau.length > 0);
      assert.ok(typeof w.daerah === 'string' && w.daerah.length > 0);
      assert.ok(Array.isArray(w.kotaKabupaten) && w.kotaKabupaten.length > 0);
    }
  });

  it('mencakup semua pulau besar', () => {
    const pulau = new Set(listWilayah().map((w) => w.pulau));
    for (const p of ['Sumatera', 'Jawa', 'Kalimantan', 'Sulawesi', 'Papua']) {
      assert.ok(pulau.has(p), `pulau ${p} harus ada`);
    }
  });
});

describe('cariWilayah', () => {
  it('mencari berdasarkan nama kota', () => {
    const hasil = cariWilayah('Bandung');
    assert.ok(hasil.some((w) => w.kode === 'D'));
  });

  it('mencari berdasarkan nama provinsi (case-insensitive)', () => {
    const hasil = cariWilayah('bali');
    assert.ok(hasil.some((w) => w.kode === 'DK'));
  });

  it('mencari berdasarkan nama kota di dalam daftar', () => {
    const hasil = cariWilayah('Surabaya');
    assert.deepEqual(hasil.map((w) => w.kode), ['L']);
  });

  it('mengembalikan array kosong bila tidak ada yang cocok', () => {
    assert.deepEqual(cariWilayah('Atlantis'), []);
    assert.deepEqual(cariWilayah(''), []);
  });
});
