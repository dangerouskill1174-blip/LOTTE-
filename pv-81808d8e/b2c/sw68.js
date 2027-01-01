/* 디어 상담 데스크 · 끊겨도 쓰기 (시연판 beta68.html 전용)
   - 앱 · 현장 자료 · 그림을 태블릿에 미리 저장
   - 인터넷이 되면 언제나 새 파일 먼저 (예전 화면이 남지 않게) · 끊기면 저장해 둔 것으로
   - 같은 주소의 파일만 저장 · 서버(상담 연결 · 기록) 요청은 건드리지 않음 */
var V = 'dear68-v8.6.9';
var CORE = ['beta68.html', 'old.html', 'privacy.html', 'ot/ot.pack.js', 'ot/ot.js', 'qrcode.js', 'model.js', 'policy.json', 'words.json', 'switch.json',
  'sites/SD/pack.json', 'sites/SD/basic.json', 'sites/SD/gallery.json', 'sites/SD/units.json', 'sites/SD/types.json', 'sites/SD/tour.json', 'sites/SD/pay.json',
  'sites/SD/options.json', 'sites/SD/layout.json', 'sites/SD/location.json', 'sites/SD/compare.json', 'sites/SD/policy.json', 'sites/SD/scripts.json', 'sites/SD/scenario.json',
  'sites/GY/strategy.json', 'sites/GY/pack.json', 'sites/GY/basic.json', 'sites/GY/gallery.json', 'sites/GY/units.json', 'sites/GY/types.json', 'sites/GY/pay.json', 'sites/GY/options.json', 'sites/GY/notice.json'];
var T856 = ["t856/bar.webp", "t856/bark.webp", "t856/comma.webp", "t856/desk.webp", "t856/homeL_113A.webp", "t856/homeL_113B.webp", "t856/homeL_121.webp", "t856/homeL_84A.webp", "t856/homeL_84B.webp", "t856/homeL_84C.webp", "t856/homeL_84D.webp", "t856/homeL_84E.webp", "t856/homeL_84F.webp", "t856/home_113A.webp", "t856/home_113B.webp", "t856/home_121.webp", "t856/home_84A.webp", "t856/home_84B.webp", "t856/home_84C.webp", "t856/home_84D.webp", "t856/home_84E.webp", "t856/home_84F.webp", "t856/light.webp", "t856/seal.webp", "t856/tw_baseE.webp", "t856/tw_baseW.webp", "t856/tw_brassE.webp", "t856/tw_brassW.webp", "t856/tw_idE.png", "t856/tw_idW.png", "t856/w8.woff2", "ot/f/mb.woff2", "ot/f/ml.woff2", "ot/f/ms.woff2", "ot/f/w.woff2", "ot/g/brush.webp", "ot/g/city.webp", "ot/g/day.webp", "ot/g/drop.webp", "ot/g/drops.webp", "ot/g/dusk.webp", "ot/g/emer.webp", "ot/g/garden.webp", "ot/g/hanji.webp", "ot/g/house.webp", "ot/g/linen.webp", "ot/g/night.webp", "ot/g/roofs.webp", "ot/g/sang.webp", "ot/g/snail.webp", "ot/g/snail_g.webp", "ot/g/snail_q1.webp", "ot/g/snail_s.webp", "ot/g/stroke.webp", "ot/g/tube.webp", "ot/g/tubeway.webp", "ot/g/wall.webp", "ot/g/white3.webp", "ot/g/wood.webp", "ot/p/bd.jpg", "ot/p/bl.jpg", "ot/p/o1.jpg", "ot/p/o3.jpg", "ot/p/o4.jpg", "ot/p/t91.jpg", "ot/p/t93.jpg", "ot/p/tg.jpg", "ot/p/tl1.jpg", "ot/p/tl2.jpg", "ot/p/tl3.jpg", "ot/p/w1.jpg", "ot/p/w2.jpg", "ot/p/w4.jpg", "ot/p/w5.jpg"];
var PICS = T856.concat(['g/model-meast.jpg', 'g/model-mnorth.jpg', 'g/model-msouth.jpg', 'g/model-mwest.jpg']).concat(
  ['aerial', 'day', 'fp-113A', 'fp-113B', 'fp-121', 'fp-84A', 'fp-84B', 'fp-84C', 'fp-84D', 'fp-84E', 'fp-84F', 'gg-acct', 'gg-docs', 'gg-head', 'gg-opt', 'gg-pay', 'gg-price',
    'gs-site', 'hero', 'landscape', 'living', 'lounge', 'map14', 'map5', 'model-m101', 'model-m103', 'model-m104', 'model-m107e', 'model-meast', 'model-mnorth', 'model-msouth',
    'model-mwest', 'pool', 'site52', 'siteplan'].map(function (n) { return '../assets/g/' + n + '.jpg'; }));
