function extractParagraphs(html) {
  const cleaned = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<(nav|header|footer|aside|form|iframe)[\s\S]*?<\/\1>/gi, ' ');

  const authorMatch =
    cleaned.match(/name=["']author["'][^>]*content=["']([^"']+)["']/i) ||
    cleaned.match(/class=["'][^"']*author[^"']*["'][^>]*>([^<]{2,80})</i);
  const author = authorMatch ? authorMatch[1].replace(/\s+/g, ' ').trim() : '';

  const paragraphs = [];
  const regex = /<p[^>]*>([\s\S]*?)<\/p>/gi;
  let match;
  while ((match = regex.exec(cleaned)) !== null) {
    const text = match[1]
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/gi, ' ')
      .replace(/&amp;/gi, '&')
      .replace(/&quot;/gi, '"')
      .replace(/&#39;/gi, "'")
      .replace(/\s+/g, ' ')
      .trim();

    if (text.length >= 45 && !paragraphs.includes(text)) {
      paragraphs.push(text);
    }
    if (paragraphs.length >= 28) break;
  }

  return { paragraphs, author };
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 's-maxage=900, stale-while-revalidate=300');

  const targetUrl = String(req.query.url || '').trim();
  if (!targetUrl || !/^https?:\/\//i.test(targetUrl)) {
    return res.status(400).json({ ok: false, paragraphs: [] });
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
    const extracted = extractParagraphs(html);

    return res.status(200).json({
      ok: extracted.paragraphs.length > 0,
      paragraphs: extracted.paragraphs,
      author: extracted.author
    });
  } catch (_err) {
    clearTimeout(timeoutId);
    return res.status(200).json({ ok: false, paragraphs: [], author: '' });
  }
};