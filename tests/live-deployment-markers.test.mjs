import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

import { MARKERS, APPROVAL_MARKERS, CONTENT_APPROVAL_MARKERS } from "../scripts/live-deployment-markers.mjs";
import { RUNTIME_PACKAGE_ACTIVATION_SUMMARY } from "../src/core/curriculum/runtime-activation.ts";

const ROOT = fileURLToPath(new URL("..", import.meta.url));

const walk = async (dir, extensions) => {
  const found = [];
  let entries = [];
  try { entries = await readdir(dir, { withFileTypes: true }); } catch { return found; }
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) found.push(...(await walk(full, extensions)));
    else if (extensions.includes(extname(entry.name))) found.push(full);
  }
  return found;
};

const cssFiles = await walk(join(ROOT, "app"), [".css"]);
// İşaret kaydının kendisi korpusa girmez: aksi hâlde her işaret "kaynakta bulundu"
// sayılır ve kayma koruması anlamsızlaşır.
const REGISTRY = ["live-deployment-markers.mjs", "verify-live-deployment.mjs"];
const scriptFiles = [
  ...(await walk(join(ROOT, "app"), [".ts", ".tsx", ".mjs"])),
  ...(await walk(join(ROOT, "src"), [".ts", ".tsx"])),
  ...(await walk(join(ROOT, "scripts"), [".mjs"])),
].filter((file) => !REGISTRY.some((name) => file.endsWith(name)));
const readAll = async (files) => (await Promise.all(files.map((file) => readFile(file, "utf8")))).join("\n");
const cssCorpus = await readAll(cssFiles);
const scriptCorpus = await readAll(scriptFiles);\nconst requireSourceCache = new Map(await Promise.all(scriptFiles.map(async (file) => [file, await readFile(file, "utf8")])));

// Minify ve kaynak yazımı arasındaki tek fark: tırnak ve boşluk. Karşılaştırma
// bu yüzden yalnız anlamlı karakterlere bakar.
const squeeze = (text) => text.replace(/["']/g, "").replace(/\s+/g, "");

test("canlı doğrulama işaretlerinin tamamı kaynakta gerçekten bulunur (kayma koruması)", () => {
  assert.ok(MARKERS.length >= 18, `işaret sayısı ${MARKERS.length} — modern arayüz dalgası kapsamı daralmış`);
  for (const marker of MARKERS) {
    const corpus = marker.target === "css" ? cssCorpus : scriptCorpus;
    assert.ok(
      squeeze(corpus).includes(squeeze(marker.text)),
      `${marker.pr} işareti kaynakta yok (hedef: ${marker.target}): ${JSON.stringify(marker.text)}`,
    );
  }
});

test("işaretlerin hedef türü kaynaktaki dosya türüyle uyuşur", () => {
  for (const marker of MARKERS) {
    assert.ok(["js", "css", "html"].includes(marker.target), `geçersiz hedef: ${marker.target}`);
    if (marker.target === "css") {
      assert.ok(squeeze(cssCorpus).includes(squeeze(marker.text)), `css işareti .css dosyasında yok: ${marker.text}`);
    } else {
      assert.ok(squeeze(scriptCorpus).includes(squeeze(marker.text)), `js işareti betik kaynağında yok: ${marker.text}`);
    }
  }
});

test("modern arayüz dalgasının her dilimi canlı doğrulamada temsil edilir", () => {
  const covered = new Set(MARKERS.map((marker) => marker.pr));
  for (const pr of ["#268–#271", "#272–#278", "#279", "#284", "#285", "#288", "#289", "#290", "#291"]) {
    assert.ok(covered.has(pr), `${pr} dilimi için canlı işareti yok — dönem kör kalmış`);
  }
});

test("öğretmen onay kaydı işaretlerinin metni kaynakta bulunur", () => {
  for (const marker of APPROVAL_MARKERS) {
    assert.ok(squeeze(scriptCorpus).includes(squeeze(marker.who)), marker.date);
    assert.ok(squeeze(scriptCorpus).includes(squeeze(marker.date)), marker.date);
  }
});

test("onay kaydı tarihleri birbirinden ayrıdır (canlı işareti hangi onayı göstereceğini bilir)", () => {
  const dates = APPROVAL_MARKERS.map((marker) => marker.date);
  assert.equal(new Set(dates).size, dates.length, 'onay tarihleri çakışıyor');
  for (const marker of APPROVAL_MARKERS) {
    const others = APPROVAL_MARKERS.filter((other) => other !== marker);
    for (const other of others) assert.notEqual(marker.date, other.date);
  }
});

test("aktivasyon satırı gösteren canlı işaretleri aktivasyon tablosuyla çapraz denetler", () => {
  // Kayma korumasının zayıf noktası: bir işaret metni, aktivasyon tablosunun gerçek
  // satırı olmasa da kaynakta "bulunabilir" (örneğin bir yorum satırında kalıntı).
  // Bu denetim işaret ile tabloyu karşılaştırır: tablo "enabled" diyorsa işaret de
  // "enabled" demeli; tersi de geçerlidir.
  const table = new Set(RUNTIME_PACKAGE_ACTIVATION_SUMMARY);
  let checked = 0;
  for (const marker of MARKERS) {
    if (!/^[a-z]+@\d{4}\.\d+=(enabled|disabled)$/u.test(marker.text)) continue;
    checked += 1;
    assert.ok(
      table.has(marker.text),
      `${marker.pr} işareti aktivasyon tablosuyla çelişiyor: ${JSON.stringify(marker.text)}`,
    );
  }
  assert.ok(checked >= 2, `aktivasyon işareti sayısı ${checked} — çapraz denetim boş kalmış`);
});

test("işaret metinleri boş değildir ve tekrarlanmaz", () => {
  const seen = new Set();
  for (const marker of MARKERS) {
    assert.ok(marker.text.length > 6, `işaret metni çok kısa: ${marker.text}`);
    assert.ok(marker.pr.startsWith("#"), `PR etiketi eksik: ${marker.pr}`);
    const key = `${marker.pr}|${marker.text}`;
    assert.ok(!seen.has(key), `tekrarlanan işaret: ${key}`);
    seen.add(key);
  }
});


test("FEL.10.3.1 içerik onayı canlı doğrulama işaretinde kazanım kodu, öğretmen ve tarihle eşlenir", () => {
  assert.equal(CONTENT_APPROVAL_MARKERS.length, 1);
  for (const marker of CONTENT_APPROVAL_MARKERS) {
    assert.ok(marker.outcomeCode && marker.who && marker.date && marker.pr);
    const matchingSource = scriptFiles.find((file) => {
      const source = requireSourceCache.get(file);
      return source?.includes(marker.outcomeCode)
        && source.includes(marker.who)
        && source.includes(marker.date);
    });
    assert.ok(matchingSource, `${marker.outcomeCode} onayı kod, öğretmen ve tarihle aynı kaynak dosyada bulunmalı`);
  }
});
