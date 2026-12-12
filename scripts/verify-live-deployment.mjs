#!/usr/bin/env node
// Canlı sürüm doğrulaması: canlı SPA'nın JS parçalarını, stil dosyasını ve
// ana sayfa HTML'ini indirir ve PR'lara bağlı metin işaretlerini arar.
//
// Kullanım: node scripts/verify-live-deployment.mjs <canlı-adres>   (ör. https://foposophos.com)
// Not: chunk hash'i sürüm kimliği değildir (aynı commit farklı hash üretir);
// yalnız içerik işaretleri kanıttır.
import { MARKERS, APPROVAL_MARKERS, CONTENT_APPROVAL_MARKERS } from './live-deployment-markers.mjs';

const base = (process.argv[2] || '').replace(/\/+$/, '');
if (!/^https?:\/\//.test(base)) { console.error('Kullanım: node scripts/verify-live-deployment.mjs https://<canlı-adres>'); process.exit(2); }

const fetchText = async (url) => { const r = await fetch(url, { redirect: 'follow' }); if (!r.ok) throw new Error(`${r.status} ${url}`); return r.text(); };
// Vite parçaları birbirini "./Ad-hash.js" (importing dosyaya göreli) veya "assets/Ad-hash.js" biçiminde anar.
const refRe = /["'`]((?:\.{1,2}\/|\/)?(?:[A-Za-z0-9_.\-]+\/)*[A-Za-z0-9_.\-]+\.js)["'`]/g;
const refs = (text, from) => [...text.matchAll(refRe)].map((m) => { try { return new URL(m[1], m[1].startsWith('assets/') ? base + '/' : from).href; } catch { return null; } }).filter((u) => u && u.startsWith(base + '/'));

// Paketleyici ASCII olmayan harfleri kaçışlı yazabilir (\\xF6, \\u00f6); üç biçimi de ara.
const esc = (str, fn) => str.replace(/[^\x00-\x7f]/g, fn);
const hex = (c, n) => c.charCodeAt(0).toString(16).padStart(n, '0');
const forms = (str) => [str, esc(str, (c) => '\\u' + hex(c, 4)), esc(str, (c) => '\\u' + hex(c, 4).toUpperCase()), esc(str, (c) => (c.charCodeAt(0) < 256 ? '\\x' + hex(c, 2) : '\\u' + hex(c, 4))), esc(str, (c) => (c.charCodeAt(0) < 256 ? '\\x' + hex(c, 2).toUpperCase() : '\\u' + hex(c, 4).toUpperCase()))];
const has = (text, str) => forms(str).some((f) => text.includes(f));
// Minify edilen stil dosyasında boşluk kaybolur; CSS işaretleri boşluk duyarsız karşılaştırılır.
const squeeze = (text) => text.replace(/\s+/g, '');
const hasCss = (text, str) => squeeze(text).includes(squeeze(str));

const html = await fetchText(base + '/');
const rawSrc = [...html.matchAll(/(?:src|href)=["']([^"']+\.js)["']/g)].map((m) => new URL(m[1], base + '/').href);
const queue = rawSrc.filter((u) => u.startsWith(base + '/'));
const seen = new Set(); const texts = new Map(); const failed = [];
while (queue.length && seen.size < 220) {
  const url = queue.shift(); if (seen.has(url)) continue; seen.add(url);
  try { const t = await fetchText(url); texts.set(url.slice(base.length + 1), t); for (const u of refs(t, url)) if (!seen.has(u)) queue.push(u); } catch (e) { failed.push(url); }
}

// Stil dosyaları: ana sayfadaki <link rel="stylesheet"> etiketlerinden.
const styles = new Map();
for (const m of html.matchAll(/<link[^>]+rel=["']stylesheet["'][^>]*>/g)) {
  const href = m[0].match(/href=["']([^"']+\.css)["']/)?.[1];
  if (!href) continue;
  const url = new URL(href, base + '/').href;
  if (!url.startsWith(base + '/')) continue;
  try { styles.set(url.slice(base.length + 1), await fetchText(url)); } catch (e) { failed.push(url); }
}

console.log(`İndirilen JS parçası: ${texts.size}; stil dosyası: ${styles.size}; erişilemeyen aday: ${failed.length}`);
if (failed.length) console.log('Erişilemeyen adaylar (ilk 5):', failed.slice(0, 5).join(', '));

const corpora = {
  js: [...texts.entries()],
  css: [...styles.entries()],
  html: [['/', html]],
};
let missing = 0;
for (const marker of MARKERS) {
  const corpus = corpora[marker.target] ?? [];
  const hit = marker.target === 'css'
    ? corpus.filter(([, t]) => hasCss(t, marker.text)).map(([k]) => k)
    : corpus.filter(([, t]) => has(t, marker.text)).map(([k]) => k);
  if (!hit.length) missing++;
  console.log(`${hit.length ? 'VAR  ' : 'YOK  '} ${marker.pr.padEnd(12)} [${marker.target}] ${JSON.stringify(marker.text)}${hit.length ? '  ← ' + hit[0] : ''}`);
}

// Onay kaydı: aynı parçada hem öğretmen adı hem tarih aranır.
for (const marker of APPROVAL_MARKERS) {
  const approval = [...texts].find(([, t]) => t.includes(marker.who) && t.includes(marker.date));
  console.log(`${approval ? 'VAR  ' : 'YOK  '} ${marker.pr.padEnd(12)} [js]       onay kaydı (${marker.who} + ${marker.date})${approval ? '  ← ' + approval[0] : ''}`);
  if (!approval) missing++;
}

// Belirli kazanım havuzunun onayı: kod, öğretmen ve tarih aynı derlenmiş parçada bulunmalı.
for (const marker of CONTENT_APPROVAL_MARKERS) {
  const approval = [...texts].find(([, t]) =>
    t.includes(marker.outcomeCode) && t.includes(marker.who) && t.includes(marker.date)
  );
  console.log(`${approval ? 'VAR  ' : 'YOK  '} ${marker.pr.padEnd(12)} [js]       ${marker.outcomeCode} onay kaydı (${marker.who} + ${marker.date})${approval ? '  ← ' + approval[0] : ''}`);
  if (!approval) missing++;
}

console.log(missing
  ? `\nSONUÇ: ${missing} işaret eksik — canlı main'in gerisinde.`
  : `\nSONUÇ: tüm işaretler canlıda — canlı modern arayüz dalgasını (#291) ve ödev takibi entegrasyonunu içeriyor.`);
process.exit(missing ? 1 : 0);
