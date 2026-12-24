export type Bahasa = 'id' | 'en';

export const akun = {
  email: 'hafidzfatahkamaluddinjabbar@gmail.com',
  github: 'https://github.com/HafidzFatahKJ',
  instagram: 'https://www.instagram.com/zyhapis',
};
/** Project yang memakai tiap keahlian, dicocokkan dengan kode di repo masing-masing. */
export const dipakai: Record<string, string[]> = {
  Vue: ['hariku', 'rihlah-quest', 'data-penjualan'],
  React: ['aksaralens'],
  TypeScript: ['aksaralens'],
  'Tailwind CSS': ['hariku', 'jam-digital'],
  'Alpine.js': ['jam-digital'],
  'Chart.js': ['data-penjualan'],
  Laravel: ['hariku', 'rihlah-quest'],
  PHP: ['hariku', 'rihlah-quest'],
  MySQL: ['hariku', 'rihlah-quest'],
  FastAPI: ['aksaralens'],
  Python: ['aksaralens'],
  Flutter: ['istiqomah'],
  Dart: ['istiqomah'],
  Kotlin: ['istiqomah'],
  PyTorch: ['aksaralens'],
  OpenCV: ['aksaralens'],
  ESP32: ['jam-digital'],
  'C++': ['jam-digital'],
  PlatformIO: ['jam-digital'],
};

const repo = (nama: string) => `${akun.github}/${nama}`;

