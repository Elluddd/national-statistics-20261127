// Router + tampilan Statistik Indonesia. Satu halaman, rute hash, tanpa jaringan.
import {
  OVERVIEW, GDP_GROWTH, GDP_NOMINAL, GDP_PER_CAPITA, SECTORS,
  POPULATION_SERIES, AGE_GROUPS, INFLATION_SERIES,
  UNEMPLOYMENT_SERIES, POVERTY_SERIES, PROVINCES, fmtInt, fmtMillions,
} from './data.js';
import { lineChart, barChart, hbarChart } from './charts.js';

const view = document.getElementById('view');
window.__shotReady = false;

// ---- Negara bagian tabel provinsi ----
const tableState = { query: '', sortKey: 'pop', sortDir: -1 };

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function kpiCard(value, label, meta) {
  return `<div class="kpi"><div class="kpi-value">${value}</div><div class="kpi-label">${label}</div><div class="kpi-meta">${meta}</div></div>`;
}

function sourceNote(text) {
  return `<p class="source-note">Sumber: ${text}</p>`;
}

// ---- Halaman: Ringkasan ----
function renderOverview() {
  const o = OVERVIEW;
  view.innerHTML = `
    <h1>Indonesia dalam angka</h1>
    <p class="lede">Indonesia adalah negara berpenduduk terbesar keempat di dunia dan ekonomi terbesar di Asia Tenggara. Halaman ini merangkum angka-angka kuncinya — semuanya dari World Bank dan BPS, dengan tahun dan sumber tercantum.</p>
    <div class="kpis">
      ${kpiCard(o.population.label, 'Penduduk', '2024 · World Bank')}
      ${kpiCard(o.gdp.label, 'PDB', '2024 · World Bank')}
      ${kpiCard(o.gdpPerCapita.label, 'PDB per kapita', '2024 · World Bank')}
      ${kpiCard(o.gdpGrowth.label, 'Pertumbuhan PDB', '2024 · World Bank / BPS')}
      ${kpiCard(o.inflationAvg.label, 'Inflasi rata-rata', '2024 · FocusEconomics')}
      ${kpiCard(o.unemployment.label, 'Pengangguran terbuka', 'Feb 2025 · BPS')}
      ${kpiCard(o.poverty.label, 'Penduduk miskin', 'Mar 2025 · BPS')}
      ${kpiCard(o.lifeExpectancy.label, 'Harapan hidup', '2024 · World Bank')}
    </div>
    <div class="grid-2">
      <section class="card">
        <h2>Pertumbuhan PDB, 2019–2024</h2>
        <canvas class="chart" id="ch-growth" aria-label="Grafik garis pertumbuhan PDB"></canvas>
        <p class="source-note">Pertumbuhan PDB riil (% per tahun). Kontraksi −2,07% pada 2020 adalah dampak pandemi COVID-19; sejak 2022 pertumbuhan stabil di sekitar 5%. Sumber: World Bank / BPS.</p>
      </section>
      <section class="card">
        <h2>PDB menurut lapangan usaha, 2022</h2>
        <canvas class="chart" id="ch-sectors" aria-label="Grafik batang pangsa sektor PDB"></canvas>
        <p class="source-note">Pangsa terhadap PDB harga berlaku (%). Lima lapangan usaha terbesar mencakup 65,58% PDB. Sumber: BPS, rilis pertumbuhan ekonomi 2022.</p>
      </section>
    </div>
    <section class="card">
      <h2>Yang perlu diketahui</h2>
      <ul class="fact-list">
        <li><strong>58,8%</strong> penduduk tinggal di perkotaan (2024, World Bank) dan <strong>55,93%</strong> penduduk tinggal di Pulau Jawa (semester I 2024, Dukcapil).</li>
        <li>PDB per kapita (PPP) mencapai <strong>US$16.472</strong> pada 2024 (World Bank) — jauh di atas angka nominal karena perbedaan harga.</li>
        <li>Pengangguran terbuka <strong>4,76%</strong> pada Februari 2025 adalah yang terendah sejak 1997 (BPS), tetapi <strong>86,58 juta</strong> pekerja masih berada di sektor informal, berbanding 59,19 juta pekerja formal.</li>
        <li>Garis kemiskinan BPS pada Maret 2025 adalah <strong>Rp609.160 per kapita per bulan</strong>; 23,85 juta orang (8,47%) berada di bawah garis itu.</li>
      </ul>
    </section>`;
  lineChart(document.getElementById('ch-growth'),
    GDP_GROWTH.map((d) => ({ label: d.year, value: d.value })), { suffix: '%' });
  hbarChart(document.getElementById('ch-sectors'),
    SECTORS.map((s) => ({ label: s.name, value: s.share })),
    { suffix: '%', rowHeight: 32, labelWidth: 210, footnote: 'Pangsa % terhadap PDB, 2022 (BPS).' });
}

