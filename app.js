/* KITHUE — Dark Bento Stadium HUD v2 Engine */
(() => {
  'use strict';

  const SUPABASE_URL = 'https://ixghigqqpackccgyohac.supabase.co';
  const SUPABASE_ANON_KEY = 'sb_publishable_1rmL19IZMV-5AvGg4UY8lA_JbCP-Cfs';
  const STORAGE_LANG_KEY = 'kithue_lang';
  const STORAGE_FAV_KEY = 'kithue_favorites';
  const MAIN_LEAGUES = ['superlig', 'premierleague', 'laliga', 'seriea', 'bundesliga', 'ligue1'];
  const TRACKING_PARAMS = ['srsltid', 'fbclid', 'gclid', 'mc_cid', 'mc_eid'];
  const SPOTLIGHT_TEAMS = ['Liverpool', 'Manchester City', 'Fiorentina'];

  const FALLBACK_KIT_SVG = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400" width="300" height="400">' +
    '<rect width="300" height="400" fill="transparent"/>' +
    '<path d="M95 95 L125 80 C138 92 162 92 175 80 L205 95 L245 135 L220 165 L195 145 L195 310 L105 310 L105 145 L80 165 L55 135 Z" fill="none" stroke="#3F3F46" stroke-width="3"/>' +
    '<text x="150" y="215" fill="#71717A" font-family="monospace" font-size="11" text-anchor="middle" letter-spacing="3">KITHUE // ARCHIVE</text>' +
    '</svg>'
  );

  const COLOR_META = {
    red: {
      tr: 'Kırmızı', en: 'Red', hex: '#DC2626', swatchClass: 'swatch-red', glowClass: 'stage-glow-red',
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
      tr: 'Sarı', en: 'Yellow', hex: '#FBBF24', swatchClass: 'swatch-yellow', glowClass: 'stage-glow-yellow',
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
      tr: 'Mavi', en: 'Blue', hex: '#2563EB', swatchClass: 'swatch-blue', glowClass: 'stage-glow-blue',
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
      tr: 'Yeşil', en: 'Green', hex: '#10B981', swatchClass: 'swatch-green', glowClass: 'stage-glow-green',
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
      tr: 'Siyah', en: 'Black', hex: '#18181B', swatchClass: 'swatch-black', glowClass: 'stage-glow-black',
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
      tr: 'Beyaz', en: 'White', hex: '#FAFAFA', swatchClass: 'swatch-white', glowClass: 'stage-glow-white',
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
      tr: 'Turuncu', en: 'Orange', hex: '#F97316', swatchClass: 'swatch-orange', glowClass: 'stage-glow-orange',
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
      tr: 'Mor', en: 'Purple', hex: '#9333EA', swatchClass: 'swatch-purple', glowClass: 'stage-glow-purple',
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
      tr: 'Gri', en: 'Gray', hex: '#71717A', swatchClass: 'swatch-gray', glowClass: 'stage-glow-gray',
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
      heroTitleLine1: 'SOKAK MODASI VE ',
      heroTitleLine2: 'FORMA KÜLTÜRÜ',
      btnExplore: 'KATALOĞU KEŞFET ↓',
      btnRandom: 'RASTGELE FORMA ↻',
      spectrumLabel: 'HIZLI RENK SPEKTRUMU',
      spectrumAll: '[ TÜM RENKLER ]',
      mobileFilter: 'FİLTRE',
      allLeagues: 'TÜMÜ',
      resetBtn: 'SIFIRLA',
      emptyResetBtn: 'FİLTRELERİ SIFIRLA',
      searchTitle: 'FORMA ARA',
      searchPlaceholder: 'ARŞİVDE ARA...',
      colorTitle: 'RENKLER',
      colorModeOr: 'VEYA',
      colorModeAnd: 'VE',
      leagueTitle: 'LİGLER',
      sortLabel: 'SIRALA',
      sortDefault: 'SIRALA',
      sortTeamAsc: 'A–Z',
      sortTeamDesc: 'Z–A',
      sortSeasonDesc: 'YENİ',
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
      leagueArchivesTitle: 'LİG ARŞİVLERİ',
      faqEyebrow: 'ARCHIVE // FAQ',
      faqMainTitle: 'SIKÇA SORULAN SORULAR',
      faq1Q: 'KITHUE nedir ve nasıl çalışır?',
      faq1A: 'KITHUE; Trendyol Süper Lig, Premier League, La Liga, Serie A, Bundesliga ve Ligue 1 olmak üzere 6 büyük ligden 96 futbol formasını baskın renk matrisine göre kataloglayan bağımsız dijital bir lookbook ve blokecore arşividir.',
      faq2Q: 'Formalar resmi mağazalardan mı veriliyor?',
      faq2A: 'Evet. KITHUE doğrudan satış yapmaz; her karttaki mağaza bağlantısı takip parametreleri (srsltid, utm_*) temizlenmiş şekilde doğrudan kulüplerin veya üreticilerin resmi HTTPS mağazalarına yönlendirir.',
      faq3Q: 'Hue Matcher kombin paleti nasıl kullanılır?',
      faq3A: 'Herhangi bir forma kartına tıklayarak açılan detay penceresinde formanın baskın rengine göre hazırlanmış pantolon, ayakkabı ve dış giyim renk eşleşmelerini (Hex kodlarıyla) görebilirsin.',
      faq4Q: 'Aynı anda birden fazla renge göre filtreleme yapabilir miyim?',
      faq4A: 'Evet. Üst filtre çubuğundan birden çok renk seçip VEYA / VE anahtarını kullanarak seçili renklerden herhangi birini veya tamamını taşıyan formaları anında listeleyebilirsin.',
      footerLegal: '© 2026 KITHUE. Bağımsız dijital lookbook. Dış bağlantılar kulüplerin resmi mağazalarına yönlendirir.',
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
      favAriaRemove: 'favorilerden çıkar',
      outfitPreviewTitle: 'Önerilen kombin paleti',
      telemetryFmt: (kits, clubs) => `ARCHIVE // ARC-02 // ${kits} FORMA // ${clubs} KULÜP // 06 LİG`
    },
    en: {
      navCatalogue: 'CATALOGUE',
      navManifesto: 'MANIFESTO',
      favHeader: 'FAV',
      heroTitleLine1: 'STREETWEAR & ',
      heroTitleLine2: 'KIT CULTURE',
      btnExplore: 'EXPLORE CATALOGUE ↓',
      btnRandom: 'RANDOM KIT ↻',
      spectrumLabel: 'QUICK HUE SPECTRUM',
      spectrumAll: '[ ALL HUES ]',
      mobileFilter: 'FILTER',
      allLeagues: 'ALL',
      resetBtn: 'RESET',
      emptyResetBtn: 'RESET FILTERS',
      searchTitle: 'SEARCH KIT',
      searchPlaceholder: 'SEARCH ARCHIVE...',
      colorTitle: 'COLORS',
      colorModeOr: 'OR',
      colorModeAnd: 'AND',
      leagueTitle: 'LEAGUES',
      sortLabel: 'SORT',
      sortDefault: 'SORT',
      sortTeamAsc: 'A–Z',
      sortTeamDesc: 'Z–A',
      sortSeasonDesc: 'NEWEST',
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
      leagueArchivesTitle: 'LEAGUE ARCHIVES',
      faqEyebrow: 'ARCHIVE // FAQ',
      faqMainTitle: 'FREQUENTLY ASKED QUESTIONS',
      faq1Q: 'What is KITHUE and how does it work?',
      faq1A: 'KITHUE is an independent digital football kit archive and blokecore lookbook indexing 96 shirts across 6 major leagues (Süper Lig, Premier League, La Liga, Serie A, Bundesliga, and Ligue 1) by dominant color harmony.',
      faq2Q: 'Do store links go to official club shops?',
      faq2A: 'Yes. KITHUE does not sell jerseys directly. Every store link redirects to official club or brand HTTPS stores with tracking parameters (srsltid, utm_*) stripped.',
      faq3Q: 'How does the Hue Matcher outfit palette work?',
      faq3A: 'Click any shirt card to open the detail drawer and view balanced streetwear pairings for bottoms, footwear, and outerwear anchored to the shirt’s dominant hue with hex codes.',
      faq4Q: 'Can I filter by multiple jersey colors at once?',
      faq4A: 'Yes. Select multiple color dots in the floating filter dock and toggle OR / AND to show shirts matching any or all selected hues.',
      footerLegal: '© 2026 KITHUE. Independent digital lookbook. Outbound links redirect to official club stores.',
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
      favAriaRemove: 'remove from favorites',
      outfitPreviewTitle: 'Suggested outfit palette',
      telemetryFmt: (kits, clubs) => `ARCHIVE // ARC-02 // ${kits} KITS // ${clubs} CLUBS // 06 LEAGUES`
    }
  };

  let allKits = [];
  let visibleKits = [];
  let activeModalKitId = null;
  let currentLang = 'tr';
  let colorMode = 'or';
  let favoriteIds = loadFavorites();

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

  const VALID_COLORS = new Set(Object.keys(COLOR_META));
  const VALID_LEAGUES = new Set([...MAIN_LEAGUES, 'other']);

  function sanitizeImageUrl(rawUrl) {
    if (!rawUrl) return FALLBACK_KIT_SVG;
    const trimmed = String(rawUrl).trim();
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol !== 'https:') return FALLBACK_KIT_SVG;
      const isLocal = window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost';
      if (isLocal && parsed.hostname === 'kithue.vercel.app' && parsed.pathname.startsWith('/assets/kits/')) {
        return `.${parsed.pathname}`;
      }
      return parsed.toString();
    } catch {
      return FALLBACK_KIT_SVG;
    }
  }

  function isCutoutImage(rawUrl) {
    if (!rawUrl) return false;
    const s = String(rawUrl);
    if (s.startsWith('./assets/kits/') || s.startsWith('/assets/kits/')) return true;
    try {
      const u = new URL(s);
      return u.hostname.toLowerCase() === 'r2.thesportsdb.com' || u.pathname.startsWith('/assets/kits/');
    } catch {
      return false;
    }
  }

  function formatLeagueName(slug, lang, shortForm) {
    const cleanSlug = (slug || 'other').toLowerCase().trim();
    if (shortForm) {
      const shortNames = {
        tr: {
          superlig: 'SÜPER LİG',
          premierleague: 'PREMIER',
          laliga: 'LA LIGA',
          seriea: 'SERIE A',
          bundesliga: 'BUNDESLIGA',
          ligue1: 'LIGUE 1',
          other: 'DİĞER'
        },
        en: {
          superlig: 'SÜPER LİG',
          premierleague: 'PREMIER',
          laliga: 'LA LIGA',
          seriea: 'SERIE A',
          bundesliga: 'BUNDESLIGA',
          ligue1: 'LIGUE 1',
          other: 'OTHER'
        }
      };
      return (shortNames[lang] && shortNames[lang][cleanSlug]) ? shortNames[lang][cleanSlug] : cleanSlug;
    }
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

  function getPrimaryColor(colors) {
    return colors[0] && COLOR_META[colors[0]] ? colors[0] : 'black';
  }

  function createPedestal(variant) {
    const wrap = document.createElement('div');
    wrap.className = variant === 'spotlight'
      ? 'pedestal-wrap pedestal-wrap-spotlight'
      : 'pedestal-wrap';
    wrap.setAttribute('aria-hidden', 'true');

    const top = document.createElement('div');
    top.className = 'pedestal-top';

    const front = document.createElement('div');
    front.className = 'pedestal-front';

    const shadow = document.createElement('div');
    shadow.className = 'pedestal-shadow';

    wrap.append(top, front, shadow);
    return wrap;
  }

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

    setText('fav-header-count', String(favoriteIds.size).padStart(2, '0'));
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
    if (q && searchInput) searchInput.value = q.slice(0, 120);

    const colorsParam = params.get('colors');
    if (colorsParam) {
      const selected = new Set(
        colorsParam.split(',').map((s) => s.trim().toLowerCase()).filter((c) => VALID_COLORS.has(c))
      );
      document.querySelectorAll('.filter-color').forEach((cb) => {
        cb.checked = selected.has(cb.value.toLowerCase());
      });
    }

    if (params.get('mode') === 'and') {
      colorMode = 'and';
    }

    const leaguesParam = params.get('leagues');
    if (leaguesParam) {
      const selected = new Set(
        leaguesParam.split(',').map((s) => s.trim().toLowerCase()).filter((lg) => VALID_LEAGUES.has(lg))
      );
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

  function updateColorModeButtons() {
    const dict = translations[currentLang];
    const orBtn = document.getElementById('color-mode-or-btn');
    const andBtn = document.getElementById('color-mode-and-btn');
    const isAnd = colorMode === 'and';

    if (orBtn) {
      orBtn.textContent = dict.colorModeOr;
      orBtn.classList.toggle('is-active', !isAnd);
      orBtn.setAttribute('aria-pressed', String(!isAnd));
    }
    if (andBtn) {
      andBtn.textContent = dict.colorModeAnd;
      andBtn.classList.toggle('is-active', isAnd);
      andBtn.setAttribute('aria-pressed', String(isAnd));
    }
  }

  function updateAllLeaguesTab(selectedLeagues) {
    const allBtn = document.getElementById('all-leagues-btn');
    if (!allBtn) return;
    const active = selectedLeagues.length === 0;
    allBtn.classList.toggle('league-tab-active', active);
    allBtn.classList.toggle('text-white', active);
    allBtn.classList.toggle('text-neutral-400', !active);
  }

  function updateSpectrumUI(selectedColors) {
    const dict = translations[currentLang];
    const badge = document.getElementById('spectrum-active-badge');
    if (badge) {
      badge.textContent = selectedColors.length > 0
        ? `[ ${selectedColors.map((c) => formatColorLabel(c, currentLang)).join(' + ')} ]`
        : dict.spectrumAll;
    }
    document.querySelectorAll('.spectrum-btn').forEach((btn) => {
      const c = btn.getAttribute('data-spectrum-color');
      const isSelected = selectedColors.includes(c);
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-pressed', String(isSelected));
    });
  }

  function updateTelemetry() {
    const dict = translations[currentLang];
    if (allKits.length === 0) return;
    const clubCount = new Set(allKits.map((k) => normalizeText(k.team_name))).size;
    setText('hero-telemetry', dict.telemetryFmt(allKits.length, clubCount));
  }

  function renderHeroSpotlight() {
    const container = document.getElementById('hero-spotlight');
    if (!container || allKits.length === 0) return;

    const picked = [];
    SPOTLIGHT_TEAMS.forEach((wanted) => {
      const hit = allKits.find((k) => normalizeText(k.team_name) === normalizeText(wanted));
      if (hit) picked.push(hit);
    });
    while (picked.length < 3 && allKits.length >= picked.length + 1) {
      const fallback = allKits.find((k) => !picked.includes(k));
      if (!fallback) break;
      picked.push(fallback);
    }

    container.textContent = '';
    picked.forEach((kit) => {
      const teamName = String(kit.team_name || '').trim();
      const leagueSlug = String(kit.league || 'other').toLowerCase().trim();
      const seasonText = String(kit.season || '').replace('-', '/');
      const kitNameLocalized = localizeKitName(kit.kit_name, currentLang);
      const primaryColor = getPrimaryColor(parseColors(kit.color));
      const glowCls = COLOR_META[primaryColor].glowClass;
      const imageUrl = sanitizeImageUrl(kit.image_url);
      const isEnglishTeam = !hasTurkishChars(teamName);

      const cardBtn = document.createElement('button');
      cardBtn.type = 'button';
      cardBtn.className = 'group rounded-2xl border border-[#22222A] hover:border-[#CCFF00]/70 bg-[#121216] overflow-hidden flex flex-col justify-between text-left transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#CCFF00]';
      cardBtn.setAttribute('aria-label', `${teamName} — ${kitNameLocalized} ${seasonText}`);
      cardBtn.addEventListener('click', () => openKitModal(kit));

      const stage = document.createElement('div');
      stage.className = `jersey-stage ${glowCls} flex-1 min-h-[215px] w-full flex items-end justify-center px-4 pt-6 pb-[36px]`;

      const img = document.createElement('img');
      img.src = imageUrl;
      img.alt = `${teamName} ${seasonText} ${kitNameLocalized}`.trim();
      img.decoding = 'async';
      img.referrerPolicy = 'no-referrer';
      img.className = 'jersey-cutout-img max-h-[185px] w-full object-contain object-bottom transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-[1.04]';
      img.addEventListener('error', () => {
        img.src = FALLBACK_KIT_SVG;
      }, { once: true });

      stage.append(img, createPedestal('spotlight'));

      const meta = document.createElement('div');
      meta.className = 'px-3.5 py-3 border-t border-[#1D1D25] bg-[#121216] space-y-0.5';

      const line1 = document.createElement('div');
      line1.className = 'font-mono-tech text-[10px] font-bold text-white uppercase tracking-wider truncate group-hover:text-[#CCFF00] transition-colors';
      if (isEnglishTeam) line1.setAttribute('lang', 'en');
      line1.textContent = teamName;

      const line2 = document.createElement('div');
      line2.className = 'font-mono-tech text-[9.5px] text-neutral-400 uppercase tracking-wider truncate';
      if (leagueSlug !== 'superlig' && leagueSlug !== 'other') line2.setAttribute('lang', 'en');
      line2.textContent = `${seasonText} // ${formatLeagueName(leagueSlug, currentLang, true)}`;

      meta.append(line1, line2);
      cardBtn.append(stage, meta);
      container.append(cardBtn);
    });
  }

  function applyLanguage() {
    const dict = translations[currentLang];
    document.documentElement.lang = currentLang;

    const langSelect = document.getElementById('lang-select');
    if (langSelect) langSelect.value = currentLang;

    setText('nav-catalogue', dict.navCatalogue);
    setText('nav-manifesto', dict.navManifesto);

    const heroTitle = document.getElementById('hero-title');
    if (heroTitle) {
      heroTitle.textContent = '';
      heroTitle.append(document.createTextNode(dict.heroTitleLine1));
      heroTitle.append(document.createElement('br'));
      heroTitle.append(document.createTextNode(dict.heroTitleLine2));
    }

    setText('hero-explore-btn', dict.btnExplore);
    setText('random-kit-btn', dict.btnRandom);
    setText('spectrum-label', dict.spectrumLabel);
    setText('mobile-filter-label', dict.mobileFilter);
    setText('all-leagues-btn', dict.allLeagues);

    setText('reset-filters-btn', dict.resetBtn);
    setText('empty-reset-btn', dict.emptyResetBtn);
    setText('search-title-text', dict.searchTitle);
    const searchInput = document.getElementById('search-input');
    if (searchInput) searchInput.placeholder = dict.searchPlaceholder;
    setText('color-filter-text', dict.colorTitle);
    setText('league-filter-text', dict.leagueTitle);

    ['red', 'orange', 'yellow', 'green', 'blue', 'purple', 'white', 'black'].forEach((colorKey) => {
      const label = COLOR_META[colorKey][currentLang];
      setText(`lbl-${colorKey}`, label);
      const dotLabel = document.querySelector(`label[for="color-${colorKey}"]`);
      if (dotLabel) dotLabel.title = label;
      const specBtn = document.querySelector(`.spectrum-btn[data-spectrum-color="${colorKey}"]`);
      if (specBtn) {
        specBtn.title = label;
        specBtn.setAttribute('aria-label', label);
      }
    });

    document.querySelectorAll('.lg-txt').forEach((span) => {
      const slug = span.getAttribute('data-slug');
      const isShort = span.getAttribute('data-short') === 'true';
      span.textContent = formatLeagueName(slug, currentLang, isShort);
      const parentLabel = span.closest('label');
      if (parentLabel) parentLabel.title = formatLeagueName(slug, currentLang, false);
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
    setText('footer-leagues-title', dict.leagueArchivesTitle);
    setText('faq-eyebrow', dict.faqEyebrow);
    setText('faq-main-title', dict.faqMainTitle);
    setText('faq-q1', dict.faq1Q);
    setText('faq-a1', dict.faq1A);
    setText('faq-q2', dict.faq2Q);
    setText('faq-a2', dict.faq2A);
    setText('faq-q3', dict.faq3Q);
    setText('faq-a3', dict.faq3A);
    setText('faq-q4', dict.faq4Q);
    setText('faq-a4', dict.faq4A);
    setText('footer-legal', dict.footerLegal);

    setText('modal-colors-title', dict.modalColorsTitle);
    setText('modal-hue-title', dict.modalHueTitle);
    setText('modal-hue-desc', dict.modalHueDesc);

    updateTelemetry();
    updateColorModeButtons();
    updateFavHeaderUI();
    renderHeroSpotlight();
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
    updateColorModeButtons();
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

    updateAllLeaguesTab(state.leagues);
    updateSpectrumUI(state.colors);

    if (!hasActive) {
      const hint = document.createElement('span');
      hint.className = 'font-mono-tech text-[10px] text-neutral-500 uppercase tracking-[0.14em]';
      hint.textContent = dict.allShownHint;
      container.append(hint);
      return;
    }

    function addChip(label, onRemove, langAttr) {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-wider rounded-full border border-[#CCFF00]/50 bg-[#CCFF00]/10 text-[#CCFF00] px-3 py-1 hover:bg-[#CCFF00] hover:text-black transition-colors cursor-pointer';
      if (langAttr) chip.setAttribute('lang', langAttr);
      chip.textContent = `${label} ×`;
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
        updateColorModeButtons();
        renderGrid();
      });
    }

    state.leagues.forEach((lg) => {
      const langAttr = (lg !== 'superlig' && lg !== 'other') ? 'en' : currentLang;
      addChip(formatLeagueName(lg, currentLang, false), () => {
        const cb = Array.from(document.querySelectorAll('.filter-league')).find((el) => el.value === lg);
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
    const primaryColor = getPrimaryColor(colors);
    const glowCls = COLOR_META[primaryColor].glowClass;
    const storeUrl = sanitizeStoreUrl(kit.store_url);
    const imageUrl = sanitizeImageUrl(kit.image_url);
    const isFav = favoriteIds.has(String(kit.id));
    const isEnglishTeam = !hasTurkishChars(teamName);

    const article = document.createElement('article');
    article.className = 'kit-item group rounded-2xl flex flex-col bg-[#121216] border border-[#22222A] hover:border-[#CCFF00]/65 transition-all duration-200';

    // Media pedestal stage
    const mediaBtn = document.createElement('button');
    mediaBtn.type = 'button';
    mediaBtn.className = `jersey-stage ${glowCls} relative aspect-[4/4.6] w-full border-b border-[#1D1D25] cursor-pointer flex items-end justify-center px-7 pt-7 pb-[46px] text-left focus-visible:outline-2 focus-visible:outline-[#CCFF00] focus-visible:outline-inset`;
    mediaBtn.setAttribute('aria-label', `${teamName} — ${kitNameLocalized} ${seasonText}`);
    mediaBtn.addEventListener('click', () => openKitModal(kit));

    const img = document.createElement('img');
    img.src = imageUrl;
    img.alt = `${teamName} ${seasonText} ${kitNameLocalized}`.trim();
    img.loading = 'lazy';
    img.decoding = 'async';
    img.referrerPolicy = 'no-referrer';
    img.className = isCutoutImage(imageUrl)
      ? 'jersey-cutout-img max-h-[210px] h-full w-full object-contain object-bottom transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-[1.04]'
      : 'h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]';
    img.addEventListener('error', () => {
      img.src = FALLBACK_KIT_SVG;
    }, { once: true });

    mediaBtn.append(img, createPedestal('card'));

    // Floating favorite button
    const favBtn = document.createElement('button');
    favBtn.type = 'button';
    favBtn.className = 'absolute top-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center bg-[#0B0B0D]/75 backdrop-blur-sm border border-[#2C2C36] hover:border-[#CCFF00] text-sm cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-[#CCFF00]';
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

    // Compact 2-line architectural footer + 3 horizontal color pills
    const body = document.createElement('div');
    body.className = 'px-4 py-3.5 flex flex-col justify-between flex-1 gap-2.5';

    const titleBtn = document.createElement('button');
    titleBtn.type = 'button';
    titleBtn.className = 'text-left w-full space-y-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#CCFF00]';
    titleBtn.addEventListener('click', () => openKitModal(kit));

    const line1 = document.createElement('div');
    line1.className = 'font-mono-tech text-[11px] uppercase tracking-wider truncate';

    const teamHeading = document.createElement('span');
    teamHeading.className = 'font-bold text-white group-hover:text-[#CCFF00] transition-colors';
    if (isEnglishTeam) teamHeading.setAttribute('lang', 'en');
    teamHeading.textContent = teamName;

    const metaTail = document.createElement('span');
    metaTail.className = 'text-neutral-400';
    if (leagueSlug !== 'superlig' && leagueSlug !== 'other') metaTail.setAttribute('lang', 'en');
    metaTail.textContent = ` // ${seasonText} // ${formatLeagueName(leagueSlug, currentLang, true)}`;

    line1.append(teamHeading, metaTail);

    const kitDesc = document.createElement('p');
    kitDesc.className = 'font-mono-tech text-[10px] text-neutral-500 uppercase tracking-wider truncate';
    if (currentLang === 'en') kitDesc.setAttribute('lang', 'en');
    kitDesc.textContent = kitNameLocalized;

    titleBtn.append(line1, kitDesc);

    const bottomRow = document.createElement('div');
    bottomRow.className = 'flex items-center justify-between gap-2 pt-2 border-t border-[#1D1D25] font-mono-tech text-[10px] tracking-wider';

    const paletteWrap = document.createElement('div');
    paletteWrap.className = 'flex items-center gap-1.5 min-w-0';
    paletteWrap.title = dict.outfitPreviewTitle;

    const pairings = COLOR_META[primaryColor].pairings[currentLang];
    pairings.forEach((p) => {
      const pill = document.createElement('span');
      pill.className = `w-5 h-2 rounded-full inline-block shrink-0 ${p.cls}`;
      pill.title = `${p.slot}: ${p.label}`;
      pill.setAttribute('aria-hidden', 'true');
      paletteWrap.append(pill);
    });

    const actionsWrap = document.createElement('div');
    actionsWrap.className = 'flex items-center shrink-0';

    if (storeUrl) {
      const storeLink = document.createElement('a');
      storeLink.href = storeUrl;
      storeLink.target = '_blank';
      storeLink.rel = 'noopener noreferrer';
      storeLink.className = 'text-neutral-300 hover:text-[#CCFF00] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-[#CCFF00]';
      storeLink.textContent = dict.storeBtn;
      actionsWrap.append(storeLink);
    }

    bottomRow.append(paletteWrap, actionsWrap);
    body.append(titleBtn, bottomRow);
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
          formatLeagueName(leagueSlug, 'tr', false),
          formatLeagueName(leagueSlug, 'en', false),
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
    const totalStr = String(visibleKits.length);
    setText('stats-total', totalStr);
    setText('stats-total-mobile', totalStr);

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
    const primaryColor = getPrimaryColor(colors);
    const storeUrl = sanitizeStoreUrl(kit.store_url);
    const resolvedUrl = sanitizeImageUrl(kit.image_url);

    const stage = document.getElementById('modal-stage');
    if (stage) {
      stage.className = `jersey-stage ${COLOR_META[primaryColor].glowClass} border-b md:border-b-0 md:border-r border-[#1E1E26] aspect-[4/5] md:aspect-auto flex items-end justify-center overflow-hidden px-6 pt-8 pb-[52px]`;
    }

    const img = document.getElementById('modal-img');
    if (img) {
      img.src = resolvedUrl;
      img.alt = `${teamName} ${seasonText} ${kitNameLocalized}`.trim();
      img.referrerPolicy = 'no-referrer';
    }

    const leagueEl = document.getElementById('modal-league');
    if (leagueEl) {
      leagueEl.textContent = formatLeagueName(leagueSlug, currentLang, false);
      leagueEl.setAttribute('lang', (leagueSlug !== 'superlig' && leagueSlug !== 'other') ? 'en' : currentLang);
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

    const colorsContainer = document.getElementById('modal-colors');
    if (colorsContainer) {
      colorsContainer.textContent = '';
      colors.forEach((c) => {
        const meta = COLOR_META[c] || { tr: c, en: c, hex: '#71717A', swatchClass: 'swatch-gray' };
        const chip = document.createElement('div');
        chip.className = 'inline-flex items-center gap-2 rounded-lg border border-[#24242E] bg-[#0B0B0D] px-3 py-1.5 font-mono-tech text-[11px] uppercase tracking-wider';

        const dot = document.createElement('span');
        dot.className = `w-3 h-3 rounded-full inline-block shrink-0 modal-swatch-border ${meta.swatchClass}`;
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

    const pairingsContainer = document.getElementById('modal-pairings');
    if (pairingsContainer) {
      pairingsContainer.textContent = '';
      const pairings = COLOR_META[primaryColor].pairings[currentLang];
      pairings.forEach((item) => {
        const row = document.createElement('div');
        row.className = 'flex items-center justify-between gap-3 rounded-xl border border-[#1E1E26] bg-[#0B0B0D] px-3.5 py-2.5';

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

    document.querySelectorAll('.spectrum-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const c = btn.getAttribute('data-spectrum-color');
        const cb = document.getElementById(`color-${c}`);
        if (cb) {
          cb.checked = !cb.checked;
          renderGrid();
          const cat = document.getElementById('catalogue');
          if (cat) cat.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    const allLeaguesBtn = document.getElementById('all-leagues-btn');
    if (allLeaguesBtn) {
      allLeaguesBtn.addEventListener('click', () => {
        document.querySelectorAll('.filter-league').forEach((cb) => { cb.checked = false; });
        renderGrid();
      });
    }

    const orBtn = document.getElementById('color-mode-or-btn');
    const andBtn = document.getElementById('color-mode-and-btn');
    if (orBtn) {
      orBtn.addEventListener('click', () => {
        colorMode = 'or';
        updateColorModeButtons();
        renderGrid();
      });
    }
    if (andBtn) {
      andBtn.addEventListener('click', () => {
        colorMode = 'and';
        updateColorModeButtons();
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
    const dockExpandable = document.getElementById('dock-expandable');
    if (mobileToggle && dockExpandable) {
      mobileToggle.addEventListener('click', () => {
        const isHidden = dockExpandable.classList.toggle('hidden');
        dockExpandable.classList.toggle('flex', !isHidden);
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
      const fetchOpts = { method: 'GET', headers };
      if (typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function') {
        fetchOpts.signal = AbortSignal.timeout(12000);
      }
      const response = await fetch(`${SUPABASE_URL}/rest/v1/kits?select=${selectCols}&order=id.asc`, fetchOpts);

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

      updateTelemetry();
      renderHeroSpotlight();
      renderGrid();
    } catch (error) {
      console.error('Supabase Sync Error:', error);
      if (loadingText) loadingText.remove();
      if (grid) {
        grid.textContent = '';
        const box = document.createElement('div');
        box.className = 'col-span-full rounded-xl border border-red-900/60 bg-red-950/20 p-5 font-mono-tech text-xs text-red-400 space-y-1';

        const p1 = document.createElement('p');
        p1.className = 'font-bold';
        p1.textContent = dict.syncError;

        const p2 = document.createElement('p');
        p2.className = 'text-[11px] text-red-300/80';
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
