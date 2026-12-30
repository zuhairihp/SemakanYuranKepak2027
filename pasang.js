// Laman semakan sengaja tidak menawarkan pemasangan supaya mudah untuk semua ahli.
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
addEventListener('beforeinstallprompt', e => e.preventDefault());
