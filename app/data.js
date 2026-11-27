// Data nasional Indonesia — semua angka dari sumber resmi yang tercantum.
// Sumber utama: World Bank (World Development Indicators, 2024),
// BPS-Statistics Indonesia (Sakernas, rilis pertumbuhan & kemiskinan),
// FocusEconomics/Macrobond (inflasi rata-rata tahunan), Wikidata (populasi provinsi 2024).
// Angka di sini TIDAK diestimasi sendiri: bila suatu angka tidak terverifikasi, ia tidak dimasukkan.

export const SOURCES = [
  { label: 'World Bank — World Development Indicators', note: 'Populasi, PDB, PDB per kapita, pertumbuhan, harapan hidup, urbanisasi (2024).' },
  { label: 'BPS-Statistics Indonesia', note: 'Pengangguran terbuka (Sakernas Feb 2025), kemiskinan (Mar 2025), struktur PDB 2022, inflasi Des 2024.' },
  { label: 'FocusEconomics / Macrobond', note: 'Inflasi rata-rata tahunan (CPI, annual variation, average of period).' },
  { label: 'Wikidata (ISO 3166-2:ID)', note: 'Populasi 32 provinsi yang diterbitkan untuk 2024.' },
];

export const OVERVIEW = {
  population: { value: 283487931, label: '283,5 juta', year: 2024, source: 'World Bank' },
  gdp: { value: 1396.3, label: 'US$1.396,3 miliar', year: 2024, source: 'World Bank' },
  gdpPerCapita: { value: 4925, label: 'US$4.925', year: 2024, source: 'World Bank' },
  gdpGrowth: { value: 5.03, label: '5,03%', year: 2024, source: 'World Bank / BPS' },
  inflationAvg: { value: 2.3, label: '2,3%', year: 2024, source: 'FocusEconomics / Macrobond' },
  unemployment: { value: 4.76, label: '4,76%', year: 'Feb 2025', source: 'BPS (Sakernas)' },
  poverty: { value: 8.47, label: '8,47%', year: 'Mar 2025', source: 'BPS' },
  lifeExpectancy: { value: 71.3, label: '71,3 tahun', year: 2024, source: 'World Bank' },
};

