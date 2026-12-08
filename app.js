/* KITHUE — Core Application Engine (Konsept B: Industrial Stadium Archive) */

const SUPABASE_URL = "https://ixghigqqpackccgyohac.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_1rmL19IZMV-5AvGg4UY8lA_JbCP-Cfs";

let allKits = [];

const translations = {
    tr: {
        heroBadge: "KÜRATÖRLÜ FORMA ARŞİVİ",
        heroTitle: "SOKAK MODASI VE <br><span class='text-[#CCFF00]'>FORMA KÜLTÜRÜ</span>",
        heroDesc: "Yapay algoritmalardan uzak, doğrudan tribün estetiğine ve renk uyumuna odaklanan bağımsız dijital lookbook. Stiline uygun ikonik futbol formalarını keşfet.",
        btnExplore: "KATALOĞU KEŞFET ↓",
        btnClose: "KATALOĞU KAPAT ↑",
        spec1: "[01] 08 RENK MATRİSİ",
        spec2: "[02] 06 LİG + RETRO ARŞİV",
        spec3: "RESMİ MAĞAZA DİZİNİ",
        filterTitle: "FİLTRELER",
        searchTitle: "FORMA ARA",
        searchPlaceholder: "Takım adı yazın...",
        colorTitle: "RENKLER",
        leagueTitle: "LİGLER",
        emptyTitle: "EŞLEŞEN FORMA BULUNAMADI",
        emptyDesc: "Farklı bir kombinasyon görmek için arama kelimesini değiştirmeyi veya seçili filtreleri kaldırmayı deneyin.",
        cultureMainTitle: "BİR FORMADAN DAHA FAZLASI",
        cultureMainDesc: "Futbol forması estetiği; tribün alt kültürlerine, kulüp mirasına ve döneminin tekstil tasarımına dayanır.",
        card1Title: "RENK HARMONİSİ",
        card1Desc: "Her renk paleti nesiller boyu aktarılan bir kimlik taşır. Arşivimiz, sokak stiline en net uyumu yakalamak için formaları baskın renk matrislerine göre sınıflandırır.",
        card2Title: "KUMAŞ TEKNOLOJİSİ",
        card2Desc: "90'ların ağır jakar dokumalı bol kalıplarından günümüzün nefes alabilen mikro dokuma kumaşlarına kadar her dönem kendi silüetini yaratır.",
        card3Title: "TRİBÜNDEN SOKAĞA",
        card3Desc: "Stadyum teraslarından günlük sokak modasına (blokecore) taşınan formalar, modern şehir giyiminin en karakteristik parçaları arasında yer alır.",
        linkCat: "FORMA KATALOĞU",
        linkTop: "YUKARI DÖN ↑",
        footerLegal: "© 2026 KITHUE. Bağımsız dijital lookbook. Dış bağlantılar kulüplerin resmi mağazalarına yönlendirir.",
        lblRed: "Kırmızı",
        lblYellow: "Sarı",
        lblBlue: "Mavi",
        lblGreen: "Yeşil",
        lblBlack: "Siyah",
        lblWhite: "Beyaz",
        lblOrange: "Turuncu",
        lblPurple: "Mor",
        storeBtn: "MAĞAZA ↗",
        noRecords: "[SYS] ARŞİVDE GÖSTERİLECEK FORMA KAYDI BULUNAMADI.",
        syncError: "[HATA] VERİ TABANI BAĞLANTISI KURULAMADI:"
    },
    en: {
        heroBadge: "CURATED KIT ARCHIVE",
        heroTitle: "STREETWEAR & <br><span class='text-[#CCFF00]'>KIT CULTURE</span>",
        heroDesc: "An independent digital lookbook stripped of artificial algorithms, focused strictly on terrace aesthetics and color balance. Discover iconic football shirts tailored to your style.",
        btnExplore: "EXPLORE CATALOGUE ↓",
        btnClose: "CLOSE CATALOGUE ↑",
        spec1: "[01] 08 COLOR MATRIX",
        spec2: "[02] 06 LEAGUES + RETRO",
        spec3: "DIRECT STORE INDEX",
        filterTitle: "FILTERS",
        searchTitle: "SEARCH KIT",
        searchPlaceholder: "Type team name...",
        colorTitle: "COLORS",
        leagueTitle: "LEAGUES",
        emptyTitle: "NO MATCHING KITS FOUND",
        emptyDesc: "Try adjusting your search keywords or clearing active filters to explore more shirts.",
        cultureMainTitle: "MORE THAN A JERSEY",
        cultureMainDesc: "Football shirt aesthetics are rooted in terrace subcultures, club heritage, and era-defining textile design.",
        card1Title: "COLOR HARMONY",
        card1Desc: "Every colorway carries a multi-generational identity. Our archive indexes shirts by dominant color matrices for effortless streetwear pairing.",
        card2Title: "FABRIC TECHNOLOGY",
        card2Desc: "From 90s heavyweight jacquard weaves to modern breathable micro-mesh engineering, each era defines its own silhouette.",
        card3Title: "TERRACE TO STREET",
        card3Desc: "Migrating from stadium terraces to everyday streetwear (blokecore), football shirts stand as staple pieces of contemporary urban style.",
        linkCat: "KIT CATALOGUE",
        linkTop: "BACK TO TOP ↑",
        footerLegal: "© 2026 KITHUE. Independent digital lookbook. Outbound links redirect to official club stores.",
        lblRed: "Red",
        lblYellow: "Yellow",
        lblBlue: "Blue",
        lblGreen: "Green",
        lblBlack: "Black",
        lblWhite: "White",
        lblOrange: "Orange",
        lblPurple: "Purple",
        storeBtn: "STORE ↗",
        noRecords: "[SYS] NO KIT RECORDS FOUND IN ARCHIVE.",
        syncError: "[ERR] DATABASE CONNECTION FAILED:"
    }
};

