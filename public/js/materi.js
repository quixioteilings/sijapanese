// ====================================================
// SIJapanese - Kurikulum Materi Sederhana (Gaya Nihongo to Japan)
// Simpel, Terstruktur dari Nol, Ramah Pemula, Zero Icon, Zero Emoji
// Terintegrasi dengan Penilaian Guru & Web Speech Audio
// ====================================================

// Data Default Kota-Kota Terkenal Jepang (Dapat diedit oleh Guru)
const DEFAULT_JAPAN_CITIES = [
  {
    id: 'tokyo',
    name: 'Tokyo',
    kanji: '東京',
    kana: 'とうきょう',
    romaji: 'Toukyou',
    region: 'Kanto (Pulau Honshu)',
    desc: 'Ibu kota metropolitan modern Jepang, pusat pemerintahan, teknologi masa depan, dan kiblat kebudayaan pop dunia.',
    highlights: 'Menara Tokyo, Shibuya Crossing, Kuil Asakusa Sensoji, Akihabara.',
    food: 'Ramen Shoyu, Nigiri Sushi, Monjayaki.',
    pinX: 475,
    pinY: 260
  },
  {
    id: 'kyoto',
    name: 'Kyoto',
    kanji: '京都',
    kana: 'きょうと',
    romaji: 'Kyouto',
    region: 'Kansai (Pulau Honshu)',
    desc: 'Ibu kota kuno Jepang selama lebih dari seribu tahun. Pusat kebudayaan tradisional, ribuan kuil indah, dan tradisi Geisha.',
    highlights: 'Kuil Emas Kinkakuji, Gerbang Torii Fushimi Inari, Distrik Gion, Arashiyama.',
    food: 'Matcha Uji, Kaiseki Ryori, Yudofu (Tahu Rebus Khas).',
    pinX: 385,
    pinY: 265
  },
  {
    id: 'osaka',
    name: 'Osaka',
    kanji: '大阪',
    kana: 'おおさか',
    romaji: 'Oosaka',
    region: 'Kansai (Pulau Honshu)',
    desc: 'Kota metropolis terbesar kedua di Jepang yang dijuluki "Dapur Negeri Jepang" dengan penduduk yang hangat, ceria, dan ramah.',
    highlights: 'Dotonbori Glico Man, Kastil Osaka (Osaka-jou), Universal Studios Japan.',
    food: 'Takoyaki, Okonomiyaki, Kushikatsu.',
    pinX: 375,
    pinY: 285
  },
  {
    id: 'sapporo',
    name: 'Sapporo',
    kanji: '札幌',
    kana: 'さっぽろ',
    romaji: 'Sapporo',
    region: 'Pulau Hokkaido (Utara)',
    desc: 'Kota utama di pulau paling utara Jepang, terkenal dengan keindahan alam musim dingin, salju lebat, dan festival patung es megah.',
    highlights: 'Festival Salju Sapporo (Yuki Matsuri), Taman Odori, Menara Jam Sapporo.',
    food: 'Sapporo Miso Ramen, Sup Kari (Soup Curry), Kepiting Salju Hokkaido.',
    pinX: 520,
    pinY: 85
  },
  {
    id: 'hiroshima',
    name: 'Hiroshima',
    kanji: '広島',
    kana: 'ひろしま',
    romaji: 'Hiroshima',
    region: 'Chugoku (Honshu Barat)',
    desc: 'Kota bersejarah yang kini berdiri megah sebagai simbol perdamaian dunia, toleransi, dan pesona Laut Pedalaman Seto.',
    highlights: 'Monumen Perdamaian Genbaku Dome, Taman Memorial Perdamaian, Kuil Terapung Miyajima.',
    food: 'Hiroshima-style Okonomiyaki (berlapis mie), Tiram Segar (Kaki), Momiji Manju.',
    pinX: 285,
    pinY: 285
  },
  {
    id: 'fukuoka',
    name: 'Fukuoka',
    kanji: '福岡',
    kana: 'ふくおか',
    romaji: 'Fukuoka',
    region: 'Pulau Kyushu (Selatan)',
    desc: 'Pintu gerbang internasional Jepang bagian selatan, kota pelabuhan modern yang hidup dan terkenal dengan kedai jalanan tepi sungai.',
    highlights: 'Kedai Tenda Tepi Sungai (Yatai Nakasu), Kanal Kota Hakata, Kuil Dazaifu Tenmangu.',
    food: 'Hakata Tonkotsu Ramen (Kuah Kaldu Gurih), Motsunabe, Mentai.',
    pinX: 210,
    pinY: 310
  }
];

// Helper Mengambil Kota Jepang Aktif (Mendukung Override Guru)
function getActiveJapanCities() {
  try {
    const saved = localStorage.getItem('sijapanese_japan_cities');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) { }
  return DEFAULT_JAPAN_CITIES;
}

let activeJapanCityId = 'tokyo';

function selectJapanCity(cityId) {
  const cities = getActiveJapanCities();
  const found = cities.find(c => c.id === cityId) || cities[0];
  if (!found) return;

  activeJapanCityId = found.id;

  // Update pin active state
  cities.forEach(c => {
    const pinEl = document.getElementById(`japan-pin-${c.id}`);
    const tabEl = document.getElementById(`japan-city-btn-${c.id}`);
    if (pinEl) {
      if (c.id === found.id) pinEl.classList.add('active');
      else pinEl.classList.remove('active');
    }
    if (tabEl) {
      if (c.id === found.id) tabEl.classList.add('active');
      else tabEl.classList.remove('active');
    }
  });

  // Update active city detail card
  const detailEl = document.getElementById('japan-city-detail-card');
  if (detailEl) {
    detailEl.innerHTML = `
      <div class="city-detail-header">
        <div class="city-detail-title-col">
          <div class="city-detail-kanji-wrap">
            <span class="city-kanji-large">${escapeHtml(found.kanji)}</span>
            <span class="city-kana-sub">${escapeHtml(found.kana)} (${escapeHtml(found.romaji)})</span>
          </div>
          <h4 class="city-name-latin">${escapeHtml(found.name)}</h4>
          <span class="city-region-badge">${escapeHtml(found.region)}</span>
        </div>
        <button type="button" class="btn-city-audio" onclick="speakJapanese('${escapeHtml(found.kana || found.name)}')">
          <span>Dengar Pelafalan</span>
        </button>
      </div>

      <p class="city-detail-desc">${escapeHtml(found.desc)}</p>

      <div class="city-highlights-grid">
        <div class="city-highlight-box">
          <span class="highlight-label">Objek & Ciri Khas:</span>
          <span class="highlight-val">${escapeHtml(found.highlights)}</span>
        </div>
        <div class="city-highlight-box">
          <span class="highlight-label">Kuliner Khas:</span>
          <span class="highlight-val">${escapeHtml(found.food)}</span>
        </div>
      </div>
    `;
  }

  // Audio diputar hanya saat pengguna menekan tombol audio
  // if (typeof speakJapanese === 'function') { speakJapanese(found.kana || found.name); }
}

const LESSON_DETAIL_DATA = {
  "1": {
    "id": 1,
    "num": 1,
    "level": "N5",
    "title": "Modul 1: Etika, Budaya & Kebiasaan Unik Masyarakat Jepang",
    "subtitle": "Tata krama dasar, etika membungkuk, aturan ruangan, dan norma publik Jepang.",
    "estMinutes": 15,
    "rewardPoints": 50,
    "nextLessonId": 2,
    "comicPanels": [
        {
            "panel": 1,
            "img": "images/modul/m05-ojigi/modul-05-ojigi-komik-1.svg",
            "alt": "Rin gugup di depan gerbang sekolah",
            "speaker": "Rin",
            "jp": "どきどき…",
            "romaji": "Dokidoki…",
            "meaning": "Deg-degan…",
            "audio": "どきどき"
        },
        {
            "panel": 2,
            "img": "images/modul/m05-ojigi/modul-05-ojigi-komik-2.svg",
            "alt": "Sensei membungkuk menyapa di gerbang sekolah",
            "speaker": "Sensei",
            "jp": "おはようございます",
            "romaji": "Ohayou gozaimasu",
            "meaning": "Selamat pagi",
            "audio": "おはようございます"
        },
        {
            "panel": 3,
            "img": "images/modul/m05-ojigi/modul-05-ojigi-komik-3.svg",
            "alt": "Rin menyodorkan tangan saat Sensei membungkuk",
            "speaker": "Rin",
            "jp": "あれ？",
            "romaji": "Are?",
            "meaning": "Eh? (Mau jabat tangan)",
            "audio": "あれ？"
        },
        {
            "panel": 4,
            "img": "images/modul/m05-ojigi/modul-05-ojigi-komik-4.svg",
            "alt": "Rin dan Sensei sama-sama membungkuk sopan",
            "speaker": "Rin",
            "jp": "おはようございます！",
            "romaji": "Ohayou gozaimasu!",
            "meaning": "Selamat pagi! (Ikut membungkuk)",
            "audio": "おはようございます！"
        }
    ],
    "overview": [
      "Memahami budaya membungkuk (Ojigi) dengan 3 sudut utama: Eshaku (15°), Keirei (30°), dan Saikeirei (45°).",
      "Menguasai aturan masuk ruangan, area Genkan, sandal ruangan (Surippa), dan pantangan menginjak tikar Tatami.",
      "Mengetahui etika makan (Itadakimasu, Gochisousama deshita) dan 4 pantangan besar sumpit (Tatebashi, Hiroibashi, Sashibashi, Mayoi-bashi).",
      "Menerapkan ketertiban ruang publik: Manner Mode di kereta, antrean eskalator Tokyo vs Osaka, dan aturan membawa pulang sampah."
    ],
    "sections": [
      {
        "num": 1,
        "title": "Budaya Membungkuk (Ojigi)",
        "desc": "Orang Jepang membungkukkan badan untuk menunjukkan rasa hormat, kerendahan hati, dan ketulusan tanpa kontak fisik.\n1. 会釈 (Eshaku - 15°): Sapaan kasual kepada teman sekelas atau saat berpapasan di koridor sekolah/kantor.\n2. 敬礼 (Keirei - 30°): Sapaan formal penuh hormat kepada guru, atasan, orang yang lebih tua, atau tamu kehormatan.\n3. 最敬礼 (Saikeirei - 45°): Permintaan maaf yang sangat berat, rasa terima kasih mendalam, atau penghormatan khusyuk di kuil.",
        "dialogues": [
          {
            "jp": "<ruby>会釈<rt>えしゃく</rt></ruby> (Eshaku - 15°)",
            "romaji": "Eshaku (15 derajat)",
            "meaning": "Sapaan kasual kepada teman sekelas atau saat berpapasan di koridor sekolah/kantor.",
            "audio": "えしゃく"
          },
          {
            "jp": "<ruby>敬礼<rt>けいれい</rt></ruby> (Keirei - 30°)",
            "romaji": "Keirei (30 derajat)",
            "meaning": "Sapaan formal penuh hormat kepada guru, atasan, orang yang lebih tua, atau tamu kehormatan.",
            "audio": "けいれい"
          },
          {
            "jp": "<ruby>最敬礼<rt>さいけいれい</rt></ruby> (Saikeirei - 45°)",
            "romaji": "Saikeirei (45 derajat)",
            "meaning": "Permintaan maaf yang sangat berat, rasa terima kasih mendalam, atau penghormatan khusyuk di kuil.",
            "audio": "さいけいれい"
          }
        ]
      },
      {
        "num": 2,
        "title": "Etika Masuk Ruangan & Genkan",
        "desc": "Masyarakat Jepang membedakan area Soto (luar/kotor) dan Uchi (dalam/bersih).\n1. Area Genkan (玄関): Sepatu luar wajib dilepas di batas pintu masuk dengan ujung sepatu dihadapkan ke arah pintu keluar.\n2. Sandal Ruangan (Surippa): Sandal bersih khusus lantai kayu di dalam rumah atau sekolah.\n3. Tikar Tatami (畳): Lepas sandal ruangan sebelum menginjak Tatami. Hanya boleh melangkah dengan kaus kaki atau kaki telanjang.",
        "dialogues": [
          {
            "jp": "<ruby>玄関<rt>げんかん</rt></ruby> (Genkan)",
            "romaji": "Genkan",
            "meaning": "Area pintu masuk tempat melepas sepatu luar.",
            "audio": "げんかん"
          },
          {
            "jp": "スリッパ (Surippa)",
            "romaji": "Surippa",
            "meaning": "Sandal bersih untuk berjalan di lantai kayu dalam ruangan.",
            "audio": "スリッパ"
          },
          {
            "jp": "<ruby>畳<rt>たたみ</rt></ruby> (Tatami)",
            "romaji": "Tatami",
            "meaning": "Tikar jerami tradisional Jepang. Wajib lepas sandal sebelum melangkah ke atasnya.",
            "audio": "たたみ"
          }
        ]
      },
      {
        "num": 3,
        "title": "Etika Makan & Pantangan Sumpit (Hashi)",
        "desc": "Masyarakat Jepang menjunjung tinggi rasa syukur atas hidangan makanan.\n1. Itadakimasu (いただきます): Diucapkan sebelum makan sebagai tanda terima kasih kepada bahan makanan dan juru masak.\n2. Gochisousama deshita (ごちそうさまでした): Diucapkan setelah makan selesai (Terima kasih atas hidangannya).\n3. Pantangan Tatebashi (立て箸): Dilarang keras menancapkan sumpit tegak lurus di mangkuk nasi (karena menyerupai dupa upacara kematian).\n4. Menyeruput Mi: Menyeruput mi ramen/soba hingga berbunyi dianggap sopan karena menandakan makanan lezat.",
        "dialogues": [
          {
            "jp": "いただきます",
            "romaji": "Itadakimasu",
            "meaning": "Selamat makan (makna harfiah: saya menerima karunia makanan ini).",
            "audio": "いただきます"
          },
          {
            "jp": "ごちそうさまでした",
            "romaji": "Gochisousama deshita",
            "meaning": "Terima kasih atas hidangannya (setelah selesai makan).",
            "audio": "ごちそうさまでした"
          },
          {
            "jp": "<ruby>立<rt>た</rt></ruby>て<ruby>箸<rt>ばし</rt></ruby> (Tatebashi)",
            "romaji": "Tatebashi",
            "meaning": "Pantangan besar: Jangan menancapkan sumpit tegak lurus di mangkuk nasi!",
            "audio": "たてばし"
          }
        ]
      },
      {
        "num": 4,
        "title": "Ketertiban Ruang Publik & Sampah",
        "desc": "Menjaga kenyamanan orang lain di fasilitas umum adalah prinsip utama warga Jepang.\n1. Manner Mode di Kereta: Ponsel wajib disetel hening dan dilarang berbicara via telepon di dalam gerbong kereta.\n2. Budaya Eskalator: Berdiri diam di sisi kiri di wilayah Tokyo (sisi kanan untuk mendahului), sedangkan di Osaka berdiri di sisi kanan.\n3. Membawa Pulang Sampah: Karena minimnya tempat sampah umum di jalanan, bawa kantong plastik sendiri dan buang sampah di penginapan.",
        "dialogues": [
          {
            "jp": "マナーモード (Manaa Moodo)",
            "romaji": "Manner Mode",
            "meaning": "Mode hening/senyap pada ponsel selama di dalam transportasi umum.",
            "audio": "マナーモード"
          },
          {
            "jp": "ゴミ<ruby>箱<rt>ばこ</rt></ruby> (Gomibako)",
            "romaji": "Gomibako",
            "meaning": "Tempat sampah. Bawa kantong plastik sendiri untuk menyimpan sampah harian.",
            "audio": "ごみばこ"
          }
        ]
      }
    ],
    "vocabList": [
      {
        "jp": "<ruby>お辞儀<rt>おじぎ</rt></ruby>",
        "romaji": "Ojigi",
        "meaning": "Membungkuk hormat (Eshaku 15°, Keirei 30°, Saikeirei 45°)",
        "audio": "おじぎ"
      },
      {
        "jp": "<ruby>玄関<rt>げんかん</rt></ruby>",
        "romaji": "Genkan",
        "meaning": "Area pintu masuk tempat melepas sepatu luar",
        "audio": "げんかん"
      },
      {
        "jp": "スリッパ",
        "romaji": "Surippa",
        "meaning": "Sandal bersih untuk lantai kayu dalam ruangan",
        "audio": "スリッパ"
      },
      {
        "jp": "<ruby>畳<rt>たたみ</rt></ruby>",
        "romaji": "Tatami",
        "meaning": "Tikar jerami tradisional Jepang (wajib lepas sandal)",
        "audio": "たたみ"
      },
      {
        "jp": "いただきます",
        "romaji": "Itadakimasu",
        "meaning": "Ucapan sebelum makan (Selamat makan)",
        "audio": "いただきます"
      }
    ],
    "kaiwa": [
      {
        "speaker": "Sensei",
        "jp": "<ruby>失礼<rt>しつれい</rt></ruby>します。どうぞ、スリッパを<ruby>履<rt>は</rt></ruby>いてください。",
        "romaji": "Shitsurei shimasu. Douzo, surippa o haite kudasai.",
        "meaning": "Permisi. Silakan masuk, gunakan sandal ruangan ya.",
        "audio": "しつれいします。どうぞ、すりっぱをはいてください。"
      },
      {
        "speaker": "Rin",
        "jp": "ありがとうございます。<ruby>畳<rt>たたみ</rt></ruby>の<ruby>部屋<rt>へや</rt></ruby>ですね。スリッパを<ruby>脱<rt>ぬ</rt></ruby>ぎます！",
        "romaji": "Arigatou gozaimasu. Tatami no heya desu ne. Surippa o nugimasu!",
        "meaning": "Terima kasih. Ruangan berlantai tatami ya. Saya lepaskan sandalnya!",
        "audio": "ありがとうございます。たたみのへやですね。すりっぱをぬぎます！"
      }
    ],
    "quiz": [
      {
        "q": "Saat bertamu ke rumah teman Jepang dan hendak melangkah ke atas tikar jerami Tatami (畳), apa yang wajib dilakukan pada sandal ruangan (Surippa)?",
        "options": [
          "A. Tetap dipakai",
          "B. Dilepas sebelum melangkah dan masuk hanya dengan kaus kaki/kaki telanjang",
          "C. Dibalik posisinya",
          "D. Dipakai rangkap dua"
        ],
        "answer": 1,
        "explanation": "Tikar Tatami sangat dijaga kebersihannya; sandal ruangan wajib dilepas di tepian Tatami.",
        "audio": "畳の部屋に入る前に、スリッパを脱いでください。"
      },
      {
        "q": "Mengapa menancapkan sumpit tegak lurus di mangkuk nasi (Tatebashi / 立て箸) dianggap pantangan besar di Jepang?",
        "options": [
          "A. Karena nasinya menjadi dingin",
          "B. Karena menyerupai dupa pada upacara pemakaman tradisional",
          "C. Karena sumpit bisa patah",
          "D. Karena dianggap sombong"
        ],
        "answer": 1,
        "explanation": "Tatebashi hanya dilakukan saat ritual pemakaman Buddha di Jepang, sehingga tabu dilakukan di meja makan biasa.",
        "audio": "ご飯に箸を立ててはいけませんよ。"
      },
      {
        "q": "Sudut membungkuk Keirei (30°) paling tepat digunakan pada situasi apa?",
        "options": [
          "A. Berpapasan santai dengan teman sebaya di jalan",
          "B. Meminta maaf atas kesalahan yang sangat berat",
          "C. Menyapa guru, atasan, atau tamu kehormatan secara formal",
          "D. Olahraga senam pagi"
        ],
        "answer": 2,
        "explanation": "Keirei (30°) adalah sapaan formal standar penuh rasa hormat kepada guru, atasan, atau mitra bisnis.",
        "audio": "先生やお客様には、三十度の敬礼でお辞儀をします。"
      }
    ]
  },
  "2": {
    "id": 2,
    "num": 2,
    "level": "N5",
    "title": "Modul 2: Mengenal 3 Aksara Jepang (Hiragana, Katakana, Kanji)",
    "subtitle": "Pengenalan Hiragana, Katakana, Kanji, dan aturan penulisan dasar.",
    "estMinutes": 20,
    "rewardPoints": 50,
    "nextLessonId": 3,
    "overview": [
      "Memahami alasan bahasa Jepang menggunakan 3 jenis huruf sekaligus dalam satu kalimat tanpa spasi.",
      "Mengenal aksara Hiragana (46 huruf dasar) untuk kosakata asli dan partikel tata bahasa.",
      "Mengenal aksara Katakana (bersudut tegas) untuk kata serapan asing (Gairaigo) dan nama orang luar negeri.",
      "Mengenal aksara Kanji dasar untuk lambang makna dan fungsi huruf bantuan Furigana."
    ],
    "sections": [
      {
        "num": 1,
        "title": "Alasan Bahasa Jepang Memakai 3 Aksara",
        "desc": "Kalimat bahasa Jepang ditulis bersambung tanpa tanda spasi antar kata.\n1. Kanji (漢字): Menyatakan inti makna kata benda atau kata kerja agar pembaca langsung paham maksudnya.\n2. Hiragana (ひらがな): Menghubungkan fungsi tata bahasa, partikel penunjuk, dan akhiran kata kerja.\n3. Katakana (カタカナ): Menandai kata serapan bahasa asing agar langsung terbaca berbeda dari kata asli Jepang.",
        "dialogues": [
          {
            "jp": "<ruby>私<rt>わたし</rt></ruby>はコーヒーを<ruby>飲<rt>の</rt></ruby>みます",
            "romaji": "Watashi wa koohii o nomimasu",
            "meaning": "Saya minum kopi ( 私 = Kanji, は/を/みます = Hiragana, コーヒー = Katakana )",
            "audio": "わたしはコーヒーをのみます"
          }
        ]
      },
      {
        "num": 2,
        "title": "Hiragana (46 Huruf Dasar Asli)",
        "desc": "Aksara Hiragana berbentuk lentur dan melengkung halus.\n1. 5 Vokal Dasar: あ (a), い (i), う (u), え (e), お (o).\n2. Deret Konsonan: K (か), S (さ), T (た), N (な), H (は), M (ま), Y (や), R (ら), W (わ), dan N tunggal (ん).\n3. Tanda Petik (Tenten ゛) & Lingkaran (Maru ゜): Mengubah bunyi K->G, S->Z, T->D, H->B, dan H->P.",
        "dialogues": [
          {
            "jp": "あいうえお",
            "romaji": "a - i - u - e - o",
            "meaning": "5 vokal murni dasar dalam pelafalan bahasa Jepang.",
            "audio": "あいうえお"
          }
        ]
      },
      {
        "num": 3,
        "title": "Katakana & Modifikasi Bunyi",
        "desc": "Aksara Katakana berbentuk kaku, lurus, dan bersudut tajam.\n1. Kata Serapan (Gairaigo): Contohnya パン (Pan = Roti), テレビ (Terebi = Televisi), ホテル (Hoteru = Hotel).\n2. Vokal Panjang (Chouon ー): Garis strip mendatar untuk memperpanjang vokal dua ketukan, contoh: コーヒー (Kōhī).\n3. Huruf Mirip Waspada: Pasangan シ (Shi) vs ツ (Tsu), serta ソ (So) vs ン (N).",
        "dialogues": [
          {
            "jp": "きって (Kitte) & ホテル (Hoteru)",
            "romaji": "Kitte & Hoteru",
            "meaning": "Kitte (Prangko - kata asli) vs Hoteru (Hotel - kata serapan Katakana).",
            "audio": "きって、ホテル"
          }
        ]
      },
      {
        "num": 4,
        "title": "Kanji Dasar di Tempat Umum",
        "desc": "Kanji adalah lambang piktogram makna visual.\n1. Arah & Pintu: 入口 (Iriguchi = Pintu Masuk) dan 出口 (Deguchi = Pintu Keluar).\n2. Simbol Tempat & Fasilitas: 駅 (Eki = Stasiun), 店 (Mise = Toko), 男 (Otoko = Pria), 女 (Onna = Wanita).\n3. Furigana (振り仮名): Huruf Hiragana kecil yang dicetak tepat di atas huruf Kanji sebagai petunjuk cara baca bagi pembelajar pemula.",
        "dialogues": [
          {
            "jp": "<ruby>入口<rt>いりぐち</rt></ruby> / <ruby>出口<rt>でぐち</rt></ruby>",
            "romaji": "Iriguchi / Deguchi",
            "meaning": "Pintu Masuk / Pintu Keluar pada fasilitas stasiun dan bandara.",
            "audio": "いりぐち、でぐち"
          }
        ]
      }
    ],
    "vocabList": [
      {
        "jp": "ひらがな",
        "romaji": "Hiragana",
        "meaning": "Aksara asli Jepang bergaris lentur (46 huruf dasar)",
        "audio": "ひらがな"
      },
      {
        "jp": "カタカナ",
        "romaji": "Katakana",
        "meaning": "Aksara bersudut kaku untuk kata serapan asing",
        "audio": "カタカナ"
      },
      {
        "jp": "<ruby>漢字<rt>かんじ</rt></ruby>",
        "romaji": "Kanji",
        "meaning": "Aksara simbol makna asal Tiongkok",
        "audio": "かんじ"
      },
      {
        "jp": "<ruby>入口<rt>いりぐち</rt></ruby>",
        "romaji": "Iriguchi",
        "meaning": "Pintu Masuk",
        "audio": "いりぐち"
      },
      {
        "jp": "<ruby>出口<rt>でぐち</rt></ruby>",
        "romaji": "Deguchi",
        "meaning": "Pintu Keluar",
        "audio": "でぐち"
      }
    ],
    "kaiwa": [
      {
        "speaker": "Rin",
        "jp": "あの<ruby>看板<rt>かんばん</rt></ruby>の<ruby>字<rt>じ</rt></ruby>は<ruby>何<rt>なん</rt></ruby>ですか？",
        "romaji": "Ano看板no ji wa nan desu ka?",
        "meaning": "Tulisan di papan reklame itu apa ya?",
        "audio": "あのかんばんのじはなんですか？"
      },
      {
        "speaker": "Sensei",
        "jp": "あれは「<ruby>入口<rt>いりぐち</rt></ruby>」ですよ。ひらがなの「いりぐち」と<ruby>読<rt>よ</rt></ruby>みます。",
        "romaji": "Are wa \"iriguchi\" desu yo. Hiragana no \"iriguchi\" to yomimasu.",
        "meaning": "Itu \"Pintu Masuk\". Dalam hiragana dibaca \"iriguchi\".",
        "audio": "あれはいりぐちですよ。ひらがなのいりぐちとよみます。"
      }
    ],
    "quiz": [
      {
        "q": "Aksara manakah yang digunakan secara khusus untuk menuliskan kata serapan dari bahasa asing (seperti Roti, Televisi, dan Kopi)?",
        "options": [
          "A. Hiragana",
          "B. Katakana (カタカナ)",
          "C. Kanji",
          "D. Romaji"
        ],
        "answer": 1,
        "explanation": "Katakana dirancang khusus untuk membedakan kata serapan asing (Gairaigo) dan nama orang luar negeri.",
        "audio": "外来語はカタカナで書きます。"
      },
      {
        "q": "Apa fungsi utama dari huruf Furigana (振り仮名) yang diletakkan di atas huruf Kanji?",
        "options": [
          "A. Menambah hiasan tulisan kaligrafi",
          "B. Memberikan petunjuk cara membaca pelafalan Kanji bagi pemula",
          "C. Menunjukkan arti kata dalam bahasa Inggris",
          "D. Menggantikan tanda titik kalimat"
        ],
        "answer": 1,
        "explanation": "Furigana adalah huruf kana kecil di atas kanji untuk membantu membaca pelafalan kanji tersebut.",
        "audio": "ふりがなは漢字の読み方を教えるための仮名です。"
      }
    ]
  },
  "3": {
    "id": 3,
    "num": 3,
    "level": "N5",
    "title": "Modul 3: Aisatsu (Sapaan Harian, Kata Sakti & Respons Obrolan)",
    "subtitle": "Sapaan harian, etika percakapan santun, dan respons obrolan natural.",
    "estMinutes": 15,
    "rewardPoints": 50,
    "nextLessonId": 4,
    "overview": [
      "Menguasai salam 4 waktu: Ohayou gozaimasu, Konnichiwa, Konbanwa, dan Oyasuminasai.",
      "Memahami kekuatan 3 fungsi kata sakti Sumimasen (permisi, maaf, dan terima kasih spontan).",
      "Menggunakan salam aktivitas rumah: Tadaima (saya pulang) dan Okaeri (selamat datang kembali).",
      "Menerapkan etika salam perpisahan dan respons menyimak lawan bicara (Aizuchi: Sou desu ka, Naruhodo)."
    ],
    "sections": [
      {
        "num": 1,
        "title": "Sapaan Berdasarkan Waktu",
        "desc": "Masyarakat Jepang menyapa dengan penuh keramahan sesuai waktu pertemuan.\n1. Pagi Hari: おはようございます (Ohayou gozaimasu) secara sopan, atau おはよう (Ohayou) ke sesama teman akrab.\n2. Siang Hari: こんにちは (Konnichiwa) digunakan mulai pukul 10.30 pagi hingga matahari menjelang sore.\n3. Malam Hari: こんばんは (Konbanwa) saat bertemu orang di malam hari.\n4. Sebelum Tidur: おやすみなさい (Oyasuminasai) saat pamit hendak tidur.",
        "dialogues": [
          {
            "jp": "おはようございます",
            "romaji": "Ohayou gozaimasu",
            "meaning": "Selamat pagi (sopan dan formal kepada guru / rekan kerja).",
            "audio": "おはようございます"
          },
          {
            "jp": "こんにちは",
            "romaji": "Konnichiwa",
            "meaning": "Selamat siang / halo (dari siang hingga menjelang sore).",
            "audio": "こんにちは"
          },
          {
            "jp": "こんばんは",
            "romaji": "Konbanwa",
            "meaning": "Selamat malam (saat berpapasan di malam hari).",
            "audio": "こんばんは"
          }
        ]
      },
      {
        "num": 2,
        "title": "Tiga Kata Sakti (Arigatou, Gomennasai, Sumimasen)",
        "desc": "Kunci kelancaran komunikasi sosial di Jepang terletak pada tiga ungkapan sakti ini.\n1. すみません (Sumimasen): Kata multifungsi penyelamat! Berarti 'Permisi' saat memanggil pelayan, 'Maaf' saat menyenggol orang di stasiun, atau 'Terima kasih' saat dibukakan pintu lift.\n2. ありがとうございます (Arigatou gozaimasu): Terima kasih banyak secara formal dan santun.\n3. ごめんなさい (Gomennasai): Permintaan maaf tulus yang bersifat personal kepada teman dekat atau keluarga.",
        "dialogues": [
          {
            "jp": "すみません",
            "romaji": "Sumimasen",
            "meaning": "Permisi / Maaf / Terima kasih atas bantuannya (kata multifungsi).",
            "audio": "すみません"
          }
        ]
      },
      {
        "num": 3,
        "title": "Ungkapan Harian & Respons Aizuchi",
        "desc": "Membangun percakapan yang hidup dan responsif.\n1. Pamit Keluar Rumah: 行ってきます (Ittekimasu = Saya berangkat) dijawab 行ってらっしゃい (Itterasshai = Hati-hati di jalan).\n2. Kembali ke Rumah: ただいま (Tadaima = Saya pulang) dijawab おかえりなさい (Okaerinasai = Selamat datang kembali).\n3. Salam Penutup Kerja: お疲れ様でした (Otsukaresama deshita = Terima kasih atas kerja keras hari ini).\n4. Aizuchi: Menyisipkan respons hangat seperti そうですか (Sou desu ka = Begitu ya) agar lawan bicara merasa didengarkan.",
        "dialogues": [
          {
            "jp": "お<ruby>疲<rt>つか</rt></ruby>れ<ruby>様<rt>さま</rt></ruby>でした",
            "romaji": "Otsukaresama deshita",
            "meaning": "Terima kasih atas kerja keras Anda hari ini (salam selesai kerja/sekolah).",
            "audio": "おつかれさまでした"
          }
        ]
      }
    ],
    "vocabList": [
      {
        "jp": "おはようございます",
        "romaji": "Ohayou gozaimasu",
        "meaning": "Selamat pagi (sopan)",
        "audio": "おはようございます"
      },
      {
        "jp": "こんにちは",
        "romaji": "Konnichiwa",
        "meaning": "Selamat siang / halo",
        "audio": "こんにちは"
      },
      {
        "jp": "すみません",
        "romaji": "Sumimasen",
        "meaning": "Permisi / maaf / terima kasih",
        "audio": "すみません"
      },
      {
        "jp": "ありがとうございます",
        "romaji": "Arigatou gozaimasu",
        "meaning": "Terima kasih banyak (sopan)",
        "audio": "ありがとうございます"
      },
      {
        "jp": "さようなら",
        "romaji": "Sayounara",
        "meaning": "Selamat tinggal (perpisahan jangka lama)",
        "audio": "さようなら"
      }
    ],
    "kaiwa": [
      {
        "speaker": "Rin",
        "jp": "すみません、この<ruby>電車<rt>でんしゃ</rt></ruby>は<ruby>東京<rt>とうきょう</rt></ruby><ruby>駅<rt>えき</rt></ruby>へ<ruby>行<rt>い</rt></ruby>きますか？",
        "romaji": "Sumimasen, kono densha wa Toukyou eki e ikimasu ka?",
        "meaning": "Permisi, apakah kereta ini menuju ke Stasiun Tokyo?",
        "audio": "すみません、このでんしゃはとうきょうえきへいきますか？"
      },
      {
        "speaker": "Sensei",
        "jp": "はい、<ruby>行<rt>い</rt></ruby>きますよ。どうぞ<ruby>乗<rt>の</rt></ruby>ってください。",
        "romaji": "Hai, ikimasu yo. Douzo notte kudasai.",
        "meaning": "Ya, menuju ke sana. Silakan naik.",
        "audio": "はい、いきますよ。どうぞのってください。"
      }
    ],
    "quiz": [
      {
        "q": "Kata manakah yang paling multifungsi dan dapat berarti \"Permisi\" (memanggil pelayan), \"Maaf\" (menyenggol orang), maupun \"Terima kasih\" (dibantu membawa barang)?",
        "options": [
          "A. Sayounara",
          "B. Sumimasen (すみません)",
          "C. Konnichiwa",
          "D. Tadaima"
        ],
        "answer": 1,
        "explanation": "Sumimasen adalah kata sakti dalam interaksi sosial Jepang untuk permisi, maaf, dan terima kasih.",
        "audio": "「すみません」はとても便利な魔法の言葉です。"
      },
      {
        "q": "Saat seorang anggota keluarga pulang ke rumah dan mengucapkan \"Tadaima\" (ただいま), apa balasan yang tepat dari orang di dalam rumah?",
        "options": [
          "A. Itterasshai",
          "B. Okaerinasai (おかえりなさい)",
          "C. Sayounara",
          "D. Arigatou"
        ],
        "answer": 1,
        "explanation": "Tadaima (Saya pulang) dijawab dengan Okaeri / Okaerinasai (Selamat datang kembali).",
        "audio": "ただいま！……おかえりなさい！"
      }
    ]
  },
  "4": {
    "id": 4,
    "num": 4,
    "level": "N5",
    "title": "Modul 4: Kalimat Pengenalan Diri (Jikoshoukai) & Keluarga (Kazoku)",
    "subtitle": "Pola perkenalan diri, struktur kalimat dasar desu, dan sebutan keluarga.",
    "estMinutes": 15,
    "rewardPoints": 50,
    "nextLessonId": 5,
    "overview": [
      "Menyusun struktur baku Jikoshoukai dari salam pembuka hingga penutup sopan.",
      "Menguasai pola kalimat identifikasi positif (A wa B desu) dan negatif (A wa B ja arimasen).",
      "Mengajukan pertanyaan identitas lawan bicara menggunakan partikel tanya ka.",
      "Membedakan sebutan keluarga sendiri (Uchi: Chichi, Haha) vs keluarga orang lain (Soto: Otousan, Okaasan)."
    ],
    "sections": [
      {
        "num": 1,
        "title": "Urutan Jikoshoukai & Honorifik",
        "desc": "Urutan baku memperkenalkan diri di sekolah atau tempat kerja di Jepang:\n1. Salam Pembuka: はじめまして (Hajimemashite = Salam kenal pertama kali).\n2. Nama & Asal: 私は [Nama] です。インドネシアから来ました (Saya [Nama]. Berasal dari Indonesia).\n3. Pekerjaan / Status: 高校生です (Saya siswa SMA) atau 学生です (Saya mahasiswa).\n4. Salam Penutup: どうぞよろしくお願いします (Douzo yoroshiku onegaishimasu = Mohon bimbingan dan kerja samanya).",
        "dialogues": [
          {
            "jp": "はじめまして。<ruby>私<rt>わたし</rt></ruby>はアンディです。",
            "romaji": "Hajimemashite. Watashi wa Andi desu.",
            "meaning": "Salam kenal. Nama saya Andi.",
            "audio": "はじめまして。わたしはアンディです。"
          }
        ]
      },
      {
        "num": 2,
        "title": "Rumus Kalimat Identifikasi Dasar",
        "desc": "Pola kalimat dasar untuk menyatakan identitas, profesi, atau kebangsaan:\n1. Positif (+): [Topik A] は [Keterangan B] です。\n2. Negatif (-): [Topik A] は [Keterangan B] じゃありません (atau では ありません untuk situasi formal).\n3. Kalimat Tanya (?): Tambahkan partikel か (ka) di akhir kalimat.",
        "dialogues": [
          {
            "jp": "<ruby>私<rt>わたし</rt></ruby>は<ruby>日本人<rt>にほんじん</rt></ruby>じゃありません。",
            "romaji": "Watashi wa Nihonjin ja arimasen.",
            "meaning": "Saya bukan orang Jepang.",
            "audio": "わたしはにほんじんじゃありません。"
          }
        ]
      },
      {
        "num": 3,
        "title": "Sebutan Keluarga Sendiri vs Orang Lain",
        "desc": "Budaya Jepang membedakan konsep Uchi (lingkaran dalam) dan Soto (lingkaran luar):\n1. Keluarga Sendiri (Uchi): Gunakan sebutan merendah saat bercerita ke orang lain, contoh: 父 (Chichi = Ayahku), 母 (Haha = Ibuku), 兄 (Ani = Kakak lakiku).\n2. Keluarga Orang Lain (Soto): Gunakan sebutan kehormatan berakhiran -san, contoh: お父さん (Otousan = Ayah Anda), お母さん (Okaasan = Ibu Anda).\n3. Honorifik Nama: Gunakan akhiran ~san untuk menghormati orang lain. Jangan pernah memberi akhiran ~san pada nama diri sendiri!",
        "dialogues": [
          {
            "jp": "<ruby>父<rt>ちち</rt></ruby>は<ruby>先生<rt>せんせい</rt></ruby>じゃありません。",
            "romaji": "Chichi wa sensei ja arimasen.",
            "meaning": "Ayah saya bukan seorang guru.",
            "audio": "ちちはせんせいじゃありません。"
          }
        ]
      }
    ],
    "vocabList": [
      {
        "jp": "<ruby>私<rt>わたし</rt></ruby>",
        "romaji": "Watashi",
        "meaning": "Saya",
        "audio": "わたし"
      },
      {
        "jp": "<ruby>学生<rt>がくせい</rt></ruby>",
        "romaji": "Gakusei",
        "meaning": "Siswa / Mahasiswa",
        "audio": "がくせい"
      },
      {
        "jp": "<ruby>会社員<rt>かいしゃいん</rt></ruby>",
        "romaji": "Kaishain",
        "meaning": "Karyawan perusahaan",
        "audio": "かいしゃいん"
      },
      {
        "jp": "<ruby>父<rt>ちち</rt></ruby> / お<ruby>父<rt>とう</rt></ruby>さん",
        "romaji": "Chichi / Otousan",
        "meaning": "Ayahku / Ayah Anda",
        "audio": "ちち、おとうさん"
      },
      {
        "jp": "<ruby>母<rt>はは</rt></ruby> / お<ruby>母<rt>かあ</rt></ruby>さん",
        "romaji": "Haha / Okaasan",
        "meaning": "Ibuku / Ibu Anda",
        "audio": "はは、おかあさん"
      }
    ],
    "kaiwa": [
      {
        "speaker": "Rin",
        "jp": "はじめまして、リンです。インドネシアの<ruby>学生<rt>がくせい</rt></ruby>です。",
        "romaji": "Hajimemashite, Rin desu. Indoneshia no gakusei desu.",
        "meaning": "Salam kenal, saya Rin. Siswa dari Indonesia.",
        "audio": "はじめまして、リンです。インドネシアのがくせいです。"
      },
      {
        "speaker": "Sensei",
        "jp": "はじめまして、田中です。どうぞよろしくお<ruby>願<rt>ねが</rt></ruby>いします。",
        "romaji": "Hajimemashite, Tanaka desu. Douzo yoroshiku onegaishimasu.",
        "meaning": "Salam kenal, saya Tanaka. Senang berkenalan denganmu.",
        "audio": "はじめまして、たなかです。どうぞよろしくおねがいします。"
      }
    ],
    "quiz": [
      {
        "q": "Bagaimana kalimat bahasa Jepang yang tepat untuk menyatakan bentuk negatif \"Saya bukan seorang guru\"?",
        "options": [
          "A. Watashi wa sensei desu",
          "B. Watashi wa sensei ja arimasen (私は先生じゃありません)",
          "C. Watashi wa sensei deshita",
          "D. Watashi wa sensei ka"
        ],
        "answer": 1,
        "explanation": "Bentuk negatif dari \"desu\" adalah \"ja arimasen\" (atau \"dewa arimasen\").",
        "audio": "私は先生じゃありません。学生です。"
      },
      {
        "q": "Saat menceritakan tentang ayah kandungmu sendiri kepada rekan kerja di kantor, sebutan manakah yang paling sopan menurut tata krama Uchi-Soto?",
        "options": [
          "A. Otousan",
          "B. Chichi (父)",
          "C. Papa-san",
          "D. Sensei"
        ],
        "answer": 1,
        "explanation": "Kepada orang luar (Soto), keluarga sendiri (Uchi) disebut dengan istilah merendah: Chichi (Ayahku).",
        "audio": "父は会社員です。"
      }
    ]
  },
  "5": {
    "id": 5,
    "num": 5,
    "level": "N5",
    "title": "Modul 5: Kata Tunjuk & Kehidupan Sekolah (Benda di Kelas)",
    "subtitle": "Kata tunjuk benda, lokasi, dan kosakata peralatan ruang kelas.",
    "estMinutes": 15,
    "rewardPoints": 50,
    "nextLessonId": 6,
    "overview": [
      "Memahami sistem Ko-So-A-Do posisi benda terhadap pembicara dan lawan bicara.",
      "Membedakan kata ganti mandiri (Kore/Sore/Are) dengan pengikut kata benda (Kono/Sono/Ano).",
      "Menguasai kosakata perlengkapan sekolah dan benda di dalam kelas.",
      "Menanyakan kepemilikan benda menggunakan partikel No (Dare no [benda] desu ka)."
    ],
    "sections": [
      {
        "num": 1,
        "title": "Kata Tunjuk Benda Kore, Sore, Are",
        "desc": "Sistem penunjuk benda dalam bahasa Jepang terbagi berdasarkan posisi pembicara dan lawan bicara:\n1. これ (Kore): 'Ini' (benda berada di dekat pembicara).\n2. それ (Sore): 'Itu' (benda berada di dekat lawan bicara).\n3. あれ (Are): 'Itu jauh' (benda berada jauh dari pembicara maupun lawan bicara).\n4. どれ (Dore): 'Yang mana?' (kata tanya pilihan).",
        "dialogues": [
          {
            "jp": "これは<ruby>何<rt>なん</rt></ruby>ですか？",
            "romaji": "Kore wa nan desu ka?",
            "meaning": "Apakah ini? (benda di dekat saya)",
            "audio": "これはなんですか？"
          },
          {
            "jp": "そのかばんは<ruby>誰<rt>だれ</rt></ruby>のですか？",
            "romaji": "Sono kaban wa dare no desu ka?",
            "meaning": "Tas itu milik siapa? (tas di dekatmu)",
            "audio": "そのかばんはだれのですか？"
          }
        ]
      },
      {
        "num": 2,
        "title": "Lokasi & Ruang Kelas",
        "desc": "Kata tunjuk tempat dan nama ruangan di lingkungan sekolah:\n1. Penunjuk Tempat: ここ (Koko = Di sini), そこ (Soko = Di situ), あそこ (Asoko = Di sana), どこ (Doko = Di mana).\n2. Fasilitas Sekolah: 教室 (Kyoushitsu = Ruang Kelas), 図書館 (Toshokan = Perpustakaan), トイレ (Toire = Toilet).\n3. Benda di Meja: 本 (Hon = Buku), ノート (Nooto = Buku Catatan), 鉛筆 (Enpitsu = Pensil), 消しゴム (Keshigomu = Penghapus).",
        "dialogues": [
          {
            "jp": "<ruby>図書館<rt>としょかん</rt></ruby>はどこですか？",
            "romaji": "Toshokan wa doko desu ka?",
            "meaning": "Di manakah perpustakaan?",
            "audio": "としょかんはどこですか？"
          }
        ]
      }
    ],
    "vocabList": [
      {
        "jp": "これ / それ / あれ",
        "romaji": "Kore / Sore / Are",
        "meaning": "Ini / Itu / Itu jauh",
        "audio": "これ、それ、あれ"
      },
      {
        "jp": "この / その / あの",
        "romaji": "Kono / Sono / Ano",
        "meaning": "... ini / ... itu / ... itu jauh (+ Benda)",
        "audio": "この、その、あの"
      },
      {
        "jp": "<ruby>本<rt>ほん</rt></ruby>",
        "romaji": "Hon",
        "meaning": "Buku",
        "audio": "ほん"
      },
      {
        "jp": "かばん",
        "romaji": "Kaban",
        "meaning": "Tas",
        "audio": "かばん"
      },
      {
        "jp": "<ruby>教室<rt>きょうしつ</rt></ruby>",
        "romaji": "Kyoushitsu",
        "meaning": "Ruang kelas",
        "audio": "きょうしつ"
      }
    ],
    "kaiwa": [
      {
        "speaker": "Rin",
        "jp": "これは<ruby>田中<rt>たなか</rt></ruby><ruby>先生<rt>せんせい</rt></ruby>の<ruby>本<rt>ほん</rt></ruby>ですか？",
        "romaji": "Kore wa Tanaka sensei no hon desu ka?",
        "meaning": "Apakah ini buku milik Sensei Tanaka?",
        "audio": "これはたなかせんせいのほんですか？"
      },
      {
        "speaker": "Sensei",
        "jp": "いいえ、それは<ruby>私<rt>わたし</rt></ruby>のじゃありません。<ruby>図書館<rt>としょかん</rt></ruby>の<ruby>本<rt>ほん</rt></ruby>ですよ。",
        "romaji": "Iie, sore wa watashi no ja arimasen. Toshokan no hon desu yo.",
        "meaning": "Bukan, itu bukan milik saya. Itu buku perpustakaan lho.",
        "audio": "いいえ、それはわたしのではじゃありません。としょかんのほんですよ。"
      }
    ],
    "quiz": [
      {
        "q": "Jika benda yang ingin kamu tanyakan berada jauh di seberang sana (jauh dari dirimu maupun lawan bicaramu), kata tunjuk apa yang digunakan?",
        "options": [
          "A. Kore",
          "B. Sore",
          "C. Are (あれ)",
          "D. Kono"
        ],
        "answer": 2,
        "explanation": "Are digunakan untuk menunjuk benda yang posisinya jauh dari pembicara maupun lawan bicara.",
        "audio": "あれは誰のかばんですか？"
      },
      {
        "q": "Perbedaan aturan tata bahasa manakah yang paling tepat antara \"Kore\" dengan \"Kono\"?",
        "options": [
          "A. Keduanya sama persis tanpa perbedaan",
          "B. Kore berdiri sendiri sebagai kata ganti, sedangkan Kono wajib langsung diikuti kata benda (Kono + Benda)",
          "C. Kore hanya untuk manusia",
          "D. Kono hanya untuk hewan"
        ],
        "answer": 1,
        "explanation": "Kore berdiri mandiri (Kore wa hon desu), sedangkan Kono wajib menempel pada kata benda (Kono hon wa watashi no desu).",
        "audio": "この本は面白いですよ。"
      }
    ]
  },
  "6": {
    "id": 6,
    "num": 6,
    "level": "N5",
    "title": "Modul 6: Keberadaan: Arimasu dan Imasu",
    "subtitle": "Konsep keberadaan benda mati dan makhluk hidup serta ketersediaan tempat.",
    "estMinutes": 15,
    "rewardPoints": 50,
    "nextLessonId": 7,
    "overview": [
      "Memahami perbedaan mutlak Arimasu (benda mati/tanaman) vs Imasu (makhluk bernyawa/manusia/hewan).",
      "Menguasai pola kalimat keberadaan: [Tempat] ni [Subjek] ga arimasu/imasu.",
      "Menanyakan fasilitas umum: Wi-Fi ga arimasu ka? (Apakah ada Wi-Fi?).",
      "Menguasai 6 posisi relatif: Atas (Ue), Bawah (Shita), Depan (Mae), Belakang (Ushiro), Dalam (Naka), Sebelah (Tonari)."
    ],
    "sections": [
      {
        "num": 1,
        "title": "Perbedaan Mutlak Arimasu vs Imasu",
        "desc": "Bahasa Jepang membedakan kata keberadaan secara ketat:\n1. あります (Arimasu): Khusus benda mati, tanaman, dan hal abstrak (seperti uang, waktu, tiket, Wi-Fi, kunci).\n2. います (Imasu): Khusus makhluk bernyawa yang bergerak atas kehendak sendiri (manusia, kucing, anjing, serangga).\n3. Bentuk Negatif: ありません (Arimasen = Tidak ada benda) dan いません (Imasen = Tidak ada orang/hewan).",
        "dialogues": [
          {
            "jp": "お<ruby>金<rt>かね</rt></ruby>がありません。",
            "romaji": "Okane ga arimasen.",
            "meaning": "Tidak ada uang / Saya tidak punya uang.",
            "audio": "おかねがありません。"
          },
          {
            "jp": "<ruby>教室<rt>きょうしつ</rt></ruby>に<ruby>先生<rt>せんせい</rt></ruby>がいます。",
            "romaji": "Kyoushitsu ni sensei ga imasu.",
            "meaning": "Di dalam kelas ada guru.",
            "audio": "きょうしつにせんせいがいます。"
          }
        ]
      },
      {
        "num": 2,
        "title": "Fasilitas & Posisi Letak Benda",
        "desc": "Menanyakan letak fasilitas dan posisi ruang:\n1. Menanyakan Fasilitas: Wi-Fi が ありますか？ (Apakah ada Wi-Fi?) atau 英語のメニューがありますか？ (Apakah ada menu bahasa Inggris?).\n2. 6 Posisi Ruang: 上 (Ue = Atas), 下 (Shita = Bawah), 前 (Mae = Depan), 後ろ (Ushiro = Belakang), 中 (Naka = Dalam), 隣 (Tonari = Sebelah/Samping).\n3. Rumus Posisi: 机の上に本があります (Di atas meja ada buku).",
        "dialogues": [
          {
            "jp": "トイレはあそこにあります。",
            "romaji": "Toire wa asoko ni arimasu.",
            "meaning": "Toilet ada di sebelah sana.",
            "audio": "トイレはあそこにあります。"
          }
        ]
      }
    ],
    "vocabList": [
      {
        "jp": "あります",
        "romaji": "Arimasu",
        "meaning": "Ada (benda mati/tanaman)",
        "audio": "あります"
      },
      {
        "jp": "います",
        "romaji": "Imasu",
        "meaning": "Ada (makhluk hidup/orang/hewan)",
        "audio": "います"
      },
      {
        "jp": "<ruby>上<rt>うえ</rt></ruby> / <ruby>下<rt>した</rt></ruby>",
        "romaji": "Ue / Shita",
        "meaning": "Atas / Bawah",
        "audio": "うえ、した"
      },
      {
        "jp": "<ruby>前<rt>まえ</rt></ruby> / <ruby>後<rt>うし</rt></ruby>ろ",
        "romaji": "Mae / Ushiro",
        "meaning": "Depan / Belakang",
        "audio": "まえ、うしろ"
      },
      {
        "jp": "<ruby>隣<rt>となり</rt></ruby>",
        "romaji": "Tonari",
        "meaning": "Sebelah / Samping",
        "audio": "となり"
      }
    ],
    "kaiwa": [
      {
        "speaker": "Rin",
        "jp": "すみません、このカフェに<ruby>無料<rt>むりょう</rt></ruby>Wi-Fiがありますか？",
        "romaji": "Sumimasen, kono kafe ni muryou Wi-Fi ga arimasu ka?",
        "meaning": "Permisi, apakah di kafe ini ada Wi-Fi gratis?",
        "audio": "すみません、このカフェにむりょうワイファイがありますか？"
      },
      {
        "speaker": "Sensei",
        "jp": "はい、ありますよ。パスワードはあそこの<ruby>壁<rt>かべ</rt></ruby>にあります。",
        "romaji": "Hai, arimasu yo. Pasuwaado wa asoko no kabe ni arimasu.",
        "meaning": "Ya, ada. Kata sandinya ada di dinding sebelah sana.",
        "audio": "はい、ありますよ。パスワードはあそこのかべにあります。"
      }
    ],
    "quiz": [
      {
        "q": "Kata keberadaan manakah yang tepat untuk melengkapi kalimat \"Di halaman ada kucing (Neko)\"?",
        "options": [
          "A. Niwa ni neko ga arimasu",
          "B. Niwa ni neko ga imasu (庭に猫がいます)",
          "C. Niwa ni neko desu",
          "D. Niwa ni neko ga ikimasu"
        ],
        "answer": 1,
        "explanation": "Kucing adalah makhluk hidup bernyawa, sehingga wajib menggunakan kata \"Imasu\".",
        "audio": "庭にかわいい猫がいます。"
      },
      {
        "q": "Bagaimana cara menanyakan secara sopan kepada staf hotel: \"Apakah ada Wi-Fi di kamar ini?\"",
        "options": [
          "A. Wi-Fi ga imasu ka?",
          "B. Wi-Fi ga arimasu ka? (Wi-Fiがありますか？)",
          "C. Wi-Fi desu ka?",
          "D. Wi-Fi wa doko imasu ka?"
        ],
        "answer": 1,
        "explanation": "Wi-Fi adalah fasilitas/benda mati, sehingga menggunakan kata tanya \"Arimasu ka\".",
        "audio": "部屋にWi-Fiがありますか？"
      }
    ]
  },
  "7": {
    "id": 7,
    "num": 7,
    "level": "N5",
    "title": "Modul 7: Kata Sifat (Keiyoushi): Rasa, Harga, dan Suasana",
    "subtitle": "Kata sifat -i dan -na untuk menggambarkan sifat, rasa, dan suasana.",
    "estMinutes": 15,
    "rewardPoints": 50,
    "nextLessonId": 8,
    "overview": [
      "Memahami dua kelompok kata sifat: I-Keiyoushi (akhiran -i asli) dan Na-Keiyoushi.",
      "Menguasai konjugasi perubahan bentuk negatif: Oishii -> Oishikunai desu.",
      "Memahami pengecualian kata sifat Ii (baik) -> Negatif menjadi Yokunai desu.",
      "Menggunakan kata keterangan penguat Totemo (sangat) dan peredam Amari (tidak begitu... wajib negatif)."
    ],
    "sections": [
      {
        "num": 1,
        "title": "Dua Rumpun Kata Sifat (I vs Na)",
        "desc": "Kata sifat bahasa Jepang terbagi menjadi dua golongan dengan pola perubahan berbeda:\n1. I-Keiyoushi (Kata Sifat -I): Berakhiran huruf 'i' asli, contoh: 美味しい (Oishii = Enak), 高い (Takai = Mahal/Tinggi), 安い (Yasui = Murah), 寒い (Samui = Dingin cuaca).\n2. Na-Keiyoushi (Kata Sifat -NA): Tidak berakhiran 'i' (atau 'i' kanji), contoh: 静か (Shizuka = Tenang), 有名 (Yuumei = Terkenal), 便利 (Benri = Praktis), きれい (Kirei = Cantik/Bersih).\n3. Saat Menyifati Benda: Oishii ramen (Ramen enak), Shizuka-na heya (Kamar yang tenang).",
        "dialogues": [
          {
            "jp": "このラーメンはとても<ruby>美味<rt>おい</rt></ruby>しいです。",
            "romaji": "Kono raamen wa totemo oishii desu.",
            "meaning": "Ramen ini sangat lezat.",
            "audio": "このラーメンはとてもおいしいです。"
          },
          {
            "jp": "このホテルは<ruby>静<rt>しず</rt></ruby>かです。",
            "romaji": "Kono hoteru wa shizuka desu.",
            "meaning": "Hotel ini tenang dan nyaman.",
            "audio": "このホテルはしずかです。"
          }
        ]
      },
      {
        "num": 2,
        "title": "Konjugasi Bentuk Negatif & Penegas",
        "desc": "Aturan perubahan bentuk negatif untuk kata sifat:\n1. Negatif I-Keiyoushi: Coret huruf 'i' paling belakang, ganti dengan 'kunai desu'. Contoh: 高い (Takai) -> 高くないです (Takakunai desu = Tidak mahal).\n2. Pengecualian Khusus: Kata いい (Ii = Bagus/Baik) bentuk negatifnya menjadi よくないです (Yokunai desu = Tidak bagus).\n3. Negatif Na-Keiyoushi: Tambahkan 'ja arimasen'. Contoh: 静か (Shizuka) -> 静かじゃありません (Shizuka ja arimasen = Tidak tenang).\n4. Kata Penegas: とても (Totemo = Sangat) untuk kalimat positif, dan あまり (Amari = Tidak begitu) wajib diikuti predikat negatif.",
        "dialogues": [
          {
            "jp": "このかばんは<ruby>高<rt>たか</rt></ruby>くないです。",
            "romaji": "Kono kaban wa takakunai desu.",
            "meaning": "Tas ini tidak mahal (murah).",
            "audio": "このかばんはたかくないです。"
          },
          {
            "jp": "この<ruby>部屋<rt>へや</rt></ruby>はあまり<ruby>静<rt>しず</rt></ruby>かじゃありません。",
            "romaji": "Kono heya wa amari shizuka ja arimasen.",
            "meaning": "Kamar ini tidak begitu tenang (agak bising).",
            "audio": "このへやはあまりしずかじゃありません。"
          }
        ]
      }
    ],
    "vocabList": [
      {
        "jp": "<ruby>美味<rt>おい</rt></ruby>しい",
        "romaji": "Oishii",
        "meaning": "Enak / Lezat",
        "audio": "おいしい"
      },
      {
        "jp": "<ruby>高<rt>たか</rt></ruby>い / <ruby>安<rt>やす</rt></ruby>い",
        "romaji": "Takai / Yasui",
        "meaning": "Mahal / Murah",
        "audio": "たかい、やすい"
      },
      {
        "jp": "<ruby>静<rt>しず</rt></ruby>か",
        "romaji": "Shizuka",
        "meaning": "Tenang / Sunyi",
        "audio": "しずか"
      },
      {
        "jp": "<ruby>有名<rt>ゆうめい</rt></ruby>",
        "romaji": "Yuumei",
        "meaning": "Terkenal / Populer",
        "audio": "ゆうめい"
      },
      {
        "jp": "とても / あまり",
        "romaji": "Totemo / Amari",
        "meaning": "Sangat (+) / Tidak begitu (-)",
        "audio": "とても、あまり"
      }
    ],
    "kaiwa": [
      {
        "speaker": "Rin",
        "jp": "このお<ruby>寿司<rt>すし</rt></ruby>はとても<ruby>美味<rt>おい</rt></ruby>しいですね！",
        "romaji": "Kono osushi wa totemo oishii desu ne!",
        "meaning": "Sushi ini sangat enak ya!",
        "audio": "このおすしはとてもおいしいですね！"
      },
      {
        "speaker": "Sensei",
        "jp": "そうですね。そして<ruby>値段<rt>ねだん</rt></ruby>もあまり<ruby>高<rt>たか</rt></ruby>くないですよ。",
        "romaji": "Sou desu ne. Soshite nedan mo amari takakunai desu yo.",
        "meaning": "Benar sekali. Dan harganya juga tidak begitu mahal lho.",
        "audio": "そうですね。そしてねだんもあまりたかくないですよ。"
      }
    ],
    "quiz": [
      {
        "q": "Bagaimana bentuk negatif yang tepat dari kata sifat \"Samui\" (寒い = Dingin cuaca)?",
        "options": [
          "A. Samui ja arimasen",
          "B. Samukunai desu (寒くないです)",
          "C. Samude arimasen",
          "D. Samunai desu"
        ],
        "answer": 1,
        "explanation": "Samui adalah I-Keiyoushi; huruf -i terakhir diganti menjadi -kunai desu (Samukunai desu).",
        "audio": "今日はあまり寒くないです。"
      },
      {
        "q": "Bentuk negatif pengecualian dari kata sifat \"Ii\" (いい = Bagus/Baik) adalah...",
        "options": [
          "A. Iikunai desu",
          "B. Yokunai desu (よくないです)",
          "C. Ii ja arimasen",
          "D. Iikatta desu"
        ],
        "answer": 1,
        "explanation": "Kata sifat Ii memiliki akar kata Yoi, sehingga bentuk negatifnya berubah menjadi Yokunai desu.",
        "audio": "天気がよくないですね。"
      }
    ]
  },
  "8": {
    "id": 8,
    "num": 8,
    "level": "N5",
    "title": "Modul 8: Kesukaan (Suki/Kirai), Hobi & Kemampuan (Dekimasu)",
    "subtitle": "Ungkapan menyatakan kesukaan, kegemaran, dan kemampuan diri.",
    "estMinutes": 15,
    "rewardPoints": 50,
    "nextLessonId": 9,
    "overview": [
      "Menyatakan kesukaan dan ketidaksukaan dengan partikel ga: [Benda] ga suki / kirai desu.",
      "Memahami tingkatan intensitas: Daisuki (sangat suka) hingga Daikirai (sangat benci).",
      "Mengenal kosakata hobi: Dokusho (membaca), Ryokou (traveling), Eiga (menonton film).",
      "Menyatakan kemampuan bahasa dan keterampilan dasar dengan kata Dekimasu."
    ],
    "sections": [
      {
        "num": 1,
        "title": "Kesukaan Suki & Kirai",
        "desc": "Menyatakan hal yang disukai dan tidak disukai menggunakan partikel penanda objek rasa が (ga):\n1. Suka: [Benda] が 好きです (Suki desu = Suka). Contoh: 日本のアニメが好きです (Suka anime Jepang).\n2. Sangat Suka: 大好きです (Daisuki desu = Sangat suka).\n3. Kurang Suka: あまり好きじゃありません (Amari suki ja arimasen = Tidak begitu suka - lebih sopan daripada kata Kirai).\n4. Hobi: 私の趣味は [Hobi] です (Watashi no shumi wa ... desu). Contoh: 旅行 (Ryokou = Traveling), 読書 (Dokusho = Membaca buku).",
        "dialogues": [
          {
            "jp": "<ruby>私<rt>わたし</rt></ruby>はアニメが<ruby>大好<rt>だいす</rt></ruby>きです。",
            "romaji": "Watashi wa anime ga daisuki desu.",
            "meaning": "Saya sangat suka anime Jepang.",
            "audio": "わたしはアニメがだいすきです。"
          },
          {
            "jp": "<ruby>私<rt>わたし</rt></ruby>の<ruby>趣味<rt>しゅみ</rt></ruby>は<ruby>旅行<rt>りょこう</rt></ruby>です。",
            "romaji": "Watashi no shumi wa ryokou desu.",
            "meaning": "Hobi saya adalah bepergian/traveling.",
            "audio": "わたしのしゅみはりょこうです。"
          }
        ]
      },
      {
        "num": 2,
        "title": "Kemampuan Dasar Dekimasu",
        "desc": "Menyatakan kemampuan atau keterampilan menggunakan kata kerja potensial できます (Dekimasu):\n1. Rumus: [Keahlian] が できます (ga dekimasu).\n2. Contoh Bahasa: 日本語が少しできます (Nihongo ga sukoshi dekimasu = Saya bisa sedikit bahasa Jepang).\n3. Olahraga & Musik: サッカーができます (Bisa bermain sepak bola), ピアノができます (Bisa bermain piano).\n4. Belum Bisa: まだできません (Mada dekimasen = Belum bisa).",
        "dialogues": [
          {
            "jp": "<ruby>日本語<rt>にほんご</rt></ruby>が<ruby>少<rt>すこ</rt></ruby>しできます。",
            "romaji": "Nihongo ga sukoshi dekimasu.",
            "meaning": "Saya bisa sedikit berbahasa Jepang.",
            "audio": "にほんごがすこしできます。"
          }
        ]
      }
    ],
    "vocabList": [
      {
        "jp": "<ruby>好<rt>す</rt></ruby>き / <ruby>嫌<rt>きら</rt></ruby>い",
        "romaji": "Suki / Kirai",
        "meaning": "Suka / Tidak suka",
        "audio": "すき、きらい"
      },
      {
        "jp": "<ruby>大好<rt>だいす</rt></ruby>き",
        "romaji": "Daisuki",
        "meaning": "Sangat suka",
        "audio": "だいすき"
      },
      {
        "jp": "<ruby>趣味<rt>しゅみ</rt></ruby>",
        "romaji": "Shumi",
        "meaning": "Hobi / Kegemaran",
        "audio": "しゅみ"
      },
      {
        "jp": "<ruby>読書<rt>どくしょ</rt></ruby>",
        "romaji": "Dokusho",
        "meaning": "Membaca buku",
        "audio": "どくしょ"
      },
      {
        "jp": "できます",
        "romaji": "Dekimasu",
        "meaning": "Bisa / Mampu melakukan",
        "audio": "できます"
      }
    ],
    "kaiwa": [
      {
        "speaker": "Sensei",
        "jp": "リンさんは<ruby>日本<rt>にほん</rt></ruby><ruby>料理<rt>りょうり</rt></ruby>が<ruby>好<rt>す</rt></ruby>きですか？",
        "romaji": "Rin-san wa Nihon ryouri ga suki desu ka?",
        "meaning": "Apakah Rin suka masakan Jepang?",
        "audio": "リンさんはにほんりょうりがすきですか？"
      },
      {
        "speaker": "Rin",
        "jp": "はい、ラーメンが<ruby>大好<rt>だいす</rt></ruby>きです！",
        "romaji": "Hai, raamen ga daisuki desu!",
        "meaning": "Ya, saya sangat suka ramen!",
        "audio": "はい、ラーメンがだいすきです！"
      }
    ],
    "quiz": [
      {
        "q": "Partikel apakah yang wajib diletakkan sebelum kata \"Suki desu\" untuk menandai hal yang disukai?",
        "options": [
          "A. Partikel o (を)",
          "B. Partikel ga (が)",
          "C. Partikel ni (に)",
          "D. Partikel de (で)"
        ],
        "answer": 1,
        "explanation": "Kata sifat Suki/Kirai dan kata kerja Dekimasu selalu dipasangkan dengan partikel ga (が).",
        "audio": "私は日本のアニメが好きです。"
      },
      {
        "q": "Bagaimana kalimat yang sopan dan rendah hati untuk menyampaikan \"Saya bisa berbicara sedikit bahasa Jepang\"?",
        "options": [
          "A. Nihongo ga dekimasen",
          "B. Nihongo ga sukoshi dekimasu (日本語が少しできます)",
          "C. Nihongo o hanashimasu",
          "D. Nihongo ga jouzu desu"
        ],
        "answer": 1,
        "explanation": "Ungkapan \"Nihongo ga sukoshi dekimasu\" (Bisa sedikit bahasa Jepang) sangat ramah dan lazim digunakan pemula.",
        "audio": "日本語が少しできます。"
      }
    ]
  },
  "9": {
    "id": 9,
    "num": 9,
    "level": "N5",
    "title": "Modul 9: Angka, Harga Yen, Jam & Kalender (Hari & Tanggal)",
    "subtitle": "Pola bilangan, penyebutan harga, satuan waktu, dan nama hari.",
    "estMinutes": 20,
    "rewardPoints": 50,
    "nextLessonId": 10,
    "overview": [
      "Menguasai sistem bilangan Jepang 1 s.d. 10.000 dengan satuan Man (sepuluh ribu).",
      "Bertransaksi belanja dan menanyakan harga: Kore wa ikura desu ka?.",
      "Membaca satuan waktu: Jam (Ji) dan Menit (Pun/Fun) beserta pengecualian Yo-ji, Shichi-ji, Ku-ji.",
      "Menghafal 7 nama hari unsur alam dan penanggalan kalender hari ke-1 s.d. ke-10 (Tsuitachi s.d. Tooka)."
    ],
    "sections": [
      {
        "num": 1,
        "title": "Angka Dasar, Satuan Man & Harga Yen",
        "desc": "Sistem hitungan angka dalam bahasa Jepang berbasis kelipatan 4 digit nol (万 = Man = 10.000):\n1. Satuan Utama: 百 (Hyaku = 100), 千 (Sen = 1.000), 万 (Man = 10.000). Contoh: 20.000 Yen dibaca 二万円 (Ni-man En).\n2. Mata Uang Yen (円): Dilafalkan 'En' (bukan yen). Menanyakan harga: これはいくらですか？ (Kore wa ikura desu ka? = Berapa harganya ini?).\n3. Pembayaran: [Nominal] 円になります (En ni narimasu = Totalnya menjadi ... Yen).",
        "dialogues": [
          {
            "jp": "<ruby>三千六百円<rt>さんぜんろっぴゃくえん</rt></ruby>になります。",
            "romaji": "Sanzen roppyaku-en ni narimasu.",
            "meaning": "Total belanjanya menjadi 3.600 Yen.",
            "audio": "さんぜんろっぴゃくえんになります。"
          }
        ]
      },
      {
        "num": 2,
        "title": "Jam, Menit & 7 Hari Alam",
        "desc": "Membaca penunjuk waktu jam dan hari dalam sepekan:\n1. Pengecualian Jam (時): Jam 4 = 四時 (Yo-ji, bukan Yon-ji), Jam 7 = 七時 (Shichi-ji), Jam 9 = 九時 (Ku-ji, bukan Kyuu-ji). Jam setengah = 半 (Han), contoh: 4:30 = 四時半 (Yo-ji han).\n2. 7 Hari Elemen Alam: 月曜日 (Getsuyoubi = Bulan/Senin), 火曜日 (Kayoubi = Api/Selasa), 水曜日 (Suiyoubi = Air/Rabu), 木曜日 (Mokuyoubi = Kayu/Kamis), 金曜日 (Kinyoubi = Emas/Jumat), 土曜日 (Doyoubi = Tanah/Sabtu), 日曜日 (Nichiyoubi = Matahari/Minggu).\n3. Kalender Hari 1-10: Tsuitachi (1), Futsuka (2), Mikka (3), Yokka (4), Itsuka (5), Muika (6), Nanoka (7), Youka (8), Kokonoka (9), Tooka (10).",
        "dialogues": [
          {
            "jp": "<ruby>今<rt>いま</rt></ruby>、<ruby>何時<rt>なんじ</rt></ruby>ですか？……<ruby>四時半<rt>よじはん</rt></ruby>です。",
            "romaji": "Ima, nanji desu ka? ... Yoji han desu.",
            "meaning": "Sekarang jam berapa? ... Jam 4 lewat 30 menit (setengah lima).",
            "audio": "いま、なんじですか？……よじはんですよ。"
          }
        ]
      }
    ],
    "vocabList": [
      {
        "jp": "<ruby>百<rt>ひゃく</rt></ruby> / <ruby>千<rt>せん</rt></ruby> / <ruby>万<rt>まん</rt></ruby>",
        "romaji": "Hyaku / Sen / Man",
        "meaning": "Ratusan (100) / Ribuan (1.000) / Puluh Ribuan (10.000)",
        "audio": "ひゃく、せん、まん"
      },
      {
        "jp": "<ruby>円<rt>えん</rt></ruby>",
        "romaji": "En",
        "meaning": "Mata uang Yen Jepang",
        "audio": "えん"
      },
      {
        "jp": "<ruby>何時<rt>なんじ</rt></ruby>",
        "romaji": "Nanji",
        "meaning": "Jam berapa?",
        "audio": "なんじ"
      },
      {
        "jp": "<ruby>月曜日<rt>げつようび</rt></ruby>",
        "romaji": "Getsuyoubi",
        "meaning": "Hari Senin",
        "audio": "げつようび"
      },
      {
        "jp": "<ruby>日曜日<rt>にちようび</rt></ruby>",
        "romaji": "Nichiyoubi",
        "meaning": "Hari Minggu",
        "audio": "にちようび"
      }
    ],
    "kaiwa": [
      {
        "speaker": "Rin",
        "jp": "すみません、このお<ruby>土産<rt>みやげ</rt></ruby>はいくらですか？",
        "romaji": "Sumimasen, kono omiyage wa ikura desu ka?",
        "meaning": "Permisi, oleh-oleh ini berapa harganya?",
        "audio": "すみません、このおみやげはいくらですか？"
      },
      {
        "speaker": "Sensei",
        "jp": "それは<ruby>千二百円<rt>せんにひゃくえん</rt></ruby>ですよ。",
        "romaji": "Sore wa sen ni-hyaku en desu yo.",
        "meaning": "Itu harganya 1.200 Yen.",
        "audio": "それはせんにひゃくえんですよ。"
      }
    ],
    "quiz": [
      {
        "q": "Bagaimana cara membaca angka jam 04:00 (Jam 4 tepat) yang benar dalam bahasa Jepang?",
        "options": [
          "A. Yon-ji",
          "B. Yo-ji (よじ / 四時)",
          "C. Shi-ji",
          "D. Nana-ji"
        ],
        "answer": 1,
        "explanation": "Jam 4 dibaca Yo-ji (pengecualian, bukan Yon-ji ataupun Shi-ji).",
        "audio": "今は四時ちょうどです。"
      },
      {
        "q": "Uang nominal 50.000 Yen dalam bahasa Jepang dilafalkan sebagai...",
        "options": [
          "A. Go-sen En",
          "B. Go-man En (五万円)",
          "C. Go-juu Sen En",
          "D. Hyaku-man En"
        ],
        "answer": 1,
        "explanation": "Karena Jepang menggunakan satuan Man (10.000), 50.000 adalah 5 lembar Man = Go-man En.",
        "audio": "全部で五万円になります。"
      }
    ]
  },
  "10": {
    "id": 10,
    "num": 10,
    "level": "N5",
    "title": "Modul 10: Aktivitas Harian, Kata Kerja Dasar & Fungsi Partikel",
    "subtitle": "Kata kerja dasar, partikel kalimat utama, dan bentuk waktu lampau.",
    "estMinutes": 20,
    "rewardPoints": 50,
    "nextLessonId": 11,
    "overview": [
      "Memahami fungsi 6 partikel esensial: wa (topik), o (objek), e (arah tujuan), de (alat/tempat aksi), ni (waktu/tujuan tiba), to (teman/dan).",
      "Menguasai konjugasi 4 bentuk waktu kata kerja: -masu, -masen, -mashita, -masen deshita.",
      "Menyusun kalimat rutinitas sehari-hari dari bangun pagi hingga tidur malam.",
      "Menanyakan aktivitas orang lain: Nani o shimasu ka? (Sedang/akan melakukan apa?)."
    ],
    "sections": [
      {
        "num": 1,
        "title": "Logika 6 Partikel Dasar",
        "desc": "Partikel menentukan peran tata bahasa setiap kata dalam kalimat bahasa Jepang:\n1. は (wa): Penanda topik utama kalimat.\n2. を (o): Penanda objek langsung aksi, contoh: ラーメンを食べます (Ramen o tabemasu = Makan ramen).\n3. へ (e) / に (ni): Penanda arah tujuan pergi, contoh: 学校へ行きます (Gakkou e ikimasu = Pergi ke sekolah).\n4. で (de): Penanda sarana transportasi atau tempat berlangsungnya aksi, contoh: バスで行きます (Pergi dengan bus).\n5. に (ni): Penanda waktu pasti (berangka), contoh: 七時に起きます (Bangun pada jam 7).\n6. と (to): Berarti 'bersama orang' atau 'dan', contoh: 友達と (Bersama teman).",
        "dialogues": [
          {
            "jp": "バスで<ruby>学校<rt>がっこう</rt></ruby>へ<ruby>行<rt>い</rt></ruby>きます。",
            "romaji": "Basu de gakkou e ikimasu.",
            "meaning": "Pergi ke sekolah dengan naik bus.",
            "audio": "バスでがっこうへいきます。"
          }
        ]
      },
      {
        "num": 2,
        "title": "Perubahan Waktu Kata Kerja (~masu vs ~mashita)",
        "desc": "Konjugasi 4 bentuk waktu pada kata kerja sopan:\n1. Positif Sekarang / Akan Datang: ~ます (~masu), contoh: 食べます (Tabemasu = Makan/akan makan).\n2. Negatif Sekarang: ~ません (~masen), contoh: 食べません (Tabemasen = Tidak makan).\n3. Positif Lampau: ~ました (~mashita), contoh: 食べました (Tabemashita = Sudah makan).\n4. Negatif Lampau: ~ませんでした (~masen deshita), contoh: 食べませんでした (Tabemasen deshita = Kemarin tidak makan).",
        "dialogues": [
          {
            "jp": "<ruby>昨日<rt>きのう</rt></ruby>、<ruby>秋葉原<rt>あきはばら</rt></ruby>へ<ruby>行<rt>い</rt></ruby>きました。",
            "romaji": "Kinou, Akihabara e ikimashita.",
            "meaning": "Kemarin saya sudah pergi ke Akihabara.",
            "audio": "きのう、あきはばらへいきました。"
          }
        ]
      }
    ],
    "vocabList": [
      {
        "jp": "<ruby>行<rt>い</rt></ruby>きます",
        "romaji": "Ikimasu",
        "meaning": "Pergi",
        "audio": "いきます"
      },
      {
        "jp": "<ruby>食<rt>た</rt></ruby>べます",
        "romaji": "Tabemasu",
        "meaning": "Makan",
        "audio": "たべます"
      },
      {
        "jp": "<ruby>飲<rt>の</rt></ruby>みます",
        "romaji": "Nomimasu",
        "meaning": "Minum",
        "audio": "のみます"
      },
      {
        "jp": "<ruby>買<rt>か</rt></ruby>います",
        "romaji": "Kaimasu",
        "meaning": "Membeli",
        "audio": "かいます"
      },
      {
        "jp": "<ruby>見<rt>み</rt></ruby>ます",
        "romaji": "Mimasu",
        "meaning": "Melihat / Menonton",
        "audio": "みます"
      }
    ],
    "kaiwa": [
      {
        "speaker": "Sensei",
        "jp": "<ruby>昨日<rt>きのう</rt></ruby>の<ruby>夜<rt>よる</rt></ruby>、<ruby>何<rt>なに</rt></ruby>をしましたか？",
        "romaji": "Kinou no yoru, nani o shimashita ka?",
        "meaning": "Kemarin malam melakukan apa?",
        "audio": "きのうのよる、なにをしましたか？"
      },
      {
        "speaker": "Rin",
        "jp": "<ruby>友達<rt>ともだち</rt></ruby>とラーメンを<ruby>食<rt>た</rt></ruby>べました！",
        "romaji": "Tomodachi to raamen o tabemashita!",
        "meaning": "Saya makan ramen bersama teman!",
        "audio": "ともだちとラーメンをたべました！"
      }
    ],
    "quiz": [
      {
        "q": "Partikel apakah yang tepat untuk melengkapi kalimat objek makanan: \"Ramen [ ? ] tabemasu\"?",
        "options": [
          "A. Partikel wa (は)",
          "B. Partikel o (を)",
          "C. Partikel de (で)",
          "D. Partikel e (へ)"
        ],
        "answer": 1,
        "explanation": "Partikel を (o) digunakan khusus untuk menandai objek langsung dari suatu kata kerja aksi.",
        "audio": "美味しいラーメンを食べます。"
      },
      {
        "q": "Bagaimana bentuk lampau negatif untuk mengatakan \"Kemarin saya tidak pergi\"?",
        "options": [
          "A. Kinou ikimasen",
          "B. Kinou ikimashita",
          "C. Kinou ikimasen deshita (昨日行きませんでした)",
          "D. Kinou iku ja arimasen"
        ],
        "answer": 2,
        "explanation": "Bentuk lampau negatif kata kerja diakhiri dengan -masen deshita (Ikimasen deshita).",
        "audio": "昨日はどこへも行きませんでした。"
      }
    ]
  },
  "11": {
    "id": 11,
    "num": 11,
    "level": "N5",
    "title": "Modul 11: Keinginan (\"Ingin\"), Ajakan (\"Ayo\") & Izin/Larangan (\"Boleh / Tidak Boleh\")",
    "subtitle": "Ungkapan keinginan, kalimat ajakan, izin, serta rambu larangan umum.",
    "estMinutes": 18,
    "rewardPoints": 50,
    "nextLessonId": 12,
    "overview": [
      "Membedakan keinginan benda (ga hoshii desu) vs keinginan melakukan aksi (kata kerja bentuk ~tai desu).",
      "Mengajak orang lain secara santun: ~masen ka (maukah bersama?) dan ~mashou (ayo lakukan!).",
      "Meminta izin melakukan sesuatu: ~te mo ii desu ka? (Bolehkah saya...?).",
      "Mengetahui kalimat larangan tegas (~te wa ikemasen / Dame desu) dan 5 Kanji rambu larangan wisata."
    ],
    "sections": [
      {
        "num": 1,
        "title": "Ingin Benda (Hoshii) vs Ingin Aksi (~tai)",
        "desc": "Menyatakan keinginan dalam bahasa Jepang dibedakan menurut objeknya:\n1. Ingin Memiliki Benda: [Benda] が ほしいです (ga hoshii desu). Contoh: 新しいカメラがほしいです (Ingin kamera baru).\n2. Ingin Melakukan Aksi: Coret akhiran '~masu' pada kata kerja, ganti dengan '~たいです (~tai desu)'. Contoh: 行きます -> 行きたいです (Ikitai desu = Ingin pergi), 食べます -> 食べたいです (Tabetai desu = Ingin makan).\n3. Bentuk Negatif: ~たくないです (~takunai desu = Tidak ingin melakukan).",
        "dialogues": [
          {
            "jp": "<ruby>日本<rt>にほん</rt></ruby>へ<ruby>行<rt>い</rt></ruby>きたいです！",
            "romaji": "Nihon e ikitai desu!",
            "meaning": "Saya ingin pergi berlibur ke Jepang!",
            "audio": "にほんへいきたいです！"
          }
        ]
      },
      {
        "num": 2,
        "title": "Kalimat Ajakan & Meminta Izin",
        "desc": "Mengajak rekan dan meminta izin dengan sopan santun:\n1. Ajakan Santun: ~ませんか (~masen ka? = Maukah bersama-sama...?). Contoh: 一緒に行きませんか？ (Issho ni ikimasen ka? = Maukah pergi bersama?).\n2. Ajakan Bersemangat: ~ましょう (~mashou = Ayo lakukan!). Contoh: 食べましょう！ (Ayo makan!).\n3. Meminta Izin: ~てもいいですか (~te mo ii desu ka? = Bolehkah saya...?). Contoh: 写真を撮ってもいいですか？ (Shashin o totte mo ii desu ka? = Bolehkah memotret foto?).",
        "dialogues": [
          {
            "jp": "<ruby>写真<rt>しゃしん</rt></ruby>を<ruby>撮<rt>と</rt></ruby>ってもいいですか？",
            "romaji": "Shashin o totte mo ii desu ka?",
            "meaning": "Bolehkah saya mengambil foto di sini?",
            "audio": "しゃしんをとってもいいですか？"
          }
        ]
      },
      {
        "num": 3,
        "title": "Rambu Larangan Wisata Kinshi",
        "desc": "Aturan larangan di tempat umum dan simbol rambu Kanji:\n1. Menyatakan Larangan: だめです (Dame desu = Tidak boleh) atau ~てはいけません (~te wa ikemasen = Dilarang keras melakukan).\n2. Rambu Kanji 禁止 (Kinshi = Dilarang / Prohibited):\n   - 撮影禁止 (Satsuei Kinshi = Dilarang memotret foto/video).\n   - 飲食禁止 (Inshoku Kinshi = Dilarang makan dan minum).\n   - 立入禁止 (Tachiiri Kinshi = Dilarang masuk / batas area privat).\n   - 禁煙 (Kinen = Dilarang merokok).",
        "dialogues": [
          {
            "jp": "ここは<ruby>撮影禁止<rt>さつえいきんし</rt></ruby>です。",
            "romaji": "Koko wa satsuei kinshi desu.",
            "meaning": "Di area ini dilarang mengambil foto/video.",
            "audio": "ここはさつえいきんしです。"
          }
        ]
      }
    ],
    "vocabList": [
      {
        "jp": "ほしい",
        "romaji": "Hoshii",
        "meaning": "Ingin / Mau (benda)",
        "audio": "ほしい"
      },
      {
        "jp": "<ruby>行<rt>い</rt></ruby>きたい",
        "romaji": "Ikitai",
        "meaning": "Ingin pergi",
        "audio": "いきたい"
      },
      {
        "jp": "<ruby>食<rt>た</rt></ruby>べたい",
        "romaji": "Tabetai",
        "meaning": "Ingin makan",
        "audio": "たべたい"
      },
      {
        "jp": "〜ませんか",
        "romaji": "~masen ka",
        "meaning": "Maukah bersama-sama...?",
        "audio": "ませんか"
      },
      {
        "jp": "<ruby>禁止<rt>きんし</rt></ruby>",
        "romaji": "Kinshi",
        "meaning": "Larangan / Terlarang",
        "audio": "きんし"
      }
    ],
    "kaiwa": [
      {
        "speaker": "Rin",
        "jp": "<ruby>一緒<rt>いっしょ</rt></ruby>にお<ruby>茶<rt>ちゃ</rt></ruby>を<ruby>飲<rt>の</rt></ruby>みませんか？",
        "romaji": "Issho ni ocha o nomimasen ka?",
        "meaning": "Maukah minum teh hijau bersama saya?",
        "audio": "いっしょにおちゃをのみませんか？"
      },
      {
        "speaker": "Sensei",
        "jp": "いいですね、ぜひ<ruby>飲<rt>の</rt></ruby>みましょう！",
        "romaji": "Ii desu ne, zehi nomimashou!",
        "meaning": "Ide bagus, ayo kita minum teh bersama!",
        "audio": "いいですね、ぜひのみましょう！"
      }
    ],
    "quiz": [
      {
        "q": "Bagaimana cara mengubah kata kerja \"Tabemasu\" (Makan) menjadi kalimat yang menyatakan keinginan \"Saya ingin makan sushi\"?",
        "options": [
          "A. Sushi o tabemasen",
          "B. Sushi o tabetai desu (寿司を食べたいです)",
          "C. Sushi o tabemashita",
          "D. Sushi ga taberu desu"
        ],
        "answer": 1,
        "explanation": "Kata kerja bentuk -masu diubah menjadi -tai desu untuk menyatakan keinginan beraktivitas (Tabetai desu).",
        "audio": "美味しい寿司を食べたいです。"
      },
      {
        "q": "Saat melihat papan rambu dengan tulisan Kanji \"撮影禁止\" (Satsuei Kinshi) di dalam sebuah kuil, apa arti rambu tersebut?",
        "options": [
          "A. Dilarang merokok",
          "B. Dilarang mengambil foto / video",
          "C. Dilarang membawa makanan dan minuman",
          "D. Dilarang masuk"
        ],
        "answer": 1,
        "explanation": "Kanji 撮影 (Satsuei = Memotret) + 禁止 (Kinshi = Larangan) artinya Dilarang Memotret.",
        "audio": "撮影禁止の場所ではカメラをしまってください。"
      }
    ]
  },
  "12": {
    "id": 12,
    "num": 12,
    "level": "N5",
    "title": "Modul 12: Menanyakan Arah, Posisi & Navigasi Transportasi Jepang",
    "subtitle": "Navigasi arah, transportasi umum, stasiun kereta, dan kartu perjalanan.",
    "estMinutes": 18,
    "rewardPoints": 50,
    "nextLessonId": 13,
    "overview": [
      "Menanyakan letak tempat dan fasilitas: [Tempat] wa doko desu ka?.",
      "Memahami instruksi arah: Massugu (lurus), Migi (kanan), Hidari (kiri), Kado o magaru (belok tikungan).",
      "Navigasi sistem peron stasiun kereta api Jepang (Bansen) dan kereta lokal vs ekspres.",
      "Menggunakan kartu pintar transportasi IC Card (Suica/Pasmo) dan memastikan rute tujuan kereta."
    ],
    "sections": [
      {
        "num": 1,
        "title": "Posisi & Kalimat Tanya Arah",
        "desc": "Menanyakan letak tempat kepada warga atau petugas kepolisian:\n1. Rumus Tanya Arah: [Tempat Tujuan] は どこですか？ (wa doko desu ka? = ... ada di sebelah mana?). Contoh: 駅はどこですか？ (Eki wa doko desu ka? = Stasiun di mana?).\n2. Menanyakan Jarak & Waktu: 歩いて何分ぐらいですか？ (Aruite nan-pun gurai desu ka? = Jalan kaki kira-kira berapa menit?).\n3. Kosakata Arah Pokok: 右 (Migi = Kanan), 左 (Hidari = Kiri), まっすぐ (Massugu = Lurus terus).",
        "dialogues": [
          {
            "jp": "<ruby>駅<rt>えき</rt></ruby>はどこですか？",
            "romaji": "Eki wa doko desu ka?",
            "meaning": "Di manakah letak stasiun kereta api?",
            "audio": "えきはどこですか？"
          }
        ]
      },
      {
        "num": 2,
        "title": "Petunjuk Jalan & Navigasi Kereta",
        "desc": "Memahami instruksi navigasi jalan dan moda transportasi kereta listrik (Densha):\n1. Instruksi Belok: あの信号を右に曲がってください (Ano shingou o migi ni magatte kudasai = Beloklah ke kanan di lampu merah sana).\n2. Membaca Peron Kereta: Nomor peron disebut 番線 (Bansen). Contoh: 2番線 (Ni-bansen = Peron jalur 2).\n3. Tanya Tujuan Kereta: この電車は [Tujuan] に行きますか？ (Kono densha wa ... ni ikimasu ka? = Apakah kereta ini menuju ke ...?).\n4. Kartu Pintar IC Card: Gunakan kartu Suica atau Pasmo untuk tap masuk gerbang tiket otomatis (Kaisatsuguchi).",
        "dialogues": [
          {
            "jp": "この<ruby>電車<rt>でんしゃ</rt></ruby>は<ruby>渋谷<rt>しぶや</rt></ruby>に<ruby>行<rt>い</rt></ruby>きますか？",
            "romaji": "Kono densha wa Shibuya ni ikimasu ka?",
            "meaning": "Apakah kereta ini menuju ke Shibuya?",
            "audio": "このでんしゃはしぶやにいきますか？"
          }
        ]
      }
    ],
    "vocabList": [
      {
        "jp": "<ruby>駅<rt>えき</rt></ruby>",
        "romaji": "Eki",
        "meaning": "Stasiun kereta api",
        "audio": "えき"
      },
      {
        "jp": "まっすぐ",
        "romaji": "Massugu",
        "meaning": "Lurus terus",
        "audio": "まっすぐ"
      },
      {
        "jp": "<ruby>右<rt>みぎ</rt></ruby> / <ruby>左<rt>ひだり</rt></ruby>",
        "romaji": "Migi / Hidari",
        "meaning": "Kanan / Kiri",
        "audio": "みぎ、ひだり"
      },
      {
        "jp": "<ruby>電車<rt>でんしゃ</rt></ruby>",
        "romaji": "Densha",
        "meaning": "Kereta listrik",
        "audio": "でんしゃ"
      },
      {
        "jp": "<ruby>切符<rt>きっぷ</rt></ruby>",
        "romaji": "Kippu",
        "meaning": "Tiket perjalanan",
        "audio": "きっぷ"
      }
    ],
    "kaiwa": [
      {
        "speaker": "Rin",
        "jp": "すみません、<ruby>浅草<rt>あさくさ</rt></ruby><ruby>駅<rt>えき</rt></ruby>はどこですか？",
        "romaji": "Sumimasen, Asakusa eki wa doko desu ka?",
        "meaning": "Permisi, stasiun Asakusa ada di sebelah mana?",
        "audio": "すみません、あさくさえきはどこですか？"
      },
      {
        "speaker": "Sensei",
        "jp": "この<ruby>道<rt>みち</rt></ruby>をまっすぐ<ruby>行<rt>い</rt></ruby>って、<ruby>交差点<rt>こうさてん</rt></ruby>を<ruby>左<rt>ひだり</rt></ruby>に<ruby>曲<rt>ま</rt></ruby>がってください。",
        "romaji": "Kono michi o massugu itte, kousaten o hidari ni magatte kudasai.",
        "meaning": "Jalan lurus di jalan ini, lalu belok kiri di perempatan.",
        "audio": "このみちをまっすぐいって、こうさてんをひだりにまがってください。"
      }
    ],
    "quiz": [
      {
        "q": "Saat seorang warga Jepang memberi petunjuk arah: \"Migi ni magatte kudasai\", apa arti tindakan yang harus kamu lakukan?",
        "options": [
          "A. Jalan lurus terus",
          "B. Belok ke arah Kanan (右)",
          "C. Belok ke arah Kiri",
          "D. Berhenti sejenak"
        ],
        "answer": 1,
        "explanation": "Migi (右) artinya Kanan, dan Magatte kudasai artinya Silakan belok.",
        "audio": "次の角を右に曲がってください。"
      },
      {
        "q": "Bagaimana cara memastikan kepada petugas stasiun apakah kereta yang tiba menuju ke Shinjuku?",
        "options": [
          "A. Kono densha wa doko desu ka?",
          "B. Kono densha wa Shinjuku ni ikimasu ka? (この電車は新宿に行きますか？)",
          "C. Shinjuku densha desu ka?",
          "D. Densha ga arimasu ka?"
        ],
        "answer": 1,
        "explanation": "Pola \"Kono densha wa [Tujuan] ni ikimasu ka?\" adalah kalimat baku untuk memastikan rute kereta.",
        "audio": "この電車は新宿に行きますか？"
      }
    ]
  },
  "13": {
    "id": 13,
    "num": 13,
    "level": "N5",
    "title": "Modul 13: Survival Kuliner, Restoran & Konbini (Minimarket Jepang)",
    "subtitle": "Panduan memesan kuliner, belanja di konbini, dan membaca label bahan.",
    "estMinutes": 18,
    "rewardPoints": 50,
    "nextLessonId": 14,
    "overview": [
      "Menjawab jumlah tamu saat masuk restoran: Hitori (1 orang), Futari (2 orang), Sannin (3 orang).",
      "Memesan makanan dengan sopan: Kore o kudasai (Minta yang ini) dan meminta nota tagihan (Okaikei).",
      "Mengenali 4 Kanji bahan makanan kritis untuk Halal Awareness: Babi (豚), Sapi (牛), Ayam (鶏), Alkohol (酒).",
      "Memahami dan merespons 3 pertanyaan standar kasir Konbini: Hangatkan bento, kantong plastik, dan alat makan."
    ],
    "sections": [
      {
        "num": 1,
        "title": "Masuk Restoran & Memesan Menu",
        "desc": "Tahapan bertransaksi santap kuliner di restoran Jepang:\n1. Menjawab Jumlah Tamu: 一人 (Hitori = 1 orang), 二人 (Futari = 2 orang), 三人 (San-nin = 3 orang).\n2. Memesan Menu: Tunjuk foto menu lalu ucapkan これをください (Kore o kudasai = Minta yang ini) atau これをお願いします (Kore o onegaishimasu).\n3. Meminta Tagihan: お会計をお願いします (Okaikei o onegaishimasu = Minta nota pembayaran).",
        "dialogues": [
          {
            "jp": "これをください。",
            "romaji": "Kore o kudasai.",
            "meaning": "Tolong berikan menu yang ini.",
            "audio": "これをください。"
          },
          {
            "jp": "お<ruby>会計<rt>かいけい</rt></ruby>お<ruby>願<rt>ねが</rt></ruby>いします。",
            "romaji": "Okaikei onegaishimasu.",
            "meaning": "Tolong nota pembayarannya (minta bon tagihan).",
            "audio": "おかいけいおねがいします。"
          }
        ]
      },
      {
        "num": 2,
        "title": "Panduan Daging & Kehalalan (Halal Awareness)",
        "desc": "Memeriksa komposisi bahan makanan bagi wisatawan Muslim atau orang yang memiliki pantangan alergi:\n1. Kanji Jenis Daging:\n   - 豚肉 (Butaniku): Daging Babi (Waspadai kanji 豚!).\n   - 牛肉 (Gyuuniku): Daging Sapi.\n   - 鶏肉 (Toriniku): Daging Ayam.\n   - 酒 (Sake / Arukooru): Minuman beralkohol atau mirin campuran masak.\n2. Kalimat Tanya Kandungan: これに豚肉は入っていますか？ (Kore ni butaniku wa haitte imasu ka? = Apakah di makanan ini mengandung daging babi?).",
        "dialogues": [
          {
            "jp": "これに<ruby>豚肉<rt>ぶたにく</rt></ruby>は<ruby>入<rt>はい</rt></ruby>っていますか？",
            "romaji": "Kore ni butaniku wa haitte imasu ka?",
            "meaning": "Apakah di makanan ini mengandung daging babi?",
            "audio": "これにぶたにくははいっていますか？"
          }
        ]
      },
      {
        "num": 3,
        "title": "Tiga Pertanyaan Kasir Konbini",
        "desc": "Kasir minimarket (7-Eleven, Lawson, FamilyMart) selalu menanyakan 3 hal standar berikut:\n1. Memanaskan Bento: お弁当温めますか？ (Obentou atatamemasu ka? = Mau nasinya dihangatkan di microwave?). Jawab: はい、お願いします (Hai, onegaishimasu = Ya tolong) atau そのままでいいです (Biarkan begitu saja).\n2. Kantong Plastik: 袋はご利用ですか？ (Fukuro wa goriyou desu ka? = Butuh kantong plastik berbayar?). Jawab: はい (Ya) atau 大丈夫です (Tidak perlu/sudah ada tas sendiri).\n3. Alat Makan: お箸やスプーンはお付けしますか？ (Ohashi ya supuun wa otsuke shimasu ka? = Mau disertakan sumpit atau sendok?).",
        "dialogues": [
          {
            "jp": "<ruby>温<rt>あたた</rt></ruby>めますか？……はい、お<ruby>願<rt>ねが</rt></ruby>いします。",
            "romaji": "Atatamemasu ka? ... Hai, onegaishimasu.",
            "meaning": "Mau dihangatkan? ... Ya, tolong dihangatkan.",
            "audio": "あたためますか？……はい、おねがいします。"
          }
        ]
      }
    ],
    "vocabList": [
      {
        "jp": "これをください",
        "romaji": "Kore o kudasai",
        "meaning": "Minta yang ini (saat memesan)",
        "audio": "これをください"
      },
      {
        "jp": "<ruby>豚肉<rt>ぶたにく</rt></ruby>",
        "romaji": "Butaniku",
        "meaning": "Daging Babi",
        "audio": "ぶたにく"
      },
      {
        "jp": "<ruby>牛肉<rt>ぎゅうにく</rt></ruby>",
        "romaji": "Gyuuniku",
        "meaning": "Daging Sapi",
        "audio": "ぎゅうにく"
      },
      {
        "jp": "<ruby>鶏肉<rt>とりにく</rt></ruby>",
        "romaji": "Toriniku",
        "meaning": "Daging Ayam",
        "audio": "とりにく"
      },
      {
        "jp": "お<ruby>会計<rt>かいけい</rt></ruby>",
        "romaji": "Okaikei",
        "meaning": "Nota tagihan pembayaran",
        "audio": "おかいけい"
      }
    ],
    "kaiwa": [
      {
        "speaker": "Rin",
        "jp": "すみません、このラーメンに<ruby>豚肉<rt>ぶたにく</rt></ruby>は<ruby>入<rt>はい</rt></ruby>っていますか？",
        "romaji": "Sumimasen, kono raamen ni butaniku wa haitte imasu ka?",
        "meaning": "Permisi, apakah ramen ini mengandung daging babi?",
        "audio": "すみません、このラーメンにぶたにくははいっていますか？"
      },
      {
        "speaker": "Sensei",
        "jp": "いいえ、これは<ruby>鶏肉<rt>とりにく</rt></ruby>スープですよ。どうぞ<ruby>召<rt>め</rt></ruby>し<ruby>上<rt>あ</rt></ruby>がってください。",
        "romaji": "Iie, kore wa toriniku suupu desu yo. Douzo meshiagatte kudasai.",
        "meaning": "Bukan, ini sup kaldu daging ayam. Silakan dinikmati.",
        "audio": "いいえ、これはとりにくスープですよ。どうぞめしあがってください。"
      }
    ],
    "quiz": [
      {
        "q": "Manakah huruf Kanji yang wajib dihindari bagi wisatawan Muslim karena menandakan kandungan daging babi pada label makanan?",
        "options": [
          "A. 牛肉 (Daging Sapi)",
          "B. 豚肉 (Daging Babi)",
          "C. 鶏肉 (Daging Ayam)",
          "D. 魚 (Ikan)"
        ],
        "answer": 1,
        "explanation": "Kanji 豚 (Buta) berarti Babi, sehingga 豚肉 (Butaniku) adalah daging babi.",
        "audio": "豚肉が入っていないメニューを選びましょう。"
      },
      {
        "q": "Saat kasir Konbini bertanya: \"Atatamemasu ka?\" (温めますか？), tindakan apa yang sedang ditawarkan kepada pembeli?",
        "options": [
          "A. Membungkus barang dengan kertas kado",
          "B. Menghangatkan makanan bento menggunakan microwave",
          "C. Menukar uang koin kecil",
          "D. Membuang struk belanja"
        ],
        "answer": 1,
        "explanation": "Atatamemasu ka berarti \"Apakah makanannya mau dihangatkan?\".",
        "audio": "お弁当を温めますか？"
      }
    ]
  },
  "14": {
    "id": 14,
    "num": 14,
    "level": "N5",
    "title": "Modul 14: Belanja, Kendala Bahasa & Situasi Darurat",
    "subtitle": "Frasa berbelanja, penanganan kendala bahasa, dan kontak darurat.",
    "estMinutes": 18,
    "rewardPoints": 50,
    "nextLessonId": 15,
    "overview": [
      "Meminta izin mencoba pakaian di kamar pas: Shichaku shitemo ii desu ka?.",
      "Memahami prosedur belanja bebas pajak wisatawan (Tax-Free / Menzei) dengan paspor asli.",
      "Menguasai kalimat penyelamat saat kesulitan bahasa: Yukkuri hanashite kudasai & Mou ichido.",
      "Menangani situasi darurat kehilangan barang di pos polisi Kouban (交番)."
    ],
    "sections": [
      {
        "num": 1,
        "title": "Belanja, Ukuran & Tax-Free",
        "desc": "Frasa penting saat berbelanja pakaian dan suvenir di Jepang:\n1. Mencoba Baju di Kamar Pas: 試着してもいいですか？ (Shichaku shitemo ii desu ka? = Bolehkah saya mencobanya?).\n2. Menanyakan Ukuran Lain: もっと大きいサイズはありますか？ (Motto ookii saizu wa arimasu ka? = Apakah ada ukuran yang lebih besar?).\n3. Fasilitas Bebas Pajak (Tax-Free): 免税できますか？ (Menzei dekimasu ka? = Apakah bisa bebas pajak?). Syaratnya belanja minimal 5.000 Yen dan wajib menunjukkan paspor fisik asli.",
        "dialogues": [
          {
            "jp": "<ruby>試着<rt>しちゃく</rt></ruby>してもいいですか？",
            "romaji": "Shichaku shitemo ii desu ka?",
            "meaning": "Bolehkah saya mencoba pakaian ini di kamar pas?",
            "audio": "しちゃくしてもいいですか？"
          },
          {
            "jp": "<ruby>免税<rt>めんぜい</rt></ruby>できますか？",
            "romaji": "Menzei dekimasu ka?",
            "meaning": "Apakah di toko ini bisa layanan bebas pajak (Tax-Free)?",
            "audio": "めんぜいできますか？"
          }
        ]
      },
      {
        "num": 2,
        "title": "Kendala Bahasa & Pos Polisi (Kouban)",
        "desc": "Kalimat penyelamat saat lawan bicara berbicara terlalu cepat atau terjadi musibah darurat:\n1. Bicara Perlahan: ゆっくり話してください (Yukkuri hanashite kudasai = Tolong bicara lebih pelan).\n2. Minta Diulang: もう一度お願いします (Mou ichido onegaishimasu = Tolong ulangi sekali lagi).\n3. Kurang Paham: 日本語が少ししかわかりません (Nihongo ga sukoshi shika wakarimasen = Saya hanya paham sedikit bahasa Jepang).\n4. Pos Polisi Kouban (交番): Tempat melapor jika dompet atau paspor tertinggal di kereta/toko: 助けてください！財布をなくしました (Tasukete kudasai! Saifu o nakushimashita = Tolong saya! Dompet saya hilang).",
        "dialogues": [
          {
            "jp": "ゆっくり<ruby>話<rt>はな</rt></ruby>してください。",
            "romaji": "Yukkuri hanashite kudasai.",
            "meaning": "Tolong bicara lebih perlahan (agar saya paham).",
            "audio": "ゆっくりはなしてください。"
          },
          {
            "jp": "<ruby>助<rt>たす</rt></ruby>けてください！<ruby>財布<rt>さいふ</rt></ruby>をなくしました。",
            "romaji": "Tasukete kudasai! Saifu o nakushimashita.",
            "meaning": "Tolong saya! Dompet saya hilang.",
            "audio": "たすけてください！さいふをなくしました。"
          }
        ]
      }
    ],
    "vocabList": [
      {
        "jp": "<ruby>試着<rt>しちゃく</rt></ruby>",
        "romaji": "Shichaku",
        "meaning": "Mencoba pakaian / fitting baju",
        "audio": "しちゃく"
      },
      {
        "jp": "<ruby>免税<rt>めんぜい</rt></ruby>",
        "romaji": "Menzei",
        "meaning": "Bebas Pajak (Tax-Free)",
        "audio": "めんぜい"
      },
      {
        "jp": "ゆっくり",
        "romaji": "Yukkuri",
        "meaning": "Perlahan / Santai",
        "audio": "ゆっくり"
      },
      {
        "jp": "もう<ruby>一度<rt>いちど</rt></ruby>",
        "romaji": "Mou ichido",
        "meaning": "Sekali lagi",
        "audio": "もういちど"
      },
      {
        "jp": "<ruby>交番<rt>こうばん</rt></ruby>",
        "romaji": "Kouban",
        "meaning": "Pos polisi kecil di lingkungan warga",
        "audio": "こうばん"
      }
    ],
    "kaiwa": [
      {
        "speaker": "Rin",
        "jp": "すみません、ゆっくり<ruby>話<rt>はな</rt></ruby>してください。",
        "romaji": "Sumimasen, yukkuri hanashite kudasai.",
        "meaning": "Maaf, tolong bicara lebih perlahan.",
        "audio": "すみません、ゆっくりはなしてください。"
      },
      {
        "speaker": "Sensei",
        "jp": "わかりました。もう<ruby>一度<rt>いちど</rt></ruby>、ゆっくり<ruby>説明<rt>せつめい</rt></ruby>しますね。",
        "romaji": "Wakarimashita. Mou ichido, yukkuri setsumei shimasu ne.",
        "meaning": "Baik, saya mengerti. Saya akan jelaskan sekali lagi pelan-pelan ya.",
        "audio": "わかりました。もういちど、ゆっくりせつめいしますね。"
      }
    ],
    "quiz": [
      {
        "q": "Kalimat sakti manakah yang paling tepat diucapkan saat lawan bicara berbicara terlalu cepat dan kamu ingin memintanya mengulang pelan-pelan?",
        "options": [
          "A. Sayounara",
          "B. Yukkuri hanashite kudasai (ゆっくり話してください)",
          "C. Oishii desu",
          "D. Arigatou"
        ],
        "answer": 1,
        "explanation": "Yukkuri hanashite kudasai artinya \"Tolong bicaralah lebih perlahan\".",
        "audio": "すみません、ゆっくり話してください。"
      },
      {
        "q": "Apa syarat wajib yang harus ditunjukkan oleh wisatawan asing saat ingin mengajukan fasilitas belanja bebas pajak (Tax-Free / Menzei) di kasir toko Jepang?",
        "options": [
          "A. Kartu pelajar",
          "B. Paspor fisik asli dengan cap visa turis",
          "C. Uang tunai Yen",
          "D. Tiket pesawat pulang"
        ],
        "answer": 1,
        "explanation": "Layanan bebas pajak (Menzei) wajib menunjukkan bukti paspor fisik asli kepada kasir.",
        "audio": "免税にはパスポートが必要です。"
      }
    ]
  },
  "15": {
    "id": 15,
    "num": 15,
    "level": "N5",
    "title": "Modul 15: Jelajah Kota Ikonik & Destinasi Populer Jepang",
    "subtitle": "Gambaran kota-kota utama dan ragam kebudayaan daerah di Jepang.",
    "estMinutes": 18,
    "rewardPoints": 50,
    "nextLessonId": 16,
    "overview": [
      "Mengenal 4 pulau utama kepulauan Jepang: Honshu, Hokkaido, Kyushu, Shikoku.",
      "Menjelajahi distrik populer Tokyo: Shibuya (persimpangan ramai), Akihabara (anime/game), Asakusa (Kuil Sensoji).",
      "Mengenal daya tarik budaya wilayah Kansai: Kuil kuno Kyoto, kuliner Dotonbori Osaka, dan rusa membungkuk di Nara.",
      "Menyatakan keinginan berwisata: [Tempat] de [Aktivitas] o shitai desu."
    ],
    "sections": [
      {
        "num": 1,
        "title": "4 Pulau Utama & Megapolitan Tokyo",
        "desc": "Geografi dan distrik metropolitan Tokyo:\n1. 4 Pulau Utama: Hokkaido (utara, dingin dan festival salju), Honshu (terbesar, pusat Tokyo/Kyoto/Osaka), Shikoku (tradisi ziarah kuil), Kyushu (selatan, onsen dan gunung berapi).\n2. Shibuya: Persimpangan jalan tersibuk di dunia (Scramble Crossing) dan patung anjing setia Hachiko.\n3. Akihabara: Pusat belanja elektronik, kultur pop anime, manga, dan video game dunia.\n4. Asakusa: Area tradisional Tokyo dengan gerbang Kaminarimon dan kuil tertua Sensoji.",
        "dialogues": [
          {
            "jp": "<ruby>秋葉原<rt>あきはばら</rt></ruby>でゲームを<ruby>買<rt>か</rt></ruby>いたいです！",
            "romaji": "Akihabara de geemu o kaitai desu!",
            "meaning": "Saya ingin membeli video game di Akihabara!",
            "audio": "あきはばらでゲームをかいたいです！"
          }
        ]
      },
      {
        "num": 2,
        "title": "Pesona Budaya Kansai & Rusa Nara",
        "desc": "Keberagaman budaya dan kuliner di kawasan barat Kansai:\n1. Kyoto: Ibu kota kuno kekaisaran selama 1.000 tahun, terkenal dengan 10.000 gerbang merah Torii di Kuil Fushimi Inari dan Kuil Emas Kinkakuji.\n2. Osaka: Kota kuliner legendaris dengan semboyan 'Kuidaore' (makan sepuasnya), terkenal dengan Takoyaki, Okonomiyaki, dan papan neon Glico di Dotonbori.\n3. Nara: Taman rusa liar jinak (Nara Park) di mana rusa membungkuk hormat kepada pengunjung sebelum diberi biskuit rusa (Shika-senbei).",
        "dialogues": [
          {
            "jp": "<ruby>奈良<rt>なら</rt></ruby>の<ruby>鹿<rt>しか</rt></ruby>はお<ruby>辞儀<rt>じぎ</rt></ruby>をします。",
            "romaji": "Nara no shika wa ojigi o shimasu.",
            "meaning": "Rusa-rusa di Nara membungkukkan badan untuk meminta biskuit.",
            "audio": "ならのしかはおじぎをします。"
          }
        ]
      }
    ],
    "vocabList": [
      {
        "jp": "<ruby>東京<rt>とうきょう</rt></ruby>",
        "romaji": "Toukyou",
        "meaning": "Ibu kota Tokyo",
        "audio": "とうきょう"
      },
      {
        "jp": "<ruby>京都<rt>きょうと</rt></ruby>",
        "romaji": "Kyouto",
        "meaning": "Kota bersejarah Kyoto",
        "audio": "きょうと"
      },
      {
        "jp": "<ruby>大阪<rt>おおさか</rt></ruby>",
        "romaji": "Oosaka",
        "meaning": "Kota kuliner Osaka",
        "audio": "おおさか"
      },
      {
        "jp": "<ruby>奈良<rt>なら</rt></ruby>",
        "romaji": "Nara",
        "meaning": "Kota taman rusa Nara",
        "audio": "なら"
      },
      {
        "jp": "<ruby>島<rt>しま</rt></ruby>",
        "romaji": "Shima",
        "meaning": "Pulau",
        "audio": "しま"
      }
    ],
    "kaiwa": [
      {
        "speaker": "Rin",
        "jp": "<ruby>今度<rt>こんど</rt></ruby>の<ruby>休<rt>やす</rt></ruby>み、<ruby>京都<rt>きょうと</rt></ruby>と<ruby>奈良<rt>なら</rt></ruby>へ<ruby>行<rt>い</rt></ruby>きたいです！",
        "romaji": "Kondo no yasumi, Kyouto to Nara e ikitai desu!",
        "meaning": "Liburan mendatang, saya ingin pergi ke Kyoto dan Nara!",
        "audio": "こんどのやすみ、きょうととならへいきたいです！"
      },
      {
        "speaker": "Sensei",
        "jp": "<ruby>素晴らしい<rt>すばらしい</rt></ruby>ですね！<ruby>奈良<rt>なら</rt></ruby>で<ruby>鹿<rt>しか</rt></ruby>にせんべいをあげましょう。",
        "romaji": "Subarashii desu ne! Nara de shika ni senbei o agemashou.",
        "meaning": "Bagus sekali. Mari beri makan biskuit kepada rusa di Nara.",
        "audio": "すばらしいですね！ならでしかにせんべいをあげましょう。"
      }
    ],
    "quiz": [
      {
        "q": "Distrik di kota Tokyo manakah yang paling terkenal di seluruh dunia sebagai pusat budaya anime, manga, elektronik, dan video game?",
        "options": [
          "A. Ginza",
          "B. Akihabara (秋葉原)",
          "C. Asakusa",
          "D. Roppongi"
        ],
        "answer": 1,
        "explanation": "Akihabara adalah kiblat dunia untuk budaya pop otaku, anime, dan elektronik.",
        "audio": "秋葉原はアニメやゲームの聖地です。"
      },
      {
        "q": "Perilaku unik apa yang sering dilakukan oleh kawanan rusa liar di Nara Park saat pengunjung memegang biskuit Shika-senbei?",
        "options": [
          "A. Melompat tinggi",
          "B. Membungkukkan kepala (Ojigi) untuk meminta makanan",
          "C. Menyalak keras",
          "D. Berlari menjauh"
        ],
        "answer": 1,
        "explanation": "Rusa-rusa di Nara telah beradaptasi membungkukkan badan (Ojigi) kepada turis untuk meminta biskuit.",
        "audio": "鹿にお辞儀をすると、鹿もお辞儀を返してくれます。"
      }
    ]
  },
  "16": {
    "id": 16,
    "num": 16,
    "level": "N5",
    "title": "Modul 16: Empat Musim (Shiki), Budaya Tradisional & Teknologi Unik Jepang",
    "subtitle": "Karakteristik empat musim, tradisi khas, dan budaya kehidupan harian.",
    "estMinutes": 18,
    "rewardPoints": 50,
    "nextLessonId": 1,
    "overview": [
      "Mengenal pergantian 4 musim di Jepang: Haru (semi), Natsu (panas), Aki (gugur), Fuyu (dingin).",
      "Memahami tradisi Hanami (piknik sakura) dan festival kembang api musim panas (Hanabi Matsuri).",
      "Menguasai etika sakral mandi berendam air panas Onsen: wajib cuci badan hingga bersih sebelum masuk kolam.",
      "Membedakan minuman kaleng Panas (Merah) vs Dingin (Biru) pada mesin otomatis Vending Machine."
    ],
    "sections": [
      {
        "num": 1,
        "title": "Empat Musim di Jepang (Shiki)",
        "desc": "Jepang memiliki 4 musim:\n1. 春 (Haru: Musim Semi, Maret–Mei): Bunga Sakura mekar dan tradisi Hanami (piknik di bawah sakura).\n2. 夏 (Natsu: Musim Panas, Juni–Agustus): Festival Matsuri, pakaian Yukata, dan Hanabi (kembang api).\n3. 秋 (Aki: Musim Gugur, September–November): Daun Momiji berubah merah keemasan dengan udara sejuk.\n4. 冬 (Fuyu: Musim Dingin, Desember–Februari): Salju putih (Yuki), iluminasi kota, dan menghangatkan diri dengan Kotatsu atau Onsen.",
        "dialogues": [
          {
            "jp": "<ruby>春<rt>はる</rt></ruby>になると<ruby>桜<rt>さくら</rt></ruby>の<ruby>花<rt>はな</rt></ruby>が<ruby>咲<rt>さ</rt></ruby>きます。",
            "romaji": "Haru ni naru to sakura no hana ga sakimasu.",
            "meaning": "Saat musim semi tiba, bunga Sakura bermekaran indah.",
            "audio": "はるになるとさくらのはながさきます。"
          }
        ]
      },
      {
        "num": 2,
        "title": "Gunung Fuji, Onsen & Vending Machine",
        "desc": "Simbol alam dan teknologi keseharian masyarakat Jepang:\n1. Gunung Fuji (富士山): Puncak tertinggi di Jepang (3.776 mdpl), selalu disebut 'Fujisan' (bukan Fujiyama).\n2. Etika Berendam Onsen (温泉): Wajib membasuh dan menyabuni seluruh tubuh hingga bersih di area pancuran sebelum masuk berendam ke kolam. Handuk tidak boleh dicelupkan ke air kolam.\n3. Pakaian Tradisional: Kimono (baju sutra formal berlapis) vs Yukata (baju katun tipis untuk musim panas dan ryokan).\n4. Vending Machine (自動販売機): Tombol berlabel MERAH (あたたかい / Atatakai) untuk minuman hangat/panas, sedangkan label BIRU (つめたい / Tsumetai) untuk minuman dingin segar.",
        "dialogues": [
          {
            "jp": "<ruby>赤<rt>あか</rt></ruby>いボタンは<ruby>温<rt>あたた</rt></ruby>かい<ruby>飲<rt>の</rt></ruby>み<ruby>物<rt>もの</rt></ruby>です。",
            "romaji": "Akai botan wa atatakai nomimono desu.",
            "meaning": "Tombol berlabel merah menyajikan minuman dalam keadaan hangat/panas.",
            "audio": "あかいボタンはあたたかいのみものです。"
          }
        ]
      }
    ],
    "vocabList": [
      {
        "jp": "<ruby>春<rt>はる</rt></ruby> / <ruby>夏<rt>なつ</rt></ruby> / <ruby>秋<rt>あき</rt></ruby> / <ruby>冬<rt>ふゆ</rt></ruby>",
        "romaji": "Haru / Natsu / Aki / Fuyu",
        "meaning": "Semi / Panas / Gugur / Dingin (4 Musim Shiki)",
        "audio": "はる、なつ、あき、ふゆ"
      },
      {
        "jp": "<ruby>桜<rt>さくら</rt></ruby> / <ruby>花見<rt>はなみ</rt></ruby>",
        "romaji": "Sakura / Hanami",
        "meaning": "Bunga Sakura / Piknik menikmati Sakura (Maret-April)",
        "audio": "さくら、はなみ"
      },
      {
        "jp": "<ruby>富士山<rt>ふじさん</rt></ruby> / <ruby>温泉<rt>おんせん</rt></ruby>",
        "romaji": "Fujisan / Onsen",
        "meaning": "Gunung Fuji / Pemandian Air Panas Alami",
        "audio": "ふじさん、おんせん"
      },
      {
        "jp": "<ruby>自動販売機<rt>じどうはんばいき</rt></ruby>",
        "romaji": "Jidouhanbaiki",
        "meaning": "Mesin Penjual Minuman Otomatis (Vending Machine)",
        "audio": "じどうはんばいき"
      },
      {
        "jp": "<ruby>冷<rt>つめ</rt></ruby>たい / あたたかい",
        "romaji": "Tsumetai / Atatakai",
        "meaning": "Dingin (Label Biru) / Hangat-Panas (Label Merah)",
        "audio": "つめたい、あたたかい"
      }
    ],
    "kaiwa": [
      {
        "speaker": "Rin",
        "jp": "<ruby>冬<rt>ふゆ</rt></ruby>の<ruby>日本<rt>にほん</rt></ruby>はとても<ruby>寒<rt>さむ</rt></ruby>いですね！",
        "romaji": "Fuyu no Nihon wa totemo samui desu ne!",
        "meaning": "Jepang di musim dingin sangat dingin ya!",
        "audio": "ふゆのにほんはとてもさむいですね！"
      },
      {
        "speaker": "Sensei",
        "jp": "あそこの<ruby>自動販売機<rt>じどうはんばいき</rt></ruby>で<ruby>温<rt>あたた</rt></ruby>かいコーヒーを<ruby>買<rt>か</rt></ruby>いましょう。<ruby>赤<rt>あか</rt></ruby>いボタンが「あたたかい」ですよ。",
        "romaji": "Asoko no jidouhanbaiki de atatakai koohii o kaimashou. Akai botan ga \"atatakai\" desu yo.",
        "meaning": "Ayo beli kopi hangat di vending machine sana. Tombol merah itu artinya \"hangat/panas\" lho.",
        "audio": "あそこのじどうはんばいきであたたかいコーヒーをかいましょう。あかいボタンがあたたかいですよ。"
      }
    ],
    "quiz": [
      {
        "q": "Jika kamu berkunjung ke Jepang pada bulan April untuk melihat mekarnya bunga Sakura, kamu datang pada musim apa?",
        "options": [
          "A. Natsu (Musim Panas)",
          "B. Aki (Musim Gugur)",
          "C. Fuyu (Musim Dingin)",
          "D. Haru (春: Musim Semi)"
        ],
        "answer": 3,
        "explanation": "Bunga Sakura mekar pada musim semi (Haru) sekitar akhir Maret hingga April.",
        "audio": "春になると桜の花が美しく咲きます。"
      },
      {
        "q": "Saat membeli minuman di Vending Machine Jepang pada musim dingin, bagaimana cara memilih minuman kaleng yang disajikan dalam keadaan PANAS/HANGAT?",
        "options": [
          "A. Memilih tombol berlabel Merah (あたたかい / Atatakai)",
          "B. Memilih tombol berlabel Biru (冷たい / Tsumetai)",
          "C. Semua minuman dijual dingin",
          "D. Memanaskan kaleng di atas kompor"
        ],
        "answer": 0,
        "explanation": "Label Merah (あたたかい / Atatakai) menandakan minuman disajikan hangat/panas dari dalam mesin, sedangkan label Biru (Tsumetai) untuk minuman dingin.",
        "audio": "温かい飲み物は赤いボタンを押してくださいね。"
      },
      {
        "q": "Apa aturan etika paling utama sebelum masuk berendam ke dalam kolam air panas Onsen di Jepang?",
        "options": [
          "A. Memakai sepatu",
          "B. Mencuci dan membilas seluruh tubuh hingga bersih di area pancuran sebelum masuk ke kolam",
          "C. Menuangkan sabun ke dalam kolam",
          "D. Merendam handuk di air kolam"
        ],
        "answer": 1,
        "explanation": "Setiap pengunjung wajib menyabuni dan membilas tubuh hingga bersih terlebih dahulu sebelum masuk ke kolam Onsen.",
        "audio": "温泉に入る前に、体をしっかり洗ってからお湯に入りましょう。"
      }
    ]
  },
  "17": {
    "id": 17,
    "num": 1,
    "lesson_number": 1,
    "level": "PENGANTAR",
    "title": "Jepang Sekilas: Letak Geografis, Empat Pulau & Kota Utama",
    "subtitle": "Mengenal letak kepulauan Jepang, empat pulau utama, bendera, mata uang, dan kota-kota besar.",
    "estMinutes": 15,
    "rewardPoints": 50,
    "nextLessonId": 18,
    "badge": "Wawasan Budaya",
    "badge_class": "badge-matcha",
    "accent_color": "#346848",
    "overview": [
        "Menyebutkan posisi kepulauan Jepang dan empat pulau besarnya (Honshu, Hokkaido, Kyushu, Shikoku).",
        "Mengenal lambang negara: bendera Hinomaru, mata uang Yen (¥), dan bahasa resmi Nihongo.",
        "Mengetahui Tokyo sebagai ibu kota modern serta kota-kota bersejarah penting lainnya."
    ],
    "comicPanels": [
        {
            "panel": 1,
            "img": "images/modul/m01-jepang-sekilas/modul-01-jepang-sekilas-komik-1.svg",
            "alt": "Rin memegang globe dengan wajah penasaran",
            "speaker": "Rin",
            "jp": "<ruby>日本<rt>にほん</rt></ruby>って どんな <ruby>国<rt>くに</rt></ruby>？",
            "romaji": "Nihon tte donna kuni?",
            "meaning": "Jepang itu negara seperti apa?",
            "audio": "にほんって どんな くに？"
        },
        {
            "panel": 2,
            "img": "images/modul/m01-jepang-sekilas/modul-01-jepang-sekilas-komik-2.svg",
            "alt": "Sensei menunjuk Jepang di peta",
            "speaker": "Sensei",
            "jp": "ここは <ruby>日本<rt>にほん</rt></ruby> です",
            "romaji": "Koko wa Nihon desu",
            "meaning": "Ini Jepang",
            "audio": "ここは にほん です"
        },
        {
            "panel": 3,
            "img": "images/modul/m01-jepang-sekilas/modul-01-jepang-sekilas-komik-3.svg",
            "alt": "Sensei menggambar empat pulau besar di papan tulis",
            "speaker": "Sensei",
            "jp": "<ruby>大<rt>おお</rt></ruby>きい <ruby>島<rt>しま</rt></ruby> が <ruby>四<rt>よっ</rt></ruby>つ あります",
            "romaji": "Ookii shima ga yottsu arimasu",
            "meaning": "Ada empat pulau besar",
            "audio": "おおきい しま が よっつ あります"
        },
        {
            "panel": 4,
            "img": "images/modul/m01-jepang-sekilas/modul-01-jepang-sekilas-komik-4.svg",
            "alt": "Rin senang memegang bendera kecil Jepang",
            "speaker": "Rin",
            "jp": "すごい！",
            "romaji": "Sugoi!",
            "meaning": "Hebat!",
            "audio": "すごい！"
        }
    ],
    "sections": [
        {
            "num": 1,
            "title": "Letak Geografis & Empat Pulau Besar",
            "desc": "Jepang adalah negara kepulauan yang terletak di kawasan Asia Timur, membentang di Samudra Pasifik di sebelah timur benua Asia. Dalam bahasa Jepang, negara ini disebut Nihon atau Nippon, yang secara puitis sering dijuluki 'Negeri Matahari Terbit'.\n\nMeskipun terdiri dari ribuan pulau kecil, daratan utama Jepang ditopang oleh empat pulau besar. Dari utara ke selatan, keempat pulau tersebut adalah Hokkaido di ujung utara yang bersalju, Honshu sebagai pulau terbesar dan pusat peradaban, Shikoku yang tenang, dan Kyushu di selatan yang hangat.\n\nMemahami posisi keempat pulau ini sangat membantu siswa kejuruan dalam memetakan kawasan industri manufaktur, pelabuhan logistik, dan sebaran budaya kerja di berbagai prefektur Jepang.",
            "dialogues": [
                {
                    "jp": "<ruby>日本<rt>にほん</rt></ruby>",
                    "romaji": "Nihon",
                    "meaning": "Jepang (Negara Matahari Terbit)",
                    "audio": "にほん"
                },
                {
                    "jp": "<ruby>本州<rt>ほんしゅう</rt></ruby>",
                    "romaji": "Honshuu",
                    "meaning": "Pulau Honshu (Pulau terbesar)",
                    "audio": "ほんしゅう"
                },
                {
                    "jp": "<ruby>北海道<rt>ほっかいどう</rt></ruby>",
                    "romaji": "Hokkaidou",
                    "meaning": "Pulau Hokkaido (Utara)",
                    "audio": "ほっかいどう"
                },
                {
                    "jp": "<ruby>九州<rt>きゅうしゅう</rt></ruby>",
                    "romaji": "Kyuushuu",
                    "meaning": "Pulau Kyushu (Barat daya)",
                    "audio": "きゅうしゅう"
                },
                {
                    "jp": "<ruby>四国<rt>しこく</rt></ruby>",
                    "romaji": "Shikoku",
                    "meaning": "Pulau Shikoku (Selatan Honshu)",
                    "audio": "しこく"
                }
            ]
        },
        {
            "num": 2,
            "title": "Bendera, Mata Uang & Bahasa Nasional",
            "desc": "Bendera nasional resmi Jepang bernama Nisshoki, namun lebih akrab disebut Hinomaru yang bermakna 'lingkaran matahari'. Desainnya terdiri atas piringan merah tua berlatar putih bersih, melambangkan matahari yang memancarkan energi terbit di ufuk timur.\n\nMata uang resmi yang digunakan dalam seluruh aktivitas transaksi perniagaan adalah Yen (ditulis dengan kanji 円 atau lambang internasional ¥). Nilai pecahan uang terdiri atas uang logam koin (1, 5, 10, 50, 100, 500 yen) dan uang kertas (1.000, 2.000, 5.000, hingga 10.000 yen).\n\nBahasa resmi yang digunakan adalah Nihongo. Keunikan bahasa ini terletak pada pemakaian tiga rumpun aksara sekaligus: Hiragana untuk kosakata asli dan partikel, Katakana untuk kata serapan asing, serta Kanji untuk mewakili substansi ide dan benda.",
            "dialogues": [
                {
                    "jp": "<ruby>日<rt>ひ</rt></ruby>の<ruby>丸<rt>まる</rt></ruby>",
                    "romaji": "Hinomaru",
                    "meaning": "Bendera Lingkaran Matahari Jepang",
                    "audio": "ひのまる"
                },
                {
                    "jp": "<ruby>円<rt>えん</rt></ruby>",
                    "romaji": "En (Yen)",
                    "meaning": "Mata Uang Yen Jepang (¥)",
                    "audio": "えん"
                },
                {
                    "jp": "<ruby>日本語<rt>にほんご</rt></ruby>",
                    "romaji": "Nihongo",
                    "meaning": "Bahasa Jepang",
                    "audio": "にほんご"
                }
            ]
        },
        {
            "num": 3,
            "title": "Ibu Kota & Kota-Kota Utama Jepang",
            "desc": "Ibu kota modern Jepang adalah Tokyo (東京), berlokasi di dataran Kanto, Pulau Honshu. Tokyo merupakan salah satu kota metropolitan termaju di dunia, tempat berpusatnya gedung parlemen nasional, teknologi transportasi canggih, dan pusat industri komersial global.\n\nSebelum era Meiji, ibu kota kekaisaran Jepang berada di Kyoto (京都) selama lebih dari satu milenium. Hingga hari ini, Kyoto tetap dirawat dengan bangga sebagai ibu kota kebudayaan, menyimpan ribuan kuil bersejarah, istana kekaisaran, dan distrik geisha tradisional.\n\nSelain Tokyo dan Kyoto, terdapat kota Osaka sebagai jantung perdagangan dan kuliner, Yokohama sebagai kota pelabuhan modern terpadat kedua, Nagoya sebagai sentra industri manufaktur otomotif, serta Sapporo di utara yang tersohor dengan festival saljunya.",
            "dialogues": [
                {
                    "jp": "<ruby>東京<rt>とうきょう</rt></ruby>",
                    "romaji": "Toukyou",
                    "meaning": "Tokyo (Ibu kota modern Jepang)",
                    "audio": "とうきょう"
                },
                {
                    "jp": "<ruby>京都<rt>きょうと</rt></ruby>",
                    "romaji": "Kyouto",
                    "meaning": "Kyoto (Kota bersejarah & budaya)",
                    "audio": "きょうと"
                },
                {
                    "jp": "<ruby>大阪<rt>おおさか</rt></ruby>",
                    "romaji": "Oosaka",
                    "meaning": "Osaka (Sentra kuliner & niaga)",
                    "audio": "おおさか"
                }
            ]
        }
    ],
    "vocabList": [
        {
            "jp": "<ruby>日本<rt>にほん</rt></ruby>",
            "romaji": "Nihon",
            "meaning": "Jepang (Negara)",
            "audio": "にほん"
        },
        {
            "jp": "<ruby>島<rt>しま</rt></ruby>",
            "romaji": "Shima",
            "meaning": "Pulau",
            "audio": "しま"
        },
        {
            "jp": "<ruby>国<rt>くに</rt></ruby>",
            "romaji": "Kuni",
            "meaning": "Negara",
            "audio": "くに"
        },
        {
            "jp": "<ruby>首都<rt>しゅと</rt></ruby>",
            "romaji": "Shuto",
            "meaning": "Ibu Kota",
            "audio": "しゅと"
        },
        {
            "jp": "<ruby>円<rt>えん</rt></ruby>",
            "romaji": "En",
            "meaning": "Yen (Mata Uang)",
            "audio": "えん"
        },
        {
            "jp": "<ruby>日本語<rt>にほんご</rt></ruby>",
            "romaji": "Nihongo",
            "meaning": "Bahasa Jepang",
            "audio": "にほんご"
        },
        {
            "jp": "<ruby>地図<rt>ちず</rt></ruby>",
            "romaji": "Chizu",
            "meaning": "Peta",
            "audio": "ちず"
        },
        {
            "jp": "<ruby>旗<rt>はた</rt></ruby>",
            "romaji": "Hata",
            "meaning": "Bendera",
            "audio": "はた"
        }
    ],
    "quiz": [
        {
            "q": "Pulau terbesar dan memiliki populasi terbanyak dari empat pulau utama di Jepang adalah...",
            "options": [
                "A. Hokkaido",
                "B. Honshu",
                "C. Kyushu",
                "D. Shikoku"
            ],
            "answer": 1,
            "explanation": "Honshu adalah pulau terbesar di Jepang tempat beradanya kota-kota utama seperti Tokyo, Osaka, Kyoto, dan Nagoya.",
            "audio": "ほんしゅう"
        },
        {
            "q": "Apa nama populer bendera kebangsaan Jepang yang bercirikan bulatan merah di atas dasar putih?",
            "options": [
                "A. Hinomaru",
                "B. Kimigayo",
                "C. Sakura",
                "D. Torii"
            ],
            "answer": 0,
            "explanation": "Hinomaru (lingkaran matahari) adalah sebutan populer untuk bendera nasional resmi Jepang (Nisshoki).",
            "audio": "ひのまる"
        },
        {
            "q": "Mata uang resmi yang digunakan dalam transaksi sehari-hari di Jepang adalah...",
            "options": [
                "A. Won",
                "B. Yuan",
                "C. Yen (En)",
                "D. Dollar"
            ],
            "answer": 2,
            "explanation": "Yen (simbol 円 atau ¥) adalah mata uang tunggal resmi negara Jepang.",
            "audio": "えん"
        },
        {
            "q": "Sebelum ibu kota dipindahkan ke Tokyo pada era modern, kota manakah yang menjadi ibu kota kekaisaran Jepang selama lebih dari 1000 tahun?",
            "options": [
                "A. Kyoto",
                "B. Osaka",
                "C. Hiroshima",
                "D. Fukuoka"
            ],
            "answer": 0,
            "explanation": "Kyoto adalah ibu kota kekaisaran Jepang selama lebih dari seribu tahun sebelum dipindahkan ke Tokyo.",
            "audio": "きょうと"
        },
        {
            "q": "Berapakah jumlah pulau besar utama yang membentuk wilayah daratan utama negara Jepang?",
            "options": [
                "A. Dua pulau",
                "B. Tiga pulau",
                "C. Empat pulau",
                "D. Lima pulau"
            ],
            "answer": 2,
            "explanation": "Empat pulau utama Jepang adalah Honshu, Hokkaido, Kyushu, dan Shikoku.",
            "audio": "よっつのしま"
        }
    ]
},
  "18": {
    "id": 18,
    "num": 2,
    "lesson_number": 2,
    "level": "PENGANTAR",
    "title": "Empat Musim di Jepang (Shiki): Ciri, Tradisi & Kehidupan Harian",
    "subtitle": "Menjelajahi musim semi, panas, gugur, dan dingin beserta tradisi unik masyarakat Jepang.",
    "estMinutes": 15,
    "rewardPoints": 50,
    "nextLessonId": 19,
    "badge": "Wawasan Budaya",
    "badge_class": "badge-matcha",
    "accent_color": "#B58428",
    "overview": [
        "Menyebutkan nama empat musim di Jepang (Haru, Natsu, Aki, Fuyu) dan karakteristik iklimnya.",
        "Menjelaskan tradisi kegiatan musiman seperti Hanami, festival Hanabi, Momijigari, dan Festival Salju.",
        "Mengenali variasi busana dan hidangan musiman yang dinikmati masyarakat Jepang."
    ],
    "comicPanels": [
        {
            "panel": 1,
            "img": "images/modul/m02-empat-musim/modul-02-empat-musim-komik-1.svg",
            "alt": "Rin dan Kenji piknik di bawah bunga sakura",
            "speaker": "Rin",
            "jp": "<ruby>春<rt>はる</rt></ruby> です。<ruby>桜<rt>さくら</rt></ruby> が きれい！",
            "romaji": "Haru desu. Sakura ga kirei!",
            "meaning": "Musim semi. Sakura-nya indah!",
            "audio": "はる です。さくら が きれい！"
        },
        {
            "panel": 2,
            "img": "images/modul/m02-empat-musim/modul-02-empat-musim-komik-2.svg",
            "alt": "Rin dan Kenji beryukata menonton kembang api",
            "speaker": "Kenji",
            "jp": "<ruby>夏<rt>なつ</rt></ruby> です。<ruby>花火<rt>はなび</rt></ruby>！",
            "romaji": "Natsu desu. Hanabi!",
            "meaning": "Musim panas. Kembang api!",
            "audio": "なつ です。はなび！"
        },
        {
            "panel": 3,
            "img": "images/modul/m02-empat-musim/modul-02-empat-musim-komik-3.svg",
            "alt": "Rin dan Kenji bermain dengan daun maple merah",
            "speaker": "Rin",
            "jp": "<ruby>秋<rt>あき</rt></ruby> です。<ruby>紅葉<rt>もみじ</rt></ruby> が <ruby>赤<rt>あか</rt></ruby>い",
            "romaji": "Aki desu. Momiji ga akai",
            "meaning": "Musim gugur. Daun maple merah",
            "audio": "あき です。もみじ が あかい"
        },
        {
            "panel": 4,
            "img": "images/modul/m02-empat-musim/modul-02-empat-musim-komik-4.svg",
            "alt": "Rin dan Kenji berselimut syal di dekat boneka salju",
            "speaker": "Kenji",
            "jp": "<ruby>冬<rt>ふゆ</rt></ruby> です。<ruby>寒<rt>さむ</rt></ruby>い！",
            "romaji": "Fuyu desu. Samui!",
            "meaning": "Musim dingin. Dingin!",
            "audio": "ふゆ です。さむい！"
        }
    ],
    "sections": [
        {
            "num": 1,
            "title": "Empat Musim dan Cirinya (Shiki)",
            "desc": "Jepang memiliki siklus empat musim yang sangat tegas dan teratur, yang dikenal sebagai Shiki (四季). Peralihan musim ini sangat berpengaruh terhadap kebiasaan makan, cara berpakaian, hingga kalender kegiatan sekolah dan industri di Jepang.\n\nMusim semi (Haru) berlangsung sekitar Maret hingga Mei dengan suhu hangat dan mekarnya bunga sakura. Musim panas (Natsu) berlangsung Juni hingga Agustus dengan cuaca panas, kelembapan tinggi, dan suara serangga semi di pepohonan.\n\nMusim gugur (Aki) tiba pada September hingga November membawa udara sejuk dan pemandangan daun maple memerah (koyo). Terakhir, musim dingin (Fuyu) berlangsung Desember hingga Februari dengan udara dingin beku dan curahan salju lebat di kawasan utara dan pegunungan.",
            "dialogues": [
                {
                    "jp": "<ruby>春<rt>はる</rt></ruby>",
                    "romaji": "Haru",
                    "meaning": "Musim Semi (Maret – Mei)",
                    "audio": "はる"
                },
                {
                    "jp": "<ruby>夏<rt>なつ</rt></ruby>",
                    "romaji": "Natsu",
                    "meaning": "Musim Panas (Juni – Agustus)",
                    "audio": "なつ"
                },
                {
                    "jp": "<ruby>秋<rt>あき</rt></ruby>",
                    "romaji": "Aki",
                    "meaning": "Musim Gugur (September – November)",
                    "audio": "あき"
                },
                {
                    "jp": "<ruby>冬<rt>ふゆ</rt></ruby>",
                    "romaji": "Fuyu",
                    "meaning": "Musim Dingin (Desember – Februari)",
                    "audio": "ふゆ"
                }
            ]
        },
        {
            "num": 2,
            "title": "Kegiatan Tiap Musim (Hanami, Hanabi, Momijigari, Yuki Matsuri)",
            "desc": "Setiap musim memiliki tradisi perayaan yang sangat kental. Di musim semi, tradisi Hanami (花見) menjadi ajang piknik berkumpul di bawah pepohonan sakura yang sedang mekar penuh sambil menyantap bekal bento bersama sahabat dan keluarga.\n\nPada musim panas, festival kembang api megah Hanabi (花火) digelar di berbagai tepian sungai. Warga mengenakan pakaian katun santai yukata sambil menikmati suasana matsuri dan aneka jajanan gerobak yatai.\n\nMemasuki musim gugur, masyarakat pergi bertamasya ke bukit atau taman untuk Momijigari (紅葉狩り) menikmati gradasi warna daun maple yang spektakuler. Di musim dingin, kota Sapporo di Hokkaido menggelar Yuki Matsuri (Festival Salju) kelas dunia yang memamerkan pahatan es raksasa.",
            "dialogues": [
                {
                    "jp": "<ruby>花見<rt>はなみ</rt></ruby>",
                    "romaji": "Hanami",
                    "meaning": "Piknik Menikmati Bunga Sakura",
                    "audio": "はなみ"
                },
                {
                    "jp": "<ruby>花火<rt>はなび</rt></ruby>",
                    "romaji": "Hanabi",
                    "meaning": "Kembang Api Festival Musim Panas",
                    "audio": "はなび"
                },
                {
                    "jp": "<ruby>紅葉狩り<rt>もみじがり</rt></ruby>",
                    "romaji": "Momijigari",
                    "meaning": "Wisata Menikmati Daun Musim Gugur",
                    "audio": "もみじがり"
                },
                {
                    "jp": "<ruby>雪祭り<rt>ゆきまつり</rt></ruby>",
                    "romaji": "Yuki Matsuri",
                    "meaning": "Festival Salju Musim Dingin",
                    "audio": "ゆきまつり"
                }
            ]
        },
        {
            "num": 3,
            "title": "Pakaian & Kuliner Musiman (Shun)",
            "desc": "Masyarakat Jepang sangat mengagungkan konsep Shun (旬), yaitu mengonsumsi hasil bumi yang sedang berada pada masa panen terbaiknya. Di musim semi, hidangan seperti kue beras sakura mochi dan rebung bambu muda selalu tersaji hangat.\n\nDi musim panas yang terik, orang Jepang menikmati mi dingin zaru soba, semangka segar, dan hidangan belut panggang (unagi) untuk memulihkan kebugaran tubuh. Busana santai yukata dan kaos tipis berpori menjadi pakaian andalan.\n\nPada musim gugur, hidangan ikan sanma panggang, ubi madu yakiimo, dan jamur matsutake menjadi sajian favorit. Saat musim dingin tiba, keluarga Jepang berkumpul di sekitar meja berpemanas (kotatsu) untuk menyantap hidangan sup panci panas Nabe atau oden hangat.",
            "dialogues": [
                {
                    "jp": "<ruby>浴衣<rt>ゆかた</rt></ruby>",
                    "romaji": "Yukata",
                    "meaning": "Kimono Katun Musim Panas",
                    "audio": "ゆかた"
                },
                {
                    "jp": "<ruby>鍋料理<rt>なべりょうり</rt></ruby>",
                    "romaji": "Nabe Ryouri",
                    "meaning": "Masakan Sup Panci Rebusan Hangat",
                    "audio": "なべりょうり"
                },
                {
                    "jp": "<ruby>炬燵<rt>こたつ</rt></ruby>",
                    "romaji": "Kotatsu",
                    "meaning": "Meja Rendah Berpemanas Selimut",
                    "audio": "こたつ"
                }
            ]
        }
    ],
    "vocabList": [
        {
            "jp": "<ruby>季節<rt>きせつ</rt></ruby>",
            "romaji": "Kisetsu",
            "meaning": "Musim",
            "audio": "きせつ"
        },
        {
            "jp": "<ruby>春<rt>はる</rt></ruby>",
            "romaji": "Haru",
            "meaning": "Musim Semi",
            "audio": "はる"
        },
        {
            "jp": "<ruby>夏<rt>なつ</rt></ruby>",
            "romaji": "Natsu",
            "meaning": "Musim Panas",
            "audio": "なつ"
        },
        {
            "jp": "<ruby>秋<rt>あき</rt></ruby>",
            "romaji": "Aki",
            "meaning": "Musim Gugur",
            "audio": "あき"
        },
        {
            "jp": "<ruby>冬<rt>ふゆ</rt></ruby>",
            "romaji": "Fuyu",
            "meaning": "Musim Dingin",
            "audio": "ふゆ"
        },
        {
            "jp": "<ruby>桜<rt>さくら</rt></ruby>",
            "romaji": "Sakura",
            "meaning": "Bunga Sakura",
            "audio": "さくら"
        },
        {
            "jp": "<ruby>雪<rt>ゆき</rt></ruby>",
            "romaji": "Yuki",
            "meaning": "Salju",
            "audio": "ゆき"
        },
        {
            "jp": "<ruby>暑い<rt>あつい</rt></ruby>",
            "romaji": "Atsui",
            "meaning": "Panas (Cuaca)",
            "audio": "あつい"
        },
        {
            "jp": "<ruby>寒い<rt>さむい</rt></ruby>",
            "romaji": "Samui",
            "meaning": "Dingin (Cuaca)",
            "audio": "さむい"
        }
    ],
    "quiz": [
        {
            "q": "Kegiatan piknik berkumpul di bawah pepohonan bunga sakura pada musim semi disebut...",
            "options": [
                "A. Hanabi",
                "B. Hanami",
                "C. Momijigari",
                "D. Matsuri"
            ],
            "answer": 1,
            "explanation": "Hanami (melihat bunga) adalah tradisi musim semi menikmati keindahan bunga sakura sambil piknik bersama.",
            "audio": "はなみ"
        },
        {
            "q": "Pakaian tradisional santai dari bahan katun tipis yang sering dipakai saat festival kembang api musim panas adalah...",
            "options": [
                "A. Yukata",
                "B. Haori",
                "C. Hakama",
                "D. Montsuki"
            ],
            "answer": 0,
            "explanation": "Yukata adalah kimono katun santai yang ringan dan sejuk, lazim dipakai saat festival kembang api (hanabi taikai) musim panas.",
            "audio": "ゆかた"
        },
        {
            "q": "Fenomena empat musim yang teratur dan tegas di Jepang dikenal dengan istilah...",
            "options": [
                "A. Tenki",
                "B. Kisetsu",
                "C. Shiki",
                "D. Shun"
            ],
            "answer": 2,
            "explanation": "Shiki (四季) berarti empat musim: Haru (semi), Natsu (panas), Aki (gugur), dan Fuyu (dingin).",
            "audio": "しき"
        },
        {
            "q": "Tradisi menikmati perubahan warna daun maple menjadi merah dan keemasan di musim gugur disebut...",
            "options": [
                "A. Momijigari",
                "B. Tsukimi",
                "C. Setsubun",
                "D. Tanabata"
            ],
            "answer": 0,
            "explanation": "Momijigari adalah tradisi bertamasya menikmati daun maple (momiji) yang berubah warna di musim gugur.",
            "audio": "もみじがり"
        },
        {
            "q": "Hidangan hangat berupa sup panci rebusan aneka bahan yang dinikmati bersama di musim dingin adalah...",
            "options": [
                "A. Zaru Soba",
                "B. Kakigori",
                "C. Somen",
                "D. Nabe"
            ],
            "answer": 3,
            "explanation": "Nabe (masakan panci panas) sangat populer di musim dingin untuk menghangatkan badan dan mempererat kebersamaan.",
            "audio": "なべ"
        }
    ]
},
  "19": {
    "id": 19,
    "num": 5,
    "lesson_number": 5,
    "level": "PENGANTAR",
    "title": "Etika Membungkuk (Ojigi): Tingkatan, Tata Krama & Praktik Sopan",
    "subtitle": "Menguasai tata cara membungkuk yang benar dalam budaya pergaulan dan dunia kerja Jepang.",
    "estMinutes": 15,
    "rewardPoints": 50,
    "nextLessonId": null,
    "badge": "Budaya & Etika",
    "badge_class": "badge-red",
    "accent_color": "#B33E2B",
    "overview": [
        "Memahami makna membungkuk (Ojigi) sebagai wujud rasa hormat mendalam tanpa kontak fisik.",
        "Menguasai tiga tingkatan sudut Ojigi: Eshaku (15°), Keirei (30°), dan Saikeirei (45°).",
        "Menerapkan postur tubuh yang benar serta menghindari kekeliruan umum saat membungkuk."
    ],
    "comicPanels": [
        {
            "panel": 1,
            "img": "images/modul/m05-ojigi/modul-05-ojigi-komik-1.svg",
            "alt": "Rin gugup di depan gerbang sekolah",
            "speaker": "Rin",
            "jp": "どきどき…",
            "romaji": "Dokidoki…",
            "meaning": "Deg-degan…",
            "audio": "どきどき"
        },
        {
            "panel": 2,
            "img": "images/modul/m05-ojigi/modul-05-ojigi-komik-2.svg",
            "alt": "Sensei membungkuk menyapa di gerbang sekolah",
            "speaker": "Sensei",
            "jp": "おはようございます",
            "romaji": "Ohayou gozaimasu",
            "meaning": "Selamat pagi",
            "audio": "おはようございます"
        },
        {
            "panel": 3,
            "img": "images/modul/m05-ojigi/modul-05-ojigi-komik-3.svg",
            "alt": "Rin menyodorkan tangan saat Sensei membungkuk",
            "speaker": "Rin",
            "jp": "あれ？",
            "romaji": "Are?",
            "meaning": "Eh?",
            "audio": "あれ？"
        },
        {
            "panel": 4,
            "img": "images/modul/m05-ojigi/modul-05-ojigi-komik-4.svg",
            "alt": "Rin dan Sensei sama-sama membungkuk",
            "speaker": "Rin",
            "jp": "おはようございます",
            "romaji": "Ohayou gozaimasu",
            "meaning": "Selamat pagi",
            "audio": "おはようございます"
        }
    ],
    "sections": [
        {
            "num": 1,
            "title": "Apa Itu Ojigi dan Kapan Dipakai",
            "desc": "Ojigi (お辞儀) adalah gestur membungkukkan badan dari pinggang yang menjadi inti kesopanan dan etika pergaulan masyarakat Jepang. Berbeda dengan tradisi barat yang biasa berjabat tangan, orang Jepang mengekspresikan rasa hormat dan ketulusan tanpa melakukan kontak fisik langsung.\n\nOjigi digunakan dalam hampir seluruh situasi interaksi sosial: saat menyapa di pagi hari (aisatsu), mengucapkan terima kasih mendalam (arigatou gozaimasu), memohon bantuan (onegaishimasu), hingga meminta maaf atas kesalahan (gomen nasai atau sumimasen).\n\nBagi siswa SMK dan calon tenaga kerja magang (kenshuusei), penguasaan ojigi yang luwes dan benar akan langsung mencerminkan etos kerja profesional serta disiplin tata krama industri Jepang.",
            "dialogues": [
                {
                    "jp": "<ruby>お辞儀<rt>おじぎ</rt></ruby>",
                    "romaji": "Ojigi",
                    "meaning": "Gestur Membungkuk Sopan",
                    "audio": "おじぎ"
                },
                {
                    "jp": "<ruby>挨拶<rt>あいさつ</rt></ruby>",
                    "romaji": "Aisatsu",
                    "meaning": "Salam & Sapaan Sopan",
                    "audio": "あいさつ"
                },
                {
                    "jp": "<ruby>礼儀<rt>れいぎ</rt></ruby>",
                    "romaji": "Reigi",
                    "meaning": "Tata Krama & Etika Sopan Santun",
                    "audio": "れいぎ"
                }
            ]
        },
        {
            "num": 2,
            "title": "Tiga Tingkat Ojigi (Eshaku, Keirei, Saikeirei)",
            "desc": "Dalam etika resmi Jepang, terdapat tiga tingkatan kemiringan bungkukan badan berdasarkan kedudukan sosial dan situasi komunikasi.\n\n1. Eshaku (会釈 - 15°): Bungkukan ringan sekitar 15 derajat. Digunakan saat berpapasan santai dengan teman sebaya di koridor sekolah, menyapa tetangga di jalan, atau memberi jalan kepada orang lain.\n\n2. Keirei (敬礼 - 30°): Bungkukan hormat formal sekitar 30 derajat. Ini adalah bentuk ojigi paling umum dalam dunia pendidikan dan bisnis: menyapa guru di kelas, menyambut tamu perusahaan, atau melayani pelanggan di kasir.\n\n3. Saikeirei (最敬礼 - 45°): Bungkukan sangat hormat sedalam 45 derajat (bahkan hingga 90 derajat). Digunakan saat menyampaikan permohonan maaf yang sangat mendalam atas kesalahan fatal, rasa terima kasih yang luar biasa, atau saat berdoa di depan kuil suci.",
            "dialogues": [
                {
                    "jp": "<ruby>会釈<rt>えしゃく</rt></ruby> (15°)",
                    "romaji": "Eshaku (15 derajat)",
                    "meaning": "Bungkukan Ringan (Teman / Berpapasan)",
                    "audio": "えしゃく"
                },
                {
                    "jp": "<ruby>敬礼<rt>けいれい</rt></ruby> (30°)",
                    "romaji": "Keirei (30 derajat)",
                    "meaning": "Bungkukan Formal (Guru / Atasan / Pelanggan)",
                    "audio": "けいれい"
                },
                {
                    "jp": "<ruby>最敬礼<rt>さいけいれい</rt></ruby> (45°)",
                    "romaji": "Saikeirei (45 derajat)",
                    "meaning": "Bungkukan Dalam (Permintaan Maaf Berat / Kuil)",
                    "audio": "さいけいれい"
                }
            ]
        },
        {
            "num": 3,
            "title": "Tips Praktis & Kesalahan Umum Membungkuk",
            "desc": "Cara membungkuk yang benar diawali dengan berdiri tegak, kaki merapat, dan menarik nafas ringan. Tekuk tubuh dari persendian pinggang, bukan dari leher atau bahu atas. Pastikan garis tulang belakang dan leher tetap lurus sempurna. Tahan bungkukan sekitar 1 hingga 2 detik sebelum bangkit tegak kembali secara anggun.\n\nPosisi tangan: Bagi pria, kedua lengan lurus di sisi samping paha dengan jari merapat. Bagi wanita, kedua tangan ditumpangkan secara anggun di bagian depan bawah pusar (tangan kanan di bawah ditutup tangan kiri di atas).\n\nKesalahan umum yang wajib dihindari: (1) Kubiorigi, yaitu hanya menekuk kepala/leher seperti mengangguk; (2) Mokurei, yaitu membungkuk sambil mendongakkan leher menatap mata lawan bicara (dianggap curiga atau menantang); dan (3) Berbicara sambil membungkuk sekaligus (aturan yang santun: ucapkan salam terlebih dahulu, baru bungkukkan badan).",
            "dialogues": [
                {
                    "jp": "<ruby>姿勢<rt>しせい</rt></ruby>",
                    "romaji": "Shisei",
                    "meaning": "Postur Tubuh Tegak",
                    "audio": "しせい"
                },
                {
                    "jp": "<ruby>腰<rt>こし</rt></ruby>",
                    "romaji": "Koshi",
                    "meaning": "Pinggang (Titik Tumpu Tekukan)",
                    "audio": "こし"
                }
            ]
        }
    ],
    "vocabList": [
        {
            "jp": "<ruby>お辞儀<rt>おじぎ</rt></ruby>",
            "romaji": "Ojigi",
            "meaning": "Membungkuk",
            "audio": "おじぎ"
        },
        {
            "jp": "<ruby>会釈<rt>えしゃく</rt></ruby>",
            "romaji": "Eshaku",
            "meaning": "Bungkukan 15 Derajat",
            "audio": "えしゃく"
        },
        {
            "jp": "<ruby>敬礼<rt>けいれい</rt></ruby>",
            "romaji": "Keirei",
            "meaning": "Bungkukan Hormat 30 Derajat",
            "audio": "けいれい"
        },
        {
            "jp": "<ruby>最敬礼<rt>さいけいれい</rt></ruby>",
            "romaji": "Saikeirei",
            "meaning": "Bungkukan Dalam 45 Derajat",
            "audio": "さいけいれい"
        },
        {
            "jp": "<ruby>先生<rt>せんせい</rt></ruby>",
            "romaji": "Sensei",
            "meaning": "Guru / Pengajar",
            "audio": "せんせい"
        },
        {
            "jp": "<ruby>先輩<rt>せんぱい</rt></ruby>",
            "romaji": "Senpai",
            "meaning": "Senior / Kakak Kelas",
            "audio": "せんぱい"
        },
        {
            "jp": "<ruby>後輩<rt>こうはい</rt></ruby>",
            "romaji": "Kouhai",
            "meaning": "Junior / Adik Kelas",
            "audio": "こうはい"
        },
        {
            "jp": "<ruby>丁寧<rt>ていねい</rt></ruby>",
            "romaji": "Teinei",
            "meaning": "Sopan Santun",
            "audio": "ていねい"
        }
    ],
    "quiz": [
        {
            "q": "Bungkukan badan ringan bersudut 15 derajat (Eshaku) paling tepat digunakan dalam situasi apa?",
            "options": [
                "A. Meminta maaf atas kesalahan berat",
                "B. Menyapa teman sebaya atau berpapasan di koridor",
                "C. Wawancara kerja resmi di hadapan direktur",
                "D. Ibadah khusyuk di hadapan altar kuil"
            ],
            "answer": 1,
            "explanation": "Eshaku (15 derajat) adalah bungkukan ringan untuk sapaan kasual kepada teman atau orang yang sudah akrab.",
            "audio": "えしゃく"
        },
        {
            "q": "Ketika menyapa guru di sekolah atau atasan di tempat kerja (Keirei), sudut kemiringan badan yang ideal adalah...",
            "options": [
                "A. Sekitar 5 derajat",
                "B. Sekitar 15 derajat",
                "C. Sekitar 30 derajat",
                "D. Sekitar 90 derajat"
            ],
            "answer": 2,
            "explanation": "Keirei (30 derajat) adalah bungkukan formal standar untuk menghormati guru, atasan, atau mitra kerja.",
            "audio": "けいれい"
        },
        {
            "q": "Bagian tubuh manakah yang menjadi poros tekukan saat melakukan gerakan membungkuk (ojigi) yang benar?",
            "options": [
                "A. Pinggang, dengan punggung dan leher tetap lurus",
                "B. Hanya leher dan kepala saja",
                "C. Lutut yang ditekuk ke bawah",
                "D. Punggung atas yang dibungkukkan melengkung"
            ],
            "answer": 0,
            "explanation": "Ojigi yang benar ditekuk dari persendian pinggang, menjaga tulang punggung dan leher tetap dalam satu garis lurus.",
            "audio": "こし"
        },
        {
            "q": "Mengapa membungkuk sambil tetap mendongakkan leher dan menatap tajam mata lawan bicara (Mokurei) dianggap tidak sopan di Jepang?",
            "options": [
                "A. Karena membuat leher menjadi cepat lelah",
                "B. Karena terkesan mengintimidasi dan tidak ikhlas menghormati",
                "C. Karena dilarang oleh aturan lalu lintas",
                "D. Karena bisa menjatuhkan kacamata"
            ],
            "answer": 1,
            "explanation": "Mendongak saat membungkuk (mokurei) memberi kesan curiga atau menantang. Pandangan mata seharusnya ikut tertunduk wajar.",
            "audio": "もくれい"
        },
        {
            "q": "Bungkukan badan sedalam 45 derajat (Saikeirei) umumnya ditujukan untuk situasi apa?",
            "options": [
                "A. Menyapa kasir minimarket saat membayar",
                "B. Permintaan maaf yang sangat mendalam atau penghormatan khusyuk",
                "C. Bertegur sapa saat berpapasan di jalan",
                "D. Memanggil pelayan di restoran"
            ],
            "answer": 1,
            "explanation": "Saikeirei (45 derajat) adalah tingkatan penghormatan tertinggi, dipakai untuk permohonan maaf besar atau ibadah di kuil.",
            "audio": "さいけいれい"
        }
    ]
}
};

// ====================================================
// STATE MANAJEMEN MATERI & KUIS
// ====================================================
let currentLessonId = 1;
let currentLessonQuizAnswers = {}; // { qIndex: { isCorrect, selectedOptIndex } }
let currentLessonQuizScore = 0;

let activeMateriLevel = 'all';
let materiLevelsData = [
  { code: 'pengantar', name: 'Pengantar', sub: '15 Modul Dasar Persiapan Bahasa Jepang', accent_color: '#B33E2B' },
  { code: 'n5', name: 'Pengetahuan Umum Jepang', sub: 'Fondasi, Aksara & Budaya', accent_color: '#BA5444' }
];

// Daftar Modul Katalog Utama Kurikulum Baru Starter N5 SIJapanese
const LESSON_CATALOG_DATA = [
  {
    "id": 1,
    "title": "Etika, Budaya & Kebiasaan Unik Masyarakat Jepang",
    "subtitle": "Tata krama dasar, etika membungkuk, aturan ruangan, dan norma publik Jepang.",
    "time": "15 menit",
    "level": "N5"
  },
  {
    "id": 2,
    "title": "Mengenal 3 Aksara Jepang (Hiragana, Katakana, Kanji)",
    "subtitle": "Pengenalan Hiragana, Katakana, Kanji, dan aturan penulisan dasar.",
    "time": "20 menit",
    "level": "N5"
  },
  {
    "id": 3,
    "title": "Aisatsu (Sapaan Harian, Kata Sakti & Respons Obrolan)",
    "subtitle": "Sapaan harian, etika percakapan santun, dan respons obrolan natural.",
    "time": "15 menit",
    "level": "N5"
  },
  {
    "id": 4,
    "title": "Kalimat Pengenalan Diri (Jikoshoukai) & Keluarga (Kazoku)",
    "subtitle": "Pola perkenalan diri, struktur kalimat dasar desu, dan sebutan keluarga.",
    "time": "18 menit",
    "level": "N5"
  },
  {
    "id": 5,
    "title": "Kata Tunjuk & Kehidupan Sekolah (Benda di Kelas)",
    "subtitle": "Kata tunjuk benda, lokasi, dan kosakata peralatan ruang kelas.",
    "time": "15 menit",
    "level": "N5"
  },
  {
    "id": 6,
    "title": "Keberadaan: Arimasu dan Imasu",
    "subtitle": "Konsep keberadaan benda mati dan makhluk hidup serta ketersediaan tempat.",
    "time": "15 menit",
    "level": "N5"
  },
  {
    "id": 7,
    "title": "Kata Sifat (Keiyoushi): Rasa, Harga, dan Suasana",
    "subtitle": "Kata sifat -i dan -na untuk menggambarkan sifat, rasa, dan suasana.",
    "time": "18 menit",
    "level": "N5"
  },
  {
    "id": 8,
    "title": "Kesukaan (Suki/Kirai), Hobi & Kemampuan (Dekimasu)",
    "subtitle": "Ungkapan menyatakan kesukaan, kegemaran, dan kemampuan diri.",
    "time": "15 menit",
    "level": "N5"
  },
  {
    "id": 9,
    "title": "Angka, Harga Yen, Jam & Kalender (Hari & Tanggal)",
    "subtitle": "Pola bilangan, penyebutan harga, satuan waktu, dan nama hari.",
    "time": "20 menit",
    "level": "N5"
  },
  {
    "id": 10,
    "title": "Aktivitas Harian, Kata Kerja Dasar & Fungsi Partikel",
    "subtitle": "Kata kerja dasar, partikel kalimat utama, dan bentuk waktu lampau.",
    "time": "20 menit",
    "level": "N5"
  },
  {
    "id": 11,
    "title": "Keinginan (\"Ingin\"), Ajakan (\"Ayo\") & Izin/Larangan (\"Boleh / Tidak Boleh\")",
    "subtitle": "Ungkapan keinginan, kalimat ajakan, izin, serta rambu larangan umum.",
    "time": "18 menit",
    "level": "N5"
  },
  {
    "id": 12,
    "title": "Menanyakan Arah, Posisi & Navigasi Transportasi Jepang",
    "subtitle": "Navigasi arah, transportasi umum, stasiun kereta, dan kartu perjalanan.",
    "time": "18 menit",
    "level": "N5"
  },
  {
    "id": 13,
    "title": "Survival Kuliner, Restoran & Konbini (Minimarket Jepang)",
    "subtitle": "Panduan memesan kuliner, belanja di konbini, dan membaca label bahan.",
    "time": "18 menit",
    "level": "N5"
  },
  {
    "id": 14,
    "title": "Belanja, Kendala Bahasa & Situasi Darurat",
    "subtitle": "Frasa berbelanja, penanganan kendala bahasa, dan kontak darurat.",
    "time": "18 menit",
    "level": "N5"
  },
  {
    "id": 15,
    "title": "Jelajah Kota Ikonik & Destinasi Populer Jepang",
    "subtitle": "Gambaran kota-kota utama dan ragam kebudayaan daerah di Jepang.",
    "time": "20 menit",
    "level": "N5"
  },
  {
    "id": 16,
    "title": "Empat Musim (Shiki), Budaya Tradisional & Teknologi Unik Jepang",
    "subtitle": "Karakteristik empat musim, tradisi khas, dan budaya kehidupan harian.",
    "time": "20 menit",
    "level": "N5"
  }
,
  {
    "id": 17,
    "title": "Jepang Sekilas: Letak Geografis, Empat Pulau & Kota Utama",
    "subtitle": "Mengenal letak kepulauan Jepang, empat pulau utama, bendera, mata uang, dan kota-kota besar.",
    "time": "15 menit",
    "level": "PENGANTAR"
  },
  {
    "id": 18,
    "title": "Empat Musim di Jepang (Shiki): Ciri, Tradisi & Kehidupan Harian",
    "subtitle": "Mengenal musim semi, panas, gugur, dingin serta tradisi hanami, hanabi, dan kuliner musiman.",
    "time": "15 menit",
    "level": "PENGANTAR"
  },
  {
    "id": 19,
    "title": "Etika Membungkuk (Ojigi): Tingkatan, Tata Krama & Praktik Sopan",
    "subtitle": "Mengenal eshaku, keirei, saikeirei, tata krama membungkuk, dan etika komunikasi santun di Jepang.",
    "time": "15 menit",
    "level": "PENGANTAR"
  }
];

// Inisialisasi Halaman Materi
function initMateriPage() {
  // Guard: Hanya jalankan jika elemen target materi ada di halaman atau rute materi
  const isMateriTarget = (document.body && document.body.dataset && document.body.dataset.page === 'materi')
    || document.getElementById('lesson-catalog-list')
    || document.getElementById('page-materi')
    || (typeof window !== 'undefined' && window.location && window.location.pathname.startsWith('/materi'));
  if (!isMateriTarget) {
    return;
  }

  // Bersihkan state filter lama jika pernah tersimpan di browser
  try {
    localStorage.removeItem('sijapanese_active_materi_level');
    localStorage.removeItem('sijapanese_topic_filter');
    sessionStorage.removeItem('sijapanese_active_materi_level');
    sessionStorage.removeItem('sijapanese_topic_filter');
  } catch (e) { }

  syncLevelsFromDatabase();
  syncLessonsFromDatabase();
  renderLessonCatalogList();

  // Kembalikan lesson aktif jika sebelumnya user sedang membuka modul
  try {
    const savedLesson = sessionStorage.getItem('sijapanese_active_lesson_id');
    if (savedLesson) {
      const lesId = parseInt(savedLesson, 10);
      if (lesId && (LESSON_DETAIL_DATA[lesId] || (typeof LESSON_CATALOG_DATA !== 'undefined' && LESSON_CATALOG_DATA.some(l => l.id === lesId)))) {
        openLesson(lesId);
      }
    }
  } catch (e) { }
}

function syncLevelsFromDatabase() {
  if (window.LARAVEL_LEVELS && Array.isArray(window.LARAVEL_LEVELS) && window.LARAVEL_LEVELS.length > 0) {
    applyDbLevels(window.LARAVEL_LEVELS);
    return;
  }
  if (typeof fetch === 'function') {
    fetch('/api/materi/levels')
      .then(r => r.json())
      .then(data => {
        if (data && data.success && data.levels && data.levels.length > 0) {
          applyDbLevels(data.levels);
          renderMateriLevelPills();
          renderLessonCatalogList();
        }
      })
      .catch(() => { });
  }
}

function applyDbLevels(dbLevels) {
  const list = Array.isArray(dbLevels) ? dbLevels : Object.values(dbLevels);
  if (!list || list.length === 0) return;
  const activeLevels = list.filter(l => l.is_active === true || l.is_active === 1 || l.is_active === '1');
  if (activeLevels.length === 0) {
    materiLevelsData = [
      { code: 'n5', name: 'Pengetahuan Umum Jepang', sub: 'Fondasi, Aksara & Budaya', accent_color: '#BA5444' }
    ];
    return;
  }
  const mapped = activeLevels.map(l => ({
    code: (l.code || '').toLowerCase(),
    name: l.name || (l.code === 'n5' ? 'Pengetahuan Umum Jepang' : (l.code || '').toUpperCase()),
    sub: l.sub || '',
    accent_color: l.accent_color || '#BA5444'
  }));
  if (mapped.length > 1 && !mapped.some(l => l.code === 'all')) {
    mapped.push({ code: 'all', name: 'Semua Level', sub: 'Seluruh Kurikulum', accent_color: '#2D2520' });
  }
  materiLevelsData = mapped;
}

function getLevelLessonCount(code) {
  if (code === 'all') return LESSON_CATALOG_DATA.length;
  return LESSON_CATALOG_DATA.filter(l => (l.level || 'n5').toLowerCase() === code.toLowerCase()).length;
}

function renderMateriLevelPills() {
  // Deprecated/removed: baris filter level telah dihapus dari antarmuka materi
  const container = document.getElementById('materi-level-pills-bar');
  if (container) {
    container.innerHTML = '';
  }
}

function selectLevelTab(code) {
  // Safe no-op agar kompatibel jika ada pemanggilan kode/route lama
  activeMateriLevel = 'all';
}
window.selectLevelTab = selectLevelTab;
window.renderMateriLevelPills = renderMateriLevelPills;

function continueNextLesson() {
  const nextCard = document.querySelector('.materi-lesson-card.status-is-next');
  if (nextCard && nextCard.id) {
    const id = parseInt(nextCard.id.replace('lesson-card-', ''), 10);
    if (id) {
      openLesson(id);
      return;
    }
  }
  openLesson(17);
}
window.continueNextLesson = continueNextLesson;

function syncLessonsFromDatabase() {
  if (window.LARAVEL_LESSONS) {
    applyDbLessons(window.LARAVEL_LESSONS);
    return;
  }
  if (typeof fetch === 'function') {
    fetch('/api/materi/lessons/n5')
      .then(r => r.json())
      .then(data => {
        if (data && data.success && data.lessons) {
          applyDbLessons(data.lessons);
          renderMateriLevelPills();
          renderLessonCatalogList();
        }
      })
      .catch(() => { });
  }
}

function applyDbLessons(dbLessons) {
  const list = Array.isArray(dbLessons) ? dbLessons : Object.values(dbLessons);
  if (!list.length) return;
  LESSON_CATALOG_DATA.length = 0;
  list.forEach(dbLes => {
    if (!dbLes || !dbLes.id) return;
    const lesId = Number(dbLes.id);
    const lvlCode = dbLes.level ? (dbLes.level.code || 'n5') : 'n5';
    if (LESSON_DETAIL_DATA[lesId]) {
      LESSON_DETAIL_DATA[lesId].comic_image = dbLes.comic_image;
      LESSON_DETAIL_DATA[lesId].audio_text = dbLes.audio_text;
      LESSON_DETAIL_DATA[lesId].audio_label = dbLes.audio_label;
      LESSON_DETAIL_DATA[lesId].completion_summary = dbLes.completion_summary || '';
      if (dbLes.title) LESSON_DETAIL_DATA[lesId].title = dbLes.title;
      if (dbLes.subtitle) LESSON_DETAIL_DATA[lesId].subtitle = dbLes.subtitle;
      LESSON_DETAIL_DATA[lesId].level = lvlCode.toUpperCase();
    } else {
      LESSON_DETAIL_DATA[lesId] = {
        id: lesId,
        title: dbLes.title,
        subtitle: dbLes.subtitle,
        comic_image: dbLes.comic_image,
        audio_text: dbLes.audio_text,
        audio_label: dbLes.audio_label,
        completion_summary: dbLes.completion_summary || '',
        level: lvlCode.toUpperCase(),
        overview: [],
        sections: []
      };
    }
    LESSON_CATALOG_DATA.push({
      id: lesId,
      title: dbLes.title,
      subtitle: dbLes.subtitle || '',
      time: (dbLes.est_minutes || 10) + ' menit',
      level: lvlCode.toUpperCase()
    });
  });
}

function filterMateriCatalog(cat, btn) {
  renderLessonCatalogList();
}
window.filterMateriCatalog = filterMateriCatalog;



window.toggleTopicAccordion = function(topicNum) {
  const grp = document.getElementById('topic-group-' + topicNum);
  const btn = document.getElementById('topic-btn-' + topicNum);
  if (!grp || !btn) return;
  const isCollapsed = grp.classList.toggle('is-collapsed');
  btn.setAttribute('aria-expanded', isCollapsed ? 'false' : 'true');
};

let currentTopicFilter = 'all';
window.filterMateriByTopic = function(topicNum) {
  // Deprecated: seluruh topik kini selalu tampil dalam satu daftar kontinu
  currentTopicFilter = 'all';
};

window.resetMateriFilter = function() {
  currentTopicFilter = 'all';
};

// Compatibility shim
window.filterMateriByStatus = function() {
  currentTopicFilter = 'all';
};

function renderLessonCatalogList() {
  const container = document.getElementById('materi-lesson-items');
  if (!container) return;

  let completedLessons = [];
  try {
    const raw = localStorage.getItem('sijapanese_completed_lessons');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) completedLessons = parsed;
    }
  } catch (e) {
    completedLessons = [];
  }

  const TOPIC_CONFIG = [
    { num: 1, title: 'Fondasi Bahasa & Budaya Jepang', sub: 'Pelajaran 1 – 3', lessonIds: [1, 2, 3] },
    { num: 2, title: 'Perkenalan Diri & Lingkungan Belajar', sub: 'Pelajaran 4 – 6', lessonIds: [4, 5, 6] },
    { num: 3, title: 'Karakter, Minat & Satuan Waktu', sub: 'Pelajaran 7 – 9', lessonIds: [7, 8, 9] },
    { num: 4, title: 'Aktivitas Harian & Navigasi Praktis', sub: 'Pelajaran 10 – 12', lessonIds: [10, 11, 12] },
    { num: 5, title: 'Eksplorasi Kehidupan & Budaya Jepang', sub: 'Pelajaran 13 – 16', lessonIds: [13, 14, 15, 16] },
    { num: 6, title: 'Tingkat Lanjutan: Geografi & Etika Budaya', sub: 'Pelajaran 17 – 19', lessonIds: [17, 18, 19] }
  ];
  const KANJI_MAP = { 1: '一', 2: '二', 3: '三', 4: '四', 5: '五', 6: '六' };

  // Susun seluruh pelajaran terurut sesuai urutan topik (Topik 6: 17-19, Topik 1-5: 1-16)
  const orderedLessons = [];
  TOPIC_CONFIG.forEach(topic => {
    topic.lessonIds.forEach(id => {
      const found = LESSON_CATALOG_DATA.find(l => l.id === id);
      if (found) orderedLessons.push(found);
    });
  });
  // Pastikan tidak ada pelajaran yatim jika ada modul tambahan dari backend
  LESSON_CATALOG_DATA.forEach(l => {
    if (!orderedLessons.some(ol => ol.id === l.id)) {
      orderedLessons.push(l);
    }
  });

  const totalLessonsCount = orderedLessons.length;
  const completedCount = orderedLessons.filter(l => completedLessons.includes(l.id)).length;

  // Prioritaskan modul terakhir yang dibuka (baik sudah selesai maupun belum)
  let lastVisitedId = null;
  try {
    lastVisitedId = parseInt(localStorage.getItem('sijapanese_last_visited_lesson'), 10);
  } catch (e) { }

  let currentNextLesson = null;
  if (lastVisitedId) {
    currentNextLesson = orderedLessons.find(l => l.id === lastVisitedId);
  }
  if (!currentNextLesson) {
    currentNextLesson = orderedLessons.find(l => !completedLessons.includes(l.id));
  }
  if (!currentNextLesson && orderedLessons.length > 0) {
    currentNextLesson = orderedLessons[0];
  }
  const currentLessonId = currentNextLesson ? currentNextLesson.id : null;

  // 1. Update Progress Overview Hero Panel
  const progHero = document.getElementById('materi-progress-hero');
  const progHeadline = document.getElementById('materi-progress-headline');
  const progSubline = document.getElementById('materi-progress-subline');
  const progActionWrap = document.getElementById('materi-progress-action-wrap');
  const progScope = document.getElementById('materi-progress-scope');

  const headlineText = `${completedCount} dari ${totalLessonsCount} pelajaran selesai`;
  if (progHero) {
    progHero.setAttribute('aria-label', headlineText);
  }
  if (progHeadline) {
    progHeadline.textContent = headlineText;
  }
  if (progScope) {
    progScope.textContent = `${TOPIC_CONFIG.length} topik · ${totalLessonsCount} pelajaran`;
  }
  if (progSubline) {
    if (currentNextLesson) {
      const nextNum = currentNextLesson.lesson_number || currentNextLesson.num || currentNextLesson.id;
      progSubline.textContent = `Berikutnya: Pelajaran ${nextNum} · ${currentNextLesson.title}`;
    } else {
      progSubline.textContent = 'Semua pelajaran telah diselesaikan dengan baik!';
    }
  }

  // Update status segmen jalur belajar
  orderedLessons.forEach(les => {
    const seg = document.getElementById('track-segment-' + les.id);
    if (!seg) return;
    const isDone = completedLessons.includes(les.id);
    const isNext = (currentNextLesson && les.id === currentNextLesson.id);

    seg.classList.remove('status-is-done', 'status-is-next', 'status-is-pending');
    if (isDone) {
      seg.classList.add('status-is-done');
    } else if (isNext) {
      seg.classList.add('status-is-next');
    } else {
      seg.classList.add('status-is-pending');
    }
  });

  if (progActionWrap) {
    if (currentNextLesson) {
      const nextNum = currentNextLesson.lesson_number || currentNextLesson.num || currentNextLesson.id;
      const heroBtnText = (completedCount === 0 && !lastVisitedId) ? `Mulai Pelajaran ${nextNum}` : `Lanjutkan Pelajaran ${nextNum}`;
      progActionWrap.innerHTML = `<button type="button" class="materi-hero-action-btn" id="materi-hero-action-btn" onclick="openLesson(${currentNextLesson.id})"><span>${heroBtnText}</span></button>`;
    } else {
      progActionWrap.innerHTML = `<span class="badge-all-done"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg> Semua pelajaran selesai</span>`;
    }
  }

  // 2. Hydrate Existing SSR Topic Groups and Cards
  const existingCards = container.querySelectorAll('.materi-lesson-card');
  if (existingCards.length > 0) {
    TOPIC_CONFIG.forEach((topic, idx) => {
      const tLessons = orderedLessons.filter(l => topic.lessonIds.includes(l.id));
      const tDone = tLessons.filter(l => completedLessons.includes(l.id)).length;
      const tStat = document.getElementById('topic-stat-' + topic.num);
      const tFill = document.getElementById('topic-mini-fill-' + topic.num);
      const grp = document.getElementById('topic-group-' + topic.num);
      const btn = document.getElementById('topic-btn-' + topic.num);

      if (tStat) tStat.textContent = `${tDone} dari ${tLessons.length} selesai`;
      if (tFill && tLessons.length > 0) tFill.style.width = Math.round((tDone / tLessons.length) * 100) + '%';

      if (grp && btn) {
        grp.style.display = '';
        const containsNext = currentNextLesson && topic.lessonIds.includes(currentNextLesson.id);
        const shouldBeOpen = Boolean(containsNext || (!currentNextLesson && idx === 0));
        grp.classList.toggle('is-collapsed', !shouldBeOpen);
        btn.setAttribute('aria-expanded', shouldBeOpen ? 'true' : 'false');
      }
    });

    orderedLessons.forEach(les => {
      const card = document.getElementById('lesson-card-' + les.id);
      if (!card) return;
      const isDone = completedLessons.includes(les.id);
      const isCurrent = (les.id === currentLessonId);
      const lesNum = les.lesson_number || les.num || les.id;
      const timeStr = escapeHtml(les.time || '15 menit');

      card.classList.remove('status-is-done', 'status-is-next', 'status-is-pending');
      card.removeAttribute('aria-current');
      if (isDone) {
        card.classList.add('status-is-done');
        card.setAttribute('aria-label', `Pelajaran ${lesNum}, selesai, ${timeStr}: ${escapeHtml(les.title)}`);
      } else if (isCurrent) {
        card.classList.add('status-is-next');
        card.setAttribute('aria-current', 'step');
        card.setAttribute('aria-label', `Pelajaran ${lesNum}, berikutnya, ${timeStr}: ${escapeHtml(les.title)}`);
      } else {
        card.classList.add('status-is-pending');
        card.setAttribute('aria-label', `Pelajaran ${lesNum}, belum selesai, ${timeStr}: ${escapeHtml(les.title)}`);
      }

      const node = document.getElementById('lesson-node-' + les.id);
      if (node) {
        if (isDone) {
          node.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';
        } else {
          node.textContent = String(lesNum).padStart(2, '0');
        }
      }

      const metaStatus = document.getElementById('lesson-meta-status-' + les.id);
      if (metaStatus) {
        if (isDone) {
          metaStatus.innerHTML = '';
        } else {
          metaStatus.innerHTML = '';
        }
      }

      const actionCol = document.getElementById('lesson-action-col-' + les.id);
      if (actionCol) {
        if (isCurrent) {
          const ctaText = completedCount === 0 ? 'Mulai' : 'Lanjutkan';
          actionCol.innerHTML = `<span class="cta-next-btn-44"><span>${ctaText}</span><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></span>`;
        } else {
          actionCol.innerHTML = '<span class="card-chevron-btn" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg></span>';
        }
      }
    });

    return;
  }

  // 3. Fallback Dynamic Rendering jika SSR tidak ada
  const fragment = document.createDocumentFragment();

  TOPIC_CONFIG.forEach((topic, idx) => {
    const tLessons = orderedLessons.filter(l => topic.lessonIds.includes(l.id));
    if (tLessons.length === 0) return;

    const hueIdx = (topic.num - 1) % 4;
    const kanji = KANJI_MAP[topic.num] || topic.num;
    const tDone = tLessons.filter(l => completedLessons.includes(l.id)).length;
    const pct = Math.round((tDone / tLessons.length) * 100);
    const containsNext = currentNextLesson && topic.lessonIds.includes(currentNextLesson.id);
    const shouldBeOpen = Boolean(containsNext || (!currentNextLesson && idx === 0));

    const groupDiv = document.createElement('div');
    groupDiv.className = `materi-topic-group topic-hue-${hueIdx}` + (!shouldBeOpen ? ' is-collapsed' : '');
    groupDiv.id = 'topic-group-' + topic.num;
    groupDiv.setAttribute('data-topic-num', topic.num);

    let cardsHtml = '';
    tLessons.forEach(les => {
      const lesNum = les.lesson_number || les.num || les.id;
      const isDone = completedLessons.includes(les.id);
      const isCurrent = (les.id === currentLessonId);
      const statusClass = isDone ? 'status-is-done' : (isCurrent ? 'status-is-next' : 'status-is-pending');
      const timeStr = escapeHtml(les.time || '15 menit');

      cardsHtml += `
        <a href="javascript:void(0)" class="materi-lesson-card ${statusClass}" id="lesson-card-${les.id}" onclick="openLesson(${les.id})" role="button" aria-label="Pelajaran ${lesNum}, ${isDone ? 'selesai' : (isCurrent ? 'berikutnya' : 'belum selesai')}, ${timeStr}: ${escapeHtml(les.title)}">
          <div class="materi-card-badge-col">
            <div class="materi-num-badge" id="lesson-node-${les.id}">
              ${isDone
                ? '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>'
                : String(lesNum).padStart(2, '0')
              }
            </div>
          </div>

          <div class="materi-card-body-col">
            <div class="materi-card-meta-line" id="lesson-meta-${les.id}">
              <span class="materi-kicker">Pelajaran ${lesNum}</span>
              <span class="meta-dot">·</span>
              <span class="materi-time-chip">
                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                <span>${timeStr}</span>
              </span>
              <span class="materi-meta-status" id="lesson-meta-status-${les.id}">
                
              </span>
            </div>

            <h4 class="materi-lesson-title">${escapeHtml(les.title)}</h4>

            <div class="materi-cando-row">
              <span class="materi-cando-tag">Can-do</span>
              <p class="materi-cando-desc">${escapeHtml(les.subtitle || '')}</p>
            </div>
          </div>

          <div class="materi-card-action-col" id="lesson-action-col-${les.id}">
            ${isCurrent
              ? `<span class="cta-next-btn-44"><span>${completedCount === 0 ? 'Mulai' : 'Lanjutkan'}</span><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></span>`
              : '<span class="card-chevron-btn" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg></span>'
            }
          </div>
        </a>
      `;
    });

    groupDiv.innerHTML = `
      <button type="button" class="materi-topic-accordion-btn" id="topic-btn-${topic.num}" aria-expanded="${shouldBeOpen ? 'true' : 'false'}" aria-controls="topic-content-${topic.num}" onclick="toggleTopicAccordion(${topic.num})">
        <div class="topic-kanji-badge" aria-hidden="true">${kanji}</div>
        <div class="topic-info-block">
          <h3 class="topic-serif-title">${escapeHtml(topic.title)}</h3>
          <div class="topic-sub-row">
            <span class="topic-stat-text" id="topic-stat-${topic.num}">${tDone} dari ${tLessons.length} selesai</span>
            <div class="topic-mini-progress">
              <div class="topic-mini-fill" id="topic-mini-fill-${topic.num}" style="width: ${pct}%;"></div>
            </div>
          </div>
        </div>
        <div class="topic-accordion-arrow" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
      </button>

      <div class="materi-topic-drawer" id="topic-content-${topic.num}" role="region" aria-labelledby="topic-btn-${topic.num}">
        <div class="materi-topic-grid">
          ${cardsHtml}
        </div>
      </div>
    `;
    fragment.appendChild(groupDiv);
  });

  container.innerHTML = '';
  container.appendChild(fragment);
}


function renderRubyHtml(text) {
  if (text === null || text === undefined) return '';
  const str = String(text);
  if (!str.includes('<ruby>') && !str.includes('<ruby ') && !str.includes('</ruby>')) {
    return escapeHtml(str);
  }
  // Sanitize: allow ruby, rt, rp, span, strong, b, br, class
  return str.replace(/<(?!\/?(ruby|rt|rp|span|strong|b|br)(?=>|\s[^>]*>))[^>]+>/gi, '');
}

function stripRubyForAudio(text) {
  if (!text) return '';
  return String(text).replace(/<rt>.*?<\/rt>/gi, '').replace(/<[^>]+>/g, '').trim();
}

function formatSectionDesc(desc) {
  if (!desc) return '';

  // Detect numbered items like "1. ", "2. ", etc.
  const regex = /(\d+)\.\s+([^]+?)(?=(?:\s+\d+\.|$))/g;
  const matches = [...desc.matchAll(regex)];

  const firstMatchIndex = desc.search(/\d+\.\s+/);
  let intro = '';
  if (firstMatchIndex > 0) {
    intro = desc.substring(0, firstMatchIndex).trim();
  } else if (matches.length === 0) {
    const paragraphs = desc.split(/\n+/).map(p => p.trim()).filter(Boolean);
    if (paragraphs.length > 1) {
      return paragraphs.map(p => `<p class="section-intro-text">${renderRubyHtml(p)}</p>`).join('');
    }
    return `<p class="section-intro-text">${renderRubyHtml(desc)}</p>`;
  }

  let html = '';
  if (intro) {
    html += `<p class="section-intro-text">${renderRubyHtml(intro)}</p>`;
  }

  html += `<div class="section-concept-grid">`;
  matches.forEach(m => {
    const num = m[1];
    let body = m[2].trim();

    let title = '';
    const colonIdx = body.indexOf(':');
    if (colonIdx > 0 && colonIdx < 60) {
      title = body.substring(0, colonIdx).trim();
      body = body.substring(colonIdx + 1).trim();
    }

    html += `
      <div class="concept-point-card">
        <div class="concept-point-badge">${num}</div>
        <div class="concept-point-content">
          ${title ? `<div class="concept-point-title">${renderRubyHtml(title)}</div>` : ''}
          <div>${renderRubyHtml(body)}</div>
        </div>
      </div>
    `;
  });
  html += `</div>`;

  return html;
}

function getLessonSteps(lesson) {
  const steps = [
    { id: 'mulai', name: 'Mulai', label: 'Langkah 1 • Mulai' },
    { id: 'komik', name: 'Komik', label: 'Langkah 2 • Dialog Kasus' }
  ];

  const cleanShortName = (txt) => {
    if (!txt) return 'Materi';
    let clean = txt.replace(/^Sub\s+[\d\.\s&]+:\s*/i, '').trim();
    clean = clean.split(/[:(—–]/)[0].trim() || clean;
    clean = clean.replace(/^(Mengenal|Memahami|Pelajari|Belajar|Aturan|Pola)\s+/i, '').trim();
    const words = clean.split(/\s+/);
    if (words.length > 3) {
      clean = words.slice(0, 3).join(' ');
    }
    return clean || 'Materi';
  };

  const cleanSectionLabel = (txt) => {
    if (!txt) return 'Materi';
    return txt.replace(/^Sub\s+[\d\.\s&]+:\s*/i, '').trim();
  };

  (lesson.sections || []).forEach((sec, idx) => {
    const stepNum = steps.length + 1;
    steps.push({
      id: `section_${idx}`,
      sectionIndex: idx,
      name: cleanShortName(sec.title),
      label: `Langkah ${stepNum} • ${cleanSectionLabel(sec.title)}`
    });
  });

  const nextStepNum1 = steps.length + 1;
  steps.push({ id: 'latihan', name: 'Kosakata', label: `Langkah ${nextStepNum1} • Latihan Kosakata` });

  const nextStepNum2 = steps.length + 1;
  steps.push({ id: 'kuis', name: 'Kuis', label: `Langkah ${nextStepNum2} • Kuis Evaluasi` });

  const nextStepNum3 = steps.length + 1;
  steps.push({ id: 'tambahan', name: 'Budaya', label: `Langkah ${nextStepNum3} • Wawasan Budaya` });

  const modInfo = getLessonModuleInfo(lesson.id);
  if (modInfo.isModuleEnd) {
    const nextStepNum4 = steps.length + 1;
    steps.push({ id: 'selesai', name: 'Selesai', label: `Langkah ${nextStepNum4} • Selesai Modul` });
  }

  return steps;
}

const MODULE_TOPIC_CONFIG = [
  { num: 1, title: 'Fondasi Bahasa & Budaya Jepang', lessonIds: [1, 2, 3] },
  { num: 2, title: 'Perkenalan Diri & Lingkungan Belajar', lessonIds: [4, 5, 6] },
  { num: 3, title: 'Karakter, Minat & Satuan Waktu', lessonIds: [7, 8, 9] },
  { num: 4, title: 'Aktivitas Harian & Navigasi Praktis', lessonIds: [10, 11, 12] },
  { num: 5, title: 'Eksplorasi Kehidupan & Budaya Jepang', lessonIds: [13, 14, 15, 16] },
  { num: 6, title: 'Tingkat Lanjutan: Geografi & Etika Budaya', lessonIds: [17, 18, 19] }
];

function getLessonModuleInfo(lessonId) {
  const idNum = Number(lessonId);
  const found = MODULE_TOPIC_CONFIG.find(t => t.lessonIds.includes(idNum));
  if (found) {
    const lastId = found.lessonIds[found.lessonIds.length - 1];
    return {
      topic: found,
      isModuleEnd: idNum === lastId
    };
  }
  return {
    topic: { num: null, title: (LESSON_DETAIL_DATA[idNum] && LESSON_DETAIL_DATA[idNum].title) || 'Modul Tambahan', lessonIds: [idNum] },
    isModuleEnd: true
  };
}

let currentLessonStepIndex = 0;

// Buka Pelajaran Tertentu
let savedCatalogScrollY = 0;

function openLesson(lessonId, initialStep = null) {
  const idNum = parseInt(lessonId, 10) || 1;
  const lesson = LESSON_DETAIL_DATA[idNum] || LESSON_DETAIL_DATA[1];
  currentLessonId = lesson.id;
  currentLessonQuizAnswers = {};
  if (typeof syncPageNav === 'function') {
    syncPageNav(
      'materi',
      `<a href="/materi" class="sij-crumb-link" onclick="event.preventDefault();closeLessonToCatalog();">Materi</a> <span class="sij-crumb-sep" aria-hidden="true">/</span> <span class="sij-crumb-current" aria-current="page">Pelajaran ${lesson.id}</span>`
    );
  }
  currentLessonQuizScore = 0;

  // Ambil step sesi terakhir jika user paksa keluar di tengah modul
  let startStepIdx = 0;
  if (initialStep !== null && initialStep !== undefined) {
    startStepIdx = parseInt(initialStep, 10) || 0;
  } else {
    try {
      const savedStep = localStorage.getItem('sijapanese_last_visited_step_' + lesson.id);
      if (savedStep !== null && savedStep !== undefined) {
        startStepIdx = parseInt(savedStep, 10) || 0;
      }
    } catch (e) { }
  }
  currentLessonStepIndex = startStepIdx;

  try {
    sessionStorage.setItem('sijapanese_active_lesson_id', String(lesson.id));
    localStorage.setItem('sijapanese_last_visited_lesson', String(lesson.id));
  } catch (e) { }

  // Simpan posisi scroll katalog sebelum masuk modul
  savedCatalogScrollY = window.scrollY || window.pageYOffset || 0;

  // Alihkan tampilan ke view detail pelajaran
  const catalogView = document.getElementById('materi-catalog-view');
  const lessonView = document.getElementById('materi-lesson-view');
  if (catalogView) {
    catalogView.classList.add('hidden');
    catalogView.hidden = true;
    catalogView.setAttribute('hidden', '');
  }
  if (lessonView) {
    lessonView.hidden = false;
    lessonView.removeAttribute('hidden');
    lessonView.classList.add('active');
  }

  // Sembunyikan bottom nav global saat masuk detail pelajaran agar fokus & tidak bentrok
  const bottomNavEl = document.querySelector('.mobile-bottom-nav, #bottom-nav');
  if (bottomNavEl) {
    bottomNavEl.style.display = 'none';
  }

  // Update URL history state untuk browser back
  try {
    if (!window.location.hash.includes('lesson-' + lesson.id)) {
      history.pushState({ sijapanese_view: 'lesson', lessonId: lesson.id }, '', window.location.pathname + '#lesson-' + lesson.id);
    }
  } catch (e) { }

  // Update top title text
  const titleEl = document.getElementById('lesson-top-title-text');
  if (titleEl) {
    const num = lesson.lesson_number || lesson.num || lesson.id || 1;
    titleEl.innerHTML = `<span class="lesson-chapter-label">Pelajaran ${num}</span>`;
  }

  // Render tab stepper navigation & buka langkah sesi terakhir
  renderLessonStepperTabs(lesson);
  goToLessonStep(currentLessonStepIndex || 0);
  window.scrollTo({ top: 0, behavior: 'instant' });
}

// Tutup Pelajaran dan Kembali ke Katalog
function closeLessonToCatalog(pushHistory = true) {
  if (typeof syncPageNav === 'function') syncPageNav('materi');
  const catalogView = document.getElementById('materi-catalog-view');
  const lessonView = document.getElementById('materi-lesson-view');
  if (lessonView) {
    lessonView.classList.remove('active');
    lessonView.hidden = true;
    lessonView.setAttribute('hidden', '');
  }
  if (catalogView) {
    catalogView.classList.remove('hidden');
    catalogView.hidden = false;
    catalogView.removeAttribute('hidden');
  }

  // Tampilkan kembali bottom nav global
  const bottomNavEl = document.querySelector('.mobile-bottom-nav, #bottom-nav');
  if (bottomNavEl) {
    bottomNavEl.style.display = '';
  }

  try {
    sessionStorage.removeItem('sijapanese_active_lesson_id');
  } catch (e) { }

  if (pushHistory && window.location.hash.includes('lesson-')) {
    try {
      history.pushState({ sijapanese_view: 'catalog' }, '', window.location.pathname);
    } catch (e) { }
  }

  renderLessonCatalogList();
  // Kembalikan posisi scroll pengguna ke titik sebelum membuka pelajaran
  window.scrollTo({ top: savedCatalogScrollY, behavior: 'instant' });
}

// Popstate listener untuk navigasi browser back/forward
if (typeof window !== 'undefined' && !window.__sijapanese_materi_popstate_attached) {
  window.__sijapanese_materi_popstate_attached = true;
  window.addEventListener('popstate', function() {
    const lessonView = document.getElementById('materi-lesson-view');
    if (lessonView && (lessonView.classList.contains('active') || !lessonView.hidden)) {
      if (!window.location.hash.includes('lesson-')) {
        closeLessonToCatalog(false);
      }
    }
  });
}

// Render Bilah Tab Stepper Horizontal (Gaya Nihongo to Japan)
function renderLessonStepperTabs(lesson) {
  const tabsContainer = document.getElementById('nihongo-stepper-tabs');
  if (!tabsContainer) return;

  const steps = getLessonSteps(lesson);

  tabsContainer.innerHTML = steps.map((step, idx) => {
    const isDone = idx < currentLessonStepIndex;
    const isActive = idx === currentLessonStepIndex;
    const nodeHtml = isDone
      ? '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>'
      : (idx + 1);
    return `
      <button type="button" class="nihongo-step-tab-btn ${isActive ? 'active' : ''} ${isDone ? 'is-done' : ''}" id="nihongo-step-btn-${idx}" onclick="goToLessonStep(${idx})" aria-current="${isActive ? 'step' : 'false'}">
        <span class="step-node">${nodeHtml}</span>
        <span class="step-label">${escapeHtml(step.name)}</span>
      </button>
    `;
  }).join('');
}

// Berpindah Antar Langkah Pembelajaran
function goToLessonStep(stepIndex) {
  const lesson = LESSON_DETAIL_DATA[currentLessonId] || LESSON_DETAIL_DATA[1];
  const steps = getLessonSteps(lesson);

  if (stepIndex < 0) stepIndex = 0;
  if (stepIndex >= steps.length) stepIndex = steps.length - 1;

  currentLessonStepIndex = stepIndex;
  const stepDef = steps[stepIndex];
  try {
    sessionStorage.setItem('sijapanese_active_step', String(stepIndex));
    localStorage.setItem('sijapanese_last_visited_step_' + lesson.id, String(stepIndex));
  } catch (e) { }

  // Update tab aktif & status selesai
  steps.forEach((_, idx) => {
    const btn = document.getElementById(`nihongo-step-btn-${idx}`);
    if (btn) {
      const isDone = idx < currentLessonStepIndex;
      const isActive = idx === currentLessonStepIndex;
      btn.classList.toggle('active', isActive);
      btn.classList.toggle('is-done', isDone);
      btn.setAttribute('aria-current', isActive ? 'step' : 'false');
      const nodeEl = btn.querySelector('.step-node');
      if (nodeEl) {
        nodeEl.innerHTML = isDone
          ? '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>'
          : String(idx + 1);
      }
      if (isActive) {
        btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
  });

  // Render konten langkah terpilih
  const bodyContainer = document.getElementById('lesson-active-step-container');
  if (!bodyContainer) return;

  let stepContentHtml = '';

  switch (stepDef.id) {
    case 'mulai':
      stepContentHtml = renderStepMulai(lesson);
      break;
    case 'komik':
      stepContentHtml = renderStepKomik(lesson);
      break;
    case 'latihan':
      stepContentHtml = renderStepLatihan(lesson);
      break;
    case 'kuis':
      stepContentHtml = renderStepKuis(lesson);
      break;
    case 'tambahan':
      stepContentHtml = renderStepTambahan(lesson);
      break;
    case 'selesai':
      stepContentHtml = renderStepSelesai(lesson);
      break;
    default:
      if (stepDef.id && stepDef.id.startsWith('section_')) {
        const sec = (lesson.sections || [])[stepDef.sectionIndex];
        stepContentHtml = renderLessonSectionStep(lesson, sec, currentLessonStepIndex + 1, sec ? sec.title : 'Materi');
      } else {
        stepContentHtml = renderStepMulai(lesson);
      }
  }

  // Bottom Stepper Footer Navigasi
  const isFirst = currentLessonStepIndex === 0;
  const isLast = currentLessonStepIndex === steps.length - 1;
  const nextStepName = !isLast ? steps[currentLessonStepIndex + 1].name : 'Selesai';
  const nextLessonId = lesson.nextLessonId || (lesson.id + 1);

  // Label tombol yang rapi dan terarah
  let nextBtnText = `Lanjut: ${escapeHtml(nextStepName)} &rarr;`;
  if (isFirst) {
    nextBtnText = `Mulai Belajar (${escapeHtml(nextStepName)}) &rarr;`;
  } else if (isLast) {
    nextBtnText = `Lanjut ke Pelajaran ${nextLessonId} &rarr;`;
  }

  const bottomNavHtml = stepDef.id === 'selesai' ? '' : `
    <div class="nihongo-step-bottom-nav">
      <div class="step-nav-indicator">
        <span>Langkah ${currentLessonStepIndex + 1} dari ${steps.length} (${escapeHtml(stepDef.name)})</span>
      </div>
      <div class="nihongo-step-nav-actions">
        <button type="button" class="btn-step-nav-prev" onclick="goToLessonStep(${currentLessonStepIndex - 1})" ${isFirst ? 'disabled' : ''} title="Langkah Sebelumnya">
          <span>&larr; Sebelumnya</span>
        </button>
        <button type="button" class="btn-step-nav-next" onclick="${isLast ? `openLesson(${nextLessonId})` : `goToLessonStep(${currentLessonStepIndex + 1})`}" title="${nextBtnText.replace(/&rarr;/g, '').trim()}">
          <span>${nextBtnText}</span>
        </button>
      </div>
    </div>
  `;

  bodyContainer.innerHTML = `
    <div class="nihongo-step-body" id="nihongo-step-body">
      ${stepContentHtml}
      ${bottomNavHtml}
    </div>
  `;

  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Post-render init jika langkah peta di Pelajaran 1
  if (stepDef.id === 'tambahan' && lesson.id === 1) {
    setTimeout(() => {
      selectJapanCity(activeJapanCityId);
    }, 50);
  }
}

// ----------------------------------------------------
// STEP 1: MULAI (OVERVIEW & TARGET)
// ----------------------------------------------------
function renderStepMulai(lesson) {
  const overviewHtml = (lesson.overview || []).map(item => `<li>${escapeHtml(item)}</li>`).join('');
  const timeVal = lesson.time || (lesson.estMinutes ? (lesson.estMinutes + ' menit') : '20 menit');

  return `
    <div class="step-header-banner">
      <div class="step-meta-tag-row">
        <span class="step-label-pill">Langkah 1 • Mulai</span>
        <span class="step-est-time">
          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" style="vertical-align:-1px; margin-right:3px;"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          ${escapeHtml(timeVal)}
        </span>
      </div>
      <h2 class="step-main-title">${escapeHtml(lesson.title)}</h2>
      <p class="step-desc-text">${escapeHtml(lesson.subtitle)}</p>
    </div>

    <div class="nihongo-study-card">
      ${(function() {
        const coverSrc = lesson.cover_image || (
          lesson.id === 1 ? 'images/modul/m05-ojigi/modul-05-ojigi-cover.svg' :
          lesson.id === 17 ? 'images/modul/m01-jepang-sekilas/modul-01-jepang-sekilas-cover.svg' :
          lesson.id === 18 ? 'images/modul/m02-empat-musim/modul-02-empat-musim-cover.svg' :
          lesson.id === 19 ? 'images/modul/m05-ojigi/modul-05-ojigi-cover.svg' : ''
        );
        return coverSrc ? `
          <div class="step-cover-banner-wrap" style="margin-bottom:1.4rem; border-radius:14px; overflow:hidden; border:1px solid var(--surface-border, #E8DEC8); background:var(--surface-subtle, #FAF7F2); box-shadow:0 3px 12px rgba(45,37,32,0.05); aspect-ratio:16/9; max-height:360px;">
            <img src="${escapeHtml(coverSrc)}" alt="${escapeHtml(lesson.title)}" loading="lazy" decoding="async" style="width:100%; height:100%; object-fit:cover; display:block;" onerror="this.parentElement.style.display='none';" />
          </div>
        ` : '';
      })()}
      <div class="study-goals-box" style="margin-bottom:1.4rem;">
        <div class="study-goals-title" style="font-size:0.88rem; font-weight:800; text-transform:uppercase; letter-spacing:0.06em; color:#2B211E; margin-bottom:0.75rem;">
          Target Capaian Pembelajaran:
        </div>
        <div class="study-goals-cards-grid">
          ${(lesson.overview || []).map((targetText, tIdx) => `
            <div class="goal-target-card">
              <div class="goal-check-icon">&#10003;</div>
              <div class="goal-text-content">
                <strong>Target 0${tIdx + 1}:</strong> ${enhanceTextWithAudioChips(targetText)}
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Tokoh Cerita Pembelajaran -->
      <div class="study-characters-box">
        <div class="study-characters-title" style="font-size:0.88rem; font-weight:800; text-transform:uppercase; letter-spacing:0.06em; color:#2B211E; margin-bottom:0.75rem;">
          Karakter Pembelajaran:
        </div>
        <div class="study-characters-grid">
          <div class="character-card">
            <div class="character-avatar avatar-rin" style="background:#F9EFEA; color:#9A3F31; font-weight:800; border:1px solid #EBD5CE;">R</div>
            <div class="character-info">
              <div class="character-name" style="font-weight:700; color:#2B211E;">Rin</div>
              <div class="character-role" style="font-size:0.82rem; color:#5C554E;">Siswa SMK pemula belajar bahasa Jepang</div>
            </div>
          </div>
          <div class="character-card">
            <div class="character-avatar avatar-sensei" style="background:#EFE8DF; color:#2B211E; font-weight:800; border:1px solid #DFD7C8;">T</div>
            <div class="character-info">
              <div class="character-name" style="font-weight:700; color:#2B211E;">Sensei Tanaka</div>
              <div class="character-role" style="font-size:0.82rem; color:#5C554E;">Instruktur bahasa &amp; budaya industri Jepang</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ----------------------------------------------------
// STEP 2: KOMIK / KASUS DIALOG (MULTI-PANEL COMIC STRIP)
// ----------------------------------------------------
function renderStepKomik(lesson) {
  const dbLesson = (Array.isArray(window.LARAVEL_LESSONS) ? window.LARAVEL_LESSONS.find(l => Number(l.id) === Number(lesson.id)) : (window.LARAVEL_LESSONS && (window.LARAVEL_LESSONS[lesson.id] || window.LARAVEL_LESSONS[String(lesson.id)]))) || lesson;
  const audioText = dbLesson.audio_text || lesson.audio_text;
  const defaultAudioTitle = (dbLesson.title || lesson.title) ? ('Percakapan ' + (dbLesson.title || lesson.title)) : 'Dengarkan Pelafalan Komik';
  const audioLabel = dbLesson.audio_label || lesson.audio_label || defaultAudioTitle;

  // Dukungan Komik 4-Panel Khusus Batch Pengantar
  if (lesson.comicPanels && Array.isArray(lesson.comicPanels) && lesson.comicPanels.length > 0) {
    const panelsHtml = lesson.comicPanels.map((p, pIdx) => {
      const panelNum = p.panel || (pIdx + 1);
      const imgSrc = p.img || 'images/placeholder.webp';
      return `
        <div class="manga-panel-card-item">
          <div class="manga-panel-topbar">
            <span class="manga-panel-tag">Panel ${panelNum}</span>
            <span style="font-weight:700; color:var(--ink-soft, #5C554E); font-size:0.8rem;">${escapeHtml(p.speaker || '')}</span>
          </div>
          <div class="manga-panel-art-wrap">
            <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(p.alt || 'Panel ' + panelNum)}" class="manga-panel-img" loading="lazy" decoding="async" onerror="this.onerror=null; this.src='images/placeholder.webp';" />
            <div class="manga-panel-num-tag">${panelNum}</div>
          </div>
          <div class="manga-panel-dialog-box">
            <div class="manga-dialog-jp">${renderRubyHtml(p.jp || '')}</div>
            <div class="manga-dialog-romaji">${escapeHtml(p.romaji || '')}</div>
            <div class="manga-dialog-meaning">${escapeHtml(p.meaning || '')}</div>
            <div style="margin-top:0.4rem;">
              <button type="button" class="btn-latihan-speaker" onclick="speakJapanese('${escapeHtml(p.audio || stripRubyForAudio(p.jp || '')).replace(/'/g, "\\'")}')">
                <svg viewBox="0 0 24 24" style="width:14px; height:14px; fill:none; stroke:currentColor; stroke-width:2.2; stroke-linecap:round; stroke-linejoin:round; vertical-align:-2px; margin-right:4px;"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
                <span>Putar Audio</span>
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="step-header-banner">
        <span class="step-label-pill">Langkah 2 • Komik 4 Panel</span>
        <h2 class="step-main-title">${escapeHtml(dbLesson.title || lesson.title)}</h2>
        <p class="step-desc-text">${escapeHtml(dbLesson.subtitle || lesson.subtitle || 'Simak percakapan komik 4 panel pengantar materi:')}</p>
      </div>

      <div class="nihongo-study-card">
        <div class="manga-4panel-grid">
          ${panelsHtml}
        </div>
        ${audioText ? `
          <div style="background:var(--surface-subtle, #FAF7F2); border:1px solid var(--surface-border, #E8DEC8); border-radius:14px; padding:0.9rem 1.1rem; display:flex; align-items:center; justify-content:space-between; gap:1rem; margin-top:1.4rem; text-align:left;">
            <div>
              <div style="font-size:0.75rem; font-weight:700; color:var(--hue-0-solid, #B33E2B); text-transform:uppercase; letter-spacing:0.5px;">Audio Dialog Komik Lengkap</div>
              <div style="font-size:0.88rem; font-weight:700; color:var(--ink, #2B211E);">${escapeHtml(audioLabel)}</div>
            </div>
            <button type="button" class="btn-audio-listen" onclick="speakJapanese('${escapeHtml(audioText).replace(/'/g, "\\'")}')" style="background:var(--hue-0-solid, #B33E2B); color:#FFFFFF; border:none; border-radius:10px; padding:0.55rem 1rem; font-size:0.82rem; font-weight:700; cursor:pointer; display:inline-flex; align-items:center; gap:0.4rem; flex-shrink:0;">
              <svg viewBox="0 0 24 24" style="width:16px; height:16px; fill:none; stroke:#FFFFFF; stroke-width:2.2; stroke-linecap:round; stroke-linejoin:round;"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
              <span>Dengar Seluruh Dialog</span>
            </button>
          </div>
        ` : ''}
      </div>
    `;
  }
  // Fallback parsing jika bukan comicPanels array
  const comicImage = dbLesson.comic_image || lesson.comic_image;
  const comicFallbackAudioText = dbLesson.audio_text || lesson.audio_text;
  const comicFallbackAudioLabel = dbLesson.audio_label || lesson.audio_label || 'Dengarkan Pelafalan Komik';

  // Parse panel data (jika berupa JSON multi-panel atau string tunggal)
  let panel1 = null, panel2 = null, panel3 = null, panel4 = null;
  let isSingleFullComic = false;

  if (comicImage) {
    try {
      const parsed = JSON.parse(comicImage);
      if (parsed && typeof parsed === 'object') {
        panel1 = parsed.panel1 || parsed['1'] || null;
        panel2 = parsed.panel2 || parsed['2'] || null;
        panel3 = parsed.panel3 || parsed['3'] || null;
        panel4 = parsed.panel4 || parsed['4'] || null;
        if (parsed.full) isSingleFullComic = true;
      }
    } catch (e) {
      // String biasa:
      // Jika Modul 1: string upload otomatis dipetakan ke Panel 1 agar Panel 2, 3, dan 4 tetap utuh!
      if (lesson.id === 1 && (!lesson.comicPanels || !lesson.comicPanels.length)) {
        panel1 = comicImage;
      } else {
        isSingleFullComic = true;
      }
    }
  }

  // 1. Modul 1 (atau modul yang memiliki template strip komik ber-panel)
  if (lesson.id === 1 && (!lesson.comicPanels || !lesson.comicPanels.length)) {
    const sourceEl = document.getElementById('step-content-komik');
    let comicHtml = '';
    if (sourceEl) {
      const clone = sourceEl.cloneNode(true);
      const artWraps = clone.querySelectorAll('.manga-panel-art-wrap');

      // Ganti gambar Panel 1 jika ada upload kustom
      if (panel1 && artWraps[0]) {
        artWraps[0].innerHTML = `<img src="${escapeHtml(panel1)}" alt="Panel 1" class="manga-panel-img" loading="lazy" decoding="async" /><div class="manga-panel-num-tag">1</div>`;
      }
      // Ganti gambar Panel 2 jika ada upload kustom
      if (panel2 && artWraps[1]) {
        artWraps[1].innerHTML = `<img src="${escapeHtml(panel2)}" alt="Panel 2" class="manga-panel-img" loading="lazy" decoding="async" /><div class="manga-panel-num-tag">2</div>`;
      }
      // Ganti gambar Panel 3 jika ada upload kustom
      if (panel3 && artWraps[2]) {
        artWraps[2].innerHTML = `<img src="${escapeHtml(panel3)}" alt="Panel 3" class="manga-panel-img" loading="lazy" decoding="async" /><div class="manga-panel-num-tag">3</div>`;
      }
      // Ganti gambar Panel 4 jika ada upload kustom
      if (panel4 && artWraps[3]) {
        artWraps[3].innerHTML = `<img src="${escapeHtml(panel4)}" alt="Panel 4" class="manga-panel-img" loading="lazy" decoding="async" /><div class="manga-panel-num-tag">4</div>`;
      }

      comicHtml = clone.innerHTML;
    }

    return `
      <div class="step-header-banner">
        <span class="step-label-pill">Langkah 2 • Komik</span>
        <h2 class="step-main-title">${escapeHtml(dbLesson.title || lesson.title)}</h2>
        <p class="step-desc-text">${escapeHtml(dbLesson.subtitle || lesson.subtitle || 'Simak cerita petualangan Rin di Jepang:')}</p>
      </div>

      <div class="nihongo-study-card">
        ${comicHtml}

        ${audioText ? `
          <div style="background:var(--card-warm, #FAF6F0); border:1px solid var(--border-light, #EBE4D8); border-radius:14px; padding:0.9rem 1.1rem; display:flex; align-items:center; justify-content:space-between; gap:1rem; margin-top:1.4rem; text-align:left;">
            <div>
              <div style="font-size:0.75rem; font-weight:700; color:var(--red, #BA5444); text-transform:uppercase; letter-spacing:0.5px;">Audio Percakapan Komik</div>
              <div style="font-size:0.88rem; font-weight:700; color:#2D2520;">${escapeHtml(audioLabel)}</div>
            </div>
            <button type="button" class="btn-audio-listen" onclick="speakJapanese('${escapeHtml(audioText).replace(/'/g, "\\'")}')" style="background:var(--red, #BA5444); color:#FFFFFF; border:none; border-radius:10px; padding:0.55rem 1rem; font-size:0.82rem; font-weight:700; cursor:pointer; display:inline-flex; align-items:center; gap:0.4rem; flex-shrink:0;">
              <svg viewBox="0 0 24 24" style="width:16px; height:16px; fill:none; stroke:#FFFFFF; stroke-width:2.2; stroke-linecap:round; stroke-linejoin:round;"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
              <span>Dengar Dialog</span>
            </button>
          </div>
        ` : ''}
      </div>
    `;
  }

  // 2. Jika Pelajaran selain 1 dan ada gambar komik kustom (single image)
  if (comicImage && (comicImage.startsWith('uploads/') || comicImage.startsWith('data:') || comicImage.startsWith('http') || isSingleFullComic)) {
    const singleImg = (comicImage.startsWith('{') && panel1) ? panel1 : comicImage;
    return `
      <div class="step-header-banner">
        <span class="step-label-pill">Langkah 2 • Komik</span>
        <h2 class="step-main-title">${escapeHtml(dbLesson.title || lesson.title)}</h2>
        <p class="step-desc-text">${escapeHtml(dbLesson.subtitle || lesson.subtitle || 'Simak cerita komik pengantar situasi nyata berikut ini:')}</p>
      </div>

      <div class="nihongo-study-card">
        <div class="manga-custom-comic-box" style="background:#FFFFFF; border:2px solid #E2E8F0; border-radius:12px; padding:1.2rem; text-align:center; box-shadow:0 4px 16px rgba(15,23,42,0.06);">
          <div style="margin-bottom:1rem; border-radius:14px; overflow:hidden; border:1px solid #CBD5E1; background:#F8FAFC;">
            <img src="${escapeHtml(singleImg)}" alt="Komik Materi" loading="lazy" decoding="async" style="width:100%; max-width:850px; height:auto; display:block; margin:0 auto; object-fit:contain;" />
          </div>

          ${audioText ? `
            <div style="background:var(--card-warm, #FAF6F0); border:1px solid var(--border-light, #EBE4D8); border-radius:14px; padding:0.9rem 1.1rem; display:flex; align-items:center; justify-content:space-between; gap:1rem; margin-top:0.8rem; text-align:left;">
              <div>
                <div style="font-size:0.75rem; font-weight:700; color:#B45309; text-transform:uppercase; letter-spacing:0.5px;">Audio Percakapan</div>
                <div style="font-size:0.88rem; font-weight:700; color:#2D2520;">${escapeHtml(audioLabel)}</div>
              </div>
              <button type="button" class="btn-audio-listen" onclick="speakJapanese('${escapeHtml(audioText).replace(/'/g, "\\'")}')" style="background:#D9383A; color:#FFFFFF; border:none; border-radius:10px; padding:0.55rem 1rem; font-size:0.82rem; font-weight:700; cursor:pointer; display:inline-flex; align-items:center; gap:0.4rem; flex-shrink:0;">
                <svg viewBox="0 0 24 24" style="width:16px; height:16px; fill:none; stroke:#FFFFFF; stroke-width:2.2; stroke-linecap:round; stroke-linejoin:round;"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
                <span>Dengar Dialog</span>
              </button>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  // 3. Fallback: Dialog percakapan interaktif Rin & Sensei
  return renderLessonDynamicComic(dbLesson);
}

// Komik Kasus Percakapan Dinamis untuk Pelajaran selain 1
function renderLessonDynamicComic(lesson) {
  let comicTitle = `Situasi Percakapan: ${lesson.title}`;

  if (lesson.kaiwa && lesson.kaiwa.length > 0) {
    const kaiwaHtml = lesson.kaiwa.map(k => {
      const isRin = (k.speaker || '').toLowerCase().includes('rin');
      return `
        <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:14px; padding:1.1rem; display:flex; gap:0.9rem; align-items:flex-start;">
          <div style="width:40px; height:40px; border-radius:50%; background:${isRin ? '#FAF1EE' : '#FEF2F2'}; border:1px solid ${isRin ? '#BA5444' : '#DC2626'}; display:flex; align-items:center; justify-content:center; font-weight:700; color:${isRin ? '#BA5444' : '#DC2626'}; font-size:0.85rem; flex-shrink:0;">
            ${isRin ? 'Rin' : 'Guru'}
          </div>
          <div style="flex:1;">
            <div style="font-size:0.78rem; font-weight:700; color:${isRin ? '#BA5444' : '#DC2626'}; margin-bottom:0.25rem;">${escapeHtml(k.speaker)}</div>
            <div style="font-family:'Noto Sans JP', sans-serif; font-size:1.25rem; font-weight:700; color:#0F172A; margin-bottom:0.3rem;">${renderRubyHtml(k.jp)}</div>
            <div style="font-size:0.85rem; font-weight:700; color:#475569; margin-bottom:0.2rem;">${escapeHtml(k.romaji)}</div>
            <div style="font-size:0.88rem; color:#64748B;">${escapeHtml(k.meaning)}</div>
          </div>
          <button type="button" class="btn-latihan-speaker" onclick="speakJapanese('${escapeHtml(k.audio || stripRubyForAudio(k.jp))}')">Audio</button>
        </div>
      `;
    }).join('');

    return `
      <div class="step-header-banner">
        <span class="step-label-pill">Langkah 2 • Dialog Kasus Nyata</span>
        <h2 class="step-main-title">${escapeHtml(comicTitle)}</h2>
        <p class="step-desc-text">Simak percakapan situasi pengantar materi berikut:</p>
      </div>

      <div class="nihongo-study-card">
        <div style="display:flex; flex-direction:column; gap:0.9rem;">
          ${kaiwaHtml}
        </div>
      </div>
    `;
  }

  let panel1Tag = "Situasi Percakapan Harian";
  let panel1Rin = "Sensei, bagaimana penerapan materi ini dalam komunikasi nyata?";
  let panel1Sensei = "Perhatikan pola kalimat dan konteks penggunaannya berikut, Rin.";
  let panel2Rin = "Pola ini langsung bisa digunakan dalam percakapan terstruktur ya.";
  let panel2Sensei = "Tepat. Pelajari variasi bentuk dan penerapannya pada langkah selanjutnya.";

  if (lesson.id === 2) {
    comicTitle = "Pengenalan Aksara Asli Hiragana";
    panel1Tag = "Di Kedai Tradisional Tokyo";
    panel1Rin = "Sensei, bagaimana cara membaca karakter melengkung pada plang kedai ini?";
    panel1Sensei = "Itu aksara Hiragana, dipakai untuk menulis kata asli Jepang seperti すし (sushi) dan ありがとう (arigatou).";
    panel2Rin = "Bentuknya melengkung lentur. Berapa jumlah karakter dasar yang perlu dikuasai?";
    panel2Sensei = "Terdapat 46 huruf dasar dari あ sampai ん. Kita pelajari bertahap.";
  } else if (lesson.id === 3) {
    comicTitle = "Aksara Katakana pada Kata Serapan";
    panel1Tag = "Di Depan Kafe Modern";
    panel1Rin = "Huruf yang bersudut kaku ini fungsinya berbeda dengan Hiragana, Sensei?";
    panel1Sensei = "Benar. Katakana digunakan untuk kata serapan asing seperti コーヒー (kopi) dan パン (roti).";
    panel2Rin = "Garis datar panjang ー pada kata serapan fungsinya apa?";
    panel2Sensei = "Itu tanda vokal panjang dua ketukan, seperti pelafalan kōhī.";
  } else if (lesson.id === 4) {
    comicTitle = "Perkenalan Pertama di Kelas (Jikoshoukai)";
    panel1Tag = "Pertemuan Pertama";
    panel1Rin = "Sensei, bagaimana cara memperkenalkan diri secara formal dan santun?";
    panel1Sensei = "Awali dengan nama: わたし は リン です (Watashi wa Rin desu).";
    panel2Rin = "Bagaimana jika ingin menanyakan nama lawan bicara?";
    panel2Sensei = "Gunakan kalimat tanya: おなまえ は なん ですか (O-namae wa nan desu ka).";
  } else if (lesson.id === 5) {
    comicTitle = "Tata Krama Sapaan Harian (Aisatsu)";
    panel1Tag = "Pagi Hari di Tokyo";
    panel1Rin = "Sensei, sapaan apa yang digunakan saat berpapasan di pagi hari?";
    panel1Sensei = "Ucapkan おはようございます (Ohayou gozaimasu) sambil membungkuk hormat sekitar 15 derajat.";
    panel2Rin = "Bagaimana jika tidak sengaja menyenggol orang di stasiun?";
    panel2Sensei = "Gunakan ungkapan すみません (Sumimasen). Ungkapan ini serbaguna untuk meminta maaf dan meminta perhatian.";
  } else if (lesson.id === 6) {
    comicTitle = "Struktur Kalimat Identitas: A wa B desu";
    panel1Tag = "Pola Kalimat Dasar";
    panel1Rin = "わたし は がくせい です (Saya seorang siswa).";
    panel1Sensei = "Pelafalan partikel は pada posisi ini dibaca 'wa', bukan 'ha'.";
    panel2Rin = "Bagaimana membentuk kalimat negatifnya?";
    panel2Sensei = "Ubah desu menjadi ja arimasen: がくせい じゃ ありません.";
  } else if (lesson.id === 7) {
    comicTitle = "Kata Tunjuk Benda: Kore, Sore, dan Are";
    panel1Tag = "Di Kedai Teh";
    panel1Rin = "Ada payung di dekat meja saya. Kata tunjuk mana yang tepat?";
    panel1Sensei = "Karena bendanya dekat denganmu, gunakan これ (Kore: Ini): Kore wa dare no kasa desu ka.";
    panel2Rin = "Jika bendanya berada di dekat lawan bicara atau jauh dari keduanya?";
    panel2Sensei = "Gunakan それ (Sore) untuk posisi dekat lawan bicara, dan あれ (Are) untuk posisi jauh dari keduanya.";
  } else if (lesson.id === 8) {
    comicTitle = "Kata Tanya Lokasi dan Benda";
    panel1Tag = "Di Pusat Kota";
    panel1Rin = "Sensei, apa saja kata tanya dasar untuk benda, orang, dan lokasi?";
    panel1Sensei = "Gunakan なに (apa), だれ (siapa), どこ (di mana), dan いつ (kapan).";
    panel2Rin = "Bagaimana maknanya jika digabung partikel mo?";
    panel2Sensei = "Partikel mo memberi makna menyeluruh: どこも (di mana pun), だれも (siapa pun).";
  } else if (lesson.id === 9) {
    comicTitle = "Menanyakan Lokasi Fasilitas Umum";
    panel1Tag = "Stasiun Kereta";
    panel1Rin = "Sensei, bagaimana cara menanyakan letak toilet kepada petugas?";
    panel1Sensei = "Tanyakan dengan sopan: すみません、トイレ は どこ ですか (Sumimasen, toire wa doko desu ka).";
    panel2Rin = "Petugas menjawab: あそこ です (Di sebelah sana).";
    panel2Sensei = "Koko merujuk posisi sini, Soko posisi situ, dan Asoko posisi jauh di sana.";
  } else if (lesson.id === 10) {
    comicTitle = "Menanyakan Harga Saat Berbelanja";
    panel1Tag = "Toko Suvenir Asakusa";
    panel1Rin = "Bagaimana cara menanyakan harga barang yang ingin dibeli?";
    panel1Sensei = "Tunjuk barang tersebut dan gunakan: これ は いくら ですか (Kore wa ikura desu ka).";
    panel2Rin = "Kasir menyebutkan: さんびゃく えん (300 Yen).";
    panel2Sensei = "Mata uang Yen dilafalkan en, artinya 300 yen.";
  } else {
    comicTitle = `Situasi Cerita: ${lesson.title}`;
    panel1Tag = "Penerapan Praktis";
    panel1Rin = `Sensei, bagaimana penerapan materi ${lesson.title} ini?`;
    panel1Sensei = "Perhatikan pola dasar dan contoh dialog yang digunakan oleh penutur asli Jepang.";
    panel2Rin = "Saya akan mempelajari contoh kalimat dan melatih pelafalannya.";
    panel2Sensei = "Latih secara konsisten agar terbiasa menggunakannya dalam konteks nyata.";
  }

  return `
    <div class="step-header-banner">
      <span class="step-label-pill">Langkah 2 • Kasus Nyata</span>
      <h2 class="step-main-title">${escapeHtml(comicTitle)}</h2>
      <p class="step-desc-text">Dialog pengantar situasi penggunaan materi di kehidupan nyata:</p>
    </div>

    <div class="nihongo-study-card">
      <div style="display:flex; flex-direction:column; gap:1.2rem;">
        <!-- Panel 1 -->
        <div style="background:#FFFFFF; border:2px solid #E2E8F0; border-radius:12px; padding:1.3rem; box-shadow:0 2px 8px rgba(15,23,42,0.04);">
          <div style="display:inline-block; font-size:0.75rem; font-weight:700; background:#FAF1EE; color:#BA5444; border:1px solid #F1D6CF; padding:0.2rem 0.65rem; border-radius:50px; margin-bottom:0.8rem; text-transform:uppercase;">${escapeHtml(panel1Tag)}</div>
          <div style="display:flex; flex-direction:column; gap:0.8rem;">
            <div style="display:flex; gap:0.8rem; align-items:flex-start;">
              <div style="width:36px; height:36px; border-radius:50%; background:#FAF1EE; border:1px solid #BA5444; display:flex; align-items:center; justify-content:center; font-weight:700; color:#BA5444; font-size:0.85rem; flex-shrink:0;">Rin</div>
              <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:0.8rem 1rem; flex:1;">
                <div style="font-size:0.78rem; font-weight:700; color:#BA5444; margin-bottom:0.2rem;">Rin (Siswa)</div>
                <div style="font-size:0.95rem; font-weight:600; color:#0F172A; line-height:1.5;">${escapeHtml(panel1Rin)}</div>
              </div>
            </div>
            <div style="display:flex; gap:0.8rem; align-items:flex-start;">
              <div style="width:36px; height:36px; border-radius:50%; background:#FEF2F2; border:1px solid #EF4444; display:flex; align-items:center; justify-content:center; font-weight:700; color:#DC2626; font-size:0.85rem; flex-shrink:0;">Guru</div>
              <div style="background:#FFFBFB; border:1px solid #FEE2E2; border-radius:12px; padding:0.8rem 1rem; flex:1;">
                <div style="font-size:0.78rem; font-weight:700; color:#DC2626; margin-bottom:0.2rem;">Sensei Tanaka</div>
                <div style="font-size:0.95rem; font-weight:600; color:#0F172A; line-height:1.5;">${escapeHtml(panel1Sensei)}</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Panel 2 -->
        <div style="background:#FFFFFF; border:2px solid #E2E8F0; border-radius:12px; padding:1.3rem; box-shadow:0 2px 8px rgba(15,23,42,0.04);">
          <div style="display:inline-block; font-size:0.75rem; font-weight:700; background:#ECFDF5; color:#065F46; border:1px solid #A7F3D0; padding:0.2rem 0.65rem; border-radius:50px; margin-bottom:0.8rem; text-transform:uppercase;">Penyelesaian Kasus</div>
          <div style="display:flex; flex-direction:column; gap:0.8rem;">
            <div style="display:flex; gap:0.8rem; align-items:flex-start;">
              <div style="width:36px; height:36px; border-radius:50%; background:#FAF1EE; border:1px solid #BA5444; display:flex; align-items:center; justify-content:center; font-weight:700; color:#BA5444; font-size:0.85rem; flex-shrink:0;">Rin</div>
              <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px; padding:0.8rem 1rem; flex:1;">
                <div style="font-size:0.78rem; font-weight:700; color:#BA5444; margin-bottom:0.2rem;">Rin (Siswa)</div>
                <div style="font-size:0.95rem; font-weight:600; color:#0F172A; line-height:1.5;">${escapeHtml(panel2Rin)}</div>
              </div>
            </div>
            <div style="display:flex; gap:0.8rem; align-items:flex-start;">
              <div style="width:36px; height:36px; border-radius:50%; background:#FEF2F2; border:1px solid #EF4444; display:flex; align-items:center; justify-content:center; font-weight:700; color:#DC2626; font-size:0.85rem; flex-shrink:0;">Guru</div>
              <div style="background:#FFFBFB; border:1px solid #FEE2E2; border-radius:12px; padding:0.8rem 1rem; flex:1;">
                <div style="font-size:0.78rem; font-weight:700; color:#DC2626; margin-bottom:0.2rem;">Sensei Tanaka</div>
                <div style="font-size:0.95rem; font-weight:600; color:#0F172A; line-height:1.5;">${escapeHtml(panel2Sensei)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ----------------------------------------------------
// STEP 3: MATERI UTAMA 1 (SESUAI SILABUS KURIKULUM RESMI)
// ----------------------------------------------------
function renderStepHuruf(lesson) {
  const lesId = Number(lesson.id);

  // Hanya Pelajaran 1 yang menggunakan template statis Tiga Jenis Huruf
  if (lesId === 1) {
    const sourceEl = document.getElementById('step-content-huruf');
    if (sourceEl) {
      return `
        <div class="step-header-banner">
          <span class="step-label-pill">Langkah 3 • Huruf</span>
          <h2 class="step-main-title">Tiga Jenis Huruf dalam Bahasa Jepang</h2>
          <p class="step-desc-text">Pengenalan peran tiga aksara dan simbol Kanji dasar.</p>
        </div>
        <div class="nihongo-study-card">
          ${sourceEl.innerHTML}
        </div>
      `;
    }
  }

  // Pelajaran 2: Tabel Interaktif 46 Huruf Dasar Hiragana
  if (lesId === 2) {
    return renderHiraganaInteractiveStep(lesson);
  }

  // Pelajaran 3: Tabel Interaktif 46 Huruf Katakana
  if (lesId === 3) {
    return renderKatakanaInteractiveStep(lesson);
  }

  // Pelajaran 7: Kartu Visual Kata Tunjuk Benda (Kore, Sore, Are, Dore)
  if (lesId === 7) {
    return renderKoreSoreAreStep(lesson);
  }

  // Pelajaran lainnya: Render Section 1 dari silabus pelajaran tersebut
  const sec = (lesson.sections && lesson.sections[0]) ? lesson.sections[0] : null;
  return renderLessonSectionStep(lesson, sec, 3, sec ? sec.title : 'Materi Pokok 1');
}

// ----------------------------------------------------
// STEP 4: MATERI UTAMA 2 / POLA KALIMAT
// ----------------------------------------------------
function renderStepKalimat(lesson) {
  const lesId = Number(lesson.id);

  // Hanya Pelajaran 1 yang menggunakan template statis Bedah Kalimat Tokyo de Ramen
  if (lesId === 1) {
    const sourceEl = document.getElementById('step-content-kalimat');
    if (sourceEl) {
      return `
        <div class="step-header-banner">
          <span class="step-label-pill">Langkah 4 • Kalimat</span>
          <h2 class="step-main-title">Tiga jenis huruf dalam satu kalimat</h2>
          <p class="step-desc-text">Sorot jenis aksara untuk memahami perannya dalam kalimat.</p>
        </div>
        <div class="nihongo-study-card">
          ${sourceEl.innerHTML}
        </div>
      `;
    }
  }

  // Pelajaran 2: Perubahan Bunyi Tenten & Maru (Ga, Za, Da, Ba, Pa)
  if (lesId === 2) {
    return renderTentenMaruStep(lesson);
  }

  // Pelajaran 3: Tanda Bunyi Panjang (ー) & Kosakata Serapan Katakana
  if (lesId === 3) {
    return renderChoonLoanwordsStep(lesson);
  }

  // Pelajaran 7: Pola Kono + Benda & Partikel Kepemilikan の (No)
  if (lesId === 7) {
    return renderKonoNoStep(lesson);
  }

  // Pelajaran lainnya: Render Section 2 dari silabus pelajaran tersebut
  const sec = (lesson.sections && lesson.sections[1]) ? lesson.sections[1] : null;
  return renderLessonSectionStep(lesson, sec, 4, sec ? sec.title : 'Pola & Struktur Kalimat');
}

// ----------------------------------------------------
// STEP 5: MATERI TAMBAHAN / TATA BAHASA & TIPS
// ----------------------------------------------------
function renderStepRomaji(lesson) {
  const lesId = Number(lesson.id);

  if (lesId === 1) {
    return `
      <div class="step-header-banner">
        <span class="step-label-pill">Langkah 5 • Romaji &amp; Vokal</span>
        <h2 class="step-main-title">Kedudukan Romaji dalam Bahasa Jepang</h2>
        <p class="step-desc-text">Transkripsi bunyi aksara Jepang ke huruf latin sebagai panduan pelafalan.</p>
      </div>

      <div class="nihongo-study-card">
        <div style="background:var(--surface-subtle, #FAF7F2); border:1px solid var(--surface-border, #E8DEC8); border-radius:12px; padding:1.25rem 1.4rem; margin-bottom:1.8rem;">
          <h4 style="font-family:'Shippori Mincho', serif; font-size:1.1rem; font-weight:700; color:var(--ink, #1F2421); margin:0 0 0.6rem 0;">Catatan Penting untuk Siswa di Kelas:</h4>
          <p style="color:var(--ink-soft, #5C554E); line-height:1.6; margin:0 0 0.8rem 0;">
            Masyarakat Jepang <strong>tidak pernah menggunakan Romaji</strong> untuk komunikasi resmi, papan nama, atau buku bacaan. Romaji hanya berfungsi sebagai alat bantu fonetik di awal belajar atau saat mengetik di keyboard smartphone.
          </p>
          <div style="background:#FFFFFF; border:1px solid var(--surface-border, #E8DEC8); border-radius:10px; padding:0.8rem 1rem; color:var(--ink, #1F2421); font-size:0.88rem; font-weight:700;">
            <strong style="color:var(--hue-0-solid, #B33E2B);">Kunci Sukses:</strong> Jangan terlalu lama bergantung pada Romaji. Di Pelajaran 2, kita akan langsung menaklukkan Hiragana bersama-sama!
          </div>
        </div>

        <h3 style="font-size:1.2rem; font-weight:700; color:#0F172A; margin:0 0 0.4rem 0;">5 Vokal Murni Bahasa Jepang</h3>
        <p style="color:#64748B; font-size:0.9rem; margin:0 0 1rem 0;">Tekan tombol audio di bawah untuk mendengar pelafalan jelas masing-masing vokal:</p>

        <div class="romaji-vowels-grid">
          <div class="romaji-vowel-card" onclick="speakJapanese('あ')">
            <div class="romaji-vowel-kana">あ</div>
            <div class="romaji-vowel-latin">a</div>
            <div class="romaji-vowel-tip">Mulut terbuka santai seperti 'ayah'.</div>
            <button type="button" class="btn-vowel-audio">Dengar: a</button>
          </div>
          <div class="romaji-vowel-card" onclick="speakJapanese('い')">
            <div class="romaji-vowel-kana">い</div>
            <div class="romaji-vowel-latin">i</div>
            <div class="romaji-vowel-tip">Sudut bibir melebar jernih seperti 'ikan'.</div>
            <button type="button" class="btn-vowel-audio">Dengar: i</button>
          </div>
          <div class="romaji-vowel-card" onclick="speakJapanese('う')">
            <div class="romaji-vowel-kana">う</div>
            <div class="romaji-vowel-latin">u</div>
            <div class="romaji-vowel-tip">Bibir rileks tidak moncong seperti 'udang'.</div>
            <button type="button" class="btn-vowel-audio">Dengar: u</button>
          </div>
          <div class="romaji-vowel-card" onclick="speakJapanese('え')">
            <div class="romaji-vowel-kana">え</div>
            <div class="romaji-vowel-latin">e</div>
            <div class="romaji-vowel-tip">Bunyi bersih seperti 'ember'.</div>
            <button type="button" class="btn-vowel-audio">Dengar: e</button>
          </div>
          <div class="romaji-vowel-card" onclick="speakJapanese('お')">
            <div class="romaji-vowel-kana">お</div>
            <div class="romaji-vowel-latin">o</div>
            <div class="romaji-vowel-tip">Mulut bulat bersih seperti 'orang'.</div>
            <button type="button" class="btn-vowel-audio">Dengar: o</button>
          </div>
        </div>
      </div>
    `;
  }

  // Pelajaran 2: Huruf Gabungan Yoon (ゃ ゅ ょ)
  if (lesId === 2) {
    return renderYoonStep(lesson);
  }

  // Pelajaran 3: Kaidah Katakana & Dakuon Katakana
  if (lesId === 3) {
    return renderKatakanaDakuonStep(lesson);
  }

  // Pelajaran 7: Latihan Percakapan Tanya Jawab Kepemilikan
  if (lesId === 7) {
    return renderKoreQuizPreviewStep(lesson);
  }

  // Pelajaran lainnya: Render Section 3 jika ada, atau tips tata bahasa
  const sec = (lesson.sections && lesson.sections[2]) ? lesson.sections[2] : null;
  if (sec) {
    return renderLessonSectionStep(lesson, sec, 5, 'Kaidah Tambahan');
  }

  return `
    <div class="step-header-banner">
      <span class="step-label-pill">Langkah 5 • Tata Bahasa &amp; Tips</span>
      <h2 class="step-main-title">Kunci Pemahaman: ${escapeHtml(lesson.title)}</h2>
      <p class="step-desc-text">Rangkuman inti materi sebelum latihan dan evaluasi:</p>
    </div>

    <div class="nihongo-study-card">
      <div style="background:var(--surface-subtle, #FAF7F2); border:1px solid var(--surface-border, #E8DEC8); border-radius:12px; padding:1.25rem 1.4rem; margin-bottom:1.5rem;">
        <h4 style="font-family:'Shippori Mincho', serif; font-size:1.1rem; font-weight:700; color:var(--ink, #1F2421); margin:0 0 0.6rem 0;">Tips Guru:</h4>
        <p style="color:var(--ink-soft, #5C554E); line-height:1.6; margin:0 0 0.8rem 0;">
          ${escapeHtml(lesson.cultureTip || 'Pahami pola kalimat dengan baik dan lafalkan dialog dengan suara lantang agar kebiasaan berbicara terasah secara alami.')}
        </p>
        <div style="background:#FFFFFF; border:1px solid var(--surface-border, #E8DEC8); border-radius:10px; padding:0.8rem 1rem; color:var(--ink, #1F2421); font-size:0.88rem; font-weight:700;">
          Latih pendengaranmu dengan menekan tombol audio pada setiap kalimat sebelum melanjutkan ke kuis evaluasi pemahaman.
        </div>
      </div>
    </div>
  `;
}

// ====================================================
// MODUL STEPPER INTERAKTIF KHUSUS (PELAJARAN 2, 3, 7)
// ====================================================

// 1. Modul 46 Huruf Dasar Hiragana (Pelajaran 2 Step 3)
function renderHiraganaInteractiveStep(lesson) {
  const hiraganaGridData = [
    { kana: 'あ', romaji: 'a' }, { kana: 'い', romaji: 'i' }, { kana: 'う', romaji: 'u' }, { kana: 'え', romaji: 'e' }, { kana: 'お', romaji: 'o' },
    { kana: 'か', romaji: 'ka' }, { kana: 'き', romaji: 'ki' }, { kana: 'く', romaji: 'ku' }, { kana: 'け', romaji: 'ke' }, { kana: 'こ', romaji: 'ko' },
    { kana: 'さ', romaji: 'sa' }, { kana: 'し', romaji: 'shi' }, { kana: 'す', romaji: 'su' }, { kana: 'せ', romaji: 'se' }, { kana: 'そ', romaji: 'so' },
    { kana: 'た', romaji: 'ta' }, { kana: 'ち', romaji: 'chi' }, { kana: 'つ', romaji: 'tsu' }, { kana: 'て', romaji: 'te' }, { kana: 'と', romaji: 'to' },
    { kana: 'な', romaji: 'na' }, { kana: 'に', romaji: 'ni' }, { kana: 'ぬ', romaji: 'nu' }, { kana: 'ね', romaji: 'ne' }, { kana: 'の', romaji: 'no' },
    { kana: 'は', romaji: 'ha' }, { kana: 'ひ', romaji: 'hi' }, { kana: 'ふ', romaji: 'fu' }, { kana: 'へ', romaji: 'he' }, { kana: 'ほ', romaji: 'ho' },
    { kana: 'ま', romaji: 'ma' }, { kana: 'み', romaji: 'mi' }, { kana: 'む', romaji: 'mu' }, { kana: 'め', romaji: 'me' }, { kana: 'も', romaji: 'mo' },
    { kana: 'や', romaji: 'ya' }, { kana: '', romaji: '' }, { kana: 'ゆ', romaji: 'yu' }, { kana: '', romaji: '' }, { kana: 'よ', romaji: 'yo' },
    { kana: 'ら', romaji: 'ra' }, { kana: 'り', romaji: 'ri' }, { kana: 'る', romaji: 'ru' }, { kana: 'れ', romaji: 're' }, { kana: 'ろ', romaji: 'ro' },
    { kana: 'わ', romaji: 'wa' }, { kana: '', romaji: '' }, { kana: '', romaji: '' }, { kana: '', romaji: '' }, { kana: 'を', romaji: 'wo' },
    { kana: 'ん', romaji: 'n' }, { kana: '', romaji: '' }, { kana: '', romaji: '' }, { kana: '', romaji: '' }, { kana: '', romaji: '' }
  ];

  const cellsHtml = hiraganaGridData.map(item => {
    if (!item.kana) {
      return `<div class="nihongo-kana-cell empty"></div>`;
    }
    return `
      <div class="nihongo-kana-cell" onclick="speakJapanese('${item.kana}')" title="Klik untuk mendengar: ${item.romaji}">
        <span class="nihongo-kana-char">${item.kana}</span>
        <span class="nihongo-kana-romaji">${item.romaji}</span>
      </div>
    `;
  }).join('');

  return `
    <div class="step-header-banner">
      <span class="step-label-pill">Langkah 3 • 46 Huruf Hiragana</span>
      <h2 class="step-main-title">46 Huruf Dasar Hiragana (Seion)</h2>
      <p class="step-desc-text">Fondasi aksara Hiragana dasar. Klik untuk mendengar pelafalan audio:</p>
    </div>

    <div class="nihongo-study-card">
      <div class="nihongo-kana-chart-wrap">
        <div class="nihongo-kana-grid">
          ${cellsHtml}
        </div>
      </div>

      <div style="margin-top:1.5rem; background:#F8FAFC; border:1px solid #E2E8F0; border-radius:14px; padding:1.2rem; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:1rem;">
        <div>
          <strong style="color:#0F172A; font-size:0.95rem;">Tips Menghafal dari Guru:</strong>
          <p style="margin:0.2rem 0 0 0; color:#64748B; font-size:0.88rem;">Hafalkan per deret vokal (A - Ka - Sa - Ta - Na - Ha - Ma - Ya - Ra - Wa). Latih urutan coretannya secara teratur.</p>
        </div>
        <button type="button" class="btn-latihan-speaker" onclick="speakJapanese('あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん')">
          <span>Dengar Seluruh Deret</span>
        </button>
      </div>
    </div>
  `;
}

// 2. Modul Perubahan Bunyi Tenten & Maru (Pelajaran 2 Step 4)
function renderTentenMaruStep(lesson) {
  const dakuonList = [
    { base: 'か (ka)', changed: 'が', romaji: 'ga', audio: 'が', example: 'かぎ (kagi - kunci)' },
    { base: 'き (ki)', changed: 'ぎ', romaji: 'gi', audio: 'ぎ', example: 'ぎんこう (ginkou - bank)' },
    { base: 'く (ku)', changed: 'ぐ', romaji: 'gu', audio: 'ぐ', example: 'ぐあい (guai - kondisi)' },
    { base: 'け (ke)', changed: 'げ', romaji: 'ge', audio: 'げ', example: 'げんき (genki - sehat)' },
    { base: 'こ (ko)', changed: 'ご', romaji: 'go', audio: 'ご', example: 'ごはん (gohan - nasi)' },
    { base: 'さ (sa)', changed: 'ざ', romaji: 'za', audio: 'ざ', example: 'ざっし (zasshi - majalah)' },
    { base: 'し (shi)', changed: 'じ', romaji: 'ji', audio: 'じ', example: 'じかん (jikan - waktu)' },
    { base: 'す (su)', changed: 'ず', romaji: 'zu', audio: 'ず', example: 'みず (mizu - air)' },
    { base: 'せ (se)', changed: 'ぜ', romaji: 'ze', audio: 'ぜ', example: 'ぜんぶ (zenbu - semua)' },
    { base: 'そ (so)', changed: 'ぞ', romaji: 'zo', audio: 'ぞ', example: 'かぞく (kazoku - keluarga)' },
    { base: 'た (ta)', changed: 'だ', romaji: 'da', audio: 'だ', example: 'だいがく (daigaku - universitas)' },
    { base: 'ち (chi)', changed: 'ぢ', romaji: 'ji', audio: 'ぢ', example: 'はなぢ (hanaji - mimisan)' },
    { base: 'つ (tsu)', changed: 'づ', romaji: 'zu', audio: 'づ', example: 'つづく (tsuzuku - berlanjut)' },
    { base: 'て (te)', changed: 'で', romaji: 'de', audio: 'で', example: 'でんしゃ (densha - kereta)' },
    { base: 'と (to)', changed: 'ど', romaji: 'do', audio: 'ど', example: 'どこ (doko - di mana)' },
    { base: 'は (ha)', changed: 'ば', romaji: 'ba', audio: 'ば', example: 'かばん (kaban - tas)' },
    { base: 'ひ (hi)', changed: 'び', romaji: 'bi', audio: 'び', example: 'びょういん (byouin - RS)' },
    { base: 'ふ (fu)', changed: 'ぶ', romaji: 'bu', audio: 'ぶ', example: 'しんぶん (shinbun - koran)' },
    { base: 'へ (he)', changed: 'べ', romaji: 'be', audio: 'べ', example: 'べんきょう (benkyou - belajar)' },
    { base: 'ほ (ho)', changed: 'ぼ', romaji: 'bo', audio: 'ぼ', example: 'ぼうし (boushi - topi)' }
  ];

  const handakuonList = [
    { base: 'は (ha)', changed: 'ぱ', romaji: 'pa', audio: 'ぱ', example: 'パン (pan - roti)' },
    { base: 'ひ (hi)', changed: 'ぴ', romaji: 'pi', audio: 'ぴ', example: 'ぴかぴか (pikapika - berkilau)' },
    { base: 'ふ (fu)', changed: 'ぷ', romaji: 'pu', audio: 'ぷ', example: 'きっぷ (kippu - tiket)' },
    { base: 'へ (he)', changed: 'ぺ', romaji: 'pe', audio: 'ぺ', example: 'ペン (pen - pulpen)' },
    { base: 'ほ (ho)', changed: 'ぽ', romaji: 'po', audio: 'ぽ', example: 'ポスト (posuto - kotak pos)' }
  ];

  return `
    <div class="step-header-banner">
      <span class="step-label-pill">Langkah 4 • Perubahan Bunyi</span>
      <h2 class="step-main-title">Tanda Tenten (゛) dan Maru (゜)</h2>
      <p class="step-desc-text">Tanda pengubah bunyi Hiragana menjadi konsonan bersuara dan semi-bersuara:</p>
    </div>

    <div class="nihongo-study-card">
      <div class="grammar-formula-box" style="background:var(--surface-subtle, #FAF7F2); border:1px solid var(--surface-border, #E8DEC8); border-radius:12px; padding:1.2rem; margin-bottom:1.5rem;">
        <div style="font-size:0.8rem; font-weight:700; text-transform:uppercase; color:var(--hue-0-solid, #B33E2B); margin-bottom:0.3rem;">Aturan Sederhana:</div>
        <div style="font-size:1.1rem; font-weight:700; color:var(--ink, #1F2421); font-family:'Shippori Mincho', sans-serif;">Tenten (゛): K &rarr; G, S &rarr; Z, T &rarr; D, H &rarr; B | Maru (゜): H &rarr; P</div>
      </div>

      <h4 style="font-size:1.1rem; font-weight:700; color:#0F172A; margin:1.5rem 0 0.8rem 0;">1. Deret Tenten (Dakuon - 20 Huruf):</h4>
      <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(130px, 1fr)); gap:0.75rem; margin-bottom:1.8rem;">
        ${dakuonList.map(item => `
          <div class="study-dialogue-card" onclick="speakJapanese('${item.audio}')" style="cursor:pointer; background:#FFFFFF; border:1px solid #E2E8F0; border-radius:12px; padding:0.8rem; text-align:center; transition:all 0.2s;">
            <div style="font-family:'Noto Sans JP', sans-serif; font-size:1.8rem; font-weight:900; color:#0F172A;">${item.changed}</div>
            <div style="font-size:0.85rem; font-weight:700; color:#475569; font-weight:600; margin:0.15rem 0;">${item.romaji}</div>
            <div style="font-size:0.75rem; color:#64748B;">${item.base}</div>
          </div>
        `).join('')}
      </div>

      <h4 style="font-size:1.1rem; font-weight:700; color:#0F172A; margin:1.5rem 0 0.8rem 0;">2. Deret Maru (Handakuon - 5 Huruf P):</h4>
      <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(130px, 1fr)); gap:0.75rem;">
        ${handakuonList.map(item => `
          <div class="study-dialogue-card" onclick="speakJapanese('${item.audio}')" style="cursor:pointer; background:#FFFFFF; border:1px solid #E2E8F0; border-radius:12px; padding:0.8rem; text-align:center; transition:all 0.2s;">
            <div style="font-family:'Noto Sans JP', sans-serif; font-size:1.8rem; font-weight:900; color:#0F172A;">${item.changed}</div>
            <div style="font-size:0.85rem; font-weight:700; color:#475569; font-weight:600; margin:0.15rem 0;">${item.romaji}</div>
            <div style="font-size:0.75rem; color:#64748B;">${item.base}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// 3. Modul Huruf Gabungan Yoon (Pelajaran 2 Step 5)
function renderYoonStep(lesson) {
  const yoonGroups = [
    { label: 'Deret K (Ki)', items: [{ kana: 'きゃ', romaji: 'kya' }, { kana: 'きゅ', romaji: 'kyu' }, { kana: 'きょ', romaji: 'kyo' }] },
    { label: 'Deret S (Shi)', items: [{ kana: 'しゃ', romaji: 'sha' }, { kana: 'しゅ', romaji: 'shu' }, { kana: 'しょ', romaji: 'sho' }] },
    { label: 'Deret T (Chi)', items: [{ kana: 'ちゃ', romaji: 'cha' }, { kana: 'ちゅ', romaji: 'chu' }, { kana: 'ちょ', romaji: 'cho' }] },
    { label: 'Deret N (Ni)', items: [{ kana: 'にゃ', romaji: 'nya' }, { kana: 'にゅ', romaji: 'nyu' }, { kana: 'にょ', romaji: 'nyo' }] },
    { label: 'Deret H (Hi)', items: [{ kana: 'ひゃ', romaji: 'hya' }, { kana: 'ひゅ', romaji: 'hyu' }, { kana: 'ひょ', romaji: 'hyo' }] },
    { label: 'Deret M (Mi)', items: [{ kana: 'みゃ', romaji: 'mya' }, { kana: 'みゅ', romaji: 'myu' }, { kana: 'みょ', romaji: 'myo' }] },
    { label: 'Deret R (Ri)', items: [{ kana: 'りゃ', romaji: 'rya' }, { kana: 'りゅ', romaji: 'ryu' }, { kana: 'りょ', romaji: 'ryo' }] },
    { label: 'Deret G (Gi)', items: [{ kana: 'ぎゃ', romaji: 'gya' }, { kana: 'ぎゅ', romaji: 'gyu' }, { kana: 'ぎょ', romaji: 'gyo' }] },
    { label: 'Deret J (Ji)', items: [{ kana: 'じゃ', romaji: 'ja' }, { kana: 'じゅ', romaji: 'ju' }, { kana: 'じょ', romaji: 'jo' }] }
  ];

  return `
    <div class="step-header-banner">
      <span class="step-label-pill">Langkah 5 • Huruf Gabungan</span>
      <h2 class="step-main-title">Yōon: Huruf Vokal "i" + ya, yu, yo Kecil</h2>
      <p class="step-desc-text">Kombinasi bunyi vokal ganda satu ketukan:</p>
    </div>

    <div class="nihongo-study-card">
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:1rem;">
        ${yoonGroups.map(grp => `
          <div style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:14px; padding:1.1rem;">
            <div style="font-weight:700; font-size:0.85rem; color:#92400E; margin-bottom:0.75rem; text-transform:uppercase;">${grp.label}</div>
            <div style="display:flex; gap:0.5rem; justify-content:space-between;">
              ${grp.items.map(it => `
                <div onclick="speakJapanese('${it.kana}')" style="cursor:pointer; flex:1; background:#F8FAFC; border:1px solid #CBD5E1; border-radius:10px; padding:0.6rem 0.3rem; text-align:center;">
                  <div style="font-family:'Noto Sans JP', sans-serif; font-size:1.45rem; font-weight:700; color:#0F172A;">${it.kana}</div>
                  <div style="font-size:0.78rem; font-weight:700; color:#475569; font-weight:600; margin-top:0.2rem;">${it.romaji}</div>
                </div>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// 4. Modul 46 Huruf Dasar Katakana (Pelajaran 3 Step 3)
function renderKatakanaInteractiveStep(lesson) {
  const katakanaGridData = [
    { kana: 'ア', romaji: 'a' }, { kana: 'イ', romaji: 'i' }, { kana: 'ウ', romaji: 'u' }, { kana: 'エ', romaji: 'e' }, { kana: 'オ', romaji: 'o' },
    { kana: 'カ', romaji: 'ka' }, { kana: 'キ', romaji: 'ki' }, { kana: 'ク', romaji: 'ku' }, { kana: 'ケ', romaji: 'ke' }, { kana: 'コ', romaji: 'ko' },
    { kana: 'サ', romaji: 'sa' }, { kana: 'シ', romaji: 'shi' }, { kana: 'ス', romaji: 'su' }, { kana: 'セ', romaji: 'se' }, { kana: 'ソ', romaji: 'so' },
    { kana: 'タ', romaji: 'ta' }, { kana: 'チ', romaji: 'chi' }, { kana: 'ツ', romaji: 'tsu' }, { kana: 'テ', romaji: 'te' }, { kana: 'ト', romaji: 'to' },
    { kana: 'ナ', romaji: 'na' }, { kana: 'ニ', romaji: 'ni' }, { kana: 'ヌ', romaji: 'nu' }, { kana: 'ネ', romaji: 'ne' }, { kana: 'ノ', romaji: 'no' },
    { kana: 'ハ', romaji: 'ha' }, { kana: 'ヒ', romaji: 'hi' }, { kana: 'フ', romaji: 'fu' }, { kana: 'ヘ', romaji: 'he' }, { kana: 'ホ', romaji: 'ho' },
    { kana: 'マ', romaji: 'ma' }, { kana: 'ミ', romaji: 'mi' }, { kana: 'ム', romaji: 'mu' }, { kana: 'メ', romaji: 'me' }, { kana: 'モ', romaji: 'mo' },
    { kana: 'ヤ', romaji: 'ya' }, { kana: '', romaji: '' }, { kana: 'ユ', romaji: 'yu' }, { kana: '', romaji: '' }, { kana: 'ヨ', romaji: 'yo' },
    { kana: 'ラ', romaji: 'ra' }, { kana: 'リ', romaji: 'ri' }, { kana: 'ル', romaji: 'ru' }, { kana: 'レ', romaji: 're' }, { kana: 'ロ', romaji: 'ro' },
    { kana: 'ワ', romaji: 'wa' }, { kana: '', romaji: '' }, { kana: '', romaji: '' }, { kana: '', romaji: '' }, { kana: 'ヲ', romaji: 'wo' },
    { kana: 'ン', romaji: 'n' }, { kana: '', romaji: '' }, { kana: '', romaji: '' }, { kana: '', romaji: '' }, { kana: '', romaji: '' }
  ];

  const cellsHtml = katakanaGridData.map(item => {
    if (!item.kana) {
      return `<div class="nihongo-kana-cell empty"></div>`;
    }
    return `
      <div class="nihongo-kana-cell" onclick="speakJapanese('${item.kana}')" title="Klik untuk mendengar: ${item.romaji}">
        <span class="nihongo-kana-char" style="color:#0284C7;">${item.kana}</span>
        <span class="nihongo-kana-romaji">${item.romaji}</span>
      </div>
    `;
  }).join('');

  return `
    <div class="step-header-banner">
      <span class="step-label-pill">Langkah 3 • 46 Huruf Katakana</span>
      <h2 class="step-main-title">46 Huruf Katakana (カタカナ)</h2>
      <p class="step-desc-text">Aksara khusus kata serapan asing. Klik untuk mendengar audio:</p>
    </div>

    <div class="nihongo-study-card">
      <div class="nihongo-kana-chart-wrap">
        <div class="nihongo-kana-grid">
          ${cellsHtml}
        </div>
      </div>
    </div>
  `;
}

// 5. Modul Tanda Panjang & Serapan Katakana (Pelajaran 3 Step 4)
function renderChoonLoanwordsStep(lesson) {
  const words = [
    { jp: 'ラーメン', romaji: 'rāmen', meaning: 'Mie ramen gandum khas', audio: 'ラーメン' },
    { jp: 'コーヒー', romaji: 'kōhī', meaning: 'Kopi hitam / susu', audio: 'コーヒー' },
    { jp: 'ホテル', romaji: 'hoteru', meaning: 'Penginapan hotel', audio: 'ホテル' },
    { jp: 'トイレ', romaji: 'toire', meaning: 'Toilet / kamar kecil', audio: 'トイレ' },
    { jp: 'パン', romaji: 'pan', meaning: 'Roti sarapan', audio: 'パン' },
    { jp: 'バス', romaji: 'basu', meaning: 'Bus kota umum', audio: 'バス' },
    { jp: 'テレビ', romaji: 'terebi', meaning: 'Televisi layar datar', audio: 'テレビ' },
    { jp: 'タクシー', romaji: 'takushī', meaning: 'Mobil taksi', audio: 'タクシー' }
  ];

  return `
    <div class="step-header-banner">
      <span class="step-label-pill">Langkah 4 • Tanda Panjang (ー)</span>
      <h2 class="step-main-title">Tanda Vokal Panjang (ー) &amp; Kosakata Populer</h2>
      <p class="step-desc-text">Tanda vokal panjang dua ketukan pada Katakana:</p>
    </div>

    <div class="nihongo-study-card">
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:1rem;">
        ${words.map(w => `
          <div class="study-dialogue-card" onclick="speakJapanese('${w.audio}')" style="cursor:pointer; background:#FFFFFF; border:1px solid #E2E8F0; border-radius:14px; padding:1.1rem; display:flex; align-items:center; justify-content:space-between; gap:0.8rem; transition:all 0.2s;">
            <div>
              <div style="font-family:'Noto Sans JP', sans-serif; font-size:1.6rem; font-weight:900; color:#0369A1;">${w.jp}</div>
              <div style="font-size:0.85rem; font-weight:700; color:#475569; font-weight:600; margin:0.15rem 0;">${w.romaji}</div>
              <div style="font-size:0.85rem; color:#475569;">${w.meaning}</div>
            </div>
            <button type="button" class="btn-latihan-speaker" onclick="event.stopPropagation(); speakJapanese('${w.audio}')">Audio</button>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// 6. Modul Kaidah Dakuon Katakana (Pelajaran 3 Step 5)
function renderKatakanaDakuonStep(lesson) {
  return `
    <div class="step-header-banner">
      <span class="step-label-pill">Langkah 5 • Kaidah Katakana</span>
      <h2 class="step-main-title">Kaidah Penulisan Nama Orang Asing</h2>
      <p class="step-desc-text">Panduan penulisan kata serapan dan nama asing ke Katakana:</p>
    </div>

    <div class="nihongo-study-card">
      <div style="background:#F0F9FF; border:1px solid #BAE6FD; border-radius:12px; padding:1.5rem; margin-bottom:1.5rem;">
        <h4 style="font-size:1.05rem; font-weight:700; color:#0369A1; margin:0 0 0.5rem 0;">Nama Orang Indonesia Wajib Ditulis Katakana:</h4>
        <p style="color:#0C4A6E; font-size:0.92rem; line-height:1.6; margin:0 0 1rem 0;">
          Karena nama non-Jepang berasal dari bahasa asing, penulisannya wajib menggunakan Katakana yang paling mendekati bunyi aslinya:
        </p>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:0.8rem;">
          <div style="background:#FFFFFF; border:1px solid #BAE6FD; border-radius:10px; padding:0.8rem;">
            <div style="font-size:0.82rem; color:#64748B;">Nama "Budi"</div>
            <div style="font-size:1.35rem; font-weight:900; color:#0369A1;">ブディ</div>
          </div>
          <div style="background:#FFFFFF; border:1px solid #BAE6FD; border-radius:10px; padding:0.8rem;">
            <div style="font-size:0.82rem; color:#64748B;">Nama "Siti"</div>
            <div style="font-size:1.35rem; font-weight:900; color:#0369A1;">シティ</div>
          </div>
          <div style="background:#FFFFFF; border:1px solid #BAE6FD; border-radius:10px; padding:0.8rem;">
            <div style="font-size:0.82rem; color:#64748B;">Negara "Indonesia"</div>
            <div style="font-size:1.35rem; font-weight:900; color:#0369A1;">インドネシア</div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// 7. Modul Kata Tunjuk Benda Kore, Sore, Are, Dore (Pelajaran 7 Step 3)
function renderKoreSoreAreStep(lesson) {
  const cards = [
    {
      tag: 'Dekat Saya (Pembicara)',
      jp: 'これ',
      romaji: 'Kore',
      meaning: 'Ini (benda berada di dekat orang yang sedang berbicara).',
      example: 'これ は ほん です。(Ini adalah buku).',
      audio: 'これはほんです'
    },
    {
      tag: 'Dekat Lawan Bicara',
      jp: 'それ',
      romaji: 'Sore',
      meaning: 'Itu (benda berada di dekat orang yang diajak bicara).',
      example: 'それ は かばん です。(Itu adalah tasmu).',
      audio: 'それはかばんです'
    },
    {
      tag: 'Jauh dari Keduanya',
      jp: 'あれ',
      romaji: 'Are',
      meaning: 'Itu jauh di sana (benda berada jauh dari saya maupun kamu).',
      example: 'あれ は えき です。(Itu di seberang sana stasiun).',
      audio: 'あれはえきです'
    },
    {
      tag: 'Kata Tanya',
      jp: 'どれ',
      romaji: 'Dore',
      meaning: 'Yang mana? (menanyakan pilihan di antara beberapa benda).',
      example: 'あなた の かさ は どれ ですか？(Payungmu yang mana?).',
      audio: 'あなたの傘はどれですか'
    }
  ];

  return `
    <div class="step-header-banner">
      <span class="step-label-pill">Langkah 3 • Kata Tunjuk Benda</span>
      <h2 class="step-main-title">Pola Ko-So-A-Do: Kore, Sore, Are, Dore</h2>
      <p class="step-desc-text">Kata tunjuk benda berdasarkan jarak posisi pembicara dan lawan bicara:</p>
    </div>

    <div class="nihongo-study-card">
      <div class="ko-so-a-do-grid">
        ${cards.map(c => `
          <div class="ko-so-a-do-card" onclick="speakJapanese('${c.audio}')">
            <span class="ko-so-a-do-tag">${c.tag}</span>
            <div class="ko-so-a-do-jp">${c.jp}</div>
            <div class="ko-so-a-do-romaji">${c.romaji}</div>
            <div class="ko-so-a-do-meaning">${c.meaning}</div>
            <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:0.7rem; font-size:0.85rem; color:#0F172A; margin-bottom:0.75rem;">
              <strong>Contoh: </strong>${c.example}
            </div>
            <button type="button" class="ko-so-a-do-btn">
              <span>Dengar Audio Pelafalan</span>
            </button>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// 8. Modul Kono + Benda & Partikel No (Pelajaran 7 Step 4)
function renderKonoNoStep(lesson) {
  return `
    <div class="step-header-banner">
      <span class="step-label-pill">Langkah 4 • Kepemilikan</span>
      <h2 class="step-main-title">Penjelas Kono + Benda &amp; Partikel Kepemilikan の (No)</h2>
      <p class="step-desc-text">Pola penunjuk spesifik dan partikel kepemilikan No:</p>
    </div>

    <div class="nihongo-study-card">
      <div class="grammar-formula-box" style="background:#FFFBEB; border:1px solid #FCD34D; border-radius:14px; padding:1.2rem; margin-bottom:1.5rem;">
        <div style="font-size:0.8rem; font-weight:700; text-transform:uppercase; color:#92400E; margin-bottom:0.3rem;">Rumus Pola:</div>
        <div style="font-size:1.25rem; font-weight:700; color:#78350F; font-family:'Noto Sans JP', sans-serif;">この [Benda] • [Pemilik] の [Benda]</div>
        <div style="font-size:0.88rem; color:#92400E; margin-top:0.3rem;">Kore berdiri sendiri (Kore wa kasa desu). Kono wajib ditempel kata benda (Kono kasa wa watashi no desu).</div>
      </div>

      <div style="display:flex; flex-direction:column; gap:1rem;">
        <div class="study-dialogue-card" onclick="speakJapanese('このかさはわたしのです')" style="cursor:pointer; background:#FFFFFF; border:1px solid #E2E8F0; border-radius:14px; padding:1.2rem; display:flex; align-items:center; justify-content:space-between;">
          <div>
            <div style="font-family:'Noto Sans JP', sans-serif; font-size:1.35rem; font-weight:700; color:#0F172A;">この かさ は わたし の です。</div>
            <div style="font-size:0.86rem; font-weight:700; color:#475569; font-weight:600; margin:0.2rem 0;">Kono kasa wa watashi no desu.</div>
            <div style="font-size:0.92rem; color:#475569;">Payung ini adalah milik saya.</div>
          </div>
          <button type="button" class="btn-latihan-speaker">Audio</button>
        </div>

        <div class="study-dialogue-card" onclick="speakJapanese('それはだれのかさですか')" style="cursor:pointer; background:#FFFFFF; border:1px solid #E2E8F0; border-radius:14px; padding:1.2rem; display:flex; align-items:center; justify-content:space-between;">
          <div>
            <div style="font-family:'Noto Sans JP', sans-serif; font-size:1.35rem; font-weight:700; color:#0F172A;">それ は だれ の かさ ですか？</div>
            <div style="font-size:0.86rem; font-weight:700; color:#475569; font-weight:600; margin:0.2rem 0;">Sore wa dare no kasa desu ka?</div>
            <div style="font-size:0.92rem; color:#475569;">Itu payung milik siapa ya?</div>
          </div>
          <button type="button" class="btn-latihan-speaker">Audio</button>
        </div>

        <div class="study-dialogue-card" onclick="speakJapanese('これはたなかさんのほんです')" style="cursor:pointer; background:#FFFFFF; border:1px solid #E2E8F0; border-radius:14px; padding:1.2rem; display:flex; align-items:center; justify-content:space-between;">
          <div>
            <div style="font-family:'Noto Sans JP', sans-serif; font-size:1.35rem; font-weight:700; color:#0F172A;">これ は たなかさん の ほん です。</div>
            <div style="font-size:0.86rem; font-weight:700; color:#475569; font-weight:600; margin:0.2rem 0;">Kore wa Tanaka-san no hon desu.</div>
            <div style="font-size:0.92rem; color:#475569;">Ini adalah buku milik Tuan Tanaka.</div>
          </div>
          <button type="button" class="btn-latihan-speaker">Audio</button>
        </div>
      </div>
    </div>
  `;
}

// 9. Modul Tanya Jawab Kepemilikan (Pelajaran 7 Step 5)
function renderKoreQuizPreviewStep(lesson) {
  return `
    <div class="step-header-banner">
      <span class="step-label-pill">Langkah 5 • Tanya Jawab</span>
      <h2 class="step-main-title">Praktek Singkat Tanya Jawab Kepemilikan</h2>
      <p class="step-desc-text">Simulasi percakapan menanyakan barang yang tertinggal:</p>
    </div>

    <div class="nihongo-study-card">
      <div style="background:#FAF6F0; border:1px solid #E2D7CC; border-radius:12px; padding:1.5rem; margin-bottom:1.5rem;">
        <h4 style="font-size:1.1rem; font-weight:700; color:#64554B; margin:0 0 0.8rem 0;">Dialog Bertanya Pemilik Barang:</h4>
        <div style="display:flex; flex-direction:column; gap:0.9rem;">
          <div style="background:#FFFFFF; border:1px solid #E2D7CC; border-radius:12px; padding:0.9rem;">
            <span style="font-size:0.75rem; font-weight:700; color:#BA3D27; text-transform:uppercase;">Tanya</span>
            <div style="font-size:1.1rem; font-weight:700; color:#0F172A; margin:0.2rem 0;">すみません、これ は リンさん の ですか？</div>
            <div style="font-size:0.85rem; color:#64748B;">Permisi, apakah ini milik Rin?</div>
          </div>
          <div style="background:#FFFFFF; border:1px solid #E2D7CC; border-radius:12px; padding:0.9rem;">
            <span style="font-size:0.75rem; font-weight:700; color:#16A34A; text-transform:uppercase;">Jawaban Ya</span>
            <div style="font-size:1.1rem; font-weight:700; color:#0F172A; margin:0.2rem 0;">はい、わたし の です。ありがとう ございます！</div>
            <div style="font-size:0.85rem; color:#64748B;">Ya, itu milik saya. Terima kasih banyak!</div>
          </div>
          <div style="background:#FFFFFF; border:1px solid #E2D7CC; border-radius:12px; padding:0.9rem;">
            <span style="font-size:0.75rem; font-weight:700; color:#DC2626; text-transform:uppercase;">Jawaban Bukan</span>
            <div style="font-size:1.1rem; font-weight:700; color:#0F172A; margin:0.2rem 0;">いいえ、わたし の じゃ ありません。</div>
            <div style="font-size:0.85rem; color:#64748B;">Bukan, ini bukan milik saya.</div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// Traditional Japanese Color Palettes (Cycle across cards)
const JAPAN_THEMES = ['theme-aizome', 'theme-matcha', 'theme-shu', 'theme-yamabuki', 'theme-fuji', 'theme-sakura'];

// Helper to convert Japanese words in text to audio chips
function enhanceTextWithAudioChips(text) {
  if (!text) return '';
  let processed = escapeHtml(text);

  // 1. Match terms in parentheses like (お辞儀 / Ojigi) or (Haru - 春)
  processed = processed.replace(/\(([\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\w\s°–—\/\-\.\:]+)\)/g, (match, inner) => {
    const hasJp = /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff]/.test(inner);
    const hasRomajiKey = /\b(Eshaku|Keirei|Saikeirei|Shiki|Haru|Natsu|Aki|Fuyu|Honshu|Hokkaido|Kyushu|Shikoku|Tokyo|Kyoto|Osaka|Genkan|Tatami|Surippa|Itadakimasu|Gochisousama|Hanami|Hanabi|Yukata|Momiji|Sanma|Ojigi|Nisshoki|Hinomaru|Nihongo|Yen|Yokohama|Nagoya|Sapporo|Matsuri|Onsen|Fujisan|Kimono)\b/i.test(inner);
    if (hasJp || hasRomajiKey) {
      const cleanVoice = inner.split(/[:\/\-–—]/)[0].trim();
      return `<button type="button" class="jp-audio-chip" onclick="speakJapanese('${escapeHtml(cleanVoice)}')">
        <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:-1px;"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
        <span>${inner}</span>
      </button>`;
    }
    return `(${inner})`;
  });

  // 2. Match standalone Japanese terms or keywords (skip any <button>...</button> already built in Step 1)
  const keywordsRegex = /(<button\b[^>]*>[\s\S]*?<\/button>)|\b(Nihon|Nippon|Hokkaido|Honshu|Shikoku|Kyushu|Tokyo|Kyoto|Osaka|Yokohama|Nagoya|Sapporo|Eshaku|Keirei|Saikeirei|Shiki|Hanami|Hanabi|Momijigari|Yuki Matsuri|Shun|Tatami|Genkan|Surippa|Itadakimasu|Gochisousama|Tatebashi|Ojigi|Hinomaru|Nisshoki|Nihongo)\b/g;
  processed = processed.replace(keywordsRegex, (fullMatch, existingButton, kw) => {
    if (existingButton || !kw) return fullMatch;
    return `<button type="button" class="jp-audio-chip" onclick="speakJapanese('${escapeHtml(kw)}')">
      <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:-1px;"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
      <span>${kw}</span>
    </button>`;
  });

  return processed;
}

function extractSmartParagraphTitle(text, idx) {
  const t = text.trim();
  if (/empat pulau besar|hokkaido.*honshu/i.test(t)) return 'Empat Pulau Utama Jepang';
  if (/siswa kejuruan|siswa smk|kawasan industri/i.test(t)) return 'Relevansi Industri & Budaya Kerja';
  if (/bendera nasional|nisshoki|hinomaru/i.test(t)) return 'Bendera Nasional (Hinomaru)';
  if (/mata uang|yen|pecahan uang/i.test(t)) return 'Mata Uang Yen (円)';
  if (/bahasa resmi|nihongo|tiga rumpun aksara/i.test(t)) return 'Tiga Aksara Bahasa Jepang';
  if (/ibu kota modern|tokyo/i.test(t)) return 'Tokyo: Ibu Kota Modern & Metropolitan';
  if (/kyoto/i.test(t)) return 'Kyoto: Ibu Kota Kebudayaan & Tradisi';
  if (/osaka|yokohama|nagoya|sapporo/i.test(t)) return 'Kota-Kota Penting Lainnya di Jepang';
  if (/shiki|siklus empat musim/i.test(t)) return 'Konsep Siklus Empat Musim (Shiki)';
  if (/musim semi.*haru/i.test(t)) return 'Musim Semi (Haru) & Musim Panas (Natsu)';
  if (/musim gugur.*aki/i.test(t)) return 'Musim Gugur (Aki) & Musim Dingin (Fuyu)';
  if (/hanami/i.test(t)) return 'Tradisi Hanami di Musim Semi';
  if (/hanabi|yukata/i.test(t)) return 'Festival Hanabi & Busana Yukata';
  if (/momijigari|yuki matsuri/i.test(t)) return 'Momijigari & Festival Salju Musim Dingin';
  if (/shun|hasil bumi/i.test(t)) return 'Filosofi Kuliner Musiman (Shun)';
  if (/zaru soba|unagi|musim panas yang terik/i.test(t)) return 'Kuliner & Busana Musim Panas';
  if (/sanma|yakiimo|matsutake|musim gugur/i.test(t)) return 'Kuliner Musim Gugur & Musim Dingin';
  if (/hakikat|gestur membungkukkan badan|inti kesopanan/i.test(t)) return 'Hakikat Kesopanan Membungkuk (Ojigi)';
  if (/situasi interaksi sosial|kapan dipakai/i.test(t)) return 'Situasi Kapan Ojigi Digunakan';
  if (/siswa smk.*magang|kenshuusei/i.test(t)) return 'Pentingnya Ojigi bagi Siswa SMK & Magang';
  if (/cara membungkuk yang benar|berdiri tegak/i.test(t)) return 'Postur & Sudut Membungkuk yang Benar';
  if (/posisi tangan/i.test(t)) return 'Posisi Tangan Pria & Wanita';
  if (/kesalahan umum|kubiorigi|mokurei/i.test(t)) return '3 Kesalahan Fatal yang Wajib Dihindari';

  const defaultTitles = [
    'Pengantar & Konsep Dasar',
    'Karakteristik & Pembahasan Inti',
    'Penerapan Praktis & Konteks Lapangan',
    'Wawasan Tambahan'
  ];
  return defaultTitles[idx] || `Poin ${idx + 1}`;
}

function parseSectionIntoCards(sec) {
  const desc = (sec.desc || '').trim();
  if (!desc) return [];

  const lines = desc.split('\n');
  const items = [];
  let introLines = [];
  let currentItem = null;

  lines.forEach(line => {
    const trimmed = line.trim();
    if (!trimmed) return;
    const numMatch = trimmed.match(/^(\d+)[\.\)]\s*(.+)$/);
    if (numMatch) {
      if (currentItem) items.push(currentItem);
      currentItem = {
        type: 'numbered',
        num: numMatch[1],
        title: numMatch[2],
        body: []
      };
    } else if (currentItem) {
      currentItem.body.push(trimmed);
    } else {
      introLines.push(trimmed);
    }
  });
  if (currentItem) items.push(currentItem);

  const cards = [];

  if (items.length > 0) {
    if (introLines.length > 0) {
      cards.push({
        type: 'overview',
        pill: 'Konsep Dasar',
        title: sec.title ? sec.title.replace(/^Sub\s+[\d\.\s&]+:\s*/i, '').trim() : 'Pemahaman Utama',
        body: introLines.join('\n\n')
      });
    }

    items.forEach(it => {
      let cardTitle = it.title;
      let cardBody = it.body.join('\n\n');

      let colonIdx = -1;
      let inParen = 0;
      for (let i = 0; i < it.title.length; i++) {
        if (it.title[i] === '(') inParen++;
        else if (it.title[i] === ')') inParen--;
        else if (it.title[i] === ':' && inParen === 0) {
          colonIdx = i;
          break;
        }
      }

      if (colonIdx !== -1) {
        cardTitle = it.title.substring(0, colonIdx).trim();
        const remainder = it.title.substring(colonIdx + 1).trim();
        cardBody = remainder + (cardBody ? '\n\n' + cardBody : '');
      }

      cards.push({
        type: 'item',
        pill: `Poin ${it.num}`,
        title: cardTitle,
        body: cardBody
      });
    });
  } else {
    const paragraphs = desc.split(/\n\s*\n/).filter(p => p.trim().length > 0);
    paragraphs.forEach((p, idx) => {
      cards.push({
        type: 'paragraph',
        pill: `Poin ${idx + 1}`,
        title: extractSmartParagraphTitle(p, idx),
        body: p.trim()
      });
    });
  }

  return cards;
}

function getSectionMiniChallenge(sec) {
  const text = ((sec.title || '') + ' ' + (sec.desc || '')).toLowerCase();

  if (text.includes('eshaku') || text.includes('keirei') || text.includes('saikeirei') || text.includes('tiga tingkat ojigi')) {
    return {
      prompt: 'Berapa derajat sudut bungkukan Keirei yang tepat saat menyapa guru di sekolah atau atasan di tempat kerja?',
      options: [
        { text: '15 derajat (Eshaku)', isCorrect: false, feedback: '15° adalah Eshaku untuk sapaan kasual kepada rekan sebaya.' },
        { text: '30 derajat (Keirei)', isCorrect: true, feedback: 'Tepat sekali! 30° adalah bungkukan Keirei penuh hormat untuk guru, atasan, dan tamu.' },
        { text: '45 derajat (Saikeirei)', isCorrect: false, feedback: '45° adalah Saikeirei untuk permohonan maaf fatal atau rasa syukur mendalam.' }
      ]
    };
  }

  if (text.includes('apa itu ojigi') || text.includes('kapan dipakai')) {
    return {
      prompt: 'Mengapa masyarakat Jepang lebih memilih tradisi membungkuk (Ojigi) daripada berjabat tangan?',
      options: [
        { text: 'Menghormati ruang pribadi (Ma) & ketulusan tanpa kontak fisik', isCorrect: true, feedback: 'Benar! Ojigi menunjukkan rasa hormat dan ketulusan tanpa melanggar batas ruang pribadi lawan bicara.' },
        { text: 'Karena tangan harus selalu memegang tas kerja', isCorrect: false, feedback: 'Kurang tepat. Ojigi adalah filosofi ketulusan batin dan penghormatan ruang pribadi.' }
      ]
    };
  }

  if (text.includes('tips praktis') || text.includes('kesalahan umum membungkuk') || text.includes('posisi tangan')) {
    return {
      prompt: 'Saat membungkuk, kesalahan umum "Mokurei" adalah ketika seseorang...',
      options: [
        { text: 'Membungkuk sambil mendongakkan leher menatap mata lawan bicara', isCorrect: true, feedback: 'Tepat! Menatap mata saat membungkuk (Mokurei) dianggap curiga atau menantang. Leher harus lurus seirama punggung.' },
        { text: 'Membungkuk terlalu dalam hingga 90 derajat', isCorrect: false, feedback: 'Kurang tepat. Mokurei adalah kesalahan mendongakkan leher menatap mata lawan bicara.' }
      ]
    };
  }

  if (text.includes('empat pulau') || text.includes('letak geografis')) {
    return {
      prompt: 'Pulau manakah di Jepang yang terbentang paling utara dan terkenal dengan musim dingin bersalju lebat?',
      options: [
        { text: 'Honshu', isCorrect: false, feedback: 'Honshu adalah pulau terbesar di bagian tengah peradaban Jepang.' },
        { text: 'Hokkaido', isCorrect: true, feedback: 'Tepat sekali! Hokkaido adalah pulau terbesar kedua yang berada di ujung utara Jepang.' },
        { text: 'Kyushu', isCorrect: false, feedback: 'Kyushu adalah pulau di bagian selatan yang relatif hangat.' }
      ]
    };
  }

  if (text.includes('bendera') || text.includes('mata uang') || text.includes('nisshoki')) {
    return {
      prompt: 'Apa sebutan akrab bagi bendera nasional Jepang yang memiliki piringan lingkaran merah matahari?',
      options: [
        { text: 'Hinomaru', isCorrect: true, feedback: 'Tepat! Hinomaru bermakna "lingkaran matahari", melambangkan matahari yang memancarkan energi terbit.' },
        { text: 'Kimigayo', isCorrect: false, feedback: 'Kimigayo adalah lagu kebangsaan resmi Jepang, bukan bendera.' }
      ]
    };
  }

  if (text.includes('ibu kota') || text.includes('tokyo') || text.includes('kyoto')) {
    return {
      prompt: 'Sebelum dipindahkan ke Tokyo pada era Meiji, kota manakah yang menjadi ibu kota kekaisaran Jepang selama lebih dari 1.000 tahun?',
      options: [
        { text: 'Osaka', isCorrect: false, feedback: 'Osaka adalah pusat perdagangan dan kuliner, bukan ibu kota kekaisaran.' },
        { text: 'Kyoto', isCorrect: true, feedback: 'Benar sekali! Kyoto adalah ibu kota kekaisaran dan pusat tradisi Jepang selama lebih dari satu milenium.' }
      ]
    };
  }

  if (text.includes('ciri') || text.includes('shiki') || text.includes('siklus empat musim')) {
    return {
      prompt: 'Istilah bahasa Jepang untuk "Empat Musim" yang mengatur ritme kehidupan masyarakat adalah...',
      options: [
        { text: 'Shiki (四季)', isCorrect: true, feedback: 'Tepat sekali! Shiki (四季) berarti empat musim: Haru, Natsu, Aki, dan Fuyu.' },
        { text: 'Matsuri (祭り)', isCorrect: false, feedback: 'Matsuri berarti festival atau perayaan rakyat.' }
      ]
    };
  }

  if (text.includes('hanami') || text.includes('hanabi') || text.includes('kegiatan tiap musim')) {
    return {
      prompt: 'Tradisi piknik berkumpul di bawah pepohonan sakura mekar saat musim semi disebut...',
      options: [
        { text: 'Hanami (花見)', isCorrect: true, feedback: 'Tepat! Hanami secara harfiah bermakna "melihat bunga" (sakura).' },
        { text: 'Hanabi (花火)', isCorrect: false, feedback: 'Hanabi bermakna kembang api, yang merupakan festival musim panas.' }
      ]
    };
  }

  if (text.includes('shun') || text.includes('kuliner musiman') || text.includes('pakaian')) {
    return {
      prompt: 'Konsep filosofi masyarakat Jepang dalam mengonsumsi hasil bumi pada masa panen terbaiknya disebut...',
      options: [
        { text: 'Shun (旬)', isCorrect: true, feedback: 'Tepat! Konsep Shun mengagungkan kesegaran makanan yang dipanen tepat pada musim terbaiknya.' },
        { text: 'Bento (弁当)', isCorrect: false, feedback: 'Bento adalah kotak bekal makanan siap santap.' }
      ]
    };
  }

  if (text.includes('genkan') || text.includes('tatami') || text.includes('surippa')) {
    return {
      prompt: 'Aturan etika penting saat melangkah di atas tikar Tatami (畳) adalah...',
      options: [
        { text: 'Melepas sandal ruangan (hanya kaus kaki atau kaki telanjang)', isCorrect: true, feedback: 'Tepat! Tikar tatami sangat alami dan rentan rusak, sehingga sandal ruangan (surippa) wajib dilepas.' },
        { text: 'Memakai sepatu luar agar tidak dingin', isCorrect: false, feedback: 'Salah besar! Sepatu luar dilarang keras melampaui batas area Genkan.' }
      ]
    };
  }

  if (text.includes('sumpit') || text.includes('hashi') || text.includes('tatebashi')) {
    return {
      prompt: 'Mengapa pantangan "Tatebashi" (menancapkan sumpit tegak di nasi) dilarang keras di meja makan Jepang?',
      options: [
        { text: 'Karena menyerupai dupa pada upacara kematian / pemakaman', isCorrect: true, feedback: 'Tepat sekali! Menancapkan sumpit tegak lurus menyerupai ritual dupa persemayaman jenazah dalam tradisi Buddha.' },
        { text: 'Karena membuat mangkuk mudah pecah', isCorrect: false, feedback: 'Kurang tepat. Alasan utamanya adalah tabu budaya yang menyerupai dupa pemakaman.' }
      ]
    };
  }

  return {
    prompt: 'Apakah kamu sudah memahami poin-poin utama pada bahasan materi ini?',
    options: [
      { text: 'Sudah mengerti dengan baik', isCorrect: true, feedback: 'Hebat! Teruskan ke materi atau latihan berikutnya.' },
      { text: 'Perlu membaca sekali lagi', isCorrect: false, feedback: 'Bagus! Ulas kembali kartu materi di atas dengan tenang sebelum lanjut.' }
    ]
  };
}

// Helper Render Section Standar Pelajaran (Card-Based & Interaktif)
function renderLessonSectionStep(lesson, sec, stepNum, fallbackTitle) {
  if (!sec) {
    return `
      <div class="step-header-banner">
        <span class="step-label-pill">Langkah ${stepNum}</span>
        <h2 class="step-main-title">${escapeHtml(fallbackTitle)}</h2>
      </div>
      <div class="nihongo-study-card">
        <p style="color:#64748B;">Materi pelajaran sedang disiapkan oleh guru.</p>
      </div>
    `;
  }

  const cleanSecTitle = (sec.title || fallbackTitle).replace(/^Sub\s+[\d\.\s&]+:\s*/i, '').trim();
  const cards = parseSectionIntoCards(sec);

  const tabFilterHtml = cards.length > 1 ? `
    <div class="section-card-tabs-bar">
      <button type="button" class="btn-card-tab active" id="btn-tab-card-all" onclick="filterSectionCards('all', ${cards.length})">
        <span>Semua Poin (${cards.length})</span>
      </button>
      ${cards.map((c, cIdx) => `
        <button type="button" class="btn-card-tab" id="btn-tab-card-${cIdx}" onclick="filterSectionCards(${cIdx}, ${cards.length})">
          <span>${escapeHtml(c.pill)}: ${escapeHtml(c.title.split(/[:(]/)[0].trim())}</span>
        </button>
      `).join('')}
    </div>
  ` : '';

  const cardsHtml = cards.map((c, cIdx) => {
    const themeClass = JAPAN_THEMES[cIdx % JAPAN_THEMES.length];
    const paragraphs = (c.body || '').split(/\n\s*\n/).filter(p => p.trim().length > 0);
    const bodyHtml = paragraphs.map(p => `<p>${enhanceTextWithAudioChips(p.trim())}</p>`).join('');

    return `
      <div class="study-content-card ${themeClass}" id="study-card-item-${cIdx}">
        <div class="study-card-header">
          <div class="study-card-badge-group">
            <span class="study-card-point-pill">${escapeHtml(c.pill)}</span>
            <h3 class="study-card-title">${renderRubyHtml(c.title)}</h3>
          </div>
        </div>
        <div class="study-card-body-text">
          ${bodyHtml}
        </div>
      </div>
    `;
  }).join('');

  let formulaHtml = '';
  if (sec.formula) {
    formulaHtml = `
      <div class="grammar-formula-box" style="background:#FAF7F2; border:1px solid #E2D7CC; border-radius:14px; padding:1.2rem 1.4rem; margin:1.2rem 0;">
        <div style="font-size:0.75rem; font-weight:800; text-transform:uppercase; letter-spacing:0.06em; color:#BA3D27; margin-bottom:0.35rem;">Konsep / Pola Struktur:</div>
        <div style="font-size:1.22rem; font-weight:700; color:#2B211E; font-family:'Shippori Mincho','Noto Sans JP',sans-serif; margin-bottom:0.4rem;">${renderRubyHtml(sec.formula)}</div>
        ${sec.formulaDesc ? `<div style="font-size:0.88rem; color:#5C554E; line-height:1.5;">${escapeHtml(sec.formulaDesc)}</div>` : ''}
      </div>
    `;
  }

  let dialoguesHtml = '';
  if (sec.dialogues && sec.dialogues.length > 0) {
    dialoguesHtml = `
      <div class="section-dialogue-list" style="margin-top:1.5rem; display:flex; flex-direction:column; gap:0.9rem;">
        <div style="font-size:0.8rem; font-weight:800; text-transform:uppercase; letter-spacing:0.06em; color:#5C554E; margin-bottom:0.2rem;">Contoh Frasa &amp; Percakapan Terapan:</div>
        ${sec.dialogues.map(d => `
          <div class="study-dialogue-card" onclick="speakJapanese('${escapeHtml(d.audio || stripRubyForAudio(d.jp))}')" style="cursor:pointer; background:#FFFFFF; border:1px solid #E8DEC8; border-radius:14px; padding:1.1rem 1.3rem; display:flex; align-items:center; justify-content:space-between; gap:1rem; transition:all 0.2s;">
            <div style="flex:1;">
              <div style="font-family:'Shippori Mincho','Noto Sans JP',serif; font-size:1.28rem; font-weight:700; color:#2B211E; margin-bottom:0.25rem;">${renderRubyHtml(d.jp)}</div>
              <div style="font-size:0.88rem; font-weight:600; color:#2B577A; margin-bottom:0.3rem;">${escapeHtml(d.romaji)}</div>
              <div style="font-size:0.92rem; color:#5C554E;">${escapeHtml(d.meaning)}</div>
            </div>
            <button type="button" class="btn-latihan-speaker" onclick="event.stopPropagation(); speakJapanese('${escapeHtml(d.audio || stripRubyForAudio(d.jp))}')">
              <svg viewBox="0 0 24 24" style="width:14px; height:14px; fill:none; stroke:currentColor; stroke-width:2.2; stroke-linecap:round; stroke-linejoin:round; vertical-align:-2px; margin-right:4px;"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
              <span>Audio</span>
            </button>
          </div>
        `).join('')}
      </div>
    `;
  }

  const challenge = getSectionMiniChallenge(sec);
  const challengeHtml = challenge ? `
    <div class="section-mini-challenge-box">
      <div class="mini-challenge-topbar">
        <span class="mini-challenge-pill">Uji Ingatan Cepat • Interaktif</span>
      </div>
      <div class="mini-challenge-prompt">${escapeHtml(challenge.prompt)}</div>
      <div class="mini-challenge-options-row">
        ${challenge.options.map(opt => `
          <button type="button" class="btn-mini-opt" onclick="handleMiniChallengeOption(this, ${opt.isCorrect}, '${escapeHtml(opt.feedback)}')">
            <span>${escapeHtml(opt.text)}</span>
          </button>
        `).join('')}
      </div>
      <div class="mini-challenge-feedback"></div>
    </div>
  ` : '';

  return `
    <div class="step-header-banner">
      <span class="step-label-pill">Langkah ${stepNum} • Materi Inti</span>
      <h2 class="step-main-title">${escapeHtml(cleanSecTitle)}</h2>
      <p class="step-desc-text">Pelajari konsep dan pemahaman materi inti secara terstruktur di bawah ini:</p>
    </div>

    <div class="nihongo-study-card">
      ${tabFilterHtml}
      <div class="study-cards-wrapper" id="section-cards-wrapper">
        ${cardsHtml}
      </div>
      ${formulaHtml}
      ${dialoguesHtml}
      ${challengeHtml}
    </div>
  `;
}

// ----------------------------------------------------
// STEP 6: LATIHAN KOSAKATA MODUL
// ----------------------------------------------------
const LESSON_VOCAB_ROMAJI_KEY = 'lesson_vocab_romaji_visible';

function getLessonVocabRomajiVisible() {
  try {
    const saved = localStorage.getItem(LESSON_VOCAB_ROMAJI_KEY);
    return saved === null ? true : saved === 'true';
  } catch (e) {
    return true;
  }
}

function toggleLessonVocabRomaji() {
  const nextVisible = !getLessonVocabRomajiVisible();
  try {
    localStorage.setItem(LESSON_VOCAB_ROMAJI_KEY, nextVisible ? 'true' : 'false');
  } catch (e) {}

  const btn = document.getElementById('lesson-vocab-romaji-switch');
  if (btn) {
    btn.setAttribute('aria-checked', nextVisible ? 'true' : 'false');
  }

  const grid = document.getElementById('lesson-vocab-grid');
  if (grid) {
    grid.classList.toggle('is-romaji-hidden', !nextVisible);
  }
}
window.toggleLessonVocabRomaji = toggleLessonVocabRomaji;

function playLessonVocabAudio(cardOrBtn, event, audioText) {
  if (event && typeof event.stopPropagation === 'function') {
    event.stopPropagation();
  }
  const card = cardOrBtn && cardOrBtn.closest ? cardOrBtn.closest('.lesson-vocab-card') : null;
  if (card) {
    document.querySelectorAll('.lesson-vocab-card.is-playing').forEach(function (el) {
      el.classList.remove('is-playing');
    });
    card.classList.add('is-playing');
    setTimeout(function () {
      card.classList.remove('is-playing');
    }, 900);
  }
  if (typeof window.speakJapanese === 'function' && audioText) {
    window.speakJapanese(audioText);
  }
}
window.playLessonVocabAudio = playLessonVocabAudio;

function renderStepLatihan(lesson) {
  const vocabList = (lesson && Array.isArray(lesson.vocabList)) ? lesson.vocabList : [];
  const showRomaji = getLessonVocabRomajiVisible();

  const cardsHtml = vocabList.length > 0
    ? vocabList.map(function (v) {
        const rawJp = v.jp || '';
        const audioRaw = v.audio || stripRubyForAudio(rawJp);
        const safeAudioAttr = escapeHtml(audioRaw).replace(/'/g, '&#39;');
        const jpHtml = renderRubyHtml(rawJp);
        const romajiHtml = v.romaji ? `<div class="lesson-vocab-romaji">${escapeHtml(v.romaji)}</div>` : '';
        const meaningHtml = v.meaning ? `<div class="lesson-vocab-meaning">${escapeHtml(v.meaning)}</div>` : '';

        return `
          <div class="lesson-vocab-card">
            <div class="lesson-vocab-body">
              <div class="lesson-vocab-jp">${jpHtml}</div>
              ${romajiHtml}
              ${meaningHtml}
            </div>
            <button type="button" class="lesson-vocab-audio-btn"
                    aria-label="Dengarkan pelafalan ${safeAudioAttr}"
                    onclick="playLessonVocabAudio(this, event, '${safeAudioAttr}')">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
              </svg>
              <span>Audio</span>
            </button>
          </div>
        `;
      }).join('')
    : `<div class="lesson-vocab-empty">Belum ada daftar kosakata pada modul ini.</div>`;

  return `
    <div class="step-header-banner">
      <span class="step-label-pill">Langkah • Latihan Kosakata</span>
      <h2 class="step-main-title">Latihan Interaktif Kosakata Modul Ini</h2>
      <p class="step-desc-text">Daftar kosakata modul. Tekan tombol Audio untuk mendengarkan pelafalan:</p>
    </div>

    <div class="nihongo-study-card lesson-vocab-card-shell">
      <div class="lesson-vocab-toolbar">
        <span class="lesson-vocab-count">${vocabList.length} Kosakata Modul</span>
        <button type="button"
                id="lesson-vocab-romaji-switch"
                class="lesson-vocab-switch"
                role="switch"
                aria-checked="${showRomaji ? 'true' : 'false'}"
                onclick="toggleLessonVocabRomaji()"
                title="Tampilkan atau sembunyikan Romaji">
          <span>Romaji</span>
          <span class="lesson-vocab-switch-track" aria-hidden="true">
            <span class="lesson-vocab-switch-thumb"></span>
          </span>
        </button>
      </div>

      <div class="lesson-vocab-grid ${showRomaji ? '' : 'is-romaji-hidden'}" id="lesson-vocab-grid">
        ${cardsHtml}
      </div>
    </div>
  `;
}

function getSavedLessonQuiz(lessonId) {
  try {
    const raw = localStorage.getItem('sijapanese_lesson_quiz_' + lessonId);
    if (raw) return JSON.parse(raw);
  } catch (e) { }
  return null;
}
window.getSavedLessonQuiz = getSavedLessonQuiz;

// ----------------------------------------------------
// STEP 7: KUIS (KUIS PEMAHAMAN BERHADIAH POIN)
// ----------------------------------------------------
let currentActiveQuizIndex = 0;

// ----------------------------------------------------
// STEP 7: KUIS EVALUASI (CARD-BY-CARD INTERACTIVE FLOW)
// ----------------------------------------------------
function renderStepKuis(lesson) {
  const quizList = lesson.quiz || [];
  const savedQuiz = getSavedLessonQuiz(lesson.id);
  const isAlreadyDone = !!savedQuiz;

  if (isAlreadyDone && savedQuiz.answers) {
    currentLessonQuizAnswers = { ...savedQuiz.answers };
  } else {
    currentLessonQuizAnswers = {};
    currentActiveQuizIndex = 0;
  }

  const answeredCount = Object.keys(currentLessonQuizAnswers).length;
  const totalQuestions = quizList.length || 1;

  const displayScore = isAlreadyDone ? savedQuiz.score : 0;
  const displayGrade = isAlreadyDone ? savedQuiz.grade : 'Grade -';
  const displayCorrect = isAlreadyDone ? savedQuiz.correctCount : 0;
  const displayWrong = isAlreadyDone ? savedQuiz.wrongCount : 0;

  const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

  const questionsHtml = quizList.map((item, qIdx) => {
    const ans = currentLessonQuizAnswers[qIdx];
    const hasAnswered = ans !== undefined;
    const isCorrect = hasAnswered && ans.isCorrect;
    const selectedIdx = hasAnswered ? ans.selectedOptIdx : null;
    const isVisible = isAlreadyDone || (qIdx === currentActiveQuizIndex);

    let cardExtraClass = '';
    if (hasAnswered) {
      cardExtraClass = isCorrect ? 'answered-correct' : 'answered-wrong';
    }

    const cleanQuestionText = (item.q || '').replace(/^Soal\s+\d+\s*:\s*/i, '');

    return `
      <div class="lesson-quiz-item-card ${cardExtraClass}" id="lesson-quiz-card-${qIdx}" style="display: ${isVisible && !isAlreadyDone ? 'block' : 'none'};">
        <div class="quiz-item-header">
          <span class="quiz-q-badge">Soal ${qIdx + 1} dari ${totalQuestions}</span>
          <div id="quiz-status-badge-${qIdx}">
            ${hasAnswered ? (isCorrect ? '<span style="font-size:0.82rem; font-weight:700; color:#16A34A;">✓ Jawaban Tepat</span>' : '<span style="font-size:0.82rem; font-weight:700; color:#DC2626;">✗ Belum Tepat</span>') : ''}
          </div>
        </div>

        <div class="quiz-q-prompt">${renderRubyHtml(cleanQuestionText)}</div>

        ${item.audio ? `
          <button type="button" class="btn-quiz-audio-mini" onclick="speakJapanese('${escapeHtml(stripRubyForAudio(item.audio))}')">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
            <span>Dengarkan Soal (Audio)</span>
          </button>
        ` : ''}

        <div class="quiz-options-list">
          <sakuga-radio
            id="lesson-quiz-radio-${qIdx}"
            class="lesson-quiz-sakuga ${hasAnswered ? (isCorrect ? 'is-correct' : 'is-wrong') : ''}"
            label="Pilih jawaban soal ${qIdx + 1}"
            ${hasAnswered ? `value="${selectedIdx}" disabled` : (isAlreadyDone ? 'disabled' : '')}
            onchange="handleLessonQuizAnswer(${qIdx}, parseInt(this.value, 10))"
          >
            ${item.options.map((optText, optIdx) => {
              const letter = OPTION_LETTERS[optIdx] || String(optIdx + 1);
              const cleanOptText = optText.replace(/^[A-D][\.\:\)]\s*/i, '').replace(/<[^>]+>/g, '');
              const isSel = hasAnswered && optIdx === selectedIdx;
              return `<option value="${optIdx}"${isSel ? ' selected' : ''}>${letter}. ${escapeHtml(cleanOptText)}</option>`;
            }).join('')}
          </sakuga-radio>
        </div>

        <div class="quiz-item-feedback ${hasAnswered ? 'show ' + (isCorrect ? 'correct' : 'wrong') : ''}" id="quiz-feedback-${qIdx}">
          ${hasAnswered ? (
            isCorrect
              ? `<strong>Tepat Sekali!</strong> ${escapeHtml(item.explanation || 'Pemahaman kamu mengenai konsep ini sudah tepat.')}`
              : `<strong>Kurang Tepat.</strong> Jawaban yang benar adalah: "<strong>${escapeHtml(item.options[item.correctIndex !== undefined ? item.correctIndex : item.answer].replace(/^[A-D][\.\:\)]\s*/i, ''))}</strong>". ${escapeHtml(item.explanation || '')}`
          ) : ''}
        </div>

        <div class="quiz-action-bar" id="quiz-action-bar-${qIdx}" style="display: ${!isAlreadyDone ? 'flex' : 'none'}; justify-content: space-between; align-items: center; gap: 0.75rem; width: 100%; margin-top: 1.5rem;">
          ${qIdx > 0 ? `
            <button type="button" class="btn-quiz-prev-question" onclick="goToNextQuizQuestion(${qIdx - 1})" style="background:#FFFFFF; color:#2B211E; border:1px solid #E8DEC8; border-radius:10px; padding:0.75rem 1.25rem; font-size:0.92rem; font-weight:600; cursor:pointer; display:inline-flex; align-items:center; gap:0.5rem;">
              <span>&larr; Soal Sebelumnya</span>
            </button>
          ` : '<div></div>'}
          
          ${qIdx < totalQuestions - 1 ? `
            <button type="button" class="btn-quiz-next-question" onclick="goToNextQuizQuestion(${qIdx + 1})" style="background:#B33E2B; color:#FFFFFF; border:none; border-radius:10px; padding:0.75rem 1.35rem; font-size:0.92rem; font-weight:700; cursor:pointer; display:inline-flex; align-items:center; gap:0.5rem;">
              <span>Soal Berikutnya (${qIdx + 2}/${totalQuestions}) &rarr;</span>
            </button>
          ` : `
            <button type="button" class="btn-quiz-next-question btn-quiz-submit-final" onclick="showQuizSummaryCard(${lesson.id})" style="background:#B33E2B; color:#FFFFFF; border:none; border-radius:10px; padding:0.75rem 1.35rem; font-size:0.92rem; font-weight:700; cursor:pointer; display:inline-flex; align-items:center; gap:0.5rem;">
              <span>Selesai & Kumpulkan Kuis &rarr;</span>
            </button>
          `}
        </div>
      </div>
    `;
  }).join('');

  setTimeout(() => {
    quizList.forEach((item, qIdx) => {
      const ans = currentLessonQuizAnswers[qIdx];
      if (ans !== undefined) {
        const cIdx = item.correctIndex !== undefined ? item.correctIndex : item.answer;
        applySakugaQuizOptionColors(document.getElementById(`lesson-quiz-radio-${qIdx}`), cIdx, ans.selectedOptIdx);
      }
    });
  }, 0);

  return `
    <div class="step-header-banner">
      <span class="step-label-pill">Langkah 7 • Kuis Evaluasi</span>
      <h2 class="step-main-title">Kuis Pemahaman Modul</h2>
      <p class="step-desc-text">Uji pemahamanmu dengan menjawab pertanyaan evaluasi di bawah ini secara mandiri.</p>
    </div>

    <div class="nihongo-quiz-wrapper">
      <!-- Bilah Progres Kuis Atas -->
      <div class="quiz-top-progress-card" id="quiz-top-progress-card" style="display: ${isAlreadyDone ? 'none' : 'block'};">
        <div class="quiz-progress-meta-row">
          <div class="quiz-step-indicator">
            <span id="quiz-progress-step-text">Soal 1 dari ${totalQuestions}</span>
          </div>
          <div class="quiz-score-pill" id="quiz-progress-kkm-pill">KKM Lulus: 70%</div>
        </div>
        <div class="quiz-progress-track">
          <div class="quiz-progress-fill" id="quiz-progress-fill-bar" style="width: ${Math.round((1 / totalQuestions) * 100)}%;"></div>
        </div>
        <div class="quiz-question-number-pills" id="quiz-question-number-pills" style="display:flex; gap:0.5rem; margin-top:0.85rem; padding-top:0.85rem; border-top:1px dashed #E8DEC8; flex-wrap:wrap;">
          ${quizList.map((_, pIdx) => {
            const isAns = currentLessonQuizAnswers[pIdx] !== undefined;
            const isCur = pIdx === currentActiveQuizIndex;
            return `<button type="button" class="quiz-q-pill-btn ${isCur ? 'active' : ''} ${isAns ? 'answered' : ''}" id="quiz-q-pill-${pIdx}" onclick="goToNextQuizQuestion(${pIdx})" aria-label="Buka Soal ${pIdx + 1}" style="width:34px; height:34px; border-radius:8px; border:1px solid ${isCur ? '#B33E2B' : (isAns ? '#B7D7C2' : '#E5DCD2')}; background:${isCur ? '#B33E2B' : (isAns ? '#F0F6F2' : '#FAF7F2')}; color:${isCur ? '#FFFFFF' : (isAns ? '#2B593C' : '#6B5E55')}; font-size:0.85rem; font-weight:700; cursor:pointer; display:inline-flex; align-items:center; justify-content:center; box-sizing:border-box;">${pIdx + 1}</button>`;
          }).join('')}
        </div>
      </div>

      <!-- Container Soal-Soal Kuis -->
      <div class="lesson-quiz-questions-wrap" id="lesson-quiz-questions-wrap">
        ${questionsHtml}
      </div>

      <!-- Layar Rangkuman Hasil Kuis (HANYA MUNCUL DI AKHIR / JIKA SUDAH SELESAI) -->
      <div class="quiz-final-actions-card ${isAlreadyDone ? 'show' : ''}" id="quiz-final-actions-card" style="display: ${isAlreadyDone ? 'block' : 'none'};">
        <div class="quiz-score-badge-circle">
          <span class="quiz-score-big-num" id="final-stat-score-circle">${displayScore}</span>
          <span class="quiz-score-sub-label">Nilai</span>
        </div>

        <div class="study-cta-title" id="quiz-final-title-text">${isAlreadyDone ? 'Evaluasi Telah Tuntas' : 'Kuis Berhasil Diselesaikan!'}</div>
        <div class="study-cta-desc" id="quiz-final-summary-desc">
          ${isAlreadyDone
            ? `Nilai resmi kamu: <strong>${displayScore} / 100 (${displayGrade})</strong> telah tercatat di Rapor Guru.`
            : `Kerja bagus! Kamu telah menyelesaikan seluruh soal evaluasi modul ini.`}
        </div>

        <div class="quiz-final-stats-row">
          <div class="quiz-final-stat-col">
            <span class="quiz-final-stat-val text-green" id="final-stat-correct">${displayCorrect}</span>
            <span class="quiz-final-stat-label">Jawaban Benar</span>
          </div>
          <div class="quiz-final-stat-col">
            <span class="quiz-final-stat-val text-red" id="final-stat-wrong">${displayWrong}</span>
            <span class="quiz-final-stat-label">Jawaban Salah</span>
          </div>
          <div class="quiz-final-stat-col">
            <span class="quiz-final-stat-val text-amber" id="final-stat-points">${displayGrade}</span>
            <span class="quiz-final-stat-label">Predikat Nilai</span>
          </div>
        </div>

        <div class="quiz-final-btn-group">
          <button type="button" class="btn-quiz-action-back" onclick="retakeLessonQuiz(${lesson.id})">
            <span>Ulangi Kuis ↺</span>
          </button>
          <button type="button" class="btn-quiz-next-question" onclick="goToLessonStep(currentLessonStepIndex + 1)">
            <span>Lanjut: Wawasan Budaya &rarr;</span>
          </button>
        </div>
      </div>
    </div>
  `;
}

// Navigasi Pindah Soal Kuis (Step-by-step)
function goToNextQuizQuestion(nextIdx) {
  const lesson = LESSON_DETAIL_DATA[currentLessonId] || LESSON_DETAIL_DATA[1];
  const quizList = lesson.quiz || [];
  if (nextIdx >= quizList.length) {
    showQuizSummaryCard(lesson.id);
    return;
  }
  if (nextIdx < 0) return;

  // Sembunyikan soal lama
  const prevCard = document.getElementById(`lesson-quiz-card-${currentActiveQuizIndex}`);
  if (prevCard) prevCard.style.display = 'none';

  const prevPill = document.getElementById(`quiz-q-pill-${currentActiveQuizIndex}`);
  if (prevPill) prevPill.classList.remove('active');

  currentActiveQuizIndex = nextIdx;

  // Tampilkan soal baru
  const nextCard = document.getElementById(`lesson-quiz-card-${nextIdx}`);
  if (nextCard) {
    nextCard.style.display = 'block';
    nextCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  const nextPill = document.getElementById(`quiz-q-pill-${nextIdx}`);
  if (nextPill) nextPill.classList.add('active');

  // Update progress bar
  const stepText = document.getElementById('quiz-progress-step-text');
  const fillBar = document.getElementById('quiz-progress-fill-bar');
  if (stepText) stepText.textContent = `Soal ${nextIdx + 1} dari ${quizList.length}`;
  if (fillBar) fillBar.style.width = `${Math.round(((nextIdx + 1) / quizList.length) * 100)}%`;
}
window.goToNextQuizQuestion = goToNextQuizQuestion;

// Tampilkan Layar Rangkuman Nilai & Rekam Hasil Akhir
function showQuizSummaryCard(lessonId) {
  const lesson = LESSON_DETAIL_DATA[currentLessonId] || LESSON_DETAIL_DATA[1];
  const quizList = lesson.quiz || [];
  const totalQuestions = quizList.length || 1;
  const correctCount = Object.values(currentLessonQuizAnswers).filter(a => a.isCorrect).length;
  const currentScore = Math.round((correctCount / totalQuestions) * 100);

  // Rekam penilaian saat user mengumpulkan/menyelesaikan kuis
  finishLessonQuiz(lesson, correctCount, totalQuestions, currentScore);

  // Sembunyikan semua kartu soal
  const cardsWrap = document.getElementById('lesson-quiz-questions-wrap');
  if (cardsWrap) cardsWrap.style.display = 'none';

  const progTop = document.getElementById('quiz-top-progress-card');
  if (progTop) progTop.style.display = 'none';

  // Tampilkan final summary card
  const finalCard = document.getElementById('quiz-final-actions-card');
  if (finalCard) {
    finalCard.style.display = 'block';
    finalCard.classList.add('show');
    finalCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
window.showQuizSummaryCard = showQuizSummaryCard;

// Ulangi Mengerjakan Kuis
function retakeLessonQuiz(lessonId) {
  try {
    localStorage.removeItem('sijapanese_lesson_quiz_' + lessonId);
  } catch (e) { }
  currentLessonQuizAnswers = {};
  currentActiveQuizIndex = 0;
  goToLessonStep(currentLessonStepIndex);
}
window.retakeLessonQuiz = retakeLessonQuiz;

function applySakugaQuizOptionColors(radioEl, correctIdx, selectedOptIdx) {
  if (!radioEl || !radioEl.shadowRoot) return;
  const labels = radioEl.shadowRoot.querySelectorAll('label');
  labels.forEach((lbl, idx) => {
    lbl.style.setProperty('opacity', '1', 'important');
    lbl.style.setProperty('cursor', 'default', 'important');
    const dot = lbl.querySelector('.dot');
    if (idx === correctIdx) {
      lbl.style.setProperty('background', '#E4F1E8', 'important');
      lbl.style.setProperty('border-color', '#437856', 'important');
      lbl.style.setProperty('color', '#244D33', 'important');
      if (dot) dot.style.setProperty('border-color', '#437856', 'important');
    } else if (idx === selectedOptIdx) {
      lbl.style.setProperty('background', '#FBE9E5', 'important');
      lbl.style.setProperty('border-color', '#B33E2B', 'important');
      lbl.style.setProperty('color', '#8F2F20', 'important');
      if (dot) dot.style.setProperty('border-color', '#B33E2B', 'important');
    } else {
      lbl.style.setProperty('opacity', '0.62', 'important');
    }
  });
}

// Menjawab Opsi Kuis Interaktif (Terkunci Setelah Dipilih)
function handleLessonQuizAnswer(qIdx, selectedOptIdx) {
  const lesson = LESSON_DETAIL_DATA[currentLessonId] || LESSON_DETAIL_DATA[1];
  const qItem = (lesson.quiz || [])[qIdx];
  if (!qItem) return;

  const saved = getSavedLessonQuiz(lesson.id);
  if (saved || currentLessonQuizAnswers[qIdx] !== undefined) return;

  const correctIdx = qItem.correctIndex !== undefined ? qItem.correctIndex : qItem.answer;
  const isCorrect = selectedOptIdx === correctIdx;
  currentLessonQuizAnswers[qIdx] = { isCorrect, selectedOptIdx };

  const card = document.getElementById(`lesson-quiz-card-${qIdx}`);
  const feedbackEl = document.getElementById(`quiz-feedback-${qIdx}`);
  const actionBar = document.getElementById(`quiz-action-bar-${qIdx}`);
  const statusBadge = document.getElementById(`quiz-status-badge-${qIdx}`);
  const pillBtn = document.getElementById(`quiz-q-pill-${qIdx}`);

  if (pillBtn) {
    pillBtn.classList.add('answered');
  }

  const radioEl = document.getElementById(`lesson-quiz-radio-${qIdx}`);
  if (radioEl) {
    radioEl.classList.remove('is-correct', 'is-wrong');
    radioEl.classList.add(isCorrect ? 'is-correct' : 'is-wrong');
    radioEl.disabled = true;
    applySakugaQuizOptionColors(radioEl, correctIdx, selectedOptIdx);
  }

  if (card) {
    card.classList.remove('answered-correct', 'answered-wrong');
    card.classList.add(isCorrect ? 'answered-correct' : 'answered-wrong');
  }

  if (isCorrect) {
    if (typeof playPositiveChime === 'function') playPositiveChime();
    if (statusBadge) statusBadge.innerHTML = '<span style="font-size:0.82rem; font-weight:700; color:#437856;">✓ Jawaban Tepat</span>';
    if (feedbackEl) {
      feedbackEl.className = 'quiz-item-feedback show correct';
      feedbackEl.innerHTML = `<strong>Tepat Sekali!</strong> ${escapeHtml(qItem.explanation || 'Pemahaman konsep kamu sudah tepat.')}`;
    }
  } else {
    if (typeof playNegativeTone === 'function') playNegativeTone();
    if (statusBadge) statusBadge.innerHTML = '<span style="font-size:0.82rem; font-weight:700; color:#B33E2B;">✗ Belum Tepat</span>';
    if (feedbackEl) {
      feedbackEl.className = 'quiz-item-feedback show wrong';
      const cleanCorrectAnswerText = (qItem.options[correctIdx] || '').replace(/^[A-D][\.\:\)]\s*/i, '');
      feedbackEl.innerHTML = `<strong>Kurang Tepat.</strong> Jawaban yang benar: "<strong>${escapeHtml(cleanCorrectAnswerText)}</strong>". ${escapeHtml(qItem.explanation || '')}`;
    }
  }

  if (actionBar) {
    actionBar.style.display = 'flex';
  }
}

function finishLessonQuiz(lesson, correctCount, totalQuestions, score) {
  const wrongCount = Math.max(0, totalQuestions - correctCount);
  const isPassed = score >= 70;
  const grade = score >= 85 ? 'Grade A' : (score >= 70 ? 'Grade B' : (score >= 60 ? 'Grade C' : 'Grade D'));

  // Simpan evaluasi kuis per lesson ke localStorage secara permanen (sekali jawab)
  try {
    localStorage.setItem('sijapanese_lesson_quiz_' + lesson.id, JSON.stringify({
      lessonId: lesson.id,
      answers: currentLessonQuizAnswers,
      score: score,
      grade: grade,
      correctCount: correctCount,
      wrongCount: wrongCount,
      submittedAt: new Date().toISOString()
    }));
  } catch (e) { }

  if (isPassed && typeof playPositiveChime === 'function') {
    playPositiveChime();
  } else if (!isPassed && typeof playNegativeTone === 'function') {
    playNegativeTone();
  }

  // Catat lesson selesai di localStorage
  try {
    let completedLessons = JSON.parse(localStorage.getItem('sijapanese_completed_lessons') || '[]');
    if (!completedLessons.includes(lesson.id)) {
      completedLessons.push(lesson.id);
      localStorage.setItem('sijapanese_completed_lessons', JSON.stringify(completedLessons));
    }
  } catch (e) { }

  // Simpan evaluasi akademik ke user & update navbar
  if (typeof window.recordStudentEvaluation === 'function') {
    window.recordStudentEvaluation(score, lesson.id, lesson.title);
  } else if (typeof window.addPointsToUser === 'function') {
    window.addPointsToUser(score, lesson.id);
  }

  // Rekapitulasi evaluasi akademik resmi untuk Guru (KKM 70)
  try {
    const localAssessments = JSON.parse(localStorage.getItem('sijapanese_student_assessments') || '[]');
    const activeUser = JSON.parse(localStorage.getItem('sijapanese_active_user') || '{}');
    localAssessments.unshift({
      id: Date.now(),
      user_name: activeUser.name || 'Siswa',
      user_avatar: activeUser.avatar || 'img/avatar_anggata.svg',
      lesson_id: lesson.id,
      exercise_title: lesson.title,
      exercise_type: 'kuis_materi',
      total_questions: totalQuestions,
      correct_count: correctCount,
      wrong_count: wrongCount,
      score: score,
      grade: score >= 85 ? 'A' : (score >= 70 ? 'B' : (score >= 60 ? 'C' : 'D')),
      status: isPassed ? 'lulus' : 'remedial',
      created_at: new Date().toISOString()
    });
    localStorage.setItem('sijapanese_student_assessments', JSON.stringify(localAssessments.slice(0, 50)));
  } catch (e) { }

  // Kirim ke backend jika server Laravel tersedia
  try {
    const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
    fetch('/api/auth/assessment', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        ...(csrfToken ? { 'X-CSRF-TOKEN': csrfToken } : {})
      },
      body: JSON.stringify({
        lesson_id: lesson.id,
        exercise_title: lesson.title,
        exercise_type: 'kuis_materi',
        total_questions: totalQuestions,
        correct_count: correctCount,
        wrong_count: wrongCount,
        score: score,
        points: score
      })
    }).catch(() => { });
  } catch (err) { }

  // Update progress indicator di header kuis
  const progEl = document.getElementById('quiz-progress-indicator');
  if (progEl) {
    progEl.textContent = `Nilai Resmi: ${score} / 100 (${grade})`;
    progEl.style.background = isPassed ? '#ECFDF5' : '#FEF2F2';
    progEl.style.color = isPassed ? '#065F46' : '#991B1B';
    progEl.style.borderColor = isPassed ? '#A7F3D0' : '#FECACA';
  }

  // Siapkan data di card ringkasan hasil
  const finalCard = document.getElementById('quiz-final-actions-card');
  if (finalCard) {
    const scoreCircleEl = document.getElementById('final-stat-score-circle');
    const correctEl = document.getElementById('final-stat-correct');
    const wrongEl = document.getElementById('final-stat-wrong');
    const pointsEl = document.getElementById('final-stat-points');
    const descEl = document.getElementById('quiz-final-summary-desc');
    const titleEl = document.getElementById('quiz-final-title-text');

    if (scoreCircleEl) scoreCircleEl.textContent = score;
    if (correctEl) correctEl.textContent = `${correctCount} Soal`;
    if (wrongEl) wrongEl.textContent = `${wrongCount} Soal`;
    if (pointsEl) pointsEl.textContent = grade;
    if (titleEl) titleEl.textContent = isPassed ? 'Kuis Berhasil Diselesaikan!' : 'Evaluasi Memerlukan Remedial';
    if (descEl) {
      descEl.innerHTML = isPassed
        ? `Evaluasi tuntas dengan nilai <strong>${score} / 100 (${grade})</strong>. Nilai telah tercatat di Rapor Guru.`
        : `Evaluasi selesai dengan nilai <strong>${score} / 100 (${grade})</strong> (KKM: 70). Nilai tercatat di Rapor Guru. Silakan ulas kembali materi pada langkah sebelumnya atau ulangi kuis.`;
    }
  }
}

// Ulangi kuis dinonaktifkan: nilai kuis bersifat final agar rapor guru akurat
function restartLessonQuiz() {
  return;
}

// Buka Pelajaran Berikutnya
function openNextLesson() {
  const lesson = LESSON_DETAIL_DATA[currentLessonId] || LESSON_DETAIL_DATA[1];
  const nextId = lesson.nextLessonId || 1;
  openLesson(nextId);
}

function switchLessonViewTab(tab) {
  if (tab === 'quiz') {
    goToLessonStep(6);
  } else {
    goToLessonStep(2);
  }
}

// ----------------------------------------------------
// STEP 8: WAWASAN BUDAYA & INTERAKTIF (TAMBAHAN)
// ----------------------------------------------------
function renderStepTambahan(lesson) {
  // Hanya gunakan modul peta jika Pelajaran 1
  if (lesson.id === 1 && (!lesson.comicPanels || !lesson.comicPanels.length)) {
    const cities = getActiveJapanCities();
    const cityPills = cities.map(c => `
      <button type="button" id="japan-city-btn-${c.id}" class="japan-city-tab-btn ${c.id === activeJapanCityId ? 'active' : ''}" onclick="selectJapanCity('${c.id}')">
        <span>${escapeHtml(c.name)} (${escapeHtml(c.kanji)})</span>
      </button>
    `).join('');

    const mapPins = cities.map(c => `
      <g id="japan-pin-${c.id}" class="japan-map-pin ${c.id === activeJapanCityId ? 'active' : ''}" onclick="selectJapanCity('${c.id}')" style="cursor:pointer">
        <circle cx="${c.pinX}" cy="${c.pinY}" r="11" class="pin-circle-halo"></circle>
        <circle cx="${c.pinX}" cy="${c.pinY}" r="6.5" class="pin-circle-outer"></circle>
        <circle cx="${c.pinX}" cy="${c.pinY}" r="3" class="pin-circle-inner"></circle>
        <text x="${c.pinX}" y="${c.pinY - 10}" class="pin-text-label" text-anchor="middle">${escapeHtml(c.name)}</text>
      </g>
    `).join('');

    return `
      <div class="step-header-banner">
        <span class="step-label-pill">Langkah 8 • Peta Kota &amp; Budaya</span>
        <h2 class="step-main-title">Eksplorasi Peta Kota Jepang &amp; Wawasan Budaya</h2>
        <p class="step-desc-text">Klik titik nama kota pada peta untuk melihat profil kuliner dan mendengar pelafalan aslinya:</p>
      </div>

      <div class="nihongo-study-card">
        <div class="japan-map-interactive-module">
          <div class="japan-map-top-bar">
            <span class="japan-map-hint">Pilih kota pada tombol tab atau klik pin di peta:</span>
            <div class="japan-cities-tabs-bar">
              ${cityPills}
            </div>
          </div>

          <div class="japan-map-display-layout">
            <div class="japan-map-svg-wrap">
              <svg viewBox="140 10 460 410" class="japan-map-svg" preserveAspectRatio="xMidYMid meet">
                <defs>
                  <linearGradient id="islandGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#E2D7CC"/>
                    <stop offset="100%" stop-color="#CBD5E1"/>
                  </linearGradient>
                </defs>
                <path class="japan-island-path island-hokkaido" d="M 460 70 Q 485 30 540 45 Q 590 60 575 105 Q 545 135 500 115 Q 460 110 455 90 Z" />
                <text x="515" y="60" class="island-watermark-text" text-anchor="middle">HOKKAIDO</text>
                <path class="japan-island-path island-honshu" d="M 480 140 Q 495 190 475 240 Q 455 270 410 270 Q 360 270 310 290 Q 255 305 245 285 Q 285 260 340 250 Q 390 240 420 210 Q 450 170 470 140 Z" />
                <text x="405" y="235" class="island-watermark-text" text-anchor="middle">HONSHU</text>
                <path class="japan-island-path island-shikoku" d="M 315 305 Q 355 295 370 325 Q 345 345 310 330 Z" />
                <text x="340" y="322" class="island-watermark-text-small" text-anchor="middle">SHIKOKU</text>
                <path class="japan-island-path island-kyushu" d="M 235 300 Q 255 315 245 365 Q 215 390 195 360 Q 185 315 220 295 Z" />
                <text x="220" y="348" class="island-watermark-text-small" text-anchor="middle">KYUSHU</text>
                ${mapPins}
              </svg>
            </div>
            <div class="japan-city-detail-panel" id="japan-city-detail-card"></div>
          </div>
        </div>
      </div>
    `;
  }

  // Wawasan Budaya Tematik untuk Pelajaran 2 dan seterusnya (termasuk 17, 18, 19)
  let cultureFacts = [];
  if (lesson.id === 17) {
    cultureFacts = [
      {
        theme: 'theme-aizome',
        title: 'Filosofi Hinomaru & Samudra Pasifik',
        desc: 'Matahari terbit (Hi no Maru) melambangkan awal baru, harapan hidup cerah, dan energi batin yang tulus. Posisi Jepang di timur Pasifik menjadikannya jembatan penting perdagangan Asia-Pasifik.'
      },
      {
        theme: 'theme-yamabuki',
        title: 'Jalur Cincin Api & Ribuan Onsen Alami',
        desc: 'Jepang berada di perjumpaan empat lempeng tektonik utama dunia. Meskipun sering mengalami getaran gempa, fenomena ini menganugerahi Jepang lebih dari 27.000 mata air panas alami (Onsen) dan tanah vulkanik yang sangat subur.'
      }
    ];
  } else if (lesson.id === 18) {
    cultureFacts = [
      {
        theme: 'theme-matcha',
        title: 'Kearifan 72 Musim Mikro (Sekki)',
        desc: 'Masyarakat Jepang kuno tidak hanya membagi tahun menjadi 4 musim, tetapi membaginya lebih halus menjadi 24 fase (Sekki) dan 72 musim mikro berdurasi 5 hari. Tiap musim mikro dinamai puitis mengikuti tanda alam, seperti "Burung Walet Tiba" atau "Kodok Mulai Bernyanyi".'
      },
      {
        theme: 'theme-sakura',
        title: 'Tradisi Matsuri: Simbol Syukur kepada Alam',
        desc: 'Setiap pergantian musim diiringi perayaan rakyat (Matsuri). Mulai dari Hanami di musim semi, pesta kembang api Hanabi di tepi sungai saat musim panas, hingga festival salju es Yuki Matsuri di musim dingin.'
      }
    ];
  } else if (lesson.id === 19) {
    cultureFacts = [
      {
        theme: 'theme-fuji',
        title: 'Konsep Ruang Pribadi (Ma) & Menjaga Jarak',
        desc: 'Orang Jepang jarang berjabat tangan atau berpelukan saat berkenalan. Gestur membungkuk (Ojigi) lahir untuk menjaga konsep "Ma" (jarak fisik aman dan nyaman) tanpa mengurangi rasa hormat terdalam.'
      },
      {
        theme: 'theme-shu',
        title: 'Sejarah Ojigi dari Zaman Samurai',
        desc: 'Pada era feodal Jepang, memperlihatkan tengkuk leher saat membungkuk adalah bukti nyata bahwa seorang samurai tidak memiliki niat bermusuhan atau menyembunyikan pedang di balik jubahnya.'
      }
    ];
  } else {
    cultureFacts = [
      {
        theme: 'theme-aizome',
        title: 'Harmoni Sosial & Konsep Meiwaku (迷惑)',
        desc: 'Prinsip nomor satu dalam interaksi warga Jepang adalah menghindari Meiwaku (merepotkan atau mengganggu ketenangan orang lain), baik di kereta komuter, ruang publik, maupun lingkungan kerja.'
      },
      {
        theme: 'theme-matcha',
        title: 'Omotenashi: Pelayanan dengan Sepenuh Jiwa',
        desc: 'Omotenashi adalah filosofi keramahtamahan tertinggi di Jepang, di mana kebutuhan tamu dilayani dengan penuh ketulusan, perhatian pada detail kecil, dan tanpa mengharapkan uang tip.'
      }
    ];
  }

  return `
    <div class="step-header-banner">
      <span class="step-label-pill">Langkah 8 • Wawasan Budaya</span>
      <h2 class="step-main-title">Wawasan Budaya &amp; Fakta Unik Jepang</h2>
      <p class="step-desc-text">Perluas cakrawala budaya dan kebiasaan unik masyarakat Jepang yang berkaitan dengan modul ini:</p>
    </div>

    <div class="nihongo-study-card">
      <div class="culture-cards-grid">
        ${cultureFacts.map((cf, cfIdx) => `
          <div class="culture-fact-card ${cf.theme}">
            <div class="study-card-badge-group" style="margin-bottom:0.6rem;">
              <span class="study-card-point-pill">Wawasan 0${cfIdx + 1}</span>
            </div>
            <h4 class="culture-card-title">${escapeHtml(cf.title)}</h4>
            <p class="culture-card-desc">${enhanceTextWithAudioChips(cf.desc)}</p>
          </div>
        `).join('')}
      </div>

      <!-- Interactive Insight Accordion Card -->
      <div class="interactive-insight-card">
        <button type="button" class="insight-toggle-btn" onclick="toggleInsightAccordion(this)">
          <span>Tahukah Kamu? Catatan Budaya untuk Siswa SMK</span>
          <svg class="insight-arrow-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </button>
        <div class="insight-content-panel">
          Pemahaman budaya (*Nihon Jijou*) merupakan modal berharga bagi calon lulusan SMK yang ingin mengikuti program magang kerja (*Kenshuusei*) atau studi ke Jepang. Kebiasaan menjaga kebersihan, ketepatan waktu, dan kepekaan sosial seringkali menjadi pertimbangan utama evaluasi industri Jepang.
        </div>
      </div>
    </div>
  `;
}

// ----------------------------------------------------
// STEP 9: SELESAI (CELEBRATION & POIN)
// ----------------------------------------------------
function renderStepSelesai(lesson) {
  const steps = typeof getLessonSteps === 'function' ? getLessonSteps(lesson) : [];
  const totalSteps = steps.length || 9;
  const stepNum = (typeof currentLessonStepIndex === 'number' ? currentLessonStepIndex + 1 : totalSteps);
  const nextId = lesson.nextLessonId || (lesson.id + 1);
  const hasNext = Array.isArray(window.LARAVEL_LESSONS)
    ? window.LARAVEL_LESSONS.some(l => l.id === nextId)
    : (nextId <= 19);

  const modInfo = getLessonModuleInfo(lesson.id);
  const topic = modInfo.topic;
  const moduleHeading = topic.num
    ? `Modul ${topic.num} Tuntas: ${topic.title}`
    : `Modul Selesai: ${lesson.title}`;

  // Ambil ringkasan yang diedit Guru dari database (jika ada), atau buat ringkasan spesifik modul
  const dbLesson = (Array.isArray(window.LARAVEL_LESSONS)
    ? window.LARAVEL_LESSONS.find(l => Number(l.id) === Number(lesson.id))
    : null) || lesson;
  const customSummary = (dbLesson.completion_summary || lesson.completion_summary || '').trim();
  const summaryText = customSummary || (
    topic.num
      ? `Kamu telah menyelesaikan seluruh ${topic.lessonIds.length} pelajaran dalam Modul ${topic.num} (${topic.title}) beserta latihan kosakata dan kuis evaluasinya.`
      : `Kamu telah menuntaskan modul ${lesson.title} beserta latihan kosakata dan kuis evaluasinya.`
  );

  // Daftar pelajaran & materi yang sudah dipelajari dalam modul ini (prioritaskan data terbaru dari database/Admin)
  const accentClasses = ['accent-cinnabar', 'accent-indigo', 'accent-matcha'];
  const learnedRowsHtml = topic.lessonIds.map((id, idx) => {
    const dbLes = Array.isArray(window.LARAVEL_LESSONS)
      ? window.LARAVEL_LESSONS.find(l => Number(l.id) === Number(id))
      : null;
    const det = LESSON_DETAIL_DATA[id] || {};
    const cat = (typeof LESSON_CATALOG_DATA !== 'undefined' ? LESSON_CATALOG_DATA.find(c => Number(c.id) === Number(id)) : null) || {};
    const lesTitle = (dbLes && dbLes.title) || det.title || cat.title || `Pelajaran ${id}`;
    const rawOverview = (dbLes && Array.isArray(dbLes.overview) && dbLes.overview.length > 0)
      ? dbLes.overview
      : (Array.isArray(det.overview) && det.overview.length > 0 ? det.overview : null);
    const points = rawOverview
      ? rawOverview.slice(0, 2)
      : [((dbLes && dbLes.subtitle) || det.subtitle || cat.subtitle || 'Tata bahasa, kosakata, dan kuis pemahaman.')];
    const pointsHtml = points.map(pt => `<li>${escapeHtml(pt)}</li>`).join('');
    const numPad = String(id).padStart(2, '0');
    const accentCls = accentClasses[idx % accentClasses.length];
    return `
      <li class="celebrate-learned-item ${accentCls}">
        <span class="celebrate-learned-num">${numPad}</span>
        <div class="celebrate-learned-body">
          <div class="celebrate-learned-kicker">Pelajaran ${id}</div>
          <div class="celebrate-learned-title">${escapeHtml(lesTitle)}</div>
          <ul class="celebrate-learned-points">${pointsHtml}</ul>
        </div>
      </li>
    `;
  }).join('');

  return `
    <div class="step-header-banner">
      <span class="step-label-pill">Langkah ${stepNum} • Selesai Modul</span>
      <h2 class="step-main-title">${escapeHtml(moduleHeading)}</h2>
      <p class="step-desc-text">Kerja luar biasa! Kamu telah menuntaskan seluruh ${totalSteps} langkah pembelajaran pada penutup modul ini.</p>
    </div>

    <div class="celebrate-card">
      <div class="celebrate-hero-band">
        <div class="celebrate-badge-tag">Pencapaian ${topic.num ? 'Modul ' + topic.num : 'Modul'}</div>
        <h2 class="celebrate-title">${escapeHtml(topic.title || 'Modul Berhasil Dituntaskan')}</h2>
        <div class="celebrate-module-name">${escapeHtml(lesson.title)}</div>
        <p class="celebrate-desc">${escapeHtml(summaryText)}</p>
      </div>

      <div class="celebrate-reward-pill">
        <div class="celebrate-reward-item">
          <span class="celebrate-reward-label">Status</span>
          <span class="celebrate-reward-val is-matcha">Tuntas 100%</span>
        </div>
        <div class="celebrate-reward-item">
          <span class="celebrate-reward-label">Cakupan</span>
          <span class="celebrate-reward-val is-indigo">${topic.lessonIds.length} Pelajaran</span>
        </div>
      </div>

      <div class="celebrate-learned-box">
        <div class="celebrate-learned-heading">Yang Sudah Kamu Pelajari di Modul Ini</div>
        <ul class="celebrate-learned-list">
          ${learnedRowsHtml}
        </ul>
      </div>

      <div class="celebrate-actions">
        ${hasNext ? `
          <sakuga-button onclick="openLesson(${nextId})">Lanjut ke Pelajaran ${nextId}</sakuga-button>
        ` : ''}

        <div class="celebrate-sub-actions">
          <sakuga-button variant="secondary" onclick="goToLessonStep(currentLessonStepIndex - 2)">Review Kuis</sakuga-button>
          <sakuga-button variant="secondary" onclick="closeLessonToCatalog()">Kembali ke Katalog Modul</sakuga-button>
        </div>
      </div>
    </div>
  `;
}

// ====================================================
// INTERAKSI FITUR CARD FILTER & MINI CHALLENGE
// ====================================================
function filterSectionCards(targetIdx, totalCards) {
  const allBtn = document.getElementById('btn-tab-card-all');
  if (allBtn) {
    if (targetIdx === 'all') allBtn.classList.add('active');
    else allBtn.classList.remove('active');
  }
  for (let i = 0; i < totalCards; i++) {
    const tabBtn = document.getElementById(`btn-tab-card-${i}`);
    if (tabBtn) {
      if (targetIdx === i) tabBtn.classList.add('active');
      else tabBtn.classList.remove('active');
    }
    const cardEl = document.getElementById(`study-card-item-${i}`);
    if (cardEl) {
      if (targetIdx === 'all' || targetIdx === i) {
        cardEl.style.display = 'block';
      } else {
        cardEl.style.display = 'none';
      }
    }
  }
}
window.filterSectionCards = filterSectionCards;

function handleMiniChallengeOption(buttonEl, isCorrect, feedbackMsg) {
  if (!buttonEl) return;
  const card = buttonEl.closest('.section-mini-challenge-box');
  if (!card) return;

  const allBtns = card.querySelectorAll('.btn-mini-opt');
  allBtns.forEach(btn => btn.disabled = true);

  buttonEl.classList.add(isCorrect ? 'correct' : 'wrong');

  if (isCorrect && typeof playPositiveChime === 'function') {
    playPositiveChime();
  } else if (!isCorrect && typeof playNegativeTone === 'function') {
    playNegativeTone();
  }

  let feedbackEl = card.querySelector('.mini-challenge-feedback');
  if (feedbackEl) {
    feedbackEl.className = `mini-challenge-feedback show ${isCorrect ? 'correct' : 'wrong'}`;
    feedbackEl.innerHTML = `<strong>${isCorrect ? 'Tepat Sekali!' : 'Kurang Tepat.'}</strong> ${escapeHtml(feedbackMsg)}`;
  }
}
window.handleMiniChallengeOption = handleMiniChallengeOption;

function toggleInsightAccordion(buttonEl) {
  if (!buttonEl) return;
  const parent = buttonEl.closest('.interactive-insight-card');
  if (!parent) return;
  const panel = parent.querySelector('.insight-content-panel');
  if (!panel) return;

  const isOpen = panel.classList.contains('open');
  if (isOpen) {
    panel.classList.remove('open');
    buttonEl.classList.remove('open');
  } else {
    panel.classList.add('open');
    buttonEl.classList.add('open');
  }
}
window.toggleInsightAccordion = toggleInsightAccordion;

// ====================================================
// INTERAKSI FITUR BEDAH KALIMAT & HURUF (GAYA NIHONGOTOJAPAN)
// ====================================================
let isFuriganaVisible = true;
function toggleFurigana() {
  isFuriganaVisible = !isFuriganaVisible;
  const rubies = document.querySelectorAll('.furigana-ruby, ruby rt');
  rubies.forEach(el => {
    el.style.visibility = isFuriganaVisible ? 'visible' : 'hidden';
  });
  const label = document.getElementById('furigana-toggle-label');
  if (label) {
    label.textContent = `Furigana: ${isFuriganaVisible ? 'ON' : 'OFF'}`;
  }
}

function filterSentenceScript(scriptType) {
  const filterBtns = document.querySelectorAll('.btn-filter-tag');
  filterBtns.forEach(btn => {
    if (btn.getAttribute('data-filter') === scriptType) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  const bubbles = document.querySelectorAll('.kalimat-char-bubble[data-type]');
  const cards = document.querySelectorAll('.kalimat-breakdown-card[data-type]');

  bubbles.forEach(b => {
    const type = b.getAttribute('data-type');
    if (scriptType === 'all' || type === scriptType) {
      b.style.opacity = '1';
      b.style.transform = 'scale(1)';
    } else {
      b.style.opacity = '0.25';
      b.style.transform = 'scale(0.92)';
    }
  });

  cards.forEach(c => {
    const type = c.getAttribute('data-type');
    if (scriptType === 'all' || type === scriptType) {
      c.style.display = 'flex';
      c.style.opacity = '1';
    } else {
      c.style.display = 'none';
    }
  });
}

function highlightWordInSentence(wordId) {
  document.querySelectorAll('.kalimat-word-group').forEach(el => el.classList.remove('active-focus'));
  document.querySelectorAll('.kalimat-breakdown-card').forEach(el => el.classList.remove('active-focus'));

  if (!wordId) return;

  const matchingGroups = document.querySelectorAll(`.kalimat-word-group[data-word="${wordId}"]`);
  matchingGroups.forEach(el => el.classList.add('active-focus'));

  const matchingCard = document.querySelector(`.kalimat-breakdown-card[data-word="${wordId}"]`);
  if (matchingCard) {
    matchingCard.classList.add('active-focus');
    matchingCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

function toggleHurufExamples(type) {
  const panel = document.getElementById(`panel-examples-${type}`);
  if (!panel) return;
  panel.classList.toggle('open');
  const btn = document.getElementById(`btn-toggle-${type}`);
  if (btn) {
    const isOpen = panel.classList.contains('open');
    const span = btn.querySelector('span');
    if (span) span.textContent = isOpen ? 'Tutup contoh' : 'Lihat contoh';
  }
}

function checkMiniChallenge(buttonEl, isCorrect, feedbackMsg) {
  if (!buttonEl) return;
  const card = buttonEl.closest('.kalimat-challenge-card');
  if (!card) return;

  const allBtns = card.querySelectorAll('.btn-challenge-opt');
  allBtns.forEach(btn => btn.disabled = true);

  buttonEl.classList.add(isCorrect ? 'correct' : 'wrong');

  let feedbackEl = card.querySelector('.challenge-feedback-box');
  if (!feedbackEl) {
    feedbackEl = document.createElement('div');
    feedbackEl.className = 'challenge-feedback-box';
    card.appendChild(feedbackEl);
  }

  feedbackEl.className = `challenge-feedback-box show ${isCorrect ? 'correct' : 'wrong'}`;
  feedbackEl.innerHTML = `<strong>${isCorrect ? 'Jawaban Benar!' : 'Kurang Tepat.'}</strong> ${escapeHtml(feedbackMsg)}`;
}

// ====================================================
// TTS PELAFALAN AUDIO BAHASA JEPANG
// ====================================================
function materiSpeakJapaneseFallback(text, rate = 0.85) {
  if (!text || typeof window.speechSynthesis === 'undefined') return;

  try {
    window.speechSynthesis.cancel();
    const cleanText = stripRubyForAudio(text);
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'ja-JP';
    utterance.rate = rate;
    utterance.pitch = 1.0;

    const voices = window.speechSynthesis.getVoices();
    const jaVoice = voices.find(v => v.lang === 'ja-JP' || v.lang.startsWith('ja'));
    if (jaVoice) {
      utterance.voice = jaVoice;
    }

    window.speechSynthesis.speak(utterance);
  } catch (e) { }
}
if (typeof window.speakJapanese !== 'function') {
  window.speakJapanese = materiSpeakJapaneseFallback;
}

function escapeHtml(text) {
  if (text === null || text === undefined) return '';
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
  return String(text).replace(/[&<>"']/g, function (m) {
    return map[m] || m;
  });
}

function playChokaiAudio(btn, text) {
  if (typeof speakJapanese === 'function') {
    speakJapanese(text);
  } else if (typeof playJapaneseAudio === 'function') {
    playJapaneseAudio(text);
  }
}

function handleQuestOptionClick(btn, event) {
  if (event && event.stopPropagation) event.stopPropagation();
  const parent = btn.closest('.quest-card') || btn.parentElement;
  if (!parent) return;
  const isCorrect = btn.getAttribute('data-correct') === '1';
  const allBtns = parent.querySelectorAll('.quest-opt-btn');
  allBtns.forEach(b => {
    b.disabled = true;
    b.style.pointerEvents = 'none';
  });
  if (isCorrect) {
    btn.classList.add('correct');
    btn.style.background = '#DCFCE7';
    btn.style.color = '#15803D';
    btn.style.borderColor = '#86EFAC';
  } else {
    btn.classList.add('wrong');
    btn.style.background = '#FEE2E2';
    btn.style.color = '#B91C1C';
    btn.style.borderColor = '#FCA5A5';
  }
  const fb = parent.querySelector('.quest-feedback-box');
  if (fb) {
    const exp = parent.getAttribute('data-explanation') || '';
    fb.innerHTML = isCorrect
      ? `<div style="padding:10px 14px; border-radius:10px; background:#F0FDF4; border:1px solid #BBF7D0; color:#166534; font-size:0.86rem; margin-top:10px;"><strong>Tepat Sekali!</strong> ${exp}</div>`
      : `<div style="padding:10px 14px; border-radius:10px; background:#FEF2F2; border:1px solid #FECACA; color:#991B1B; font-size:0.86rem; margin-top:10px;"><strong>Kurang Tepat.</strong> ${exp}</div>`;
    fb.style.display = 'block';
  }
}

function setLessonStep(stepKey) {
  if (typeof goToLessonStep === 'function') {
    const stepMap = {
      'mulai': 1,
      'komik': 2,
      'alasan': 3,
      'hiragana': 4,
      'katakana': 5,
      'romaji': 5,
      'kuis': 6,
      'selesai': 7
    };
    goToLessonStep(stepMap[stepKey] || 1);
  }
}

function finishCurrentLesson() {
  if (typeof goToLessonStep === 'function') {
    goToLessonStep(7);
  }
}

window.playChokaiAudio = playChokaiAudio;
window.handleQuestOptionClick = handleQuestOptionClick;
window.setLessonStep = setLessonStep;
window.finishCurrentLesson = finishCurrentLesson;

// ====================================================
// EXPORTS KE WINDOW GLOBAL
// ====================================================
window.initMateriPage = initMateriPage;
window.openLesson = openLesson;
window.closeLessonToCatalog = closeLessonToCatalog;
window.switchLessonViewTab = switchLessonViewTab;
window.goToLessonStep = goToLessonStep;
window.renderLessonStepperTabs = renderLessonStepperTabs;
window.selectJapanCity = selectJapanCity;
window.handleLessonQuizAnswer = handleLessonQuizAnswer;
window.restartLessonQuiz = restartLessonQuiz;
window.openNextLesson = openNextLesson;
window.selectLevelTab = selectLevelTab;
window.toggleFurigana = toggleFurigana;
window.filterSentenceScript = filterSentenceScript;
window.highlightWordInSentence = highlightWordInSentence;
window.toggleHurufExamples = toggleHurufExamples;
window.checkMiniChallenge = checkMiniChallenge;
window.filterSectionCards = filterSectionCards;
window.handleMiniChallengeOption = handleMiniChallengeOption;
window.toggleInsightAccordion = toggleInsightAccordion;
window.renderStepTambahan = renderStepTambahan;
window.renderStepSelesai = renderStepSelesai;
if (typeof window.speakJapanese !== 'function') {
  window.speakJapanese = materiSpeakJapaneseFallback;
}
window.LESSON_DETAIL_DATA = LESSON_DETAIL_DATA;
window.LESSON_CATALOG_DATA = LESSON_CATALOG_DATA;

// Auto-inisialisasi katalog modul materi jika DOM sudah siap & berada di halaman materi
function checkAndInitMateriPage() {
  const isMateriTarget = (document.body && document.body.dataset && document.body.dataset.page === 'materi')
    || document.getElementById('lesson-catalog-list')
    || document.getElementById('page-materi')
    || (typeof window !== 'undefined' && window.location && window.location.pathname.startsWith('/materi'));
  if (isMateriTarget) {
    initMateriPage();
  }
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', checkAndInitMateriPage);
  } else {
    checkAndInitMateriPage();
  }
}
