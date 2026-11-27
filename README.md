[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Elluddd/national-statistics-20261127/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Elluddd/national-statistics-20261127/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

# Statistik Indonesia — Data Nasional

Situs statistik nasional Indonesia: ringkasan, populasi, ekonomi, ketenagakerjaan, harga & inflasi, dan daerah — dalam satu aplikasi statis yang berjalan offline di browser desktop maupun HP, tanpa permintaan jaringan dan tanpa library eksternal.

Entry untuk kompetisi make.fun **[Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539)**.

## Yang ada di situs

- **Ringkasan** — 8 kartu indikator kunci (penduduk, PDB, PDB per kapita, pertumbuhan, inflasi, pengangguran, kemiskinan, harapan hidup), grafik pertumbuhan PDB 2019–2024, dan pangsa sektor PDB.
- **Populasi** — jumlah penduduk 2020–2024, struktur umur (bonus demografi), dan sebaran penduduk antar pulau.
- **Ekonomi** — PDB nominal dan pertumbuhan 2019–2024, struktur sektor, dan **perbandingan dua tahun** (pilih tahun A dan B).
- **Ketenagakerjaan** — pengangguran terbuka, penduduk bekerja, formal vs informal, dan tren kemiskinan 2024–2025.
- **Harga & Inflasi** — inflasi rata-rata tahunan 2021–2025 dan pendorong harga Desember 2024.
- **Daerah** — tabel **32 provinsi** yang bisa dicari dan diurutkan (klik judul kolom), grafik 10 provinsi terpadat, dan **perbandingan dua provinsi**.

Semua grafik digambar dengan canvas (kode sendiri, tanpa library). Semua kontrol berfungsi sepenuhnya di sisi klien.

## Angka — asli dan bersumber

| Indikator | Nilai | Tahun | Sumber |
|---|---|---|---|
| Penduduk | 283.487.931 | 2024 | World Bank |
| PDB | US$1.396,3 miliar | 2024 | World Bank |
| PDB per kapita | US$4.925 | 2024 | World Bank |
| Pertumbuhan PDB | 5,03% | 2024 | World Bank / BPS |
| Inflasi rata-rata | 2,3% | 2024 | FocusEconomics / Macrobond |
| Pengangguran terbuka | 4,76% | Feb 2025 | BPS (Sakernas) |
| Penduduk miskin | 8,47% (23,85 jt orang) | Mar 2025 | BPS |
| Harapan hidup | 71,3 tahun | 2024 | World Bank |
| Provinsi terpadat | Jawa Barat, 50,3 jt | 2024 | Wikidata |

Tidak ada angka yang diestimasi sendiri. Setiap halaman mencantumkan sumber dan tahun datanya; daftar sumber lengkap ada di footer situs. Situs ini bukan situs resmi BPS atau World Bank.

## Menjalankan

```sh
# Layani app/ secara lokal (server statis apa pun bisa; tanpa build step)
python3 -m http.server 8080 -d app
# lalu buka http://localhost:8080
```

Serahkan entry:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` hanya menyalin `app/` + `screenshots/` ke direktori output dan menulis `dossier.json` via `buildDossier` dari `vendor/makefun-frontend.ts` (salinan kit yang tidak diubah).

## Struktur

```
app/
  index.html   # kerangka + navigasi + footer sumber
  style.css    # gaya (responsif, HP + desktop)
  data.js      # semua angka + sumbernya
  charts.js    # grafik canvas (garis, batang, batang horizontal)
  app.js       # router hash + semua tampilan dan kontrol
vendor/
  makefun-frontend.ts   # salinan kit, tidak diubah
screenshots/  # 3 render asli dari kode situs sendiri
main.ts        # penyalin + penulis dossier
```

## Lisensi

MIT — lihat `LICENSE`.
