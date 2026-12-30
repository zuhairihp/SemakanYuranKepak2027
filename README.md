# Semakan yuran KePAK

Laman untuk pensyarah dan AKP menyemak status yuran sendiri.

Paparan dihoskan di GitHub Pages. Semua data kekal dalam Google Sheet kelab dan dibaca melalui Google Apps Script.

## Susunan fail

| Fail | Kegunaan |
|---|---|
| `index.html` | Paparan laman |
| `config.js` | Alamat Apps Script |
| `manifest.webmanifest`, `sw.js`, `pasang.js` | Pemasangan sebagai aplikasi |
| `api.js` | Penghubung kepada Apps Script |
| `img/` | Logo dan gambar |
| `apps-script/Kod.gs` | Salinan kod pelayan untuk rujukan |

## Pasang

1. Dalam Google Apps Script, tampal `Kod.gs` terkini dan simpan.
2. **Deploy > Manage deployments > ikon pensel > New version > Deploy**. Pastikan **Execute as: Me** dan **Who has access: Anyone**.
3. Salin alamat yang berakhir dengan `/exec` ke dalam `config.js`.
4. Di GitHub: **Settings > Pages > Deploy from a branch > main > / (root) > Save**.

## Pasang sebagai aplikasi

- **Android (Chrome):** buka laman, tekan **Pasang aplikasi**, atau menu tiga titik > **Install app**.
- **iPhone (Safari):** tekan **Kongsi > Add to Home Screen > Add**.

Selepas mengubah mana-mana fail, tukar nombor `VERSI` dalam `sw.js` supaya telefon mengambil paparan baharu.

## Keselamatan

Repo ini boleh dibaca oleh umum. Jangan muat naik fail Excel, no. kad pengenalan, kata laluan, resit atau ID Google Sheet. ID Google Sheet hanya ditulis dalam projek Apps Script, bukan di sini.

## Kod QR pembayaran

Muat naik gambar kod QR ke folder `img` dengan nama tepat `qr-bayaran.png` (atau `qr-bayaran.jpg`). Laman GitHub dan laman Apps Script membaca gambar yang sama. Untuk menukar kod QR, muat naik fail baharu dengan nama yang sama. Hanya pemilik repo boleh menukarnya.
