// Meneruskan indeks episode resmi Pepper&Carrot, disimpan di cache 1 jam.
const API = 'https://www.peppercarrot.com/0_sources/episodes.json';

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname !== '/api/episodes') return env.ASSETS.fetch(request);
    try {
      const res = await fetch(API, { cf: { cacheTtl: 3600, cacheEverything: true } });
      if (!res.ok) throw new Error(`API membalas ${res.status}`);
      return Response.json(await res.json(), { headers: { 'Cache-Control': 'public, max-age=3600' } });
    } catch (e) {
      console.error(e);
      return Response.json({ error: 'Sumber komik tidak bisa dihubungi' }, { status: 502 });
    }
  },
};
