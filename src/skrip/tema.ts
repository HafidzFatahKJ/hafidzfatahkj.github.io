// Mode siang dan malam. Dipakai tombol di kepala halaman dan jendela di kamar.
const akar = document.documentElement;
const gelapSistem = matchMedia('(prefers-color-scheme: dark)');
export type Mode = 'gelap' | 'terang';

export const modeKini = (): Mode => (akar.dataset.tema as Mode | undefined) ?? (gelapSistem.matches ? 'gelap' : 'terang');

// Gambar kamar mengikuti mode sistem lewat media query. Saat pengunjung memilih sendiri, media query-nya diganti.
const aturSumber = (wadah: ParentNode, paksa?: Mode) =>
  wadah.querySelectorAll<HTMLSourceElement>('source[data-mode]').forEach((s) => {
    const cocok = !paksa ? ` and (prefers-color-scheme: ${s.dataset.mode === 'gelap' ? 'dark' : 'light'})` : s.dataset.mode === paksa ? '' : ' and (max-width: 0px)';
    s.media = s.dataset.layar + cocok;
  });

export function terapkan() {
  const mode = modeKini();
  akar.dataset.mode = mode;
  if (akar.dataset.tema) {
    aturSumber(document, mode);
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute('content', mode === 'gelap' ? '#18222f' : '#edf3e8'));
  }
  document.querySelectorAll<HTMLElement>('[data-ke-gelap]').forEach((t) => {
    t.hidden = false;
    t.setAttribute('aria-label', (mode === 'gelap' ? t.dataset.keTerang : t.dataset.keGelap) ?? '');
  });
}

let sibuk = false;
export async function gantiMode() {
  if (sibuk) return;
  sibuk = true;
  const tuju: Mode = modeKini() === 'gelap' ? 'terang' : 'gelap';
  // Unduh dulu gambar kamar yang baru supaya pergantiannya tidak berkedip.
  const kamar = document.querySelector('[data-kamar] picture')?.cloneNode(true) as HTMLElement | undefined;
  if (kamar) {
    aturSumber(kamar, tuju);
    await Promise.race([kamar.querySelector('img')!.decode().catch(() => {}), new Promise((r) => setTimeout(r, 1500))]);
  }
  const ganti = () => {
    akar.dataset.tema = tuju;
    try { localStorage.setItem('tema', tuju); } catch {}
    terapkan();
  };
  if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(ganti);
  else ganti();
  sibuk = false;
}

gelapSistem.addEventListener('change', terapkan);
