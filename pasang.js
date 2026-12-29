// Pemasangan aplikasi di Android, iPhone dan komputer.
(() => {
  if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  const borang = document.querySelector('#lf, #f');
  if (!borang || matchMedia('(display-mode: standalone)').matches || navigator.standalone) return;
  const kotak = document.createElement('div'); kotak.id = 'pasang'; kotak.hidden = true; borang.append(kotak);
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (ios) {
    kotak.innerHTML = '<details><summary>Pasang di iPhone</summary><ol><li>Buka laman ini dalam Safari.</li><li>Tekan butang Kongsi (petak dengan anak panah ke atas).</li><li>Pilih "Add to Home Screen", kemudian "Add".</li></ol></details>';
    kotak.hidden = false; return;
  }
  let acara;
  addEventListener('beforeinstallprompt', e => {
    e.preventDefault(); acara = e;
    kotak.innerHTML = '<button type="button">Pasang aplikasi</button>'; kotak.hidden = false;
    kotak.firstChild.onclick = async () => { acara.prompt(); await acara.userChoice; kotak.hidden = true; };
  });
  addEventListener('appinstalled', () => { kotak.hidden = true; });
})();