// ---- Halaman: Populasi ----
function renderPopulasi() {
  view.innerHTML = `
    <h1>Populasi</h1>
    <p class="lede">283,5 juta jiwa pada 2024 — Indonesia adalah negara berpenduduk terbesar keempat di dunia. Pertumbuhan penduduk 0,8% per tahun dan kepadatan 148,6 jiwa/km².</p>
    <div class="kpis">
      ${kpiCard('283,5 jt', 'Penduduk', '2024 · World Bank')}
      ${kpiCard('0,8%', 'Pertumbuhan penduduk', '2024 · World Bank')}
      ${kpiCard('58,8%', 'Penduduk perkotaan', '2024 · World Bank')}
      ${kpiCard('71,3 thn', 'Harapan hidup', '2024 · World Bank')}
      ${kpiCard('148,6/km²', 'Kepadatan penduduk', '2023 · World Bank')}
    </div>
    <div class="grid-2">
      <section class="card">
        <h2>Jumlah penduduk, 2020–2024</h2>
        <canvas class="chart" id="ch-pop" aria-label="Grafik batang jumlah penduduk"></canvas>
        ${sourceNote('Juta jiwa. Sumber: World Bank.')}
      </section>
      <section class="card">
        <h2>Struktur umur, 2024</h2>
        <canvas class="chart" id="ch-age" aria-label="Grafik batang struktur umur"></canvas>
        ${sourceNote('% penduduk per kelompok umur. Dua pertiga penduduk berada pada usia produktif (15–64 tahun) — bonus demografi. Sumber: World Bank.')}
      </section>
    </div>
    <section class="card">
      <h2>Di mana penduduk tinggal</h2>
      <ul class="fact-list">
        <li><strong>Jawa Barat</strong> adalah provinsi terpadat: 50,3 juta jiwa (17,6% penduduk nasional) pada 2024.</li>
        <li>Tiga provinsi di Jawa — Jawa Barat, Jawa Timur (41,8 jt), Jawa Tengah (37,9 jt) — menampung sekitar <strong>133 juta</strong> orang, hampir separuh penduduk Indonesia.</li>
        <li>Di luar Jawa, provinsi terpadat adalah <strong>Sumatera Utara</strong> (15,6 jt), diikuti <strong>Sulawesi Selatan</strong> (9,5 jt).</li>
        <li>Provinsi tersedikit penduduknya adalah <strong>Kalimantan Utara</strong> (739.800 jiwa) pada 2024.</li>
      </ul>
      <p><a href="#/daerah">Lihat tabel lengkap 32 provinsi →</a></p>
    </section>`;
  barChart(document.getElementById('ch-pop'),
    POPULATION_SERIES.map((d) => ({ label: d.year, value: d.value })), { suffix: ' jt' });
  hbarChart(document.getElementById('ch-age'),
    AGE_GROUPS.map((a) => ({ label: a.group, value: a.share })),
    { suffix: '%', rowHeight: 44, labelWidth: 150 });
}

