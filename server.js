require('dotenv').config();
const path = require('path');
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;
const NEWSDATA_BASE_URL = 'https://newsdata.io/api/1/latest';
const CACHE_TTL_MS = 15 * 60 * 1000;

const serverCache = new Map();

function getCached(key) {
  const entry = serverCache.get(key);
  if (!entry) return null;
  if (Date.now() - entry.timestamp > CACHE_TTL_MS) {
    serverCache.delete(key);
    return null;
  }
  return entry.data;
}

function setCached(key, data) {
  if (serverCache.size > 200) {
    const oldestKey = serverCache.keys().next().value;
    serverCache.delete(oldestKey);
  }
  serverCache.set(key, { timestamp: Date.now(), data });
}

function mapHttpErrorMessage(status, lang = 'es') {
  const messages = {
    es: {
      401: 'Clave de API no autorizada. Revisa NEWSDATA_API_KEY en tu configuración.',
      403: 'Acceso denegado por la API de noticias o plan sin permisos para el filtro solicitado.',
      422: 'Parámetros de consulta no válidos para NewsData.io.',
      429: 'Se alcanzó el límite de peticiones de NewsData.io. Mostrando respaldo o caché.',
      504: 'La fuente externa tardó demasiado en responder.'
    },
    en: {
      401: 'Unauthorized API key. Check NEWSDATA_API_KEY in your environment.',
      403: 'Access denied by the news API or filter not allowed on current plan.',
      422: 'Invalid query parameters sent to NewsData.io.',
      429: 'NewsData.io rate limit reached. Falling back to cache or demo catalog.',
      504: 'Upstream request timed out.'
    },
    fr: {
      401: 'Clé API non autorisée. Vérifiez NEWSDATA_API_KEY dans votre configuration.',
      403: 'Accès refusé par l’API d’actualités ou filtre non autorisé.',
      422: 'Paramètres de requête invalides pour NewsData.io.',
      429: 'Limite de requêtes NewsData.io atteinte. Utilisation du cache ou du mode démo.',
      504: 'Le délai d’attente de la source externe a expiré.'
    }
  };
  const dict = messages[lang] || messages.es;
  return dict[status] || `Error HTTP ${status} al consultar el servicio de noticias.`;
}

