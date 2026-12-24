# Website CV Hafidz Fatah

Website CV dalam bahasa Indonesia dan Inggris: <https://hafidzfatahkj.github.io>

<img src="public/og-id.png" width="100%" alt="Halaman pembuka website CV Hafidz Fatah">

## Teknologi

Astro dan TypeScript, tanpa framework antarmuka.

Kamar di halaman pembuka dipotret dari model 3D, jadi HP pengunjung hanya memuat gambar. Ada empat potret di `src/assets/kamar/`: layar lebar dan tegak, siang dan malam. Gerak tokoh dan kucing memakai lembar 42 gambar yang baru diunduh setelah halaman selesai dimuat. Benda di kamar adalah tautan HTML biasa, sehingga tetap bisa dibuka lewat keyboard dan tanpa JavaScript.

Tata letak kamar punya tiga bentuk: tegak (HP dan tablet tegak), hampir persegi (HP lipat terbuka), dan lebar. Di layar sentuh, ketukan menampilkan nama benda sebentar sebelum membuka projectnya, dan kucing bisa diusap langsung dengan jari.

## Menjalankan

```sh
npm install
npm run dev
```

## Mengubah isi

| Yang diubah | Berkas |
|---|---|
| Teks kedua bahasa dan tautan | `src/data/isi.ts` |
| Project yang memakai tiap keahlian | `dipakai` di `src/data/isi.ts` |
| Letak benda di kamar | `src/data/kamar.ts` |
| Warna dan huruf | `src/styles/dasar.css` |
| Gambar project | `src/assets/` |

Setiap perubahan di branch `main` ditayangkan otomatis lewat GitHub Actions.
