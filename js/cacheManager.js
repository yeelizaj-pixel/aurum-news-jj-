class NewsCacheManager {
  constructor(options = {}) {
    this.pageSize = options.pageSize || 16;
    this.ttlMs = options.ttlMs || 15 * 60 * 1000;
    this.maxAccumulationAttempts = options.maxAccumulationAttempts || 5;
    this.memoryCache = new Map();
  }

  static truncateToWords(text, maxWords = 20) {
    if (!text || typeof text !== 'string') return '';
    const clean = text.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    if (!clean) return '';
    const words = clean.split(' ');
    if (words.length <= maxWords) return clean;
    return `${words.slice(0, maxWords).join(' ')}...`;
  }

  buildStreamKey(filters = {}) {
    return JSON.stringify({
      category: filters.category || 'top',
      q: (filters.q || '').trim().toLowerCase(),
      country: filters.country || 'all',
      language: filters.language || 'all',
      image: filters.image ? '1' : '0'
    });
  }

  readFromSession(key) {
    try {
      const raw = window.sessionStorage.getItem(`aurum_cache_${key}`);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (Date.now() - parsed.timestamp > this.ttlMs) {
        window.sessionStorage.removeItem(`aurum_cache_${key}`);
        return null;
      }
      return parsed.stream;
    } catch (_err) {
      return null;
    }
  }

  writeToSession(key, stream) {
    try {
      window.sessionStorage.setItem(
        `aurum_cache_${key}`,
        JSON.stringify({ timestamp: Date.now(), stream })
      );
    } catch (_err) {
      // Ignorar si sessionStorage está lleno
    }
  }

  getStream(streamKey) {
    const mem = this.memoryCache.get(streamKey);
    if (mem) {
      if (Date.now() - mem.timestamp <= this.ttlMs) {
        return mem.stream;
      }
      this.memoryCache.delete(streamKey);
    }
    const sess = this.readFromSession(streamKey);
    if (sess) {
      this.memoryCache.set(streamKey, { timestamp: Date.now(), stream: sess });
      return sess;
    }
    return null;
  }

  saveStream(streamKey, stream) {
    this.memoryCache.set(streamKey, { timestamp: Date.now(), stream });
    this.writeToSession(streamKey, stream);
  }

  deduplicateArticles(existingItems, incomingItems) {
    const seen = new Set();
    const merged = [];

    for (const item of existingItems) {
      const id = item.article_id || item.link || item.title;
      if (id && !seen.has(id)) {
        seen.add(id);
        merged.push(item);
      }
    }

    for (const item of incomingItems) {
      const id = item.article_id || item.link || item.title;
      if (id && !seen.has(id)) {
        seen.add(id);
        merged.push(item);
      }
    }

    return merged;
  }

  async loadPage({ filters, pageNumber, fetchBatchFn, fallbackItems = [] }) {
    const streamKey = this.buildStreamKey(filters);
    let stream = this.getStream(streamKey) || {
      articles: [],
      nextPage: null,
      exhausted: false,
      apiCallsCount: 0,
      fromCache: false
    };

    const targetEndIndex = pageNumber * this.pageSize;
    let attempts = 0;
    let madeNetworkCall = false;

    while (
      stream.articles.length < targetEndIndex &&
      !stream.exhausted &&
      attempts < this.maxAccumulationAttempts
    ) {
      if (attempts > 0 && !stream.nextPage) {
        stream.exhausted = true;
        break;
      }

      const batch = await fetchBatchFn({
        filters,
        nextPageToken: stream.nextPage
      });

      attempts += 1;
      madeNetworkCall = true;
      stream.apiCallsCount += 1;

      if (batch.demoMode) {
        stream.articles = this.deduplicateArticles(stream.articles, fallbackItems);
        stream.exhausted = true;
        break;
      }

      if (batch.error) {
        if (stream.articles.length === 0 && fallbackItems.length > 0) {
          stream.articles = this.deduplicateArticles([], fallbackItems);
        }
        return {
          articles: stream.articles.slice((pageNumber - 1) * this.pageSize, targetEndIndex),
          totalAvailable: stream.articles.length,
          hasMore: Boolean(stream.nextPage) && !stream.exhausted,
          fromCache: false,
          error: batch.error,
          demoMode: false
        };
      }

      const incoming = Array.isArray(batch.results) ? batch.results : [];
      stream.articles = this.deduplicateArticles(stream.articles, incoming);
      stream.nextPage = batch.nextPage || null;

      if (!stream.nextPage || incoming.length === 0) {
        stream.exhausted = true;
      }
    }

    if (stream.articles.length === 0 && fallbackItems.length > 0) {
      stream.articles = this.deduplicateArticles([], fallbackItems);
      stream.exhausted = true;
    }

    this.saveStream(streamKey, stream);

    const startIdx = (pageNumber - 1) * this.pageSize;
    const pageArticles = stream.articles.slice(startIdx, startIdx + this.pageSize);

    return {
      articles: pageArticles,
      totalAvailable: stream.articles.length,
      hasMore: Boolean(stream.nextPage) && !stream.exhausted,
      fromCache: !madeNetworkCall,
      error: null,
      demoMode: Boolean(stream.exhausted && fallbackItems.length > 0 && !madeNetworkCall)
    };
  }
}

window.NewsCacheManager = NewsCacheManager;