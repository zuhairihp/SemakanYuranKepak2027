/** SEMAKAN YURAN KePAK. Projek Apps Script yang berasingan daripada portal AJK. */
var ID_SHEET = 'TAMPAL_ID_GOOGLE_SHEET_DI_SINI';

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Semakan').setTitle('Semakan yuran')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
/* Nama program daripada lajur Jenis. Ejaan biasa yang tersilap dibetulkan pada paparan sahaja. */
var EJAAN = { 'eletronik': 'Elektronik', 'elektrtik': 'Elektrik', 'binaan banggunan': 'Binaan Bangunan', 'permesinan industri': 'Pemesinan Industri' };
function program_(r) {
  var j = String(r[2]).trim().replace(/\s+/g, ' '), u = String(r[3] || '').trim();
  if (j.toUpperCase() === 'AKP') return 'AKP';
  if (!j || j.toLowerCase() === 'guru') j = u || 'Belum ditetapkan';
  return EJAAN[j.toLowerCase()] || j;
}
/** Memulangkan rekod seorang ahli sahaja. No. KP tidak dihantar balik. */
function semak(kp) {
  kp = String(kp || '').replace(/\D/g, '');
  if (kp.length !== 12) throw new Error('No. kad pengenalan mesti 12 digit.');
  var C = CacheService.getScriptCache(), gagal = Number(C.get('gagal') || 0);
  if (gagal >= 40) throw new Error('Terlalu banyak cubaan. Cuba lagi selepas 10 minit.');
  var B = SpreadsheetApp.openById(ID_SHEET), baris = function (n) { var h = B.getSheetByName(n); return !h || h.getLastRow() < 2 ? [] : h.getRange(2, 1, h.getLastRow() - 1, h.getLastColumn()).getValues(); };
  var a = baris('Ahli').filter(function (r) { var k = String(r[4]).replace(/\D/g, ''); return k.length >= 11 && ('0' + k).slice(-12) === kp; })[0];
  if (!a) { C.put('gagal', String(gagal + 1), 600); throw new Error('No. kad pengenalan tidak dijumpai. Semak nombor atau hubungi Bendahari.'); }
  var T = {}; baris('Tetapan').forEach(function (r) { T[r[0]] = Math.round(Number(r[1]) * 100) || 0; });
  var prog = program_(a), jenis = prog === 'AKP' ? 'AKP' : 'Guru';
  return {
    nama: String(a[1]), jenis: prog, unit: '', yuran: T['Yuran ' + jenis] || 0,
    bayar: baris('Transaksi').filter(function (r) { return r[0] === 'Yuran' && String(r[5]) === String(a[0]) && !r[12]; }).map(function (r) {
      return { no: String(r[1]), t: r[2] instanceof Date ? Utilities.formatDate(r[2], 'Asia/Kuala_Lumpur', 'yyyy-MM-dd') : String(r[2]), j: Math.round(Number(r[3]) * 100) };
    })
  };
}

/* ---------- Pintu masuk untuk laman di GitHub Pages ---------- */
var DIBENARKAN = { semak: semak };
function doPost(e) {
  var o;
  try {
    var r = JSON.parse(e.postData.contents);
    if (!Object.prototype.hasOwnProperty.call(DIBENARKAN, r.f)) throw new Error('Permintaan tidak dibenarkan.');
    o = { ok: true, data: DIBENARKAN[r.f].apply(null, r.a || []) };
  } catch (x) { o = { ok: false, ralat: String(x && x.message || x) }; }
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