// Pertumbuhan PDB riil (% yoy). World Bank / BPS.
export const GDP_GROWTH = [
  { year: 2019, value: 5.02 },
  { year: 2020, value: -2.07 },
  { year: 2021, value: 3.7 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
];

// PDB nominal (miliar US$ saat ini). World Bank.
export const GDP_NOMINAL = [
  { year: 2019, value: 1119.1 },
  { year: 2020, value: 1059.1 },
  { year: 2021, value: 1186.5 },
  { year: 2022, value: 1319.1 },
  { year: 2023, value: 1371.2 },
  { year: 2024, value: 1396.3 },
];

// PDB per kapita (US$ saat ini). World Bank.
export const GDP_PER_CAPITA = [
  { year: 2019, value: 3851 },
  { year: 2020, value: 3739 },
  { year: 2021, value: 3851 },
  { year: 2022, value: 4025 },
  { year: 2023, value: 4193 },
  { year: 2024, value: 4925 },
];

// Struktur PDB menurut lapangan usaha, % (2022, BPS).
export const SECTORS = [
  { name: 'Industri pengolahan', share: 18.34 },
  { name: 'Perdagangan besar & eceran', share: 12.85 },
  { name: 'Pertanian, kehutanan & perikanan', share: 12.4 },
  { name: 'Pertambangan & penggalian', share: 12.22 },
  { name: 'Konstruksi', share: 9.77 },
  { name: 'Lainnya (11 lapangan usaha)', share: 34.42 },
];

// Populasi (juta jiwa). World Bank.
export const POPULATION_SERIES = [
  { year: 2020, value: 274.8 },
  { year: 2021, value: 276.8 },
  { year: 2022, value: 278.8 },
  { year: 2023, value: 281.2 },
  { year: 2024, value: 283.5 },
];

// Struktur umur, % penduduk (2024, World Bank).
export const AGE_GROUPS = [
  { group: '0–14 tahun', share: 24.6 },
  { group: '15–64 tahun', share: 68.1 },
  { group: '65 tahun ke atas', share: 7.3 },
];

// Inflasi rata-rata tahunan, % (CPI, FocusEconomics/Macrobond).
export const INFLATION_SERIES = [
  { year: 2021, value: 1.6 },
  { year: 2022, value: 4.2 },
  { year: 2023, value: 3.7 },
  { year: 2024, value: 2.3 },
  { year: 2025, value: 1.9 },
];

// Tingkat pengangguran terbuka, % (BPS, Sakernas).
export const UNEMPLOYMENT_SERIES = [
  { year: 2020, value: 7.07, label: '2020' },
  { year: 2024, value: 4.82, label: 'Feb 2024' },
  { year: 2025, value: 4.76, label: 'Feb 2025' },
  { year: 2025.5, value: 4.85, label: 'Agu 2025' },
];

// Tingkat kemiskinan, % (BPS).
export const POVERTY_SERIES = [
  { year: 2024, value: 9.03, label: 'Mar 2024' },
  { year: 2024.5, value: 8.57, label: 'Sep 2024' },
  { year: 2025, value: 8.47, label: 'Mar 2025' },
  { year: 2025.5, value: 8.25, label: 'Sep 2025' },
];

// Populasi provinsi 2024 (jiwa). Wikidata untuk 31 provinsi; Gorontalo dari TelluBase 2024.
export const PROVINCES = [
  { name: 'Jawa Barat', pop: 50345200, share: 17.6 },
  { name: 'Jawa Timur', pop: 41814500, share: 14.6 },
  { name: 'Jawa Tengah', pop: 37892300, share: 13.3 },
  { name: 'Sumatera Utara', pop: 15588500, share: 5.5 },
  { name: 'Banten', pop: 11834087, share: 4.1 },
  { name: 'DKI Jakarta', pop: 11135191, share: 3.9 },
  { name: 'Sulawesi Selatan', pop: 9463400, share: 3.3 },
  { name: 'Lampung', pop: 9419600, share: 3.3 },
  { name: 'Sumatera Selatan', pop: 8837300, share: 3.1 },
  { name: 'Riau', pop: 6728100, share: 2.4 },
  { name: 'Sumatera Barat', pop: 5836200, share: 2.0 },
  { name: 'Kalimantan Barat', pop: 5695500, share: 2.0 },
  { name: 'Nusa Tenggara Timur', pop: 5656000, share: 2.0 },
  { name: 'Nusa Tenggara Barat', pop: 5646000, share: 2.0 },
  { name: 'Aceh', pop: 5554800, share: 1.9 },
  { name: 'Papua', pop: 4542600, share: 1.6 },
  { name: 'Bali', pop: 4433300, share: 1.6 },
  { name: 'Kalimantan Selatan', pop: 4273400, share: 1.5 },
  { name: 'Kalimantan Timur', pop: 4045900, share: 1.4 },
  { name: 'DI Yogyakarta', pop: 3759500, share: 1.3 },
  { name: 'Jambi', pop: 3724300, share: 1.3 },
  { name: 'Sulawesi Tengah', pop: 3121800, share: 1.1 },
  { name: 'Kalimantan Tengah', pop: 2809700, share: 1.0 },
  { name: 'Sulawesi Tenggara', pop: 2793100, share: 1.0 },
  { name: 'Sulawesi Utara', pop: 2701800, share: 0.9 },
  { name: 'Kepulauan Riau', pop: 2183300, share: 0.8 },
  { name: 'Bengkulu', pop: 2112200, share: 0.7 },
  { name: 'Maluku', pop: 1945600, share: 0.7 },
  { name: 'Kepulauan Bangka Belitung', pop: 1531500, share: 0.5 },
  { name: 'Sulawesi Barat', pop: 1503200, share: 0.5 },
  { name: 'Gorontalo', pop: 1220000, share: 0.4 },
  { name: 'Kalimantan Utara', pop: 739800, share: 0.3 },
];

export function fmtInt(n) {
  return n.toLocaleString('id-ID');
}

export function fmtMillions(n) {
  return (n / 1e6).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + ' jt';
}
