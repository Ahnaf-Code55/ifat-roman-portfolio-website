(() => {
  const EMAIL = "ifat@oqviangroup.com";
  const $ = id => document.getElementById(id);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const VH = () => window.__vh || innerHeight;
  const seg = (v, a, b) => Math.max(0, Math.min(1, (v - a) / (b - a)));
  const easeIO = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

  // =========================================================
  // 1. FLOATING NAV HIGHLIGHT + SCROLL TRACKING + EMAIL COPY
  // =========================================================
  const navLinks = [...document.querySelectorAll(".links a")];
  const navHl = $("navHl");
  let activeNav = null;
  const moveHl = el => {
    if (!navHl) return;
    if (!el) { navHl.style.opacity = "0"; return; }
    navLinks.forEach(a => a.classList.toggle("lit", a === el));
    navHl.style.left = el.offsetLeft + "px";
    navHl.style.width = el.offsetWidth + "px";
    navHl.style.opacity = "1";
  };
  navLinks.forEach(a => a.addEventListener("mouseenter", () => moveHl(a)));
  document.querySelector(".links")?.addEventListener("mouseleave", () => moveHl(activeNav));

  const secIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const m = navLinks.find(a => a.getAttribute("href") === "#" + e.target.id);
        if (m) { activeNav = m; moveHl(m); }
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  navLinks.forEach(a => { const el = $(a.getAttribute("href").slice(1)); if (el) secIO.observe(el); });

  const copyEmail = async (btn, labelEl, orig) => {
    try { await navigator.clipboard.writeText(EMAIL); } catch {}
    btn.classList.add("ok");
    labelEl.textContent = "Copied ✓";
    setTimeout(() => { btn.classList.remove("ok"); labelEl.textContent = orig; }, 1600);
  };
  $("mailBtn")?.addEventListener("click", () => copyEmail($("mailBtn"), $("mailBtn").querySelector("b"), "Copy"));
  $("ftCopyBtn")?.addEventListener("click", () => copyEmail($("ftCopyBtn"), $("ftCopyBtn"), "ifat@oqviangroup.com · Copy"));

  // Instant & scroll rise reveal
  const riseEls = [...document.querySelectorAll(".rise")];
  const revealVisible = () => {
    const vh = VH();
    for (const el of riseEls) {
      if (el.classList.contains("in")) continue;
      const r = el.getBoundingClientRect();
      if (r.top < vh * 1.06 && r.bottom > -80) el.classList.add("in");
    }
  };
  const riseIO = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); riseIO.unobserve(e.target); }
  }), { threshold: 0.05 });
  riseEls.forEach(el => riseIO.observe(el));
  addEventListener("scroll", revealVisible, { passive: true });
  setTimeout(revealVisible, 50);

  // =========================================================
  // 2. AMBIENT 3-DEPTH ML/AI GLYPHS + SPEECH BUBBLE
  // =========================================================
  (() => {
    const host = $("glyphs");
    if (!host) return;
    const LAYERS = [
      { fs: 13, gc: "#c3b9dc", items: ["PyTorch", "bf16", "p95", "LoRA", "∇L(θ)", "∆", "#6d28d9", "vLLM", "CUDA", "=>", "ONNX"] },
      { fs: 15, gc: "#afa2d1", items: ["softmax()", "logits", "eval()", "KV-cache", "embeddings", "✦", "RAG", "○", "tensor", "MCP"] },
      { fs: 18, gc: "#9b8bc4", items: ["lr = 1e-4", "token/s", ".py", "~/", "◇", "FP8", "{ }", "∂L/∂w", "Σ", "fine-tune"] }
    ];
    const layers = LAYERS.map((cfg, depth) => {
      const div = document.createElement("div"); div.className = "gl";
      cfg.items.forEach((txt, idx) => {
        const sp = document.createElement("span");
        if (txt.length === 1) sp.className = "sh";
        sp.textContent = txt;
        const side = idx % 2 === 0 ? 1 : -1;
        const angle = (idx / cfg.items.length) * Math.PI * 1.4 - Math.PI * 0.2;
        const x = (side * (28 + (idx * 7 % 26))).toFixed(1) + "vw";
        const y = (Math.sin(angle) * 46 - 4).toFixed(1) + "vh";
        const r = ((idx % 2 ? 1 : -1) * (2 + (idx * 3.1 % 10))).toFixed(1) + "deg";
        const t = (11.5 + (idx * 1.3 % 6.5)).toFixed(1) + "s";
        const d = (-(idx * 1.4 + depth * 0.6)).toFixed(2) + "s";
        sp.style.cssText = `--x:${x};--y:${y};--r:${r};--t:${t};--d:${d};--fs:${cfg.fs}px;--gc:${cfg.gc}`;
        div.appendChild(sp);
      });
      host.appendChild(div);
      return div;
    });
    if (!reduce) {
      let tx = 0, ty = 0, cx = 0, cy = 0;
      addEventListener("pointermove", e => { tx = (e.clientX / innerWidth - 0.5) * 2; ty = (e.clientY / innerHeight - 0.5) * 2; }, { passive: true });
      const tick = () => {
        cx += (tx - cx) * 0.06; cy += (ty - cy) * 0.06;
        layers.forEach((el, i) => { const k = (i + 1) * 9; el.style.transform = `translate3d(${(-cx * k).toFixed(1)}px,${(-cy * k).toFixed(1)}px,0)`; });
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  })();

  (() => {
    const hi = $("heroHi"), t = $("hiT"), sub = $("hiSub");
    if (!hi) return;
    const STEPS = [
      ["Hi, I'm Roman", ""],
      ["ML/AI Engineer", "models → production"],
      ["Hover my portrait →", "live Canvas 2D"],
      ["Scroll to morph", "code → stipple"],
      ["ifat@oqviangroup.com", "let's talk AI"]
    ];
    let idx = 0;
    hi.addEventListener("click", () => {
      idx = (idx + 1) % STEPS.length;
      const [txt, tag] = STEPS[idx];
      hi.classList.toggle("accent", idx === STEPS.length - 1);
      t.textContent = txt; t.classList.remove("swap"); void t.offsetWidth; t.classList.add("swap");
      sub.textContent = tag; sub.classList.toggle("on", Boolean(tag));
    });
  })();

  // =========================================================
  // 3. LIVE CANVAS 2D CODE-CHARACTER PORTRAIT ENGINE
  // =========================================================
  (() => {
    const head = $("head"), cv = $("headCv");
    if (!head || !cv) return;
    const ctx = cv.getContext("2d");
    const RAMP = ".,:-~=+*<>/(){}[]#$&".split("");
    const CODE = "{}<>/;=+*#01()[]$&".split("");
    const SZ = [.32, .4, .5, .62, .76, .92, 1.1, 1.3, 1.55, 1.85];
    const CH = [...new Set([...RAMP, ...CODE])];
    const IDX = Object.fromEntries(CH.map((c, i) => [c, i]));
    const EB = [0.30, 0.24, 0.70, 0.40];
    let AK = [], AY = [];
    const lvl = z => { let b = 0; for (let i = 1; i < SZ.length; i++) if (Math.abs(SZ[i] - z) < Math.abs(SZ[b] - z)) b = i; return b; };
    const blit = (c, p, violet, al) => {
      const k = lvl(p.sz * (1 + p.heat * .35)), K = AK[k];
      c.globalAlpha = al;
      c.drawImage(atlas, p.ch * K, AY[k] + (violet ? K : 0), K, K, Math.round(p.x * dpr - K / 2), Math.round(p.y * dpr - K / 2), K, K);
    };
    const TSZ = 40;
    let bins = [], tcols = 1, morph = 0, W = 0, H = 0, dpr = 1, cell = 6, P = [], atlas = null, A = 0;
    let raf = 0, vis = true, t0 = 0, last = 0, flick = 0, ready = false;
    let ptr = { x: -1e4, y: -1e4, on: false }, prevTiles = new Set(), lowPower = false, act = [], demoed = false, demo = 0;
    const tone = new Image();

    const draw = now => {
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height);
      for (const p of P) {
        const appear = reduce ? 1 : Math.min(1, Math.max(0, ((now - t0) / 1e3 - p.dl) / .5));
        if (appear <= 0) continue;
        const al = Math.min(1, .14 + p.v * 1.45) * appear;
        if (p.heat < .98) blit(ctx, p, false, al * (1 - p.heat));
        if (p.heat > .02) blit(ctx, p, true, Math.min(1, al + .35) * p.heat);
      }
      ctx.globalAlpha = 1;
    };

    const region = (x0, y0, x1, y1) => {
      const pad = A / dpr;
      x0 = Math.max(0, x0 - pad); y0 = Math.max(0, y0 - pad); x1 = Math.min(W, x1 + pad); y1 = Math.min(H, y1 + pad);
      if (x1 <= x0 || y1 <= y0) return;
      const X0 = Math.floor(x0 * dpr), Y0 = Math.floor(y0 * dpr), WW = Math.ceil((x1 - x0) * dpr) + 1, HH = Math.ceil((y1 - y0) * dpr) + 1;
      ctx.save(); ctx.beginPath(); ctx.rect(X0, Y0, WW, HH); ctx.clip(); ctx.clearRect(X0, Y0, WW, HH);
      const m = 8, list = [];
      for (let j = Math.floor((y0 - m) / TSZ); j <= Math.floor((y1 + m) / TSZ); j++)
        for (let i = Math.max(0, Math.floor((x0 - m) / TSZ)); i <= Math.min(tcols - 1, Math.floor((x1 + m) / TSZ)); i++) {
          const b = bins[j * tcols + i]; if (b) for (const p of b) if (!p.a) list.push(p);
        }
      for (const p of act) list.push(p);
      for (const p of list) {
        if (p.x < x0 - m || p.x > x1 + m || p.y < y0 - m || p.y > y1 + m) continue;
        const al = Math.min(1, .14 + p.v * 1.45);
        if (p.heat > .45) blit(ctx, p, true, Math.min(1, al + .35) * Math.min(1, p.heat * 1.4));
        else blit(ctx, p, false, al * (1 - p.heat * .8));
      }
      ctx.restore(); ctx.globalAlpha = 1;
    };

    const step = now => {
      const dt = Math.min(2, last ? (now - last) / 16.7 : 1); last = now;
      const R2 = Math.max(48, W * .18), R22 = R2 * R2; let moving = false;
      const intro = now - t0 < 2400 && !lowPower && !reduce, dirty = new Set(prevTiles);
      for (const p of act) p.a = false; act = [];
      const mark = (x, y) => { const tx = Math.floor(x / TSZ), ty = Math.floor(y / TSZ); if (tx >= 0 && ty >= 0 && tx < tcols) dirty.add(ty * tcols + tx); };
      if (ptr.on) for (let y = ptr.y - R2; y <= ptr.y + R2 + TSZ; y += TSZ) for (let x = ptr.x - R2; x <= ptr.x + R2 + TSZ; x += TSZ) mark(x, y);
      const now2 = new Set();
      for (const p of P) {
        if (!intro && !ptr.on && p.heat < .005 && Math.abs(p.vx) + Math.abs(p.vy) < .02 && Math.abs(p.hx - p.x) + Math.abs(p.hy - p.y) < .2) continue;
        if (!intro && ptr.on && p.heat < .005 && Math.abs(p.vx) + Math.abs(p.vy) < .02 && Math.abs(p.hx - p.x) + Math.abs(p.hy - p.y) < .2) {
          const dx = p.x - ptr.x, dy = p.y - ptr.y; if (dx * dx + dy * dy > R22) continue;
        }
        const live = (now - t0) / 1e3 > p.dl, sp = intro ? .055 : .085;
        if (live) { p.vx += (p.hx - p.x) * sp * dt; p.vy += (p.hy - p.y) * sp * dt; }
        let target = 0;
        if (ptr.on) {
          const dx = p.x - ptr.x, dy = p.y - ptr.y, q = dx * dx + dy * dy;
          if (q < R22) {
            const dd = Math.sqrt(q) || 1, f = 1 - dd / R2; target = f;
            const push = f * f * 7.5 * dt; p.vx += dx / dd * push; p.vy += dy / dd * push;
            if (Math.random() < f * .25) p.ch = IDX[CODE[Math.random() * CODE.length | 0]];
          }
        }
        p.heat += (target - p.heat) * (target > p.heat ? .35 : intro ? .06 : .14);
        if (p.heat < .05 && p.ch !== p.base && Math.random() < .04) p.ch = p.base;
        const dm = Math.pow(intro ? .8 : .74, dt); p.vx *= dm; p.vy *= dm; p.x += p.vx * dt; p.y += p.vy * dt;
        if (Math.abs(p.vx) + Math.abs(p.vy) > .03 || p.heat > .01 || Math.abs(p.hx - p.x) + Math.abs(p.hy - p.y) > .3) {
          moving = true;
          if (!intro) {
            p.a = true; act.push(p); mark(p.x, p.y); mark(p.hx, p.hy);
            now2.add(Math.floor(p.y / TSZ) * tcols + Math.floor(p.x / TSZ));
            now2.add(Math.floor(p.hy / TSZ) * tcols + Math.floor(p.hx / TSZ));
          }
        } else if (!intro && p.heat > 0) p.heat = 0;
      }
      if (intro && ++flick % 3 === 0) for (let i = 0; i < 10; i++) { const p = P[Math.random() * P.length | 0]; if (p) p.ch = IDX[CODE[Math.random() * CODE.length | 0]]; }
      if (intro) draw(now);
      else if (dirty.size) {
        let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
        for (const k of dirty) { const tx = k % tcols, ty = (k - tx) / tcols; x0 = Math.min(x0, tx * TSZ); y0 = Math.min(y0, ty * TSZ); x1 = Math.max(x1, (tx + 1) * TSZ); y1 = Math.max(y1, (ty + 1) * TSZ); }
        region(x0, y0, x1, y1);
      }
      prevTiles = now2;
      if (vis && (intro || moving || ptr.on)) raf = requestAnimationFrame(step); else { raf = 0; last = 0; }
    };

    const kick = () => { if (!raf && ready && vis && morph < .95) raf = requestAnimationFrame(step); };
    const sweep = () => {
      if (ptr.on || !vis || scrollY > 40 || morph > .05) return;
      const s0 = performance.now(), D = 2200; demo = 1;
      const f = now => {
        const t = (now - s0) / D;
        if (!demo || t >= 1 || morph > .3) { if (demo) { demo = 0; ptr.on = false; kick(); } return; }
        const e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        ptr.x = W * (-.08 + 1.16 * e); ptr.y = H * (.34 + .06 * Math.sin(Math.PI * e)); ptr.on = true; kick(); requestAnimationFrame(f);
      };
      requestAnimationFrame(f);
    };

    const build = () => {
      W = head.offsetWidth; H = head.offsetHeight; if (!W || !tone.naturalWidth) return;
      dpr = Math.min(2, devicePixelRatio || 1); cell = Math.max(3.1, Math.min(4.4, W / 128));
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      A = Math.ceil(cell * 1.5 * dpr); AK = SZ.map(z => Math.max(3, Math.round(A * z))); AY = []; let ay = 0;
      AK.forEach(k => { AY.push(ay); ay += k * 2; });
      atlas = document.createElement("canvas"); atlas.width = Math.max(...AK) * CH.length; atlas.height = ay;
      const ax = atlas.getContext("2d"); ax.textAlign = "center"; ax.textBaseline = "middle";
      AK.forEach((k, li) => {
        ax.font = `600 ${cell * 1.22 * dpr * SZ[li]}px "JetBrains Mono", ui-monospace, monospace`;
        CH.forEach((c, i) => { ax.fillStyle = "#161224"; ax.fillText(c, i * k + k / 2, AY[li] + k / 2); ax.fillStyle = "#7c3aed"; ax.fillText(c, i * k + k / 2, AY[li] + k + k / 2); });
      });
      const cols = Math.floor(W / cell), rows = Math.floor(H / cell);
      const o = document.createElement("canvas"); o.width = cols; o.height = rows;
      const ox = o.getContext("2d", { willReadFrequently: true }); ox.imageSmoothingQuality = "high"; ox.drawImage(tone, 0, 0, cols, rows);
      const d = ox.getImageData(0, 0, cols, rows).data; P = [];
      const ex0 = EB[0] * W, ey0 = EB[1] * H, ex1 = EB[2] * W, ey1 = EB[3] * H, fe = cell * 1.4;
      const eyeW = (x, y) => Math.max(0, Math.min(1, Math.min(x - ex0, ex1 - x, y - ey0, ey1 - y) / fe));
      const fc = cell / 1.9, fcols = Math.floor((ex1 - ex0) / fc), frows = Math.floor((ey1 - ey0) / fc);
      const fo = document.createElement("canvas"); fo.width = fcols; fo.height = frows;
      const fx = fo.getContext("2d", { willReadFrequently: true }); fx.imageSmoothingQuality = "high";
      fx.drawImage(tone, EB[0] * tone.naturalWidth, EB[1] * tone.naturalHeight, (EB[2] - EB[0]) * tone.naturalWidth, (EB[3] - EB[1]) * tone.naturalHeight, 0, 0, fcols, frows);
      const fd = fx.getImageData(0, 0, fcols, frows).data;
      for (let r = 0; r < frows; r++) for (let c = 0; c < fcols; c++) {
        const hx = ex0 + (c + .5 + (Math.random() - .5) * .3) * fc, hy = ey0 + (r + .5 + (Math.random() - .5) * .3) * fc;
        if (Math.random() > eyeW(hx, hy)) continue;
        const ink = fd[(r * fcols + c) * 4] / 255, m = fd[(r * fcols + c) * 4 + 1] / 255;
        const v = Math.min(1, Math.pow(ink, .85) * 1.32) * Math.min(1, m * 1.4);
        if (v < .05 && Math.random() > v * 12) continue;
        const a = Math.random() * 6.283, s = 40 + Math.random() * 200, g = IDX[CODE[Math.random() * CODE.length | 0]];
        P.push({ hx, hy, x: reduce ? hx : hx + Math.cos(a) * s, y: reduce ? hy : hy + Math.sin(a) * s - 28, vx: 0, vy: 0, v, sz: (.62 + v * .55) / 1.75, ch: g, base: g, heat: 0, dl: Math.random() * .65 + (1 - hy / H) * .22 });
      }
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const ink = d[(r * cols + c) * 4] / 255, m = d[(r * cols + c) * 4 + 1] / 255;
        const v = Math.min(1, Math.pow(ink, .85) * 1.3) * Math.min(1, m * 1.4);
        if (v < .045 && Math.random() > v * 14) continue;
        if (Math.random() < eyeW((c + .5) * cell, (r + .5) * cell)) continue;
        const hx = (c + .5 + (Math.random() - .5) * .35) * cell, hy = (r + .5 + (Math.random() - .5) * .35) * cell;
        const a = Math.random() * 6.283, s = 40 + Math.random() * 200, g = IDX[CODE[Math.random() * CODE.length | 0]];
        P.push({ hx, hy, x: reduce ? hx : hx + Math.cos(a) * s, y: reduce ? hy : hy + Math.sin(a) * s - 28, vx: 0, vy: 0, v, sz: .7 + v * .62, ch: g, base: g, heat: 0, dl: Math.random() * .65 + (1 - hy / H) * .22 });
      }
      tcols = Math.ceil(W / TSZ); bins = [];
      P.forEach(p => { const k = Math.floor(p.hy / TSZ) * tcols + Math.floor(p.hx / TSZ); (bins[k] ||= []).push(p); p.a = false; });
      const tq = performance.now(); P.forEach(p => { p.x = p.hx; p.y = p.hy; }); t0 = tq - 99999; draw(tq);
      lowPower = (performance.now() - tq) > 12;
      if (!lowPower && !reduce) P.forEach(p => { const a = Math.random() * 6.283, d2 = 40 + Math.random() * 200; p.x = p.hx + Math.cos(a) * d2; p.y = p.hy + Math.sin(a) * d2 - 28; });
      t0 = performance.now(); ready = true; head.classList.add("cv-on"); kick();
      if (!demoed && !reduce) { demoed = true; setTimeout(sweep, lowPower ? 1400 : 2800); }
    };
    head.addEventListener("pointermove", e => { demo = 0; const r = head.getBoundingClientRect(); ptr.x = e.clientX - r.left; ptr.y = e.clientY - r.top; ptr.on = true; kick(); });
    head.addEventListener("pointerleave", () => { ptr.on = false; kick(); });
    setInterval(() => {
      if (raf || !ready || !vis || morph >= .5 || reduce) return;
      for (let i = 0; i < 6; i++) { const p = P[Math.random() * P.length | 0]; if (!p || p.heat > .02) continue; p.ch = Math.random() < .5 ? p.base : IDX[CODE[Math.random() * CODE.length | 0]]; region(p.hx - 8, p.hy - 8, p.hx + 8, p.hy + 8); }
    }, 320);
    let rtm = 0; addEventListener("resize", () => { clearTimeout(rtm); rtm = setTimeout(() => { if (Math.abs(head.offsetWidth - W) > 2) { ready = false; build(); } }, 200); });
    new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis) kick(); }).observe(head);
    window.headMorph = m => { m = Math.round(m * 100) / 100; if (m === morph) return; morph = m; head.style.setProperty("--m", m); };
    tone.decoding = "async"; tone.onload = () => (document.fonts ? document.fonts.ready : Promise.resolve()).then(build); tone.src = "assets/head-tone.webp";
  })();

  // =========================================================
  // 4. SPINNING 3D CRYSTAL HELPER (USED IN #what AND #ai CARD 02)
  // =========================================================
  function mountCrystal(canvas, opts = {}) {
    if (!canvas) return null;
    const ctx = canvas.getContext("2d");
    const VERTS = [[0, 1.25, 0], [1, 0, 0], [0, 0, 1], [-1, 0, 0], [0, 0, -1], [0, -1.25, 0]];
    const FACES = [[0, 1, 2], [0, 2, 3], [0, 3, 4], [0, 4, 1], [5, 2, 1], [5, 3, 2], [5, 4, 3], [5, 1, 4]];
    let rx = 0.45, ry = 0.3, speed = opts.speed || 0.022, drag = false, lx = 0, ly = 0;
    if (opts.interactive) {
      canvas.addEventListener("pointerdown", e => { drag = true; lx = e.clientX; ly = e.clientY; canvas.setPointerCapture(e.pointerId); });
      canvas.addEventListener("pointermove", e => { if (!drag) return; ry += (e.clientX - lx) * 0.02; rx += (e.clientY - ly) * 0.02; lx = e.clientX; ly = e.clientY; });
      canvas.addEventListener("pointerup", () => { drag = false; });
    }
    const loop = () => {
      const w = canvas.width, h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      if (!drag && !reduce) ry += speed;
      const cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx);
      const pts = VERTS.map(([x, y, z]) => {
        const x1 = x * cy - z * sy, z1 = x * sy + z * cy;
        const y2 = y * cx - z1 * sx, z2 = y * sx + z1 * cx;
        const sc = (w * 0.88) / (3.1 - z2 * 0.55);
        return { x: w / 2 + x1 * sc, y: h / 2 + y2 * sc, z: z2 };
      });
      const order = FACES.map((f, i) => ({ f, i, z: (pts[f[0]].z + pts[f[1]].z + pts[f[2]].z) / 3 })).sort((a, b) => a.z - b.z);
      const shades = ["#4c1d95", "#5b21b6", "#6d28d9", "#7c3aed", "#8b5cf6", "#a78bfa", "#c4b5fd", "#ddd6fe"];
      for (const { f, i } of order) {
        ctx.beginPath();
        ctx.moveTo(pts[f[0]].x, pts[f[0]].y);
        ctx.lineTo(pts[f[1]].x, pts[f[1]].y);
        ctx.lineTo(pts[f[2]].x, pts[f[2]].y);
        ctx.closePath();
        ctx.fillStyle = shades[i % shades.length];
        ctx.globalAlpha = 0.92;
        ctx.fill();
        ctx.strokeStyle = "#14111d";
        ctx.lineWidth = Math.max(1.5, w * 0.02);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
    return { setSpeed: s => { speed = s; } };
  }
  mountCrystal($("spinPoly"), { speed: 0.018 });
  const miniCrystal = mountCrystal($("mini3d"), { speed: 0.028, interactive: true });
  $("sw3d")?.addEventListener("click", () => {
    const sw = $("sw3d"), on = sw.classList.toggle("on");
    miniCrystal?.setSpeed(on ? 0.032 : 0.008);
    $("c3dSub").textContent = on ? "trained · quantized · evaluated · directed in code" : "paused spin · drag the 3D crystal directly";
  });

  // =========================================================
  // 5. SCROLL-PINNED CHOREOGRAPHY: HERO + BIO + CRAFT STUDIO + KNOLL
  // =========================================================
  const craftTrack = $("craftTrack"), fbody = $("fbody"), craftScr = $("craftScr");
  const craftBtns = [...document.querySelectorAll("#craftSteps .si")];
  const craftBars = [...document.querySelectorAll("#craftSteps .bar b")];
  const craftOvs = [...document.querySelectorAll(".craft-ov")];
  const craftCap = $("craftCap");
  const CAPS = [
    "01 Frame — Start with real failure traces, latency SLAs, and unit economics.",
    "02 Data & Wireframe — Map datasets, redline specs, and retrieval architecture.",
    "03 Train & Code — Fine-tune LoRA/DPO checkpoints and wipe into the live eval console.",
    "04 Ship — Merge behind 1,240 automated golden evals, load tests, and 24h shadow traffic.",
    "05 Measure — Track hallucinations, throughput, and GPU spend continuously in production."
  ];

  const scaleStudio = () => {
    if (!fbody || !craftScr) return;
    craftScr.style.setProperty("--k", (fbody.clientWidth / 1200).toFixed(4));
  };
  scaleStudio();
  addEventListener("resize", scaleStudio);

  // Clicking a craft step pill scrolls cleanly to that exact progress in craftTrack
  craftBtns.forEach((b, idx) => b.addEventListener("click", () => {
    const r = craftTrack.getBoundingClientRect();
    const maxS = Math.max(1, craftTrack.offsetHeight - VH());
    const targets = [0.06, 0.28, 0.54, 0.74, 0.94];
    window.scrollTo({ top: r.top + scrollY + targets[idx] * maxS, behavior: "smooth" });
  }));
  $("craftMergeBtn")?.addEventListener("click", () => {
    const btn = $("craftMergeBtn");
    btn.textContent = "Merged & deployed ✓"; btn.classList.add("ok");
    setTimeout(() => {
      btn.textContent = "Merge → production"; btn.classList.remove("ok");
      craftBtns[4]?.click();
    }, 800);
  });

  // Expose knoll scroll hook set below
  let onKnollScroll = () => {};

  const masterScroll = () => {
    const vh = VH();
    // 1. Hero choreography
    const hero = $("top"), head = $("head"), copyA = $("copyA"), copyB = $("copyB");
    const heroHi = $("heroHi"), heroHand = $("heroHand"), hint = $("hint"), glyphs = $("glyphs");
    if (hero) {
      const r = hero.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, -r.top / Math.max(1, hero.offsetHeight - vh)));
      if (window.headMorph) window.headMorph(easeIO(seg(p, .02, .38)));
      const a = seg(p, .02, .22);
      copyA.style.opacity = 1 - a; copyA.style.transform = `translateY(${(-38 * a).toFixed(1)}px)`; copyA.style.filter = `blur(${(a * 7).toFixed(1)}px)`;
      const hh = seg(p, .01, .14);
      [heroHi, heroHand].forEach(el => { el.style.opacity = 1 - hh; el.style.translate = `0 ${(-24 * hh).toFixed(1)}px`; });
      hint.style.opacity = 1 - seg(p, 0, .12);
      const bIn = easeIO(seg(p, .28, .52)), bOut = seg(p, .74, .95);
      copyB.style.opacity = Math.max(0, bIn * (1 - bOut));
      copyB.style.transform = `translateY(${((1 - bIn) * 28 - bOut * 30).toFixed(1)}px)`;
      const hLift = easeIO(seg(p, .45, .92));
      head.style.transform = `translate(0px, ${(-0.22 * vh * hLift).toFixed(1)}px) scale(${(1 - 0.10 * hLift).toFixed(3)})`;
      head.style.opacity = 1 - seg(p, .68, .96); head.style.filter = `blur(${(seg(p, .70, .96) * 5).toFixed(1)}px)`;
      glyphs.style.opacity = 1 - seg(p, .55, .92);
    }

    // 2. Bio sticky scrub
    const bioSec = $("about"), bioLines = [...document.querySelectorAll("#bio .ln:not(.lead)")];
    if (bioSec) {
      const br = bioSec.getBoundingClientRect();
      const bp = Math.max(0, Math.min(1, (vh * 0.72 - br.top) / Math.max(1, bioSec.offsetHeight - vh * 0.45)));
      bioLines.forEach((ln, i) => ln.classList.toggle("lit", bp > (i + 0.15) / (bioLines.length + 0.3)));
    }

    // 3. Craft 5-phase scroll-pinned studio
    if (craftTrack && craftScr) {
      const cr = craftTrack.getBoundingClientRect();
      const cp = Math.max(0, Math.min(1, -cr.top / Math.max(1, craftTrack.offsetHeight - vh)));
      const phase = cp < 0.20 ? 0 : cp < 0.40 ? 1 : cp < 0.66 ? 2 : cp < 0.84 ? 3 : 4;
      craftBtns.forEach((b, i) => b.classList.toggle("on", i === phase));
      craftBars.forEach((b, i) => {
        const segStart = i * 0.20, fill = Math.max(0, Math.min(1, (cp - segStart) / 0.20));
        b.style.setProperty("--f", fill.toFixed(3));
      });
      // Wipe full Studio screen open smoothly across phase 1 -> 2 (cp 0.20 -> 0.56)
      const wipe = (1 - easeIO(seg(cp, 0.18, 0.54))) * 100;
      craftScr.style.setProperty("--wipe", wipe.toFixed(2) + "%");
      craftScr.style.setProperty("--spec-op", phase === 1 ? "1" : "0");
      craftOvs.forEach(ov => ov.classList.toggle("show", Number(ov.dataset.ov) === phase));
      craftCap.textContent = CAPS[phase];
    }

    // 4. Knoll scroll-to-tidy
    onKnollScroll();
  };
  addEventListener("scroll", masterScroll, { passive: true });
  addEventListener("resize", masterScroll, { passive: true });

  // =========================================================
  // 6. DUAL-CURVE GROWTH SVG (#jrSvg)
  // =========================================================
  (() => {
    const svg = $("jrSvg");
    if (!svg) return;
    const xs = [30, 200, 370, 540, 710, 870];
    const LEAK = [96, 88, 38, 31, 27, 25];
    const FIX = [96, 91, 84, 78, 74, 71];
    const pathFor = vals => {
      const ys = vals.map(v => 204 - v * 1.78);
      let d = `M ${xs[0]} ${ys[0]}`;
      for (let i = 0; i < xs.length - 1; i++) {
        const mx = (xs[i] + xs[i + 1]) / 2;
        d += ` C ${mx} ${ys[i]}, ${mx} ${ys[i + 1]}, ${xs[i + 1]} ${ys[i + 1]}`;
      }
      return { d, ys };
    };
    const l = pathFor(LEAK), f = pathFor(FIX);
    svg.innerHTML = `
      <defs>
        <linearGradient id="jrGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#6d28d9" stop-opacity=".18"/>
          <stop offset="1" stop-color="#6d28d9" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <g stroke="#ece6fa" stroke-width="1">
        <line x1="16" y1="30" x2="884" y2="30"/><line x1="16" y1="90" x2="884" y2="90"/>
        <line x1="16" y1="150" x2="884" y2="150"/><line x1="16" y1="204" x2="884" y2="204"/>
      </g>
      <path d="${f.d} L ${xs[5]} 204 L ${xs[0]} 204 Z" fill="url(#jrGrad)"/>
      <path d="${l.d}" fill="none" stroke="#fda4af" stroke-width="2.5" stroke-dasharray="6 6"/>
      <path d="${f.d}" fill="none" stroke="#6d28d9" stroke-width="3.5" stroke-linecap="round"/>
      ${xs.map((x, i) => `
        <circle cx="${x}" cy="${l.ys[i]}" r="4.5" fill="#fff" stroke="#f43f5e" stroke-width="2"/>
        <circle cx="${x}" cy="${f.ys[i]}" r="6.5" fill="#fff" stroke="#6d28d9" stroke-width="3"/>
        <text x="${x}" y="${f.ys[i] - 14}" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="11.5" font-weight="700" fill="#6d28d9">${FIX[i]}%</text>
      `).join("")}
    `;
  })();

  // =========================================================
  // 7. AI BENTO CARD 01: LIQUID GLASS PHONE + GHOST FINGER
  // =========================================================
  (() => {
    const feed = $("phoneFeed"), tabs = [...document.querySelectorAll("#phoneTabs button")];
    const finger = $("ghostFinger"), savedCnt = $("savedCnt");
    if (!feed) return;
    const TILES = [
      { id: "t1", name: "FP8 Router", metric: "112ms", c1: "#ede9fe", c2: "#ddd6fe" },
      { id: "t2", name: "BGE Rerank", metric: "14ms", c1: "#fce7f3", c2: "#fbcfe8" },
      { id: "t3", name: "NLI Gate", metric: "99.3%", c1: "#e0e7ff", c2: "#c7d2fe" },
      { id: "t4", name: "DPO v4", metric: "+6.4%", c1: "#dcfce7", c2: "#bbf7d0" }
    ];
    let saved = new Set(), tab = "live", userTouched = 0;

    const render = () => {
      savedCnt.textContent = String(saved.size);
      tabs.forEach(b => b.classList.toggle("on", b.dataset.pt === tab));
      let list = tab === "saved" ? TILES.filter(x => saved.has(x.id)) : TILES;
      if (tab === "saved" && !list.length) {
        feed.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:42px 10px;font-size:12px;color:var(--muted)"><strong>Nothing saved yet</strong><br>Double-tap any card in Live.</div>`;
        return;
      }
      if (tab === "evals") {
        feed.innerHTML = `
          <div style="grid-column:1/-1;background:#f7f4ff;border:1px solid var(--line);border-radius:12px;padding:10px;text-align:left;font:600 11.5px var(--mono)">
            <div style="color:var(--brand);margin-bottom:6px">GOLDEN SUITE · 1,240</div>
            <div>Pass@1 ......... 94.6%</div>
            <div>Groundedness ... 99.3%</div>
            <div>TTFT p95 ....... 112ms</div>
          </div>`;
        return;
      }
      feed.innerHTML = list.map(t => `
        <div class="m-tile${saved.has(t.id) ? " saved" : ""}" data-tid="${t.id}" style="--c1:${t.c1};--c2:${t.c2}">
          <span class="hpop">💜</span>
          <span>${t.metric}</span>
          <b>${t.name}</b>
        </div>
      `).join("");
      feed.querySelectorAll(".m-tile").forEach(el => {
        el.addEventListener("click", () => {
          userTouched = performance.now();
          const id = el.dataset.tid;
          saved.has(id) ? saved.delete(id) : saved.add(id);
          render();
        });
      });
    };
    tabs.forEach(b => b.addEventListener("click", () => { userTouched = performance.now(); tab = b.dataset.pt; render(); }));
    render();

    // Autonomous Ghost Finger demo when idle
    if (!reduce) {
      let step = 0;
      setInterval(() => {
        if (performance.now() - userTouched < 6000) return;
        const idx = step++ % 4;
        if (idx === 0) {
          tab = "live"; render();
          finger.style.left = "74px"; finger.style.top = "92px"; finger.classList.add("on");
          setTimeout(() => { finger.classList.add("tap"); saved.add("t1"); render(); setTimeout(() => finger.classList.remove("tap"), 180); }, 450);
        } else if (idx === 1) {
          finger.style.left = "182px"; finger.style.top = "182px";
          setTimeout(() => { finger.classList.add("tap"); saved.add("t4"); render(); setTimeout(() => finger.classList.remove("tap"), 180); }, 450);
        } else if (idx === 2) {
          finger.style.left = "128px"; finger.style.top = "268px";
          setTimeout(() => { finger.classList.add("tap"); tab = "saved"; render(); setTimeout(() => finger.classList.remove("tap"), 180); }, 450);
        } else {
          finger.classList.remove("on");
          saved.clear(); tab = "live"; render();
        }
      }, 2400);
    }
  })();

  // =========================================================
  // 8. AI BENTO CARD 03: VISUAL 4-STAGE FRAME → CODE → GIT → PR
  // =========================================================
  (() => {
    const view = $("prView"), dots = [...document.querySelectorAll("#prDots button")];
    if (!view) return;
    const STAGES = [
      `<div class="pr-panel">
        <div style="font:600 11px var(--mono);color:var(--g);margin-bottom:10px">ARCHITECTURE · ROUTER TIERS</div>
        <div class="tier-cards">
          <div class="tier-c"><b>8B</b><span>Fast Tier</span><small>18ms · extract</small></div>
          <div class="tier-c hi"><b>32B</b><span>Code Tier</span><small>78ms · tool-use</small></div>
          <div class="tier-c"><b>70B</b><span>Reason Tier</span><small>112ms · multi-hop</small></div>
        </div>
      </div>`,
      `<div class="pr-panel dark"><pre style="margin:0;white-space:pre-wrap"><span class="cm"># router.py — Roman Ifat</span>
<span class="kw">def</span> <span class="fn">route_query</span>(prompt: str) -&gt; ModelTier:
  score = classifier.predict(prompt)
  <span class="kw">if</span> score &lt; <span class="str">0.35</span>: <span class="kw">return</span> TIER_8B_FP8
  <span class="kw">return</span> TIER_70B_SPECULATIVE</pre></div>`,
      `<div class="pr-panel dark"><pre style="margin:0;white-space:pre-wrap"><span class="cm">❯ git commit -m "feat(router): fp8 tiers"</span>
[main 9c4f1e2] 3 files, +148 −12
<span class="cm">❯ git push origin feat/fp8-router</span>
<span class="str">✓</span> canary deployed · 1,240 evals running</pre></div>`,
      `<div class="pr-panel">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
          <strong style="font:700 14px var(--display)">feat(router): fp8 tiers #482</strong>
          <span style="font:700 11px var(--mono);background:#dcfce7;color:#15803d;padding:3px 9px;border-radius:999px">Approved ✓</span>
        </div>
        <div style="display:grid;gap:6px;font:600 12px var(--mono)">
          <div style="background:#f6f2ff;padding:6px 10px;border-radius:8px;color:#15803d">✓ Build &amp; CUDA tests passed</div>
          <div style="background:#f6f2ff;padding:6px 10px;border-radius:8px;color:#15803d">✓ Golden evals 1,240 / 1,240</div>
          <div style="background:#f6f2ff;padding:6px 10px;border-radius:8px;color:#15803d">✓ p95 latency 112ms · 0 drift</div>
        </div>
      </div>`
    ];
    let cur = 0, tm = 0;
    const show = i => { cur = i; view.innerHTML = STAGES[i]; dots.forEach((b, k) => b.classList.toggle("on", k === i)); };
    dots.forEach((b, i) => b.addEventListener("click", () => { clearInterval(tm); show(i); }));
    show(0);
    tm = setInterval(() => show((cur + 1) % 4), 3200);
  })();

  // =========================================================
  // 9. AI BENTO CARD 04: HOLD-TO-SHIP TENSOR FIELD CANVAS
  // =========================================================
  (() => {
    const stage = $("holdStage"), cv = $("fieldCv"), btn = $("holdBtn"), fill = $("holdFill"), lbl = $("holdLabel");
    if (!stage || !cv || !btn) return;
    const ctx = cv.getContext("2d");
    let holding = false, done = false, prog = 0, mx = -999, my = -999, waves = [];
    const resize = () => {
      const r = stage.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
      cv.width = Math.max(1, Math.round(r.width * dpr)); cv.height = Math.max(1, Math.round(r.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize(); addEventListener("resize", resize);

    const burst = () => {
      const cx = stage.clientWidth / 2, cy = stage.clientHeight / 2;
      waves.push({ t: performance.now(), x: cx, y: cy });
      ["✓", "FP8", "94.6%", "112ms", "CUDA", "vLLM", "✦", "PR#482", "∇", "200 OK"].forEach((g, k) => {
        const el = document.createElement("span"); el.className = "burst-glyph"; el.textContent = g;
        const a = (k / 10) * Math.PI * 2 + (Math.random() - .5) * .3, dist = 78 + Math.random() * 55;
        el.style.cssText = `left:${cx}px;top:${cy}px;--bx:${(Math.cos(a) * dist * 1.2).toFixed(1)}px;--by:${(Math.sin(a) * dist * .85).toFixed(1)}px;--br:${((k % 2 ? 1 : -1) * (8 + k * 2))}deg;color:${["#6d28d9", "#ec4899", "#16a34a", "#14111d"][k % 4]}`;
        stage.appendChild(el); setTimeout(() => el.remove(), 1150);
      });
    };
    const finish = () => {
      done = true; holding = false; btn.classList.remove("hold"); btn.classList.add("ok"); lbl.textContent = "Shipped ✓"; burst();
      setTimeout(() => { btn.classList.remove("ok"); lbl.textContent = "Hold to ship"; prog = 0; fill.style.width = "0%"; done = false; }, 2200);
    };
    const start = () => { if (!done) { holding = true; btn.classList.add("hold"); lbl.textContent = "Shipping..."; } };
    const stop = () => { if (!done) { holding = false; btn.classList.remove("hold"); lbl.textContent = "Hold to ship"; } };
    btn.addEventListener("pointerdown", e => { e.preventDefault(); btn.setPointerCapture(e.pointerId); start(); });
    btn.addEventListener("pointerup", stop); btn.addEventListener("pointercancel", stop);
    btn.addEventListener("keydown", e => { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); start(); } });
    btn.addEventListener("keyup", e => { if (e.key === " " || e.key === "Enter") stop(); });
    stage.addEventListener("pointermove", e => { const r = stage.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
    stage.addEventListener("pointerleave", () => { mx = -999; my = -999; });

    const loop = now => {
      const w = stage.clientWidth, h = stage.clientHeight; ctx.clearRect(0, 0, w, h);
      if (holding && !done) { prog = Math.min(1, prog + 0.019); fill.style.width = (prog * 100).toFixed(1) + "%"; if (prog >= 1) finish(); }
      else if (!done && prog > 0) { prog = Math.max(0, prog - 0.035); fill.style.width = (prog * 100).toFixed(1) + "%"; }
      const cx = w / 2, cy = h / 2, gap = 22, ax = holding ? cx : mx, ay = holding ? cy : my;
      for (let y = gap / 2; y < h; y += gap) for (let x = gap / 2; x < w; x += gap) {
        const dx = ax - x, dy = ay - y, dist = Math.hypot(dx, dy);
        const pull = ax > -500 ? Math.max(0, 1 - dist / (holding ? 240 : 130)) : 0;
        const ang = Math.atan2(dy, dx), len = 5 + pull * (holding ? 10 : 6);
        ctx.strokeStyle = pull > 0.15 ? `rgba(109, 40, 217, ${0.22 + pull * 0.65})` : "rgba(155, 139, 196, 0.35)";
        ctx.lineWidth = 1.6; ctx.beginPath();
        ctx.moveTo(x - Math.cos(ang) * len * .4, y - Math.sin(ang) * len * .4);
        ctx.lineTo(x + Math.cos(ang) * len * .6, y + Math.sin(ang) * len * .6); ctx.stroke();
      }
      waves = waves.filter(wv => now - wv.t < 900);
      for (const wv of waves) {
        const k = (now - wv.t) / 900; ctx.strokeStyle = `rgba(109, 40, 217, ${(1 - k) * 0.6})`;
        ctx.lineWidth = 2.5 * (1 - k); ctx.beginPath(); ctx.arc(wv.x, wv.y, 30 + k * 220, 0, Math.PI * 2); ctx.stroke();
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  })();

  // =========================================================
  // 10. SELECTED WORK LOCK BOX + CASE DRAWER + TENSORBOT
  // =========================================================
  (() => {
    const stage = $("workLockStage"), ico = $("lockIco"), form = $("lockForm"), pw = $("lockPw"), msg = $("lockMsg");
    stage?.addEventListener("pointermove", e => {
      const r = stage.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      if (ico) ico.style.transform = `translate(${(px * 16).toFixed(1)}px, ${(py * 10).toFixed(1)}px) rotate(${(px * 12).toFixed(1)}deg)`;
    });
    const unlock = () => {
      if (ico) ico.textContent = "🔓";
      if (msg) { msg.textContent = "Unlocked! Exploring public ML case studies below ↓"; msg.style.color = "#16a34a"; }
      $("workGrid")?.scrollIntoView({ behavior: "smooth", block: "center" });
    };
    form?.addEventListener("submit", e => {
      e.preventDefault();
      if ((pw.value || "").trim().toLowerCase() === "oqvian") unlock();
      else { msg.textContent = "Hint: try demo key 'oqvian' or click Preview below."; msg.style.color = "#e11d48"; }
    });
    $("previewUnlockBtn")?.addEventListener("click", unlock);

    const CASES = [
      { tag: "Inference · Systems", title: "Oqvian Multi-Model Router", facts: [["GPU Cost", "−41%"], ["p95 TTFT", "112ms"], ["Throughput", "2.6×"]], body: `<p><strong>Problem:</strong> Routing every request to a 70B model spiked tail latency and burned GPU budget.</p><p><strong>Architecture:</strong> Trained a 140M PyTorch complexity classifier routing simple queries to FP8 8B while reserving 70B + speculative decoding for deep reasoning.</p><p><strong>Outcome:</strong> −41% GPU spend, 112ms p95 TTFT, zero quality regression on 1,240 golden evals.</p>` },
      { tag: "RAG · Verification", title: "Grounded Citation Engine", facts: [["Hallucinations", "−78%"], ["Recall@8", "96.2%"], ["Rerank", "14ms"]], body: `<p><strong>Problem:</strong> Dense retrieval alone missed exact identifiers and clauses, causing plausible fabrications.</p><p><strong>Architecture:</strong> Hybrid BM25 + BGE-M3 dense retrieval, reciprocal rank fusion, cross-encoder reranking, and claim-level NLI verification.</p><p><strong>Outcome:</strong> 78% reduction in unsupported claims with clickable span-level citations.</p>` },
      { tag: "Fine-Tuning · Evals", title: "LoRA & Golden Eval Harness", facts: [["Pass@1", "94.6%"], ["Eval Cases", "1,240"], ["Regressions", "0"]], body: `<p><strong>Problem:</strong> Prompt tweaks fixed one edge case while silently breaking others in production.</p><p><strong>Architecture:</strong> Automated CI eval harness with 1,240 golden traces, schema assertions, calibrated rubrics, and reproducible LoRA/DPO runs.</p><p><strong>Outcome:</strong> Zero unverified deployments — every model checkpoint passes CI before canary rollout.</p>` }
    ];
    const drawer = $("drawer"), bg = $("drawerBg"), content = $("drawerContent");
    const openCase = i => {
      const c = CASES[i], next = (i + 1) % CASES.length;
      content.innerHTML = `
        <span style="font:600 11.5px var(--mono);color:var(--brand);background:var(--brand-soft);padding:4px 10px;border-radius:999px">${c.tag}</span>
        <h3 class="disp" style="font-size:30px;margin:14px 0 6px">${c.title}</h3>
        <div class="drawer-facts">${c.facts.map(([a, b]) => `<div><small>${a}</small><b>${b}</b></div>`).join("")}</div>
        <div style="font-size:15.5px;line-height:1.65;color:var(--muted)">${c.body}</div>
        <div style="margin-top:26px;padding-top:18px;border-top:1px solid var(--line);display:flex;justify-content:space-between;align-items:center">
          <span style="font:600 12px var(--mono);color:var(--g)">Next case</span>
          <button class="btn violet" type="button" id="nextCaseBtn" style="height:40px;font-size:13.5px">${CASES[next].title} →</button>
        </div>`;
      $("nextCaseBtn").onclick = () => { drawer.scrollTo({ top: 0, behavior: "smooth" }); openCase(next); };
      drawer.classList.add("open"); bg.classList.add("open"); document.body.classList.add("lock");
    };
    const closeCase = () => { drawer.classList.remove("open"); bg.classList.remove("open"); document.body.classList.remove("lock"); };
    document.querySelectorAll(".wcard").forEach(el => {
      el.addEventListener("click", () => openCase(Number(el.dataset.case)));
      el.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openCase(Number(el.dataset.case)); } });
    });
    $("drawerClose")?.addEventListener("click", closeCase);
    bg?.addEventListener("click", closeCase);
    addEventListener("keydown", e => { if (e.key === "Escape") closeCase(); });

    const MOODS = [["training", "M42 68 Q50 74 58 68"], ["inferring", "M44 70 L56 70"], ["evaluating", "M43 70 Q50 65 57 70"], ["celebrating", "M40 66 Q50 78 60 66"], ["debugging", "M43 72 Q50 67 57 72"], ["shipping", "M41 67 Q50 76 59 67"], ["thinking", "M45 70 Q50 70 55 68"], ["sleeping", "M45 71 Q50 73 55 71"]];
    let mi = 0;
    const hop = () => {
      mi = (mi + 1) % MOODS.length;
      $("buddyMood").textContent = "state: " + MOODS[mi][0];
      $("buddyMouth").setAttribute("d", MOODS[mi][1]);
      const st = $("buddyStage"); st.classList.remove("hop"); void st.offsetWidth; st.classList.add("hop");
      setTimeout(() => st.classList.remove("hop"), 320);
    };
    $("buddyBtn")?.addEventListener("click", hop);
    $("buddyStage")?.addEventListener("click", hop);
  })();

  // =========================================================
  // 11. SCROLL-TO-TIDY CUT-OUT SVG KNOLLING PLAYGROUND (#play)
  // =========================================================
  (() => {
    const track = $("knollTrack"), stage = $("knollStage"), host = $("knollItems");
    if (!track || !stage || !host) return;

    // 12 Custom Cut-out Illustrated SVG Objects (NO generic boxes!)
    const ITEMS = [
      ["01 gpu", "H100 — FP8 horsepower", `<svg viewBox="0 0 96 96"><rect x="10" y="24" width="76" height="46" rx="10" fill="#1e1b2e" stroke="#14111d" stroke-width="3"/><circle cx="34" cy="47" r="14" fill="#2e2847" stroke="#8b5cf6" stroke-width="2.5"/><circle cx="34" cy="47" r="4" fill="#c4b5fd"/><rect x="55" y="34" width="22" height="5" rx="2.5" fill="#7c3aed"/><rect x="55" y="44" width="22" height="5" rx="2.5" fill="#a78bfa"/><rect x="55" y="54" width="16" height="5" rx="2.5" fill="#ddd6fe"/></svg>`],
      ["02 keyboard", "Mech keys — tactile build", `<svg viewBox="0 0 96 96"><rect x="8" y="28" width="80" height="40" rx="9" fill="#f5f3ff" stroke="#14111d" stroke-width="3"/><g fill="#14111d"><rect x="16" y="36" width="9" height="8" rx="2"/><rect x="28" y="36" width="9" height="8" rx="2"/><rect x="40" y="36" width="9" height="8" rx="2"/><rect x="52" y="36" width="9" height="8" rx="2"/><rect x="64" y="36" width="16" height="8" rx="2" fill="#6d28d9"/><rect x="16" y="49" width="14" height="8" rx="2"/><rect x="33" y="49" width="30" height="8" rx="2" fill="#8b5cf6"/><rect x="66" y="49" width="14" height="8" rx="2"/></g></svg>`],
      ["03 matcha", "Iced matcha — afternoon fuel", `<svg viewBox="0 0 96 96"><path d="M28 28 L68 28 L62 80 C61 84 35 84 34 80 Z" fill="#86efac" stroke="#14111d" stroke-width="3"/><path d="M28 28 L68 28 L66 44 L30 44 Z" fill="#ecfdf5" opacity=".75"/><rect x="24" y="23" width="48" height="7" rx="3.5" fill="#fff" stroke="#14111d" stroke-width="2.5"/><line x1="54" y1="8" x2="48" y2="56" stroke="#6d28d9" stroke-width="4" stroke-linecap="round"/></svg>`],
      ["04 espresso", "Espresso — morning training", `<svg viewBox="0 0 96 96"><path d="M24 34 H64 V58 C64 71 54 78 44 78 C34 78 24 71 24 58 Z" fill="#fff" stroke="#14111d" stroke-width="3"/><path d="M64 40 H72 C77 40 77 54 72 54 H64" fill="none" stroke="#14111d" stroke-width="3"/><ellipse cx="44" cy="34" rx="20" ry="5" fill="#78350f" stroke="#14111d" stroke-width="2.5"/><path d="M36 22 Q39 15 36 10 M48 22 Q51 15 48 10" stroke="#a78bfa" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`],
      ["05 headphones", "Headphones — focus mode: on", `<svg viewBox="0 0 96 96"><path d="M20 52 C20 26 76 26 76 52" fill="none" stroke="#14111d" stroke-width="6" stroke-linecap="round"/><rect x="14" y="48" width="16" height="28" rx="8" fill="#6d28d9" stroke="#14111d" stroke-width="3"/><rect x="66" y="48" width="16" height="28" rx="8" fill="#6d28d9" stroke="#14111d" stroke-width="3"/></svg>`],
      ["06 glasses", "Blue-light lenses — late nights", `<svg viewBox="0 0 96 96"><rect x="10" y="36" width="32" height="24" rx="9" fill="#c4b5fd" fill-opacity=".65" stroke="#14111d" stroke-width="3.5"/><rect x="54" y="36" width="32" height="24" rx="9" fill="#c4b5fd" fill-opacity=".65" stroke="#14111d" stroke-width="3.5"/><path d="M42 46 Q48 42 54 46" fill="none" stroke="#14111d" stroke-width="3.5"/></svg>`],
      ["07 terminal", "Terminal — tmux + neovim", `<svg viewBox="0 0 96 96"><rect x="12" y="18" width="72" height="58" rx="12" fill="#171326" stroke="#14111d" stroke-width="3"/><path d="M24 40 L34 48 L24 56" fill="none" stroke="#a78bfa" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><line x1="40" y1="56" x2="58" y2="56" stroke="#86efac" stroke-width="4" stroke-linecap="round"/></svg>`],
      ["08 tensor", "Tensor cube — latent space", `<svg viewBox="0 0 96 96"><polygon points="48,12 80,30 80,66 48,84 16,66 16,30" fill="#8b5cf6" stroke="#14111d" stroke-width="3"/><polygon points="48,12 80,30 48,48 16,30" fill="#ddd6fe" stroke="#14111d" stroke-width="2.5"/><line x1="48" y1="48" x2="48" y2="84" stroke="#14111d" stroke-width="2.5"/></svg>`],
      ["09 notebook", "Notebook — architecture sketches", `<svg viewBox="0 0 96 96"><rect x="20" y="14" width="56" height="68" rx="8" fill="#ede9fe" stroke="#14111d" stroke-width="3"/><line x1="30" y1="14" x2="30" y2="82" stroke="#6d28d9" stroke-width="3"/><line x1="38" y1="34" x2="66" y2="34" stroke="#14111d" stroke-width="2.5"/><line x1="38" y1="46" x2="62" y2="46" stroke="#14111d" stroke-width="2.5"/><line x1="38" y1="58" x2="54" y2="58" stroke="#6d28d9" stroke-width="2.5"/></svg>`],
      ["10 ramen", "Ramen — post-deploy ritual", `<svg viewBox="0 0 96 96"><path d="M16 48 H80 C78 72 64 80 48 80 C32 80 18 72 16 48 Z" fill="#1e1b2e" stroke="#14111d" stroke-width="3"/><ellipse cx="48" cy="48" rx="32" ry="9" fill="#fde68a" stroke="#14111d" stroke-width="2.5"/><circle cx="38" cy="47" r="6" fill="#fff" stroke="#f59e0b" stroke-width="2"/><line x1="48" y1="16" x2="78" y2="42" stroke="#6d28d9" stroke-width="3.5" stroke-linecap="round"/><line x1="56" y1="14" x2="82" y2="38" stroke="#a78bfa" stroke-width="3.5" stroke-linecap="round"/></svg>`],
      ["11 dumbbell", "Dumbbell — gym before stand-up", `<svg viewBox="0 0 96 96"><rect x="28" y="44" width="40" height="8" rx="4" fill="#a78bfa" stroke="#14111d" stroke-width="2.5"/><rect x="16" y="28" width="14" height="40" rx="5" fill="#1e1b2e" stroke="#14111d" stroke-width="3"/><rect x="66" y="28" width="14" height="40" rx="5" fill="#1e1b2e" stroke="#14111d" stroke-width="3"/></svg>`],
      ["12 guitar", "Strat — after-hours ideas", `<svg viewBox="0 0 96 96"><path d="M36 52 C20 56 18 76 34 82 C48 87 60 74 54 60 Z" fill="#c4b5fd" stroke="#14111d" stroke-width="3"/><line x1="46" y1="54" x2="76" y2="18" stroke="#14111d" stroke-width="6" stroke-linecap="round"/><circle cx="78" cy="16" r="5" fill="#6d28d9" stroke="#14111d" stroke-width="2.5"/></svg>`]
    ];

    const APPS = [
      ["01 pytorch", "PyTorch", "#ee4c2c", "PT"], ["02 python", "Python", "#3776ab", "Py"],
      ["03 cuda", "CUDA", "#76b900", "CU"], ["04 vllm", "vLLM", "#6d28d9", "vL"],
      ["05 hf", "HuggingFace", "#f59e0b", "HF"], ["06 langgraph", "LangGraph", "#0f766e", "LG"],
      ["07 ray", "Ray", "#0284c7", "Ry"], ["08 docker", "Docker", "#2563eb", "Dk"],
      ["09 k8s", "Kubernetes", "#4f46e5", "K8"], ["10 wandb", "W&B", "#eab308", "WB"],
      ["11 pg", "Postgres", "#336791", "PG"], ["12 fastapi", "FastAPI", "#059669", "FA"]
    ].map(([id, tip, col, abbr]) => [
      id, tip,
      `<svg viewBox="0 0 96 96"><rect x="12" y="12" width="72" height="72" rx="22" fill="${col}" stroke="#14111d" stroke-width="3"/><text x="48" y="57" text-anchor="middle" fill="#fff" font-family="Bricolage Grotesque,sans-serif" font-weight="800" font-size="28">${abbr}</text></svg>`
    ]);

    let mode = "items", autoOn = false, objs = [], topZ = 10, userMessed = false;

    const gridPos = (i, total) => {
      const sw = stage.clientWidth, sh = stage.clientHeight;
      const cols = sw < 600 ? 3 : sw < 860 ? 4 : 6;
      const rows = Math.ceil(total / cols);
      const iw = 112, ih = 112, gap = 32;
      const gw = cols * iw + (cols - 1) * gap, gh = rows * ih + (rows - 1) * gap;
      const sx = Math.max(16, (sw - gw) / 2), sy = Math.max(58, (sh - gh) / 2 + 12);
      return { x: sx + (i % cols) * (iw + gap), y: sy + Math.floor(i / cols) * (ih + gap) };
    };

    const setPos = (o, x, y, rot, smooth = false) => {
      o.x = x; o.y = y; o.rot = rot;
      o.el.classList.toggle("smooth", smooth);
      o.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg)`;
    };

    const applyTidy = (t, smooth = false) => {
      const k = easeIO(Math.max(0, Math.min(1, t)));
      objs.forEach((o, i) => {
        const g = gridPos(i, objs.length);
        const x = o.mx + (g.x - o.mx) * k;
        const y = o.my + (g.y - o.my) * k;
        const r = autoOn ? 0 : o.mrot * (1 - k);
        setPos(o, x, y, r, smooth);
      });
    };

    const build = key => {
      mode = key; userMessed = false; host.innerHTML = "";
      const list = key === "items" ? ITEMS : APPS;
      const sw = Math.max(300, stage.clientWidth - 128), sh = Math.max(220, stage.clientHeight - 138);
      objs = list.map(([lbl, tip, svg], idx) => {
        const el = document.createElement("div"); el.className = "k-obj";
        el.innerHTML = `<span class="k-tip">${tip}</span>${svg}<span class="k-idx">${lbl}</span>`;
        host.appendChild(el);
        const g = gridPos(idx, list.length);
        const o = {
          el, x: g.x, y: g.y, rot: 0,
          mx: 20 + ((idx * 173 + 47) % Math.max(80, Math.floor(sw))),
          my: 60 + ((idx * 97 + 29) % Math.max(80, Math.floor(sh))),
          mrot: ((idx % 2 ? 1 : -1) * (8 + (idx * 7) % 24))
        };
        el.addEventListener("pointerdown", e => {
          userMessed = true; autoOn = false;
          $("alBtn").classList.remove("on"); stage.classList.remove("al-on");
          el.classList.remove("smooth"); el.classList.add("dragging"); el.style.zIndex = String(++topZ);
          el.setPointerCapture(e.pointerId);
          const sr = stage.getBoundingClientRect(), ox = e.clientX - sr.left - o.x, oy = e.clientY - sr.top - o.y;
          const sx = e.clientX, sy = e.clientY;
          const mv = ev => setPos(o, Math.max(0, Math.min(stage.clientWidth - 112, ev.clientX - sr.left - ox)), Math.max(46, Math.min(stage.clientHeight - 112, ev.clientY - sr.top - oy)), o.rot, false);
          const up = ev => {
            el.classList.remove("dragging"); el.removeEventListener("pointermove", mv); el.removeEventListener("pointerup", up);
            if (Math.hypot(ev.clientX - sx, ev.clientY - sy) < 6) {
              el.classList.add("pop"); setPos(o, o.x, o.y - 8, o.rot + (Math.random() > .5 ? 10 : -10), true);
              setTimeout(() => el.classList.remove("pop"), 1200);
            }
          };
          el.addEventListener("pointermove", mv); el.addEventListener("pointerup", up);
        });
        return o;
      });
      onKnollScroll();
    };

    onKnollScroll = () => {
      if (!objs.length || userMessed || autoOn) return;
      const r = track.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (-r.top + VH() * 0.25) / Math.max(1, track.offsetHeight - VH() * 0.7)));
      applyTidy(seg(p, 0.08, 0.72), false);
    };

    document.querySelectorAll("[data-kmode]").forEach(b => b.addEventListener("click", () => {
      document.querySelectorAll("[data-kmode]").forEach(x => x.classList.toggle("on", x === b));
      build(b.dataset.kmode);
    }));
    $("alBtn")?.addEventListener("click", () => {
      autoOn = !autoOn; userMessed = false;
      $("alBtn").classList.toggle("on", autoOn); stage.classList.toggle("al-on", autoOn);
      applyTidy(1, true);
    });
    $("vacBtn")?.addEventListener("click", () => {
      userMessed = false; applyTidy(1, true);
    });

    build("items");
    addEventListener("resize", () => { if (autoOn || !userMessed) applyTidy(1, false); });
  })();

  // =========================================================
  // 12. LIVE 24H TIMELINE WORLD CLOCKS + GIANT WORDMARK (#contact)
  // =========================================================
  (() => {
    const rows = $("tzRows");
    if (rows) {
      const CITIES = [
        ["Dhaka", "Asia/Dhaka", "🇧🇩", true, "-2deg", 62.5],
        ["London", "Europe/London", "🇬🇧", false, "1.5deg", 54.1],
        ["New York", "America/New_York", "🇺🇸", false, "-1deg", 33.3],
        ["San Francisco", "America/Los_Angeles", "🇺🇸", false, "2deg", 20.8]
      ];
      const fmts = CITIES.map(c => new Intl.DateTimeFormat("en-GB", { timeZone: c[1], hour: "2-digit", minute: "2-digit", hourCycle: "h23" }));
      const mood = m => m < 420 ? "🌙 asleep" : m < 540 ? "☕ coffee first" : m < 720 ? "💻 heads-down" : m < 780 ? "🥢 lunch" : m < 1080 ? "🎧 in the zone" : m < 1320 ? "🍝 offline" : "🌙 asleep";

      const update = () => {
        const now = new Date();
        rows.innerHTML = CITIES.map((c, i) => {
          const parts = fmts[i].formatToParts(now);
          const hh = Number(parts.find(x => x.type === "hour").value);
          const mm = Number(parts.find(x => x.type === "minute").value);
          const mins = hh * 60 + mm;
          const pct = (mins / 14.4).toFixed(2);
          const str = `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
          return `<div class="tzc${c[3] ? " home" : ""}" style="--kr:${c[4]}">
            ${c[3] ? '<span class="hq">home base</span>' : ""}
            <div class="tzc-h"><span>${c[0]}</span><span>${c[2]}</span></div>
            <div class="tzc-t">${str}</div>
            <span class="tzc-m">${mood(mins)}</span>
            <div class="tzc-d" title="Workday 9–18 local; pink dot = now; outline = overlap">
              <i style="left:37.5%;width:37.5%"></i>
              <u style="left:${c[5]}%;width:16.6%"></u>
              <b style="left:${pct}%"></b>
            </div>
          </div>`;
        }).join("");
      };
      update();
      setInterval(update, 30000);
    }

    const ft = $("ftWord");
    if (ft) ft.innerHTML = [..."Roman Ifat"].map(ch => ch === " " ? `<span style="width:.24em">&nbsp;</span>` : `<span>${ch}</span>`).join("");
  })();

  // Run initial scroll sync
  masterScroll();
})();
