'use strict';

/**
 * Data kode wilayah plat nomor kendaraan Indonesia (TNKB).
 *
 * Sumber (disilangkan, diperbarui 2025-2026):
 * - Gridoto/Otomotifnet, "Daftar Lengkap Plat Nomor Kendaraan di Indonesia"
 * - Traveloka, "Daftar Kode Plat Nomor Polisi Seluruh Indonesia"
 * - Suzuki Indonesia, "Daftar Lengkap Plat Nomor Seluruh Daerah di Indonesia"
 *
 * Catatan kejujuran data:
 * - `daerah` adalah ringkasan wilayah cakupan kode, `kotaKabupaten` adalah
 *   daftar kota/kabupaten utama, bukan sensus lengkap.
 * - Kode Papua mengikuti pemekaran 2022: DS = Papua, PA = Papua Barat,
 *   PB = Papua Barat Daya.
 */

const WILAYAH = Object.freeze([
  ...require('./sumatera'),
  ...require('./jawaBarat'),
  ...require('./jawaTengah'),
  ...require('./jawaTimur'),
  ...require('./baliNusaTenggara'),
  ...require('./kalimantan'),
  ...require('./sulawesi'),
  ...require('./malukuPapua'),
]);

module.exports = { WILAYAH };