// ---- Halaman: Ekonomi ----
function renderEkonomi() {
  const years = GDP_NOMINAL.map((d) => d.year);
  const options = years.map((y) => `<option value="${y}">${y}</option>`).join('');
  view.innerHTML = `
    <h1>Ekonomi</h1>
    <p class="lede">PDB Indonesia US$1.396,3 miliar pada 2024 — ekonomi terbesar ke-16 di dunia. Pertumbuhan stabil di sekitar 5% per tahun sejak pemulihan pascapandemi.</p>
    <div class="kpis">
      ${kpiCard('US$1.396,3 M', 'PDB', '2024 · World Bank')}
      ${kpiCard('US$4.925', 'PDB per kapita', '2024 · World Bank')}
      ${kpiCard('US$4,67 T', 'PDB (PPP)', '2024 · World Bank')}
      ${kpiCard('5,03%', 'Pertumbuhan', '2024 · World Bank / BPS')}
    </div>
    <div class="grid-2">
      <section class="card">
        <h2>PDB nominal, 2019–2024</h2>
        <canvas class="chart" id="ch-gdp" aria-label="Grafik batang PDB nominal"></canvas>
        ${sourceNote('Miliar US$ saat ini. Sumber: World Bank.')}
      </section>
      <section class="card">
        <h2>Pertumbuhan PDB, 2019–2024</h2>
        <canvas class="chart" id="ch-gdp-growth" aria-label="Grafik garis pertumbuhan PDB"></canvas>
        ${sourceNote('% per tahun, harga konstan. Sumber: World Bank / BPS.')}
      </section>
    </div>
    <section class="card">
      <h2>Bandingkan dua tahun</h2>
      <div class="toolbar">
        <label for="year-a">Tahun A</label>
        <select id="year-a">${options}</select>
        <label for="year-b">Tahun B</label>
        <select id="year-b">${options}</select>
      </div>
      <div class="compare-box" id="year-compare"></div>
      ${sourceNote('PDB nominal dan PDB per kapita: World Bank. Pertumbuhan: World Bank / BPS.')}
    </section>
    <section class="card">
      <h2>Struktur ekonomi</h2>
      <p>Industri pengolahan adalah lapangan usaha terbesar (18,34% PDB pada 2022), diikuti perdagangan (12,85%) dan pertanian, kehutanan, dan perikanan (12,40%). Konsumsi rumah tangga menyumbang sekitar 58% PDB dari sisi pengeluaran.</p>
      <p><a href="#/">Kembali ke ringkasan →</a></p>
    </section>`;
  barChart(document.getElementById('ch-gdp'),
    GDP_NOMINAL.map((d) => ({ label: d.year, value: d.value })), { suffix: '' });
  lineChart(document.getElementById('ch-gdp-growth'),
    GDP_GROWTH.map((d) => ({ label: d.year, value: d.value })), { suffix: '%' });
  const selA = document.getElementById('year-a');
  const selB = document.getElementById('year-b');
  selA.value = '2020';
  selB.value = '2024';
  const renderCompare = () => {
    const a = Number(selA.value);
    const b = Number(selB.value);
    document.getElementById('year-compare').innerHTML = [a, b].map((y) => {
      const nom = GDP_NOMINAL.find((d) => d.year === y);
      const gro = GDP_GROWTH.find((d) => d.year === y);
      const cap = GDP_PER_CAPITA.find((d) => d.year === y);
      return `<div class="compare-card"><div class="big">${y}</div>
        <dl>
          <dt>PDB nominal</dt><dd>US$${fmtInt(nom.value)} M</dd>
          <dt>Pertumbuhan</dt><dd>${gro.value}%</dd>
          <dt>PDB per kapita</dt><dd>US$${fmtInt(cap.value)}</dd>
        </dl></div>`;
    }).join('');
    const nomA = GDP_NOMINAL.find((d) => d.year === a).value;
    const nomB = GDP_NOMINAL.find((d) => d.year === b).value;
    const pct = ((nomB - nomA) / nomA * 100).toFixed(1);
    const box = document.getElementById('year-compare');
    const old = box.nextElementSibling;
    if (old && old.classList && old.classList.contains('verdict')) old.remove();
    const verdict = document.createElement('p');
    verdict.className = 'verdict';
    verdict.textContent = a === b
      ? 'Pilih dua tahun yang berbeda untuk membandingkan.'
      : `PDB nominal ${b} ${nomB >= nomA ? 'lebih besar' : 'lebih kecil'} ${Math.abs(pct)}% dibanding ${a}.`;
    box.after(verdict);
  };
  selA.addEventListener('change', renderCompare);
  selB.addEventListener('change', renderCompare);
  renderCompare();
}

