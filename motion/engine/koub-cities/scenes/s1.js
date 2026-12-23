/* KOUB — «أي مدينة أنت؟» ريل موشن 30 ث بلا تصوير ولا صوت كلام.
   هوك ← كوب 3D بتصميم الغلاف ← المدن الثلاث ← تشويق ← الطلب من التلفون ← الختم والدعوة.
   الحقائق: الكوب 8.5 د.ب، توصيل مجاني داخل البحرين للطلبات من 17 د.ب، الطلب من koubbh.com. */
MOTION.scene({
  id: 's1', start: 0, end: 30,

  setup(ctx) {
    const { THREE, P } = ctx;
    const sleeve = ctx.img('sleeve');
    const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

    // قصاصات الطوابع من ملف الغلاف (إحداثيات الصورة 2350×1350)
    const crop = (x, y, w, h) => { const c = mk(w, h); c.getContext('2d').drawImage(sleeve, x, y, w, h, 0, 0, w, h); return c; };
    this.stamps = [
      { c: crop(96, 390, 680, 880), ar: 'المحرق', en: 'MUHARRAQ', tilt: -0.06 },
      { c: crop(600, 86, 770, 860), ar: 'الرفاع', en: 'AR’ RIFFA', tilt: 0.05 },
      { c: crop(1566, 340, 710, 860), ar: 'المنامة', en: 'MANAMA', tilt: -0.04 },
    ];
    // ختم «كوب» الدائري
    const pm = mk(440, 440), g = pm.getContext('2d');
    g.beginPath(); g.arc(220, 220, 214, 0, 6.2832); g.clip();
    g.drawImage(sleeve, 1290 - 214, 500 - 214, 428, 428, 6, 6, 428, 428);
    this.postmark = pm;
    // الشعار بلون العاج
    const lg = ctx.img('logo'), lc = mk(lg.width, lg.height), lx = lc.getContext('2d');
    lx.drawImage(lg, 0, 0); lx.globalCompositeOperation = 'source-in'; lx.fillStyle = P.ink; lx.fillRect(0, 0, lc.width, lc.height);
    this.logo = lc;

    // ── الكوب 3D: كوب ورق + غلاف الطوابع + غطا
    this.st = ctx.stage3D({ fov: 30, camera: [0, 0.25, 9], lookAt: [0, -0.1, 0], env: 'room', tone: 'neutral', exposure: 1.05 });
    const cup = new THREE.Group();
    const prof = [];
    for (let i = 0; i <= 24; i++) { const y = -1.3 + 2.6 * i / 24; prof.push(new THREE.Vector2(0.86 + 0.1077 * y, y)); }
    prof.push(new THREE.Vector2(1.04, 1.32), new THREE.Vector2(1.04, 1.36));
    const paper = new THREE.MeshStandardMaterial({ color: P.hi, roughness: 0.7, envMapIntensity: 0.55 });
    cup.add(new THREE.Mesh(new THREE.LatheGeometry(prof, 96), paper));
    const base = new THREE.Mesh(new THREE.CircleGeometry(0.72, 64), paper); base.rotation.x = Math.PI / 2; base.position.y = -1.3; cup.add(base);
    const tex = new THREE.Texture(sleeve); tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = THREE.RepeatWrapping; tex.repeat.x = 2; tex.anisotropy = 8; tex.needsUpdate = true;
    const rr = y => 0.86 + 0.1077 * y + 0.014;
    const band = new THREE.Mesh(new THREE.CylinderGeometry(rr(0.62), rr(-0.86), 1.48, 128, 1, true),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.62, envMapIntensity: 0.5 }));
    band.position.y = -0.12; cup.add(band);
    const lidM = new THREE.MeshStandardMaterial({ color: '#3A2C23', roughness: 0.38, envMapIntensity: 0.7 });
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.08, 0.14, 96), lidM); lid.position.y = 1.42; cup.add(lid);
    const dome = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.98, 0.16, 96), lidM); dome.position.y = 1.56; cup.add(dome);
    const sip = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.03, 0.12), new THREE.MeshStandardMaterial({ color: '#120D0A' })); sip.position.set(0, 1.645, 0.55); cup.add(sip);
    const key = new THREE.DirectionalLight('#FFF1DE', 1.6); key.position.set(-3, 4, 5); this.st.add(key);
    const rim = new THREE.DirectionalLight('#C49A68', 1.1); rim.position.set(4, 1, -3); this.st.add(rim);
    this.cup = this.st.add(cup);

    this.dust = ctx.particles2D({ count: 46, seed: 7, spawn: (i, r) => ({ x: r.range(60, 1020), y: r.range(200, 1700), vx: r.gauss() * 6, vy: -r.range(8, 22), r: r.range(1.5, 3.5), color: P.acc, delay: 0, life: 40 }) });
  },

  draw(t, lt, ctx) {
    const { X, P, at, E, clamp, lerp } = ctx;
    const A = (c, a) => { const n = parseInt(c.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
    const win = (a, b) => t >= a && t < b;

    // ── خلفية: إسبريسو بتوهج دافي + حلقتين نحاس تدور
    const gr = X.createRadialGradient(540, 1000, 40, 540, 1000, 1250);
    gr.addColorStop(0, '#4A372B'); gr.addColorStop(0.55, P.bg); gr.addColorStop(1, '#1A130F');
    X.fillStyle = gr; X.fillRect(0, 0, 1080, 1920);
    X.save(); X.translate(540, 1000); X.rotate(t * 0.05); X.strokeStyle = A(P.acc, 0.07); X.lineWidth = 2;
    X.setLineDash([2, 14]); X.beginPath(); X.arc(0, 0, 640, 0, 6.2832); X.stroke(); X.setLineDash([]);
    X.beginPath(); X.arc(0, 0, 820, 0, 6.2832); X.stroke(); X.restore();
    this.dust.draw(X, t, 0.35);

    // كتابة كلمة كلمة: تطلع من خط مخفي، وتطلع فوق عند الخروج
    const rise = (str, x, y, t0, t1, o = {}) => {
      if (t < t0 - 0.01 || t > t1 + 0.6) return;
      const L = ctx.text.layout(X, str, { family: 'body', weight: o.weight ?? 700, size: o.size || 90, maxWidth: o.maxWidth || 900 });
      const n = L.words.length;
      ctx.text.drawLayout(X, L, x, y, { color: o.color || P.ink, perWord: i => {
        const s = t0 + i * (o.stagger ?? 0.07), k = at(t, s, s + 0.5, 'expoOut');
        const ko = at(t, t1 + (n - 1 - i) * 0.03, t1 + (n - 1 - i) * 0.03 + 0.4, 'expoIn');
        if (k <= 0) return { alpha: 0 };
        if (ko > 0) return { clipUp: 'out', dy: -ko * L.size * 1.2 };
        return k < 1 ? { clipUp: 'in', dy: (1 - k) * L.size * 1.1 } : {};
      } });
    };
    const line = (x0, y0, x1, y1, k, c = P.acc, w = 4) => { if (k > 0) ctx.drawPath(X, [[x0, y0], [x1, y1]], k, { width: w, color: c, cap: 'round' }); };

    // ═══ 1) الهوك 0–3.4: «أي مدينة أنت؟»
    if (win(0, 3.6)) {
      const z = lerp(1.08, 1, at(t, 0, 1.2, 'expoOut'));
      X.save(); X.translate(540, 900); X.scale(z, z); X.translate(-540, -900);
      rise('أي مدينة', 540, 760, 0.02, 3.05, { size: 168, stagger: 0.12 });
      rise('أنت؟', 540, 1000, 0.3, 3.1, { size: 250, color: P.acc, weight: 700 });
      X.restore();
      if (t > 0.85 && t < 3.3) ctx.text.slot(X, t, [[0.85, 'المحرق'], [1.45, 'الرفاع'], [2.05, 'المنامة'], [2.65, '؟']], { x: 540, y: 1260, size: 84, family: 'body', weight: 400, color: P.hi });
      line(700, 1310, 380, 1310, at(t, 0.8, 1.3, 'expoOut') - at(t, 3.0, 3.35, 'expoIn'), A(P.acc, 0.8), 3);
    }

    // ═══ 2) الكوب 3D 3.2–9.3
    const cupIn = at(t, 3.2, 4.2, 'expoOut'), cupOut = at(t, 8.8, 9.35, 'expoIn');
    const endIn = at(t, 25.0, 26.0, 'expoOut');
    if (win(3.2, 9.4) || t >= 25.0) {
      const hero = t < 10;
      const k = hero ? cupIn * (1 - cupOut) : endIn;
      const y = hero ? lerp(-5.2, -0.42, cupIn) + cupOut * 0.4 : lerp(-5, -1.2, endIn);
      const sc = hero ? lerp(0.55, 0.72, cupIn) * (1 - 0.7 * cupOut) : 0.45;
      this.cup.position.set(0, y, 0);
      this.cup.scale.setScalar(Math.max(0.001, sc));
      this.cup.rotation.set(0.08, (hero ? -1.2 + (t - 3.2) * 0.95 + cupOut * 4 : 0.4 + (t - 25) * 1.1), hero ? 0.05 * (1 - cupIn) : 0);
      // ظل تحت الكوب
      const sy = hero ? 1440 + (1 - cupIn) * 400 : 1665;
      const rw = hero ? 230 : 150; X.save(); X.globalAlpha = 0.45 * k; X.filter = 'blur(18px)'; X.fillStyle = '#000';
      X.beginPath(); X.ellipse(540, sy, rw, rw * 0.16, 0, 0, 6.2832); X.fill(); X.restore();
      if (k > 0.001) this.st.draw(X);
      if (hero) {
        rise('كل كوب', 540, 300, 3.7, 8.75, { size: 104 });
        rise('عليه مدينة من البحرين', 540, 420, 4.05, 8.8, { size: 70, color: P.acc, weight: 400 });
      }
    }

    // ═══ 3) المدن 9.2–16.2: ثلاث طوابع، كل وحدة 2.33 ث
    if (win(9.1, 16.4)) {
      const T0 = 9.2, D = 2.33;
      const head = at(t, 9.25, 9.8, 'expoOut') * (1 - at(t, 15.8, 16.2, 'expoIn'));
      if (head > 0) {
        ctx.text(X, 'المدن على الكوب', 540, 285, { family: 'body', weight: 400, size: 52, color: A(P.hi, head), align: 'center' });
        for (let i = 0; i < 3; i++) {
          const on = t >= T0 + i * D;
          X.fillStyle = on ? A(P.acc, head) : A(P.acc, 0.25 * head);
          X.beginPath(); X.arc(540 + (i - 1) * 34, 330, on ? 7 : 5, 0, 6.2832); X.fill();
        }
      }
      this.stamps.forEach((s, i) => {
        const a = T0 + i * D, b = a + D;
        const kin = at(t, a - 0.1, a + 0.55, 'backOut'), kout = at(t, b - 0.3, b + 0.15, 'expoIn');
        if (kin <= 1e-6 || kout >= 1) return;
        const w = 600, h = w * s.c.height / s.c.width, cx = 540 + (1 - kin) * 760 - kout * 900, cy = 860;
        X.save(); X.translate(cx, cy); X.rotate(s.tilt + (1 - kin) * 0.35 - kout * 0.4);
        const sc = lerp(1.18, 1, at(t, a, a + 0.6, 'expoOut')) * (1 + 0.025 * (t - a)); X.scale(sc, sc);
        X.shadowColor = 'rgba(0,0,0,.45)'; X.shadowBlur = 50; X.shadowOffsetY = 24;
        X.fillStyle = '#ECDED4'; X.fillRect(-w / 2 - 16, -h / 2 - 16, w + 32, h + 32);
        X.shadowColor = 'transparent'; X.drawImage(s.c, -w / 2, -h / 2, w, h);
        X.restore();
        rise(s.ar, 540, 1395, a + 0.2, b - 0.4, { size: 120 });
        const ke = at(t, a + 0.45, a + 0.9) * (1 - at(t, b - 0.35, b - 0.1));
        if (ke > 0) ctx.text(X, s.en, 540, 1475, { family: 'num', weight: 500, size: 40, color: A(P.acc, ke), dir: 'ltr', align: 'center', letterSpacing: 8 });
      });
    }

    // ═══ 4) تشويق 16.1–18.6: «وأحلى شي؟»
    if (win(16.1, 18.8)) {
      const kk = at(t, 16.7, 17.5, 'expoInOut'), out = at(t, 18.15, 18.55, 'expoIn');
      X.save(); X.globalAlpha = at(t, 16.15, 16.5) * (1 - out); X.translate(0, -out * 120);
      ctx.text.drawKashida(X, 'وأحلى شي؟', 540, 960, 900, { family: 'body', weight: 700, size: 170, color: P.ink }, kk);
      X.restore();
      const p = ctx.beatPulse(t, 7);
      X.fillStyle = A(P.acc, (1 - out) * at(t, 17.4, 17.7)); X.beginPath(); X.arc(540, 1120, 12 + 6 * p, 0, 6.2832); X.fill();
    }

    // ═══ 5) الطلب 18.5–25
    if (win(18.4, 25.2)) {
      const out = at(t, 24.55, 25.0, 'expoIn');
      X.save(); X.translate(0, -out * 140); X.globalAlpha = 1 - out;
      rise('اطلبه من تلفونك', 540, 300, 18.55, 30, { size: 92 });
      // إطار جوال يترسم
      const px = 300, py = 400, pw = 480, ph = 820, r = 64;
      const kp = at(t, 18.7, 19.5, 'cubicInOut');
      const path = `M ${px + pw / 2} ${py} L ${px + pw - r} ${py} Q ${px + pw} ${py} ${px + pw} ${py + r} L ${px + pw} ${py + ph - r} Q ${px + pw} ${py + ph} ${px + pw - r} ${py + ph} L ${px + r} ${py + ph} Q ${px} ${py + ph} ${px} ${py + ph - r} L ${px} ${py + r} Q ${px} ${py} ${px + r} ${py} Z`;
      X.fillStyle = A('#000000', 0.25 * at(t, 19.2, 19.6)); X.beginPath(); X.roundRect(px, py, pw, ph, r); X.fill();
      ctx.drawPath(X, path, kp, { width: 7, color: P.acc, cap: 'round' });
      X.fillStyle = A(P.acc, at(t, 19.4, 19.7)); X.beginPath(); X.roundRect(px + pw / 2 - 50, py + 22, 100, 14, 7); X.fill();
      const ku = at(t, 19.5, 19.9, 'expoOut');
      if (ku > 0) {
        X.fillStyle = A(P.hi, 0.12 * ku); X.beginPath(); X.roundRect(px + 40, py + 80, pw - 80, 70, 35); X.fill();
        ctx.text(X, 'koubbh.com', px + pw / 2, py + 128, { family: 'num', weight: 600, size: 36, color: A(P.ink, ku), dir: 'ltr', align: 'center' });
      }
      const steps = ['اختار مدينتك', 'أضف للسلة', 'ادفع وخلاص'];
      steps.forEach((s, i) => {
        const a = 20.0 + i * 0.75, k = at(t, a, a + 0.4, 'backOut');
        if (k <= 1e-6) return;
        const yy = py + 280 + i * 170;
        X.save(); X.globalAlpha *= clamp(k); X.translate((1 - k) * -60, 0);
        X.fillStyle = A(P.hi, 0.08); X.beginPath(); X.roundRect(px + 34, yy - 62, pw - 68, 110, 26); X.fill();
        ctx.text(X, s, px + pw - 70, yy + 12, { family: 'body', weight: 700, size: 46, color: P.ink, align: 'right' });
        const kc = at(t, a + 0.3, a + 0.6, 'backOut');
        X.fillStyle = P.acc; X.beginPath(); X.arc(px + 92, yy - 6, 30 * kc, 0, 6.2832); X.fill();
        if (kc > 0.5) ctx.drawPath(X, [[px + 78, yy - 6], [px + 89, yy + 6], [px + 108, yy - 16]], at(t, a + 0.45, a + 0.7), { width: 7, color: P.bg, cap: 'round' });
        X.restore();
      });
      // السعر والتوصيل
      const kpz = at(t, 22.4, 22.9, 'expoOut');
      if (kpz > 0) {
        const v = (8.5 * at(t, 22.4, 23.2, 'expoOut')).toFixed(1);
        ctx.text(X, 'الكوب بـ ' + v + ' د.ب', 540, 1360, { family: 'body', weight: 700, size: 78, color: A(P.acc, kpz), align: 'center' });
      }
      rise('توصيل مجاني داخل البحرين للطلبات من 17 د.ب', 540, 1460, 23.1, 30, { size: 40, color: P.hi, weight: 400, stagger: 0.04 });
      X.restore();
    }

    // ═══ 6) الختام 25–30: ختم «كوب» ينطبع + الدعوة
    if (t >= 24.9) {
      const ks = at(t, 25.15, 25.5, 'expoIn');      // الختم ينزل
      const land = 25.5, shake = t > land ? Math.exp(-(t - land) * 9) * Math.sin((t - land) * 70) * 10 : 0;
      if (t > 25.15) {
        const s = lerp(2.4, 1, ks), rz = lerp(0.5, -0.12, ks);
        X.save(); X.translate(540 + shake, 520); X.rotate(rz); X.scale(s, s); X.globalAlpha = clamp(ks * 1.4);
        X.shadowColor = 'rgba(0,0,0,.5)'; X.shadowBlur = 40 * ks; X.shadowOffsetY = 16 * ks;
        X.drawImage(this.postmark, -200, -200, 400, 400); X.restore();
        if (t > land) { const kr = at(t, land, land + 0.5, 'expoOut'); X.strokeStyle = A(P.acc, 0.6 * (1 - kr)); X.lineWidth = 6; X.beginPath(); X.arc(540, 520, 210 + 160 * kr, 0, 6.2832); X.stroke(); }
      }
      rise('اطلب كوبك الحين', 540, 860, 25.75, 99, { size: 104 });
      const ku = at(t, 26.2, 26.7, 'expoOut');
      if (ku > 0) ctx.text(X, 'koubbh.com', 540, 975, { family: 'num', weight: 700, size: 76, color: A(P.acc, ku), dir: 'ltr', align: 'center' });
      line(760, 1005, 320, 1005, at(t, 26.4, 26.9, 'expoOut'), P.acc, 4);
      const kh = at(t, 26.8, 27.3);
      if (kh > 0) ctx.text(X, '@koub.bh', 540, 1065, { family: 'num', weight: 500, size: 42, color: A(P.hi, 0.8 * kh), dir: 'ltr', align: 'center' });
    }

    // فلاش خفيف بين الفصول
    [3.3, 9.2, 16.15, 18.5, 25.0].forEach(c => { const f = 1 - clamp(Math.abs(t - c) / 0.12); if (f > 0) { X.fillStyle = A(P.hi, 0.12 * f); X.fillRect(0, 0, 1080, 1920); } });
  },
});
