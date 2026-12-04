'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { cekGanjilGenap, ganjilGenapHariIni } = require('../src/lib/ganjilGenap');

// 2026-12-07 = Senin, 2026-12-08 = Selasa, 2026-12-05 = Sabtu (terverifikasi
// dengan `date -d` sebelum test ditulis).
const SENIN_PAGI = new Date(2026, 11, 7, 8, 0, 0); // Senin 08.00
const SENIN_SIANG = new Date(2026, 11, 7, 12, 0, 0); // Senin 12.00
const SENIN_SORE = new Date(2026, 11, 7, 17, 30, 0); // Senin 17.30
const SELASA_PAGI = new Date(2026, 11, 8, 8, 0, 0); // Selasa 08.00
const SABTU_PAGI = new Date(2026, 11, 5, 8, 0, 0); // Sabtu 08.00
const SENIN_TANPA_JAM = new Date(2026, 11, 7); // Senin 00.00.00

describe('cekGanjilGenap — aturan tanggal', () => {
  it('plat ganjil boleh di tanggal ganjil (Senin 7 Des, jam berlaku)', () => {
    const hasil = cekGanjilGenap('B 1235 ABC', SENIN_PAGI);
    assert.equal(hasil.berlaku, true);
    assert.equal(hasil.boleh, true);
    assert.equal(hasil.tanggal, '2026-12-07');
  });

  it('plat ganjil tidak boleh di tanggal genap (Selasa 8 Des)', () => {
    const hasil = cekGanjilGenap('B 1235 ABC', SELASA_PAGI);
    assert.equal(hasil.berlaku, true);
    assert.equal(hasil.boleh, false);
  });

  it('plat genap boleh di tanggal genap, tidak boleh di tanggal ganjil', () => {
    assert.equal(cekGanjilGenap('B 1234 ABC', SELASA_PAGI).boleh, true);
    assert.equal(cekGanjilGenap('B 1234 ABC', SENIN_PAGI).boleh, false);
  });
});

describe('cekGanjilGenap — akhir pekan & libur', () => {
  it('Sabtu: aturan tidak berlaku, semua plat boleh', () => {
    const hasil = cekGanjilGenap('B 1235 ABC', SABTU_PAGI);
    assert.equal(hasil.berlaku, false);
    assert.equal(hasil.boleh, true);
    assert.match(hasil.alasan, /Akhir pekan/);
  });

  it('hari libur dari opsi tanggalLibur: aturan tidak berlaku', () => {
    const hasil = cekGanjilGenap('B 1235 ABC', SELASA_PAGI, {
      tanggalLibur: ['2026-12-08'],
    });
    assert.equal(hasil.berlaku, false);
    assert.equal(hasil.boleh, true);
    assert.match(hasil.alasan, /Hari libur/);
  });
});

describe('cekGanjilGenap — jam', () => {
  it('di luar jam berlaku (Senin 12.00): aturan tidak berlaku', () => {
    const hasil = cekGanjilGenap('B 1235 ABC', SENIN_SIANG);
    assert.equal(hasil.berlaku, false);
    assert.equal(hasil.boleh, true);
    assert.match(hasil.alasan, /Di luar jam/);
  });

  it('jam sore 17.30 masuk jam berlaku', () => {
    const hasil = cekGanjilGenap('B 1235 ABC', SENIN_SORE);
    assert.equal(hasil.berlaku, true);
    assert.equal(hasil.boleh, true);
  });

  it('tanggal tanpa jam (00.00.00): jam tidak dicek', () => {
    const hasil = cekGanjilGenap('B 1235 ABC', SENIN_TANPA_JAM);
    assert.equal(hasil.jamDicek, false);
    assert.equal(hasil.berlaku, true);
    assert.equal(hasil.boleh, true);
  });
});

describe('cekGanjilGenap — pengecualian', () => {
  it('plat diplomatik dibebaskan', () => {
    const hasil = cekGanjilGenap('CD 12 34', SENIN_PAGI);
    assert.equal(hasil.boleh, true);
    assert.match(hasil.alasan, /diplomatik/);
  });

  it('plat pejabat dibebaskan', () => {
    const hasil = cekGanjilGenap('RI 1', SELASA_PAGI);
    assert.equal(hasil.boleh, true);
    assert.match(hasil.alasan, /pejabat/);
  });

  it('plat tidak valid: tidak boleh, dengan alasan', () => {
    const hasil = cekGanjilGenap('ZZ 1234 ABC', SENIN_PAGI);
    assert.equal(hasil.boleh, false);
    assert.match(hasil.alasan, /tidak valid/);
  });

  it('melempar TypeError untuk tanggal tidak valid', () => {
    assert.throws(() => cekGanjilGenap('B 1234 ABC', new Date('ngawur')), TypeError);
    assert.throws(() => cekGanjilGenap('B 1234 ABC', '2026-12-07'), TypeError);
  });
});

describe('ganjilGenapHariIni', () => {
  it('mengembalikan hasil dengan tanggal hari ini', () => {
    const hasil = ganjilGenapHariIni('B 1234 ABC');
    const hariIni = new Date();
    const tanggal = `${hariIni.getFullYear()}-${String(hariIni.getMonth() + 1).padStart(2, '0')}-${String(hariIni.getDate()).padStart(2, '0')}`;
    assert.equal(hasil.tanggal, tanggal);
    assert.equal(typeof hasil.boleh, 'boolean');
  });
});
