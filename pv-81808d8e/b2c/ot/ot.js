/* 옷장: 같은 화면을 새로 열지 않고 갈아입힌다. window.OT = {list, now, set(id)} */
(function () {
  var P = window.OTP, H = document.documentElement, now = 'now', FONT = { ml: "'OT ML'", ms: "'OT MS'", mb: "'OT MB'", w: "'OT W'", s: "'Dear Serif'", p: 'Pretendard' }, ran = 0, ART = {}, ob = null, obs = null;
  var KEY = 'dear.beta68.ot', ids = P.names.map(function (x) { return x[0]; });
  function el(id) { var e = document.getElementById(id); if (!e) { e = document.createElement('style'); e.id = id; } document.head.appendChild(e); return e; }
  /* 바탕의 색 다듬기(V80)가 옷 규칙을 다시 고치지 않게 표시한다 */
  function mark(e) { try { if (typeof V80 === 'undefined' || !V80.done || !e.sheet) return; (function w(rs) { [].forEach.call(rs, function (r) { V80.done.add(r); if (r.cssRules) w(r.cssRules); }); })(e.sheet.cssRules); } catch (x) { } }
  function put(id, css) { var e = el(id); if (e._c !== css) { e._c = css; e.textContent = css; } mark(e); }
  /* 첫 화면과 겹쳐 뜨는 창: 직접 칠해진 색에 이름을 달아 둔다. 이름이 정해지지 않으면 원래 색 그대로다 */
  var RAW = {}, PR = [['background-color', 'b'], ['background-image', 'b'], ['color', 't'], ['fill', 't'], ['border-top-color', 'l'], ['border-right-color', 'l'], ['border-bottom-color', 'l'], ['border-left-color', 'l'], ['outline-color', 'l']], seenRule = new WeakSet();
  function parse(c) { var p = c.match(/[\d.]+/g).map(Number); return { r: p[0], g: p[1], b: p[2], a: p[3] == null ? 1 : p[3] }; }
  function kind(role, c) {
    var mx = Math.max(c.r, c.g, c.b) / 255, mn = Math.min(c.r, c.g, c.b) / 255, l = (mx + mn) / 2, d = mx - mn, h = 0, s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1) + 1e-6);
    if (d) { h = mx === c.r / 255 ? ((c.g - c.b) / 255 / d) % 6 : mx === c.g / 255 ? (c.b - c.r) / 255 / d + 2 : (c.r - c.g) / 255 / d + 4; h = (h * 60 + 360) % 360; }
    var gold = d > .07 && h > 22 && h < 62, red = d > .15 && (h < 18 || h > 345);
    if (c.a < .5) return '';
    if (role === 't') return l > .8 ? '' : red ? 'red' : gold ? (l < .5 ? 'acct' : '') : l < .24 ? 'ink' : l < .62 ? 'sub' : '';
    if (role === 'l') return l > .72 ? 'line' : l > .5 ? 'line2' : gold ? 'acct' : 'bt';
    return red && l > .85 ? 'redb' : l > .985 ? 'surf' : l > .8 ? 'soft' : '';
  }
  function name(sheet) {
    (function w(rs) {
      [].forEach.call(rs, function (r) {
        if (seenRule.has(r)) return; seenRule.add(r);
        if (r.style) PR.forEach(function (p) {
          var v = r.style.getPropertyValue(p[0]); if (!v) return; var n = v;
          if (/rgb/.test(v) && v.indexOf('var(--x-') < 0) n = v.replace(/rgba?\([^()]*\)/g, function (m) { var c = parse(m), k = kind(p[1], c); if (!k) return m; var id = 'x-' + p[1] + '-' + [c.r, c.g, c.b].join('-'); RAW[id] = k; return 'var(--' + id + ',' + m + ')'; });
          else if (p[1] === 't' && /^var\(--(brand2?|navy2?|green|tint|teal67|nav67|pine68|deep68)\)$/.test(v.trim())) n = 'var(--ot-bt,' + v.trim() + ')';
          else if (p[1] === 'b' && /^(white|#fff)$/i.test(v.trim())) { RAW['x-b-255-255-255'] = 'surf'; n = 'var(--x-b-255-255-255,#fff)'; }
          if (n !== v) try { r.style.setProperty(p[0], n, r.style.getPropertyPriority(p[0])); } catch (e) { }
        });
        if (r.cssRules) w(r.cssRules);
      });
    })(sheet.cssRules);
  }
  function nameAll() { [].forEach.call(document.styleSheets, function (s) { var i = s.ownerNode && s.ownerNode.id || ''; if (/^(ot-|css856|css8511|css8512)/.test(i)) return; try { name(s); } catch (e) { } }); }
  function tokens(id) {
    var t = P.tok[id], o = ':root[data-ot]{', k; if (!t) return '';
    for (k in t) if (k[0] === 'h' && k.length === 2) o += '--' + (k === 'hf' ? 'hf:' + FONT[t[k]] : k + ':' + t[k]) + ';'; else if (k !== 'nav' && k !== 'k') o += '--o-' + k + ':' + t[k] + ';';
    var dk = t.k === '1';
    o += '--o-lp:var(--o-prit);--o-ln:var(--o-r1);--o-hl:var(--o-r1);--o-opa:' + (dk ? 'var(--o-onpri)' : '#fff0cf') + ';--o-onpri2:' + (dk ? 'var(--o-onpri)' : '#e8ebf2') + ';--o-envt:var(--o-ink);--o-red:' + (dk ? '#ffb1a1' : '#a3260f') + ';--o-redb:' + (dk ? '#42201a' : '#fbe9e5') + ';--o-surf:var(--o-card);--o-bt:var(--o-prit);';
    /* 첫 화면과 겹쳐 뜨는 창의 이름들 */
    o += '--ot-bt:var(--o-prit);' + Object.keys(RAW).map(function (x) { return '--' + x + ':var(--o-' + RAW[x] + ');'; }).join('') + '}';
    var v = { bg: 'desk', surface: 'surf', ink: 'ink', muted: 'sub', line: 'line', line2: 'line2', brand: 'btn', brand2: 'btn', 'brand-s': 'soft', mark: 'acc', 'mark-t': 'acct', soft: 'soft', navy: 'btn', navy2: 'btn', 'navy-s': 'soft', gold: 'acct', 'gold-t': 'acct', 'gold-s': 'soft', 'gold-b': 'line2', green: 'btn', 'green-s': 'soft', tint: 'btn', chk: 'acct', 'chk-s': 'soft', warn: 'red', 'warn-s': 'redb', amber: 'acct', amb: 'acct', teal67: 'btn', mint67: 'line2', nav67: 'btn', ink68: 'prit', pine68: 'btn', muted68: 'sub', deep68: 'btn', sea68: 'soft', line68: 'line', w842: 'surf', n842: 'ink', l842: 'line2', p843: 'soft', b842: 'acct', i842: 'soft', s842: dk ? 'btn' : 'soft', h843: 'line', k842: 'line2', card: 'surf', ink2: 'sub', sub: 'sub' };
    if (id === 'o3' || id === 'o5' || id === 'w2' || id === 't92') v.bg = 'paper';
    return o + ':root:root:root[data-ot],:root:root:root[data-ot] body,:root:root:root[data-ot] body.sk856{' + Object.keys(v).map(function (x) { return '--' + x + ':var(--o-' + v[x] + ')!important;'; }).join('') + '}';
  }
  /* 표지와 마무리 그림: 상담 화면이 그려질 때마다 그 자리에 넣는다. 읽어 주는 글은 없다 */
  function dress() {
    var r = document.getElementById('tb856'); if (!r) return; var a = P.art && P.art[now] || {}, c = r.querySelector('.k-cv'), e = r.querySelector('.k-env'), d = r.querySelector('.k-dk');
    [[c, 'cv'], [e, 'end'], [d, 'dk']].forEach(function (x) { if (!x[0]) return; var o = x[0].querySelector(':scope>.ot-a'); if (o && o.dataset.o === now) return; if (o) o.remove(); if (!a[x[1]]) return; o = document.createElement('div'); o.className = 'ot-a ot-' + x[1]; o.dataset.o = now; o.setAttribute('aria-hidden', 'true'); o.innerHTML = a[x[1]]; x[0].insertBefore(o, x[0].firstChild); });
    var p = r.querySelector('.k-pp'); if (p && p !== ob) { if (obs) obs.disconnect(); ob = p; obs = new MutationObserver(dress); obs.observe(p, { childList: true }); }
  }
  new MutationObserver(function () { var r = document.getElementById('tb856'); if (r && (!ob || !r.contains(ob))) dress(); }).observe(document.body, { childList: true });
  function set(id, quiet) {
    if (id !== 'now' && ids.indexOf(id) < 0) id = ids[0]; now = OT.now = id; var t = P.tok[id];
    if (id === 'now') { H.removeAttribute('data-ot'); H.removeAttribute('data-nav'); H.removeAttribute('data-otk'); put('ot-tok', ''); put('ot-css', ''); }
    else { nameAll(); H.dataset.ot = id; H.dataset.nav = t.nav; H.dataset.otk = t.k; put('ot-tok', tokens(id)); put('ot-css', P.css[''] + (P.css[id] || '')); }
    if (!quiet) try { localStorage.setItem(KEY, id); } catch (e) { }
    /* 갈아입는 동안 색이 천천히 번지지 않게 */ var q = document.createElement('style'); q.textContent = '*,*::before,*::after{transition:none!important}'; document.head.appendChild(q); void document.body.offsetHeight; setTimeout(function () { q.remove(); }, 60);
    /* 바탕은 흐린 글에 색을 한 번 박아 두고 다시 보지 않는다. 갈아입으면 그 색을 지우고 새 바탕에서 다시 재게 한다 */ document.querySelectorAll('[data-g80]').forEach(function (e) { e.style.removeProperty('color'); delete e.dataset.g80; }); try { if (typeof g80 === 'function') setTimeout(g80, 80); } catch (e) { }
    dress(); window.dispatchEvent(new Event('resize')); document.dispatchEvent(new CustomEvent('ot-set', { detail: id })); return id;
  }
  var OT = window.OT = { list: P.names, now: 'now', set: set }, first = window.OT0;
  if (!first) try { first = localStorage.getItem(KEY); } catch (e) { }
  set(first || ids[0]); document.dispatchEvent(new Event('ot-ready'));
  /* 종이로 뽑을 때는 어느 옷이든 바탕의 흰 종이로 뽑는다 */
  var back = ''; addEventListener('beforeprint', function () { if (now !== 'now') { back = now; set('now', 1); } }); addEventListener('afterprint', function () { if (back) { set(back, 1); back = ''; } });
  /* 바탕이 늦게 더하는 스타일에도 이름을 단다 */
  setTimeout(function () { if (now !== 'now') set(now, 1); }, 2600);
})();
