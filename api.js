// Menghubungkan laman GitHub Pages kepada Google Apps Script.
(() => {
  const panggil = async (f, a) => {
    const u = String(window.URL_APPS_SCRIPT || '');
    if (!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(u)) throw new Error('Alamat Apps Script belum diisi dalam config.js.');
    let r, t;
    // text/plain mengelakkan semakan awal CORS yang tidak disokong oleh Apps Script
    try { r = await fetch(u, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ f, a }), redirect: 'follow' }); t = await r.text(); }
    catch { throw new Error('Tidak dapat menghubungi pelayan. Semak internet dan cuba lagi.'); }
    let o; try { o = JSON.parse(t); } catch { throw new Error('Pelayan belum dikemas kini. Pasang Kod.gs terkini dan deploy sebagai New version.'); }
    if (!o.ok) throw new Error(o.ralat || 'Ralat pelayan.');
    return o.data;
  };
  const jalan = (ok, no) => new Proxy({}, { get: (_, f) =>
    f === 'withSuccessHandler' ? h => jalan(h, no) : f === 'withFailureHandler' ? h => jalan(ok, h) :
    (...a) => { panggil(f, a).then(d => ok && ok(d), e => no ? no(e) : console.error(e)); } });
  window.google = { script: { run: jalan() } };
})();
