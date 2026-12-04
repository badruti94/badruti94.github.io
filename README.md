# badruti94.github.io

Situs portofolio pribadi, disajikan lewat **GitHub Pages**: <https://badruti94.github.io>

## Isi

| File | Keterangan |
|---|---|
| `index.html` | halaman utama — About Me, Skill, Project, Contact Me |
| `style.css` | seluruh tampilan (layout, komponen, responsif) |
| `script.js` | perilaku halaman (navigasi, animasi, render daftar proyek) |
| `data.js` | data proyek & profil yang dirender oleh `script.js` |
| `img/` | gambar dan aset |

## Bagian halaman

- **About Me** — ringkasan profil + tombol Download CV
- **Skill** — daftar teknologi yang dipakai sehari-hari
- **Project** — daftar proyek, dirender dari `data.js` (butuh JavaScript aktif)
- **Contact Me** — email, LinkedIn, WhatsApp

## Menjalankan lokal

```bash
python3 -m http.server 8000
# buka http://localhost:8000
```

## Deploy

Repo ini disajikan langsung oleh GitHub Pages dari branch `master` (root). Push ke `master`
berarti langsung tayang.

## Catatan

Daftar proyek dirender lewat JavaScript (`data.js`). Tanpa JavaScript, bagian Project hanya
menampilkan teks pengganti — mesin pencari dan pembaca tanpa JS tidak melihat daftar proyeknya.

MIT License — lihat [LICENSE](LICENSE).