// ---- Halaman: Ketenagakerjaan ----
function renderKerja() {
  view.innerHTML = `
    <h1>Ketenagakerjaan</h1>
    <p class="lede">145,77 juta orang bekerja pada Februari 2025. Pengangguran terbuka 4,76% — terendah sejak 1997 — tetapi sebagian besar pekerja masih berada di sektor informal.</p>
    <div class="kpis">
      ${kpiCard('4,76%', 'Pengangguran terbuka', 'Feb 2025 · BPS')}
      ${kpiCard('145,77 jt', 'Penduduk bekerja', 'Feb 2025 · BPS')}
      ${kpiCard('7,28 jt', 'Penganggur', 'Feb 2025 · BPS')}
      ${kpiCard('86,58 jt', 'Pekerja informal', 'Feb 2025 · BPS')}
      ${kpiCard('59,19 jt', 'Pekerja formal', 'Feb 2025 · BPS')}
      ${kpiCard('66,19%', 'Pekerja penuh waktu', 'Feb 2025 · BPS')}
    </div>
    <div class="grid-2">
      <section class="card">
        <h2>Pengangguran terbuka</h2>
        <canvas class="chart" id="ch-unemp" aria-label="Grafik pengangguran"></canvas>
        ${sourceNote('% angkatan kerja. Puncak pandemi 7,07% (2020) turun ke 4,76% (Feb 2025); Agustus 2025 naik tipis ke 4,85%. Sumber: BPS (Sakernas).')}
      </section>
      <section class="card">
        <h2>Kemiskinan</h2>
        <canvas class="chart" id="ch-poverty" aria-label="Grafik kemiskinan"></canvas>
        ${sourceNote('% penduduk di bawah garis kemiskinan BPS. Mar 2024: 9,03% · Sep 2024: 8,57% · Mar 2025: 8,47% (23,85 jt orang) · Sep 2025: 8,25%. Garis kemiskinan Mar 2025: Rp609.160/kapita/bulan. Sumber: BPS.')}
      </section>
    </div>
    <section class="card">
      <h2>Kualitas pekerjaan</h2>
      <ul class="fact-list">
        <li>Pekerja penuh waktu 66,19%, paruh waktu 25,81%, dan setengah penganggur 8,00% (Feb 2025, BPS).</li>
        <li>Upah rata-rata buruh/karyawan sekitar <strong>Rp3,33 juta per bulan</strong> (Agu 2025, BPS).</li>
        <li>Perkiraan model ILO/World Bank untuk pengangguran 2025 adalah 3,2% — berbeda dari angka BPS karena definisi dan metode survei yang berbeda.</li>
      </ul>
    </section>`;
  lineChart(document.getElementById('ch-unemp'),
    UNEMPLOYMENT_SERIES.map((d) => ({ label: d.label, value: d.value })), { suffix: '%' });
  lineChart(document.getElementById('ch-poverty'),
    POVERTY_SERIES.map((d) => ({ label: d.label, value: d.value })), { suffix: '%' });
}