function extractArticleContentFromHtml(html) {
  const withoutScripts = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<(nav|header|footer|aside|form|iframe)[\s\S]*?<\/\1>/gi, ' ');

  const authorMatch =
    withoutScripts.match(/name=["']author["'][^>]*content=["']([^"']+)["']/i) ||
    withoutScripts.match(/class=["'][^"']*author[^"']*["'][^>]*>([^<]{2,80})</i);
  const author = authorMatch ? authorMatch[1].replace(/\s+/g, ' ').trim() : '';

  const paragraphs = [];
  const pRegex = /<p[^>]*>([\s\S]*?)<\/p>/gi;
  let match;
  while ((match = pRegex.exec(withoutScripts)) !== null) {
    const cleanText = match[1]
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/gi, ' ')
      .replace(/&amp;/gi, '&')
      .replace(/&quot;/gi, '"')
      .replace(/&#39;/gi, "'")
      .replace(/&laquo;|&raquo;/gi, '"')
      .replace(/\s+/g, ' ')
      .trim();

    const lower = cleanText.toLowerCase();
    const isNoise =
      lower.includes('cookie') ||
      lower.includes('suscríbete') ||
      lower.includes('subscribe') ||
      lower.includes('newsletter') ||
      lower.includes('política de privacidad') ||
      lower.includes('privacy policy');

    if (cleanText.length >= 45 && !isNoise && !paragraphs.includes(cleanText)) {
      paragraphs.push(cleanText);
    }
    if (paragraphs.length >= 28) break;
  }

  return { paragraphs, author };
}

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/health', (req, res) => {
  res.json({
    ok: true,
    service: 'AURUM NEWS',
    author: 'Jashiel Jiménez',
    hasApiKey: Boolean(process.env.NEWSDATA_API_KEY && process.env.NEWSDATA_API_KEY.trim()),
    timestamp: new Date().toISOString()
  });
});

app.get('/api/news', async (req, res) => {
  const apiKey = process.env.NEWSDATA_API_KEY && process.env.NEWSDATA_API_KEY.trim();
  const lang = ['es', 'en', 'fr'].includes(req.query.uiLang) ? req.query.uiLang : 'es';

  if (!apiKey) {
    return res.status(200).json({
      status: 'demo',
      demoMode: true,
      message:
        lang === 'en'
          ? 'Demo mode active: configure NEWSDATA_API_KEY in .env for live news.'
          : lang === 'fr'
            ? 'Mode démo actif : configurez NEWSDATA_API_KEY dans .env pour les actualités en direct.'
            : 'Modo demostración activo: configura NEWSDATA_API_KEY en .env para noticias en vivo.',
      results: [],
      nextPage: null
    });
  }

  const params = new URLSearchParams();
  params.set('apikey', apiKey);

  if (req.query.category && req.query.category !== 'top') {
    params.set('category', req.query.category);
  }
  if (req.query.q && req.query.q.trim()) {
    params.set('q', req.query.q.trim());
  }
  if (req.query.country && req.query.country !== 'all') {
    params.set('country', req.query.country);
  }
  if (req.query.language && req.query.language !== 'all') {
    params.set('language', req.query.language);
  }
  if (req.query.image === '1') {
    params.set('image', '1');
  }
  if (req.query.page && req.query.page.trim()) {
    params.set('page', req.query.page.trim());
  }

  const cacheKey = `news:${params.toString().replace(/apikey=[^&]+/, 'apikey=hidden')}`;
  const cached = getCached(cacheKey);
  if (cached) {
    return res.json({ ...cached, cached: true });
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetch(`${NEWSDATA_BASE_URL}?${params.toString()}`, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'AurumNewsPortal/1.0 (+https://vercel.com)'
      }
    });
    clearTimeout(timeoutId);

    const payload = await response.json().catch(() => ({}));

    if (!response.ok) {
      return res.status(response.status).json({
        status: 'error',
        code: response.status,
        message: payload?.results?.message || mapHttpErrorMessage(response.status, lang)
      });
    }

    const normalized = {
      status: payload.status || 'ok',
      totalResults: payload.totalResults || 0,
      results: Array.isArray(payload.results) ? payload.results : [],
      nextPage: payload.nextPage || null,
      cached: false
    };

    setCached(cacheKey, normalized);
    return res.json(normalized);
  } catch (err) {
    clearTimeout(timeoutId);
    const isTimeout = err.name === 'AbortError';
    const statusCode = isTimeout ? 504 : 500;
    return res.status(statusCode).json({
      status: 'error',
      code: statusCode,
      message: mapHttpErrorMessage(statusCode, lang)
    });
  }
});

app.get('/api/article-full', async (req, res) => {
  const targetUrl = (req.query.url || '').trim();
  if (!targetUrl || !/^https?:\/\//i.test(targetUrl)) {
    return res.status(400).json({ ok: false, error: 'URL inválida', paragraphs: [] });
  }

  const cacheKey = `article:${targetUrl}`;
  const cached = getCached(cacheKey);
  if (cached) {
    return res.json({ ...cached, cached: true });
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 9000);

  try {
    const response = await fetch(targetUrl, {
      signal: controller.signal,
      redirect: 'follow',
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
        Accept: 'text/html,application/xhtml+xml'
      }
    });
    clearTimeout(timeoutId);

    if (!response.ok) {
      return res.status(200).json({ ok: false, paragraphs: [], author: '' });
    }

    const html = await response.text();
    const extracted = extractArticleContentFromHtml(html);
    const result = {
      ok: extracted.paragraphs.length > 0,
      paragraphs: extracted.paragraphs,
      author: extracted.author
    };

    setCached(cacheKey, result);
    return res.json(result);
  } catch (_err) {
    clearTimeout(timeoutId);
    return res.status(200).json({ ok: false, paragraphs: [], author: '' });
  }
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`AURUM NEWS ejecutándose en http://localhost:${PORT}`);
});