const MAIN_LEAGUES = ['superlig', 'premierleague', 'laliga', 'seriea', 'bundesliga', 'ligue1'];

// Harici link bozulursa basketbol fotoğrafı yerine çıkacak sade forma silüeti
const FALLBACK_KIT_SVG = "data:image/svg+xml;utf8," + encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400" width="300" height="400">
  <rect width="300" height="400" fill="#121212"/>
  <path d="M95 95 L125 80 C138 92 162 92 175 80 L205 95 L245 135 L220 165 L195 145 L195 310 L105 310 L105 145 L80 165 L55 135 Z" fill="none" stroke="#2E2E2E" stroke-width="3"/>
  <text x="150" y="215" fill="#525252" font-family="monospace" font-size="11" text-anchor="middle" letter-spacing="3">KITHUE // ARCHIVE</text>
</svg>
`);

function escapeHTML(str) {
    if (!str) return '';
    return String(str).replace(/[&<>'"]/g, tag => ({
        '&': '&',
        '<': '<',
        '>': '>',
        "'": " ' ",
        '"': '"'
    }[tag] || tag));
}

function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.innerText = value;
}

function setHTML(id, value) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = value;
}

function formatLeagueName(slug, lang) {
    const cleanSlug = (slug || 'other').toLowerCase().trim();
    const names = {
        tr: {
            'superlig': 'Trendyol Süper Lig',
            'premierleague': 'Premier League',
            'laliga': 'La Liga',
            'seriea': 'Serie A',
            'bundesliga': 'Bundesliga',
            'ligue1': 'Ligue 1',
            'other': 'Diğer Ligler / Retro'
        },
        en: {
            'superlig': 'Süper Lig',
            'premierleague': 'Premier League',
            'laliga': 'La Liga',
            'seriea': 'Serie A',
            'bundesliga': 'Bundesliga',
            'ligue1': 'Ligue 1',
            'other': 'Other Leagues / Retro'
        }
    };
    return (names[lang] && names[lang][cleanSlug]) ? names[lang][cleanSlug] : slug;
}

function toggleArchive() {
    const catalogueSection = document.getElementById('catalogue');
    const toggleBtn = document.getElementById('archive-toggle-btn');
    const currentLang = document.getElementById('lang-select').value;
    
    if (catalogueSection.classList.contains('hidden')) {
        catalogueSection.classList.remove('hidden');
        setTimeout(() => {
            catalogueSection.classList.remove('opacity-0', 'translate-y-6');
            catalogueSection.classList.add('opacity-100', 'translate-y-0', 'transition-all', 'duration-500');
            toggleBtn.innerText = translations[currentLang].btnClose;
            catalogueSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 40);
    } else {
        toggleBtn.innerText = translations[currentLang].btnExplore;
        document.getElementById('hero').scrollIntoView({ behavior: 'smooth', block: 'start' });
        catalogueSection.classList.add('opacity-0', 'translate-y-6');
        catalogueSection.classList.remove('opacity-100', 'translate-y-0');
        setTimeout(() => {
            catalogueSection.classList.add('hidden');
        }, 450);
    }
}

function footerNavigateToArchive() {
    const catalogueSection = document.getElementById('catalogue');
    const toggleBtn = document.getElementById('archive-toggle-btn');
    const currentLang = document.getElementById('lang-select').value;

    if (catalogueSection.classList.contains('hidden')) {
        catalogueSection.classList.remove('hidden');
        setTimeout(() => {
            catalogueSection.classList.remove('opacity-0', 'translate-y-6');
            catalogueSection.classList.add('opacity-100', 'translate-y-0', 'transition-all', 'duration-500');
            toggleBtn.innerText = translations[currentLang].btnClose;
        }, 40);
    }

    setTimeout(() => {
        catalogueSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
}

function changeLanguage() {
    const currentLang = document.getElementById('lang-select').value;
    const dict = translations[currentLang];
    const catalogueSection = document.getElementById('catalogue');

    document.documentElement.lang = currentLang;

    setText('hero-badge', dict.heroBadge);
    setHTML('hero-title', dict.heroTitle);
    setText('hero-desc', dict.heroDesc);
    setText('archive-toggle-btn', catalogueSection.classList.contains('hidden') ? dict.btnExplore : dict.btnClose);

    setText('hero-spec-1', dict.spec1);
    setText('hero-spec-2', dict.spec2);
    setText('hero-spec-3', dict.spec3);

    setText('filter-panel-title', dict.filterTitle);
    setHTML('search-title', `<span class="w-1.5 h-1.5 bg-[#CCFF00]"></span> ` + dict.searchTitle);
    const searchInput = document.getElementById('search-input');
    if (searchInput) searchInput.placeholder = dict.searchPlaceholder;

    setHTML('color-filter-title', `<span class="w-1.5 h-1.5 bg-[#CCFF00]"></span> ` + dict.colorTitle);
    setHTML('league-filter-title', `<span class="w-1.5 h-1.5 bg-[#CCFF00]"></span> ` + dict.leagueTitle);

    setHTML('lbl-red', `<span class="w-2.5 h-2.5 bg-red-600 inline-block shrink-0"></span> ` + dict.lblRed);
    setHTML('lbl-yellow', `<span class="w-2.5 h-2.5 bg-amber-400 inline-block shrink-0"></span> ` + dict.lblYellow);
    setHTML('lbl-blue', `<span class="w-2.5 h-2.5 bg-blue-600 inline-block shrink-0"></span> ` + dict.lblBlue);
    setHTML('lbl-green', `<span class="w-2.5 h-2.5 bg-emerald-600 inline-block shrink-0"></span> ` + dict.lblGreen);
    setHTML('lbl-black', `<span class="w-2.5 h-2.5 bg-neutral-950 border border-neutral-600 inline-block shrink-0"></span> ` + dict.lblBlack);
    setHTML('lbl-white', `<span class="w-2.5 h-2.5 bg-white inline-block shrink-0"></span> ` + dict.lblWhite);
    setHTML('lbl-orange', `<span class="w-2.5 h-2.5 bg-orange-500 inline-block shrink-0"></span> ` + dict.lblOrange);
    setHTML('lbl-purple', `<span class="w-2.5 h-2.5 bg-purple-600 inline-block shrink-0"></span> ` + dict.lblPurple);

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

    document.querySelectorAll('.lg-txt').forEach(span => {
        const slug = span.getAttribute('data-slug');
        span.innerText = formatLeagueName(slug, currentLang);
    });

    document.querySelectorAll('.league-badge').forEach(badge => {
        const slug = badge.getAttribute('data-slug');
        badge.innerText = formatLeagueName(slug, currentLang);
    });

    document.querySelectorAll('.store-cta').forEach(cta => {
        cta.innerText = dict.storeBtn;
    });
}

function runFilters() {
    const searchValue = document.getElementById('search-input').value.toLocaleLowerCase('tr').trim();
    const selectedColors = Array.from(document.querySelectorAll('.filter-color:checked')).map(cb => cb.value.toLowerCase());
    const selectedLeagues = Array.from(document.querySelectorAll('.filter-league:checked')).map(cb => cb.value.toLowerCase());

    const items = document.querySelectorAll('.kit-item');
    let visibleCount = 0;

    items.forEach(item => {
        const itemTeam = item.getAttribute('data-team') || '';
        const itemColorsArray = (item.getAttribute('data-color') || '')
            .split(',')
            .map(c => c.trim().toLowerCase())
            .filter(Boolean);
        const itemLeague = (item.getAttribute('data-league') || 'other').toLowerCase().trim();

        const searchMatch = searchValue === '' || itemTeam.includes(searchValue);

        let leagueMatch = false;
        if (selectedLeagues.length === 0) {
            leagueMatch = true;
        } else {
            const isMainLeague = MAIN_LEAGUES.includes(itemLeague);
            if (selectedLeagues.includes(itemLeague)) {
                leagueMatch = true;
            } else if (selectedLeagues.includes('other') && !isMainLeague) {
                leagueMatch = true;
            }
        }

        const colorMatch = selectedColors.length === 0 || selectedColors.some(color => itemColorsArray.includes(color));

        if (searchMatch && colorMatch && leagueMatch) {
            item.style.display = 'flex';
            visibleCount++;
        } else {
            item.style.display = 'none';
        }
    });

    setText('stats-total', visibleCount);
    const emptyState = document.getElementById('empty-state');
    if (emptyState) {
        emptyState.classList.toggle('hidden', visibleCount > 0 || items.length === 0);
    }
}
function isSafeHttpsUrl(rawUrl) {
    if (!rawUrl || rawUrl === '#' || rawUrl === 'null') return false;
    try {
        const parsed = new URL(rawUrl);
        return parsed.protocol === 'https:';
    } catch {
        return false;
    }
}

function openStore(url) {
    if (isSafeHttpsUrl(url)) {
        window.open(url, '_blank', 'noopener,noreferrer');
    }
}




window.onload = async function() {
    changeLanguage();
    const currentLang = document.getElementById('lang-select').value;
    const dict = translations[currentLang];
    const grid = document.getElementById('kit-grid');
    const loadingText = document.getElementById('loading-text');

    try {
        const headers = {
            "apikey": SUPABASE_ANON_KEY
        };
        if (SUPABASE_ANON_KEY.startsWith("eyJ")) {
            headers["Authorization"] = `Bearer ${SUPABASE_ANON_KEY}`;
        }

        const response = await fetch(`${SUPABASE_URL}/rest/v1/kits?select=*`, {
            method: "GET",
            headers: headers
        });

        if (!response.ok) {
            const errBody = await response.text();
            throw new Error(`HTTP ${response.status} — ${errBody || response.statusText}`);
        }

        allKits = await response.json();
        if (loadingText) loadingText.remove();

        if (!Array.isArray(allKits) || allKits.length === 0) {
            grid.innerHTML = `<p class="font-mono-tech text-xs text-neutral-500 col-span-full uppercase tracking-widest py-10">${dict.noRecords}</p>`;
            return;
        }

        setText('stats-total', allKits.length);

        allKits.forEach(kit => {
            const cleanTeam = escapeHTML(kit.team_name);
            const cleanKitName = escapeHTML(kit.kit_name);
            const cleanColor = escapeHTML(kit.color);
            const cleanLeague = escapeHTML(kit.league ? kit.league.toLowerCase().trim() : 'other');
            const cleanSeason = escapeHTML(kit.season ? kit.season.replace('-', '/') : '');
            const cleanStoreUrl = escapeHTML(kit.store_url);
            const cleanImageUrl = escapeHTML(kit.image_url);

            const itemHTML = `
                <article class="kit-item group flex flex-col bg-[#0E0E0E] border border-[#1F1F1F] hover:border-[#CCFF00] transition-colors duration-200 cursor-pointer"
                         data-team="${cleanTeam.toLocaleLowerCase('tr')}"
                         data-color="${cleanColor}"
                         data-league="${cleanLeague}"
                         onclick="openStore('${cleanStoreUrl}')">
                    
                    <div class="aspect-[3/4] w-full relative bg-[#121212] overflow-hidden border-b border-[#1F1F1F]">
                        <img src="${cleanImageUrl || FALLBACK_KIT_SVG}"
                             alt="${cleanTeam}"
                             loading="lazy"
                             class="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                             onerror="this.onerror=null; this.src='${FALLBACK_KIT_SVG}';">
                    </div>

                    <div class="p-4 flex flex-col justify-between flex-1 space-y-4">
                        <div class="space-y-1.5">
                            <div class="flex items-center justify-between gap-2">
                                <span class="league-badge font-mono-tech text-[10px] text-[#CCFF00] border border-[#CCFF00]/30 bg-[#CCFF00]/5 px-2 py-0.5 uppercase tracking-wider" data-slug="${cleanLeague}">
                                    ${formatLeagueName(cleanLeague, currentLang)}
                                </span>
                                <span class="font-mono-tech text-[10px] text-neutral-500 tracking-wider">
                                    ${cleanSeason}
                                </span>
                            </div>
                            <h3 class="text-base font-bold text-white uppercase tracking-tight pt-1 group-hover:text-[#CCFF00] transition-colors">
                                ${cleanTeam}
                            </h3>
                            <p class="text-xs text-neutral-400 uppercase tracking-wide">
                                ${cleanKitName}
                            </p>
                        </div>

                        <div class="flex items-center justify-between pt-3 border-t border-[#1F1F1F] font-mono-tech text-[10px] tracking-widest">
                            <span class="text-neutral-500 uppercase">${cleanColor}</span>
                            <span class="store-cta text-white group-hover:text-[#CCFF00] font-bold transition-colors">
                                ${dict.storeBtn}
                            </span>
                        </div>
                    </div>
                </article>
            `;
            grid.insertAdjacentHTML('beforeend', itemHTML);
        });

    } catch (error) {
        console.error("Supabase Sync Error:", error);
        if (loadingText) loadingText.remove();
        grid.innerHTML = `
            <div class="col-span-full border border-red-900/60 bg-red-950/20 p-5 font-mono-tech text-xs text-red-400 space-y-1">
                <p class="font-bold">${dict.syncError}</p>
                <p class="text-[11px] text-red-300/80">${escapeHTML(error.message)}</p>
            </div>
        `;
    }
};