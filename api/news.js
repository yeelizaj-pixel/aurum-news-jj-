const NEWSDATA_BASE_URL = 'https://newsdata.io/api/1/latest';

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=300');

  if (req.method !== 'GET') {
    return res.status(405).json({ status: 'error', message: 'Method not allowed' });
  }

  const apiKey = process.env.NEWSDATA_API_KEY && process.env.NEWSDATA_API_KEY.trim();
  const lang = ['es', 'en', 'fr'].includes(req.query.uiLang) ? req.query.uiLang : 'es';

  if (!apiKey) {
    return res.status(200).json({
      status: 'demo',
      demoMode: true,
      message:
        lang === 'en'
          ? 'Demo mode active: set NEWSDATA_API_KEY in Vercel Environment Variables.'
          : lang === 'fr'
            ? 'Mode démo actif : définissez NEWSDATA_API_KEY dans Vercel.'
            : 'Modo demostración activo: configura NEWSDATA_API_KEY en Vercel.',
      results: [],
      nextPage: null
    });
  }

  const params = new URLSearchParams();
  params.set('apikey', apiKey);

  if (req.query.category && req.query.category !== 'top') {
    params.set('category', req.query.category);
  }
  if (req.query.q && String(req.query.q).trim()) {
    params.set('q', String(req.query.q).trim());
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
  if (req.query.page && String(req.query.page).trim()) {
    params.set('page', String(req.query.page).trim());
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetch(`${NEWSDATA_BASE_URL}?${params.toString()}`, {
      signal: controller.signal,
      headers: { 'User-Agent': 'AurumNewsVercel/1.0' }
    });
    clearTimeout(timeoutId);

    const payload = await response.json().catch(() => ({}));

    if (!response.ok) {
      return res.status(response.status).json({
        status: 'error',
        code: response.status,
        message: payload?.results?.message || `Error HTTP ${response.status}`
      });
    }

    return res.status(200).json({
      status: payload.status || 'ok',
      totalResults: payload.totalResults || 0,
      results: Array.isArray(payload.results) ? payload.results : [],
      nextPage: payload.nextPage || null
    });
  } catch (err) {
    clearTimeout(timeoutId);
    const code = err.name === 'AbortError' ? 504 : 500;
    return res.status(code).json({
      status: 'error',
      code,
      message: code === 504 ? 'Timeout querying NewsData.io' : 'Internal proxy error'
    });
  }
};