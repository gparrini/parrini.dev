/*! parrini-loader · tela preta de abertura do Parrini Dev.
 * As letras de PARRINI DEV orbitam o GIF, se encaixam formando a logo,
 * o GIF cai em cima dela e a cortina sobe revelando o site.
 *
 * No <head> (antes de qualquer CSS do site):
 *   <style>html.plk-on{overflow:hidden;background:#0d0d0d}#plk{display:none}html.plk-on #plk{display:block;position:fixed;inset:0;z-index:2147483000;background:#0d0d0d}html.plk-on body *{animation-play-state:paused!important}</style>
 *   <script>(function(d,h){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;h.classList.add('plk-on');setTimeout(function(){if(!window.__plk){h.classList.remove('plk-on');d.dispatchEvent(new Event('plk:done'))}},4000)})(document,document.documentElement)</script>
 * Primeira coisa do <body>:
 *   <div id="plk" data-gif="Giuseppe.gif" aria-hidden="true"></div>
 * E no fim: <script src="loader.js" defer></script>
 * Ao terminar dispara o evento `plk:done` no document.
 */
(function () {
  'use strict';
  var d = document, h = d.documentElement;
  var root = d.getElementById('plk');
  if (!root || !h.classList.contains('plk-on')) return;
  if (!('animate' in Element.prototype)) { done(); return; }
  window.__plk = true;

  var P = {"icon": ["M11.92 17.79H10.22L8.02 15.54L10.22 13.29H11.92L9.71 15.54Z", "M13.09 19.46 15.59 10.54H16.9L14.4 19.46Z", "M18.07 17.79 20.28 15.54 18.07 13.29H19.78L21.98 15.54L19.78 17.79Z"], "txt": ["M46.08 12.82Q46.08 13.73 45.67 14.43Q45.25 15.13 44.5 15.51Q43.74 15.89 42.75 15.89H41.04Q40.97 15.89 40.97 15.96V19.33Q40.97 19.4 40.92 19.45Q40.87 19.5 40.8 19.5H38.81Q38.74 19.5 38.69 19.45Q38.64 19.4 38.64 19.33V9.87Q38.64 9.8 38.69 9.75Q38.74 9.7 38.81 9.7H42.86Q43.81 9.7 44.55 10.09Q45.28 10.48 45.68 11.19Q46.08 11.9 46.08 12.82ZM43.77 12.88Q43.77 12.35 43.41 12.02Q43.05 11.69 42.48 11.69H41.04Q40.97 11.69 40.97 11.76V13.97Q40.97 14.04 41.04 14.04H42.48Q43.05 14.04 43.41 13.72Q43.77 13.4 43.77 12.88Z", "M53.54 19.36 53.18 18.11Q53.15 18.06 53.11 18.06H49.91Q49.87 18.06 49.84 18.11L49.48 19.36Q49.44 19.5 49.28 19.5H47.14Q47.06 19.5 47.02 19.45Q46.97 19.4 47 19.3L50 9.84Q50.04 9.7 50.18 9.7H52.83Q52.97 9.7 53.01 9.84L56.02 19.3Q56.03 19.33 56.03 19.37Q56.03 19.5 55.88 19.5H53.74Q53.58 19.5 53.54 19.36ZM50.46 16.27H52.55Q52.63 16.27 52.6 16.18L51.54 12.58Q51.52 12.53 51.5 12.54Q51.47 12.54 51.45 12.58L50.4 16.18Q50.39 16.27 50.46 16.27Z", "M62.39 19.37 60.74 15.65Q60.71 15.59 60.65 15.59H59.73Q59.66 15.59 59.66 15.66V19.33Q59.66 19.4 59.61 19.45Q59.56 19.5 59.49 19.5H57.5Q57.43 19.5 57.38 19.45Q57.33 19.4 57.33 19.33V9.87Q57.33 9.8 57.38 9.75Q57.43 9.7 57.5 9.7H61.66Q62.58 9.7 63.28 10.08Q63.98 10.46 64.37 11.15Q64.75 11.84 64.75 12.74Q64.75 13.68 64.29 14.36Q63.83 15.05 63 15.36Q62.93 15.38 62.96 15.45L64.81 19.3Q64.84 19.36 64.84 19.39Q64.84 19.5 64.68 19.5H62.58Q62.44 19.5 62.39 19.37ZM59.66 11.76V13.75Q59.66 13.82 59.73 13.82H61.28Q61.8 13.82 62.12 13.53Q62.44 13.24 62.44 12.77Q62.44 12.28 62.12 11.98Q61.8 11.69 61.28 11.69H59.73Q59.66 11.69 59.66 11.76Z", "M71.26 19.37 69.61 15.65Q69.58 15.59 69.53 15.59H68.6Q68.53 15.59 68.53 15.66V19.33Q68.53 19.4 68.49 19.45Q68.44 19.5 68.37 19.5H66.38Q66.31 19.5 66.26 19.45Q66.21 19.4 66.21 19.33V9.87Q66.21 9.8 66.26 9.75Q66.31 9.7 66.38 9.7H70.54Q71.46 9.7 72.16 10.08Q72.86 10.46 73.25 11.15Q73.63 11.84 73.63 12.74Q73.63 13.68 73.17 14.36Q72.71 15.05 71.88 15.36Q71.81 15.38 71.84 15.45L73.69 19.3Q73.71 19.36 73.71 19.39Q73.71 19.5 73.56 19.5H71.46Q71.32 19.5 71.26 19.37ZM68.53 11.76V13.75Q68.53 13.82 68.6 13.82H70.16Q70.68 13.82 71 13.53Q71.32 13.24 71.32 12.77Q71.32 12.28 71 11.98Q70.68 11.69 70.16 11.69H68.6Q68.53 11.69 68.53 11.76Z", "M75.09 19.33V9.87Q75.09 9.8 75.14 9.75Q75.18 9.7 75.25 9.7H77.24Q77.31 9.7 77.36 9.75Q77.41 9.8 77.41 9.87V19.33Q77.41 19.4 77.36 19.45Q77.31 19.5 77.24 19.5H75.25Q75.18 19.5 75.14 19.45Q75.09 19.4 75.09 19.33Z", "M84.8 9.7H86.79Q86.86 9.7 86.91 9.75Q86.96 9.8 86.96 9.87V19.33Q86.96 19.4 86.91 19.45Q86.86 19.5 86.79 19.5H84.89Q84.75 19.5 84.69 19.39L81.47 14.04Q81.44 14 81.41 14.01Q81.39 14.01 81.39 14.07L81.4 19.33Q81.4 19.4 81.35 19.45Q81.3 19.5 81.23 19.5H79.24Q79.17 19.5 79.12 19.45Q79.08 19.4 79.08 19.33V9.87Q79.08 9.8 79.12 9.75Q79.17 9.7 79.24 9.7H81.16Q81.3 9.7 81.36 9.81L84.56 15.15Q84.59 15.19 84.62 15.18Q84.65 15.17 84.65 15.12L84.63 9.87Q84.63 9.8 84.68 9.75Q84.73 9.7 84.8 9.7Z", "M88.62 19.33V9.87Q88.62 9.8 88.67 9.75Q88.72 9.7 88.79 9.7H90.78Q90.85 9.7 90.9 9.75Q90.95 9.8 90.95 9.87V19.33Q90.95 19.4 90.9 19.45Q90.85 19.5 90.78 19.5H88.79Q88.72 19.5 88.67 19.45Q88.62 19.4 88.62 19.33Z"], "dev": ["M95.69 19.33V9.87Q95.69 9.8 95.74 9.75Q95.79 9.7 95.86 9.7H99.43Q100.52 9.7 101.36 10.08Q102.2 10.46 102.67 11.16Q103.13 11.86 103.13 12.77V16.43Q103.13 17.34 102.67 18.04Q102.2 18.74 101.36 19.12Q100.52 19.5 99.43 19.5H95.86Q95.79 19.5 95.74 19.45Q95.69 19.4 95.69 19.33ZM98.09 17.51H99.53Q100.09 17.51 100.44 17.11Q100.79 16.71 100.8 16.04V13.16Q100.8 12.49 100.45 12.09Q100.09 11.69 99.52 11.69H98.09Q98.02 11.69 98.02 11.76V17.44Q98.02 17.51 98.09 17.51Z", "M111.42 11.69H107.02Q106.95 11.69 106.95 11.76V13.48Q106.95 13.55 107.02 13.55H109.83Q109.9 13.55 109.95 13.6Q110 13.65 110 13.72V15.36Q110 15.43 109.95 15.48Q109.9 15.52 109.83 15.52H107.02Q106.95 15.52 106.95 15.59V17.44Q106.95 17.51 107.02 17.51H111.42Q111.49 17.51 111.53 17.56Q111.58 17.61 111.58 17.68V19.33Q111.58 19.4 111.53 19.45Q111.49 19.5 111.42 19.5H104.79Q104.72 19.5 104.68 19.45Q104.63 19.4 104.63 19.33V9.87Q104.63 9.8 104.68 9.75Q104.72 9.7 104.79 9.7H111.42Q111.49 9.7 111.53 9.75Q111.58 9.8 111.58 9.87V11.52Q111.58 11.59 111.53 11.64Q111.49 11.69 111.42 11.69Z", "M115.48 19.36 112.65 9.9 112.63 9.84Q112.63 9.7 112.79 9.7H114.93Q115.08 9.7 115.13 9.84L116.74 16.21Q116.75 16.25 116.78 16.25Q116.81 16.25 116.82 16.21L118.4 9.84Q118.44 9.7 118.6 9.7H120.7Q120.78 9.7 120.82 9.76Q120.87 9.81 120.84 9.9L117.97 19.36Q117.93 19.5 117.79 19.5H115.66Q115.52 19.5 115.48 19.36Z"]};
  var NS = 'http://www.w3.org/2000/svg';
  var VBW = 125.45, VBH = 30;
  var outExpo = 'cubic-bezier(.16,1,.3,1)';

  var CSS = [
    '#plk{overflow:hidden;cursor:pointer;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}',
    '#plk *{box-sizing:border-box}',
    '.plk__glow{position:absolute;left:50%;top:50%;width:min(900px,180vw);aspect-ratio:1;margin:calc(min(900px,180vw)/-2) 0 0 calc(min(900px,180vw)/-2);background:radial-gradient(closest-side,rgba(240,106,0,.16),rgba(240,106,0,.05) 50%,transparent 72%);pointer-events:none;opacity:0}',
    '.plk__lock{--w:min(340px,64vw);position:absolute;left:50%;top:50%;width:var(--w);height:calc(var(--w)*1.02);margin:calc(var(--w)*-.56) 0 0 calc(var(--w)/-2);isolation:isolate}',
    '.plk__stage{position:absolute;left:0;top:0;width:100%;height:calc(var(--w)*.75);z-index:2}',
    '.plk__gif,.plk__float{position:absolute;inset:0;transform-origin:50% 100%}',
    '.plk__img{position:absolute;left:0;bottom:0;width:100%;height:auto;aspect-ratio:1;image-rendering:pixelated;transform:translateX(-9.4%);opacity:1}',
    '.plk__shadow{position:absolute;left:14%;right:12%;top:calc(var(--w)*.71);height:calc(var(--w)*.08);border-radius:50%;z-index:1;background:radial-gradient(closest-side,rgba(240,106,0,.45),transparent);opacity:0}',
    '.plk__logo{position:absolute;left:5%;width:90%;top:calc(var(--w)*.80);aspect-ratio:125.45/30}',
    '.plk__pc{position:absolute;display:block;overflow:visible;will-change:transform,opacity;z-index:3}',
    '.plk__pc.is-back{z-index:1}',
    '.plk__fx{position:absolute;left:0;right:0;top:calc(var(--w)*.75);height:0;z-index:4;pointer-events:none}',
    '.plk__ring{position:absolute;left:11%;width:78%;top:calc(var(--w)*-.08);height:calc(var(--w)*.16);border:2px solid #f06a00;border-radius:50%;opacity:0}',
    '.plk__px{position:absolute;left:50%;top:0;width:calc(var(--w)*.028);height:calc(var(--w)*.028);min-width:3px;min-height:3px;background:#f06a00;opacity:0}',
    '.plk__px:nth-child(3n){background:#ff8a2a}.plk__px:nth-child(4n){background:#fff}',
    '.plk__dot{position:absolute;left:0;top:0;width:calc(var(--w)*.022);height:calc(var(--w)*.022);min-width:3px;min-height:3px;background:#f06a00;z-index:3;opacity:0}',
    '.plk__dot:nth-child(odd){background:#fff}',
    '.plk__skip{position:absolute;left:0;right:0;bottom:max(28px,env(safe-area-inset-bottom));text-align:center;font:500 11px/1 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;letter-spacing:.12em;color:#71717a;opacity:0}',
    '.plk__skip b{color:#f06a00;font-weight:700}'
  ].join('\n');

  function el(tag, cls, parent) {
    var e = d.createElement(tag);
    if (cls) e.className = cls;
    if (parent) parent.appendChild(e);
    return e;
  }
  function sel(tag, attrs, parent) {
    var e = d.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function A(node, frames, opts) { return node.animate(frames, opts); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function easeOutBack(t) { var c = 1.4, c3 = c + 1; return 1 + c3 * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); }
  function easeInOut(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

  var st = el('style'); st.textContent = CSS; d.head.appendChild(st);

  /* ---------- estrutura ---------- */
  var glow = el('div', 'plk__glow', root);
  var lock = el('div', 'plk__lock', root);
  var shadow = el('div', 'plk__shadow', lock);
  var stage = el('div', 'plk__stage', lock);
  var gif = el('div', 'plk__gif', stage);
  var flt = el('div', 'plk__float', gif);
  var img = el('img', 'plk__img', flt);
  img.alt = ''; img.width = 64; img.height = 64; img.decoding = 'async';
  img.src = root.getAttribute('data-gif') || 'Giuseppe.gif';
  var logo = el('div', 'plk__logo', lock);
  var fx = el('div', 'plk__fx', lock);
  var skip = el('div', 'plk__skip', root);
  skip.innerHTML = 'toque para <b>pular</b>';

  /* peças da logo: o ícone </> e cada letra, cada uma num <svg> próprio */
  var meas = sel('svg', { width: '0', height: '0', style: 'position:absolute;visibility:hidden' }, d.body);
  function bbox(paths) {
    var g = sel('g', {}, meas);
    paths.forEach(function (p) { sel('path', { d: p }, g); });
    var b = g.getBBox();
    return { x: b.x, y: b.y, w: b.width, h: b.height };
  }
  var pieces = [];
  function addPiece(kind, paths, fill, box) {
    var pad = .6;
    var b = box || bbox(paths);
    var vb = [b.x - pad, b.y - pad, b.w + pad * 2, b.h + pad * 2];
    var s = sel('svg', { class: 'plk__pc', viewBox: vb.join(' '), 'aria-hidden': 'true' }, logo);
    s.style.left = (vb[0] / VBW * 100) + '%';
    s.style.top = (vb[1] / VBH * 100) + '%';
    s.style.width = (vb[2] / VBW * 100) + '%';
    s.style.height = (vb[3] / VBH * 100) + '%';
    var parts = [];
    if (kind === 'icon') {
      sel('rect', { width: '30', height: '30', rx: '7', ry: '7', fill: '#2a2a38' }, s);
      var g = sel('g', { fill: '#ffffff' }, s);
      paths.forEach(function (p) {
        var e = sel('path', { d: p }, g);
        e.style.transformBox = 'fill-box'; e.style.transformOrigin = '50% 50%';
        parts.push(e);
      });
    } else {
      sel('path', { d: paths[0], fill: fill }, s);
    }
    pieces.push({ el: s, kind: kind, parts: parts, cx: (b.x + b.w / 2) / VBW, cy: (b.y + b.h / 2) / VBH, dev: fill === '#f06a00' });
  }
  addPiece('icon', P.icon, null, { x: 0, y: 0, w: 30, h: 30 });
  P.txt.forEach(function (p) { addPiece('l', [p], '#e8e8f0'); });
  P.dev.forEach(function (p) { addPiece('l', [p], '#f06a00'); });
  meas.remove();

  /* pixels soltos que também orbitam */
  // data-anim="drop" (padrão): o GIF cai em cima da logo · data-anim="orbit": letras orbitam e formam a logo
  var MODE = root.getAttribute('data-anim') === 'orbit' ? 'orbit' : 'drop';
  var dots = [];
  if (MODE === 'orbit') for (var i = 0; i < 8; i++) dots.push(el('div', 'plk__dot', logo));

  /* ---------- geometria (px, no referencial da logo) ---------- */
  var G = {};
  function measure() {
    var W = lock.offsetWidth;
    var LW = logo.offsetWidth, LH = logo.offsetHeight;
    var lx = logo.offsetLeft, ly = logo.offsetTop;
    G.W = W;
    // centro da órbita = centro do personagem, em coordenadas da logo
    G.ox = W * .5 - lx;
    G.oy = W * .24 - ly;
    G.rx = Math.min(W * .78, root.clientWidth / 2 - W * .2);
    G.ry = W * .23;
    pieces.forEach(function (p) {
      p.fx = p.cx * LW; p.fy = p.cy * LH;
    });
  }

  /* ---------- relógio ---------- */
  var n = pieces.length;
  var t0 = 0, raf = 0;
  var ORBIT_IN = 600;          // entrada das peças na órbita
  var MIN_ORBIT = 900;        // tempo mínimo orbitando
  var FORM = 700;              // duração do encaixe de cada peça
  var STAG = 45;
  var formAt = -1;             // ms em que começou o encaixe
  var loaded = d.readyState === 'complete';
  var finished = false, exiting = false;
  var TILT = -10 * Math.PI / 180, ct = Math.cos(TILT), stl = Math.sin(TILT);
  var SPEED = Math.PI * 2 / 2600;

  window.addEventListener('load', function () { loaded = true; });
  var hardCap = setTimeout(function () { loaded = true; }, 5000);

  function orbitPos(i, t, spin) {
    var a = (i / n) * Math.PI * 2 + t * SPEED * spin;
    var r = 1 + .07 * Math.sin(i * 2.1);
    var x = Math.cos(a) * G.rx * r, y = Math.sin(a) * G.ry * r;
    return { x: G.ox + x * ct - y * stl, y: G.oy + x * stl + y * ct, depth: Math.sin(a) };
  }

  function frame(now) {
    if (!t0) t0 = now;
    var t = now - t0;
    if (formAt < 0 && t > ORBIT_IN + MIN_ORBIT && loaded) { formAt = t; land(t); }

    for (var i = 0; i < n; i++) {
      var p = pieces[i];
      var o = orbitPos(i, t, 1);
      var appear = clamp((t - i * 45) / ORBIT_IN, 0, 1);
      var ap = 1 - Math.pow(1 - appear, 3);
      // escala pela profundidade: atrás menor e apagada, na frente maior
      var depthS = .78 + .34 * (o.depth + 1) / 2;
      var boost = p.kind === 'icon' ? .55 : 1.55; // letras ficam maiores na órbita para leitura
      var oS = depthS * boost;
      var k = 0;
      if (formAt >= 0) k = clamp((t - formAt - i * STAG) / FORM, 0, 1);
      var e = easeOutBack(k), ei = easeInOut(k);
      var x = (o.x - p.fx) * (1 - e);
      var y = (o.y - p.fy) * (1 - e);
      var s = (oS * ap) * (1 - ei) + 1 * ei;
      var rot = (1 - ei) * Math.sin(t / 380 + i) * 18;
      var op = (.45 + .55 * (o.depth + 1) / 2) * (1 - ei) + ei;
      p.el.style.transform = 'translate(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px) rotate(' + rot.toFixed(2) + 'deg) scale(' + s.toFixed(3) + ')';
      p.el.style.opacity = (op * ap).toFixed(3);
      var back = k < .5 && o.depth < 0;
      if (back !== p.back) { p.back = back; p.el.classList.toggle('is-back', back); }
    }

    // pixels soltos: órbita mais larga, em sentido contrário; somem no encaixe
    var fade = formAt >= 0 ? clamp(1 - (t - formAt) / 500, 0, 1) : clamp((t - 300) / 600, 0, 1);
    for (var j = 0; j < dots.length; j++) {
      var a = (j / dots.length) * Math.PI * 2 - t * SPEED * 1.6;
      var rr = 1.18 + .1 * Math.sin(j * 1.7 + t / 500);
      var dx = Math.cos(a) * G.rx * rr, dy = Math.sin(a) * G.ry * rr * 1.4;
      var X = G.ox + dx * ct - dy * stl, Y = G.oy + dx * stl + dy * ct;
      var pull = formAt >= 0 ? clamp((t - formAt) / 500, 0, 1) : 0;
      X += (G.ox - X) * pull * pull; Y += (G.oy - Y) * pull * pull;
      var dep = Math.sin(a);
      dots[j].style.transform = 'translate(' + X.toFixed(1) + 'px,' + Y.toFixed(1) + 'px) scale(' + (.7 + .5 * (dep + 1) / 2).toFixed(2) + ')';
      dots[j].style.opacity = (fade * (.35 + .65 * (dep + 1) / 2)).toFixed(3);
      dots[j].style.zIndex = dep < 0 ? 1 : 3;
    }

    if (!finished) raf = requestAnimationFrame(frame);
  }

  /* GIF: surge, flutua no centro da órbita, depois cai em cima da logo formada */
  var floatAnim;
  function intro() {
    A(glow, [{ opacity: 0, transform: 'scale(.6)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 1400, easing: outExpo, fill: 'forwards' });
    A(gif, [
      { transform: 'translateY(-14%) scale(0)', opacity: 0 },
      { transform: 'translateY(-14%) scale(1.12)', opacity: 1, offset: .6 },
      { transform: 'translateY(-14%) scale(1)', opacity: 1 }
    ], { duration: 650, delay: 120, easing: 'cubic-bezier(.3,.7,.4,1)', fill: 'forwards' });
    floatAnim = A(flt, [
      { transform: 'translateY(0)' }, { transform: 'translateY(-4%)' }, { transform: 'translateY(0)' }
    ], { duration: 1800, iterations: Infinity, easing: 'ease-in-out' });
    A(skip, [{ opacity: 0 }, { opacity: 1 }], { duration: 600, delay: 1400, fill: 'forwards' });
  }

  function land(t) {
    var lastPiece = (n - 1) * STAG + FORM;      // logo completa
    var hang = lastPiece - 260;                 // o GIF começa a cair um pouco antes
    setTimeout(function () {
      floatAnim.cancel();
      var fall = 420;
      A(gif, [
        { transform: 'translateY(-14%) scale(1,1)', offset: 0, easing: 'cubic-bezier(.3,0,.5,1)' },
        { transform: 'translateY(-22%) scale(.96,1.05)', offset: .25, easing: 'cubic-bezier(.55,0,1,.5)' },
        { transform: 'translateY(0) scale(.94,1.08)', offset: .55, easing: 'cubic-bezier(.2,.7,.4,1)' },
        { transform: 'translateY(0) scale(1.16,.82)', offset: .64, easing: 'cubic-bezier(.3,.6,.5,1)' },
        { transform: 'translateY(-5%) scale(.96,1.05)', offset: .8, easing: 'cubic-bezier(.5,0,.7,.4)' },
        { transform: 'translateY(0) scale(1.03,.97)', offset: .9, easing: 'ease-out' },
        { transform: 'translateY(0) scale(1,1)' }
      ], { duration: fall / .55, fill: 'forwards' });
      A(shadow, [
        { opacity: 0, transform: 'scale(.3)' },
        { opacity: .6, transform: 'scale(.7)', offset: .5 },
        { opacity: 1, transform: 'scale(1.15)', offset: .62 },
        { opacity: 1, transform: 'scale(1)' }
      ], { duration: fall / .55, fill: 'forwards' });
      setTimeout(impact, fall);
      setTimeout(exit, fall + 850);
    }, hang);
    void t;
  }

  function impact() {
    finished = true;
    cancelAnimationFrame(raf);
    var W = G.W, LW = logo.offsetWidth;
    pieces.forEach(function (p, i) {
      p.el.style.transform = 'none'; p.el.style.opacity = 1; p.el.classList.remove('is-back');
      var dist = Math.abs(p.cx - .5) * LW;
      var amp = W * (p.kind === 'icon' ? .025 : .05);
      A(p.el, [
        { transform: 'translateY(0)' },
        { transform: 'translateY(' + (W * .02) + 'px)', offset: .12 },
        { transform: 'translateY(' + (-amp) + 'px)', offset: .42 },
        { transform: 'translateY(' + (amp * .2) + 'px)', offset: .72 },
        { transform: 'translateY(0)' }
      ], { duration: 620, delay: dist * 1.1, easing: 'cubic-bezier(.3,.7,.4,1)' });
      if (p.kind === 'icon') {
        A(p.el, [{ rotate: '0deg' }, { rotate: '-14deg', offset: .3 }, { rotate: '5deg', offset: .65 }, { rotate: '0deg' }],
          { duration: 700, delay: 100, easing: 'cubic-bezier(.3,.7,.4,1)' });
        A(p.parts[0], [{ transform: 'translateX(0)' }, { transform: 'translateX(-2.2px)', offset: .35 }, { transform: 'translateX(0)' }], { duration: 600, delay: 140 });
        A(p.parts[2], [{ transform: 'translateX(0)' }, { transform: 'translateX(2.2px)', offset: .35 }, { transform: 'translateX(0)' }], { duration: 600, delay: 140 });
      }
      if (p.dev) {
        var path = p.el.querySelector('path');
        A(path, [{ fill: '#f06a00' }, { fill: '#ffc08a', offset: .3 }, { fill: '#f06a00' }], { duration: 700, delay: 100 + i * 20 });
      }
    });
    dots.forEach(function (x) { x.remove(); });

    var ring = el('div', 'plk__ring', fx);
    A(ring, [{ transform: 'scale(.25)', opacity: .9 }, { transform: 'scale(1.35,1.15)', opacity: 0 }], { duration: 750, easing: outExpo, fill: 'forwards' });
    for (var i = 0; i < 16; i++) {
      var px = el('div', 'plk__px', fx);
      var side = i % 2 ? 1 : -1;
      var vx = side * (0.22 + Math.random() * 0.4) * W;
      var vy = -(0.08 + Math.random() * 0.22) * W;
      var x0 = side * (0.1 + Math.random() * 0.24) * W;
      A(px, [
        { transform: 'translate(' + x0 + 'px,0)', opacity: 1 },
        { transform: 'translate(' + (x0 + vx * .55) + 'px,' + vy + 'px)', opacity: 1, offset: .45 },
        { transform: 'translate(' + (x0 + vx) + 'px,' + (vy * .2 + W * .04) + 'px) scale(.4)', opacity: 0 }
      ], { duration: 600 + Math.random() * 400, easing: 'cubic-bezier(.2,.6,.4,1)', fill: 'forwards' });
    }
    A(glow, [{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(1.18)', opacity: 1, offset: .2 }, { transform: 'scale(1)', opacity: 1 }], { duration: 900, easing: outExpo, fill: 'forwards' });
  }

  function exit() {
    if (exiting) return;
    exiting = true;
    finished = true;
    cancelAnimationFrame(raf);
    clearTimeout(hardCap);
    A(skip, [{ opacity: getComputedStyle(skip).opacity }, { opacity: 0 }], { duration: 200, fill: 'forwards' });
    A(lock, [
      { transform: 'translateY(0) scale(1)', opacity: 1 },
      { transform: 'translateY(-6%) scale(.92)', opacity: 0 }
    ], { duration: 520, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' });
    A(glow, [{ opacity: 1 }, { opacity: 0 }], { duration: 520, fill: 'forwards' });
    var cur = A(root, [
      { transform: 'translateY(0)', borderRadius: '0 0 0 0' },
      { transform: 'translateY(-100%)', borderRadius: '0 0 50% 50% / 0 0 14vh 14vh' }
    ], { duration: 820, delay: 300, easing: 'cubic-bezier(.76,0,.24,1)', fill: 'forwards' });
    // libera o site logo que a cortina começa a subir, para as animações de entrada rodarem à vista
    setTimeout(function () { h.classList.add('plk-out'); h.classList.remove('plk-on'); root.style.display = 'block'; root.style.position = 'fixed'; root.style.inset = '0'; root.style.zIndex = '2147483000'; root.style.background = '#0d0d0d'; d.dispatchEvent(new Event('plk:done')); }, 340);
    cur.onfinish = function () { root.remove(); st.remove(); h.classList.remove('plk-out'); };
  }

  function done() {
    h.classList.remove('plk-on');
    if (root) root.remove();
    d.dispatchEvent(new Event('plk:done'));
  }

  root.addEventListener('click', function () {
    if (MODE === 'orbit' && formAt < 0) { loaded = true; MIN_ORBIT = 0; }
    else exit();
  });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') { if (!exiting) exit(); } });

  var started = false;
  /* modo rápido: ícone gira, letras sobem por uma máscara, GIF cai e aterrissa na logo */
  function introDrop() {
    logo.style.overflow = 'hidden';
    A(glow, [{ opacity: 0, transform: 'scale(.6)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 1100, easing: outExpo, fill: 'forwards' });
    pieces.forEach(function (p, i) {
      if (p.kind === 'icon') {
        A(p.el, [
          { transform: 'scale(0) rotate(-140deg)', opacity: 0 },
          { transform: 'scale(1.18) rotate(12deg)', opacity: 1, offset: .6 },
          { transform: 'scale(1) rotate(0)', opacity: 1 }
        ], { duration: 650, delay: 60, easing: 'cubic-bezier(.3,.7,.4,1)', fill: 'backwards' });
      } else {
        A(p.el, [
          { transform: 'translateY(' + (logo.offsetHeight * .75) + 'px) rotate(8deg)' },
          { transform: 'translateY(0) rotate(0)' }
        ], { duration: 650, delay: 200 + i * 45, easing: outExpo, fill: 'backwards' });
      }
    });
    var drop = 420, fall = 520, d2 = fall / .5;
    A(gif, [
      { transform: 'translateY(-110%) scale(.8,1.16)', opacity: 0, easing: 'cubic-bezier(.55,0,1,.55)' },
      { transform: 'translateY(0) scale(.94,1.08)', opacity: 1, offset: .5, easing: 'cubic-bezier(.2,.7,.4,1)' },
      { transform: 'translateY(0) scale(1.16,.82)', offset: .6, easing: 'cubic-bezier(.3,.6,.5,1)' },
      { transform: 'translateY(-5%) scale(.96,1.05)', offset: .76, easing: 'cubic-bezier(.5,0,.7,.4)' },
      { transform: 'translateY(0) scale(1.03,.97)', offset: .88, easing: 'ease-out' },
      { transform: 'translateY(0) scale(1,1)' }
    ], { duration: d2, delay: drop, fill: 'both' });
    A(shadow, [
      { opacity: 0, transform: 'scale(.2)' },
      { opacity: .6, transform: 'scale(.6)', offset: .48 },
      { opacity: 1, transform: 'scale(1.12)', offset: .6 },
      { opacity: 1, transform: 'scale(1)' }
    ], { duration: d2, delay: drop, fill: 'both' });
    A(skip, [{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay: 900, fill: 'forwards' });
    setTimeout(function () { logo.style.overflow = ''; impact(); }, drop + fall);
    var minEnd = drop + fall + 850, t1 = Date.now();
    (function waitLoad() {
      if (exiting) return;
      if (loaded && Date.now() - t1 >= minEnd) exit();
      else setTimeout(waitLoad, 60);
    })();
  }

  function start() {
    if (started) return;
    started = true;
    measure();
    window.addEventListener('resize', measure);
    if (MODE === 'drop') { introDrop(); return; }
    intro();
    raf = requestAnimationFrame(frame);
  }
  if (img.complete) start();
  else { img.onload = img.onerror = start; setTimeout(start, 800); }
})();
