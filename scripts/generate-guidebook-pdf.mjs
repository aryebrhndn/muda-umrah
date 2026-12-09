import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const dataPath = path.join(rootDir, 'src', 'data', 'guidebook.json');
const outputPdfPath = path.join(rootDir, 'public', 'guidebook-mandiri-umrah.pdf');

const guidebook = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

function esc(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function pad2(n) {
  return String(n).padStart(2, '0');
}

function loadScreenshotDataUri(webPath) {
  if (!webPath) return null;
  const rel = webPath.replace(/^\/+/, '');
  const fullPath = path.join(rootDir, 'public', rel);
  if (!fs.existsSync(fullPath)) return null;
  const buf = fs.readFileSync(fullPath);
  return `data:image/png;base64,${buf.toString('base64')}`;
}

const KAABA_SVG = (size = 88) => `
<svg width="${size}" height="${size}" viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="128" height="128" rx="28" fill="#FACC15"/>
  <rect x="30" y="34" width="68" height="62" rx="8" fill="#0F172A"/>
  <rect x="30" y="48" width="68" height="9" fill="#FACC15"/>
  <rect x="74" y="66" width="12" height="20" rx="2" fill="#CBD5E1"/>
</svg>`;

const DIVIDER_ICONS = {
  beranda: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#0F172A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/></svg>`,
  rencana: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#0F172A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/></svg>`,
  ibadah: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#0F172A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V9l7-5 7 5v12"/><path d="M9 21v-6a3 3 0 0 1 6 0v6"/></svg>`,
  ebook: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#0F172A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
  profil: `<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#0F172A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 0 0-16 0"/></svg>`,
};

function renderFooter(pageNum, chapterLabel) {
  return `
  <footer class="page-footer">
    <span>${esc(guidebook.meta.appName)} &middot; ${esc(chapterLabel)}</span>
    <span class="page-num">Halaman ${pad2(pageNum)}</span>
  </footer>`;
}

function renderPhoneMockup(screenshot, extraNote = '') {
  const dataUri = loadScreenshotDataUri(screenshot?.src);
  if (!dataUri) return '';
  return `
  <aside class="phone-col">
    <div class="phone-tag">Tampilan Asli di HP</div>
    <div class="phone-bezel">
      <div class="phone-notch"></div>
      <div class="phone-screen">
        <img src="${dataUri}" alt="${esc(screenshot.caption)}" />
      </div>
    </div>
    <div class="phone-caption">${esc(screenshot.caption)}</div>
    ${extraNote ? `<div class="phone-extra">${esc(extraNote)}</div>` : ''}
  </aside>`;
}

function renderDividerPage({ pageNum, label, title, subtitle, theme, iconKey, topics }) {
  const isYellow = theme === 'yellow';
  return `
  <section class="page divider-page ${isYellow ? 'theme-yellow' : 'theme-teal'}">
    <div class="side-pattern"></div>
    <div class="divider-inner">
      <div class="divider-badge">${esc(label)}</div>
      <div class="divider-icon-box">${DIVIDER_ICONS[iconKey] || ''}</div>
      <h1 class="divider-title">${esc(title)}</h1>
      <p class="divider-subtitle">${esc(subtitle)}</p>
      <div class="divider-topics">
        <div class="divider-topics-label">Yang dibahas pada bab ini:</div>
        <ul>
          ${topics.map((tp) => `<li>${esc(tp)}</li>`).join('')}
        </ul>
      </div>
    </div>
    <div class="divider-footer">
      <span>${esc(guidebook.meta.appName)} &middot; ${esc(guidebook.meta.version)}</span>
      <span class="divider-page-num">Halaman ${pad2(pageNum)}</span>
    </div>
  </section>`;
}

function renderContentPage(section, pageNum) {
  const isYellow = section.accent === 'yellow';
  const themeClass = isYellow ? 'accent-yellow' : 'accent-teal';
  const isDense = section.items.length >= 5 || section.id === 'ibadah' || section.id === 'rencana-keuangan';

  return `
  <section class="page content-page ${themeClass} ${isDense ? 'is-dense' : ''}">
    <div class="top-accent-strip"></div>
    <header class="content-header">
      <span class="chapter-pill">${esc(section.chapterNum)}</span>
      <h2 class="content-title">${esc(section.title)}</h2>
    </header>

    <div class="two-col-body">
      <div class="feature-list">
        ${section.items
          .map(
            (item) => `
          <div class="feature-card">
            <div class="feature-card-title">${esc(item.title)}</div>
            <p class="feature-card-desc">${esc(item.desc)}</p>
          </div>`
          )
          .join('')}
      </div>

      ${renderPhoneMockup(section.screenshot)}
    </div>

    <div class="steps-box">
      <div class="steps-heading">Cara Menggunakan Langkah demi Langkah</div>
      <ol class="steps-list">
        ${section.steps
          .map(
            (st, idx) => `
          <li>
            <span class="step-num">${idx + 1}</span>
            <span class="step-text">${esc(st)}</span>
          </li>`
          )
          .join('')}
      </ol>
    </div>

    <div class="tip-box">
      <div class="tip-label">Catatan Penting</div>
      <p>${esc(section.tip)}</p>
    </div>

    ${renderFooter(pageNum, section.title)}
  </section>`;
}

const secById = Object.fromEntries(guidebook.sections.map((s) => [s.id, s]));

const tocItems = [
  { label: 'Mengenal Tampilan Utama Aplikasi', page: 3 },
  { label: 'Bab 1 · Halaman Beranda & Akses Cepat', page: 4 },
  { label: 'Bab 2 · Menu Rencana (Checklist, Keuangan, Jadwal & Alat)', page: 6 },
  { label: '    2A. Checklist Dokumen, Barang & Timeline', page: 7, sub: true },
  { label: '    2B. Kalkulator Biaya, Nabung, Pengeluaran & Kurs SAR', page: 8, sub: true },
  { label: '    2C. Jadwal Itinerary, Oleh-oleh, Kiblat & Produk Umroh', page: 9, sub: true },
  { label: 'Bab 3 · Menu Ibadah (Miqat, Tawaf, Sa’i & Tahallul Offline)', page: 10 },
  { label: 'Bab 4 · Menu Panduan (Ebook 13 Bab, Peta Alur & Template)', page: 12 },
  { label: 'Bab 5 · Profil, Install ke HP, Catatan Doa & Backup Data', page: 14 },
  { label: 'Pertanyaan Umum (FAQ) & Penutup', page: 16 },
];

const html = `<!doctype html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <title>${esc(guidebook.meta.title)} — ${esc(guidebook.meta.appName)}</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

    @page {
      size: A4 portrait;
      margin: 0;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }

    body {
      font-family: 'Plus Jakarta Sans', 'Segoe UI', Arial, sans-serif;
      color: #0F172A;
      background: #FFFFFF;
      line-height: 1.48;
    }

    .page {
      position: relative;
      width: 210mm;
      height: 297mm;
      overflow: hidden;
      page-break-after: always;
      break-after: page;
      background: #FFFFFF;
    }

    .page:last-child {
      page-break-after: auto;
      break-after: auto;
    }

    .side-pattern {
      position: absolute;
      top: 0;
      left: 0;
      bottom: 0;
      width: 24mm;
      background-image: radial-gradient(rgba(15, 23, 42, 0.14) 1.5px, transparent 1.5px);
      background-size: 7mm 7mm;
      border-right: 1px solid rgba(15, 23, 42, 0.08);
    }

    /* ========= PAGE 1: COVER ========= */
    .cover-page {
      background: #FACC15;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 24mm 22mm 20mm 34mm;
    }

    .cover-top-tag {
      display: inline-block;
      background: #0F172A;
      color: #FACC15;
      font-size: 11pt;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      padding: 6px 16px;
      border-radius: 999px;
    }

    .cover-center {
      margin: auto 0;
    }

    .cover-logo-card {
      width: 112px;
      height: 112px;
      border-radius: 26px;
      background: #FFFFFF;
      border: 3px solid #0F172A;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 10mm;
    }

    .cover-kicker {
      font-size: 14pt;
      font-weight: 800;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: #334155;
      margin-bottom: 3mm;
    }

    .cover-title {
      font-size: 35pt;
      font-weight: 800;
      line-height: 1.12;
      color: #0F172A;
      margin-bottom: 5mm;
    }

    .cover-brand-bar {
      display: inline-block;
      background: #FFFFFF;
      border: 2.5px solid #0F172A;
      border-radius: 14px;
      padding: 8px 20px;
      font-size: 20pt;
      font-weight: 800;
      color: #0F172A;
      margin-bottom: 7mm;
    }

    .cover-subtitle {
      font-size: 14.5pt;
      font-weight: 600;
      line-height: 1.55;
      color: #1E293B;
      max-width: 138mm;
    }

    .cover-bottom {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-top: 2px solid rgba(15, 23, 42, 0.22);
      padding-top: 6mm;
      font-size: 11.5pt;
      font-weight: 700;
      color: #0F172A;
    }

    .cover-badge-white {
      background: #FFFFFF;
      color: #0F172A;
      padding: 6px 14px;
      border-radius: 10px;
      font-weight: 800;
      font-size: 11pt;
    }

    /* ========= CONTENT PAGES COMMON ========= */
    .content-page {
      padding: 12mm 15mm 17mm 15mm;
      display: flex;
      flex-direction: column;
      gap: 3.4mm;
    }

    .top-accent-strip {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 4.5mm;
      background: #FACC15;
    }

    .accent-teal .top-accent-strip {
      background: #5EEAD4;
    }

    .content-header {
      display: flex;
      align-items: center;
      gap: 10px;
      padding-bottom: 2.8mm;
      border-bottom: 2px solid #E2E8F0;
    }

    .chapter-pill {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: #FACC15;
      color: #0F172A;
      font-size: 10.5pt;
      font-weight: 800;
      padding: 4px 12px;
      border-radius: 8px;
      white-space: nowrap;
      border: 1.5px solid #EAB308;
    }

    .accent-teal .chapter-pill {
      background: #CCFBF1;
      color: #0F172A;
      border-color: #5EEAD4;
    }

    .content-title {
      font-size: 17pt;
      font-weight: 800;
      color: #0F172A;
      line-height: 1.2;
    }

    .page-footer {
      position: absolute;
      left: 15mm;
      right: 15mm;
      bottom: 7mm;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-top: 1.5px solid #E2E8F0;
      padding-top: 2.5mm;
      font-size: 9.8pt;
      font-weight: 600;
      color: #475569;
    }

    .page-num {
      background: #F1F5F9;
      color: #0F172A;
      font-weight: 800;
      padding: 3px 10px;
      border-radius: 7px;
      font-size: 9.8pt;
    }

    /* ========= TWO-COLUMN + PHONE SCREENSHOT ========= */
    .two-col-body {
      display: grid;
      grid-template-columns: 1fr 59mm;
      gap: 4.5mm;
      align-items: start;
    }

    .phone-col {
      display: flex;
      flex-direction: column;
      align-items: center;
      background: #F8FAFC;
      border: 1.5px solid #CBD5E1;
      border-radius: 14px;
      padding: 3mm 3mm 3.2mm 3mm;
    }

    .phone-tag {
      font-size: 8.6pt;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #0F172A;
      background: #FACC15;
      border: 1px solid #0F172A;
      padding: 2px 9px;
      border-radius: 999px;
      margin-bottom: 2.4mm;
    }

    .accent-teal .phone-tag {
      background: #CCFBF1;
      border-color: #0F766E;
    }

    .phone-bezel {
      width: 52mm;
      background: #0F172A;
      border-radius: 15px;
      padding: 4px 4px 5px 4px;
      border: 1.5px solid #0F172A;
    }

    .phone-notch {
      width: 14mm;
      height: 2.2mm;
      background: #334155;
      border-radius: 999px;
      margin: 1px auto 3px auto;
    }

    .phone-screen {
      width: 100%;
      border-radius: 10px;
      overflow: hidden;
      background: #FFFFFF;
    }

    .phone-screen img {
      display: block;
      width: 100%;
      height: auto;
    }

    .phone-caption {
      margin-top: 2.4mm;
      font-size: 8.8pt;
      font-weight: 700;
      text-align: center;
      line-height: 1.35;
      color: #1E293B;
    }

    .phone-extra {
      margin-top: 1.8mm;
      font-size: 8.4pt;
      font-weight: 600;
      text-align: center;
      line-height: 1.35;
      color: #334155;
      background: #FEFCE8;
      border: 1px solid #FDE047;
      border-radius: 8px;
      padding: 2mm 2.5mm;
      width: 100%;
    }

    /* ========= PAGE 2: INTRO & TOC ========= */
    .intro-card {
      background: #E6FAF7;
      border: 2px solid #99E6DC;
      border-radius: 16px;
      padding: 5.5mm 6mm;
    }

    .intro-greeting {
      font-size: 12.5pt;
      font-weight: 800;
      color: #0F766E;
      margin-bottom: 2mm;
    }

    .intro-summary {
      font-size: 11.5pt;
      line-height: 1.55;
      color: #0F172A;
      margin-bottom: 4mm;
    }

    .intro-highlights {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 3.5mm;
    }

    .intro-hl-card {
      background: #FFFFFF;
      border: 1.5px solid #99E6DC;
      border-radius: 12px;
      padding: 3.5mm 4mm;
    }

    .intro-hl-title {
      font-size: 10.5pt;
      font-weight: 800;
      color: #0F172A;
      margin-bottom: 1.5mm;
      line-height: 1.3;
    }

    .intro-hl-desc {
      font-size: 9.8pt;
      line-height: 1.45;
      color: #334155;
    }

    .toc-box {
      border: 2px solid #E2E8F0;
      border-radius: 16px;
      padding: 5.5mm 6.5mm;
      background: #FFFFFF;
      flex: 1;
    }

    .toc-heading {
      font-size: 15pt;
      font-weight: 800;
      color: #0F172A;
      margin-bottom: 4mm;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .toc-heading-dot {
      width: 10px;
      height: 10px;
      border-radius: 3px;
      background: #FACC15;
      border: 1.5px solid #0F172A;
    }

    .toc-row {
      display: flex;
      align-items: baseline;
      gap: 8px;
      padding: 2.3mm 0;
      border-bottom: 1px dashed #CBD5E1;
      font-size: 11.5pt;
      font-weight: 700;
      color: #0F172A;
    }

    .toc-row:last-child {
      border-bottom: none;
    }

    .toc-row.is-sub {
      font-weight: 600;
      font-size: 10.8pt;
      color: #334155;
      padding: 1.8mm 0 1.8mm 4mm;
    }

    .toc-label {
      flex: 1;
    }

    .toc-page {
      background: #FEFCE8;
      border: 1.5px solid #FDE047;
      color: #0F172A;
      font-weight: 800;
      font-size: 10.5pt;
      padding: 2px 10px;
      border-radius: 7px;
      min-width: 38px;
      text-align: center;
    }

    /* ========= PAGE 3: NAV OVERVIEW ========= */
    .lead-text {
      font-size: 11.4pt;
      color: #1E293B;
      line-height: 1.5;
    }

    .topbar-callout {
      background: #FEFCE8;
      border: 1.5px solid #FDE047;
      border-left: 5px solid #EAB308;
      border-radius: 12px;
      padding: 3.5mm 4.2mm;
      font-size: 10.5pt;
      font-weight: 600;
      line-height: 1.48;
      color: #0F172A;
    }

    .nav-grid {
      display: flex;
      flex-direction: column;
      gap: 3mm;
    }

    .nav-card {
      display: flex;
      align-items: flex-start;
      gap: 3.2mm;
      border: 1.5px solid #CBD5E1;
      border-radius: 12px;
      padding: 3.4mm 4mm;
      background: #FFFFFF;
    }

    .nav-card-num {
      width: 30px;
      height: 30px;
      border-radius: 9px;
      background: #FACC15;
      border: 1.5px solid #0F172A;
      color: #0F172A;
      font-size: 12pt;
      font-weight: 800;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .nav-card-title {
      font-size: 11.8pt;
      font-weight: 800;
      color: #0F172A;
      margin-bottom: 0.8mm;
    }

    .nav-card-sub {
      display: inline-block;
      font-size: 9pt;
      font-weight: 700;
      background: #F1F5F9;
      color: #334155;
      padding: 1px 7px;
      border-radius: 5px;
      margin-left: 5px;
    }

    .nav-card-desc {
      font-size: 10.3pt;
      line-height: 1.45;
      color: #1E293B;
    }

    /* ========= DIVIDER PAGES ========= */
    .divider-page {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 24mm 22mm 18mm 34mm;
    }

    .divider-page.theme-yellow {
      background: #FACC15;
    }

    .divider-page.theme-teal {
      background: #BCECE4;
    }

    .divider-inner {
      margin: auto 0;
    }

    .divider-badge {
      display: inline-block;
      background: #0F172A;
      color: #FFFFFF;
      font-size: 12pt;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      padding: 6px 18px;
      border-radius: 999px;
      margin-bottom: 8mm;
    }

    .divider-icon-box {
      width: 96px;
      height: 96px;
      border-radius: 22px;
      background: #FFFFFF;
      border: 2.5px solid #0F172A;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 8mm;
    }

    .divider-title {
      font-size: 30pt;
      font-weight: 800;
      line-height: 1.15;
      color: #0F172A;
      margin-bottom: 5mm;
    }

    .divider-subtitle {
      font-size: 15pt;
      font-weight: 600;
      line-height: 1.55;
      color: #1E293B;
      max-width: 140mm;
      margin-bottom: 9mm;
    }

    .divider-topics {
      background: rgba(255, 255, 255, 0.88);
      border: 2px solid #0F172A;
      border-radius: 16px;
      padding: 5.5mm 6.5mm;
      max-width: 145mm;
    }

    .divider-topics-label {
      font-size: 11pt;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #334155;
      margin-bottom: 3mm;
    }

    .divider-topics ul {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 2.2mm;
    }

    .divider-topics li {
      font-size: 12.5pt;
      font-weight: 700;
      color: #0F172A;
      padding-left: 16px;
      position: relative;
    }

    .divider-topics li::before {
      content: '●';
      position: absolute;
      left: 0;
      font-size: 9pt;
      top: 2px;
    }

    .divider-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-top: 2px solid rgba(15, 23, 42, 0.2);
      padding-top: 5mm;
      font-size: 11pt;
      font-weight: 700;
      color: #0F172A;
    }

    .divider-page-num {
      background: #FFFFFF;
      padding: 4px 12px;
      border-radius: 8px;
      font-weight: 800;
    }

    /* ========= FEATURE CARDS & STEPS ========= */
    .feature-list {
      display: flex;
      flex-direction: column;
      gap: 2.6mm;
    }

    .feature-card {
      border: 1.5px solid #CBD5E1;
      border-radius: 11px;
      padding: 3mm 3.8mm;
      background: #FFFFFF;
    }

    .feature-card-title {
      font-size: 11pt;
      font-weight: 800;
      color: #0F172A;
      margin-bottom: 0.8mm;
      line-height: 1.25;
    }

    .feature-card-desc {
      font-size: 9.8pt;
      line-height: 1.44;
      color: #1E293B;
    }

    .steps-box {
      border: 1.5px solid #CBD5E1;
      border-radius: 11px;
      padding: 3.2mm 4mm;
      background: #F8FAFC;
    }

    .steps-heading {
      font-size: 11pt;
      font-weight: 800;
      color: #0F172A;
      margin-bottom: 2mm;
    }

    .steps-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 1.6mm;
    }

    .steps-list li {
      display: flex;
      align-items: flex-start;
      gap: 2.6mm;
      font-size: 10pt;
      line-height: 1.4;
      color: #0F172A;
    }

    .step-num {
      width: 20px;
      height: 20px;
      border-radius: 6px;
      background: #FACC15;
      border: 1.2px solid #0F172A;
      color: #0F172A;
      font-size: 9.5pt;
      font-weight: 800;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      margin-top: 1px;
    }

    .accent-teal .step-num {
      background: #CCFBF1;
      border-color: #0F766E;
      color: #0F172A;
    }

    .tip-box {
      border-radius: 11px;
      padding: 3mm 4mm;
      background: #FEFCE8;
      border: 1.5px solid #FDE047;
      border-left: 5px solid #EAB308;
    }

    .accent-teal .tip-box {
      background: #E6FAF7;
      border-color: #99E6DC;
      border-left-color: #0D9488;
    }

    .tip-label {
      font-size: 9.5pt;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #0F172A;
      margin-bottom: 0.6mm;
    }

    .tip-box p {
      font-size: 9.9pt;
      line-height: 1.42;
      color: #1E293B;
      font-weight: 600;
    }

    /* Slightly tighter vertical rhythm on dense 5-item pages so zero overflow */
    .is-dense {
      gap: 2.6mm;
      padding: 11mm 15mm 16mm 15mm;
    }

    .is-dense .feature-list {
      gap: 1.9mm;
    }

    .is-dense .feature-card {
      padding: 2.4mm 3.4mm;
    }

    .is-dense .feature-card-title {
      font-size: 10.3pt;
      margin-bottom: 0.5mm;
    }

    .is-dense .feature-card-desc {
      font-size: 9.15pt;
      line-height: 1.37;
    }

    .is-dense .steps-box {
      padding: 2.6mm 3.6mm;
    }

    .is-dense .steps-heading {
      font-size: 10.3pt;
      margin-bottom: 1.4mm;
    }

    .is-dense .steps-list {
      gap: 1.15mm;
    }

    .is-dense .steps-list li {
      font-size: 9.4pt;
      line-height: 1.34;
    }

    .is-dense .tip-box {
      padding: 2.4mm 3.6mm;
    }

    .is-dense .tip-box p {
      font-size: 9.3pt;
      line-height: 1.36;
    }

    /* ========= PAGE 16: FAQ & BACK COVER ========= */
    .faq-list {
      display: flex;
      flex-direction: column;
      gap: 3.5mm;
    }

    .faq-card {
      border: 1.5px solid #CBD5E1;
      border-radius: 13px;
      padding: 4mm 5mm;
      background: #FFFFFF;
    }

    .faq-q {
      font-size: 12pt;
      font-weight: 800;
      color: #0F172A;
      margin-bottom: 1.5mm;
    }

    .faq-badge {
      display: inline-block;
      background: #FACC15;
      color: #0F172A;
      font-weight: 800;
      font-size: 10pt;
      padding: 1px 8px;
      border-radius: 6px;
      margin-right: 6px;
      border: 1px solid #0F172A;
    }

    .faq-a {
      font-size: 11pt;
      line-height: 1.5;
      color: #1E293B;
    }

    .closing-banner {
      margin-top: auto;
      background: #FACC15;
      border: 2px solid #0F172A;
      border-radius: 18px;
      padding: 6mm 7mm;
      display: flex;
      align-items: center;
      gap: 6mm;
    }

    .closing-logo {
      flex-shrink: 0;
      width: 72px;
      height: 72px;
      border-radius: 18px;
      background: #FFFFFF;
      border: 2px solid #0F172A;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .closing-title {
      font-size: 14.5pt;
      font-weight: 800;
      color: #0F172A;
      margin-bottom: 1.5mm;
    }

    .closing-text {
      font-size: 11pt;
      line-height: 1.5;
      color: #1E293B;
      font-weight: 600;
    }
  </style>
</head>
<body>

  <!-- HALAMAN 1: SAMPUL DEPAN (COVER) -->
  <section class="page cover-page">
    <div class="side-pattern"></div>
    <div>
      <span class="cover-top-tag">Panduan Resmi Pengguna</span>
    </div>

    <div class="cover-center">
      <div class="cover-logo-card">
        ${KAABA_SVG(78)}
      </div>
      <div class="cover-kicker">${esc(guidebook.meta.title)}</div>
      <h1 class="cover-title">Panduan Praktis<br/>Menggunakan Aplikasi</h1>
      <div class="cover-brand-bar">${esc(guidebook.meta.appName)}</div>
      <p class="cover-subtitle">${esc(guidebook.meta.subtitle)}</p>
    </div>

    <div class="cover-bottom">
      <span>${esc(guidebook.meta.version)} &middot; ${esc(guidebook.meta.updatedAt)}</span>
      <span class="cover-badge-white">Dilengkapi Tangkapan Layar Asli</span>
    </div>
  </section>

  <!-- HALAMAN 2: PENGANTAR & DAFTAR ISI -->
  <section class="page content-page accent-teal">
    <div class="top-accent-strip"></div>
    <header class="content-header">
      <span class="chapter-pill">Pengantar</span>
      <h2 class="content-title">Selamat Datang &amp; Daftar Isi</h2>
    </header>

    <div class="intro-card">
      <div class="intro-greeting">${esc(guidebook.intro.greeting)}</div>
      <p class="intro-summary">${esc(guidebook.intro.summary)}</p>
      <div class="intro-highlights">
        ${guidebook.intro.highlights
          .map(
            (h) => `
          <div class="intro-hl-card">
            <div class="intro-hl-title">${esc(h.title)}</div>
            <p class="intro-hl-desc">${esc(h.desc)}</p>
          </div>`
          )
          .join('')}
      </div>
    </div>

    <div class="toc-box">
      <div class="toc-heading">
        <span class="toc-heading-dot"></span>
        <span>Daftar Isi Panduan</span>
      </div>
      ${tocItems
        .map(
          (t) => `
        <div class="toc-row ${t.sub ? 'is-sub' : ''}">
          <span class="toc-label">${esc(t.label)}</span>
          <span class="toc-page">${pad2(t.page)}</span>
        </div>`
        )
        .join('')}
    </div>

    ${renderFooter(2, 'Pengantar & Daftar Isi')}
  </section>

  <!-- HALAMAN 3: MENGENAL TAMPILAN UTAMA + SCREENSHOT ASLI -->
  <section class="page content-page accent-yellow">
    <div class="top-accent-strip"></div>
    <header class="content-header">
      <span class="chapter-pill">Dasar</span>
      <h2 class="content-title">${esc(guidebook.navigationOverview.title)}</h2>
    </header>

    <p class="lead-text">${esc(guidebook.navigationOverview.lead)}</p>

    <div class="two-col-body">
      <div class="nav-grid">
        <div class="topbar-callout">
          ${esc(guidebook.navigationOverview.topBarNote)}
        </div>
        ${guidebook.navigationOverview.bottomTabs
          .map(
            (tab) => `
          <div class="nav-card">
            <div class="nav-card-num">${esc(tab.num)}</div>
            <div>
              <div class="nav-card-title">
                Menu ${esc(tab.name)}
                <span class="nav-card-sub">${esc(tab.short)}</span>
              </div>
              <p class="nav-card-desc">${esc(tab.desc)}</p>
            </div>
          </div>`
          )
          .join('')}
      </div>

      ${renderPhoneMockup(
        guidebook.navigationOverview.screenshot,
        'Atas kanan: Tombol Profil · Bawah: 4 Menu Utama (Beranda, Rencana, Ibadah, Panduan)'
      )}
    </div>

    ${renderFooter(3, 'Mengenal Tampilan Utama')}
  </section>

  <!-- HALAMAN 4: PEMBATAS BAB 1 -->
  ${renderDividerPage({
    pageNum: 4,
    label: 'Bab 1',
    title: 'Halaman Beranda',
    subtitle: secById['beranda'].dividerSubtitle,
    theme: 'yellow',
    iconKey: 'beranda',
    topics: secById['beranda'].items.map((i) => i.title),
  })}

  <!-- HALAMAN 5: ISI BAB 1 -->
  ${renderContentPage(secById['beranda'], 5)}

  <!-- HALAMAN 6: PEMBATAS BAB 2 -->
  ${renderDividerPage({
    pageNum: 6,
    label: 'Bab 2',
    title: 'Menu Rencana & Persiapan',
    subtitle: 'Semua alat perencanaan umrah dalam 4 bagian rapi: Checklist, Keuangan, Jadwal, dan Alat Bantu.',
    theme: 'teal',
    iconKey: 'rencana',
    topics: [
      'Bagian 2A · Checklist Dokumen (17), Barang (32) & Timeline (25)',
      'Bagian 2B · Kalkulator Biaya, Nabung, Pengeluaran & Kurs SAR',
      'Bagian 2C · Jadwal Itinerary, Daftar Oleh-oleh, Kiblat & Produk Umroh',
    ],
  })}

  <!-- HALAMAN 7: ISI BAB 2A -->
  ${renderContentPage(secById['rencana-checklist'], 7)}

  <!-- HALAMAN 8: ISI BAB 2B -->
  ${renderContentPage(secById['rencana-keuangan'], 8)}

  <!-- HALAMAN 9: ISI BAB 2C -->
  ${renderContentPage(secById['rencana-jadwal-alat'], 9)}

  <!-- HALAMAN 10: PEMBATAS BAB 3 -->
  ${renderDividerPage({
    pageNum: 10,
    label: 'Bab 3',
    title: 'Menu Ibadah (Offline)',
    subtitle: secById['ibadah'].dividerSubtitle,
    theme: 'yellow',
    iconKey: 'ibadah',
    topics: secById['ibadah'].items.map((i) => i.title),
  })}

  <!-- HALAMAN 11: ISI BAB 3 -->
  ${renderContentPage(secById['ibadah'], 11)}

  <!-- HALAMAN 12: PEMBATAS BAB 4 -->
  ${renderDividerPage({
    pageNum: 12,
    label: 'Bab 4',
    title: 'Menu Panduan (Ebook)',
    subtitle: secById['panduan-ebook'].dividerSubtitle,
    theme: 'teal',
    iconKey: 'ebook',
    topics: secById['panduan-ebook'].items.map((i) => i.title),
  })}

  <!-- HALAMAN 13: ISI BAB 4 -->
  ${renderContentPage(secById['panduan-ebook'], 13)}

  <!-- HALAMAN 14: PEMBATAS BAB 5 -->
  ${renderDividerPage({
    pageNum: 14,
    label: 'Bab 5',
    title: 'Profil, Pengaturan & Data',
    subtitle: secById['profil-pengaturan'].dividerSubtitle,
    theme: 'yellow',
    iconKey: 'profil',
    topics: secById['profil-pengaturan'].items.map((i) => i.title),
  })}

  <!-- HALAMAN 15: ISI BAB 5 -->
  ${renderContentPage(secById['profil-pengaturan'], 15)}

  <!-- HALAMAN 16: FAQ & PENUTUP -->
  <section class="page content-page accent-yellow">
    <div class="top-accent-strip"></div>
    <header class="content-header">
      <span class="chapter-pill">FAQ</span>
      <h2 class="content-title">Pertanyaan Umum &amp; Penutup</h2>
    </header>

    <div class="faq-list">
      ${guidebook.faq
        .map(
          (item, i) => `
        <div class="faq-card">
          <div class="faq-q"><span class="faq-badge">T${i + 1}</span>${esc(item.q)}</div>
          <p class="faq-a">${esc(item.a)}</p>
        </div>`
        )
        .join('')}
    </div>

    <div class="closing-banner">
      <div class="closing-logo">${KAABA_SVG(52)}</div>
      <div>
        <div class="closing-title">Selamat Mempersiapkan Ibadah Umrah</div>
        <p class="closing-text">
          Semoga Allah mudahkan seluruh persiapan Bapak, Ibu, dan keluarga, diberikan kesehatan selama di Tanah Suci, dan meraih umrah yang mabrur. Buku panduan ini dapat dibuka kembali kapan saja melalui menu <strong>Profil &amp; Pengaturan &rarr; Panduan Penggunaan Aplikasi</strong>.
        </p>
      </div>
    </div>

    ${renderFooter(16, 'Pertanyaan Umum & Penutup')}
  </section>

</body>
</html>`;

const browserCandidates = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
];

const browserPath = browserCandidates.find((p) => fs.existsSync(p));
if (!browserPath) {
  console.error('Chrome/Edge tidak ditemukan untuk membuat PDF.');
  process.exit(1);
}

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mandiri-umrah-guide-'));
const tmpHtmlPath = path.join(tmpDir, 'guidebook.html');
const tmpProfileDir = path.join(tmpDir, 'profile');
fs.writeFileSync(tmpHtmlPath, html, 'utf8');
fs.mkdirSync(path.dirname(outputPdfPath), { recursive: true });

try {
  execFileSync(
    browserPath,
    [
      '--headless=new',
      `--user-data-dir=${tmpProfileDir}`,
      '--disable-gpu',
      '--no-sandbox',
      '--no-first-run',
      '--no-pdf-header-footer',
      '--virtual-time-budget=5000',
      `--print-to-pdf=${outputPdfPath}`,
      `file:///${tmpHtmlPath.replaceAll('\\', '/')}`,
    ],
    { stdio: 'pipe', timeout: 25000 }
  );
  const stat = fs.statSync(outputPdfPath);
  console.log(`PDF berhasil dibuat: ${outputPdfPath} (${(stat.size / 1024).toFixed(1)} KB)`);
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
