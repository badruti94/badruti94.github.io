# badruti94.github.io

Situs portofolio pribadi, disajikan lewat **GitHub Pages**: <https://badruti94.github.io>

## Isi repo

| File | Keterangan |
|---|---|
| `index.html` | halaman utama — About, Experience, Skills, Projects, Contact |
| `style.css` | seluruh tampilan (token warna, layout, responsif, dark mode) |
| `script.js` | toggle tema, penanda bagian aktif, tahun footer |
| `img/badru.webp` | foto profil |
| `img/projects/*.svg` | cover proyek (SVG, ~1,7 KB per file) |
| `og-image.png` | gambar preview 1200x630 untuk LinkedIn/WhatsApp/X |
| `favicon.svg`, `apple-touch-icon.png` | ikon tab dan home screen |
| `404.html` | halaman 404 kustom |
| `robots.txt`, `sitemap.xml` | untuk mesin pencari |

## Bagian halaman

- **Hero / About** — nama, role, ringkasan, CTA
- **Experience** — 3 perusahaan: PT Nashta Global Utama, PT Blend Media Kreasi,
  PT Integrasi Logistik Cipta Solusi
- **Education** — Universitas Siber Asia (S1, berjalan) dan Politeknik Negeri Cilacap (D3)
- **Skills** — dikelompokkan per kategori
- **Projects** — 5 kartu statis: `pulsa-online`, `toko-buku`, `rp-chat`, `game-vtuber`
  (dengan demo live), `oauth-demo`
- **Contact** — email, GitHub, LinkedIn, WhatsApp, CV

Kartu proyek ditulis langsung di `index.html` (bukan dirender JavaScript), jadi isinya
terbaca oleh crawler dan pengunjung tanpa JS.

## Menambah / mengubah proyek

Salin satu blok `<article class="card">…</article>` di `index.html`, lalu ganti judul,
gambar cover, deskripsi, tag, dan tautan. Cover baru cukup file SVG 800x450 di
`img/projects/`.

## Menjalankan lokal

```bash
python3 -m http.server 8000
# buka http://localhost:8000
```

## Deploy

GitHub Pages menyajikan branch `master` dari root. Push ke `master` berarti langsung tayang
(±1 menit).

## Catatan

- Tidak ada build step, tidak ada dependency eksternal — ikon berupa SVG inline.
- `og-image.png` sebaiknya diperbarui kalau judul/role berubah (bisa dibuat dari
  template HTML 1200x630 lalu di-screenshot).
- Bagian Experience dan Education diambil dari CV; perbarui `index.html` kalau ada perubahan
  pekerjaan atau gelar.

MIT License — lihat [LICENSE](LICENSE).
