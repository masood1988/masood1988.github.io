(async function () {
  var $ = function (q, r) { return (r || document).querySelector(q); };
  var css = document.createElement('style');
  css.textContent = '.sc{aspect-ratio:1.5;margin-top:14px}.sc.wide{aspect-ratio:3.5}.sc.flush{margin:0}.sc canvas{display:block;width:100%;height:100%}@media(max-width:760px){.sc.wide{aspect-ratio:2.4}}';
  document.head.appendChild(css);
  function put(ref, how, id, cls) { if (!ref) return; var d = document.createElement('div'); d.className = 'sc ' + (cls || ''); d.dataset.s = id; d.setAttribute('aria-hidden', 'true'); ref.insertAdjacentElement(how, d); }
  try { var probe = document.createElement('canvas'); if (!(probe.getContext('webgl2') || probe.getContext('webgl'))) throw 0; } catch (e) { return; }
  var ads = document.querySelectorAll('#ads .case>div:first-child'), two = document.querySelectorAll('#seo .two>div');
  put(ads[0], 'beforeend', 'clean'); put(ads[1], 'beforeend', 'tooth');
  if (two[0]) { put($('.gr', two[0]), 'beforebegin', 'bars'); $('.gr', two[0]).classList.add('sr'); $('.cap', two[0]).classList.add('sr'); }
  if (two[1]) put($('h3', two[1]), 'afterend', 'clinic');
  put($('#ghl .fl'), 'beforebegin', 'flow', 'wide');
  put($('#smm .case>div'), 'beforeend', 'calendar'); put($('#va>div'), 'beforeend', 'cover');
  put($('#sites .st'), 'beforebegin', 'windows', 'wide'); put($('#contact ul'), 'afterend', 'mail', 'wide');
  var els = [].slice.call(document.querySelectorAll('.sc'));
  var T, R;
  try {
    T = await import(window.THREE_URL || 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js');
    R = new T.WebGLRenderer({ antialias: true, alpha: true });
  } catch (e) { els.forEach(function (d) { d.remove(); }); document.querySelectorAll('#seo .sr').forEach(function (d) { d.classList.remove('sr'); }); return; }
  try { await Promise.all([document.fonts.load('600 40px Poppins'), document.fonts.load('600 40px Inter')]); } catch (e) {}
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches, ratio = Math.min(devicePixelRatio || 1, innerWidth < 760 ? 1.6 : 2), PI = Math.PI;
  R.setPixelRatio(1); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.setScissorTest(true);

  var SKY = 0x8fd6e6, SUN = 0xffc857, DEEP = 0x0f5c73, BASE = 0x146078, INK = 0x0a2f3c, WHITE = 0xffffff, PALE = 0xe4f3f7, CORAL = 0xff7d6b, GREEN = 0x3fbf8a;
  var mats = {}; function M(c) { return mats[c] || (mats[c] = new T.MeshStandardMaterial({ color: c, roughness: 0.45 })); }
  function rr(w, h, r) {
    var s = new T.Shape(), x = -w / 2, y = -h / 2; r = Math.min(r, w / 2 - 0.001, h / 2 - 0.001);
    s.absarc(x + w - r, y + r, r, -PI / 2, 0); s.absarc(x + w - r, y + h - r, r, 0, PI / 2); s.absarc(x + r, y + h - r, r, PI / 2, PI); s.absarc(x + r, y + r, r, PI, PI * 1.5); s.closePath(); return s;
  }
  function ext(s, d, b) { var g = new T.ExtrudeGeometry(s, { depth: Math.max(0.001, d - 2 * b), bevelEnabled: b > 0, bevelSize: b, bevelThickness: b, bevelSegments: 3, curveSegments: 10 }); g.translate(0, 0, b - d / 2); return g; }
  function mk(g, c) { var m = new T.Mesh(g, typeof c === 'number' ? M(c) : c); m.castShadow = m.receiveShadow = true; return m; }
  function box(w, h, d, c, r) { var b = Math.min(0.04, d / 3, w / 5, h / 5); return mk(ext(rr(w - 2 * b, h - 2 * b, r === undefined ? 0.08 : r), d, b), c); }
  function cyl(a, b, h, c, open) { return mk(new T.CylinderGeometry(a, b, h, 36, 1, !!open), c); }
  function sph(r, c) { return mk(new T.SphereGeometry(r, 28, 20), c); }
  function at(p, m, x, y, z) { m.position.set(x || 0, y || 0, z || 0); p.add(m); return m; }
  function G(p, x, y, z) { return at(p, new T.Group(), x, y, z); }
  function pic(w, h, pw, ph, draw) {
    var c = document.createElement('canvas'); c.width = pw; c.height = ph; var x = c.getContext('2d'), t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8;
    var m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: t, transparent: true })); m.redraw = function (a) { x.clearRect(0, 0, pw, ph); draw(x, a); t.needsUpdate = true; }; m.redraw(0); return m;
  }
  function txt(s, h, color, font) { return pic(h * 5, h, 640, 128, function (x) { x.font = '600 92px ' + (font || 'Poppins') + ', sans-serif'; x.fillStyle = color; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, 320, 68); }); }
  function fr(x, a, b, w, h, r, c) { x.fillStyle = c; x.beginPath(); x.roundRect(a, b, w, h, r); x.fill(); }
  function cl(v) { return Math.max(0, Math.min(1, v)); }
  function ease(v) { v = cl(v); return v * v * (3 - 2 * v); }
  function pop(t, a) { var v = cl((t - a) / 0.55); return v <= 0 ? 0.001 : v >= 1 ? 1 : 1 + 2.7 * Math.pow(v - 1, 3) + 1.7 * Math.pow(v - 1, 2); }
  function floor(w, d, W) { var b = box(W || 4.7, 2.9, 0.3, BASE, 0.3); b.rotation.x = -PI / 2; b.position.y = -0.15; w.add(b); }
  function bubble(p, c) { var g = G(p); g.add(box(0.62, 0.42, 0.15, c || WHITE, 0.16)); for (var i = -1; i < 2; i++) at(g, sph(0.042, c === DEEP ? WHITE : DEEP), i * 0.15, 0, 0.08); return g; }
  function shapeOf(pts) { var s = new T.Shape(); pts.forEach(function (p, i) { i ? s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1]); }); s.closePath(); return s; }
  function tick(s, c) { var m = mk(ext(shapeOf([[-0.5, 0.02], [-0.32, 0.2], [-0.12, 0], [0.34, 0.46], [0.52, 0.28], [-0.12, -0.36]]), 0.16, 0.03), c); m.scale.setScalar(s); return m; }
  function heart(s) { var h = new T.Shape(); h.moveTo(0, -0.5); h.bezierCurveTo(-0.9, 0.1, -0.5, 0.75, 0, 0.3); h.bezierCurveTo(0.5, 0.75, 0.9, 0.1, 0, -0.5); var m = mk(ext(h, 0.22, 0.05), CORAL); m.scale.setScalar(s); return m; }
  function pointer(s) { var m = mk(ext(shapeOf([[0, 0], [0, -1], [0.24, -0.78], [0.4, -1.12], [0.57, -1.04], [0.42, -0.7], [0.72, -0.68]]), 0.14, 0.03), SUN); m.scale.setScalar(s); return m; }
  function lens(p, r) { var g = G(p); g.add(mk(new T.TorusGeometry(r, r * 0.16, 14, 40), INK)); var gl = new T.Mesh(new T.CircleGeometry(r, 36), new T.MeshBasicMaterial({ color: 0xcdf0f8, transparent: true, opacity: 0.4 })); g.add(gl); var h = cyl(r * 0.15, r * 0.19, r * 1.5, SUN); h.position.set(r * 1.27, -r * 1.27, 0); h.rotation.z = PI / 4; g.add(h); return g; }
  function win(p, w, h, c) { var g = G(p); g.add(box(w, h, 0.18, c || WHITE, 0.14)); at(g, box(w, 0.32, 0.2, DEEP, 0.12), 0, h / 2 - 0.16, 0.02); for (var i = 0; i < 3; i++) at(g, sph(0.045, i ? SKY : SUN), -w / 2 + 0.2 + i * 0.16, h / 2 - 0.16, 0.13); return g; }
  function house(p) {
    var g = G(p); at(g, box(1.7, 1.2, 1.3, PALE, 0.05), 0, 0.6, 0);
    at(g, mk(ext(shapeOf([[-1.08, 0], [1.08, 0], [0, 0.92]]), 1.6, 0.04), DEEP), 0, 1.18, 0); at(g, box(0.36, 0.7, 0.08, SUN, 0.03), 0.42, 0.37, 0.66);
    at(g, box(0.5, 0.44, 0.08, SKY, 0.03), -0.38, 0.66, 0.66); at(g, box(0.24, 0.6, 0.24, CORAL, 0.03), -0.55, 1.8, -0.2); return g;
  }

  var S = {
    meta: function (w) {
      floor(w); var g = G(w, -0.55, 1.35, 0), c = cyl(0.85, 0.24, 1.35, SUN, true); c.material = M(SUN).clone(); c.material.side = T.DoubleSide; c.rotation.z = -PI / 2; at(g, c, 0.35, 0, 0);
      var b = cyl(0.27, 0.27, 0.5, DEEP); b.rotation.z = PI / 2; at(g, b, -0.5, 0, 0); var h = box(0.24, 0.8, 0.24, INK, 0.08); h.rotation.z = -0.2; at(g, h, -0.4, -0.58, 0); at(w, cyl(0.5, 0.6, 0.16, SKY), -0.95, 0.08, 0); at(w, cyl(0.07, 0.07, 0.6, INK), -1, 0.35, 0);
      var bs = [0, 1, 2, 3].map(function (i) { return bubble(w, i % 2 ? SKY : WHITE); });
      return function (t) { g.rotation.z = 0.16 + Math.sin(t * 5) * 0.035; bs.forEach(function (o, i) { var u = (t / 2.8 + i / 4) % 1; o.position.set(0.6 + u * 1.75, 1.5 + Math.sin(i * 2.1) * 0.75 * u + u * 0.35, 0.25); o.scale.setScalar(Math.max(0.01, Math.min(1, u * 4, (1 - u) * 5))); }); };
    },
    google: function (w) {
      floor(w); var g = G(w, -0.35, 1.45, 0); [[1.15, SKY], [0.85, WHITE], [0.55, SKY], [0.26, SUN]].forEach(function (a, i) { var c = cyl(a[0], a[0], 0.2, a[1]); c.rotation.x = PI / 2; at(g, c, 0, 0, i * 0.05); });
      [-0.6, 0.6].forEach(function (x) { var l = box(0.14, 1.5, 0.14, INK, 0.05); l.rotation.z = x * 0.35; at(w, l, -0.35 + x, 0.7, -0.25); });
      var a = G(w), s = cyl(0.05, 0.05, 1.5, INK); s.rotation.x = PI / 2; at(a, s, 0, 0, 0.8); var tip = mk(new T.ConeGeometry(0.12, 0.3, 20), CORAL); tip.rotation.x = -PI / 2; at(a, tip, 0, 0, 0.05); [0, 1, 2].forEach(function (i) { var f = box(0.36, 0.3, 0.05, CORAL, 0.02); f.rotation.z = i * PI / 3; at(a, f, 0, 0, 1.45); });
      var coin = [0, 1, 2].map(function (i) { var c = cyl(0.27, 0.27, 0.1, SUN); at(w, c, 1.55, 0.06 + i * 0.13, 0.35); return c; });
      return function (t) { var u = still ? 0.5 : (t % 3.4) / 3.4, k = cl(u / 0.22), e = k * k; a.rotation.set(-0.25, 0.55, 0); a.position.set(-0.35 + (1 - e) * 1.9, 1.45 + (1 - e) * 0.9, 0.2 + (1 - e) * 2.6); a.scale.setScalar(u > 0.9 ? (1 - u) * 10 + 0.01 : 1); var q = u > 0.22 ? Math.exp(-(u - 0.22) * 22) * Math.sin((u - 0.22) * 120) : 0; g.rotation.y = q * 0.14; coin.forEach(function (c, i) { c.scale.setScalar(pop(u * 3.4, 0.9 + i * 0.25)); }); };
    },
    seo: function (w) {
      floor(w); var g = win(w, 3, 2.35, WHITE); g.position.set(-0.15, 1.25, -0.2); at(g, box(2.4, 0.32, 0.1, PALE, 0.15), 0, 0.56, 0.12);
      var rows = [0, 1, 2].map(function (i) { var r = G(g, 0, 0.12 - i * 0.44, 0.12); r.add(box(2.4, 0.34, 0.1, i ? PALE : SKY, 0.06)); at(r, box(0.2, 0.2, 0.06, i ? SKY : SUN, 0.04), -1, 0, 0.06); at(r, box(1.4, 0.08, 0.04, DEEP, 0.03), -0.05, 0.03, 0.06); return r; }), l = lens(w, 0.5);
      return function (t) { l.position.set(0.5 + Math.sin(t * 0.9) * 0.95, 1.15 + Math.sin(t * 1.3) * 0.45, 0.7); rows.forEach(function (r) { r.position.z = 0.12 + 0.16 * Math.exp(-Math.pow((r.position.y + 1.25 - l.position.y) * 3, 2)); }); };
    },
    smm: function (w) {
      floor(w); var p = G(w, -0.2, 1.42, 0); p.rotation.y = 0.18; p.add(box(1.45, 2.75, 0.2, INK, 0.2));
      var f = pic(1.24, 2.5, 310, 625, function (x, o) { x.save(); x.beginPath(); x.roundRect(0, 0, 310, 625, 34); x.clip(); x.fillStyle = '#f3fafc'; x.fillRect(0, 0, 310, 625); for (var i = -1; i < 4; i++) { var y = 74 + i * 270 - o * 270, c = (((i + Math.floor(o)) % 3) + 3) % 3; fr(x, 20, y, 38, 38, 19, '#0f5c73'); fr(x, 70, y + 11, 120, 14, 7, '#9fc3ce'); fr(x, 20, y + 52, 270, 180, 16, ['#8fd6e6', '#ffc857', '#0f5c73'][i % 2 ? 0 : 1]); } fr(x, 0, 0, 310, 54, 0, '#0f5c73'); fr(x, 95, 20, 120, 14, 7, '#fff'); x.restore(); }); at(p, f, 0, 0, 0.11);
      var hs = [0, 1, 2, 3].map(function (i) { var h = i % 2 ? bubble(w, SKY) : heart(0.42); if (!(i % 2)) w.add(h); return h; }), lo = -1;
      return function (t) { var o = Math.round((t * 0.35 % 2) * 40) / 40; if (o !== lo) { lo = o; f.redraw(o % 2); } hs.forEach(function (h, i) { var u = (t / 3 + i / 4) % 1, s = i < 2 ? 1 : -1; h.position.set(-0.2 + s * (0.95 + Math.sin(u * 6 + i) * 0.14 + (i % 2) * 0.35), 0.5 + u * 2, 0.35); h.scale.setScalar((i % 2 ? 1 : 0.42) * Math.max(0.01, Math.min(1, u * 5, (1 - u) * 4))); }); };
    },
    design: function (w) {
      floor(w); var g = win(w, 3.1, 2.45); g.position.set(-0.1, 1.28, -0.2);
      var P = [[2.7, 0.72, SUN, 0, 0.4], [0.82, 0.62, SKY, -0.94, -0.42], [0.82, 0.62, CORAL, 0, -0.42], [0.82, 0.62, DEEP, 0.94, -0.42], [1.1, 0.2, INK, -0.8, -0.95]].map(function (a, i) { var b = box(a[0], a[1], 0.14, a[2], 0.07); at(g, b, a[3], a[4], 0.15); b.u = a; return b; });
      var pen = G(w), b = cyl(0.11, 0.11, 1.1, SUN); at(pen, b, 0, 0.75, 0); at(pen, mk(new T.ConeGeometry(0.11, 0.28, 20), PALE), 0, 0.06, 0).rotation.x = PI; at(pen, cyl(0.115, 0.115, 0.16, CORAL), 0, 1.36, 0); pen.rotation.set(0.5, 0, -0.55);
      return function (t) { var u = still ? 4 : t % 7; P.forEach(function (b, i) { var k = pop(u, 0.3 + i * 0.6) * (u > 6.4 ? Math.max(0.01, (7 - u) / 0.6) : 1); b.scale.setScalar(k); b.position.z = 0.15 + (1 - cl(k)) * 1.2; }); var i = Math.min(4, Math.max(0, Math.floor((u - 0.1) / 0.6))), q = P[i].u; pen.position.x += (q[3] + 0.25 - pen.position.x) * 0.12; pen.position.y += (q[4] + 1.2 - pen.position.y) * 0.12; pen.position.z = 0.45; };
    },
    dev: function (w) {
      floor(w); var k = box(2.9, 1.75, 0.14, SKY, 0.12); k.rotation.x = -PI / 2; at(w, k, -0.2, 0.08, 0.45); at(w, pic(2.5, 0.95, 500, 190, function (x) { for (var r = 0; r < 4; r++) for (var c = 0; c < 12; c++) fr(x, 4 + c * 41, 4 + r * 47, 34, 38, 7, '#0f5c73'); }), -0.2, 0.16, 0.3).rotation.x = -PI / 2;
      var s = G(w, -0.2, 0.14, -0.42); s.rotation.x = -0.18; at(s, box(2.9, 1.95, 0.12, INK, 0.12), 0, 0.98, 0);
      var L = [[0, 110, '#ffc857'], [1, 190, '#8fd6e6'], [2, 150, '#ffffff'], [2, 230, '#8fd6e6'], [3, 120, '#ff7d6b'], [2, 180, '#ffffff'], [1, 90, '#ffc857'], [0, 140, '#8fd6e6']], n = -1;
      var c = pic(2.68, 1.74, 536, 348, function (x, m) { fr(x, 0, 0, 536, 348, 18, '#0b3a49'); L.forEach(function (l, i) { var v = cl(m - i); if (v) { fr(x, 24, 27 + i * 38, 14, 14, 4, '#2f6a7c'); fr(x, 56 + l[0] * 34, 27 + i * 38, l[1] * v, 15, 7, l[2]); } }); }); at(s, c, 0, 0.98, 0.065);
      function gear(r, col) { var p = []; for (var i = 0; i < 40; i++) { var q = i % 4 < 2 ? r : r * 0.78, a = i / 40 * 2 * PI; p.push([Math.cos(a) * q, Math.sin(a) * q]); } var h = shapeOf(p), o = new T.Path(); o.absarc(0, 0, r * 0.35, 0, 2 * PI, true); h.holes.push(o); return mk(ext(h, 0.18, 0.03), col); }
      var a = at(w, gear(0.5, SUN), 1.72, 1.95, -0.1), b = at(w, gear(0.34, CORAL), 1.72, 1.17, -0.1);
      return function (t) { var m = still ? 8 : Math.min(8, Math.round((t % 6) * 1.9 * 8) / 8); if (m !== n) { n = m; c.redraw(m); } a.rotation.z = t * 0.6; b.rotation.z = -t * 0.88 + 0.2; };
    },
    custom: function (w) {
      floor(w); var g = win(w, 3.1, 2.45); g.position.set(-0.1, 1.28, -0.2); var m = new T.MeshStandardMaterial({ color: SKY, roughness: 0.45 }), hero = box(1.25, 1.55, 0.14, m, 0.1); at(g, hero, -0.72, -0.17, 0.15);
      var K = [0, 1, 2].map(function (i) { at(g, box(1.25, 0.09, 0.06, PALE, 0.04), 0.72, 0.42 - i * 0.55, 0.12); var k = sph(0.16, [SUN, CORAL, DEEP][i]); at(g, k, 0.72, 0.42 - i * 0.55, 0.2); return k; }), C = [SKY, SUN, CORAL, GREEN].map(function (c) { return new T.Color(c); }), pt = at(w, pointer(0.55), 0, 0, 0.7);
      return function (t) { K.forEach(function (k, i) { k.position.x = 0.72 + Math.sin(t * (0.9 + i * 0.25) + i * 2) * 0.48; }); var u = t / 2.2, i = Math.floor(u) % 4; m.color.copy(C[i]).lerp(C[(i + 1) % 4], ease((u % 1 - 0.6) / 0.4)); hero.scale.set(1 + Math.sin(t * 1.15 + 2) * 0.07, 1 + Math.sin(t * 0.9) * 0.08, 1); pt.position.set(-0.1 + K[0].position.x, 1.62, 0.5); };
    },
    fix: function (w) {
      floor(w); var g = win(w, 3, 2.35); g.position.set(-0.15, 1.25, -0.2); var bad = G(g, 0, -0.15, 0.2), tri = mk(ext(shapeOf([[-0.75, -0.55], [0.75, -0.55], [0, 0.75]]), 0.2, 0.06), CORAL); bad.add(tri); at(bad, box(0.13, 0.5, 0.08, WHITE, 0.05), 0, 0.06, 0.12); at(bad, sph(0.08, WHITE), 0, -0.36, 0.12);
      var ok = G(g, 0, -0.15, 0.2), d = cyl(0.75, 0.75, 0.18, GREEN); d.rotation.x = PI / 2; ok.add(d); at(ok, tick(0.95, WHITE), 0, -0.04, 0.16);
      var wr = G(w); at(wr, box(0.2, 1.25, 0.14, SKY, 0.08), 0, -0.6, 0); var o = new T.Shape(); o.absarc(0, 0, 0.34, PI * 0.68, PI * 2.32); o.lineTo(0.13, -0.02); o.lineTo(-0.13, -0.02); o.closePath(); at(wr, mk(ext(o, 0.16, 0.03), SKY), 0, 0.1, 0);
      var bug = G(w); at(bug, sph(0.2, INK), 0, 0, 0).scale.set(1.35, 0.8, 1); at(bug, sph(0.13, CORAL), 0.28, 0, 0); [-1, 0, 1].forEach(function (i) { at(bug, box(0.04, 0.04, 0.62, INK, 0.01), i * 0.14, -0.08, 0); });
      return function (t) { var u = still ? 4 : t % 6, f = u < 2.6 ? 0 : 1; bad.scale.setScalar(f ? Math.max(0.01, 1 - (u - 2.6) * 5) : pop(u, 0.1) * (1 + Math.sin(t * 7) * 0.03)); ok.scale.setScalar(pop(u, 2.75) * (u > 5.6 ? (6 - u) / 0.4 + 0.01 : 1)); var k = ease((u - 0.8) / 0.6) * (1 - ease((u - 2.8) / 0.6)); wr.position.set(1.9 - k * 1.35, 1.2 + k * 0.1, 0.55); wr.rotation.z = -0.5 + (u > 1.3 && u < 2.8 ? Math.sin(u * 9) * 0.35 : 0); bug.position.set(-1.7 + (u < 2.6 ? u * 1.1 : 2.86 + (u - 2.6) * 3), 0.2, 1); bug.scale.setScalar(u > 3 && u < 5.9 ? 0.01 : 1); bug.position.y = 0.2 + Math.abs(Math.sin(t * 9)) * 0.03; };
    },
    crm: function (w) {
      floor(w); var p = [[1.25, 2.55], [1.22, 2.42], [0.32, 1.35], [0.3, 0.85], [0.24, 0.85], [0.26, 1.38], [1.14, 2.44], [1.25, 2.55]].map(function (a) { return new T.Vector2(a[0], a[1]); }), m = M(SKY).clone(); m.side = T.DoubleSide; at(w, mk(new T.LatheGeometry(p, 44), m), -0.35, 0, 0);
      var B = [0, 1, 2, 3, 4, 5].map(function (i) { return at(w, sph(0.16, i % 2 ? WHITE : CORAL)); }), O = [0, 1, 2].map(function () { return at(w, sph(0.19, SUN)); }); at(w, box(0.8, 0.4, 0.8, DEEP, 0.08), 1.65, 0.2, 0.3);
      return function (t) { B.forEach(function (b, i) { var u = (t / 2.6 + i / 6) % 1, a = i * 2.4 + u * 5, r = 0.95 * (1 - ease(u * 1.15)); b.position.set(-0.35 + Math.cos(a) * r, 3.15 - u * 1.9, Math.sin(a) * r); b.scale.setScalar(Math.max(0.01, Math.min(1, u * 6, (1 - u) * 4))); }); O.forEach(function (b, i) { var u = (t / 2.6 + i / 3) % 1; b.position.set(-0.35 + Math.max(0, u - 0.25) / 0.75 * 2, u < 0.25 ? 0.9 - u * 2.8 : 0.2 + Math.sin((u - 0.25) / 0.75 * PI) * 0.75 + (u - 0.25) * 0.35, (u > 0.25 ? u - 0.25 : 0) * 0.4); b.scale.setScalar(Math.max(0.01, Math.min(1, u * 9, (1 - u) * 9))); }); };
    },
    va: function (w) {
      floor(w); var g = G(w, -0.35, 0, -0.35); at(g, box(1.7, 1.2, 0.8, DEEP, 0.38), 0, 0.72, 0); at(g, cyl(0.17, 0.2, 0.3, 0xe9b894), 0, 1.4, 0); var h = G(g, 0, 1.92, 0); var hd = at(h, sph(0.5, 0xf1c9a5)); hd.scale.set(0.92, 1.05, 0.95); hd.receiveShadow = false; at(h, mk(new T.SphereGeometry(0.55, 30, 20, 0, 2 * PI, 0, PI * 0.5), 0x3a2a24), 0, 0.08, -0.07).castShadow = false;
      [-0.17, 0.17].forEach(function (x) { at(h, sph(0.045, INK), x, 0, 0.45); }); var sm = mk(new T.TorusGeometry(0.13, 0.022, 8, 20, PI), CORAL); sm.rotation.z = PI; at(h, sm, 0, -0.14, 0.45); at(h, mk(new T.TorusGeometry(0.58, 0.055, 12, 36, PI), INK), 0, 0.05, 0);
      [-1, 1].forEach(function (s) { var c = cyl(0.17, 0.17, 0.16, SUN); c.rotation.z = PI / 2; at(h, c, s * 0.54, 0, 0); }); var mc = box(0.05, 0.05, 0.5, INK, 0.02); mc.rotation.y = 0.35; at(h, mc, -0.46, -0.2, 0.25); at(h, sph(0.07, INK), -0.36, -0.22, 0.5);
      var lp = G(w, -0.35, 0, 0.6); at(lp, box(1.5, 0.95, 0.09, SKY, 0.08), 0, 0.52, 0).rotation.x = 0.16; at(lp, cyl(0.12, 0.12, 0.05, WHITE), 0, 0.52, 0.06).rotation.x = PI / 2;
      var s = new T.Shape(); s.moveTo(0, 0.62); s.quadraticCurveTo(0.3, 0.45, 0.55, 0.45); s.quadraticCurveTo(0.6, -0.3, 0, -0.65); s.quadraticCurveTo(-0.6, -0.3, -0.55, 0.45); s.quadraticCurveTo(-0.3, 0.45, 0, 0.62); var sh = G(w, 1.5, 1.05, 0.2); sh.add(mk(ext(s, 0.22, 0.05), SUN)); at(sh, tick(0.55, WHITE), 0, 0, 0.15); var b = [bubble(w), bubble(w, SKY)];
      return function (t) { h.rotation.set(Math.sin(t * 1.4) * 0.04, Math.sin(t * 0.8) * 0.2, Math.sin(t * 1.1) * 0.04); sh.rotation.y = Math.sin(t * 1.2) * 0.5; sh.position.y = 1.05 + Math.sin(t * 1.6) * 0.06; b.forEach(function (o, i) { var u = (t / 3.6 + i / 2) % 1; o.position.set(i ? 0.95 : -1.6, 1.95 + u * 0.55, 0.2); o.scale.setScalar(Math.max(0.01, Math.min(1.1, u * 7, (1 - u) * 5))); }); };
    },
    inspect: function (w) {
      floor(w); house(w).position.set(-0.85, 0, -0.25); var c = G(w, 1.35, 1.1, 0.1); c.rotation.y = -0.2; c.add(box(1.3, 1.9, 0.12, SUN, 0.1)); at(c, box(1.1, 1.6, 0.06, WHITE, 0.05), 0, -0.05, 0.08); at(c, box(0.5, 0.18, 0.14, INK, 0.05), 0, 0.88, 0.06);
      var K = [0, 1, 2].map(function (i) { at(c, box(0.52, 0.08, 0.03, SKY, 0.03), 0.18, 0.42 - i * 0.46, 0.12); return at(c, tick(0.3, GREEN), -0.33, 0.42 - i * 0.46, 0.14); }), l = lens(w, 0.44);
      return function (t) { var u = still ? 5 : t % 6.5, P = [[-1.25, 1.05], [-0.5, 1], [-0.85, 1.65]], i = Math.min(2, Math.floor(u / 1.4)); l.position.x += (P[i][0] - l.position.x) * 0.08; l.position.y += (P[i][1] - l.position.y) * 0.08; l.position.z = 1; K.forEach(function (k, j) { k.scale.setScalar(0.3 * pop(u, 1.1 + j * 1.4) * (u > 6.1 ? (6.5 - u) / 0.4 + 0.01 : 1)); }); };
    },
    quote: function (w) {
      floor(w); var c = G(w, -1, 0, 0.95); c.scale.setScalar(0.62); at(c, box(0.95, 0.42, 1.5, CORAL, 0.16), 0, 0.42, 0); at(c, box(0.8, 0.4, 0.8, DEEP, 0.14), 0, 0.78, -0.08); [-0.5, 0.5].forEach(function (z) { [-0.45, 0.45].forEach(function (x) { var q = cyl(0.2, 0.2, 0.14, INK); q.rotation.z = PI / 2; at(c, q, x, 0.2, z); }); }); c.rotation.y = 0.75;
      var h = house(w); h.scale.setScalar(0.62); h.position.set(-1.6, 0, -0.45); var P = [0, 1, 2].map(function (i) { var g = G(w, 0.1 + i * 0.92, 1.25, -0.1); g.add(box(0.8, 1.7, 0.12, i === 1 ? SUN : WHITE, 0.08)); at(g, box(0.56, 0.24, 0.06, i === 1 ? INK : DEEP, 0.04), 0, 0.56, 0.08); [0, 1, 2].forEach(function (k) { at(g, box(0.56 - k * 0.08, 0.08, 0.04, i === 1 ? WHITE : SKY, 0.03), -k * 0.04, 0.2 - k * 0.24, 0.08); }); return g; }), k = at(P[1], tick(0.4, GREEN), 0, -0.6, 0.12);
      return function (t) { var u = still ? 4 : t % 6; P.forEach(function (g, i) { var v = pop(u, 0.3 + i * 0.45) * (u > 5.6 ? (6 - u) / 0.4 + 0.01 : 1); g.scale.setScalar(v); g.position.y = 1.15 + (i === 1 ? ease((u - 2) / 0.6) * 0.28 : 0); g.position.z = -0.1 + (i === 1 ? ease((u - 2) / 0.6) * 0.45 : 0); }); k.scale.setScalar(0.4 * pop(u, 2.7)); c.position.y = Math.abs(Math.sin(t * 6)) * 0.02; };
    },
    cert: function (w) {
      floor(w); var g = G(w, -0.35, 1.4, -0.1); g.rotation.y = 0.12; g.add(box(2.7, 1.95, 0.12, SKY, 0.08)); at(g, box(2.45, 1.7, 0.08, WHITE, 0.05), 0, 0, 0.06); at(g, box(1.3, 0.18, 0.05, DEEP, 0.05), 0, 0.55, 0.12); [0, 1, 2].forEach(function (i) { at(g, box(1.9 - i * 0.35, 0.09, 0.04, PALE, 0.04), -0.1 - i * 0.17, 0.2 - i * 0.25, 0.12); });
      var r = G(g, 0.78, -0.5, 0.16); [-0.13, 0.13].forEach(function (x) { var b = box(0.17, 0.5, 0.05, CORAL, 0.02); b.rotation.z = x * 1.4; at(r, b, x, -0.32, -0.02); }); var o = cyl(0.33, 0.33, 0.1, SUN); o.rotation.x = PI / 2; r.add(o); at(r, tick(0.38, WHITE), 0, 0, 0.08);
      var st = G(w); at(st, cyl(0.12, 0.17, 0.55, DEEP), 0, 0.42, 0); at(st, sph(0.19, DEEP), 0, 0.76, 0); at(st, cyl(0.38, 0.38, 0.16, INK), 0, 0.08, 0); st.rotation.x = PI / 2 - 0.25;
      return function (t) { var u = still ? 3 : t % 4.4, k = ease(u / 0.8) * (1 - ease((u - 1.1) / 0.7)); st.position.set(1.7 - k * 1.27, 0.95 - k * 0.02, 1.35 - k * 1); r.scale.setScalar(Math.max(0.01, u > 0.95 && u < 4.1 ? pop(u, 0.95) : u >= 4.1 ? (4.4 - u) / 0.3 : 0)); g.position.z = -0.1 - (u > 0.75 && u < 1.15 ? 0.07 : 0); };
    },
    renew: function (w) {
      floor(w); var c = G(w, 0, 1.35, 0), a = mk(new T.TorusGeometry(1.12, 0.15, 16, 60, PI * 1.6), SKY); c.add(a); var tip = mk(new T.ConeGeometry(0.34, 0.55, 28), SKY); tip.position.set(1.12 * Math.cos(PI * 1.62), 1.12 * Math.sin(PI * 1.62), 0); tip.rotation.z = PI * 1.62; c.add(tip);
      var f = G(w, 0, 1.35, 0.1); f.add(box(1.15, 1.1, 0.16, WHITE, 0.1)); at(f, box(1.15, 0.28, 0.18, CORAL, 0.08), 0, 0.42, 0.01); var n = pic(0.95, 0.62, 240, 156, function (x, v) { x.font = '600 118px Poppins, sans-serif'; x.fillStyle = '#0f5c73'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(v || 90), 120, 84); }); at(f, n, 0, -0.13, 0.1);
      var B = [0, 1, 2].map(function (i) { return bubble(w, i % 2 ? SUN : WHITE); }), l = -1;
      return function (t) { c.rotation.z = -t * 0.8; var v = still ? 60 : 90 - Math.floor((t % 5) / 5 * 4) * 30; v = Math.max(1, v); if (v !== l) { l = v; n.redraw(v); } f.rotation.y = Math.sin(t * 1.1) * 0.2; B.forEach(function (b, i) { var u = (t / 3.3 + i / 3) % 1, s = i % 2 ? -1 : 1; b.position.set(s * (1.45 + u * 0.55), 0.9 + u * 1.5, 0.3); b.scale.setScalar(Math.max(0.01, Math.min(1, u * 6, (1 - u) * 5))); }); };
    },
    claim: function (w) {
      floor(w); var g = G(w, 0, 0, 0); at(g, box(2.9, 1.5, 0.14, DEEP, 0.1), 0, 0.85, -0.45); at(g, box(1.05, 0.4, 0.14, DEEP, 0.1), -0.85, 1.6, -0.45); var fr2 = G(g, 0, 0.08, 0.3); at(fr2, box(2.9, 1.3, 0.14, SKY, 0.1), 0, 0.65, 0); at(fr2, box(1.2, 0.34, 0.05, WHITE, 0.06), 0, 0.68, 0.09); at(fr2, box(0.8, 0.08, 0.03, DEEP, 0.03), 0, 0.68, 0.13); fr2.rotation.x = 0.2;
      var D = [0, 1, 2, 3].map(function (i) { var d = G(w); d.add(box(1, 1.25, 0.06, i % 2 ? PALE : WHITE, 0.04)); at(d, box(0.7, 0.1, 0.03, [SUN, CORAL, GREEN, SUN][i], 0.03), 0, 0.42, 0.04); [0, 1, 2].forEach(function (k) { at(d, box(0.7, 0.06, 0.03, SKY, 0.02), 0, 0.18 - k * 0.18, 0.04); }); return d; });
      return function (t) { D.forEach(function (d, i) { var u = still ? 0.62 : (t / 6 + i / 4) % 1, k = ease(u / 0.55); d.position.set(-0.98 + i * 0.65, 2.95 - k * 1.6, -0.08 - (i % 2) * 0.14); d.rotation.z = (1 - k) * (i % 2 ? 0.4 : -0.4); d.scale.setScalar(Math.max(0.01, Math.min(1, u * 10, (1 - u) * 8))); }); };
    },
    book: function (w) {
      floor(w); var g = G(w, -0.65, 1.35, -0.2); g.add(box(2.4, 2.3, 0.16, WHITE, 0.12)); at(g, box(2.4, 0.44, 0.18, DEEP, 0.1), 0, 0.93, 0.01); for (var r = 0; r < 3; r++) for (var c = 0; c < 4; c++) at(g, box(0.44, 0.42, 0.06, r === 1 && c === 2 ? SUN : PALE, 0.06), (c - 1.5) * 0.55, 0.4 - r * 0.55, 0.1);
      var h = house(w), pin = G(w); var hd = sph(0.3, CORAL); at(pin, hd, 0, 0.62, 0); at(pin, sph(0.12, WHITE), 0, 0.62, 0.22); var cn = mk(new T.ConeGeometry(0.24, 0.6, 28), CORAL); cn.rotation.x = PI; at(pin, cn, 0, 0.26, 0); var k = at(g, tick(0.4, GREEN), 0.27, -0.15, 0.25);
      return function (t) { var u = still ? 4 : t % 5.5, q = ease((u - 0.5) / 1), e = u > 5.1 ? (5.5 - u) / 0.4 + 0.01 : 1; h.position.set(1.5, 0, 0.35); h.scale.setScalar(0.6 * Math.max(0.01, pop(u, 0.1) * e)); pin.position.set(1.5, 1.75 + (1 - q) * 1.1 + Math.abs(Math.sin(t * 2.4)) * 0.12 * q, 0.35); pin.scale.setScalar(Math.max(0.01, 0.85 * Math.min(1, u * 2) * e)); k.scale.setScalar(0.4 * Math.max(0.01, pop(u, 2) * e)); };
    },
    remind: function (w) {
      floor(w); var p = G(w, -0.1, 1.4, 0); p.add(box(1.4, 2.6, 0.2, INK, 0.2)); at(p, box(1.2, 2.35, 0.06, PALE, 0.12), 0, 0, 0.1); var M2 = [[SKY, 0.62, -0.1], [WHITE, 0.02, 0.1], [SKY, -0.58, -0.1]].map(function (a) { var m = G(p, a[2], a[1], 0.18); m.add(box(0.92, 0.42, 0.1, a[0], 0.14)); at(m, box(0.6, 0.07, 0.04, DEEP, 0.03), 0, 0.06, 0.06); at(m, box(0.38, 0.07, 0.04, DEEP, 0.03), -0.11, -0.08, 0.06); return m; });
      var b = G(w, 1.45, 2, 0.1), bp = [[0.02, 0.1], [0.3, 0.05], [0.45, -0.25], [0.52, -0.75], [0.78, -1.1], [0.02, -1.1]].reverse().map(function (a) { return new T.Vector2(a[0], a[1]); }); b.add(mk(new T.LatheGeometry(bp, 36), SUN)); at(b, sph(0.17, CORAL), 0, -1.18, 0);
      var k = G(w, -1.6, 1.2, 0.1), d = cyl(0.62, 0.62, 0.16, WHITE); d.rotation.x = PI / 2; k.add(d); k.add(mk(new T.TorusGeometry(0.62, 0.09, 14, 44), DEEP)); var h1 = G(k, 0, 0, 0.12), h2 = G(k, 0, 0, 0.14); at(h1, box(0.08, 0.34, 0.05, INK, 0.02), 0, 0.15, 0); at(h2, box(0.06, 0.48, 0.05, CORAL, 0.02), 0, 0.22, 0);
      return function (t) { var u = still ? 4 : t % 5; M2.forEach(function (m, i) { m.scale.setScalar(Math.max(0.01, pop(u, 0.4 + i * 0.9) * (u > 4.6 ? (5 - u) / 0.4 : 1))); }); b.rotation.z = Math.sin(t * 10) * 0.3 * Math.max(0, Math.sin(t * 1.25)); h2.rotation.z = -t * 1.6; h1.rotation.z = -t * 0.14 - 1; };
    },
    report: function (w) {
      floor(w); var g = G(w, 0.75, 1.35, -0.1); g.rotation.y = -0.15; g.add(box(1.95, 2.4, 0.14, WHITE, 0.1)); at(g, box(1.95, 0.4, 0.16, DEEP, 0.08), 0, 1, 0.01); var S2 = [0, 1, 2].map(function (i) { var y = 0.45 - i * 0.62; at(g, box(0.62, 0.48, 0.05, PALE, 0.05), -0.52, y, 0.08); at(g, box(0.8, 0.09, 0.04, SKY, 0.03), 0.38, y + 0.1, 0.09); at(g, box(0.55, 0.09, 0.04, SKY, 0.03), 0.25, y - 0.1, 0.09); return y; });
      function photo(c) { var p = G(w); p.add(box(0.86, 0.7, 0.07, WHITE, 0.05)); at(p, box(0.72, 0.56, 0.05, c, 0.03), 0, 0, 0.03); var r = mk(ext(shapeOf([[-0.24, 0], [0.24, 0], [0, 0.22]]), 0.04, 0.01), DEEP); at(p, r, 0, 0, 0.08); at(p, box(0.34, 0.2, 0.05, DEEP, 0.02), 0, -0.1, 0.07); return p; }
      var P = [SUN, SKY, CORAL].map(photo), cam = G(w, -1.6, 0.35, 0.65); cam.add(box(0.85, 0.56, 0.3, INK, 0.1)); at(cam, box(0.3, 0.14, 0.2, INK, 0.04), 0, 0.33, 0); var le = cyl(0.19, 0.19, 0.2, SKY); le.rotation.x = PI / 2; at(cam, le, 0, 0, 0.2); at(cam, sph(0.05, SUN), 0.3, 0.16, 0.16);
      return function (t) { var u = still ? 5 : t % 6.5, e = u > 6 ? (6.5 - u) * 2 + 0.01 : 1; P.forEach(function (p, i) { var k = ease((u - 0.4 - i * 1.3) / 1.1); p.position.set(-1.6 + k * 1.84, 0.6 + k * (1.2 + S2[i] - 0.45) + Math.sin(k * PI) * 0.75, 0.8 - k * 0.63); p.rotation.y = -0.15 * k; p.rotation.z = Math.sin(k * PI) * 0.5; p.scale.setScalar(Math.max(0.01, Math.min(1, k * 7) * (1 - k * 0.24) * e)); }); };
    },
    agent: function (w) {
      floor(w); var h = house(w); h.scale.setScalar(0.72); h.position.set(-1.45, 0, -0.2); var b = G(w, 1.5, 0, -0.2); at(b, box(1.35, 2, 1, DEEP, 0.06), 0, 1, 0); [0, 1, 2].forEach(function (r) { [-0.35, 0, 0.35].forEach(function (x) { at(b, box(0.22, 0.3, 0.05, r === 2 && !x ? SUN : SKY, 0.02), x, 0.55 + r * 0.5, 0.52); }); });
      var s = new T.Shape(); s.moveTo(0, 0.62); s.quadraticCurveTo(0.3, 0.45, 0.55, 0.45); s.quadraticCurveTo(0.6, -0.3, 0, -0.65); s.quadraticCurveTo(-0.6, -0.3, -0.55, 0.45); s.quadraticCurveTo(-0.3, 0.45, 0, 0.62); var sh = G(w, 1.5, 2.45, 0); sh.scale.setScalar(0.62); sh.add(mk(ext(s, 0.22, 0.05), SUN)); at(sh, tick(0.55, WHITE), 0, 0, 0.15);
      var D = [0, 1].map(function (i) { var d = G(w); d.add(box(0.62, 0.8, 0.07, WHITE, 0.04)); at(d, box(0.4, 0.08, 0.03, i ? CORAL : DEEP, 0.02), 0, 0.24, 0.05); [0, 1, 2].forEach(function (k) { at(d, box(0.42, 0.05, 0.03, SKY, 0.02), 0, 0.07 - k * 0.13, 0.05); }); return d; }), wd = [0, 1, 2].map(function (i) { return at(w, box(0.55, 0.05, 0.05, SKY, 0.02), 0, 0, 0); });
      return function (t) { D.forEach(function (d, i) { var u = still ? 0.3 + i * 0.35 : (t / 4.4 + i / 2) % 1, k = ease(u); d.position.set(-1.2 + k * 2.5, 0.9 + Math.sin(k * PI) * 1.25, 0.75); d.rotation.z = Math.cos(k * PI) * 0.3; d.scale.setScalar(Math.max(0.01, Math.min(1, u * 7, (1 - u) * 7))); }); sh.rotation.y = Math.sin(t * 1.3) * 0.5; sh.position.y = 2.45 + Math.sin(t * 1.7) * 0.05; wd.forEach(function (o, i) { var u = (t / 1.8 + i / 3) % 1; o.position.set(-2.4 + u * 1.7, 1.75 + i * 0.3, 0.1); o.scale.setScalar(Math.max(0.01, Math.min(1, u * 5, (1 - u) * 5))); }); };
    },
    clean: function (w) {
      floor(w); var g = G(w, -0.9, 0, -0.1); at(g, cyl(0.42, 0.55, 1.35, SKY), 0, 0.7, 0); at(g, cyl(0.555, 0.565, 0.5, WHITE), 0, 0.55, 0); at(g, cyl(0.17, 0.28, 0.3, WHITE), 0, 1.5, 0); at(g, box(0.95, 0.34, 0.36, SUN, 0.1), 0.16, 1.8, 0); var tr = box(0.1, 0.45, 0.14, CORAL, 0.04); at(g, tr, 0.38, 1.5, 0);
      var pane = box(1.5, 1.9, 0.12, PALE, 0.06); at(w, pane, 1.3, 1, -0.35); at(w, box(1.3, 1.7, 0.1, SKY, 0.04), 1.3, 1, -0.3); var sp = box(0.62, 0.42, 0.26, SUN, 0.1); at(w, sp, 1.3, 1, 0); var D = [0, 1, 2, 3, 4, 5, 6].map(function (i) { return at(w, sph(0.07 + i % 3 * 0.035, WHITE)); });
      return function (t) { sp.position.set(1.3 + Math.sin(t * 2.2) * 0.32, 1 + Math.sin(t * 0.8) * 0.55, -0.1); sp.rotation.z = Math.sin(t * 2.2) * 0.12; tr.rotation.z = Math.max(0, Math.sin(t * 4)) * -0.25; D.forEach(function (b, i) { var u = (t / 1.9 + i / 7) % 1; b.position.set(-0.25 + u * 1.15, 1.82 + Math.sin(i * 1.9) * 0.42 * u, 0.1 + u * 0.25); b.scale.setScalar(Math.max(0.01, Math.min(1, u * 5, (1 - u) * 4))); }); };
    },
    tooth: function (w) {
      floor(w); var g = G(w, -0.55, 1.45, 0), m = new T.MeshStandardMaterial({ color: WHITE, roughness: 0.18 }); var q = new T.SphereGeometry(1, 64, 48), a = q.attributes.position;
      for (var i = 0; i < a.count; i++) { var x = a.getX(i), y = a.getY(i), z = a.getZ(i), sx = Math.sign(x), ax = Math.pow(Math.abs(x), 0.72), low = cl(-y), gap = low * low; x = sx * ax * (0.92 - low * 0.16) + sx * gap * 0.12; if (y < 0) y = y * (1.35 - 0.95 * Math.exp(-x * x * 9) * low); else y = y * 0.72 - 0.17 * Math.exp(-(x * x + z * z) * 5); a.setXYZ(i, x, y, z * (0.75 - low * 0.12)); } q.computeVertexNormals(); g.add(mk(q, m));
      var b = G(w), hd = box(2.1, 0.17, 0.2, DEEP, 0.08); at(b, hd, 0.95, 0, 0); at(b, box(0.72, 0.26, 0.24, WHITE, 0.04), 0.25, 0, -0.2); at(b, box(0.24, 0.27, 0.25, SKY, 0.04), 0.25, 0, -0.21); var st = [0, 1, 2].map(function () { return at(w, mk(new T.OctahedronGeometry(0.17), SUN)); });
      return function (t) { g.rotation.y = Math.sin(t * 0.7) * 0.35; b.position.set(-0.75 + Math.sin(t * 3.2) * 0.3, 1.55 + Math.sin(t * 0.7) * 0.35, 1.12); st.forEach(function (s, i) { var u = (t / 2.4 + i / 3) % 1; s.position.set(-0.55 + [-1.3, 0.75, -0.6][i], [2, 2.35, 2.6][i], 0.2); s.scale.set(0.6 * Math.sin(u * PI) + 0.01, 1.2 * Math.sin(u * PI) + 0.01, 0.6 * Math.sin(u * PI) + 0.01); s.rotation.y = t; }); };
    },
    bars: function (w) {
      floor(w); var H = 2.55, a = box(1.1, 0.19, 1.1, SKY, 0.05), b = box(1.1, H, 1.1, SUN, 0.08), A = G(w, -1.05, 0, -0.1), B = G(w, 0.85, 0, -0.1); at(A, a, 0, 0.1, 0); at(B, b, 0, H / 2, 0);
      var n1 = pic(1.3, 0.52, 400, 160, function (x) { fr(x, 60, 20, 280, 120, 50, '#0a2f3c'); x.font = '600 84px Poppins, sans-serif'; x.fillStyle = '#fff'; x.textAlign = 'center'; x.fillText('60', 200, 110); }), n2 = pic(1.05, 0.42, 400, 160, function (x) { x.font = '600 130px Poppins, sans-serif'; x.fillStyle = '#17242c'; x.textAlign = 'center'; x.fillText('800', 200, 125); }); at(w, n1, -1.05, 0.62, 0.3); at(B, n2, 0, H - 0.42, 0.56);
      [['Start', -1.05], ['4 weeks later', 0.85]].forEach(function (l) { at(w, txt(l[0], 0.24, '#ffffff', 'Inter'), l[1], -0.15, 1.47); }); var C = [0, 1, 2].map(function () { return at(w, pointer(0.4)); });
      return function (t) { B.scale.y = Math.max(0.001, ease((t - 0.3) / 1.6)); C.forEach(function (c, i) { var u = (t / 2.7 + i / 3) % 1; c.position.set(0.55 + i * 0.3, 3.5 - ease(u) * 0.62, 0.5); c.scale.setScalar(0.4 * Math.max(0.01, Math.min(1, u * 5, (1 - u) * 5))); }); };
    },
    clinic: function (w) {
      floor(w); var d = box(4.1, 2.4, 0.08, PALE, 0.15); d.rotation.x = -PI / 2; at(w, d, 0, 0.05, 0); [[4, 0.22, 0, 0.35, 0.1], [0.22, 2.3, -0.7, 0, 0], [0.2, 2.3, 1.15, 0, -0.2]].forEach(function (r) { var m = box(r[0], r[1], 0.05, WHITE, 0.03); m.rotation.x = -PI / 2; m.rotation.z = r[4]; at(w, m, r[2], 0.1, r[3]); });
      [[-1.5, -0.55, 0.7], [0.2, -0.65, 0.45], [1.7, -0.6, 0.85], [-1.45, 0.85, 0.35], [1.7, 0.8, 0.4]].forEach(function (b, i) { at(w, box(0.6, b[2], 0.5, i % 2 ? SKY : DEEP, 0.05), b[0], 0.08 + b[2] / 2, b[1]); });
      var p = G(w, 0.2, 0, 0.35), dk = cyl(0.56, 0.56, 0.3, CORAL); dk.rotation.x = PI / 2; at(p, dk, 0, 1.55, 0); var cn = mk(new T.ConeGeometry(0.42, 0.95, 36), CORAL); cn.rotation.x = PI; cn.scale.z = 0.4; at(p, cn, 0, 0.78, 0); at(p, box(0.6, 0.19, 0.1, WHITE, 0.03), 0, 1.55, 0.17); at(p, box(0.19, 0.6, 0.1, WHITE, 0.03), 0, 1.55, 0.17); var rg = new T.Mesh(new T.RingGeometry(0.85, 1, 40), new T.MeshBasicMaterial({ color: CORAL, transparent: true })); rg.rotation.x = -PI / 2; at(w, rg, 0.2, 0.14, 0.35);
      return function (t) { var b = Math.abs(Math.sin(t * 1.7)); p.position.y = 0.1 + b * 0.28; p.rotation.y = Math.sin(t * 0.8) * 0.4; var u = (t * 1.7 / PI) % 1; rg.scale.setScalar(0.2 + u * 0.8); rg.material.opacity = (1 - u) * 0.8; };
    },
    flow: function (w) {
      floor(w, 0, 12.4); var f = G(w, -4.6, 1.2, -0.3); f.add(box(1.7, 2.2, 0.16, WHITE, 0.12)); at(f, box(1.7, 0.36, 0.18, DEEP, 0.1), 0, 0.92, 0.01); var F = [0, 1].map(function (i) { at(f, box(1.35, 0.3, 0.06, PALE, 0.06), 0, 0.42 - i * 0.45, 0.1); return at(f, box(1.1, 0.1, 0.04, SKY, 0.04), 0, 0.42 - i * 0.45, 0.15); }), bt = at(f, box(1.35, 0.36, 0.12, SUN, 0.08), 0, -0.66, 0.12);
      var m = G(w, -1.55, 1.35, -0.3), b1 = at(m, box(1.7, 0.75, 0.2, SKY, 0.26), -0.15, 0.5, 0), b2 = at(m, box(1.7, 0.75, 0.2, DEEP, 0.26), 0.2, -0.45, 0.1); [b1, b2].forEach(function (b, k) { for (var i = -1; i < 2; i++) at(b, sph(0.08, k ? WHITE : DEEP), i * 0.32, 0, 0.12); });
      var P = G(w, 1.55, 1.15, -0.3); [0, 1, 2].forEach(function (i) { at(P, box(0.72, 2, 0.12, PALE, 0.08), (i - 1) * 0.82, 0, 0); at(P, box(0.72, 0.22, 0.15, DEEP, 0.06), (i - 1) * 0.82, 0.88, 0.01); if (i < 2) at(P, box(0.54, 0.34, 0.1, SKY, 0.05), (i - 1) * 0.82, -0.3, 0.1); }); var cd = at(P, box(0.54, 0.34, 0.14, SUN, 0.05), -0.82, 0.4, 0.13);
      var bl = G(w, 4.6, 2.15, -0.2), bp = [[0.02, 0.1], [0.3, 0.05], [0.45, -0.25], [0.52, -0.75], [0.78, -1.1], [0.02, -1.1]].reverse().map(function (a) { return new T.Vector2(a[0], a[1]); }); bl.add(mk(new T.LatheGeometry(bp, 36), SUN)); at(bl, sph(0.17, CORAL), 0, -1.18, 0); at(bl, mk(new T.TorusGeometry(0.13, 0.05, 10, 24), INK), 0, 0.2, 0); at(w, box(0.14, 2.5, 0.14, INK, 0.05), 5.65, 1.25, -0.3); at(w, box(1.25, 0.14, 0.14, INK, 0.05), 5.1, 2.5, -0.25);
      var ball = at(w, sph(0.25, CORAL)), X = [-4.6, -1.55, 1.55, 4.6];
      return function (t) { var u = still ? 7.5 : t % 9, i = Math.min(3, Math.floor(u / 2)), k = i < 3 ? ease((u - i * 2 - 1.1) / 0.9) : 0; ball.position.set(X[i] + (i < 3 ? 3.07 * k : 0), 0.26 + Math.sin(k * PI) * 0.75, 1); ball.scale.setScalar(u > 8.6 ? (9 - u) * 2.5 + 0.01 : pop(u, 0)); F.forEach(function (l, j) { var s = cl((u - 0.15 - j * 0.4) / 0.4); l.scale.x = Math.max(0.01, s); l.position.x = -0.55 * (1 - s); }); bt.position.z = 0.12 - (u > 0.95 && u < 1.2 ? 0.06 : 0); b1.scale.setScalar(pop(u, 2)); b2.scale.setScalar(pop(u, 2.5)); cd.position.x = -0.82 + (ease((u - 4) / 0.5) + ease((u - 4.7) / 0.5)) * 0.82; bl.rotation.z = u > 5.9 && u < 8.8 ? Math.sin((u - 5.9) * 11) * 0.32 * Math.min(1, (8.8 - u) / 2) : 0; };
    },
    calendar: function (w) {
      floor(w); var g = G(w, -0.1, 1.4, -0.2); g.rotation.x = -0.08; g.add(box(3.4, 2.6, 0.18, WHITE, 0.14)); at(g, box(3.4, 0.5, 0.2, DEEP, 0.12), 0, 1.05, 0.02); [-1, 1].forEach(function (x) { at(g, cyl(0.07, 0.07, 0.4, SUN), x, 1.32, 0.05); });
      var K = []; for (var r = 0; r < 3; r++) for (var c = 0; c < 5; c++) { at(g, box(0.52, 0.5, 0.06, PALE, 0.06), (c - 2) * 0.63, 0.4 - r * 0.62, 0.1); if ((c + r * 2) % 3 !== 1) K.push(at(g, box(0.42, 0.4, 0.14, [SUN, SKY, CORAL, DEEP][(c + r) % 4], 0.06), (c - 2) * 0.63, 0.4 - r * 0.62, 0.17)); } var h = [heart(0.36), heart(0.3)]; h.forEach(function (x) { w.add(x); });
      return function (t) { var u = still ? 6 : t % 8; K.forEach(function (k, i) { var v = pop(u, 0.3 + i * 0.38); k.scale.setScalar(v * (u > 7.5 ? (8 - u) * 2 + 0.01 : 1)); k.position.z = 0.17 + (1 - cl(v)) * 1.3; }); h.forEach(function (x, i) { var q = (t / 3 + i / 2) % 1; x.position.set(i ? -2 : 1.95, 0.7 + q * 1.8, 0.35); x.scale.setScalar(0.36 * Math.max(0.01, Math.min(1, q * 5, (1 - q) * 4))); }); };
    },
    cover: function (w) {
      floor(w); var h = house(w); h.scale.setScalar(0.62); h.position.set(-1.15, 0, -0.15); var k = G(w, 0.85, 0, 0.25); at(k, box(1.25, 0.95, 0.75, SKY, 0.06), -0.25, 0.75, 0); at(k, box(0.55, 0.72, 0.72, SUN, 0.08), 0.72, 0.62, 0); at(k, box(0.26, 0.28, 0.74, DEEP, 0.03), 0.86, 0.76, 0.01); var W = []; [-0.6, 0.05, 0.72].forEach(function (x) { [-0.36, 0.36].forEach(function (z) { var c = G(k, x, 0.22, z), y = cyl(0.21, 0.21, 0.14, INK); y.rotation.x = PI / 2; c.add(y); at(c, box(0.08, 0.26, 0.17, PALE, 0.02), 0, 0, 0); W.push(c); }); });
      var u = G(w, -0.1, 0, -0.2); at(u, cyl(0.05, 0.05, 2.7, INK), 0, 1.45, 0); var d = G(u, 0, 1.95, 0); for (var i = 0; i < 8; i++) { var m = M(i % 2 ? WHITE : CORAL).clone(); m.side = T.DoubleSide; d.add(mk(new T.SphereGeometry(2, 10, 14, i * PI / 4, PI / 4, 0, PI * 0.36), m)); } d.children.forEach(function (c) { c.position.y = -1.05; }); at(d, sph(0.09, SUN), 0, 0.98, 0);
      var R0 = []; for (i = 0; i < 9; i++) R0.push(at(w, sph(0.05, SKY)));
      return function (t) { var o = ease((t - 0.3) / 1); d.scale.set(0.12 + o * 0.88, 1.5 - o * 0.5, 0.12 + o * 0.88); d.rotation.y = t * 0.15; k.position.x = 0.85 + Math.sin(t * 0.8) * 0.3; W.forEach(function (c) { c.rotation.z = -Math.sin(t * 0.8) * 1.4; }); k.position.y = Math.abs(Math.sin(t * 7)) * 0.015; R0.forEach(function (b, i) { var q = (t * 1.1 + i * 0.37) % 1, a = i * 0.7; b.position.set(-0.1 + Math.cos(a) * (0.6 + i % 3 * 0.55), 4.1 - q * 1.15, Math.sin(a) * 0.8); b.scale.set(1, 1.8, 1).multiplyScalar(Math.min(1, q * 5, (1 - q) * 8) + 0.01); }); };
    },
    windows: function (w) {
      floor(w, 0, 12.4); var D = [function (x) { fr(x, 0, 0, 480, 320, 0, '#e4f3f7'); x.font = '600 74px Poppins, sans-serif'; x.textAlign = 'center'; x.fillStyle = '#17242c'; x.fillText('7 \u00d7 8', 240, 100); ['54', '56', '63'].forEach(function (s, i) { fr(x, 40 + i * 140, 150, 120, 110, 22, ['#8fd6e6', '#ffc857', '#8fd6e6'][i]); x.fillStyle = '#17242c'; x.font = '600 52px Poppins, sans-serif'; x.fillText(s, 100 + i * 140, 224); }); }, function (x) { fr(x, 0, 0, 480, 320, 0, '#fff'); fr(x, 28, 28, 424, 130, 14, '#ffc857'); [0, 1, 2, 3].forEach(function (i) { fr(x, 28, 184 + i * 30, [424, 390, 410, 240][i], 14, 7, i ? '#c3dbe2' : '#0f5c73'); }); }, function (x) { fr(x, 0, 0, 480, 320, 0, '#3fbf8a'); x.strokeStyle = '#fff'; x.lineWidth = 7; x.strokeRect(28, 28, 424, 264); x.beginPath(); x.moveTo(240, 28); x.lineTo(240, 292); x.stroke(); x.beginPath(); x.arc(240, 160, 54, 0, 7); x.stroke(); x.strokeRect(28, 92, 66, 136); x.strokeRect(386, 92, 66, 136); }];
      var V = D.map(function (d, i) { var g = win(w, 3.2, 2.45); g.position.set((i - 1) * 3.9, 1.3, -0.3); at(g, pic(2.98, 1.92, 480, 320, d), 0, -0.16, 0.1); return g; }), ball = at(V[2], sph(0.14, WHITE), 0, 0, 0.25), p = at(w, pointer(0.6), 0, 1, 0.8);
      return function (t) { var i = Math.floor(t / 2.4) % 3, u = t / 2.4 % 1; V.forEach(function (v, j) { var on = j === i ? Math.sin(u * PI) : 0; v.position.z = -0.3 + on * 0.75; v.position.y = 1.3 + on * 0.14; v.rotation.y = (1 - j) * 0.14 + on * Math.sin(u * 2 * PI) * 0.12; }); p.position.x += ((i - 1) * 3.9 + 0.5 - p.position.x) * 0.08; p.position.y = 0.95 + Math.sin(t * 2) * 0.08; p.position.z = 0.95; ball.position.set(Math.sin(t * 1.3) * 1.15, -0.16 + Math.sin(t * 2.1) * 0.55, 0.2); };
    },
    mail: function (w) {
      var g = G(w, 0, 1.1, 0); g.add(box(2.6, 1.7, 0.2, SKY, 0.1)); var l = G(g, 0, 0.3, 0.02); at(g, mk(ext(shapeOf([[-1.26, -0.82], [1.26, -0.82], [1.26, 0.5], [0, -0.25], [-1.26, 0.5]]), 0.1, 0.02), WHITE), 0, 0, 0.18); l.add(box(2.2, 1.5, 0.08, SUN, 0.06)); at(l, tick(0.6, DEEP), 0, 0.35, 0.05); l.position.z = 0.11;
      var pl = G(w), s = shapeOf([[0, 0.9], [-0.55, -0.5], [0, -0.22]]), a = mk(ext(s, 0.05, 0.01), WHITE), b = mk(ext(shapeOf([[0, 0.9], [0.55, -0.5], [0, -0.22]]), 0.05, 0.01), PALE); a.rotation.y = 0.35; b.rotation.y = -0.35; pl.add(a, b); var B = [bubble(w), bubble(w, SUN)];
      return function (t) { l.position.y = 0.05 + ease((t - 0.4) / 1) * 0.75 + Math.sin(t * 1.4) * 0.05; g.rotation.y = Math.sin(t * 0.7) * 0.18; var q = t * 0.75, r = 3.3; pl.position.set(Math.cos(q) * r, 1.35 + Math.sin(q * 2) * 0.55, Math.sin(q) * 1.4); pl.rotation.set(0, 0, 0); var dx = -Math.sin(q) * r, dy = Math.cos(q * 2) * 1.1; pl.rotation.z = Math.atan2(dy, dx) - PI / 2; B.forEach(function (o, i) { o.position.set(i ? 2.3 : -2.3, 1.2 + Math.sin(t * 1.3 + i * 2) * 0.2, 0.1); o.scale.setScalar(1.25 * pop(t, 0.8 + i * 0.4)); }); };
    }
  };
  var FR = { flow: [6.3, 1.75, 1.22], windows: [6.3, 1.75, 1.22], mail: [4.3, 1.55, 1.2] }, V = [], tx = 0, ty = 0, buf = [0, 0];

  function start(v) {
    var s = new T.Scene(), w = new T.Group(); s.add(w); s.add(new T.HemisphereLight(0xffffff, 0x6fa3b2, 2)); var sun = new T.DirectionalLight(0xffffff, 2.3), big = FR[v.id] ? 7 : 3.6; sun.position.set(-3, 8, 7); sun.castShadow = true; sun.shadow.mapSize.set(big > 4 ? 1024 : 512, big > 4 ? 1024 : 512); sun.shadow.radius = 5; sun.shadow.bias = -0.0012; sun.shadow.normalBias = 0.02;
    var c = sun.shadow.camera; c.left = -big; c.right = big; c.top = 5; c.bottom = -3; s.add(sun); v.scene = s; v.world = w; v.cam = new T.PerspectiveCamera(26, 1, 0.1, 100); v.step = S[v.id](w); v.t = still ? 3 : 0;
  }
  function draw(v) {
    var w = Math.round(v.el.clientWidth * ratio), h = Math.round(v.el.clientHeight * ratio); if (!w || !h) return;
    if (v.cv.width !== w || v.cv.height !== h) { v.cv.width = w; v.cv.height = h; }
    if (w > buf[0] || h > buf[1]) { buf = [Math.max(w, buf[0]), Math.max(h, buf[1])]; R.setSize(buf[0], buf[1], false); }
    var f = FR[v.id] || [2.5, 1.85, 1.24], half = Math.tan(13 * PI / 180), d = Math.max(f[0] / (half * w / h), f[1] / half) + 1; v.cam.aspect = w / h; v.cam.position.set(0, f[2] - 0.15 + d * 0.17, d); v.cam.lookAt(0, f[2], 0); v.cam.updateProjectionMatrix();
    R.setViewport(0, 0, w, h); R.setScissor(0, 0, w, h); R.render(v.scene, v.cam); v.x.clearRect(0, 0, w, h); v.x.drawImage(R.domElement, 0, buf[1] - h, w, h, 0, 0, w, h);
  }
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { var v = V.find(function (q) { return q.el === e.target; }); v.on = e.isIntersecting; if (v.on && !v.scene) start(v); if (v.on && still) { v.step(3); draw(v); } }); go(); }, { rootMargin: '60px' });
  els.forEach(function (d) { if (!S[d.dataset.s]) return; var c = document.createElement('canvas'); d.appendChild(c); var v = { el: d, id: d.dataset.s, cv: c, x: c.getContext('2d'), on: false, t: 0 }; V.push(v); io.observe(d); });
  var raf = 0, last = 0, slow = 0, n = 0;
  function frame(now) {
    raf = 0; if (document.hidden) return; var dt = (now - last) / 1000; last = now; if (dt > 0.2 || dt < 0) dt = 0.016;
    slow += dt; if (++n === 50) { if (slow / n > 0.03 && ratio > 1) ratio = Math.max(1, ratio * 0.75); n = slow = 0; }
    V.forEach(function (v) { if (!v.on || !v.scene) return; v.t += Math.min(dt, 0.05); v.step(v.t); v.world.rotation.y += (tx * 0.16 + Math.sin(v.t * 0.5) * 0.06 - v.world.rotation.y) * 0.06; v.world.rotation.x += (ty * 0.05 - v.world.rotation.x) * 0.06; draw(v); }); go();
  }
  function go() { if (!raf && !still && !document.hidden && V.some(function (v) { return v.on; })) raf = requestAnimationFrame(frame); }
  document.addEventListener('visibilitychange', go); addEventListener('pointermove', function (e) { tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; }, { passive: true });
  if (still) addEventListener('resize', function () { V.forEach(function (v) { if (v.scene) draw(v); }); });
})();