// ---- Halaman: Harga & Inflasi ----
function renderHarga() {
  view.innerHTML = `
    <h1>Harga &amp; Inflasi</h1>
    <p class="lede">Inflasi Indonesia terjaga dalam sasaran pemerintah 2,5% ± 1%: rata-rata 2,3% pada 2024 dan 1,57% year-on-year pada Desember 2024.</p>
    <div class="kpis">
      ${kpiCard('2,3%', 'Inflasi rata-rata', '2024 · FocusEconomics')}
      ${kpiCard('1,57%', 'Inflasi Des 2024 (yoy)', 'BPS')}
      ${kpiCard('2,5% ±1%', 'Sasaran pemerintah', '2024')}
      ${kpiCard('106,80', 'IHK Des 2024', '2022=100 · BPS')}
    </div>
    <section class="card">
      <h2>Inflasi rata-rata tahunan, 2021–2025</h2>
      <canvas class="chart" id="ch-infl" aria-label="Grafik inflasi"></canvas>
      ${sourceNote('CPI, variasi tahunan rata-rata periode (%). Puncak 4,2% pada 2022, mereda ke 2,3% (2024) dan 1,9% (2025). Sumber: FocusEconomics / Macrobond.')}
    </section>
    <section class="card">
      <h2>Apa yang menggerakkan harga pada Desember 2024</h2>
      <ul class="fact-list">
        <li>IHK naik dari 105,15 (Des 2023) menjadi 106,80 (Des 2024) — inflasi year-on-year <strong>1,57%</strong> (BPS).</li>
        <li>Kelompok makanan, minuman, dan tembakau naik 1,9% dan menyumbang 0,55 poin terhadap inflasi, bersama harga emas.</li>
        <li>Dari 38 provinsi, 37 mengalami inflasi dan 1 deflasi (Gorontalo, −0,79%). Inflasi tertinggi: Papua Pegunungan, 5,36%.</li>
        <li>Inflasi di Pulau Jawa pada Juli 2024: Jakarta 1,97%, Banten 2,30%, Jawa Barat 1,16%, Yogyakarta 2,26%, Jawa Timur 2,13% (yoy).</li>
      </ul>
    </section>`;
  barChart(document.getElementById('ch-infl'),
    INFLATION_SERIES.map((d) => ({ label: d.year, value: d.value })), { suffix: '%' });
}

// ---- Halaman: Daerah ----
function renderProvinceRows() {
  const q = tableState.query.trim().toLowerCase();
  let rows = PROVINCES.filter((p) => !q || p.name.toLowerCase().includes(q));
  const key = tableState.sortKey;
  const dir = tableState.sortDir;
  rows = [...rows].sort((a, b) => {
    if (key === 'name') return dir * a.name.localeCompare(b.name, 'id');
    if (key === 'share') return dir * (a.share - b.share);
    return dir * (a.pop - b.pop);
  });
  const arrow = (k) => (tableState.sortKey === k ? (tableState.sortDir === 1 ? ' ▲' : ' ▼') : '');
  document.getElementById('prov-count').textContent =
    `Menampilkan ${rows.length} dari ${PROVINCES.length} provinsi.`;
  document.getElementById('prov-body').innerHTML = rows.map((p) => `
    <tr>
      <td>${esc(p.name)}</td>
      <td class="num">${fmtInt(p.pop)}</td>
      <td class="num">${p.share.toLocaleString('id-ID')}%</td>
    </tr>`).join('') || '<tr><td colspan="3">Tidak ada provinsi yang cocok dengan pencarian.</td></tr>';
  document.querySelectorAll('#prov-table th button').forEach((btn) => {
    btn.textContent = btn.dataset.label + arrow(btn.dataset.key);
  });
}

