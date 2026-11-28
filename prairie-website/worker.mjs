const pages = new Set(["about", "athabasca", "barrhead", "beaumont", "camrose", "commercial", "contact", "drayton-valley", "edmonton", "exterior-washing", "faq", "fort-saskatchewan", "gutter-cleaning", "index", "leduc", "red-deer", "residential", "service-areas", "services", "sherwood-park", "smoky-lake", "spruce-grove", "st-albert", "vegreville", "westlock", "wetaskiwin", "window-cleaning"]);
export default { async fetch(request, env) {
  const url = new URL(request.url);
  const path = url.pathname;
  if (path.startsWith('/api/')) return new Response('Not found', {status:404});
  if (request.method !== 'GET' && request.method !== 'HEAD') return env.ASSETS.fetch(request);
  const match = /^\/([a-z0-9-]+)(\.html|\/)?$/.exec(path);
  if (match && pages.has(match[1])) {
    const clean = match[1] === 'index' ? '/' : '/' + match[1];
    if (path !== clean) { url.pathname = clean; return Response.redirect(url, 301); }
    url.pathname = '/' + match[1] + '.html';
    return env.ASSETS.fetch(new Request(url, request));
  }
  if (path === '/') { url.pathname = '/index.html'; return env.ASSETS.fetch(new Request(url, request)); }
  return env.ASSETS.fetch(request);
}};