export const isi = {
  id: {
    judul: 'Hafidz Fatah | Developer web dan Android',
    deskripsi:
      'Hafidz Fatah membuat aplikasi web, Android, desktop, dan perangkat ESP32. Lihat project, keahlian, dan cara menghubunginya.',
    alamat: '/',
    lompat: 'Langsung ke isi',
    nav: { project: 'Project', keahlian: 'Keahlian', kontak: 'Kontak', label: 'Menu utama' },
    bahasaLain: { label: 'English', singkat: 'EN', kode: 'en', alamat: '/en/' },
    tema: { keGelap: 'Ganti ke mode gelap', keTerang: 'Ganti ke mode terang' },
    pembuka: {
      kalimat: 'Saya membuat aplikasi web, Android, desktop, dan perangkat kecil berbasis ESP32.',
      lihat: 'Lihat project',
      hubungi: 'Hubungi saya',
      petunjukJari: 'Ketuk benda di kamar untuk membuka projectnya, atau usap kucingnya.',
      petunjuk: 'Benda di kamar ini bisa dibuka. Pilih satu untuk melihat projectnya, atau elus kucingnya.',
      benda: 'Benda di kamar',
      laptop: 'Semua kode di GitHub',
    },
    sosok: { label: 'Sapa', balasan: ['Halo!', 'Halo lagi.', 'Santai aja.'] },
    kucing: { label: 'Elus kucing', balasan: ['Meong.', 'Purr...', 'Lagi.', 'Sudah, ngoding lagi.'] },
    project: {
      judul: 'Project',
      kode: 'Lihat kode',
      kodeUntuk: 'Lihat kode {nama} di GitHub',
      lainnya: 'Project lainnya',
      pilih: 'Pilih tampilan {nama}',
      perbesar: 'Perbesar gambar {nama}',
      tutup: 'Tutup',
      sebelum: 'Gambar sebelumnya',
      sesudah: 'Gambar berikutnya',
    },
    utama: [
      {
        id: 'aksaralens',
        nama: 'AksaraLens',
        ringkas:
          'Aplikasi web yang membaca tulisan tangan aksara Jawa dan mengubahnya ke huruf Latin. Modelnya CNN yang dilatih sendiri, dan semuanya berjalan tanpa layanan luar.',
        fakta: [
          ['89,87%', 'akurasi pada 316 gambar uji'],
          ['10,6 ms', 'rata-rata membaca satu gambar di CPU'],
        ],
        teknologi: 'PyTorch, OpenCV, FastAPI, React, TypeScript',
        catatan: 'Dikerjakan bersama Brian Satriyo Wibowo.',
        tampilan: [
          ['Latihan', 'Halaman latihan AksaraLens dengan 20 aksara Jawa yang bisa dipilih'],
          ['Hasil bacaan', 'Hasil bacaan AksaraLens: dua aksara dikenali sebagai kata nama'],
          ['Galeri contoh', 'Galeri contoh tulisan tangan di AksaraLens'],
        ],
        url: repo('aksaralens'),
      },
      {
        id: 'istiqomah',
        nama: 'Istiqomah',
        ringkas:
          'Aplikasi Android untuk habit, ibadah, dan keuangan harian. Data tersimpan di HP tanpa akun, dengan widget dan cadangan ke Excel.',
        fakta: [
          ['89', 'tes otomatis untuk versi 7.0'],
          ['Tanpa akun', 'semua catatan tetap di HP'],
        ],
        teknologi: 'Flutter, Dart, Kotlin',
        catatan: '',
        tampilan: [
          ['Di HP', 'Tiga layar aplikasi Istiqomah: jadwal sepekan, rincian tugas, dan perkenalan'],
          ['Di tablet', 'Halaman Hari ini Istiqomah di tablet dengan waktu salat, habit, dan catatan'],
        ],
        url: repo('istiqomah'),
      },
      {
        id: 'jam-digital',
        nama: 'Jam Digital',
        ringkas:
          'Jam meja ESP32 dengan layar OLED dan karakter animasi. Waktu, tampilan, dan WiFi diatur dari panel web lewat HP atau laptop.',
        fakta: [
          ['5 ekspresi', 'karakter, diganti dari panel atau tombol'],
          ['Tetap akurat', 'saat listrik mati, berkat modul RTC'],
        ],
        teknologi: 'C++, ESP32, Alpine.js, Tailwind CSS',
        catatan: 'Gambar diambil dari mode simulasi panel.',
        tampilan: [
          ['Karakter', 'Panel web Jam Digital untuk memilih ekspresi karakter'],
          ['Waktu', 'Pengaturan waktu dan zona waktu di panel Jam Digital'],
          ['Layar', 'Pengaturan kontras dan mode malam layar OLED'],
          ['Perangkat', 'Halaman diagnosis perangkat ESP32'],
        ],
        url: repo('jam-digital-esp32'),
      },
    ],
    ringkas: [
      { id: 'hariku', nama: 'HariKu', teks: 'Aplikasi desktop pencatat kebiasaan dan jadwal mingguan.', teknologi: 'Vue, Laravel, NW.js', url: repo('hariku') },
      { id: 'rihlah-quest', nama: 'Rihlah Quest', teks: 'Pencatat kebiasaan bergaya game pixel dengan suasana gurun.', teknologi: 'Vue, Laravel, NW.js', url: repo('rihlah-quest') },
      { id: 'data-penjualan', nama: 'Data Penjualan', teks: 'Dasbor satu halaman untuk membaca data transaksi.', teknologi: 'Vue, Tabulator, Chart.js', url: repo('uts-desktop-vue') },
    ],
    keahlian: {
      judul: 'Keahlian',
      pengantar: 'Pilih satu keahlian untuk melihat project yang memakainya.',
      hasil: '{alat} dipakai di {project}.',
      rak: 'Buka project dari rak',
      daftar: [
        ['Web', ['Vue', 'React', 'TypeScript', 'Tailwind CSS', 'Alpine.js', 'Chart.js']],
        ['Backend dan data', ['Laravel', 'PHP', 'MySQL', 'FastAPI', 'Python']],
        ['Android', ['Flutter', 'Dart', 'Kotlin']],
        ['Pengenalan gambar', ['PyTorch', 'OpenCV']],
        ['Perangkat', ['ESP32', 'C++', 'PlatformIO']],
      ],
    },
    kontak: {
      judul: 'Punya lowongan, project, atau ide?',
      teks: 'Saya terbuka untuk kerja, magang, dan project lepas. Kirim email ke alamat ini, atau sapa saya di Instagram.',
      email: 'Kirim email',
      salin: 'Salin alamat',
      tersalin: 'Tersalin',
      instagram: 'Instagram',
      github: 'GitHub',
    },
    kaki: '© 2026 Hafidz Fatah',
    hilang: { judul: 'Halaman tidak ditemukan', teks: 'Kucingnya sudah mencari, tetapi alamat ini tidak ada.', kembali: 'Kembali ke halaman utama' },
  },
  en: {
    judul: 'Hafidz Fatah | Web and Android developer',
    deskripsi:
      'Hafidz Fatah builds web, Android and desktop apps, plus small ESP32 devices. See the projects, skills and ways to get in touch.',
    alamat: '/en/',
    lompat: 'Skip to content',
    nav: { project: 'Projects', keahlian: 'Skills', kontak: 'Contact', label: 'Main menu' },
    bahasaLain: { label: 'Bahasa Indonesia', singkat: 'ID', kode: 'id', alamat: '/' },
    tema: { keGelap: 'Switch to dark mode', keTerang: 'Switch to light mode' },
    pembuka: {
      kalimat: 'I build web, Android and desktop apps, plus small devices based on the ESP32.',
      lihat: 'See projects',
      hubungi: 'Contact me',
      petunjukJari: 'Tap the things in this room to open the project behind them, or stroke the cat.',
      petunjuk: 'You can open the things in this room. Pick one to see the project behind it, or pet the cat.',
      benda: 'Things in the room',
      laptop: 'All my code on GitHub',
    },
    sosok: { label: 'Say hi', balasan: ['Hi!', 'Hi again.', 'No rush.'] },
    kucing: { label: 'Pet the cat', balasan: ['Meow.', 'Purr...', 'Again.', 'Okay, back to coding.'] },
    project: {
      judul: 'Projects',
      kode: 'View code',
      kodeUntuk: 'View code for {nama} on GitHub',
      lainnya: 'More projects',
      pilih: 'Choose a view of {nama}',
      perbesar: 'Enlarge {nama} images',
      tutup: 'Close',
      sebelum: 'Previous image',
      sesudah: 'Next image',
    },
    utama: [
      {
        id: 'aksaralens',
        nama: 'AksaraLens',
        ringkas:
          'A web app that reads handwritten Javanese script and turns it into Latin letters. It uses a custom-trained CNN and runs without any outside service.',
        fakta: [
          ['89.87%', 'accuracy on 316 test images'],
          ['10.6 ms', 'average time to read one image on a CPU'],
        ],
        teknologi: 'PyTorch, OpenCV, FastAPI, React, TypeScript',
        catatan: 'Built together with Brian Satriyo Wibowo.',
        tampilan: [
          ['Practice', 'AksaraLens practice page with 20 Javanese letters to choose from'],
          ['Reading result', 'AksaraLens result: two letters recognised as the word nama'],
          ['Sample gallery', 'Gallery of handwriting samples in AksaraLens'],
        ],
        url: repo('aksaralens'),
      },
      {
        id: 'istiqomah',
        nama: 'Istiqomah',
        ringkas:
          'An Android app for daily habits, worship and personal finance. Data stays on the phone with no account, and there are widgets and Excel backups.',
        fakta: [
          ['89', 'automated tests for version 7.0'],
          ['No account', 'every record stays on the phone'],
        ],
        teknologi: 'Flutter, Dart, Kotlin',
        catatan: 'The app interface is in Indonesian.',
        tampilan: [
          ['On a phone', 'Three Istiqomah screens: weekly schedule, task details and welcome page'],
          ['On a tablet', 'Istiqomah Today page on a tablet with prayer times, habits and notes'],
        ],
        url: repo('istiqomah'),
      },
      {
        id: 'jam-digital',
        nama: 'Jam Digital',
        ringkas:
          'An ESP32 desk clock with an OLED screen and an animated character. Time, display and WiFi are set from a web panel on a phone or laptop.',
        fakta: [
          ['5 expressions', 'for the character, changed by panel or button'],
          ['Keeps time', 'through power cuts, thanks to an RTC module'],
        ],
        teknologi: 'C++, ESP32, Alpine.js, Tailwind CSS',
        catatan: 'The image comes from the panel’s simulation mode.',
        tampilan: [
          ['Character', 'Jam Digital web panel for choosing the character’s expression'],
          ['Time', 'Time and time zone settings in the Jam Digital panel'],
          ['Display', 'Contrast and night mode settings for the OLED screen'],
          ['Device', 'ESP32 device diagnostics page'],
        ],
        url: repo('jam-digital-esp32'),
      },
    ],
    ringkas: [
      { id: 'hariku', nama: 'HariKu', teks: 'A desktop app for tracking habits and a weekly schedule.', teknologi: 'Vue, Laravel, NW.js', url: repo('hariku') },
      { id: 'rihlah-quest', nama: 'Rihlah Quest', teks: 'A habit tracker styled as a pixel game set in the desert.', teknologi: 'Vue, Laravel, NW.js', url: repo('rihlah-quest') },
      { id: 'data-penjualan', nama: 'Data Penjualan', teks: 'A one-page dashboard for reading sales data.', teknologi: 'Vue, Tabulator, Chart.js', url: repo('uts-desktop-vue') },
    ],
    keahlian: {
      judul: 'Skills',
      pengantar: 'Pick a skill to see which projects use it.',
      hasil: '{alat} is used in {project}.',
      rak: 'Open a project from the shelf',
      daftar: [
        ['Web', ['Vue', 'React', 'TypeScript', 'Tailwind CSS', 'Alpine.js', 'Chart.js']],
        ['Backend and data', ['Laravel', 'PHP', 'MySQL', 'FastAPI', 'Python']],
        ['Android', ['Flutter', 'Dart', 'Kotlin']],
        ['Image recognition', ['PyTorch', 'OpenCV']],
        ['Devices', ['ESP32', 'C++', 'PlatformIO']],
      ],
    },
    kontak: {
      judul: 'Have a job, a project or an idea?',
      teks: 'I am open to jobs, internships and freelance work. Email me at this address, or say hi on Instagram.',
      email: 'Send email',
      salin: 'Copy address',
      tersalin: 'Copied',
      instagram: 'Instagram',
      github: 'GitHub',
    },
    kaki: '© 2026 Hafidz Fatah',
    hilang: { judul: 'Page not found', teks: 'The cat looked everywhere, but this address does not exist.', kembali: 'Back to the home page' },
  },
} as const;
