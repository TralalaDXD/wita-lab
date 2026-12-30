# DIGTA — Multi-Page Material You Static Site

Paket situs statis ringan tanpa framework dengan aset terpisah (`?v=3` cache-busted) dan tiga halaman utama:
- `index.html` — Beranda (Hero + 4 Kartu Pilar: Blog, Lab, Galery, Produk + Katalog)
- `artikel.html` — Halaman Artikel terpisah
- `about.html` — Halaman Tentang DIGTA & Aris Ahmad

## Struktur Folder
```text
digta-material-you/
├── index.html
├── artikel.html
├── about.html
├── README.md
└── assets/
    ├── css/
    │   ├── tokens.css
    │   └── style.css
    ├── js/
    │   ├── theme-engine.js
    │   ├── data.js
    │   └── app.js
    └── img/
        └── logo-digta.svg
```

## Cara Menjalankan di HP (Termux)
```bash
cd /sdcard/Download/digta-material-you
python -m http.server 8080
```
Buka `http://127.0.0.1:8080` di browser ponsel (matikan mode *Desktop site* di Brave agar tampilan mobile 2 kolom aktif).
