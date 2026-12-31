(async function () {
  var stage = document.getElementById('stage'), list = document.getElementById('flat');
  if (!stage || !list) return;
  var T;
  try { T = await import(window.THREE_URL || 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js'); } catch (e) { return; }
  var R;
  try { R = new T.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { return; }
  try { await Promise.all([document.fonts.load('600 40px Poppins'), document.fonts.load('600 40px Inter')]); } catch (e) {}
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  stage.hidden = false; list.classList.add('sr'); stage.appendChild(R.domElement);
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
  R.setPixelRatio(Math.min(devicePixelRatio || 1, 2));

  var scene = new T.Scene(), cam = new T.PerspectiveCamera(26, 1, 0.1, 100), world = new T.Group();
  scene.add(world);
  scene.add(new T.HemisphereLight(0xffffff, 0x2a6a7e, 1.9));
  var sun = new T.DirectionalLight(0xffffff, 2.4);
  sun.position.set(-4, 9, 8); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 6; sun.shadow.bias = -0.0008;
  var sc = sun.shadow.camera; sc.left = -7; sc.right = 7; sc.top = 7; sc.bottom = -4; scene.add(sun);

  function rr(w, h, r) {
    var s = new T.Shape(), x = -w / 2, y = -h / 2;
    s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2);
    s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5); s.closePath(); return s;
  }
  function slab(w, h, d, r, b) {
    b = b === undefined ? 0.05 : b;
    var g = new T.ExtrudeGeometry(rr(w - 2 * b, h - 2 * b, r), { depth: d - 2 * b, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 4, curveSegments: 10 });
    g.translate(0, 0, b); return g;
  }
  function mat(c, o) { return new T.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.45, metalness: 0 }, o || {})); }
  function mesh(g, m) { var x = new T.Mesh(g, m); x.castShadow = x.receiveShadow = true; return x; }
  function canvas(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function tex(c) { var t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; }
  function label(txt, h, color, font) {
    var c = canvas(512, 160), x = c.getContext('2d');
    x.font = font || '600 112px Poppins, sans-serif'; x.fillStyle = color; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, 256, 84);
    return new T.Mesh(new T.PlaneGeometry(h * 3.2, h), new T.MeshBasicMaterial({ map: tex(c), transparent: true, depthWrite: false }));
  }

  var SKY = 0x8fd6e6, SUN = 0xffc857;
  var data = [[2867, '3.94', SKY], [1457, '6.06', SUN], [879, '9.53', SUN], [760, '4.15', SKY], [732, '4.26', SKY], [513, '4.07', SKY]];
  var TOTAL = 8151, MAXH = 3.5;

  var base = mesh(slab(9.5, 2.5, 0.42, 0.3, 0.07), mat(0x146078));
  base.rotation.x = -Math.PI / 2; base.position.y = -0.42; world.add(base);

  var bars = data.map(function (d, i) {
    var h = d[0] / 2867 * MAXH, g = new T.Group(), x = -1.45 + i * 1.08;
    var body = mesh(slab(0.76, 0.76, h, 0.12, 0.05), mat(d[2]));
    body.rotation.x = -Math.PI / 2; g.add(body); g.position.set(x, 0, 0); world.add(g);
    var top = label(d[0].toLocaleString('en-US'), 0.46, '#ffffff'); world.add(top);
    var cost = label(d[1], 0.4, '#ffffff', '600 104px Inter, sans-serif'); cost.position.set(x, -0.21, 1.262); world.add(cost);
    return { g: g, h: h, x: x, top: top, k: 0, pulse: 0 };
  });
  var unit = label('AED / lead', 0.4, '#d5e6eb', '600 78px Inter, sans-serif'); unit.position.set(-3.4, -0.21, 1.262); world.add(unit);

  var phone = new T.Group();
  phone.add(mesh(slab(2.05, 3.95, 0.26, 0.26, 0.07), mat(0x0a2f3c, { roughness: 0.3 })));
  var pc = canvas(512, 1040), px = pc.getContext('2d'), pt = tex(pc);
  var screen = new T.Mesh(new T.PlaneGeometry(1.79, 3.64), new T.MeshBasicMaterial({ map: pt, transparent: true })); screen.position.z = 0.268; phone.add(screen);
  phone.position.set(-3.45, 2.0, 0.1); phone.rotation.y = 0.3; world.add(phone);
  function box(x, y, w, h, r, c) { px.fillStyle = c; px.beginPath(); px.roundRect(x, y, w, h, r); px.fill(); }
  var shown = -1;
  function drawPhone(n) {
    if (n === shown) return; shown = n;
    px.clearRect(0, 0, 512, 1040); box(0, 0, 512, 1040, 62, '#f3fafc');
    px.save(); px.beginPath(); px.roundRect(0, 0, 512, 1040, 62); px.clip(); px.fillStyle = '#0f5c73'; px.fillRect(0, 0, 512, 330); px.restore();
    px.fillStyle = '#d5e6eb'; px.font = '600 46px Inter, sans-serif'; px.fillText('New leads', 44, 116);
    px.fillStyle = '#ffffff'; px.font = '600 142px Poppins, sans-serif'; px.fillText(n.toLocaleString('en-US'), 38, 264);
    [['Hi, what is the price?', 0], ['Hello! Which area?', 1], ['Can I book today?', 0], ['Yes, what time?', 1]].forEach(function (m, i) {
      var y = 376 + i * 160; box(m[1] ? 74 : 32, y, 406, 122, 34, m[1] ? '#0f5c73' : '#d3ecf3');
      px.fillStyle = m[1] ? '#fff' : '#17242c'; px.font = '600 38px Inter, sans-serif'; px.fillText(m[0], m[1] ? 100 : 58, y + 75);
    });
    pt.needsUpdate = true;
  }

  var bg = slab(0.56, 0.38, 0.14, 0.13, 0.03), dot = new T.SphereGeometry(0.036, 12, 10), dm = mat(0x0f5c73), wm = mat(0xffffff);
  var pool = []; for (var i = 0; i < 7; i++) {
    var b = new T.Group(); b.add(mesh(bg, wm));
    for (var j = -1; j < 2; j++) { var q = new T.Mesh(dot, dm); q.position.set(j * 0.13, 0, 0.14); b.add(q); }
    b.visible = false; world.add(b); pool.push({ o: b, t: -1, bar: 0 });
  }
  var order = [0, 1, 0, 2, 0, 3, 1, 4, 0, 5], turn = 0, next = 0.7;

  function ease(x) { return 1 - Math.pow(1 - x, 3); }
  function place(g) {
    bars.forEach(function (b, i) {
      var k = ease(Math.max(0, Math.min(1, (g - 0.4 - i * 0.22) / 1.9))); b.k = k;
      b.g.scale.y = Math.max(0.001, k * (1 + b.pulse * 0.025)); b.g.visible = k > 0.002;
      b.top.position.set(b.x, b.h * b.g.scale.y + 0.3, 0.05); b.top.material.opacity = Math.min(1, k * 2);
    });
    drawPhone(Math.round(TOTAL * ease(Math.max(0, Math.min(1, (g - 0.4) / 3)))));
  }
  function fit() {
    var w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
    R.setSize(w, h, false); cam.aspect = w / h;
    var half = Math.tan(cam.fov * Math.PI / 360), d = Math.max(4.95 / (half * cam.aspect), 2.75 / half) + 1;
    cam.position.set(0, 1.72 + d * 0.17, d); cam.lookAt(0, 1.85, 0); cam.updateProjectionMatrix();
    if (still || !live) R.render(scene, cam);
  }
  var live = false, tx = 0, ty = 0, clock = 0, last = 0, raf = 0;
  function frame(now) {
    raf = requestAnimationFrame(frame);
    var dt = Math.min(0.05, (now - last) / 1000 || 0); last = now; clock += dt;
    bars.forEach(function (b) { b.pulse = Math.max(0, b.pulse - dt * 3); });
    place(clock);
    if (clock > next) {
      var f = pool.find(function (p) { return p.t < 0; });
      if (f) { f.t = 0; f.bar = order[turn++ % order.length]; f.o.visible = true; }
      next = clock + 0.62;
    }
    pool.forEach(function (p) {
      if (p.t < 0) return; p.t += dt / 1.5; var b = bars[p.bar], u = p.t;
      if (u >= 1) { p.t = -1; p.o.visible = false; b.pulse = 1; return; }
      var e = u * u * (3 - 2 * u), y1 = b.h * b.g.scale.y + 0.15;
      p.o.position.set(-3.2 + (b.x + 3.2) * e, 2 + (y1 - 2) * e + Math.sin(Math.PI * e) * 1.05, 0.65 - 0.3 * e);
      p.o.scale.setScalar(Math.max(0.01, Math.min(1, u * 6) * Math.min(1, (1 - u) * 5))); p.o.rotation.z = Math.sin(u * 7) * 0.12;
    });
    world.rotation.y += ((tx * 0.13 + Math.sin(clock * 0.45) * 0.045) - world.rotation.y) * 0.06;
    world.rotation.x += (ty * 0.05 - world.rotation.x) * 0.06;
    phone.position.y = 2.0 + Math.sin(clock * 1.1) * 0.045;
    R.render(scene, cam);
  }
  function run(on) { if (still || on === live) return; live = on; if (on) { last = performance.now(); raf = requestAnimationFrame(frame); } else cancelAnimationFrame(raf); }
  place(still ? 99 : 0); fit();
  new ResizeObserver(fit).observe(stage);
  addEventListener('pointermove', function (e) { tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; }, { passive: true });
  var seen = true; new IntersectionObserver(function (e) { seen = e[0].isIntersecting; run(seen && !document.hidden); }).observe(stage);
  document.addEventListener('visibilitychange', function () { run(seen && !document.hidden); });
})();
