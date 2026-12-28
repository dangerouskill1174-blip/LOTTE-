/* 디어 상담 데스크 · 끊겨도 쓰기 (시연판 beta68.html 전용)
   - 앱 · 현장 자료 · 그림을 태블릿에 미리 저장
   - 인터넷이 되면 언제나 새 파일 먼저 (예전 화면이 남지 않게) · 끊기면 저장해 둔 것으로
   - 같은 주소의 파일만 저장 · 서버(상담 연결 · 기록) 요청은 건드리지 않음 */
var V = 'dear68-v8.5.2c';
var CORE = ['beta68.html', 'privacy.html', 'qrcode.js', 'model.js', 'policy.json', 'words.json',
  'sites/SD/pack.json', 'sites/SD/basic.json', 'sites/SD/gallery.json', 'sites/SD/units.json', 'sites/SD/types.json', 'sites/SD/tour.json', 'sites/SD/pay.json',
  'sites/SD/options.json', 'sites/SD/layout.json', 'sites/SD/location.json', 'sites/SD/compare.json', 'sites/SD/policy.json', 'sites/SD/scripts.json', 'sites/SD/scenario.json',
  'sites/GY/strategy.json', 'sites/GY/pack.json', 'sites/GY/basic.json', 'sites/GY/gallery.json', 'sites/GY/units.json', 'sites/GY/types.json', 'sites/GY/pay.json', 'sites/GY/options.json', 'sites/GY/notice.json'];
var PICS = ['g/model-meast.jpg', 'g/model-mnorth.jpg', 'g/model-msouth.jpg', 'g/model-mwest.jpg'].concat(
  ['aerial', 'day', 'fp-113A', 'fp-113B', 'fp-121', 'fp-84A', 'fp-84B', 'fp-84C', 'fp-84D', 'fp-84E', 'fp-84F', 'gg-acct', 'gg-docs', 'gg-head', 'gg-opt', 'gg-pay', 'gg-price',
    'gs-site', 'hero', 'landscape', 'living', 'lounge', 'map14', 'map5', 'model-m101', 'model-m103', 'model-m104', 'model-m107e', 'model-meast', 'model-mnorth', 'model-msouth',
    'model-mwest', 'pool', 'site52', 'siteplan'].map(function (n) { return '../assets/g/' + n + '.jpg'; }));
