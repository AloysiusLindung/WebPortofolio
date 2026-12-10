/* =========================================================
   Parlindungan Situmorang — Portfolio
   Hanya perilaku (behaviour). Semua isi ada di index.html.
   File ini dimuat di <head> tanpa defer supaya tema dipasang
   sebelum halaman tergambar (tidak ada kedipan putih di dark mode).
   ========================================================= */

(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('js');

  /* ---------- Penyimpanan aman (localStorage bisa diblokir) ---------- */
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* abaikan */ } }
  };

  /* ---------- Tema: dipasang secepat mungkin ---------- */
  var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  var savedTheme = store.get('ps-theme');
  root.setAttribute('data-theme', savedTheme || (prefersDark ? 'dark' : 'light'));

  /* ---------- Bahasa: Inggris default, Indonesia opsional ---------- */
  var savedLang = store.get('ps-lang');
  var lang = savedLang === 'id' ? 'id' : 'en';
  root.setAttribute('lang', lang);

  /* Teks bahasa Indonesia. Teks bahasa Inggris diambil langsung dari HTML. */
  var ID = {
    'skip': 'Lewati ke konten',
    'nav.about': 'Tentang', 'nav.experience': 'Pengalaman', 'nav.projects': 'Proyek',
    'nav.awards': 'Prestasi', 'nav.skills': 'Keahlian', 'nav.contact': 'Kontak', 'nav.cv': 'Unduh CV',
    'menu.open': 'Buka menu', 'menu.close': 'Tutup',
    'theme.toDark': 'Ganti ke mode gelap', 'theme.toLight': 'Ganti ke mode terang',

    'hero.status': 'Terbuka untuk peluang kerja · Lulus Jan 2027',
    'hero.eyebrow': 'Statistika · Analisis Data · Machine Learning',
    'hero.lead': 'Mahasiswa tingkat akhir Statistika Universitas Diponegoro yang mengubah data berantakan menjadi keputusan — dari deteksi anomali dan pipeline NLP sampai peramalan runtun waktu.',
    'hero.cta1': 'Lihat proyek', 'hero.cta2': 'Unduh CV (PDF)',
    'hero.loc': 'Semarang · Kabanjahe · bersedia relokasi',
    'hero.photoAlt': 'Foto Parlindungan Situmorang memakai jas hitam dan dasi',

    'hl.gpa': 'IPK, Statistika · Undip', 'hl.satriaVal': 'Juara 3', 'hl.satria': 'Nasional · Satria Data 2026',
    'hl.team': 'Anggota panitia dipimpin', 'hl.clients': 'Klien akademik didampingi',

    'about.eyebrow': '01 — Tentang', 'about.title': 'Statistika dulu, baru tools.',
    'about.p1': 'Saya mahasiswa Statistika Universitas Diponegoro dan penerima beasiswa Karya Salemba Empat (KSE). Saya menjadi supervisor proyek analisis data untuk klien akademisi dan industri di SC-SCSI Undip, dan sejak 2024 menjadi konsultan statistik lepas.',
    'about.p2': 'Bagi saya yang penting adalah memilih metode yang tepat, mengujinya dengan jujur, dan menjelaskan hasilnya agar bisa langsung dipakai untuk mengambil keputusan.',
    'edu.label': 'Pendidikan · 2023 – Jan 2027 (perkiraan)',
    'edu.degree': 'S1 Statistika, Universitas Diponegoro',
    'edu.meta': 'IPK 3,76 / 4,00 · Sudah sidang skripsi · Penerima beasiswa KSE 2025–sekarang',
    'edu.course': 'Mata kuliah · semua nilai A',
    'c.econ': 'Ekonometrika', 'c.ts': 'Analisis Runtun Waktu', 'c.mv': 'Statistika Multivariat',
    'c.fin': 'Matematika Finansial', 'c.bda': 'Analisis Keputusan Bisnis', 'c.db': 'Basis Data', 'c.mr': 'Metode Riset Pasar',
    'edu.hs': 'SMA Negeri 1 Kabanjahe, jurusan MIPA · 2019–2022 · nilai rata-rata 90,73',

    'exp.eyebrow': '02 — Pengalaman', 'exp.title': 'Tempat saya bekerja dengan data',
    'tab.work': 'Kerja', 'tab.teaching': 'Mengajar', 'tab.leadership': 'Kepemimpinan',
    'j1.date': 'Feb 2026 – Sekarang',
    'j1.p1': 'Supervisor proyek analisis data untuk klien akademisi (S1, S2, S3) dan industri.',
    'j1.p2': 'Mengoordinasikan dan mengawasi proyek agar metode statistika dan kualitas hasil analisis sesuai.',
    'j1.p3': 'Konsultasi pengolahan data, pemilihan metode, analisis, dan interpretasi hasil untuk klien.',
    'j1.p4': 'Menulis materi statistika di Medium SC-SCSI Universitas Diponegoro.',
    'j2.date': 'Mei 2024 – Sekarang', 'j2.org': 'Mandiri · Remote',
    'j2.p1': 'Layanan analisis dan konsultasi data secara independen, terutama untuk mahasiswa S1 dan S2.',
    'j2.p2': 'Mengolah, menganalisis, dan menginterpretasikan data dengan metode statistika yang sesuai, lalu menjelaskan temuannya secara sistematis.',
    'j3.date': 'Jan – Feb 2026',
    'j3.p1': 'Mengembangkan model (Python, Pandas, Scikit-learn, Isolation Forest) untuk mendeteksi jawaban tidak relevan, tidak wajar, atau asal-asalan pada aplikasi kuesioner kesehatan mental karyawan (DASS-42 dan DASS-21).',
    'j3.p2': 'Mengembangkan prototipe AI sederhana yang memberi rekomendasi kepada karyawan berdasarkan tingkat keparahan hasil asesmen DASS.',
    'j3.p3': 'Data entry, pembersihan, dan pengelolaan data untuk mendukung pekerja lapangan di setiap kebun.',
    'j4.date': 'Agu – Des 2026', 'j4.role': 'Asisten Mata Kuliah Data Mining', 'j4.org': 'Departemen Statistika, Universitas Diponegoro',
    'j4.p1': 'Dipilih oleh dosen pengampu untuk mengajar Data Mining kepada mahasiswa Statistika semester 5.',
    'l1.date': 'Agu 2026 – Sekarang', 'l1.role': 'Steering Committee Eksternal',
    'l1.p1': 'Mengarahkan Project Officer dan Vice Project Officer program kerja eksternal departemen Edutekno (Edukasi dan Teknologi).',
    'l2.role': 'Ketua', 'l2.org': 'Pelayanan Rohani Mahasiswa Katolik, Fakultas Sains dan Matematika, Undip',
    'l2.p1': 'Skor kinerja organisasi 88,2 — tiga besar di fakultas.',
    'l2.p2': 'Pendanaan naik 75% dan 4 program baru diluncurkan.',
    'l3.date': 'Sep 2024', 'l3.role': 'Ketua Pelaksana, LKMM-PD', 'l3.org': 'Mahasiswa Katolik, Fakultas Sains dan Matematika, Undip',
    'l3.p1': 'Jumlah peserta naik lebih dari dua kali lipat (di atas 100%).',
    'l3.p2': 'Menyusun kurikulum pelatihan kepemimpinan.',
    'l4.date': 'Mei 2024', 'l4.role': 'Ketua Pelaksana, PORSENI', 'l4.org': 'Mahasiswa Katolik, Universitas Diponegoro',
    'l4.p1': 'Memimpin 40+ panitia untuk acara lintas 12 fakultas.',
    'l4.p2': 'Memperkenalkan sistem pendaftaran online.',

    'proj.eyebrow': '03 — Proyek', 'proj.title': 'Karya pilihan', 'proj.filterLabel': 'Saring proyek',
    'f.all': 'Semua', 'f.fc': 'Peramalan', 'proj.cta': 'Lihat studi kasus',
    'p1.badge': 'Juara 3 Nasional · Satria Data 2026',
    'p1.text': 'Model berbasis gambar yang mengenali kategori sampah elektronik dan menyarankan cara penanganannya, di dalam platform web untuk warga, pengepul, dan pemerintah.',
    'p2.badge': 'Semifinalis · Satria Data 2025',
    'p2.text': 'Mentranskripsi video ulasan produk dengan Whisper, mengklasifikasi kategori dan sentimen aspek dengan BERT hasil fine-tuning, lalu membuat ringkasan dengan mT5 di aplikasi Flask.',
    'p3.badge': 'Magang · PTPN IV Regional II', 'p3.title': 'Filter Kualitas Jawaban Kuesioner',
    'p3.text': 'Model Isolation Forest yang menandai jawaban asal-asalan atau tidak valid pada kuesioner kesehatan mental DASS-42 / DASS-21 sebelum hasilnya dipakai.',
    'p4.badge': 'Proyek runtun waktu · Apr 2025', 'p4.title': 'Peramalan Tren Pasar — AMRT',
    'p4.text': 'Peramalan tren dan pola musiman saham perusahaan ritel besar Indonesia, dengan akurasi jangka pendek yang divalidasi sebagai dasar perencanaan.',

    'case.pipeline': 'Alur kerja', 'case.built': 'Yang saya kerjakan', 'case.outcome': 'Hasil',
    'case.prev': 'Proyek sebelumnya', 'case.next': 'Proyek berikutnya',
    'p1.sub': 'Klasifikasi gambar dan sistem web multi-peran · Satria Data 2026',
    'p1.s1a': 'Foto e-waste', 'p1.s1b': 'diunggah pengguna', 'p1.s2a': 'Model gambar', 'p1.s2b': 'klasifikasi &amp; klasterisasi',
    'p1.s3a': 'Panduan', 'p1.s3b': 'penanganan &amp; daur ulang', 'p1.s4a': 'Platform web', 'p1.s4b': 'warga · pengepul · pemerintah',
    'p1.built': 'Memimpin proyek dari awal sampai akhir: perumusan masalah, desain solusi, pemodelan, hingga pengembangan web. Model mengenali kategori sampah elektronik dari gambar dan menyarankan penanganan serta daur ulang yang tepat. Platform memberi warga panduan setor dan pemilahan, membantu pengepul mencatat pengambilan, dan menyediakan dasbor pemantauan untuk pemerintah.',
    'p1.outcome': 'Juara 3 nasional bidang Big Data Competition pada Satria Data 2026 (Kemdiktisaintek), 25–29 Oktober 2026 di Universitas Diponegoro.',
    'cert.view': 'Lihat sertifikat',
    'p2.sub': 'Pipeline NLP end-to-end dan dasbor untuk video ulasan produk · Okt 2025',
    'p2.s1a': 'Video ulasan', 'p2.s1b': 'audio lewat FFmpeg', 'p2.s2b': 'transkripsi', 'p2.s3b': 'kategori + sentimen aspek',
    'p2.s4b': 'ringkasan naratif', 'p2.s5a': 'Aplikasi Flask', 'p2.s5b': 'dasbor Chart.js',
    'p2.built': 'Pipeline AI yang mentranskripsi video ulasan dengan OpenAI Whisper dan FFmpeg, model BERT hasil fine-tuning untuk klasifikasi kategori produk dan aspect-based sentiment analysis (kamera, baterai, harga), serta ringkasan naratif mT5 multibahasa yang ditampilkan bersama grafik sentimen di aplikasi web Flask.',
    'p2.outcome': 'Lolos ke semifinal Satria Data Big Data Challenge 2025 tingkat nasional.',
    'p3.sub': 'Deteksi anomali untuk kuesioner kesehatan mental karyawan · Jan–Feb 2026',
    'p3.s1a': 'Jawaban', 'p3.s2a': 'Persiapan', 'p3.s2b': 'pembersihan dengan Pandas', 'p3.s3b': 'menandai jawaban tidak valid',
    'p3.s4a': 'Rekomendasi', 'p3.s4b': 'sesuai tingkat keparahan',
    'p3.built': 'Model deteksi jawaban tidak relevan, tidak wajar, atau asal-asalan pada aplikasi kuesioner DASS-42 dan DASS-21, sebagai penyaring kualitas data. Saya juga membuat prototipe AI sederhana yang memberi rekomendasi kepada karyawan berdasarkan tingkat keparahan hasilnya.',
    'p3.outcome': 'Dikerjakan selama magang dua bulan di PT Perkebunan Nusantara IV Regional II, Medan, bersama pekerjaan data entry dan pembersihan data untuk kebun-kebun.',
    'p4.sub': 'Peramalan tren dan pola musiman saham perusahaan ritel besar Indonesia · Apr 2025',
    'p4.s1a': 'Data historis', 'p4.s1b': 'harga saham AMRT', 'p4.s2a': 'Analisis pola', 'p4.s2b': 'tren &amp; musiman',
    'p4.s3a': 'Model peramalan', 'p4.s4a': 'Validasi', 'p4.s4b': 'akurasi jangka pendek',
    'p4.built': 'Model peramalan tren dan fluktuasi musiman AMRT berdasarkan pola historis perilaku pasar, dengan akurasi jangka pendek yang sudah divalidasi.',
    'p4.outcome': 'Dasar berbasis data untuk keputusan perencanaan strategis.',

    'awards.eyebrow': '04 — Prestasi', 'awards.title': 'Kompetisi &amp; penghargaan',
    'a1.place': 'Juara 3', 'a2.place': 'Juara 1', 'a3.place': 'Peringkat 6', 'a4.place': 'Semifinalis',
    'a5.place': 'Medali Perak', 'a6.place': 'Medali Emas',
    'a5.name': 'International Science Olympiad (Matematika) · Lembaga Kompetisi Indonesia',
    'a6.name': 'Olimpiade Literasi Matematika Nasional · POSI',
    'a7.name': 'Olimpiade Numerasi Nasional (ONN) · POSI',
    'lvl.nat': 'Nasional', 'lvl.int': 'Internasional', 'cert.short': 'Sertifikat',
    'cert.title': 'Sertifikat', 'cert.satria': 'Juara 3 · Satria Data 2026', 'cert.rafatech': 'Juara 1 · Essay IT Rafatech 2025',
    'cert.fdaOrg': 'Komdigi · Digital Talent Scholarship · 260 jam',

    'skills.eyebrow': '05 — Keahlian', 'skills.title': 'Perangkat kerja',
    'skills.tools': 'Pemrograman &amp; tools', 'lv.adv': 'Mahir', 'lv.mid': 'Menengah', 'lv.used': 'Dipakai',
    'skills.methods': 'Metode', 'm.ts': 'Peramalan runtun waktu', 'm.mv': 'Analisis multivariat', 'm.cls': 'Klasifikasi',
    'm.clu': 'Klasterisasi', 'm.ad': 'Deteksi anomali', 'm.credit': 'Analisis risiko kredit', 'm.fin': 'Analisis keuangan',
    'm.viz': 'Visualisasi &amp; pelaporan data',
    'skills.libs': 'Library &amp; tools lain', 'm.html': 'HTML/CSS (dasar)',
    'skills.training': 'Pelatihan', 't1': 'Komdigi · Sep 2025', 't2': 'Komdigi FGA · Jul–Agu 2025 · 260 jam', 't4': 'SC-SCSI Undip · Sep 2024',
    'skills.lang': 'Bahasa:', 'skills.langList': 'Indonesia (penutur asli) · Inggris (membaca dan mendengar baik; menulis dan berbicara cukup)',

    'contact.eyebrow': '06 — Kontak', 'contact.title': 'Punya data yang butuh jawaban jelas?',
    'contact.text': 'Terbuka untuk posisi full-time, program management trainee, dan proyek data mulai Januari 2027.',
    'contact.copy': 'Salin', 'contact.linkedin': 'Profil LinkedIn',
    'footer.top': 'Kembali ke atas ↑'
  };

  /* Teks dinamis yang dibuat oleh skrip */
  var STR = {
    en: {
      copied: 'Copied ✓', copy: 'Copy', toast: 'Email copied to clipboard', copyFail: 'Copy failed — please copy it manually',
      showing: function (n) { return 'Showing ' + n + (n === 1 ? ' project' : ' projects'); },
      caseCount: function (i, n) { return 'Project ' + i + ' of ' + n; },
      toDark: 'Switch to dark mode', toLight: 'Switch to light mode'
    },
    id: {
      copied: 'Tersalin ✓', copy: 'Salin', toast: 'Email tersalin', copyFail: 'Gagal menyalin — silakan salin manual',
      showing: function (n) { return 'Menampilkan ' + n + ' proyek'; },
      caseCount: function (i, n) { return 'Proyek ' + i + ' dari ' + n; },
      toDark: 'Ganti ke mode gelap', toLight: 'Ganti ke mode terang'
    }
  };

  var CERTS = {
    satria: { src: 'assets/certificates/satria-data-2026.webp', en: '3rd Place — Satria Data 2026 Big Data Competition (Kemdiktisaintek)', id: 'Juara 3 — Big Data Competition Satria Data 2026 (Kemdiktisaintek)' },
    rafatech: { src: 'assets/certificates/rafatech-essay-2025.webp', en: '1st Place — Essay IT Rafatech 2025, UIN Raden Fatah Palembang', id: 'Juara 1 — Lomba Essay IT Rafatech 2025, UIN Raden Fatah Palembang' },
    fda: { src: 'assets/certificates/fundamental-data-analyst-2025.webp', en: 'Fundamental of Data Analyst — Komdigi Fresh Graduate Academy, 2025 (260 hours)', id: 'Fundamental of Data Analyst — Komdigi Fresh Graduate Academy, 2025 (260 jam)' },
    ds: { src: 'assets/certificates/data-science-its-2024.webp', en: 'Data Science Course 2024 — SCC HIMASTA-ITS', id: 'Data Science Course 2024 — SCC HIMASTA-ITS' }
  };

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var t = function (key) { return STR[lang][key]; };

  /* ---------- i18n ---------- */
  var originals = new WeakMap();

  function remember(el, attr) {
    var saved = originals.get(el) || {};
    if (!(attr in saved)) {
      saved[attr] = attr === 'html' ? el.innerHTML : el.getAttribute(attr);
      originals.set(el, saved);
    }
    return saved[attr];
  }

  function translate(scope) {
    var ctx = scope || document;
    $$('[data-i18n]', ctx).forEach(function (el) {
      var en = remember(el, 'html');
      var key = el.getAttribute('data-i18n');
      el.innerHTML = (lang === 'id' && ID[key] != null) ? ID[key] : en;
    });
    $$('[data-i18n-aria]', ctx).forEach(function (el) {
      var en = remember(el, 'aria-label');
      var key = el.getAttribute('data-i18n-aria');
      el.setAttribute('aria-label', (lang === 'id' && ID[key] != null) ? ID[key] : en);
    });
    $$('[data-i18n-alt]', ctx).forEach(function (el) {
      var en = remember(el, 'alt');
      var key = el.getAttribute('data-i18n-alt');
      el.setAttribute('alt', (lang === 'id' && ID[key] != null) ? ID[key] : en);
    });
  }

  function setLang(next) {
    lang = next;
    root.setAttribute('lang', lang);
    store.set('ps-lang', lang);
    $$('.lang-btn').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
    translate();
    updateThemeLabel();
    updateFilterStatus(false);
    if (caseDialog && caseDialog.open) renderCase(currentCase);
    if (certDialog && certDialog.open) renderCert(currentCert);
  }

  /* ---------- Tema ---------- */
  function updateThemeLabel() {
    var dark = root.getAttribute('data-theme') === 'dark';
    $$('.theme-toggle').forEach(function (b) {
      b.setAttribute('aria-label', dark ? t('toLight') : t('toDark'));
      b.setAttribute('aria-pressed', String(dark));
    });
  }

  function initTheme() {
    updateThemeLabel();
    $$('.theme-toggle').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        store.set('ps-theme', next);
        updateThemeLabel();
      });
    });
    /* ikuti perubahan tema perangkat bila pengguna belum memilih */
    if (window.matchMedia) {
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      var onChange = function (e) {
        if (!store.get('ps-theme')) { root.setAttribute('data-theme', e.matches ? 'dark' : 'light'); updateThemeLabel(); }
      };
      if (mq.addEventListener) mq.addEventListener('change', onChange);
    }
  }

  /* ---------- Navigasi: header, scrollspy, menu mobile ---------- */
  var menuBtn, sheet, backdrop, lastFocus;

  function openMenu() {
    lastFocus = document.activeElement;
    sheet.hidden = false; backdrop.hidden = false;
    requestAnimationFrame(function () { sheet.classList.add('is-open'); backdrop.classList.add('is-open'); });
    menuBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    var first = $('a', sheet);
    if (first) first.focus();
  }

  function closeMenu(restoreFocus) {
    if (sheet.hidden) return;
    sheet.classList.remove('is-open'); backdrop.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    var done = function () { sheet.hidden = true; backdrop.hidden = true; };
    if (reduceMotion) done(); else setTimeout(done, 300);
    if (restoreFocus !== false && lastFocus) lastFocus.focus();
  }

  function initNav() {
    var header = $('.site-header');
    var toTop = $('.to-top');
    menuBtn = $('.menu-toggle'); sheet = $('#mobile-menu'); backdrop = $('#sheet-backdrop');

    var onScroll = function () {
      var y = window.scrollY;
      header.classList.toggle('is-scrolled', y > 8);
      toTop.classList.toggle('is-visible', y > 700);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    menuBtn.addEventListener('click', openMenu);
    backdrop.addEventListener('click', function () { closeMenu(); });
    $('.sheet-close', sheet).addEventListener('click', function () { closeMenu(); });
    $$('a', sheet).forEach(function (a) { a.addEventListener('click', function () { closeMenu(false); }); });
    document.addEventListener('keydown', function (e) {
      if (sheet.hidden) return;
      if (e.key === 'Escape') { closeMenu(); return; }
      if (e.key === 'Tab') { /* jaga fokus tetap di dalam menu */
        var items = $$('a, button', sheet);
        var first = items[0], last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    window.addEventListener('resize', function () { if (window.innerWidth > 1080) closeMenu(false); });

    /* Scrollspy */
    var links = $$('.nav-links a, .sheet-links a');
    var sections = $$('main section[id]');
    if (!('IntersectionObserver' in window)) return;
    var visible = {};
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { visible[en.target.id] = en.isIntersecting ? en.intersectionRatio : 0; });
      var best = null, bestRatio = 0;
      sections.forEach(function (s) { if ((visible[s.id] || 0) > bestRatio) { best = s.id; bestRatio = visible[s.id]; } });
      links.forEach(function (a) {
        if (best && a.getAttribute('href') === '#' + best) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    }, { rootMargin: '-35% 0px -55% 0px', threshold: [0, .01, .25, .5, 1] });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Tab pengalaman ---------- */
  function initTabs() {
    var tabs = $$('[role="tab"]');
    function select(tab, focus) {
      tabs.forEach(function (tb) {
        var on = tb === tab;
        tb.setAttribute('aria-selected', String(on));
        tb.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(tb.getAttribute('aria-controls'));
        panel.hidden = !on;
        if (on && !reduceMotion) {
          panel.classList.remove('is-entering'); void panel.offsetWidth; panel.classList.add('is-entering');
        }
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { select(tab, false); });
      tab.addEventListener('keydown', function (e) {
        var n = null;
        if (e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
        if (e.key === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === 'Home') n = tabs[0];
        if (e.key === 'End') n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); select(n, true); }
      });
    });
  }

  /* ---------- Filter proyek ---------- */
  var currentFilter = 'all';

  function visibleProjects() {
    return $$('.project').filter(function (p) { return !p.hidden; });
  }

  function updateFilterStatus(announce) {
    var status = $('#filter-status');
    if (status && announce !== false) status.textContent = t('showing')(visibleProjects().length);
  }

  function initFilter() {
    var pills = $$('.pill[data-filter]');
    var cards = $$('.project');
    pills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        currentFilter = pill.dataset.filter;
        pills.forEach(function (p) { p.setAttribute('aria-pressed', String(p === pill)); });
        cards.forEach(function (card) {
          var match = currentFilter === 'all' || card.dataset.tags.split(' ').indexOf(currentFilter) > -1;
          if (match) {
            card.hidden = false;
            requestAnimationFrame(function () { card.classList.remove('is-hiding'); });
          } else if (reduceMotion) {
            card.hidden = true;
          } else {
            card.classList.add('is-hiding');
            setTimeout(function () { if (card.classList.contains('is-hiding')) card.hidden = true; updateFilterStatus(); }, 220);
          }
        });
        updateFilterStatus();
      });
    });
  }

  /* ---------- Modal studi kasus ---------- */
  var caseDialog, currentCase, caseOpener;
  var CASES = ['ewaste', 'insight', 'survey', 'amrt'];

  function caseList() {
    /* navigasi prev/next mengikuti proyek yang sedang terlihat */
    var list = visibleProjects().map(function (p) { return p.dataset.project; });
    return list.length ? list : CASES;
  }

  function renderCase(id) {
    var tpl = document.getElementById('case-' + id);
    if (!tpl) return;
    currentCase = id;
    var box = $('.case-content', caseDialog);
    box.innerHTML = '';
    box.appendChild(tpl.content.cloneNode(true));
    translate(box);
    $$('.open-cert', box).forEach(bindCertButton);
    var list = caseList();
    var i = list.indexOf(id);
    if (i < 0) { list = CASES; i = CASES.indexOf(id); }
    $('.case-count', caseDialog).textContent = t('caseCount')(i + 1, list.length);
    $('.case-prev', caseDialog).disabled = list.length < 2;
    $('.case-next', caseDialog).disabled = list.length < 2;
    caseDialog.scrollTop = 0;
  }

  function stepCase(dir) {
    var list = caseList();
    var i = list.indexOf(currentCase);
    if (i < 0) { list = CASES; i = CASES.indexOf(currentCase); }
    var next = list[(i + dir + list.length) % list.length];
    renderCase(next);
    history.replaceState(null, '', '#project-' + next);
  }

  function openCase(id, opener) {
    if (!caseDialog || typeof caseDialog.showModal !== 'function') return;
    caseOpener = opener || null;
    renderCase(id);
    if (!caseDialog.open) caseDialog.showModal();
    history.replaceState(null, '', '#project-' + id);
    $('.modal-close', caseDialog).focus();
  }

  function initCaseDialog() {
    caseDialog = $('#case-dialog');
    if (!caseDialog || typeof caseDialog.showModal !== 'function') return;
    $$('.open-case').forEach(function (btn) {
      btn.addEventListener('click', function () { openCase(btn.dataset.case, btn); });
    });
    $('.modal-close', caseDialog).addEventListener('click', function () { caseDialog.close(); });
    $('.case-prev', caseDialog).addEventListener('click', function () { stepCase(-1); });
    $('.case-next', caseDialog).addEventListener('click', function () { stepCase(1); });
    caseDialog.addEventListener('keydown', function (e) {
      if (e.target.closest && e.target.closest('input, textarea')) return;
      if (e.key === 'ArrowRight') stepCase(1);
      if (e.key === 'ArrowLeft') stepCase(-1);
    });
    caseDialog.addEventListener('click', function (e) { if (e.target === caseDialog) caseDialog.close(); });
    caseDialog.addEventListener('close', function () {
      history.replaceState(null, '', location.pathname + location.search);
      if (caseOpener) caseOpener.focus();
    });
    /* buka langsung jika link dibagikan dengan #project-xxx */
    var m = location.hash.match(/^#project-(\w+)/);
    if (m && CASES.indexOf(m[1]) > -1) openCase(m[1]);
  }

  /* ---------- Lightbox sertifikat ---------- */
  var certDialog, currentCert, certOpener;

  function renderCert(key) {
    var c = CERTS[key];
    if (!c) return;
    currentCert = key;
    var img = $('.cert-full', certDialog);
    img.src = c.src;
    img.alt = (lang === 'id' ? 'Sertifikat: ' : 'Certificate: ') + c[lang];
    $('.cert-caption', certDialog).textContent = c[lang];
  }

  function bindCertButton(btn) {
    btn.addEventListener('click', function () {
      if (!certDialog || typeof certDialog.showModal !== 'function') { window.open(CERTS[btn.dataset.cert].src, '_blank'); return; }
      certOpener = btn;
      renderCert(btn.dataset.cert);
      certDialog.showModal();
      $('.modal-close', certDialog).focus();
    });
  }

  function initCertDialog() {
    certDialog = $('#cert-dialog');
    $$('.open-cert').forEach(bindCertButton);
    if (!certDialog || typeof certDialog.showModal !== 'function') return;
    $('.modal-close', certDialog).addEventListener('click', function () { certDialog.close(); });
    certDialog.addEventListener('click', function (e) { if (e.target === certDialog) certDialog.close(); });
    certDialog.addEventListener('close', function () { if (certOpener && document.contains(certOpener)) certOpener.focus(); });
  }

  /* ---------- Reveal saat scroll + count-up ---------- */
  function countUp(el) {
    var target = parseFloat(el.dataset.count);
    var decimals = parseInt(el.dataset.decimals || '0', 10);
    var duration = 1100, start = null;
    function frame(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(decimals);
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function initReveal() {
    var items = $$('.reveal');
    var counters = $$('[data-count]');
    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-visible');
        $$('[data-count]', en.target).forEach(countUp);
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    items.forEach(function (el) { io.observe(el); });
    counters.forEach(function (el) { if (!el.closest('.reveal')) countUp(el); });
  }

  /* ---------- Salin email + toast ---------- */
  var toastTimer;
  function toast(msg) {
    var el = $('.toast');
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-visible'); }, 2200);
  }

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function initCopy() {
    $$('[data-copy]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var text = btn.dataset.copy;
        var done = function (ok) {
          if (!ok) { toast(t('copyFail')); return; }
          btn.textContent = t('copied');
          toast(t('toast'));
          setTimeout(function () { btn.textContent = t('copy'); }, 2000);
        };
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallbackCopy(text)); });
        } else {
          done(fallbackCopy(text));
        }
      });
    });
  }

  /* ---------- Bahasa: tombol EN / ID ---------- */
  function initI18n() {
    $$('.lang-btn').forEach(function (b) {
      b.addEventListener('click', function () { if (b.dataset.lang !== lang) setLang(b.dataset.lang); });
    });
    if (lang !== 'en') setLang(lang);
    else $$('.lang-btn').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === 'en')); });
  }

  /* ---------- Mulai ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    initTheme();
    initNav();
    initTabs();
    initFilter();
    initCertDialog();
    initCaseDialog();
    initI18n();
    initReveal();
    initCopy();
  });
})();
