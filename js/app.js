(() => {
  const PAGE_SIZE = 16;
  const THEME_STORAGE_KEY = 'aurum_theme';
  const LANG_STORAGE_KEY = 'aurum_lang';
  const VOL_STORAGE_KEY = 'aurum_tts_volume';

  const FALLBACK_IMG =
    window.AURUM_FALLBACK_SVG ||
    'data:image/svg+xml;utf8,' +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><rect width="800" height="500" fill="#111827"/><text x="400" y="255" text-anchor="middle" fill="#FACC15" font-size="28" font-family="Georgia,serif">AURUM NEWS</text></svg>`
      );

  const CATEGORIES = [
    { id: 'top', icon: '★' },
    { id: 'business', icon: '◈' },
    { id: 'technology', icon: '⚡' },
    { id: 'science', icon: '✦' },
    { id: 'health', icon: '✚' },
    { id: 'sports', icon: '◉' },
    { id: 'entertainment', icon: '❖' },
    { id: 'world', icon: '◎' }
  ];

  const I18N = {
    es: {
      pageTitle: 'AURUM NEWS — Global Editorial Desk | Jashiel Jiménez',
      searchPlaceholder: 'Buscar noticias, temas o fuentes...',
      clearSearch: 'Limpiar búsqueda',
      withImage: 'Con Foto',
      breakingLabel: 'ÚLTIMA HORA',
      cacheReady: 'Caché activa (TTL 15m)',
      cacheFetched: 'Actualizado en vivo',
      headingPrefix: 'Cobertura',
      resultsInfo: (shown, total, page) =>
        `Página ${page} · Mostrando ${shown} de ${total} artículos en esta categoría`,
      readMore: 'Leer más',
      readTime: (mins) => `${mins} min lectura`,
      justNow: 'Hace unos segundos',
      minutesAgo: (m) => `Hace ${m} min`,
      hoursAgo: (h) => `Hace ${h} h`,
      yesterday: 'Ayer',
      daysAgo: (d) => `Hace ${d} d`,
      prevPage: 'Anterior',
      nextPage: 'Siguiente',
      tabArticle: 'Noticia Completa',
      tabWebView: 'Vista Web (WebView)',
      officialSource: 'Ir a la fuente oficial',
      closeModal: 'Cerrar',
      keyTakeawaysTitle: 'Puntos Clave / Key Takeaways',
      takeawayFact: (source, cat) =>
        `Hecho central reportado por ${source} en la sección de ${cat}.`,
      takeawayContext:
        'Contexto editorial verificado con lectura estructurada y opciones de difusión directa.',
      takeawaySource: (link) => `Enlace de referencia original: ${link}`,
      authorLabel: 'Autor',
      sourceLabel: 'Fuente',
      dateLabel: 'Fecha',
      categoryLabel: 'Categoría',
      wordsLabel: 'Palabras',
      langBadge: (orig, active) =>
        `Idioma original: ${orig.toUpperCase()} · Lectura y voz: ${active.toUpperCase()}`,
      ttsListen: 'Escuchar artículo',
      ttsPause: 'Pausar',
      ttsResume: 'Reanudar',
      ttsStop: 'Detener',
      ttsIdle: 'Narración lista',
      ttsPlaying: 'Narrando en voz alta...',
      ttsPaused: 'Narración en pausa',
      ttsUnsupported: 'Tu navegador no soporta narración por voz (Web Speech API).',
      shareWhatsapp: 'WhatsApp',
      shareX: 'Compartir en X',
      shareNative: 'Compartir',
      copyLink: 'Copiar enlace',
      copiedLink: 'Enlace copiado',
      reloadFrame: 'Recargar vista',
      iframeBlockedTitle: 'El sitio de origen bloquea la vista incrustada (X-Frame-Options / CSP)',
      iframeBlockedDesc:
        'Puedes leer el reportaje completo aquí mismo o abrir la fuente oficial en una pestaña nueva.',
      backToFullArticle: 'Volver a Noticia Completa',
      noResults: 'No se encontraron noticias en esta categoría con los filtros actuales.',
      authorHeading: 'Jashiel Jiménez — Arquitectura de Datos, Full Stack & I+D+i',
      authorBio:
        'Ingeniero en Sistemas y Computación con formación de postgrado y maestría en gestión tecnológica, más de 15 años de experiencia en análisis de datos, desarrollo Full Stack y arquitectura de soluciones con APIs e inteligencia artificial.',
      backToTop: 'Subir al inicio',
      footerText: 'AURUM NEWS — Creado por Jashiel Jiménez. Todos los derechos reservados.',
      categories: {
        top: 'Principales',
        business: 'Negocios',
        technology: 'Tecnología',
        science: 'Ciencia',
        health: 'Salud',
        sports: 'Deportes',
        entertainment: 'Entretenimiento',
        world: 'Mundo'
      },
      countries: {
        all: 'País: Todos',
        es: 'España (ES)',
        mx: 'México (MX)',
        us: 'EE. UU. (US)',
        co: 'Colombia (CO)',
        ar: 'Argentina (AR)'
      },
      languages: {
        all: 'Idioma: Todos',
        es: 'Español (ES)',
        en: 'Inglés (EN)',
        fr: 'Francés (FR)'
      }
    },
    en: {
      pageTitle: 'AURUM NEWS — Global Editorial Desk | Jashiel Jiménez',
      searchPlaceholder: 'Search news, topics, or sources...',
      clearSearch: 'Clear search',
      withImage: 'With Photo',
      breakingLabel: 'BREAKING NEWS',
      cacheReady: 'Cache active (15m TTL)',
      cacheFetched: 'Live feed updated',
      headingPrefix: 'Coverage',
      resultsInfo: (shown, total, page) =>
        `Page ${page} · Showing ${shown} of ${total} articles in this category`,
      readMore: 'Read more',
      readTime: (mins) => `${mins} min read`,
      justNow: 'Just now',
      minutesAgo: (m) => `${m} min ago`,
      hoursAgo: (h) => `${h} h ago`,
      yesterday: 'Yesterday',
      daysAgo: (d) => `${d} d ago`,
      prevPage: 'Previous',
      nextPage: 'Next',
      tabArticle: 'Full Article',
      tabWebView: 'WebView',
      officialSource: 'Go to official source',
      closeModal: 'Close',
      keyTakeawaysTitle: 'Key Takeaways',
      takeawayFact: (source, cat) =>
        `Core story reported by ${source} under ${cat}.`,
      takeawayContext:
        'Editorial context structured for clean reading, voice narration, and quick sharing.',
      takeawaySource: (link) => `Original source URL: ${link}`,
      authorLabel: 'Author',
      sourceLabel: 'Source',
      dateLabel: 'Date',
      categoryLabel: 'Category',
      wordsLabel: 'Words',
      langBadge: (orig, active) =>
        `Original language: ${orig.toUpperCase()} · Reading & voice: ${active.toUpperCase()}`,
      ttsListen: 'Listen to article',
      ttsPause: 'Pause',
      ttsResume: 'Resume',
      ttsStop: 'Stop',
      ttsIdle: 'Voice narration ready',
      ttsPlaying: 'Speaking article...',
      ttsPaused: 'Narration paused',
      ttsUnsupported: 'Your browser does not support Web Speech API narration.',
      shareWhatsapp: 'WhatsApp',
      shareX: 'Share on X',
      shareNative: 'Share',
      copyLink: 'Copy link',
      copiedLink: 'Link copied',
      reloadFrame: 'Reload view',
      iframeBlockedTitle: 'Source site restricts embedded framing (X-Frame-Options / CSP)',
      iframeBlockedDesc:
        'Continue reading the full article inside the modal or open the official source in a new tab.',
      backToFullArticle: 'Back to Full Article',
      noResults: 'No articles matched this category and filters.',
      authorHeading: 'Jashiel Jiménez — Data Architecture, Full Stack & R&D',
      authorBio:
        'Systems & Computing Engineer with graduate and master training in technology management, 15+ years of experience in data analytics, Full Stack engineering, APIs, and AI systems.',
      backToTop: 'Back to top',
      footerText: 'AURUM NEWS — Created by Jashiel Jiménez. All rights reserved.',
      categories: {
        top: 'Top Stories',
        business: 'Business',
        technology: 'Technology',
        science: 'Science',
        health: 'Health',
        sports: 'Sports',
        entertainment: 'Entertainment',
        world: 'World'
      },
      countries: {
        all: 'Country: All',
        es: 'Spain (ES)',
        mx: 'Mexico (MX)',
        us: 'United States (US)',
        co: 'Colombia (CO)',
        ar: 'Argentina (AR)'
      },
      languages: {
        all: 'Language: All',
        es: 'Spanish (ES)',
        en: 'English (EN)',
        fr: 'French (FR)'
      }
    },
    fr: {
      pageTitle: 'AURUM NEWS — Bureau Éditorial Mondial | Jashiel Jiménez',
      searchPlaceholder: 'Rechercher des actualités, thèmes ou sources...',
      clearSearch: 'Effacer la recherche',
      withImage: 'Avec photo',
      breakingLabel: 'FLASH INFO',
      cacheReady: 'Cache actif (TTL 15m)',
      cacheFetched: 'Flux mis à jour',
      headingPrefix: 'Couverture',
      resultsInfo: (shown, total, page) =>
        `Page ${page} · Affichage de ${shown} sur ${total} articles dans cette catégorie`,
      readMore: 'Lire la suite',
      readTime: (mins) => `${mins} min de lecture`,
      justNow: 'À l’instant',
      minutesAgo: (m) => `Il y a ${m} min`,
      hoursAgo: (h) => `Il y a ${h} h`,
      yesterday: 'Hier',
      daysAgo: (d) => `Il y a ${d} j`,
      prevPage: 'Précédent',
      nextPage: 'Suivant',
      tabArticle: 'Article Complet',
      tabWebView: 'Vue Web (WebView)',
      officialSource: 'Aller à la source officielle',
      closeModal: 'Fermer',
      keyTakeawaysTitle: 'Points Clés / Key Takeaways',
      takeawayFact: (source, cat) =>
        `Information principale publiée par ${source} dans la rubrique ${cat}.`,
      takeawayContext:
        'Contexte éditorial structuré pour une lecture confortable, l’écoute vocale et le partage.',
      takeawaySource: (link) => `Lien de la source d’origine : ${link}`,
      authorLabel: 'Auteur',
      sourceLabel: 'Source',
      dateLabel: 'Date',
      categoryLabel: 'Catégorie',
      wordsLabel: 'Mots',
      langBadge: (orig, active) =>
        `Langue d’origine : ${orig.toUpperCase()} · Lecture et voix : ${active.toUpperCase()}`,
      ttsListen: 'Écouter l’article',
      ttsPause: 'Pause',
      ttsResume: 'Reprendre',
      ttsStop: 'Arrêter',
      ttsIdle: 'Synthèse vocale prête',
      ttsPlaying: 'Lecture vocale en cours...',
      ttsPaused: 'Lecture en pause',
      ttsUnsupported: 'Votre navigateur ne prend pas en charge la synthèse vocale (Web Speech API).',
      shareWhatsapp: 'WhatsApp',
      shareX: 'Partager sur X',
      shareNative: 'Partager',
      copyLink: 'Copier le lien',
      copiedLink: 'Lien copié',
      reloadFrame: 'Recharger la vue',
      iframeBlockedTitle: 'Le site source bloque l’intégration en iframe (X-Frame-Options / CSP)',
      iframeBlockedDesc:
        'Poursuivez la lecture de l’article complet dans la fenêtre ou ouvrez la source officielle.',
      backToFullArticle: 'Retour à l’Article Complet',
      noResults: 'Aucun article ne correspond à cette catégorie et aux filtres actifs.',
      authorHeading: 'Jashiel Jiménez — Architecture Données, Full Stack & R&D',
      authorBio:
        'Ingénieur en systèmes et informatique avec formation supérieure et master en gestion technologique, plus de 15 ans d’expérience en analyse de données, développement Full Stack, APIs et IA.',
      backToTop: 'Haut de page',
      footerText: 'AURUM NEWS — Créé par Jashiel Jiménez. Tous droits réservés.',
      categories: {
        top: 'À la une',
        business: 'Économie',
        technology: 'Technologie',
        science: 'Science',
        health: 'Santé',
        sports: 'Sports',
        entertainment: 'Culture',
        world: 'Monde'
      },
      countries: {
        all: 'Pays : Tous',
        es: 'Espagne (ES)',
        mx: 'Mexique (MX)',
        us: 'États-Unis (US)',
        co: 'Colombie (CO)',
        ar: 'Argentine (AR)'
      },
      languages: {
        all: 'Langue : Toutes',
        es: 'Espagnol (ES)',
        en: 'Anglais (EN)',
        fr: 'Français (FR)'
      }
    }
  };

  const state = {
    uiLang: localStorage.getItem(LANG_STORAGE_KEY) || 'es',
    theme: localStorage.getItem(THEME_STORAGE_KEY) || 'dark',
    category: 'top',
    q: '',
    country: 'all',
    language: 'all',
    imageOnly: false,
    page: 1,
    currentArticles: [],
    hasMore: false,
    totalAvailable: 0,
    activeArticle: null,
    activeModalTab: 'article',
    ttsChunks: [],
    ttsIndex: 0,
    ttsSpeaking: false,
    ttsPaused: false,
    currentUtterance: null,
    ttsWatchdog: null,
    volume: parseFloat(localStorage.getItem(VOL_STORAGE_KEY) || '0.85')
  };

  const cacheManager = new window.NewsCacheManager({
    pageSize: PAGE_SIZE,
    ttlMs: 15 * 60 * 1000,
    maxAccumulationAttempts: 5
  });

  const els = {};

  function cacheElements() {
    const ids = [
      'hamburgerBtn',
      'controlsDrawer',
      'searchInput',
      'clearSearchBtn',
      'countrySelect',
      'languageSelect',
      'imageToggleBtn',
      'themeToggleBtn',
      'categoriesScroll',
      'breakingLabel',
      'breakingHeadline',
      'cacheStatusBadge',
      'statusBanner',
      'pageHeading',
      'resultsCount',
      'newsGrid',
      'paginationBar',
      'modalBackdrop',
      'tabArticleBtn',
      'tabWebViewBtn',
      'modalOfficialLink',
      'modalCloseBtn',
      'articleView',
      'modalHeroImg',
      'modalLangBadge',
      'modalTitle',
      'modalMetaGrid',
      'keyTakeawaysBox',
      'keyTakeawaysTitle',
      'keyTakeawaysList',
      'ttsListenBtn',
      'ttsPauseBtn',
      'ttsStopBtn',
      'ttsDot',
      'ttsStatusText',
      'volDownBtn',
      'volUpBtn',
      'volumeSlider',
      'volumeBadge',
      'articleBody',
      'shareWhatsappBtn',
      'shareXBtn',
      'shareNativeBtn',
      'copyLinkBtn',
      'webViewContainer',
      'reloadFrameBtn',
      'webViewFrame',
      'iframeFallback',
      'iframeBlockedTitle',
      'iframeBlockedDesc',
      'backToFullArticleBtn',
      'authorHeading',
      'authorBio',
      'footerText',
      'backToTopBtn'
    ];
    ids.forEach((id) => {
      els[id] = document.getElementById(id);
    });
  }

  function t() {
    return I18N[state.uiLang] || I18N.es;
  }

  function applyTheme() {
    document.body.classList.toggle('theme-light', state.theme === 'light');
    els.themeToggleBtn.textContent = state.theme === 'light' ? '🌙' : '☀️';
    localStorage.setItem(THEME_STORAGE_KEY, state.theme);
  }

  function getArticlePhoto(item, catLabel, sourceName) {
    if (item && item.image_url && !item.image_url.includes('fallback-news.svg')) {
      return item.image_url;
    }
    if (typeof window.buildHeadlinePhoto === 'function') {
      return window.buildHeadlinePhoto(
        item?.title || 'AURUM NEWS',
        sourceName || catLabel,
        '#0F172A',
        '#065F46',
        '#FACC15'
      );
    }
    return FALLBACK_IMG;
  }

  function formatRelativeDate(dateStr) {
    const dict = t();
    if (!dateStr) return dict.justNow;
    const parsed = Date.parse(dateStr);
    if (Number.isNaN(parsed)) return dict.justNow;
    const diffSec = Math.max(0, Math.floor((Date.now() - parsed) / 1000));
    if (diffSec < 60) return dict.justNow;
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return dict.minutesAgo(diffMin);
    const diffHours = Math.floor(diffMin / 60);
    if (diffHours < 24) return dict.hoursAgo(diffHours);
    const diffDays = Math.floor(diffHours / 24);
    if (diffDays === 1) return dict.yesterday;
    return dict.daysAgo(diffDays);
  }

  function estimateReadTime(text) {
    const words = (text || '').trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.ceil(words / 200));
  }

  function translateTextLocal(text, targetLang) {
    if (!text || targetLang === 'es') return text;
    const glossaryEsToEn = [
      ['mercados globales', 'global markets'],
      ['economía', 'economy'],
      ['tecnología', 'technology'],
      ['ciencia', 'science'],
      ['salud', 'health'],
      ['deportes', 'sports'],
      ['entretenimiento', 'entertainment'],
      ['mundo', 'world'],
      ['investigadores', 'researchers'],
      ['gobiernos', 'governments'],
      ['empresas', 'companies'],
      ['desarrollo', 'development'],
      ['innovación', 'innovation']
    ];
    const glossaryEsToFr = [
      ['mercados globales', 'marchés mondiaux'],
      ['economía', 'économie'],
      ['tecnología', 'technologie'],
      ['ciencia', 'science'],
      ['salud', 'santé'],
      ['deportes', 'sports'],
      ['entretenimiento', 'culture'],
      ['mundo', 'monde'],
      ['investigadores', 'chercheurs'],
      ['gobiernos', 'gouvernements'],
      ['empresas', 'entreprises'],
      ['desarrollo', 'développement'],
      ['innovación', 'innovation']
    ];
    const pairs = targetLang === 'en' ? glossaryEsToEn : glossaryEsToFr;
    let out = text;
    for (const [esTerm, foreignTerm] of pairs) {
      out = out.replace(new RegExp(esTerm, 'gi'), foreignTerm);
    }
    return out;
  }

  async function translateArticleIfNeeded(article, targetLang) {
    const origLang = (article.language || 'es').toLowerCase();
    const baseTitle = article.title || '';
    const baseDesc = article.description || article.content || '';
    const baseContent = article.content || article.description || '';

    if (origLang === targetLang) {
      return {
        title: baseTitle,
        description: baseDesc,
        content: baseContent,
        origLang
      };
    }

    return {
      title: translateTextLocal(baseTitle, targetLang),
      description: translateTextLocal(baseDesc, targetLang),
      content: translateTextLocal(baseContent, targetLang),
      origLang
    };
  }

  function renderCategories() {
    const dict = t();
    els.categoriesScroll.innerHTML = '';
    CATEGORIES.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `category-chip ${state.category === cat.id ? 'active' : ''}`;
      btn.textContent = `${cat.icon} ${dict.categories[cat.id] || cat.id}`;
      btn.addEventListener('click', () => {
        if (state.category === cat.id) return;
        state.category = cat.id;
        state.page = 1;
        renderCategories();
        loadNews();
      });
      els.categoriesScroll.appendChild(btn);
    });
  }

  function renderSelectOptions() {
    const dict = t();
    const prevCountry = state.country;
    const prevLang = state.language;

    els.countrySelect.innerHTML = Object.entries(dict.countries)
      .map(([val, label]) => `<option value="${val}">${label}</option>`)
      .join('');
    els.countrySelect.value = prevCountry;

    els.languageSelect.innerHTML = Object.entries(dict.languages)
      .map(([val, label]) => `<option value="${val}">${label}</option>`)
      .join('');
    els.languageSelect.value = prevLang;
  }

  function applyTranslations() {
    const dict = t();
    document.documentElement.lang = state.uiLang;
    document.title = dict.pageTitle;
    els.searchInput.placeholder = dict.searchPlaceholder;
    els.clearSearchBtn.title = dict.clearSearch;
    els.imageToggleBtn.querySelector('.toggle-label').textContent = dict.withImage;
    els.breakingLabel.textContent = dict.breakingLabel;
    els.tabArticleBtn.textContent = dict.tabArticle;
    els.tabWebViewBtn.textContent = dict.tabWebView;
    els.modalOfficialLink.textContent = dict.officialSource;
    els.modalCloseBtn.textContent = dict.closeModal;
    els.keyTakeawaysTitle.textContent = dict.keyTakeawaysTitle;
    els.ttsListenBtn.textContent = `▶ ${dict.ttsListen}`;
    els.ttsPauseBtn.textContent = state.ttsPaused ? `▶ ${dict.ttsResume}` : `❚❚ ${dict.ttsPause}`;
    els.ttsStopBtn.textContent = `■ ${dict.ttsStop}`;
    if (!state.ttsSpeaking && !state.ttsPaused) {
      els.ttsStatusText.textContent = dict.ttsIdle;
    }
    els.shareWhatsappBtn.textContent = dict.shareWhatsapp;
    els.shareXBtn.textContent = dict.shareX;
    els.shareNativeBtn.textContent = dict.shareNative;
    els.copyLinkBtn.textContent = dict.copyLink;
    els.reloadFrameBtn.textContent = `↻ ${dict.reloadFrame}`;
    els.iframeBlockedTitle.textContent = dict.iframeBlockedTitle;
    els.iframeBlockedDesc.textContent = dict.iframeBlockedDesc;
    els.backToFullArticleBtn.textContent = dict.backToFullArticle;
    els.authorHeading.textContent = dict.authorHeading;
    els.authorBio.textContent = dict.authorBio;
    els.footerText.textContent = dict.footerText;
    els.backToTopBtn.textContent = `↑ ${dict.backToTop}`;

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === state.uiLang);
    });

    renderCategories();
    renderSelectOptions();
    updateHeadingAndTicker();
    renderCards(state.currentArticles);
    renderPagination();

    if (state.activeArticle) {
      openArticleModal(state.activeArticle, { keepTab: true });
    }
  }

  function updateHeadingAndTicker() {
    const dict = t();
    const catLabel = dict.categories[state.category] || state.category;
    els.pageHeading.textContent = `${dict.headingPrefix}: ${catLabel}`;
    els.resultsCount.textContent = dict.resultsInfo(
      state.currentArticles.length,
      state.totalAvailable,
      state.page
    );

    if (state.currentArticles.length > 0) {
      els.breakingHeadline.textContent = state.currentArticles[0].title || '';
    }
  }

  function showSkeletons() {
    els.newsGrid.innerHTML = '';
    for (let i = 0; i < PAGE_SIZE; i += 1) {
      const sk = document.createElement('div');
      sk.className = 'skeleton-card';
      sk.innerHTML = `
        <div class="skeleton-block skeleton-img"></div>
        <div class="skeleton-lines">
          <div class="skeleton-block skeleton-line short"></div>
          <div class="skeleton-block skeleton-line"></div>
          <div class="skeleton-block skeleton-line"></div>
          <div class="skeleton-block skeleton-line short"></div>
        </div>
      `;
      els.newsGrid.appendChild(sk);
    }
  }

  function setStatusMessage(msg) {
    if (!msg) {
      els.statusBanner.textContent = '';
      els.statusBanner.classList.remove('visible');
      return;
    }
    els.statusBanner.textContent = msg;
    els.statusBanner.classList.add('visible');
  }

  function renderCards(articles) {
    const dict = t();
    els.newsGrid.innerHTML = '';

    const list = Array.isArray(articles) ? articles : [];
    if (list.length === 0) {
      setStatusMessage(dict.noResults);
      return;
    }
    setStatusMessage('');

    list.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'news-card';

      const catKey =
        Array.isArray(item.category) && item.category[0] ? item.category[0] : state.category;
      const catLabel = dict.categories[catKey] || catKey;
      const sourceName = item.source_id || 'AURUM';
      const imgSrc = getArticlePhoto(item, catLabel, sourceName);
      const relDate = formatRelativeDate(item.pubDate);
      const excerpt = window.NewsCacheManager.truncateToWords(
        item.description || item.content || item.title || '',
        20
      );
      const mins = estimateReadTime(`${item.title} ${item.description || ''} ${item.content || ''}`);

      card.innerHTML = `
        <div class="card-media">
          <img src="${imgSrc}" alt="${escapeAttr(item.title || '')}" loading="lazy" />
        </div>
        <div class="card-body">
          <div class="card-meta-row">
            <div class="card-badges">
              <span class="badge-cat">${escapeHtml(catLabel)}</span>
              <span class="badge-source">${escapeHtml(sourceName)}</span>
            </div>
            <span class="card-time">${escapeHtml(relDate)}</span>
          </div>
          <h2 class="card-title">${escapeHtml(item.title || '')}</h2>
          <p class="card-excerpt">${escapeHtml(excerpt)}</p>
          <div class="card-footer">
            <span class="read-time">${escapeHtml(dict.readTime(mins))}</span>
            <button type="button" class="btn-action btn-primary-gold open-modal-btn">${escapeHtml(dict.readMore)}</button>
          </div>
        </div>
      `;

      const imgEl = card.querySelector('img');
      imgEl.addEventListener('error', () => {
        imgEl.src = FALLBACK_IMG;
      });

      card.querySelector('.open-modal-btn').addEventListener('click', () => {
        openArticleModal(item);
      });

      els.newsGrid.appendChild(card);
    });
  }

  function renderPagination() {
    const dict = t();
    els.paginationBar.innerHTML = '';

    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'page-btn';
    prevBtn.textContent = `← ${dict.prevPage}`;
    prevBtn.disabled = state.page <= 1;
    prevBtn.addEventListener('click', () => {
      if (state.page > 1) {
        state.page -= 1;
        loadNews();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
    els.paginationBar.appendChild(prevBtn);

    const totalPagesKnown = Math.max(1, Math.ceil(state.totalAvailable / PAGE_SIZE));
    for (let p = 1; p <= totalPagesKnown; p += 1) {
      const pageBtn = document.createElement('button');
      pageBtn.type = 'button';
      pageBtn.className = `page-btn ${p === state.page ? 'active' : ''}`;
      pageBtn.textContent = String(p);
      pageBtn.addEventListener('click', () => {
        state.page = p;
        loadNews();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      els.paginationBar.appendChild(pageBtn);
    }

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'page-btn';
    nextBtn.textContent = `${dict.nextPage} →`;
    const hasNextPage = state.page * PAGE_SIZE < state.totalAvailable || state.hasMore;
    nextBtn.disabled = !hasNextPage;
    nextBtn.addEventListener('click', () => {
      if (hasNextPage) {
        state.page += 1;
        loadNews();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
    els.paginationBar.appendChild(nextBtn);
  }

  async function fetchNewsBatch({ filters, nextPageToken }) {
    const params = new URLSearchParams();
    params.set('category', filters.category);
    params.set('uiLang', state.uiLang);
    if (filters.q) params.set('q', filters.q);
    if (filters.country && filters.country !== 'all') params.set('country', filters.country);
    if (filters.language && filters.language !== 'all') params.set('language', filters.language);
    if (filters.image) params.set('image', '1');
    if (nextPageToken) params.set('page', nextPageToken);

    try {
      const res = await fetch(`/api/news?${params.toString()}`);
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        return { demoMode: true, results: [] };
      }

      const items = Array.isArray(data.results) ? data.results : [];
      if (data.demoMode || items.length === 0) {
        return { demoMode: true, results: [] };
      }

      return {
        results: items,
        nextPage: data.nextPage || null,
        demoMode: false,
        cached: Boolean(data.cached)
      };
    } catch (_err) {
      return { demoMode: true, results: [] };
    }
  }

  function getFilteredFallback() {
    const all = Array.isArray(window.AURUM_MOCK_NEWS) ? window.AURUM_MOCK_NEWS : [];

    let byCategory =
      state.category === 'top'
        ? all
        : all.filter(
            (item) =>
              Array.isArray(item.category) &&
              item.category.map((c) => c.toLowerCase()).includes(state.category.toLowerCase())
          );

    if (state.q) {
      const qLower = state.q.toLowerCase();
      byCategory = byCategory.filter((item) =>
        `${item.title} ${item.description || ''} ${item.source_id || ''}`
          .toLowerCase()
          .includes(qLower)
      );
    }

    if (state.country && state.country !== 'all') {
      const countryFiltered = byCategory.filter(
        (item) =>
          Array.isArray(item.country) &&
          item.country.map((c) => c.toLowerCase()).includes(state.country.toLowerCase())
      );
      if (countryFiltered.length > 0) {
        byCategory = countryFiltered;
      }
    }

    return byCategory.slice(0, PAGE_SIZE);
  }

  async function loadNews() {
    const dict = t();
    showSkeletons();

    const fallback = getFilteredFallback();
    const result = await cacheManager.loadPage({
      filters: {
        category: state.category,
        q: state.q,
        country: state.country,
        language: state.language,
        image: state.imageOnly
      },
      pageNumber: state.page,
      fetchBatchFn: fetchNewsBatch,
      fallbackItems: fallback
    });

    state.currentArticles = Array.isArray(result.articles) ? result.articles : fallback;
    state.totalAvailable = Math.max(result.totalAvailable || 0, state.currentArticles.length);
    state.hasMore = Boolean(result.hasMore);

    els.cacheStatusBadge.textContent = result.fromCache ? dict.cacheReady : dict.cacheFetched;

    updateHeadingAndTicker();
    renderCards(state.currentArticles);
    renderPagination();
  }

  function clearTtsWatchdog() {
    if (state.ttsWatchdog) {
      clearTimeout(state.ttsWatchdog);
      state.ttsWatchdog = null;
    }
  }

  function resetSpeechStateOnly() {
    clearTtsWatchdog();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    state.ttsSpeaking = false;
    state.ttsPaused = false;
    state.currentUtterance = null;
    els.ttsDot.classList.remove('active');
    els.ttsPauseBtn.textContent = `❚❚ ${t().ttsPause}`;
    els.ttsStatusText.textContent = t().ttsIdle;
  }

  function stopSpeech() {
    resetSpeechStateOnly();
    state.ttsChunks = [];
    state.ttsIndex = 0;
  }

  function splitIntoSpeechChunks(text) {
    const clean = (text || '').replace(/\s+/g, ' ').trim();
    if (!clean) return [];
    const sentences = clean.match(/[^.!?]+[.!?]*|[^.!?]+$/g) || [clean];
    const chunks = [];
    let current = '';

    for (const s of sentences) {
      const part = s.trim();
      if (!part) continue;
      if ((current + ' ' + part).length > 180) {
        if (current) chunks.push(current.trim());
        current = part;
      } else {
        current = `${current} ${part}`;
      }
    }
    if (current) chunks.push(current.trim());
    return chunks;
  }

  function pickVoiceForLang(langCode) {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    const prefix = langCode.toLowerCase();
    const preferredMap = {
      es: ['es-ES', 'es-MX', 'es-US', 'es'],
      en: ['en-US', 'en-GB', 'en'],
      fr: ['fr-FR', 'fr-CA', 'fr']
    };
    const candidates = preferredMap[prefix] || [prefix];
    for (const cand of candidates) {
      const found = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(cand.toLowerCase()));
      if (found) return found;
    }
    return voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix)) || null;
  }

  function speakNextChunk() {
    if (!('speechSynthesis' in window)) {
      els.ttsStatusText.textContent = t().ttsUnsupported;
      return;
    }

    if (!Array.isArray(state.ttsChunks) || state.ttsChunks.length === 0) {
      const titleText = els.modalTitle?.textContent || '';
      const bodyText = els.articleBody?.textContent || '';
      state.ttsChunks = splitIntoSpeechChunks(`${titleText}. ${bodyText}`);
      state.ttsIndex = 0;
    }

    if (state.ttsIndex >= state.ttsChunks.length) {
      stopSpeech();
      return;
    }

    const textToSpeak = state.ttsChunks[state.ttsIndex];
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    const langLocaleMap = { es: 'es-ES', en: 'en-US', fr: 'fr-FR' };
    utterance.lang = langLocaleMap[state.uiLang] || 'es-ES';
    utterance.volume = Math.max(0.05, Math.min(1, state.volume));
    utterance.rate = 1;

    const voice = pickVoiceForLang(state.uiLang);
    if (voice) {
      utterance.voice = voice;
    }

    state.currentUtterance = utterance;
    state.ttsSpeaking = true;
    state.ttsPaused = false;
    els.ttsDot.classList.add('active');
    els.ttsStatusText.textContent = t().ttsPlaying;

    let finished = false;
    const advance = () => {
      if (finished) return;
      finished = true;
      clearTtsWatchdog();
      if (!state.ttsPaused && state.ttsSpeaking) {
        state.ttsIndex += 1;
        speakNextChunk();
      }
    };

    utterance.onstart = () => {
      state.ttsSpeaking = true;
      els.ttsDot.classList.add('active');
      els.ttsStatusText.textContent = t().ttsPlaying;
    };

    utterance.onend = advance;
    utterance.onerror = advance;

    const estimatedMs = Math.max(4000, textToSpeak.length * 85 + 2500);
    state.ttsWatchdog = setTimeout(() => {
      if (!state.ttsPaused && state.ttsSpeaking && !window.speechSynthesis.speaking) {
        advance();
      }
    }, estimatedMs);

    window.speechSynthesis.speak(utterance);
  }

  function startArticleSpeech() {
    resetSpeechStateOnly();
    state.ttsIndex = 0;
    const titleText = state.activeArticle?.title || els.modalTitle?.textContent || '';
    const bodyText =
      els.articleBody?.textContent ||
      state.activeArticle?.content ||
      state.activeArticle?.description ||
      '';
    state.ttsChunks = splitIntoSpeechChunks(`${titleText}. ${bodyText}`);

    if (state.ttsChunks.length === 0) return;

    if ('speechSynthesis' in window && window.speechSynthesis.getVoices().length === 0) {
      window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.onvoiceschanged = null;
        if (state.ttsSpeaking && !state.currentUtterance) {
          speakNextChunk();
        }
      };
    }

    speakNextChunk();
  }

  function setModalTab(tabName) {
    state.activeModalTab = tabName;
    const isArticle = tabName === 'article';
    els.tabArticleBtn.classList.toggle('btn-primary-gold', isArticle);
    els.tabWebViewBtn.classList.toggle('btn-primary-gold', !isArticle);
    els.articleView.style.display = isArticle ? 'block' : 'none';
    els.webViewContainer.classList.toggle('active', !isArticle);

    if (!isArticle && state.activeArticle?.link) {
      els.iframeFallback.classList.remove('visible');
      els.webViewFrame.src = state.activeArticle.link;
    }
  }

  async function openArticleModal(article, options = {}) {
    stopSpeech();
    state.activeArticle = article;
    const dict = t();

    const prepared = await translateArticleIfNeeded(article, state.uiLang);
    const sourceName = article.source_id || 'AURUM';
    const catKey =
      Array.isArray(article.category) && article.category[0] ? article.category[0] : state.category;
    const catLabel = dict.categories[catKey] || catKey;
    const articleUrl = article.link || 'https://newsdata.io/';

    els.modalOfficialLink.href = articleUrl;
    els.modalHeroImg.src = getArticlePhoto(article, catLabel, sourceName);
    els.modalHeroImg.onerror = () => {
      els.modalHeroImg.src = FALLBACK_IMG;
    };

    els.modalLangBadge.textContent = dict.langBadge(prepared.origLang, state.uiLang);
    els.modalTitle.textContent = prepared.title;

    const paragraphs = (prepared.content || prepared.description || '')
      .split(/\n+/)
      .map((p) => p.trim())
      .filter(Boolean);

    const fullText = paragraphs.join('\n\n');
    const wordCount = fullText.split(/\s+/).filter(Boolean).length;

    els.modalMetaGrid.innerHTML = `
      <span><strong>${escapeHtml(dict.sourceLabel)}:</strong> ${escapeHtml(sourceName)}</span>
      <span><strong>${escapeHtml(dict.authorLabel)}:</strong> ${escapeHtml(article.creator?.[0] || sourceName)}</span>
      <span><strong>${escapeHtml(dict.categoryLabel)}:</strong> ${escapeHtml(catLabel)}</span>
      <span><strong>${escapeHtml(dict.dateLabel)}:</strong> ${escapeHtml(formatRelativeDate(article.pubDate))}</span>
      <span><strong>${escapeHtml(dict.wordsLabel)}:</strong> ${wordCount}</span>
    `;

    els.keyTakeawaysList.innerHTML = `
      <li>${escapeHtml(dict.takeawayFact(sourceName, catLabel))}</li>
      <li>${escapeHtml(dict.takeawayContext)}</li>
      <li>${escapeHtml(dict.takeawaySource(articleUrl))}</li>
    `;

    els.articleBody.innerHTML = paragraphs
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join('');

    state.ttsChunks = splitIntoSpeechChunks(`${prepared.title}. ${fullText}`);
    state.ttsIndex = 0;

    if (!options.keepTab) {
      setModalTab('article');
    }

    els.modalBackdrop.classList.add('open');
    els.modalBackdrop.setAttribute('aria-hidden', 'false');
    els.modalCloseBtn.focus();
  }

  function closeModal() {
    stopSpeech();
    els.webViewFrame.src = 'about:blank';
    els.modalBackdrop.classList.remove('open');
    els.modalBackdrop.setAttribute('aria-hidden', 'true');
    state.activeArticle = null;
  }

  function updateVolume(newVol) {
    const clamped = Math.max(0, Math.min(1, Number(newVol)));
    state.volume = clamped;
    localStorage.setItem(VOL_STORAGE_KEY, String(clamped));
    els.volumeSlider.value = String(Math.round(clamped * 100));
    els.volumeBadge.textContent = `${Math.round(clamped * 100)}%`;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/'/g, '&#39;');
  }

  function bindEvents() {
    els.hamburgerBtn.addEventListener('click', () => {
      const open = els.controlsDrawer.classList.toggle('open');
      els.hamburgerBtn.setAttribute('aria-expanded', String(open));
    });

    let searchTimer = null;
    els.searchInput.addEventListener('input', (e) => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        state.q = e.target.value.trim();
        state.page = 1;
        loadNews();
      }, 400);
    });

    els.clearSearchBtn.addEventListener('click', () => {
      els.searchInput.value = '';
      state.q = '';
      state.page = 1;
      loadNews();
    });

    els.countrySelect.addEventListener('change', (e) => {
      state.country = e.target.value;
      state.page = 1;
      loadNews();
    });

    els.languageSelect.addEventListener('change', (e) => {
      state.language = e.target.value;
      state.page = 1;
      loadNews();
    });

    els.imageToggleBtn.addEventListener('click', () => {
      state.imageOnly = !state.imageOnly;
      els.imageToggleBtn.setAttribute('aria-pressed', String(state.imageOnly));
      state.page = 1;
      loadNews();
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.uiLang = btn.dataset.lang;
        localStorage.setItem(LANG_STORAGE_KEY, state.uiLang);
        applyTranslations();
      });
    });

    els.themeToggleBtn.addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      applyTheme();
    });

    els.tabArticleBtn.addEventListener('click', () => {
      stopSpeech();
      setModalTab('article');
    });

    els.tabWebViewBtn.addEventListener('click', () => {
      stopSpeech();
      setModalTab('webview');
    });

    els.modalCloseBtn.addEventListener('click', closeModal);

    els.modalBackdrop.addEventListener('click', (e) => {
      if (e.target === els.modalBackdrop) {
        closeModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && els.modalBackdrop.classList.contains('open')) {
        closeModal();
      }
    });

    els.ttsListenBtn.addEventListener('click', startArticleSpeech);

    els.ttsPauseBtn.addEventListener('click', () => {
      if (!('speechSynthesis' in window)) return;
      if (!state.ttsPaused && state.ttsSpeaking) {
        window.speechSynthesis.pause();
        state.ttsPaused = true;
        els.ttsDot.classList.remove('active');
        els.ttsPauseBtn.textContent = `▶ ${t().ttsResume}`;
        els.ttsStatusText.textContent = t().ttsPaused;
      } else if (state.ttsPaused) {
        window.speechSynthesis.resume();
        state.ttsPaused = false;
        els.ttsDot.classList.add('active');
        els.ttsPauseBtn.textContent = `❚❚ ${t().ttsPause}`;
        els.ttsStatusText.textContent = t().ttsPlaying;
      }
    });

    els.ttsStopBtn.addEventListener('click', stopSpeech);

    els.volDownBtn.addEventListener('click', () => {
      updateVolume(state.volume - 0.1);
    });

    els.volUpBtn.addEventListener('click', () => {
      updateVolume(state.volume + 0.1);
    });

    els.volumeSlider.addEventListener('input', (e) => {
      updateVolume(Number(e.target.value) / 100);
    });

    els.shareWhatsappBtn.addEventListener('click', () => {
      if (!state.activeArticle) return;
      const text = encodeURIComponent(`${state.activeArticle.title} - ${state.activeArticle.link}`);
      window.open(`https://wa.me/?text=${text}`, '_blank', 'noopener,noreferrer');
    });

    els.shareXBtn.addEventListener('click', () => {
      if (!state.activeArticle) return;
      const text = encodeURIComponent(state.activeArticle.title || '');
      const url = encodeURIComponent(state.activeArticle.link || '');
      window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank', 'noopener,noreferrer');
    });

    els.shareNativeBtn.addEventListener('click', async () => {
      if (!state.activeArticle) return;
      if (navigator.share) {
        try {
          await navigator.share({
            title: state.activeArticle.title,
            url: state.activeArticle.link
          });
        } catch (_err) {
          // Cancelado por usuario
        }
      } else {
        els.copyLinkBtn.click();
      }
    });

    els.copyLinkBtn.addEventListener('click', async () => {
      if (!state.activeArticle?.link) return;
      try {
        await navigator.clipboard.writeText(state.activeArticle.link);
        const orig = els.copyLinkBtn.textContent;
        els.copyLinkBtn.textContent = t().copiedLink;
        setTimeout(() => {
          els.copyLinkBtn.textContent = orig;
        }, 1600);
      } catch (_err) {
        // Fallback silencioso
      }
    });

    els.reloadFrameBtn.addEventListener('click', () => {
      if (state.activeArticle?.link) {
        els.iframeFallback.classList.remove('visible');
        els.webViewFrame.src = state.activeArticle.link;
      }
    });

    els.webViewFrame.addEventListener('load', () => {
      try {
        const doc = els.webViewFrame.contentDocument;
        if (!doc || doc.body.innerHTML.trim() === '') {
          els.iframeFallback.classList.add('visible');
        }
      } catch (_crossOriginBlocked) {
        // Ignorar restricción cross-origin
      }
    });

    els.backToFullArticleBtn.addEventListener('click', () => {
      setModalTab('article');
    });

    els.backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function init() {
    cacheElements();
    applyTheme();
    updateVolume(state.volume);
    bindEvents();
    applyTranslations();
    loadNews();
  }

  document.addEventListener('DOMContentLoaded', init);
})();