/* v8.2.2: 상담에서 실제로 쓰는 글꼴 조각(약 1.1MB)도 미리 저장 · 처음부터 인터넷이 끊겨도 글씨가 그대로 */
var FONTS = ["fonts/pd/Pretendard-Bold.subset.0.woff2", "fonts/pd/Pretendard-Bold.subset.19.woff2", "fonts/pd/Pretendard-Bold.subset.70.woff2", "fonts/pd/Pretendard-Bold.subset.75.woff2", "fonts/pd/Pretendard-Bold.subset.76.woff2", "fonts/pd/Pretendard-Bold.subset.77.woff2", "fonts/pd/Pretendard-Bold.subset.78.woff2", "fonts/pd/Pretendard-Bold.subset.79.woff2", "fonts/pd/Pretendard-Bold.subset.80.woff2", "fonts/pd/Pretendard-Bold.subset.81.woff2", "fonts/pd/Pretendard-Bold.subset.82.woff2", "fonts/pd/Pretendard-Bold.subset.83.woff2", "fonts/pd/Pretendard-Bold.subset.84.woff2", "fonts/pd/Pretendard-Bold.subset.85.woff2", "fonts/pd/Pretendard-Bold.subset.86.woff2", "fonts/pd/Pretendard-Bold.subset.87.woff2", "fonts/pd/Pretendard-Bold.subset.88.woff2", "fonts/pd/Pretendard-Bold.subset.89.woff2", "fonts/pd/Pretendard-Bold.subset.90.woff2", "fonts/pd/Pretendard-Bold.subset.91.woff2", "fonts/pd/Pretendard-Medium.subset.78.woff2", "fonts/pd/Pretendard-Medium.subset.84.woff2", "fonts/pd/Pretendard-Medium.subset.85.woff2", "fonts/pd/Pretendard-Medium.subset.86.woff2", "fonts/pd/Pretendard-Medium.subset.87.woff2", "fonts/pd/Pretendard-Medium.subset.88.woff2", "fonts/pd/Pretendard-Medium.subset.89.woff2", "fonts/pd/Pretendard-Medium.subset.90.woff2", "fonts/pd/Pretendard-Medium.subset.91.woff2", "fonts/pd/Pretendard-Regular.subset.13.woff2", "fonts/pd/Pretendard-Regular.subset.19.woff2", "fonts/pd/Pretendard-Regular.subset.71.woff2", "fonts/pd/Pretendard-Regular.subset.76.woff2", "fonts/pd/Pretendard-Regular.subset.77.woff2", "fonts/pd/Pretendard-Regular.subset.78.woff2", "fonts/pd/Pretendard-Regular.subset.79.woff2", "fonts/pd/Pretendard-Regular.subset.80.woff2", "fonts/pd/Pretendard-Regular.subset.81.woff2", "fonts/pd/Pretendard-Regular.subset.82.woff2", "fonts/pd/Pretendard-Regular.subset.83.woff2", "fonts/pd/Pretendard-Regular.subset.84.woff2", "fonts/pd/Pretendard-Regular.subset.85.woff2", "fonts/pd/Pretendard-Regular.subset.86.woff2", "fonts/pd/Pretendard-Regular.subset.87.woff2", "fonts/pd/Pretendard-Regular.subset.88.woff2", "fonts/pd/Pretendard-Regular.subset.89.woff2", "fonts/pd/Pretendard-Regular.subset.90.woff2", "fonts/pd/Pretendard-Regular.subset.91.woff2", "fonts/pd/Pretendard-SemiBold.subset.84.woff2", "fonts/pd/Pretendard-SemiBold.subset.85.woff2", "fonts/pd/Pretendard-SemiBold.subset.86.woff2", "fonts/pd/Pretendard-SemiBold.subset.87.woff2", "fonts/pd/Pretendard-SemiBold.subset.88.woff2", "fonts/pd/Pretendard-SemiBold.subset.89.woff2", "fonts/pd/Pretendard-SemiBold.subset.90.woff2", "fonts/pd/Pretendard-SemiBold.subset.91.woff2", "fonts/serif/NotoSerifKR-600-ks.woff2", "fonts/pretendard.css"];
function put(c, u) { return fetch(u, { cache: 'no-cache' }).then(function (r) { if (r.ok) return c.put(u, r); }).catch(function () { }); }
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(V).then(function (c) { return Promise.all(CORE.concat(PICS, FONTS).map(function (u) { return put(c, u); })); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k.indexOf('dear68-') === 0 && k !== V; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
function netFirst(req) {
  return caches.open(V).then(function (c) {
    var key = req.url.split('#')[0].split('?')[0];
    var net = fetch(req, { cache: 'no-cache' }).then(function (r) { if (r && r.ok) c.put(key, r.clone()); return r; });
    var slow = new Promise(function (res) { setTimeout(function () { c.match(key).then(function (m) { if (m) res(m); }); }, 6000); });
    return Promise.race([net, slow]).catch(function () { return c.match(key).then(function (m) { return m || Response.error(); }); });
  });
}
function cacheFirst(req) {
  return caches.open(V).then(function (c) {
    return c.match(req, { ignoreSearch: true }).then(function (m) {
      return m || fetch(req).then(function (r) { if (r && r.ok) c.put(req.url.split('?')[0], r.clone()); return r; });
    });
  });
}
self.addEventListener('fetch', function (e) {
  var r = e.request; if (r.method !== 'GET') return;
  var u = new URL(r.url); if (u.origin !== location.origin) return;
  if (/\.(jpe?g|png|webp|svg|woff2|css)$/i.test(u.pathname)) { e.respondWith(cacheFirst(r)); return; }
  if (r.mode === 'navigate' || /\.(html|js|json)$/i.test(u.pathname)) { e.respondWith(netFirst(r)); return; }
});
self.addEventListener('message', function (e) {
  if (!e.data || e.data.q !== 'count') return;
  caches.open(V).then(function (c) { return c.keys(); }).then(function (ks) { e.source && e.source.postMessage({ q: 'count', n: ks.length, all: CORE.length + PICS.length, v: V }); });
});