/* v8.2.2: 상담에서 실제로 쓰는 글꼴 조각(약 1.1MB)도 미리 저장 · 처음부터 인터넷이 끊겨도 글씨가 그대로 */
var FONTS = ["fonts/pd/Pretendard-Bold.subset.39.woff2", "fonts/pd/Pretendard-Bold.subset.71.woff2", "fonts/pd/Pretendard-Medium.subset.58.woff2", "fonts/pd/Pretendard-Medium.subset.71.woff2", "fonts/pd/Pretendard-Medium.subset.72.woff2", "fonts/pd/Pretendard-Medium.subset.75.woff2", "fonts/pd/Pretendard-Medium.subset.76.woff2", "fonts/pd/Pretendard-Medium.subset.77.woff2", "fonts/pd/Pretendard-Medium.subset.79.woff2", "fonts/pd/Pretendard-Medium.subset.80.woff2", "fonts/pd/Pretendard-Medium.subset.81.woff2", "fonts/pd/Pretendard-Medium.subset.82.woff2", "fonts/pd/Pretendard-Medium.subset.83.woff2", "fonts/pd/Pretendard-Regular.subset.37.woff2", "fonts/pd/Pretendard-Regular.subset.72.woff2", "fonts/pd/Pretendard-Regular.subset.74.woff2", "fonts/pd/Pretendard-Regular.subset.75.woff2", "fonts/pd/Pretendard-SemiBold.subset.76.woff2", "fonts/pd/Pretendard-SemiBold.subset.78.woff2", "fonts/pd/Pretendard-SemiBold.subset.82.woff2", "fonts/pd/Pretendard-Bold.subset.0.woff2", "fonts/pd/Pretendard-Bold.subset.19.woff2", "fonts/pd/Pretendard-Bold.subset.70.woff2", "fonts/pd/Pretendard-Bold.subset.75.woff2", "fonts/pd/Pretendard-Bold.subset.76.woff2", "fonts/pd/Pretendard-Bold.subset.77.woff2", "fonts/pd/Pretendard-Bold.subset.78.woff2", "fonts/pd/Pretendard-Bold.subset.79.woff2", "fonts/pd/Pretendard-Bold.subset.80.woff2", "fonts/pd/Pretendard-Bold.subset.81.woff2", "fonts/pd/Pretendard-Bold.subset.82.woff2", "fonts/pd/Pretendard-Bold.subset.83.woff2", "fonts/pd/Pretendard-Bold.subset.84.woff2", "fonts/pd/Pretendard-Bold.subset.85.woff2", "fonts/pd/Pretendard-Bold.subset.86.woff2", "fonts/pd/Pretendard-Bold.subset.87.woff2", "fonts/pd/Pretendard-Bold.subset.88.woff2", "fonts/pd/Pretendard-Bold.subset.89.woff2", "fonts/pd/Pretendard-Bold.subset.90.woff2", "fonts/pd/Pretendard-Bold.subset.91.woff2", "fonts/pd/Pretendard-Medium.subset.78.woff2", "fonts/pd/Pretendard-Medium.subset.84.woff2", "fonts/pd/Pretendard-Medium.subset.85.woff2", "fonts/pd/Pretendard-Medium.subset.86.woff2", "fonts/pd/Pretendard-Medium.subset.87.woff2", "fonts/pd/Pretendard-Medium.subset.88.woff2", "fonts/pd/Pretendard-Medium.subset.89.woff2", "fonts/pd/Pretendard-Medium.subset.90.woff2", "fonts/pd/Pretendard-Medium.subset.91.woff2", "fonts/pd/Pretendard-Regular.subset.13.woff2", "fonts/pd/Pretendard-Regular.subset.19.woff2", "fonts/pd/Pretendard-Regular.subset.71.woff2", "fonts/pd/Pretendard-Regular.subset.76.woff2", "fonts/pd/Pretendard-Regular.subset.77.woff2", "fonts/pd/Pretendard-Regular.subset.78.woff2", "fonts/pd/Pretendard-Regular.subset.79.woff2", "fonts/pd/Pretendard-Regular.subset.80.woff2", "fonts/pd/Pretendard-Regular.subset.81.woff2", "fonts/pd/Pretendard-Regular.subset.82.woff2", "fonts/pd/Pretendard-Regular.subset.83.woff2", "fonts/pd/Pretendard-Regular.subset.84.woff2", "fonts/pd/Pretendard-Regular.subset.85.woff2", "fonts/pd/Pretendard-Regular.subset.86.woff2", "fonts/pd/Pretendard-Regular.subset.87.woff2", "fonts/pd/Pretendard-Regular.subset.88.woff2", "fonts/pd/Pretendard-Regular.subset.89.woff2", "fonts/pd/Pretendard-Regular.subset.90.woff2", "fonts/pd/Pretendard-Regular.subset.91.woff2", "fonts/pd/Pretendard-SemiBold.subset.84.woff2", "fonts/pd/Pretendard-SemiBold.subset.85.woff2", "fonts/pd/Pretendard-SemiBold.subset.86.woff2", "fonts/pd/Pretendard-SemiBold.subset.87.woff2", "fonts/pd/Pretendard-SemiBold.subset.88.woff2", "fonts/pd/Pretendard-SemiBold.subset.89.woff2", "fonts/pd/Pretendard-SemiBold.subset.90.woff2", "fonts/pd/Pretendard-SemiBold.subset.91.woff2", "fonts/serif/NotoSerifKR-600-ks.woff2", "fonts/pretendard.css"];
/* v8.6.9: 꼭 필요한 파일(CORE)이 새 칸에 다 담긴 것을 본 뒤에만 새 판을 켠다. 하나라도 없으면 켜지 않고 앞 판을 그대로 쓰며, 다음에 열 때 이어서 받는다.
   앞 판의 칸은 그림과 글꼴까지 모두 담기고, 새 화면과 예전 화면의 저장 담당이 둘 다 이 판이 된 뒤에만 지운다(예전 화면이 끊긴 채 열리지 않는 때가 없게) */
