// Lembar 12 bingkai: kotak terisi sedikit demi sedikit secara acak. Dipakai sebagai mask untuk transisi pixel.
export const BINGKAI = 12;

export function lembarPudar(kolom: number, baris: number) {
  let benih = 7;
  const acak = () => ((benih = (benih * 16807) % 2147483647) - 1) / 2147483646;
  const ambang = Array.from({ length: kolom * baris }, acak);
  let d = '';
  for (let b = 1; b < BINGKAI; b++) {
    const isi = (x: number, y: number) => x < kolom && ambang[y * kolom + x] <= b / (BINGKAI - 1);
    for (let y = 0; y < baris; y++)
      for (let x = 0; x < kolom; x++) {
        if (!isi(x, y)) continue;
        let n = 1;
        while (isi(x + n, y)) n++;
        d += `M${b * kolom + x} ${y}h${n}v1h-${n}z`;
        x += n;
      }
  }
  const lebar = kolom * BINGKAI;
  return new Response(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${lebar}" height="${baris}" viewBox="0 0 ${lebar} ${baris}" preserveAspectRatio="none" shape-rendering="crispEdges"><path d="${d}"/></svg>`,
    { headers: { 'Content-Type': 'image/svg+xml' } },
  );
}