function renderDaerah() {
  view.innerHTML = `
    <h1>Daerah</h1>
    <p class="lede">Populasi 32 provinsi pada 2024. Jawa Barat, Jawa Timur, dan Jawa Tengah adalah tiga provinsi terpadat — semuanya di Pulau Jawa. Cari, urutkan, dan bandingkan dua provinsi.</p>
    <div class="toolbar">
      <label for="prov-search">Cari provinsi</label>
      <input type="search" id="prov-search" placeholder="mis. Jawa, Papua, Bali…" value="${esc(tableState.query)}">
      <span class="count-note" id="prov-count"></span>
    </div>
    <section class="card">
      <h2>Populasi provinsi, 2024</h2>
      <div style="overflow-x:auto">
      <table class="data" id="prov-table">
        <thead><tr>
          <th><button type="button" data-key="name" data-label="Provinsi">Provinsi</button></th>
          <th class="num"><button type="button" data-key="pop" data-label="Penduduk">Penduduk</button></th>
          <th class="num"><button type="button" data-key="share" data-label="Pangsa nasional">Pangsa nasional</button></th>
        </tr></thead>
        <tbody id="prov-body"></tbody>
      </table>
      </div>
      ${sourceNote('Jiwa dan % penduduk nasional. Sumber: Wikidata (ISO 3166-2:ID), 2024; Gorontalo dari TelluBase 2024. Enam provinsi baru di Papua belum memiliki angka 2024 yang diterbitkan di sumber ini.')}
    </section>
    <section class="card">
      <h2>Sepuluh provinsi terpadat</h2>
      <canvas class="chart" id="ch-top10" aria-label="Grafik batang sepuluh provinsi terpadat"></canvas>
      ${sourceNote('Juta jiwa, 2024. Sumber: Wikidata.')}
    </section>
    <section class="card">
      <h2>Bandingkan dua provinsi</h2>
      <div class="toolbar">
        <label for="prov-a">Provinsi A</label>
        <select id="prov-a"></select>
        <label for="prov-b">Provinsi B</label>
        <select id="prov-b"></select>
      </div>
      <div class="compare-box" id="prov-compare"></div>
    </section>`;
  const search = document.getElementById('prov-search');
  search.addEventListener('input', () => { tableState.query = search.value; renderProvinceRows(); });
  document.querySelectorAll('#prov-table th button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.key;
      if (tableState.sortKey === key) tableState.sortDir *= -1;
      else { tableState.sortKey = key; tableState.sortDir = key === 'name' ? 1 : -1; }
      renderProvinceRows();
    });
  });
  renderProvinceRows();
  hbarChart(document.getElementById('ch-top10'),
    [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10)
      .map((p) => ({ label: p.name, value: p.pop / 1e6 })),
    { suffix: ' jt', rowHeight: 30, labelWidth: 170 });
  const opts = PROVINCES.map((p) => `<option value="${esc(p.name)}">${esc(p.name)}</option>`).join('');
  const selA = document.getElementById('prov-a');
  const selB = document.getElementById('prov-b');
  selA.innerHTML = opts;
  selB.innerHTML = opts;
  selA.value = 'Jawa Barat';
  selB.value = 'Sumatera Utara';
  const renderCompare = () => {
    const a = PROVINCES.find((p) => p.name === selA.value);
    const b = PROVINCES.find((p) => p.name === selB.value);
    const ratio = (a.pop / b.pop).toFixed(1);
    document.getElementById('prov-compare').innerHTML = [a, b].map((p) => `
      <div class="compare-card"><div class="big">${esc(p.name)}</div>
        <dl>
          <dt>Penduduk</dt><dd>${fmtInt(p.pop)} jiwa</dd>
          <dt>Pangsa nasional</dt><dd>${p.share.toLocaleString('id-ID')}%</dd>
        </dl></div>`).join('');
    const box = document.getElementById('prov-compare');
    const old = box.nextElementSibling;
    if (old && old.classList && old.classList.contains('verdict')) old.remove();
    const verdict = document.createElement('p');
    verdict.className = 'verdict';
    verdict.textContent = a.name === b.name
      ? 'Pilih dua provinsi yang berbeda untuk membandingkan.'
      : `${a.name} berpenduduk ${ratio}× ${b.name} (selisih ${fmtInt(Math.abs(a.pop - b.pop))} jiwa).`;
    box.after(verdict);
  };
  selA.addEventListener('change', renderCompare);
  selB.addEventListener('change', renderCompare);
  renderCompare();
}

// ---- Router ----
const ROUTES = {
  '': renderOverview,
  populasi: renderPopulasi,
  ekonomi: renderEkonomi,
  kerja: renderKerja,
  harga: renderHarga,
  daerah: renderDaerah,
};

function route() {
  window.__shotReady = false;
  const hash = (location.hash || '#/').replace(/^#\/?/, '').split('?')[0];
  const render = ROUTES[hash] || renderOverview;
  document.querySelectorAll('nav.mainnav a').forEach((a) => {
    a.classList.toggle('active', a.dataset.route === (ROUTES[hash] ? hash : ''));
  });
  render();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', route);
route();