var ALL = CORE.concat(PICS, FONTS), NEED = CORE.filter(function (u) { return u !== 'switch.json'; });
function fill(c, l) { return Promise.all(l.map(function (u) { return put(c, u); })); }
function miss(c, l) { return Promise.all(l.map(function (u) { return c.match(u); })).then(function (a) { return a.filter(function (m) { return !m; }).length; }); }
function sweep(c) { return miss(c, NEED.concat(PICS, FONTS)).then(function (n) { return n ? 0 : caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k.indexOf(V.split('-')[0] + '-') === 0 && k !== V; }).map(function (k) { return caches.delete(k); })); }); }); }
function put(c, u) { return c.match(u).then(function (m) { return m || fetch(u, { cache: 'no-cache' }).then(function (r) { if (r.ok) return c.put(u, r); }); }).catch(function () { }); }
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(V).then(function (c) { return fill(c, ALL).then(function () { return fill(c, CORE); }).then(function () { return miss(c, NEED); }); }).then(function (n) { if (n) throw new Error('CORE ' + n); return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(self.clients.claim());
});
function netFirst(req) {
  return caches.open(V).then(function (c) {
    var key = req.url.split('#')[0].split('?')[0];
    var net = fetch(req, { cache: 'no-cache' }).then(function (r) { if (r && r.ok) c.put(key, r.clone()); return r; });
    var slow = new Promise(function (res) { setTimeout(function () { c.match(key).then(function (m) { if (m) res(m); }); }, 6000); });
    return Promise.race([net, slow]).catch(function () { return c.match(key).then(function (m) { return m || caches.match(key).then(function (o) { return o || Response.error(); }); }); });
  });
}
function cacheFirst(req) {
  return caches.open(V).then(function (c) {
    return c.match(req, { ignoreSearch: true }).then(function (m) {
      return m || fetch(req).then(function (r) { if (r && r.ok) c.put(req.url.split('?')[0], r.clone()); return r; }).catch(function () { return caches.match(req, { ignoreSearch: true }).then(function (o) { return o || Response.error(); }); });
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
  if (e.data && e.data.q === 'sweep') { e.waitUntil(caches.open(V).then(function (c) { return fill(c, ALL).then(function () { return sweep(c); }); })); return; } /* 새 화면과 예전 화면의 저장 담당이 모두 이 판이 되면 화면이 알려 준다 */
  if (!e.data || e.data.q !== 'count') return;
  caches.open(V).then(function (c) { return c.keys(); }).then(function (ks) { e.source && e.source.postMessage({ q: 'count', n: ks.length, all: CORE.length + PICS.length, v: V }); });
  e.waitUntil(caches.open(V).then(function (c) { return miss(c, ALL).then(function (n) { return n ? fill(c, ALL) : 0; }); }));
});
