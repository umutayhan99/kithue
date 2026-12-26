/* KITHUE — Core Application Engine */
(() => {
  'use strict';

  const SUPABASE_URL = 'https://ixghigqqpackccgyohac.supabase.co';
  const SUPABASE_ANON_KEY = 'sb_publishable_1rmL19IZMV-5AvGg4UY8lA_JbCP-Cfs';
  const STORAGE_LANG_KEY = 'kithue_lang';
  const STORAGE_FAV_KEY = 'kithue_favorites';
  const MAIN_LEAGUES = ['superlig', 'premierleague', 'laliga', 'seriea', 'bundesliga', 'ligue1'];
  const TRACKING_PARAMS = ['srsltid', 'fbclid', 'gclid', 'mc_cid', 'mc_eid'];

  const FALLBACK_KIT_SVG = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400" width="300" height="400">' +
    '<rect width="300" height="400" fill="#121212"/>' +
    '<path d="M95 95 L125 80 C138 92 162 92 175 80 L205 95 L245 135 L220 165 L195 145 L195 310 L105 310 L105 145 L80 165 L55 135 Z" fill="none" stroke="#2E2E2E" stroke-width="3"/>' +
    '<text x="150" y="215" fill="#737373" font-family="monospace" font-size="11" text-anchor="middle" letter-spacing="3">KITHUE // ARCHIVE</text>' +
    '</svg>'
  );

  const COLOR_META = {
    red: {
      tr: 'Kırmızı', en: 'Red', hex: '#DC2626', swatchClass: 'swatch-red',
      pairings: {
        tr: [
          { slot: 'Alt / Pantolon', label: 'Yıkanmış Antrasit Kargo', hex: '#27272A', cls: 'hm-charcoal' },
          { slot: 'Ayakkabı', label: 'Ekru / Krem Sneaker', hex: '#F5F5F0', cls: 'hm-ecru' },
          { slot: 'Dış Giyim', label: 'Mat Siyah Bomber', hex: '#18181B', cls: 'hm-obsidian' }
        ],
        en: [
          { slot: 'Bottoms', label: 'Washed Charcoal Cargo', hex: '#27272A', cls: 'hm-charcoal' },
          { slot: 'Footwear', label: 'Vintage Ecru Sneaker', hex: '#F5F5F0', cls: 'hm-ecru' },
          { slot: 'Outerwear', label: 'Matte Black Bomber', hex: '#18181B', cls: 'hm-obsidian' }
        ]
      }
    },
    yellow: {
      tr: 'Sarı', en: 'Yellow', hex: '#FBBF24', swatchClass: 'swatch-yellow',
      pairings: {
        tr: [
          { slot: 'Alt / Pantolon', label: 'Ham İndigo Denim', hex: '#1E293B', cls: 'hm-indigo' },
          { slot: 'Ayakkabı', label: 'Gum Taban / Siyah', hex: '#92623A', cls: 'hm-gum' },
          { slot: 'Dış Giyim', label: 'Grafit Track Ceket', hex: '#3F3F46', cls: 'hm-graphite' }
        ],
        en: [
          { slot: 'Bottoms', label: 'Raw Indigo Denim', hex: '#1E293B', cls: 'hm-indigo' },
          { slot: 'Footwear', label: 'Gum Sole / Black Trainer', hex: '#92623A', cls: 'hm-gum' },
          { slot: 'Outerwear', label: 'Graphite Track Jacket', hex: '#3F3F46', cls: 'hm-graphite' }
        ]
      }
    },
    blue: {
      tr: 'Mavi', en: 'Blue', hex: '#2563EB', swatchClass: 'swatch-blue',
      pairings: {
        tr: [
          { slot: 'Alt / Pantolon', label: 'Taş Beji Chino', hex: '#D6D3D1', cls: 'hm-stone' },
          { slot: 'Ayakkabı', label: 'Klasik Beyaz Sneaker', hex: '#FAFAFA', cls: 'hm-white' },
          { slot: 'Dış Giyim', label: 'Lacivert Coach Ceket', hex: '#172554', cls: 'hm-navy' }
        ],
        en: [
          { slot: 'Bottoms', label: 'Stone Beige Chino', hex: '#D6D3D1', cls: 'hm-stone' },
          { slot: 'Footwear', label: 'Crisp White Terrace Shoe', hex: '#FAFAFA', cls: 'hm-white' },
          { slot: 'Outerwear', label: 'Deep Navy Coach Jacket', hex: '#172554', cls: 'hm-navy' }
        ]
      }
    },
    green: {
      tr: 'Yeşil', en: 'Green', hex: '#059669', swatchClass: 'swatch-green',
      pairings: {
        tr: [
          { slot: 'Alt / Pantolon', label: 'Krem / Ekru Pantolon', hex: '#E7E5E4', cls: 'hm-cream' },
          { slot: 'Ayakkabı', label: 'Gum Taban Süet', hex: '#92623A', cls: 'hm-gum' },
          { slot: 'Dış Giyim', label: 'Antrasit Shell Ceket', hex: '#27272A', cls: 'hm-charcoal' }
        ],
        en: [
          { slot: 'Bottoms', label: 'Cream Wide-Leg Pant', hex: '#E7E5E4', cls: 'hm-cream' },
          { slot: 'Footwear', label: 'Gum Sole Suede Trainer', hex: '#92623A', cls: 'hm-gum' },
          { slot: 'Outerwear', label: 'Charcoal Shell Jacket', hex: '#27272A', cls: 'hm-charcoal' }
        ]
      }
    },
    black: {
      tr: 'Siyah', en: 'Black', hex: '#0A0A0A', swatchClass: 'swatch-black',
      pairings: {
        tr: [
          { slot: 'Alt / Pantolon', label: 'Açık Gri Paraşüt Pantolon', hex: '#A1A1AA', cls: 'hm-silver' },
          { slot: 'Ayakkabı', label: 'Metalik / Beyaz Koşu', hex: '#FAFAFA', cls: 'hm-white' },
          { slot: 'Dış Giyim', label: 'Haki Askeri Overshirt', hex: '#4D5D3B', cls: 'hm-olive' }
        ],
        en: [
          { slot: 'Bottoms', label: 'Silver-Grey Parachute Pant', hex: '#A1A1AA', cls: 'hm-silver' },
          { slot: 'Footwear', label: 'Metallic / White Runner', hex: '#FAFAFA', cls: 'hm-white' },
          { slot: 'Outerwear', label: 'Olive Military Overshirt', hex: '#4D5D3B', cls: 'hm-olive' }
        ]
      }
    },
    white: {
      tr: 'Beyaz', en: 'White', hex: '#FAFAFA', swatchClass: 'swatch-white',
      pairings: {
        tr: [
          { slot: 'Alt / Pantolon', label: 'Koyu İndigo Baggy Denim', hex: '#1E293B', cls: 'hm-indigo' },
          { slot: 'Ayakkabı', label: 'Bordo / Siyah Terrace', hex: '#7F1D1D', cls: 'hm-burgundy' },
          { slot: 'Dış Giyim', label: 'Haki Teknik Parka', hex: '#4D5D3B', cls: 'hm-olive' }
        ],
        en: [
          { slot: 'Bottoms', label: 'Dark Indigo Baggy Denim', hex: '#1E293B', cls: 'hm-indigo' },
          { slot: 'Footwear', label: 'Burgundy / Black Terrace', hex: '#7F1D1D', cls: 'hm-burgundy' },
          { slot: 'Outerwear', label: 'Olive Technical Parka', hex: '#4D5D3B', cls: 'hm-olive' }
        ]
      }
    },
    orange: {
      tr: 'Turuncu', en: 'Orange', hex: '#F97316', swatchClass: 'swatch-orange',
      pairings: {
        tr: [
          { slot: 'Alt / Pantolon', label: 'Obsidyen Siyah Jean', hex: '#18181B', cls: 'hm-obsidian' },
          { slot: 'Ayakkabı', label: 'Ekru Deri Sneaker', hex: '#F5F5F0', cls: 'hm-ecru' },
          { slot: 'Dış Giyim', label: 'Taş Rengi Rüzgarlık', hex: '#A8A29E', cls: 'hm-khaki' }
        ],
        en: [
          { slot: 'Bottoms', label: 'Obsidian Black Denim', hex: '#18181B', cls: 'hm-obsidian' },
          { slot: 'Footwear', label: 'Ecru Leather Sneaker', hex: '#F5F5F0', cls: 'hm-ecru' },
          { slot: 'Outerwear', label: 'Stone Windbreaker', hex: '#A8A29E', cls: 'hm-khaki' }
        ]
      }
    },
    purple: {
      tr: 'Mor', en: 'Purple', hex: '#9333EA', swatchClass: 'swatch-purple',
      pairings: {
        tr: [
          { slot: 'Alt / Pantolon', label: 'Koyu Grafit Pantolon', hex: '#3F3F46', cls: 'hm-graphite' },
          { slot: 'Ayakkabı', label: 'Krem Süet Sneaker', hex: '#E7E5E4', cls: 'hm-cream' },
          { slot: 'Dış Giyim', label: 'Siyah Deri / Harrington', hex: '#18181B', cls: 'hm-obsidian' }
        ],
        en: [
          { slot: 'Bottoms', label: 'Dark Graphite Trouser', hex: '#3F3F46', cls: 'hm-graphite' },
          { slot: 'Footwear', label: 'Cream Suede Sneaker', hex: '#E7E5E4', cls: 'hm-cream' },
          { slot: 'Outerwear', label: 'Black Harrington Jacket', hex: '#18181B', cls: 'hm-obsidian' }
        ]
      }
    },
    gray: {
      tr: 'Gri', en: 'Gray', hex: '#737373', swatchClass: 'swatch-gray',
      pairings: {
        tr: [
          { slot: 'Alt / Pantolon', label: 'Siyah Teknik Kargo', hex: '#18181B', cls: 'hm-obsidian' },
          { slot: 'Ayakkabı', label: 'Gümüş / Beyaz Sneaker', hex: '#FAFAFA', cls: 'hm-white' },
          { slot: 'Dış Giyim', label: 'Haki Bomber Ceket', hex: '#4D5D3B', cls: 'hm-olive' }
        ],
        en: [
          { slot: 'Bottoms', label: 'Black Tech Cargo', hex: '#18181B', cls: 'hm-obsidian' },
          { slot: 'Footwear', label: 'Silver / White Sneaker', hex: '#FAFAFA', cls: 'hm-white' },
          { slot: 'Outerwear', label: 'Olive Bomber Jacket', hex: '#4D5D3B', cls: 'hm-olive' }
        ]
      }
    }
  };

  const translations = {
    tr: {
      navCatalogue: 'KATALOG',
      navManifesto: 'MANİFESTO',
      favHeader: 'FAV',
      favOnly: 'Yalnızca Favoriler',
      heroBadge: 'KÜRATÖRLÜ FORMA ARŞİVİ',
      heroTitleLine1: 'SOKAK MODASI VE ',
      heroTitleAccent: 'FORMA KÜLTÜRÜ',
      heroDesc: 'Yapay algoritmalardan uzak, doğrudan tribün estetiğine ve renk uyumuna odaklanan bağımsız dijital lookbook. Stiline uygun ikonik futbol formalarını keşfet.',
      btnExplore: 'KATALOĞU KEŞFET ↓',
      btnRandom: 'RASTGELE FORMA ↻',
      spec1: '[01] 08 RENK MATRİSİ',
      spec2: '[02] 06 LİG + RETRO ARŞİV',
      spec3: '[03] RESMİ MAĞAZA DİZİNİ',
      filterTitle: 'FİLTRELER',
      resetBtn: 'SIFIRLA',
      emptyResetBtn: 'FİLTRELERİ SIFIRLA',
      searchTitle: 'FORMA ARA',
      searchPlaceholder: 'Takım, lig, sezon...',
      colorTitle: 'RENKLER',
      colorModeOr: 'VEYA',
      colorModeAnd: 'VE',
      leagueTitle: 'LİGLER',
      sortLabel: 'SIRALA',
      sortDefault: 'VARSAYILAN',
      sortTeamAsc: 'TAKIM A–Z',
      sortTeamDesc: 'TAKIM Z–A',
      sortSeasonDesc: 'YENİ SEZON',
      allShownHint: 'TÜM ARŞİV GÖSTERİLİYOR',
      emptyTitle: 'EŞLEŞEN FORMA BULUNAMADI',
      emptyDesc: 'Farklı bir kombinasyon görmek için arama kelimesini değiştirmeyi veya seçili filtreleri kaldırmayı deneyin.',
      cultureMainTitle: 'BİR FORMADAN DAHA FAZLASI',
      cultureMainDesc: 'Futbol forması estetiği; tribün alt kültürlerine, kulüp mirasına ve döneminin tekstil tasarımına dayanır.',
      card1Title: 'RENK HARMONİSİ',
      card1Desc: 'Her renk paleti nesiller boyu aktarılan bir kimlik taşır. Arşivimiz, sokak stiline en net uyumu yakalamak için formaları baskın renk matrislerine göre sınıflandırır.',
      card2Title: 'KUMAŞ TEKNOLOJİSİ',
      card2Desc: '90\'ların ağır jakar dokumalı bol kalıplarından günümüzün nefes alabilen mikro dokuma kumaşlarına kadar her dönem kendi silüetini yaratır.',
      card3Title: 'TRİBÜNDEN SOKAĞA',
      card3Desc: 'Stadyum teraslarından günlük sokak modasına (blokecore) taşınan formalar, modern şehir giyiminin en karakteristik parçaları arasında yer alır.',
      linkCat: 'FORMA KATALOĞU',
      linkTop: 'YUKARI DÖN ↑',
      footerLegal: '© 2026 KITHUE. Bağımsız dijital lookbook. Dış bağlantılar kulüplerin resmi mağazalarına yönlendirir.',
      detailBtn: 'İNCELE →',
      storeBtn: 'MAĞAZA ↗',
      modalStoreBtn: 'RESMİ MAĞAZAYA GİT ↗',
      modalColorsTitle: 'BASKIN RENK MATRİSİ',
      modalHueTitle: 'HUE MATCHER // KOMBİN PALETİ',
      modalHueDesc: 'Bu formanın baskın rengiyle dengeli sokak stili eşleşmeleri:',
      modalFavAdd: '☆ FAVORİ',
      modalFavRemove: '★ FAVORİDE',
      noStoreLink: 'MAĞAZA LİNKİ YOK',
      noRecords: '[SYS] ARŞİVDE GÖSTERİLECEK FORMA KAYDI BULUNAMADI.',
      syncError: '[HATA] VERİ TABANI BAĞLANTISI KURULAMADI:',
      favChip: 'Favoriler',
      modeChipAnd: 'Eşleşme: VE',
      favAriaAdd: 'favorilere ekle',
      favAriaRemove: 'favorilerden çıkar'
    },
    en: {
      navCatalogue: 'CATALOGUE',
      navManifesto: 'MANIFESTO',
      favHeader: 'FAV',
      favOnly: 'Favorites Only',
      heroBadge: 'CURATED KIT ARCHIVE',
      heroTitleLine1: 'STREETWEAR & ',
      heroTitleAccent: 'KIT CULTURE',
      heroDesc: 'An independent digital lookbook stripped of artificial algorithms, focused strictly on terrace aesthetics and color balance. Discover iconic football shirts tailored to your style.',
      btnExplore: 'EXPLORE CATALOGUE ↓',
      btnRandom: 'RANDOM KIT ↻',
      spec1: '[01] 08 COLOR MATRIX',
      spec2: '[02] 06 LEAGUES + RETRO',
      spec3: '[03] DIRECT STORE INDEX',
      filterTitle: 'FILTERS',
      resetBtn: 'RESET',
      emptyResetBtn: 'RESET FILTERS',
      searchTitle: 'SEARCH KIT',
      searchPlaceholder: 'Team, league, season...',
      colorTitle: 'COLORS',
      colorModeOr: 'OR',
      colorModeAnd: 'AND',
      leagueTitle: 'LEAGUES',
      sortLabel: 'SORT',
      sortDefault: 'DEFAULT',
      sortTeamAsc: 'TEAM A–Z',
      sortTeamDesc: 'TEAM Z–A',
      sortSeasonDesc: 'NEWEST SEASON',
      allShownHint: 'SHOWING FULL ARCHIVE',
      emptyTitle: 'NO MATCHING KITS FOUND',
      emptyDesc: 'Try adjusting your search keywords or clearing active filters to explore more shirts.',
      cultureMainTitle: 'MORE THAN A JERSEY',
      cultureMainDesc: 'Football shirt aesthetics are rooted in terrace subcultures, club heritage, and era-defining textile design.',
      card1Title: 'COLOR HARMONY',
      card1Desc: 'Every colorway carries a multi-generational identity. Our archive indexes shirts by dominant color matrices for effortless streetwear pairing.',
      card2Title: 'FABRIC TECHNOLOGY',
      card2Desc: 'From 90s heavyweight jacquard weaves to modern breathable micro-mesh engineering, each era defines its own silhouette.',
      card3Title: 'TERRACE TO STREET',
      card3Desc: 'Migrating from stadium terraces to everyday streetwear (blokecore), football shirts stand as staple pieces of contemporary urban style.',
      linkCat: 'KIT CATALOGUE',
      linkTop: 'BACK TO TOP ↑',
      footerLegal: '© 2026 KITHUE. Independent digital lookbook. Outbound links redirect to official club stores.',
      detailBtn: 'INSPECT →',
      storeBtn: 'STORE ↗',
      modalStoreBtn: 'VISIT OFFICIAL STORE ↗',
      modalColorsTitle: 'DOMINANT COLOR MATRIX',
      modalHueTitle: 'HUE MATCHER // OUTFIT PALETTE',
      modalHueDesc: 'Balanced streetwear pairings anchored to this shirt’s dominant hue:',
      modalFavAdd: '☆ FAVORITE',
      modalFavRemove: '★ SAVED',
      noStoreLink: 'NO STORE LINK',
      noRecords: '[SYS] NO KIT RECORDS FOUND IN ARCHIVE.',
      syncError: '[ERR] DATABASE CONNECTION FAILED:',
      favChip: 'Favorites',
      modeChipAnd: 'Match: AND',
      favAriaAdd: 'add to favorites',
      favAriaRemove: 'remove from favorites'
    }
  };

  let allKits = [];
  let visibleKits = [];
  let activeModalKitId = null;
  let currentLang = 'tr';
  let colorMode = 'or';
  let favoriteIds = loadFavorites();

  // Properly escapes HTML entities (no-op bug fixed)
  function escapeHTML(str) {
    if (!str) return '';
    return String(str).replace(/[&<>'"]/g, (tag) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag));
  }

  // Turkish + Unicode diacritic folding for robust search
  function normalizeText(str) {
    if (!str) return '';
    return String(str)
      .replace(/İ/g, 'i')
      .replace(/I/g, 'i')
      .replace(/ı/g, 'i')
      .replace(/[Şş]/g, 's')
      .replace(/[Ğğ]/g, 'g')
      .replace(/[Üü]/g, 'u')
      .replace(/[Öö]/g, 'o')
      .replace(/[Çç]/g, 'c')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  }

  function hasTurkishChars(str) {
    return /[çğıİöşüÇĞÖŞÜ]/.test(String(str || ''));
  }

  function sanitizeStoreUrl(rawUrl) {
    if (!rawUrl || rawUrl === '#' || rawUrl === 'null') return null;
    try {
      const parsed = new URL(String(rawUrl).trim());
      if (parsed.protocol !== 'https:') return null;
      TRACKING_PARAMS.forEach((param) => parsed.searchParams.delete(param));
      Array.from(parsed.searchParams.keys()).forEach((key) => {
        if (key.toLowerCase().startsWith('utm_')) parsed.searchParams.delete(key);
      });
      return parsed.toString();
    } catch {
      return null;
    }
  }

  function sanitizeImageUrl(rawUrl) {
    if (!rawUrl) return FALLBACK_KIT_SVG;
    const trimmed = String(rawUrl).trim();
    if (trimmed.startsWith('data:image/')) return trimmed;
    try {
      const parsed = new URL(trimmed);
      return parsed.protocol === 'https:' ? parsed.toString() : FALLBACK_KIT_SVG;
    } catch {
      return FALLBACK_KIT_SVG;
    }
  }

  function isCutoutImage(rawUrl) {
    if (!rawUrl) return false;
    try {
      const host = new URL(String(rawUrl)).hostname.toLowerCase();
      return host === 'r2.thesportsdb.com';
    } catch {
      return false;
    }
  }

  function formatLeagueName(slug, lang) {
    const cleanSlug = (slug || 'other').toLowerCase().trim();
    const names = {
      tr: {
        superlig: 'Trendyol Süper Lig',
        premierleague: 'Premier League',
        laliga: 'La Liga',
        seriea: 'Serie A',
        bundesliga: 'Bundesliga',
        ligue1: 'Ligue 1',
        other: 'Diğer Ligler / Retro'
      },
      en: {
        superlig: 'Süper Lig',
        premierleague: 'Premier League',
        laliga: 'La Liga',
        seriea: 'Serie A',
        bundesliga: 'Bundesliga',
        ligue1: 'Ligue 1',
        other: 'Other Leagues / Retro'
      }
    };
    return (names[lang] && names[lang][cleanSlug]) ? names[lang][cleanSlug] : cleanSlug;
  }

  function formatColorLabel(colorKey, lang) {
    const key = (colorKey || '').toLowerCase().trim();
    if (COLOR_META[key]) return COLOR_META[key][lang];
    return key;
  }

  function parseColors(rawColor) {
    return String(rawColor || '')
      .split(',')
      .map((c) => c.trim().toLowerCase())
      .filter(Boolean);
  }

  // Translates both English Süper Lig titles and Turkish European titles cleanly
  function localizeKitName(rawName, lang) {
    const cleaned = String(rawName || '')
      .replace(/^\s*20\d{2}\s*\/\s*20\d{2}\s+/i, '')
      .replace(/\s+/g, ' ')
      .trim();
    const key = normalizeText(cleaned);

    const map = [
      { match: /^home kit$/, tr: 'İç Saha Forması', en: 'Home Kit' },
      { match: /^away kit$/, tr: 'Deplasman Forması', en: 'Away Kit' },
      { match: /^alternative kit 1$/, tr: 'Alternatif Forma 1', en: 'Alternative Kit 1' },
      { match: /^alternative kit 2$/, tr: 'Alternatif Forma 2', en: 'Alternative Kit 2' },
      { match: /^goalkeeper kit$/, tr: 'Kaleci Forması', en: 'Goalkeeper Kit' },
      { match: /^ic saha formasi$/, tr: 'İç Saha Forması', en: 'Home Kit' },
      { match: /^erkek ic saha formasi$/, tr: 'İç Saha Forması', en: 'Home Kit' },
      { match: /^deplasman formasi$/, tr: 'Deplasman Forması', en: 'Away Kit' },
      { match: /^deplasman mac formasi$/, tr: 'Deplasman Maç Forması', en: 'Away Match Kit' },
      { match: /^authentic ic saha formasi$/, tr: 'Authentic İç Saha Forması', en: 'Authentic Home Kit' },
      { match: /^dorduncu forma$/, tr: 'Dördüncü Forma', en: 'Fourth Kit' },
      { match: /^stadyum ic saha formasi$/, tr: 'Stadyum İç Saha Forması', en: 'Stadium Home Kit' },
      { match: /^stadyum deplasman formasi$/, tr: 'Stadyum Deplasman Forması', en: 'Stadium Away Kit' },
      { match: /^ucuncu alternatif forma$/, tr: 'Üçüncü Alternatif Forma', en: 'Third Kit' }
    ];

    const hit = map.find((entry) => entry.match.test(key));
    if (hit) return hit[lang];

    if (lang === 'en') {
      return cleaned
        .replace(/İç Saha Forması/gi, 'Home Kit')
        .replace(/Deplasman Forması/gi, 'Away Kit')
        .replace(/Üçüncü Alternatif Forma/gi, 'Third Kit')
        .replace(/Dördüncü Forma/gi, 'Fourth Kit')
        .replace(/Kaleci Forması/gi, 'Goalkeeper Kit')
        .replace(/Stadyum/gi, 'Stadium')
        .replace(/Maç Forması/gi, 'Match Kit')
        .replace(/Erkek/gi, "Men's");
    }
    return cleaned;
  }

  function loadFavorites() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_FAV_KEY) || '[]');
      return new Set(Array.isArray(raw) ? raw.map(String) : []);
    } catch {
      return new Set();
    }
  }

  function saveFavorites() {
    try {
      localStorage.setItem(STORAGE_FAV_KEY, JSON.stringify(Array.from(favoriteIds)));
    } catch {
      // ignore storage errors
    }
  }

  function loadLanguage() {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get('lang');
    if (paramLang === 'tr' || paramLang === 'en') return paramLang;
    try {
      const stored = localStorage.getItem(STORAGE_LANG_KEY);
      if (stored === 'tr' || stored === 'en') return stored;
    } catch {
      // ignore
    }
    return 'tr';
  }

  function saveLanguage(lang) {
    try {
      localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // ignore
    }
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  function updateFavHeaderUI() {
    const dict = translations[currentLang];
    const favOnlyCheckbox = document.getElementById('filter-favorites');
    const favBtn = document.getElementById('fav-header-btn');
    const favStar = document.getElementById('fav-header-star');
    const isPressed = Boolean(favOnlyCheckbox && favOnlyCheckbox.checked);

    setText('fav-header-count', String(favoriteIds.size));
    if (favBtn) {
      favBtn.setAttribute('aria-pressed', String(isPressed));
      favBtn.classList.toggle('border-[#CCFF00]', isPressed);
      favBtn.classList.toggle('text-[#CCFF00]', isPressed);
    }
    if (favStar) {
      favStar.textContent = isPressed || favoriteIds.size > 0 ? '★' : '☆';
    }
    setText('fav-header-label', dict.favHeader);
  }

  function toggleFavorite(kitId) {
    const key = String(kitId);
    if (favoriteIds.has(key)) {
      favoriteIds.delete(key);
    } else {
      favoriteIds.add(key);
    }
    saveFavorites();
    updateFavHeaderUI();
    updateModalFavButton();
    renderGrid();
  }

  function updateModalFavButton() {
    const btn = document.getElementById('modal-fav-btn');
    if (!btn || activeModalKitId === null) return;
    const dict = translations[currentLang];
    const isFav = favoriteIds.has(String(activeModalKitId));
    btn.textContent = isFav ? dict.modalFavRemove : dict.modalFavAdd;
    btn.setAttribute('aria-pressed', String(isFav));
    btn.classList.toggle('border-[#CCFF00]', isFav);
    btn.classList.toggle('text-[#CCFF00]', isFav);
  }

  function getFilterState() {
    const searchInput = document.getElementById('search-input');
    const sortSelect = document.getElementById('sort-select');
    const favOnly = document.getElementById('filter-favorites');
    return {
      query: searchInput ? searchInput.value.trim() : '',
      colors: Array.from(document.querySelectorAll('.filter-color:checked')).map((el) => el.value.toLowerCase()),
      leagues: Array.from(document.querySelectorAll('.filter-league:checked')).map((el) => el.value.toLowerCase()),
      mode: colorMode,
      sort: sortSelect ? sortSelect.value : 'default',
      favOnly: Boolean(favOnly && favOnly.checked)
    };
  }

  function syncUrlWithFilters(state) {
    const params = new URLSearchParams();
    if (currentLang !== 'tr') params.set('lang', currentLang);
    if (state.query) params.set('q', state.query);
    if (state.colors.length > 0) params.set('colors', state.colors.join(','));
    if (state.colors.length > 1 && state.mode === 'and') params.set('mode', 'and');
    if (state.leagues.length > 0) params.set('leagues', state.leagues.join(','));
    if (state.sort && state.sort !== 'default') params.set('sort', state.sort);
    if (state.favOnly) params.set('fav', '1');

    const qs = params.toString();
    const newUrl = qs ? `${window.location.pathname}?${qs}${window.location.hash}` : `${window.location.pathname}${window.location.hash}`;
    window.history.replaceState(null, '', newUrl);
  }

  function restoreFiltersFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('q');
    const searchInput = document.getElementById('search-input');
    if (q && searchInput) searchInput.value = q;

    const colorsParam = params.get('colors');
    if (colorsParam) {
      const selected = new Set(colorsParam.split(',').map((s) => s.trim().toLowerCase()));
      document.querySelectorAll('.filter-color').forEach((cb) => {
        cb.checked = selected.has(cb.value.toLowerCase());
      });
    }

    if (params.get('mode') === 'and') {
      colorMode = 'and';
    }

    const leaguesParam = params.get('leagues');
    if (leaguesParam) {
      const selected = new Set(leaguesParam.split(',').map((s) => s.trim().toLowerCase()));
      document.querySelectorAll('.filter-league').forEach((cb) => {
        cb.checked = selected.has(cb.value.toLowerCase());
      });
    }

    const sortParam = params.get('sort');
    const sortSelect = document.getElementById('sort-select');
    if (sortParam && sortSelect && ['default', 'team-asc', 'team-desc', 'season-desc'].includes(sortParam)) {
      sortSelect.value = sortParam;
    }

    if (params.get('fav') === '1') {
      const favOnly = document.getElementById('filter-favorites');
      if (favOnly) favOnly.checked = true;
    }
  }

  function updateColorModeButton() {
    const btn = document.getElementById('color-mode-toggle');
    if (!btn) return;
    const dict = translations[currentLang];
    const isAnd = colorMode === 'and';
    btn.dataset.mode = colorMode;
    btn.textContent = isAnd ? dict.colorModeAnd : dict.colorModeOr;
    btn.setAttribute('aria-pressed', String(isAnd));
    btn.classList.toggle('border-[#CCFF00]', isAnd);
    btn.classList.toggle('text-[#CCFF00]', isAnd);
  }

  function applyLanguage() {
    const dict = translations[currentLang];
    document.documentElement.lang = currentLang;

    const langSelect = document.getElementById('lang-select');
    if (langSelect) langSelect.value = currentLang;

    setText('nav-catalogue', dict.navCatalogue);
    setText('nav-manifesto', dict.navManifesto);
    setText('lbl-fav-only', dict.favOnly);

    setText('hero-badge', dict.heroBadge);
    const heroTitle = document.getElementById('hero-title');
    if (heroTitle) {
      heroTitle.textContent = '';
      heroTitle.append(document.createTextNode(dict.heroTitleLine1));
      heroTitle.append(document.createElement('br'));
      const accent = document.createElement('span');
      accent.className = 'text-[#CCFF00]';
      accent.textContent = dict.heroTitleAccent;
      heroTitle.append(accent);
    }
    setText('hero-desc', dict.heroDesc);
    setText('hero-explore-btn', dict.btnExplore);
    setText('random-kit-btn', dict.btnRandom);
    setText('hero-spec-1', dict.spec1);
    setText('hero-spec-2', dict.spec2);
    setText('hero-spec-3', dict.spec3);

    setText('filter-panel-title', dict.filterTitle);
    setText('reset-filters-btn', dict.resetBtn);
    setText('empty-reset-btn', dict.emptyResetBtn);
    setText('search-title-text', dict.searchTitle);
    const searchInput = document.getElementById('search-input');
    if (searchInput) searchInput.placeholder = dict.searchPlaceholder;
    setText('color-filter-text', dict.colorTitle);
    setText('league-filter-text', dict.leagueTitle);

    ['red', 'yellow', 'blue', 'green', 'black', 'white', 'orange', 'purple'].forEach((colorKey) => {
      setText(`lbl-${colorKey}`, COLOR_META[colorKey][currentLang]);
    });

    document.querySelectorAll('.lg-txt').forEach((span) => {
      const slug = span.getAttribute('data-slug');
      span.textContent = formatLeagueName(slug, currentLang);
      if (slug !== 'superlig' && slug !== 'other') {
        span.setAttribute('lang', 'en');
      } else {
        span.setAttribute('lang', currentLang);
      }
    });

    setText('sort-label', dict.sortLabel);
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
      const map = {
        default: dict.sortDefault,
        'team-asc': dict.sortTeamAsc,
        'team-desc': dict.sortTeamDesc,
        'season-desc': dict.sortSeasonDesc
      };
      Array.from(sortSelect.options).forEach((opt) => {
        if (map[opt.value]) opt.textContent = map[opt.value];
      });
    }

    setText('empty-title', dict.emptyTitle);
    setText('empty-desc', dict.emptyDesc);

    setText('culture-main-title', dict.cultureMainTitle);
    setText('culture-main-desc', dict.cultureMainDesc);
    setText('card1-title', dict.card1Title);
    setText('card1-desc', dict.card1Desc);
    setText('card2-title', dict.card2Title);
    setText('card2-desc', dict.card2Desc);
    setText('card3-title', dict.card3Title);
    setText('card3-desc', dict.card3Desc);

    setText('link-cat', dict.linkCat);
    setText('link-top', dict.linkTop);
    setText('footer-legal', dict.footerLegal);

    setText('modal-colors-title', dict.modalColorsTitle);
    setText('modal-hue-title', dict.modalHueTitle);
    setText('modal-hue-desc', dict.modalHueDesc);

    updateColorModeButton();
    updateFavHeaderUI();
    renderGrid();

    if (activeModalKitId !== null) {
      const kit = allKits.find((k) => String(k.id) === String(activeModalKitId));
      if (kit) populateModal(kit);
    }
  }

  function resetAllFilters() {
    const searchInput = document.getElementById('search-input');
    if (searchInput) searchInput.value = '';
    document.querySelectorAll('.filter-color, .filter-league').forEach((cb) => {
      cb.checked = false;
    });
    const favOnly = document.getElementById('filter-favorites');
    if (favOnly) favOnly.checked = false;
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) sortSelect.value = 'default';
    colorMode = 'or';
    updateColorModeButton();
    updateFavHeaderUI();
    renderGrid();
  }

  function renderActiveChips(state) {
    const container = document.getElementById('active-chips');
    if (!container) return;
    const dict = translations[currentLang];
    container.textContent = '';

    const hasActive = Boolean(
      state.query || state.colors.length || state.leagues.length || state.favOnly
    );

    const resetBtn = document.getElementById('reset-filters-btn');
    if (resetBtn) resetBtn.classList.toggle('hidden', !hasActive && state.sort === 'default');

    const clearSearchBtn = document.getElementById('clear-search-btn');
    if (clearSearchBtn) clearSearchBtn.classList.toggle('hidden', !state.query);

    if (!hasActive) {
      const hint = document.createElement('span');
      hint.className = 'font-mono-tech text-[11px] text-neutral-400 uppercase tracking-wider';
      hint.textContent = dict.allShownHint;
      container.append(hint);
      return;
    }

    function addChip(label, onRemove, langAttr) {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-wider border border-[#CCFF00]/50 bg-[#CCFF00]/10 text-[#CCFF00] px-2.5 py-1 hover:bg-[#CCFF00] hover:text-black transition-colors cursor-pointer';
      if (langAttr) chip.setAttribute('lang', langAttr);
      chip.textContent = label + ' ×';
      chip.addEventListener('click', onRemove);
      container.append(chip);
    }

    if (state.query) {
      addChip(`"${state.query}"`, () => {
        const input = document.getElementById('search-input');
        if (input) input.value = '';
        renderGrid();
      });
    }

    state.colors.forEach((c) => {
      addChip(formatColorLabel(c, currentLang), () => {
        const cb = document.getElementById(`color-${c}`);
        if (cb) cb.checked = false;
        renderGrid();
      });
    });

    if (state.colors.length > 1 && state.mode === 'and') {
      addChip(dict.modeChipAnd, () => {
        colorMode = 'or';
        updateColorModeButton();
        renderGrid();
      });
    }

    state.leagues.forEach((lg) => {
      const langAttr = (lg !== 'superlig' && lg !== 'other') ? 'en' : currentLang;
      addChip(formatLeagueName(lg, currentLang), () => {
        const cb = document.querySelector(`.filter-league[value="${lg}"]`);
        if (cb) cb.checked = false;
        renderGrid();
      }, langAttr);
    });

    if (state.favOnly) {
      addChip(dict.favChip, () => {
        const favOnly = document.getElementById('filter-favorites');
        if (favOnly) favOnly.checked = false;
        updateFavHeaderUI();
        renderGrid();
      });
    }
  }

  function createKitCard(kit) {
    const dict = translations[currentLang];
    const teamName = String(kit.team_name || '').trim();
    const leagueSlug = String(kit.league || 'other').toLowerCase().trim();
    const seasonText = String(kit.season || '').replace('-', '/');
    const kitNameLocalized = localizeKitName(kit.kit_name, currentLang);
    const colors = parseColors(kit.color);
    const storeUrl = sanitizeStoreUrl(kit.store_url);
    const imageUrl = sanitizeImageUrl(kit.image_url);
    const isFav = favoriteIds.has(String(kit.id));
    const isEnglishTeam = !hasTurkishChars(teamName);

    const article = document.createElement('article');
    article.className = 'kit-item group flex flex-col bg-[#0E0E0E] border border-[#1F1F1F] hover:border-[#CCFF00] transition-colors duration-200';

    // Media wrapper (clickable button for keyboard-accessible modal inspection)
    const mediaBtn = document.createElement('button');
    mediaBtn.type = 'button';
    mediaBtn.className = 'relative aspect-[3/4] w-full bg-[#121212] overflow-hidden border-b border-[#1F1F1F] cursor-pointer block text-left focus-visible:outline-2 focus-visible:outline-[#CCFF00] focus-visible:outline-inset';
    mediaBtn.setAttribute('aria-label', `${teamName} — ${kitNameLocalized} ${seasonText}`);
    mediaBtn.addEventListener('click', () => openKitModal(kit));

    const img = document.createElement('img');
    img.src = imageUrl;
    img.alt = `${teamName} ${seasonText} ${kitNameLocalized}`.trim();
    img.loading = 'lazy';
    img.decoding = 'async';
    img.referrerPolicy = 'no-referrer';
    img.className = isCutoutImage(imageUrl)
      ? 'h-full w-full object-contain object-center p-5 transition-transform duration-500 group-hover:scale-[1.04]'
      : 'h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]';
    img.addEventListener('error', () => {
      img.src = FALLBACK_KIT_SVG;
    }, { once: true });

    mediaBtn.append(img);

    // Floating favorite button on card
    const favBtn = document.createElement('button');
    favBtn.type = 'button';
    favBtn.className = 'absolute top-2.5 right-2.5 z-10 w-8 h-8 flex items-center justify-center bg-[#0A0A0A]/85 border border-[#2A2A2A] hover:border-[#CCFF00] text-sm cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-[#CCFF00]';
    favBtn.classList.toggle('text-[#CCFF00]', isFav);
    favBtn.classList.toggle('text-neutral-300', !isFav);
    favBtn.setAttribute('aria-pressed', String(isFav));
    favBtn.setAttribute('aria-label', `${teamName} ${isFav ? dict.favAriaRemove : dict.favAriaAdd}`);
    favBtn.textContent = isFav ? '★' : '☆';
    favBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleFavorite(kit.id);
    });

    const mediaShell = document.createElement('div');
    mediaShell.className = 'relative';
    mediaShell.append(mediaBtn, favBtn);

    // Card content
    const body = document.createElement('div');
    body.className = 'p-4 flex flex-col justify-between flex-1 gap-4';

    const topInfo = document.createElement('div');
    topInfo.className = 'space-y-1.5';

    const badgeRow = document.createElement('div');
    badgeRow.className = 'flex items-center justify-between gap-2';

    const leagueBadge = document.createElement('span');
    leagueBadge.className = 'font-mono-tech text-[10px] text-[#CCFF00] border border-[#CCFF00]/30 bg-[#CCFF00]/5 px-2 py-0.5 uppercase tracking-wider';
    if (leagueSlug !== 'superlig' && leagueSlug !== 'other') {
      leagueBadge.setAttribute('lang', 'en');
    }
    leagueBadge.textContent = formatLeagueName(leagueSlug, currentLang);

    const seasonSpan = document.createElement('span');
    seasonSpan.className = 'font-mono-tech text-[10px] text-neutral-400 tracking-wider tabular-nums';
    seasonSpan.textContent = seasonText;

    badgeRow.append(leagueBadge, seasonSpan);

    const titleBtn = document.createElement('button');
    titleBtn.type = 'button';
    titleBtn.className = 'text-left w-full pt-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#CCFF00]';
    titleBtn.addEventListener('click', () => openKitModal(kit));

    const teamHeading = document.createElement('h3');
    teamHeading.className = 'text-base font-bold text-white uppercase tracking-tight group-hover:text-[#CCFF00] transition-colors';
    if (isEnglishTeam) teamHeading.setAttribute('lang', 'en');
    teamHeading.textContent = teamName;

    const kitDesc = document.createElement('p');
    kitDesc.className = 'text-xs text-neutral-400 uppercase tracking-wide mt-0.5';
    if (currentLang === 'en') kitDesc.setAttribute('lang', 'en');
    kitDesc.textContent = kitNameLocalized;

    titleBtn.append(teamHeading, kitDesc);
    topInfo.append(badgeRow, titleBtn);

    // Bottom bar: Color dots + Inspect & Store links
    const bottomRow = document.createElement('div');
    bottomRow.className = 'flex items-center justify-between gap-2 pt-3 border-t border-[#1F1F1F] font-mono-tech text-[10px] tracking-wider';

    const colorWrap = document.createElement('div');
    colorWrap.className = 'flex items-center gap-1.5 min-w-0';
    colors.forEach((c) => {
      const meta = COLOR_META[c];
      const dot = document.createElement('span');
      dot.className = `w-2.5 h-2.5 rounded-full inline-block shrink-0 ${meta ? meta.swatchClass : 'swatch-gray'}`;
      dot.title = formatColorLabel(c, currentLang);
      dot.setAttribute('aria-hidden', 'true');
      colorWrap.append(dot);
    });
    const colorText = document.createElement('span');
    colorText.className = 'text-neutral-400 uppercase truncate';
    colorText.textContent = colors.map((c) => formatColorLabel(c, currentLang)).join(' / ');
    colorWrap.append(colorText);

    const actionsWrap = document.createElement('div');
    actionsWrap.className = 'flex items-center gap-3 shrink-0';

    if (storeUrl) {
      const storeLink = document.createElement('a');
      storeLink.href = storeUrl;
      storeLink.target = '_blank';
      storeLink.rel = 'noopener noreferrer';
      storeLink.className = 'text-white hover:text-[#CCFF00] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-[#CCFF00]';
      storeLink.textContent = dict.storeBtn;
      actionsWrap.append(storeLink);
    }

    bottomRow.append(colorWrap, actionsWrap);
    body.append(topInfo, bottomRow);
    article.append(mediaShell, body);
    return article;
  }

  function filterAndSortKits(state) {
    const qNorm = normalizeText(state.query);

    const filtered = allKits.filter((kit) => {
      const team = String(kit.team_name || '').trim();
      const leagueSlug = String(kit.league || 'other').toLowerCase().trim();
      const colors = parseColors(kit.color);

      if (state.favOnly && !favoriteIds.has(String(kit.id))) return false;

      if (qNorm) {
        const haystackParts = [
          team,
          kit.kit_name,
          localizeKitName(kit.kit_name, 'tr'),
          localizeKitName(kit.kit_name, 'en'),
          formatLeagueName(leagueSlug, 'tr'),
          formatLeagueName(leagueSlug, 'en'),
          kit.season,
          String(kit.season || '').replace('-', '/'),
          ...colors.map((c) => formatColorLabel(c, 'tr')),
          ...colors.map((c) => formatColorLabel(c, 'en'))
        ];
        const haystack = normalizeText(haystackParts.join(' '));
        if (!haystack.includes(qNorm)) return false;
      }

      if (state.leagues.length > 0) {
        const isMainLeague = MAIN_LEAGUES.includes(leagueSlug);
        const leagueMatch = state.leagues.includes(leagueSlug) ||
          (state.leagues.includes('other') && !isMainLeague);
        if (!leagueMatch) return false;
      }

      if (state.colors.length > 0) {
        const colorMatch = state.mode === 'and'
          ? state.colors.every((c) => colors.includes(c))
          : state.colors.some((c) => colors.includes(c));
        if (!colorMatch) return false;
      }

      return true;
    });

    const sorted = filtered.slice();
    if (state.sort === 'team-asc') {
      sorted.sort((a, b) => String(a.team_name || '').localeCompare(String(b.team_name || ''), currentLang));
    } else if (state.sort === 'team-desc') {
      sorted.sort((a, b) => String(b.team_name || '').localeCompare(String(a.team_name || ''), currentLang));
    } else if (state.sort === 'season-desc') {
      sorted.sort((a, b) => String(b.season || '').localeCompare(String(a.season || '')));
    }

    return sorted;
  }

  function renderGrid() {
    const grid = document.getElementById('kit-grid');
    const emptyState = document.getElementById('empty-state');
    if (!grid) return;

    const state = getFilterState();
    syncUrlWithFilters(state);
    renderActiveChips(state);

    if (allKits.length === 0) return;

    visibleKits = filterAndSortKits(state);
    setText('stats-total', String(visibleKits.length));

    grid.textContent = '';
    const fragment = document.createDocumentFragment();
    visibleKits.forEach((kit) => {
      fragment.append(createKitCard(kit));
    });
    grid.append(fragment);

    if (emptyState) {
      emptyState.classList.toggle('hidden', visibleKits.length > 0);
    }
  }

  function populateModal(kit) {
    const dict = translations[currentLang];
    const teamName = String(kit.team_name || '').trim();
    const leagueSlug = String(kit.league || 'other').toLowerCase().trim();
    const seasonText = String(kit.season || '').replace('-', '/');
    const kitNameLocalized = localizeKitName(kit.kit_name, currentLang);
    const colors = parseColors(kit.color);
    const primaryColor = colors[0] && COLOR_META[colors[0]] ? colors[0] : 'black';
    const storeUrl = sanitizeStoreUrl(kit.store_url);

    const img = document.getElementById('modal-img');
    if (img) {
      const resolvedUrl = sanitizeImageUrl(kit.image_url);
      img.src = resolvedUrl;
      img.alt = `${teamName} ${seasonText} ${kitNameLocalized}`.trim();
      img.referrerPolicy = 'no-referrer';
      img.className = isCutoutImage(resolvedUrl)
        ? 'w-full h-full object-contain object-center p-6 sm:p-8 max-h-[60vh] md:max-h-[72vh]'
        : 'w-full h-full object-cover object-center max-h-[60vh] md:max-h-[72vh]';
    }

    const leagueEl = document.getElementById('modal-league');
    if (leagueEl) {
      leagueEl.textContent = formatLeagueName(leagueSlug, currentLang);
      if (leagueSlug !== 'superlig' && leagueSlug !== 'other') {
        leagueEl.setAttribute('lang', 'en');
      } else {
        leagueEl.setAttribute('lang', currentLang);
      }
    }

    setText('modal-season', seasonText);

    const teamEl = document.getElementById('modal-team');
    if (teamEl) {
      teamEl.textContent = teamName;
      teamEl.setAttribute('lang', hasTurkishChars(teamName) ? 'tr' : 'en');
    }

    const kitNameEl = document.getElementById('modal-kit-name');
    if (kitNameEl) {
      kitNameEl.textContent = kitNameLocalized;
      kitNameEl.setAttribute('lang', currentLang);
    }

    // Dominant colors
    const colorsContainer = document.getElementById('modal-colors');
    if (colorsContainer) {
      colorsContainer.textContent = '';
      colors.forEach((c) => {
        const meta = COLOR_META[c] || { tr: c, en: c, hex: '#737373', swatchClass: 'swatch-gray' };
        const chip = document.createElement('div');
        chip.className = 'inline-flex items-center gap-2 border border-[#262626] bg-[#0A0A0A] px-3 py-1.5 font-mono-tech text-[11px] uppercase tracking-wider';

        const dot = document.createElement('span');
        dot.className = `w-3 h-3 rounded-full inline-block shrink-0 ${meta.swatchClass}`;
        dot.setAttribute('aria-hidden', 'true');

        const label = document.createElement('span');
        label.className = 'text-neutral-200';
        label.textContent = meta[currentLang];

        const hex = document.createElement('span');
        hex.className = 'text-neutral-400';
        hex.textContent = meta.hex;

        chip.append(dot, label, hex);
        colorsContainer.append(chip);
      });
    }

    // Hue Matcher pairings
    const pairingsContainer = document.getElementById('modal-pairings');
    if (pairingsContainer) {
      pairingsContainer.textContent = '';
      const pairings = COLOR_META[primaryColor].pairings[currentLang];
      pairings.forEach((item) => {
        const row = document.createElement('div');
        row.className = 'flex items-center justify-between gap-3 border border-[#1F1F1F] bg-[#0A0A0A] px-3 py-2';

        const left = document.createElement('div');
        left.className = 'flex items-center gap-2.5 min-w-0';

        const swatch = document.createElement('span');
        swatch.className = `w-4 h-4 rounded-sm inline-block shrink-0 ${item.cls}`;
        swatch.setAttribute('aria-hidden', 'true');

        const textWrap = document.createElement('div');
        textWrap.className = 'min-w-0';

        const slot = document.createElement('span');
        slot.className = 'font-mono-tech text-[10px] text-neutral-400 uppercase tracking-wider block';
        slot.textContent = item.slot;

        const name = document.createElement('span');
        name.className = 'text-xs text-neutral-100 block truncate';
        name.textContent = item.label;

        textWrap.append(slot, name);
        left.append(swatch, textWrap);

        const hex = document.createElement('span');
        hex.className = 'font-mono-tech text-[10px] text-neutral-400 uppercase shrink-0';
        hex.textContent = item.hex;

        row.append(left, hex);
        pairingsContainer.append(row);
      });
    }

    const storeLink = document.getElementById('modal-store-link');
    if (storeLink) {
      if (storeUrl) {
        storeLink.href = storeUrl;
        storeLink.textContent = dict.modalStoreBtn;
        storeLink.classList.remove('pointer-events-none', 'opacity-50');
      } else {
        storeLink.removeAttribute('href');
        storeLink.textContent = dict.noStoreLink;
        storeLink.classList.add('pointer-events-none', 'opacity-50');
      }
    }

    updateModalFavButton();
  }

  function openKitModal(kit) {
    const dialog = document.getElementById('kit-modal');
    if (!dialog) return;
    activeModalKitId = kit.id;
    populateModal(kit);
    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
  }

  function closeKitModal() {
    const dialog = document.getElementById('kit-modal');
    if (!dialog) return;
    if (typeof dialog.close === 'function' && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
    }
    activeModalKitId = null;
  }

  function bindEvents() {
    const langSelect = document.getElementById('lang-select');
    if (langSelect) {
      langSelect.addEventListener('change', () => {
        currentLang = langSelect.value === 'en' ? 'en' : 'tr';
        saveLanguage(currentLang);
        applyLanguage();
      });
    }

    const searchInput = document.getElementById('search-input');
    if (searchInput) {
      searchInput.addEventListener('input', renderGrid);
    }

    const clearSearchBtn = document.getElementById('clear-search-btn');
    if (clearSearchBtn) {
      clearSearchBtn.addEventListener('click', () => {
        if (searchInput) {
          searchInput.value = '';
          searchInput.focus();
        }
        renderGrid();
      });
    }

    document.querySelectorAll('.filter-color, .filter-league').forEach((cb) => {
      cb.addEventListener('change', renderGrid);
    });

    const colorModeBtn = document.getElementById('color-mode-toggle');
    if (colorModeBtn) {
      colorModeBtn.addEventListener('click', () => {
        colorMode = colorMode === 'or' ? 'and' : 'or';
        updateColorModeButton();
        renderGrid();
      });
    }

    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
      sortSelect.addEventListener('change', renderGrid);
    }

    const favOnlyCheckbox = document.getElementById('filter-favorites');
    if (favOnlyCheckbox) {
      favOnlyCheckbox.addEventListener('change', () => {
        updateFavHeaderUI();
        renderGrid();
      });
    }

    const favHeaderBtn = document.getElementById('fav-header-btn');
    if (favHeaderBtn) {
      favHeaderBtn.addEventListener('click', () => {
        if (favOnlyCheckbox) {
          favOnlyCheckbox.checked = !favOnlyCheckbox.checked;
        }
        updateFavHeaderUI();
        renderGrid();
        const cat = document.getElementById('catalogue');
        if (cat) cat.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    ['reset-filters-btn', 'empty-reset-btn'].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener('click', resetAllFilters);
    });

    const mobileToggle = document.getElementById('mobile-filter-toggle');
    const filterBody = document.getElementById('filter-body');
    if (mobileToggle && filterBody) {
      mobileToggle.addEventListener('click', () => {
        const isHidden = filterBody.classList.toggle('hidden');
        mobileToggle.textContent = isHidden ? '[ + ]' : '[ − ]';
        mobileToggle.setAttribute('aria-expanded', String(!isHidden));
      });
    }

    const randomBtn = document.getElementById('random-kit-btn');
    if (randomBtn) {
      randomBtn.addEventListener('click', () => {
        const pool = visibleKits.length > 0 ? visibleKits : allKits;
        if (pool.length === 0) return;
        const pick = pool[Math.floor(Math.random() * pool.length)];
        openKitModal(pick);
      });
    }

    const topBtn = document.getElementById('link-top');
    if (topBtn) {
      topBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    const modalImg = document.getElementById('modal-img');
    if (modalImg) {
      modalImg.addEventListener('error', () => {
        if (modalImg.src !== FALLBACK_KIT_SVG) {
          modalImg.src = FALLBACK_KIT_SVG;
        }
      });
    }

    const modalCloseBtn = document.getElementById('modal-close-btn');
    if (modalCloseBtn) {
      modalCloseBtn.addEventListener('click', closeKitModal);
    }

    const modalFavBtn = document.getElementById('modal-fav-btn');
    if (modalFavBtn) {
      modalFavBtn.addEventListener('click', () => {
        if (activeModalKitId !== null) toggleFavorite(activeModalKitId);
      });
    }

    const dialog = document.getElementById('kit-modal');
    if (dialog) {
      dialog.addEventListener('click', (e) => {
        if (e.target === dialog) closeKitModal();
      });
      dialog.addEventListener('cancel', () => {
        activeModalKitId = null;
      });
    }
  }

  async function fetchKits() {
    const dict = translations[currentLang];
    const grid = document.getElementById('kit-grid');
    const loadingText = document.getElementById('loading-text');

    try {
      const headers = { apikey: SUPABASE_ANON_KEY };
      if (SUPABASE_ANON_KEY.startsWith('eyJ')) {
        headers.Authorization = `Bearer ${SUPABASE_ANON_KEY}`;
      }

      const selectCols = 'id,team_name,kit_name,league,season,color,image_url,store_url';
      const response = await fetch(`${SUPABASE_URL}/rest/v1/kits?select=${selectCols}&order=id.asc`, {
        method: 'GET',
        headers
      });

      if (!response.ok) {
        const errBody = await response.text();
        throw new Error(`HTTP ${response.status} — ${errBody || response.statusText}`);
      }

      const data = await response.json();
      if (loadingText) loadingText.remove();

      if (!Array.isArray(data) || data.length === 0) {
        if (grid) {
          grid.textContent = '';
          const p = document.createElement('p');
          p.className = 'font-mono-tech text-xs text-neutral-400 col-span-full uppercase tracking-widest py-10';
          p.textContent = dict.noRecords;
          grid.append(p);
        }
        return;
      }

      allKits = data.map((kit) => ({
        ...kit,
        team_name: String(kit.team_name || '').trim()
      }));

      renderGrid();
    } catch (error) {
      console.error('Supabase Sync Error:', error);
      if (loadingText) loadingText.remove();
      if (grid) {
        grid.textContent = '';
        const box = document.createElement('div');
        box.className = 'col-span-full border border-red-900/60 bg-red-950/20 p-5 font-mono-tech text-xs text-red-400 space-y-1';

        const p1 = document.createElement('p');
        p1.className = 'font-bold';
        p1.textContent = dict.syncError;

        const p2 = document.createElement('p');
        p2.className = 'text-[11px] text-red-300/80';
        // Using textContent + escaped string guarantees safe error display
        p2.textContent = error && error.message ? String(error.message) : escapeHTML(String(error));

        box.append(p1, p2);
        grid.append(box);
      }
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    currentLang = loadLanguage();
    restoreFiltersFromUrl();
    bindEvents();
    applyLanguage();
    fetchKits();
  });
})();
