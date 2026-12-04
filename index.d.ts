/**
 * id-plat — parser & info plat nomor kendaraan Indonesia.
 * Type definitions.
 */

export interface Wilayah {
  kode: string;
  provinsi: string;
  pulau: string;
  daerah: string;
  kotaKabupaten: string[];
  /** Kota/kabupaten spesifik dari huruf pertama seri (B, F, D, AB saja). */
  detailSeri?: string | null;
}

export interface HasilValidasi {
  valid: boolean;
  alasan: string | null;
  jenis: 'sipil' | 'diplomatik' | 'pejabat' | null;
  ternormalisasi: string | null;
  kodeWilayah: string | null;
  nomor: number | null;
  seri: string | null;
}

export interface HasilParse extends Omit<HasilValidasi, 'jenis'> {
  input: string;
  ganjilGenap: 'ganjil' | 'genap' | null;
  jenis: 'sipil' | 'diplomatik' | 'pejabat' | null;
  wilayah: Wilayah | null;
}

export interface HasilGanjilGenap {
  boleh: boolean;
  berlaku: boolean;
  alasan: string;
  ganjilGenap: 'ganjil' | 'genap' | null;
  tanggal: string;
  jamDicek: boolean;
  jamBerlaku: string;
}

export interface HasilPlatCantik {
  cantik: boolean;
  pola: Array<'kembar' | 'urut-naik' | 'urut-turun' | 'palindrom'>;
  nomor: number | null;
  ternormalisasi: string | null;
}

export interface OpsiGanjilGenap {
  /** Daftar hari libur nasional 'YYYY-MM-DD' (SKB 3 Menteri, berubah tiap tahun). */
  tanggalLibur?: string[];
}

export function normalisasiPlat(input: string): string;
export function validasiPlat(plat: string): HasilValidasi;
export function lookupWilayah(kode: string): Wilayah | null;
export function listWilayah(): Wilayah[];
export function cariWilayah(kataKunci: string): Wilayah[];
export function parsePlat(plat: string): HasilParse;
export function cekGanjilGenap(plat: string, tanggal?: Date, opsi?: OpsiGanjilGenap): HasilGanjilGenap;
export function ganjilGenapHariIni(plat: string, opsi?: OpsiGanjilGenap): HasilGanjilGenap;
export function isPlatCantik(plat: string): HasilPlatCantik;
