// Angka jam 3x5 kotak. Angka 2 di Pixelify Sans terbaca seperti S, jadi jam di kamar memakai bentuk ini.
const BARIS: Record<string, number[]> = {
  '0': [7, 5, 5, 5, 7], '1': [2, 6, 2, 2, 7], '2': [7, 1, 7, 4, 7], '3': [7, 1, 7, 1, 7], '4': [5, 5, 7, 1, 1],
  '5': [7, 4, 7, 1, 7], '6': [7, 4, 7, 5, 7], '7': [7, 1, 1, 1, 1], '8': [7, 5, 7, 5, 7], '9': [7, 5, 7, 1, 7],
};

/** Jalur SVG untuk teks "JJ:MM" pada kotak 17 x 5. */
export function jalurJam(teks: string) {
  let x = 0, d = '';
  for (const c of teks) {
    if (c === ':') { d += `M${x} 1h1v1h-1zM${x} 3h1v1h-1z`; x += 2; continue; }
    BARIS[c].forEach((b, y) => { for (let i = 0; i < 3; i++) if (b & (4 >> i)) d += `M${x + i} ${y}h1v1h-1z`; });
    x += 4;
  }
  return d;
}
