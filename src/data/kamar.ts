// Letak benda di gambar kamar, dalam piksel gambar asal: [kiri, atas, kanan, bawah].
// Dihitung otomatis dari model 3D oleh kamar-titik.js. Jangan diubah dengan tangan.
type Kotak = readonly [number, number, number, number];
interface Letak { lebar: Kotak; tegak: Kotak }
const UKURAN = { lebar: [1600, 900], tegak: [1200, 2000] } as const;

export const letak = {
  hariku: { lebar: [695, 157, 848, 311], tegak: [115, 1016, 346, 1241] },
  jendela: { lebar: [892, 154, 1164, 340], tegak: [397, 841, 803, 1118] },
  'rihlah-quest': { lebar: [1186, 164, 1374, 279], tegak: [836, 801, 1113, 972] },
  'data-penjualan': { lebar: [693, 332, 851, 429], tegak: [848, 988, 1093, 1136] },
  aksaralens: { lebar: [1379, 159, 1510, 287], tegak: [133, 788, 318, 979] },
  istiqomah: { lebar: [861, 630, 970, 679], tegak: [315, 1568, 453, 1643] },
  laptop: { lebar: [988, 588, 1171, 684], tegak: [471, 1509, 729, 1651] },
  kucing: { lebar: [1160, 528, 1250, 653], tegak: [751, 1417, 876, 1603] },
  'jam-digital': { lebar: [1241, 335, 1371, 415], tegak: [882, 1169, 1074, 1288] },
  layarJam: { lebar: [1254, 351, 1360, 397], tegak: [901, 1193, 1056, 1261] },
  // bukan tombol, hanya acuan arah lirikan
  kepala: { lebar: [1051, 474, 1062, 484], tegak: [592, 1334, 608, 1350] },
  sosok: { lebar: [967, 405, 1148, 551], tegak: [469, 1232, 731, 1449] },
} satisfies Record<string, Letak>;

export function gaya(nama: keyof typeof letak) {
  return (['lebar', 'tegak'] as const).flatMap((b) => {
    const [x0, y0, x1, y1] = letak[nama][b];
    const [w, h] = UKURAN[b];
    return [x0 / w, y0 / h, (x1 - x0) / w, (y1 - y0) / h].map((n, i) => `--${b[0]}${'xywh'[i]}:${+(n * 100).toFixed(2)}%`);
  }).join(';');
}
