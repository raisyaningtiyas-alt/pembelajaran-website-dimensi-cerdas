import handler from '../netlify/server/index.mjs';
export default async function (req, res) {
  try {
    const original = new URL(req.url, 'https://localhost');
    const route = req.query?.dc_path ?? original.searchParams.get('dc_path');
    const path = Array.isArray(route) ? route.join('/') : route;
    const url = new URL(path != null ? '/api/' + path : original.pathname, 'https://localhost');
    const headers = new Headers();
    for (const [key, value] of Object.entries(req.headers)) {
      if (value != null) headers.set(key, Array.isArray(value) ? value.join(', ') : value);
    }
    const method = req.method || 'GET';
    const body = ['GET','HEAD'].includes(method) ? undefined : typeof req.body === 'string' || Buffer.isBuffer(req.body) ? req.body : JSON.stringify(req.body ?? {});
    const response = await handler(new Request(url, {method, headers, body}));
    res.statusCode = response.status;
    response.headers.forEach((value, key) => res.setHeader(key, value));
    res.end(await response.text());
  } catch (err) {
    console.error('API adapter error:', err?.name);
    res.status(500).json({error:'Layanan penyimpanan belum tersedia.'});
  }
}
