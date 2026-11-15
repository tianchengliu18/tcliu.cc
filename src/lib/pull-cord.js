// Adapted from DesignBookmark Pull Cord. Original rope and spring constants retained.
// The React component owns theme state; this isolated controller owns only its visual nodes.
export function mountPullCord(scene, onToggle, initiallyLight) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const S = (x, k = 400, c = 30) => ({ x, v: 0, t: x, k, c });
  const tune = (s, k, c) => { s.k = k; s.c = reduce.matches ? 2 * Math.sqrt(k) : c; };
  const step = (s, dt) => { s.v += (-s.k * (s.x - s.t) - s.c * s.v) * dt; s.x += s.v * dt; };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const timers = [];
  const after = (t, fn) => timers.push({ t, fn });
  const listeners = new AbortController();

  const lit = scene.querySelector('.cord-light'), grab = scene.querySelector('button');

  const WIRE = 122, SHADE = 66, AX = 34, AY = SHADE - 3;   // wire length; where the cord leaves the shade
  const N = 12, SEG = 9, L = N * SEG;                      // links in the cord, and its length
  const CLICK = 22, MAXS = 54;                             // stretch that flips the switch; the most it gives

  const ROOM = `<svg class="rope"><path/></svg><div class="lamp"><div class="head"><i class="bulb"></i><i class="shade"></i><i class="cap"></i></div></div><svg class="rope"><path/></svg><i class="bead"></i>`;
  const rooms = [...scene.querySelectorAll('.room')].map(r => {
    r.innerHTML = ROOM;
    const q = s => r.querySelector(s);
    return { lamp: q('.lamp'), wire: q('.rope path'), head: q('.head'), bulb: q('.bulb'), path: q('.rope + .lamp ~ .rope path'), bead: q('.bead') };
  });

  const TH = S(0, 46, 3), TUG = S(0, 300, 13), R = S(0, 120, 21), BP = S(1, 420, 13);   // lamp angle, drop, light radius, bulb pop
  tune(TH, 46, 3); tune(TUG, 300, 13); tune(R, 120, 21); tune(BP, 420, 13);
  const HX = S(0, 210, 22), HY = S(0, 210, 22); // simulated hand for click and keyboard
  const K = S(1, 300, 17); tune(K, 300, 17);              // how far the cord is stretched: it eases back, so letting go is a bounce and not a whip
  let on = initiallyLight, armed = true, held = null, ghost = false, stretch = 0, lean = 0, side = 1, W = 0, H = 0;

  const pts = [];
  const anchor = () => {
    const c = Math.cos(TH.x), s = Math.sin(TH.x), y = WIRE + TUG.x + AY;
    return [W / 2 + AX * c - y * s, AX * s + y * c];
  };
  const bulbAt = () => {
    const c = Math.cos(TH.x), s = Math.sin(TH.x), y = WIRE + TUG.x + 63;
    return [W / 2 - y * s, y * c];
  };
  function measure() {
    W = 320; H = 350;
    if (!pts.length) { const [ax, ay] = anchor(); for (let i = 0; i <= N; i++) pts.push({ x: ax, y: ay + i * SEG, vx: 0, vy: 0 }); }
  }
  measure();

  function flip(to = !on) {
    if (to === on) return;
    on = to;

    BP.x = on ? 1.35 : .8; TUG.v += 150;
    after(.14, onToggle);
  }

  // A real pointer, or the simulated hand used by click and keyboard.
  const pin = () => held ? [held.x, held.y] : ghost ? [HX.x, HY.x] : null;
  function pull() { // Click, Enter and Space use the same physical pull.
    if (ghost || held) return;
    if (reduce.matches) { flip(); return; }
    const b = pts[N];
    ghost = true; armed = true; side = -side;
    HX.x = b.x; HY.x = b.y; HX.v = b.vx; HY.v = b.vy;
    const [ax, ay] = anchor();
    HX.t = ax + side * 26; HY.t = ay + L + 64;
    after(1.1, () => { ghost = false; });             // let go even if it never clicked
  }

  const listen = (type, fn) => grab.addEventListener(type, fn, { signal: listeners.signal });
  const local = e => { const r = scene.getBoundingClientRect(); return [(e.clientX - r.left) * 320 / r.width, (e.clientY - r.top) * 350 / r.height]; };
  listen('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0) return;
    const [x, y] = local(e), b = pts[N];
    held = { id: e.pointerId, x: b.x, y: b.y, ox: b.x - x, oy: b.y - y, moved: 0, sx: x, sy: y, flipped: false };
    ghost = false; armed = true;
    try { grab.setPointerCapture(e.pointerId); } catch {}
    grab.classList.add('is-held');
  });
  listen('pointermove', e => {
    if (!held || e.pointerId !== held.id) return;
    const [x, y] = local(e);
    held.x = x + held.ox; held.y = y + held.oy;
    held.moved = Math.max(held.moved, Math.hypot(x - held.sx, y - held.sy));

  });
  function drop(e) {
    if (!held || e.pointerId !== held.id) return;
    const tap = held.moved < 5 && !held.flipped && e.type === 'pointerup';
    held = null;
    grab.classList.remove('is-held');
    if (tap) pull();
  }
  listen('pointerup', drop);
  listen('pointercancel', drop);
  listen('lostpointercapture', drop);
  listen('click', e => { if (!e.detail) pull(); });   // keyboard

  R.x = R.t = on ? 1 : 0;
  const observer = new MutationObserver(() => {
    on = document.documentElement.dataset.theme !== 'dark';
  });
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  const animation = {

    frame(dt) {
      [TH, TUG, R, BP, HX, HY, K].forEach(s => step(s, dt));
      if (dt <= 0) return;
      const [ax, ay] = anchor(), p = pin(), b = pts[N];

      // the held end: free inside the cord's reach, rubber past it
      let px = 0, py = 0;
      stretch = 0; lean = 0;
      if (p) {
        const dx = p[0] - ax, dy = p[1] - ay, d = Math.hypot(dx, dy) || 1;
        const over = Math.max(0, d - L), give = MAXS * (1 - Math.exp(-over / 70)), r = Math.min(d, L) + give;
        px = ax + dx / d * r; py = ay + dy / d * r;
        stretch = give; lean = over > 0 ? dx / d : 0;
        if (over > 0) { K.x = K.t = r / L; K.v = 0; }
        if (armed && give > CLICK) {
          armed = false; flip();
          if (held) held.flipped = true; else after(.12, () => { ghost = false; });
        }
      }
      if (!p || !stretch) K.t = 1;
      const seg = SEG * Math.max(1, K.x);
      TUG.t = stretch * .22;
      TH.t = clamp(-lean * stretch / MAXS * .5, -.3, .3);

      // the rope: gravity, then links pulled back to length a few times
      const prev = pts.map(q => [q.x, q.y]);
      for (let i = 1; i <= N; i++) {
        const q = pts[i], k = Math.exp(-(i === N ? 1.1 : 2.4) * dt);
        q.vy += 2600 * dt; q.vx *= k; q.vy *= k;
        const sp = Math.hypot(q.vx, q.vy);
        if (sp > 2600) { q.vx *= 2600 / sp; q.vy *= 2600 / sp; }
        q.x += q.vx * dt; q.y += q.vy * dt;
      }
      for (let it = 0; it < 8; it++) {
        pts[0].x = ax; pts[0].y = ay;
        if (p) { b.x = px; b.y = py; }
        for (let i = 0; i < N; i++) {
          const a = pts[i], c = pts[i + 1], dx = c.x - a.x, dy = c.y - a.y, d = Math.hypot(dx, dy) || 1e-6, f = (d - seg) / d * .5;
          const wa = i === 0 ? 0 : 1, wc = i + 1 === N ? (p ? 0 : .3) : 1, sum = wa + wc || 1;   // the bead is heavy
          a.x += dx * f * wa / sum * 2; a.y += dy * f * wa / sum * 2;
          c.x -= dx * f * wc / sum * 2; c.y -= dy * f * wc / sum * 2;
        }
      }
      pts[0].x = ax; pts[0].y = ay;
      if (p) { b.x = px; b.y = py; }
      for (let i = 1; i <= N; i++) { pts[i].vx = (pts[i].x - prev[i][0]) / dt; pts[i].vy = (pts[i].y - prev[i][1]) / dt; }
      R.t = on ? 1 : 0;
      if (on) tune(R, 120, 21); else tune(R, 170, 27);   // it opens wide and closes a little faster
    },
    render() {
      if (320 !== W || 350 !== H) measure();
      const th = TH.x, tug = TUG.x, b = pts[N], e = pts[N - 1];
      let d = `M${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
      for (let i = 1; i < N; i++) d += `Q${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)} ${((pts[i].x + pts[i + 1].x) / 2).toFixed(1)} ${((pts[i].y + pts[i + 1].y) / 2).toFixed(1)}`;
      d += `L${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
      const ang = Math.atan2(e.x - b.x, b.y - e.y);
      const wl = WIRE + tug - 4, wd = `M${(W / 2).toFixed(1)} -4L${(W / 2 - Math.sin(th) * wl).toFixed(2)} ${(Math.cos(th) * wl).toFixed(2)}`;
      rooms.forEach(o => {
        o.lamp.style.transform = `rotate(${th.toFixed(4)}rad)`;
        o.wire.setAttribute('d', wd);
        o.head.style.transform = `translateY(${(WIRE + tug).toFixed(2)}px)`;
        o.bulb.style.transform = `scale(${BP.x.toFixed(4)})`;
        o.path.setAttribute('d', d);
        o.bead.style.transform = `translate(${b.x.toFixed(2)}px,${b.y.toFixed(2)}px) rotate(${ang.toFixed(4)}rad)`;
      });

      // light: a circle from the bulb, big enough to pass the far corner
      const [bx, by] = bulbAt(), far = Math.hypot(Math.max(bx, W - bx), Math.max(by, H - by)) + 24, r = Math.max(0, R.x) * far;
      lit.style.visibility = r < 4 ? 'hidden' : 'visible';
      lit.style.clipPath = `circle(${r.toFixed(1)}px at ${bx.toFixed(1)}px ${by.toFixed(1)}px)`;
    },
  };
  let frame = 0, last = performance.now();
  function loop(now) {
    const dt = document.hidden ? 0 : Math.min((now - last) / 1000, 1 / 30);
    last = now;
    for (let i = timers.length - 1; i >= 0; i--) {
      if ((timers[i].t -= dt) <= 0) timers.splice(i, 1)[0].fn();
    }
    for (let i = 0; i < 4; i++) animation.frame(dt / 4);
    animation.render();
    frame = requestAnimationFrame(loop);
  }
  frame = requestAnimationFrame(loop);
  return () => { cancelAnimationFrame(frame); listeners.abort(); observer.disconnect(); };
}
