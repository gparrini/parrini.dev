/*! parrini-lockup · GIF + logo do Parrini Dev empilhados, com motion design.
 * Uso:
 *   <div class="plock" data-theme="dark|light" style="--plock-w:260px">
 *     <img src="Giuseppe.gif" alt="" width="64" height="64">
 *     <img src="parrini-dev-logo-dark.svg" alt="Parrini Dev" width="125" height="30">
 *   </div>
 *   <script src="plock.js" defer></script>
 * Sem JS os dois <img> continuam aparecendo empilhados (fallback).
 */
(function () {
  'use strict';

  var P = {"icon": ["M11.92 17.79H10.22L8.02 15.54L10.22 13.29H11.92L9.71 15.54Z", "M13.09 19.46 15.59 10.54H16.9L14.4 19.46Z", "M18.07 17.79 20.28 15.54 18.07 13.29H19.78L21.98 15.54L19.78 17.79Z"], "txt": ["M46.08 12.82Q46.08 13.73 45.67 14.43Q45.25 15.13 44.5 15.51Q43.74 15.89 42.75 15.89H41.04Q40.97 15.89 40.97 15.96V19.33Q40.97 19.4 40.92 19.45Q40.87 19.5 40.8 19.5H38.81Q38.74 19.5 38.69 19.45Q38.64 19.4 38.64 19.33V9.87Q38.64 9.8 38.69 9.75Q38.74 9.7 38.81 9.7H42.86Q43.81 9.7 44.55 10.09Q45.28 10.48 45.68 11.19Q46.08 11.9 46.08 12.82ZM43.77 12.88Q43.77 12.35 43.41 12.02Q43.05 11.69 42.48 11.69H41.04Q40.97 11.69 40.97 11.76V13.97Q40.97 14.04 41.04 14.04H42.48Q43.05 14.04 43.41 13.72Q43.77 13.4 43.77 12.88Z", "M53.54 19.36 53.18 18.11Q53.15 18.06 53.11 18.06H49.91Q49.87 18.06 49.84 18.11L49.48 19.36Q49.44 19.5 49.28 19.5H47.14Q47.06 19.5 47.02 19.45Q46.97 19.4 47 19.3L50 9.84Q50.04 9.7 50.18 9.7H52.83Q52.97 9.7 53.01 9.84L56.02 19.3Q56.03 19.33 56.03 19.37Q56.03 19.5 55.88 19.5H53.74Q53.58 19.5 53.54 19.36ZM50.46 16.27H52.55Q52.63 16.27 52.6 16.18L51.54 12.58Q51.52 12.53 51.5 12.54Q51.47 12.54 51.45 12.58L50.4 16.18Q50.39 16.27 50.46 16.27Z", "M62.39 19.37 60.74 15.65Q60.71 15.59 60.65 15.59H59.73Q59.66 15.59 59.66 15.66V19.33Q59.66 19.4 59.61 19.45Q59.56 19.5 59.49 19.5H57.5Q57.43 19.5 57.38 19.45Q57.33 19.4 57.33 19.33V9.87Q57.33 9.8 57.38 9.75Q57.43 9.7 57.5 9.7H61.66Q62.58 9.7 63.28 10.08Q63.98 10.46 64.37 11.15Q64.75 11.84 64.75 12.74Q64.75 13.68 64.29 14.36Q63.83 15.05 63 15.36Q62.93 15.38 62.96 15.45L64.81 19.3Q64.84 19.36 64.84 19.39Q64.84 19.5 64.68 19.5H62.58Q62.44 19.5 62.39 19.37ZM59.66 11.76V13.75Q59.66 13.82 59.73 13.82H61.28Q61.8 13.82 62.12 13.53Q62.44 13.24 62.44 12.77Q62.44 12.28 62.12 11.98Q61.8 11.69 61.28 11.69H59.73Q59.66 11.69 59.66 11.76Z", "M71.26 19.37 69.61 15.65Q69.58 15.59 69.53 15.59H68.6Q68.53 15.59 68.53 15.66V19.33Q68.53 19.4 68.49 19.45Q68.44 19.5 68.37 19.5H66.38Q66.31 19.5 66.26 19.45Q66.21 19.4 66.21 19.33V9.87Q66.21 9.8 66.26 9.75Q66.31 9.7 66.38 9.7H70.54Q71.46 9.7 72.16 10.08Q72.86 10.46 73.25 11.15Q73.63 11.84 73.63 12.74Q73.63 13.68 73.17 14.36Q72.71 15.05 71.88 15.36Q71.81 15.38 71.84 15.45L73.69 19.3Q73.71 19.36 73.71 19.39Q73.71 19.5 73.56 19.5H71.46Q71.32 19.5 71.26 19.37ZM68.53 11.76V13.75Q68.53 13.82 68.6 13.82H70.16Q70.68 13.82 71 13.53Q71.32 13.24 71.32 12.77Q71.32 12.28 71 11.98Q70.68 11.69 70.16 11.69H68.6Q68.53 11.69 68.53 11.76Z", "M75.09 19.33V9.87Q75.09 9.8 75.14 9.75Q75.18 9.7 75.25 9.7H77.24Q77.31 9.7 77.36 9.75Q77.41 9.8 77.41 9.87V19.33Q77.41 19.4 77.36 19.45Q77.31 19.5 77.24 19.5H75.25Q75.18 19.5 75.14 19.45Q75.09 19.4 75.09 19.33Z", "M84.8 9.7H86.79Q86.86 9.7 86.91 9.75Q86.96 9.8 86.96 9.87V19.33Q86.96 19.4 86.91 19.45Q86.86 19.5 86.79 19.5H84.89Q84.75 19.5 84.69 19.39L81.47 14.04Q81.44 14 81.41 14.01Q81.39 14.01 81.39 14.07L81.4 19.33Q81.4 19.4 81.35 19.45Q81.3 19.5 81.23 19.5H79.24Q79.17 19.5 79.12 19.45Q79.08 19.4 79.08 19.33V9.87Q79.08 9.8 79.12 9.75Q79.17 9.7 79.24 9.7H81.16Q81.3 9.7 81.36 9.81L84.56 15.15Q84.59 15.19 84.62 15.18Q84.65 15.17 84.65 15.12L84.63 9.87Q84.63 9.8 84.68 9.75Q84.73 9.7 84.8 9.7Z", "M88.62 19.33V9.87Q88.62 9.8 88.67 9.75Q88.72 9.7 88.79 9.7H90.78Q90.85 9.7 90.9 9.75Q90.95 9.8 90.95 9.87V19.33Q90.95 19.4 90.9 19.45Q90.85 19.5 90.78 19.5H88.79Q88.72 19.5 88.67 19.45Q88.62 19.4 88.62 19.33Z"], "dev": ["M95.69 19.33V9.87Q95.69 9.8 95.74 9.75Q95.79 9.7 95.86 9.7H99.43Q100.52 9.7 101.36 10.08Q102.2 10.46 102.67 11.16Q103.13 11.86 103.13 12.77V16.43Q103.13 17.34 102.67 18.04Q102.2 18.74 101.36 19.12Q100.52 19.5 99.43 19.5H95.86Q95.79 19.5 95.74 19.45Q95.69 19.4 95.69 19.33ZM98.09 17.51H99.53Q100.09 17.51 100.44 17.11Q100.79 16.71 100.8 16.04V13.16Q100.8 12.49 100.45 12.09Q100.09 11.69 99.52 11.69H98.09Q98.02 11.69 98.02 11.76V17.44Q98.02 17.51 98.09 17.51Z", "M111.42 11.69H107.02Q106.95 11.69 106.95 11.76V13.48Q106.95 13.55 107.02 13.55H109.83Q109.9 13.55 109.95 13.6Q110 13.65 110 13.72V15.36Q110 15.43 109.95 15.48Q109.9 15.52 109.83 15.52H107.02Q106.95 15.52 106.95 15.59V17.44Q106.95 17.51 107.02 17.51H111.42Q111.49 17.51 111.53 17.56Q111.58 17.61 111.58 17.68V19.33Q111.58 19.4 111.53 19.45Q111.49 19.5 111.42 19.5H104.79Q104.72 19.5 104.68 19.45Q104.63 19.4 104.63 19.33V9.87Q104.63 9.8 104.68 9.75Q104.72 9.7 104.79 9.7H111.42Q111.49 9.7 111.53 9.75Q111.58 9.8 111.58 9.87V11.52Q111.58 11.59 111.53 11.64Q111.49 11.69 111.42 11.69Z", "M115.48 19.36 112.65 9.9 112.63 9.84Q112.63 9.7 112.79 9.7H114.93Q115.08 9.7 115.13 9.84L116.74 16.21Q116.75 16.25 116.78 16.25Q116.81 16.25 116.82 16.21L118.4 9.84Q118.44 9.7 118.6 9.7H120.7Q120.78 9.7 120.82 9.76Q120.87 9.81 120.84 9.9L117.97 19.36Q117.93 19.5 117.79 19.5H115.66Q115.52 19.5 115.48 19.36Z"]};
  var NS = 'http://www.w3.org/2000/svg';
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;
  var canAnimate = typeof Element !== 'undefined' && 'animate' in Element.prototype;
  var uid = 0;

  var CSS = [
    '.plock{--w:var(--plock-w,240px);--or:#f06a00;--or2:#ff8a2a;position:relative;display:flex;flex-direction:column;align-items:center;width:var(--w);max-width:100%;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;cursor:pointer;isolation:isolate}',
    '.plock *{box-sizing:border-box}',
    '.plock__stage{position:relative;width:100%;aspect-ratio:64/48;z-index:2}',
    '.plock__para,.plock__gif,.plock__breath{position:absolute;inset:0;transform-origin:50% 100%}',
    '.plock__para{transition:transform .5s cubic-bezier(.2,.7,.2,1)}',
    '.plock__img{position:absolute;left:0;bottom:0;width:100%!important;height:auto!important;max-width:none!important;aspect-ratio:1;image-rendering:pixelated;transform:translateX(-9.4%);margin:0!important;pointer-events:none}',
    '.plock__halo{position:absolute;left:-18%;right:-18%;top:-22%;bottom:-38%;z-index:0;pointer-events:none;background:radial-gradient(closest-side,rgba(240,106,0,.30),rgba(240,106,0,.10) 55%,transparent 75%);transform-origin:50% 60%}',
    '.plock[data-theme=light] .plock__halo{background:radial-gradient(closest-side,rgba(240,106,0,.22),rgba(240,106,0,.07) 55%,transparent 75%)}',
    '.plock__shadow{position:absolute;left:14%;right:12%;bottom:-5%;height:11%;border-radius:50%;z-index:1;pointer-events:none;background:radial-gradient(closest-side,rgba(0,0,0,.75),transparent);transform-origin:50% 50%}',
    '.plock[data-theme=light] .plock__shadow{background:radial-gradient(closest-side,rgba(13,13,18,.35),transparent)}',
    '.plock__fx{position:absolute;left:0;right:0;bottom:0;height:0;z-index:3;pointer-events:none}',
    '.plock__ring{position:absolute;left:50%;top:0;width:78%;height:calc(var(--w)*.16);margin-left:-39%;margin-top:calc(var(--w)*-.08);border:2px solid var(--or);border-radius:50%;opacity:0}',
    '.plock__px{position:absolute;left:50%;top:0;width:calc(var(--w)*.028);height:calc(var(--w)*.028);min-width:3px;min-height:3px;background:var(--or);opacity:0}',
    '.plock__px:nth-child(3n){background:var(--or2)}.plock__px:nth-child(4n){background:#fff}',
    '.plock[data-theme=light] .plock__px:nth-child(4n){background:#0d0d12}',
    '.plock__logo{position:relative;z-index:2;width:90%;margin-top:calc(var(--w)*.05);transition:transform .5s cubic-bezier(.2,.7,.2,1)}',
    '.plock__svg{display:block;width:100%;height:auto;overflow:visible}',
    '.plock__l,.plock__ic,.plock__chev{transform-box:fill-box;transform-origin:50% 100%}',
    '.plock__ic{transform-origin:50% 50%}.plock__chev{transform-origin:50% 50%}',
    '.plock__breath.is-on{animation:plock-breath 3.2s cubic-bezier(.45,0,.55,1) infinite}',
    '.plock__halo.is-on{animation:plock-halo 3.2s cubic-bezier(.45,0,.55,1) infinite}',
    '@keyframes plock-breath{0%,100%{transform:scale(1,1)}50%{transform:scale(1.012,.985)}}',
    '@keyframes plock-halo{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.06);opacity:.8}}',
    '.plock.is-pre .plock__gif,.plock.is-pre .plock__shadow,.plock.is-pre .plock__halo,.plock.is-pre .plock__ic,.plock.is-pre .plock__l{opacity:0}'
  ].join('\n');

  function injectCSS() {
    if (document.getElementById('plock-css')) return;
    var st = document.createElement('style');
    st.id = 'plock-css';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  function el(tag, cls, parent) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (parent) parent.appendChild(e);
    return e;
  }
  function sel(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  function buildLogo(theme, label) {
    var light = theme === 'light';
    var id = 'plock-clip-' + (++uid);
    var svg = sel('svg', { viewBox: '0 0 125.45 30', class: 'plock__svg', role: 'img', 'aria-label': label || 'Parrini Dev' });
    var defs = sel('defs', {}, svg);
    var cp = sel('clipPath', { id: id }, defs);
    sel('rect', { x: '33', y: '5', width: '95', height: '17.5' }, cp);

    var ic = sel('g', { class: 'plock__ic' }, svg);
    sel('rect', { width: '30', height: '30', rx: '7', ry: '7', fill: light ? '#0d0d12' : '#2a2a38' }, ic);
    var code = sel('g', { fill: '#ffffff' }, ic);
    var icon = [];
    P.icon.forEach(function (d, i) {
      icon.push(sel('path', { d: d, class: i === 1 ? 'plock__slash' : 'plock__chev' }, code));
    });

    var clip = sel('g', { 'clip-path': 'url(#' + id + ')' }, svg);
    var txt = sel('g', { fill: light ? '#0d0d12' : '#e8e8f0' }, clip);
    var dev = sel('g', { fill: '#f06a00', class: 'plock__dev' }, clip);
    var letters = [];
    P.txt.forEach(function (d) { letters.push(sel('path', { d: d, class: 'plock__l' }, txt)); });
    P.dev.forEach(function (d) { letters.push(sel('path', { d: d, class: 'plock__l plock__l--dev' }, dev)); });
    return { svg: svg, ic: ic, icon: icon, letters: letters };
  }

  function Lockup(root) {
    var imgs = root.querySelectorAll('img');
    var gifSrc = imgs[0] && imgs[0].getAttribute('src');
    if (!gifSrc) return;
    var gifAlt = imgs[0].getAttribute('alt') || '';
    var logoAlt = (imgs[1] && imgs[1].getAttribute('alt')) || 'Parrini Dev';
    var theme = root.getAttribute('data-theme') || 'dark';

    root.textContent = '';
    var stage = el('div', 'plock__stage', root);
    var halo = el('div', 'plock__halo', stage);
    var shadow = el('div', 'plock__shadow', stage);
    var para = el('div', 'plock__para', stage);
    var gif = el('div', 'plock__gif', para);
    var breath = el('div', 'plock__breath', gif);
    var img = el('img', 'plock__img', breath);
    img.src = gifSrc; img.alt = gifAlt; img.width = 64; img.height = 64; img.decoding = 'async';
    var fx = el('div', 'plock__fx', stage);
    var logoBox = el('div', 'plock__logo', root);
    var L = buildLogo(theme, logoAlt);
    logoBox.appendChild(L.svg);

    // posição horizontal de cada letra (em unidades do viewBox) para a onda sair do centro
    var CX = 62;
    var dist = L.letters.map(function (p) {
      try { var b = p.getBBox(); return Math.abs(b.x + b.width / 2 - CX); } catch (e) { return 0; }
    });

    this.root = root;
    var self = this;
    var busy = false, played = false, visible = false, timer = 0;

    if (reduce || !canAnimate) { return; }
    root.classList.add('is-pre');

    function A(node, frames, opts) { return node.animate(frames, opts); }
    var spring = 'cubic-bezier(.34,1.56,.64,1)';
    var outExpo = 'cubic-bezier(.16,1,.3,1)';

    function burst(power) {
      var ring = el('div', 'plock__ring', fx);
      A(ring, [
        { transform: 'scale(.25,.25)', opacity: .9 },
        { transform: 'scale(1.25,1.1)', opacity: 0 }
      ], { duration: 650 * power, easing: outExpo }).onfinish = function () { ring.remove(); };

      var n = Math.round(6 + 6 * power);
      var w = root.offsetWidth;
      for (var i = 0; i < n; i++) {
        var px = el('div', 'plock__px', fx);
        var side = i % 2 ? 1 : -1;
        var vx = side * (0.18 + Math.random() * 0.32) * w * (0.6 + power * 0.5);
        var vy = -(0.06 + Math.random() * 0.16) * w * power;
        var x0 = side * (0.12 + Math.random() * 0.22) * w;
        var dur = 520 + Math.random() * 380;
        var a = A(px, [
          { transform: 'translate(' + x0 + 'px,0) scale(1)', opacity: 1 },
          { transform: 'translate(' + (x0 + vx * .55) + 'px,' + vy + 'px) scale(1)', opacity: 1, offset: .45 },
          { transform: 'translate(' + (x0 + vx) + 'px,' + (vy * .2 + w * .03) + 'px) scale(.4)', opacity: 0 }
        ], { duration: dur, easing: 'cubic-bezier(.2,.6,.4,1)' });
        a.onfinish = (function (p) { return function () { p.remove(); }; })(px);
      }
    }

    function impact(power) {
      power = power || 1;
      A(L.svg, [
        { transform: 'translateY(0) scale(1,1)' },
        { transform: 'translateY(' + (7 * power) + '%) scale(1.015,.97)', offset: .22 },
        { transform: 'translateY(' + (-2 * power) + '%) scale(.997,1.01)', offset: .55 },
        { transform: 'translateY(0) scale(1,1)' }
      ], { duration: 640, easing: 'cubic-bezier(.3,.7,.4,1)' });

      L.letters.forEach(function (p, i) {
        A(p, [
          { transform: 'translateY(0)' },
          { transform: 'translateY(' + (-4.2 * power) + 'px)', offset: .35 },
          { transform: 'translateY(' + (0.8 * power) + 'px)', offset: .7 },
          { transform: 'translateY(0)' }
        ], { duration: 560, delay: dist[i] * 4.2, easing: 'cubic-bezier(.3,.7,.4,1)' });
      });
      L.letters.slice(7).forEach(function (p, i) {
        A(p, [{ fill: '#f06a00' }, { fill: '#ffb36b', offset: .3 }, { fill: '#f06a00' }],
          { duration: 700, delay: 120 + i * 50, easing: 'ease-out' });
      });
      A(L.ic, [
        { transform: 'rotate(0) scale(1)' },
        { transform: 'rotate(-14deg) scale(1.08)', offset: .3 },
        { transform: 'rotate(5deg) scale(.98)', offset: .65 },
        { transform: 'rotate(0) scale(1)' }
      ], { duration: 700, delay: 140, easing: 'cubic-bezier(.3,.7,.4,1)' });
      A(L.icon[0], [{ transform: 'translateX(0)' }, { transform: 'translateX(-2.2px)', offset: .35 }, { transform: 'translateX(0)' }],
        { duration: 600, delay: 160, easing: spring });
      A(L.icon[2], [{ transform: 'translateX(0)' }, { transform: 'translateX(2.2px)', offset: .35 }, { transform: 'translateX(0)' }],
        { duration: 600, delay: 160, easing: spring });
      burst(power);
    }

    function intro() {
      played = true;
      busy = true;
      root.classList.remove('is-pre');

      A(halo, [{ transform: 'scale(.4)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }],
        { duration: 1100, easing: outExpo, fill: 'backwards' });

      A(L.ic, [
        { transform: 'scale(0) rotate(-140deg)', opacity: 0 },
        { transform: 'scale(1.18) rotate(12deg)', opacity: 1, offset: .6 },
        { transform: 'scale(1) rotate(0)', opacity: 1 }
      ], { duration: 700, delay: 80, easing: 'cubic-bezier(.3,.7,.4,1)', fill: 'backwards' });

      L.letters.forEach(function (p, i) {
        A(p, [
          { transform: 'translateY(15px) rotate(8deg)', opacity: 1 },
          { transform: 'translateY(0) rotate(0)', opacity: 1 }
        ], { duration: 700, delay: 260 + i * 55, easing: outExpo, fill: 'backwards' });
      });

      // GIF cai do alto e aterrissa em cima da logo
      var drop = 520, fall = 560;
      A(gif, [
        { transform: 'translateY(-110%) scale(.8,1.16)', opacity: 0, easing: 'cubic-bezier(.55,0,1,.55)' },
        { transform: 'translateY(0) scale(.94,1.08)', opacity: 1, offset: .5, easing: 'cubic-bezier(.2,.7,.4,1)' },
        { transform: 'translateY(0) scale(1.16,.82)', offset: .6, easing: 'cubic-bezier(.3,.6,.5,1)' },
        { transform: 'translateY(-5%) scale(.96,1.05)', offset: .76, easing: 'cubic-bezier(.5,0,.7,.4)' },
        { transform: 'translateY(0) scale(1.03,.97)', offset: .88, easing: 'ease-out' },
        { transform: 'translateY(0) scale(1,1)' }
      ], { duration: fall * 2, delay: drop, easing: 'linear', fill: 'backwards' }).onfinish = function () {
        busy = false;
        breath.classList.add('is-on');
        halo.classList.add('is-on');
        schedule();
      };
      // easing por trecho: queda acelera (gravidade), quique desacelera
      A(shadow, [
        { transform: 'scale(.2)', opacity: 0 },
        { transform: 'scale(.6)', opacity: .5, offset: .48 },
        { transform: 'scale(1.12)', opacity: 1, offset: .6 },
        { transform: 'scale(.95)', opacity: .9, offset: .78 },
        { transform: 'scale(1)', opacity: 1 }
      ], { duration: fall * 2, delay: drop, easing: 'linear', fill: 'backwards' });
      setTimeout(function () { impact(1.25); }, drop + fall);
    }

    function hop() {
      if (busy || !played) return;
      busy = true;
      var d = 980;
      A(gif, [
        { transform: 'translateY(0) scale(1,1)', easing: 'cubic-bezier(.3,0,.5,1)' },
        { transform: 'translateY(0) scale(1.1,.88)', offset: .14, easing: 'cubic-bezier(.15,.7,.35,1)' },
        { transform: 'translateY(-34%) scale(.93,1.09)', offset: .44, easing: 'cubic-bezier(.6,0,.85,.4)' },
        { transform: 'translateY(0) scale(.97,1.04)', offset: .7, easing: 'cubic-bezier(.2,.7,.3,1)' },
        { transform: 'translateY(0) scale(1.1,.88)', offset: .78, easing: 'cubic-bezier(.3,.7,.4,1)' },
        { transform: 'translateY(0) scale(.98,1.02)', offset: .9 },
        { transform: 'translateY(0) scale(1,1)' }
      ], { duration: d }).onfinish = function () { busy = false; schedule(); };
      A(shadow, [
        { transform: 'scale(1)', opacity: 1 },
        { transform: 'scale(1.08)', opacity: 1, offset: .14 },
        { transform: 'scale(.55)', opacity: .35, offset: .44 },
        { transform: 'scale(1)', opacity: 1, offset: .7 },
        { transform: 'scale(1.1)', opacity: 1, offset: .78 },
        { transform: 'scale(1)', opacity: 1 }
      ], { duration: d, easing: 'ease-in-out' });
      setTimeout(function () { impact(.8); }, d * .7);
    }
    this.hop = hop;

    function schedule() {
      clearTimeout(timer);
      if (!visible || document.hidden) return;
      timer = setTimeout(hop, 6500 + Math.random() * 2500);
    }

    root.addEventListener('click', hop);
    if (finePointer) {
      root.addEventListener('mouseenter', hop);
      var raf = 0, tx = 0, ty = 0;
      window.addEventListener('pointermove', function (e) {
        if (!visible) return;
        var r = root.getBoundingClientRect();
        tx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2)));
        ty = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2)));
        if (!raf) raf = requestAnimationFrame(function () {
          raf = 0;
          para.style.transform = 'translate(' + (tx * 3.5) + '%,' + (ty * 2.5) + '%)';
          logoBox.style.transform = 'translate(' + (tx * -1.6) + '%,' + (ty * -1.2) + '%)';
        });
      }, { passive: true });
    }

    document.addEventListener('visibilitychange', schedule);

    var start = function () { if (!played) setTimeout(intro, 150); };
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          visible = en.isIntersecting;
          if (visible) { start(); if (!busy) schedule(); } else clearTimeout(timer);
          breath.style.animationPlayState = halo.style.animationPlayState = visible ? 'running' : 'paused';
        });
      }, { threshold: .35 }).observe(root);
    } else { visible = true; start(); }
  }

  function init() {
    var nodes = document.querySelectorAll('.plock:not([data-plock-ready])');
    if (!nodes.length) return;
    injectCSS();
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].setAttribute('data-plock-ready', '');
      new Lockup(nodes[i]);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
