// ============================================
// Gradient Mesh — Hero Background
// Soft-edged clipped planes + glows for dimensional look.
// Planes are blurred to avoid hard geometric edges.
// ============================================

(function () {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');

  // Offscreen buffer for blurring clipped planes
  const buf = document.createElement('canvas');
  const bCtx = buf.getContext('2d');

  // Soft radial glow
  function glow(target, cx, cy, rx, ry, stops, angle) {
    const r = Math.max(rx, ry);
    const grad = target.createRadialGradient(cx, cy, 0, cx, cy, r);
    stops.forEach(([o, c]) => grad.addColorStop(o, c));
    target.save();
    target.translate(cx, cy);
    if (angle) target.rotate(angle);
    target.scale(rx / r, ry / r);
    target.translate(-cx, -cy);
    target.fillStyle = grad;
    target.fillRect(cx - r * 2, cy - r * 2, r * 4, r * 4);
    target.restore();
  }

  // Draw a gradient inside a polygon, blur it, then composite onto main canvas
  function softPlane(points, fillFn, blurRadius) {
    buf.width = canvas.width;
    buf.height = canvas.height;
    bCtx.clearRect(0, 0, buf.width, buf.height);

    // Clip and fill on buffer
    bCtx.save();
    bCtx.beginPath();
    bCtx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) bCtx.lineTo(points[i][0], points[i][1]);
    bCtx.closePath();
    bCtx.clip();
    fillFn(bCtx);
    bCtx.restore();

    // Draw blurred buffer onto main canvas
    ctx.save();
    ctx.filter = 'blur(' + blurRadius + 'px)';
    ctx.drawImage(buf, 0, 0);
    ctx.filter = 'none';
    ctx.restore();
  }

  function paintScene(w, h, t) {
    const d1 = Math.sin(t * 0.00025) * 0.02;
    const d2 = Math.cos(t * 0.0002) * 0.02;
    const d3 = Math.sin(t * 0.00018 + 1) * 0.015;
    const d4 = Math.cos(t * 0.00022 + 2) * 0.015;

    // Scale blur up when canvas is CSS-oversized (e.g. 300% on mobile)
    const cssScale = Math.max(1, w / window.innerWidth);
    const blur = Math.max(18, w * 0.022) * cssScale;

    // ========== BASE ==========
    ctx.fillStyle = '#080c22';
    ctx.fillRect(0, 0, w, h);

    // ========== PLANE: Dark blue shape — upper-right ==========
    softPlane([
      [w * 0.38, -h * 0.1],
      [w * 1.15, -h * 0.1],
      [w * 1.15, h * 0.6],
      [w * 0.65, h * 0.48 + d2 * h],
      [w * 0.42, h * 0.33 + d1 * h],
      [w * 0.28, h * 0.18],
    ], (c) => {
      const grad = c.createLinearGradient(w * 0.35, 0, w, h * 0.5);
      grad.addColorStop(0, '#0e1538');
      grad.addColorStop(0.5, '#111a45');
      grad.addColorStop(1, '#0c1232');
      c.fillStyle = grad;
      c.fillRect(0, 0, w, h);
    }, blur);

    // ========== PLANE: Main light band — diagonal sweep ==========
    const eY = h * (0.56 + d1);

    softPlane([
      [-w * 0.15, eY + h * 0.15],
      [w * 0.15, eY + h * 0.06],
      [w * 0.32, eY + d2 * h],
      [w * 0.55, eY - h * 0.05 + d3 * h],
      [w * 0.8, eY - h * 0.07 + d1 * h],
      [w * 1.15, eY - h * 0.02],
      [w * 1.15, h * 1.15],
      [-w * 0.15, h * 1.15],
    ], (c) => {
      // Vertical: teal → white
      const vGrad = c.createLinearGradient(0, eY - h * 0.07, 0, h);
      vGrad.addColorStop(0, '#5ba39a');
      vGrad.addColorStop(0.1, '#78b8af');
      vGrad.addColorStop(0.22, '#a0d2ca');
      vGrad.addColorStop(0.38, '#c8e5df');
      vGrad.addColorStop(0.55, '#e8f2f0');
      vGrad.addColorStop(0.75, '#f8fbfb');
      vGrad.addColorStop(0.9, '#ffffff');
      vGrad.addColorStop(1, '#ecf0f2');
      c.fillStyle = vGrad;
      c.fillRect(0, 0, w, h);

      // Horizontal: brighter teal on right
      const hGrad = c.createLinearGradient(0, 0, w, 0);
      hGrad.addColorStop(0, 'rgba(170, 185, 195, 0.25)');
      hGrad.addColorStop(0.3, 'rgba(255, 255, 255, 0.05)');
      hGrad.addColorStop(0.55, 'rgba(130, 218, 210, 0.3)');
      hGrad.addColorStop(0.78, 'rgba(155, 230, 222, 0.4)');
      hGrad.addColorStop(1, 'rgba(85, 165, 158, 0.25)');
      c.fillStyle = hGrad;
      c.fillRect(0, 0, w, h);
    }, blur);

    // ========== PLANE: Upper-left darker area ==========
    softPlane([
      [-w * 0.1, -h * 0.1],
      [w * 0.52, -h * 0.1],
      [w * (0.4 + d3), h * (0.3 + d1)],
      [w * 0.12, h * 0.24],
      [-w * 0.1, h * 0.13],
    ], (c) => {
      const grad = c.createLinearGradient(0, 0, w * 0.45, h * 0.3);
      grad.addColorStop(0, 'rgba(6, 8, 22, 0.65)');
      grad.addColorStop(0.6, 'rgba(8, 12, 28, 0.3)');
      grad.addColorStop(1, 'rgba(10, 14, 32, 0)');
      c.fillStyle = grad;
      c.fillRect(0, 0, w, h);
    }, blur * 0.8);

    // ========== GLOWS on top of planes ==========

    // White focal point — center-left convergence
    glow(ctx,
      w * (0.3 + d1 * 0.5), h * (0.7 + d2 * 0.5),
      w * 0.2, h * 0.15,
      [
        [0, 'rgba(255, 255, 255, 0.9)'],
        [0.25, 'rgba(252, 255, 253, 0.65)'],
        [0.55, 'rgba(220, 240, 235, 0.25)'],
        [1, 'rgba(8, 12, 34, 0)'],
      ],
      0.15 + d3
    );

    // Bright teal — right-center
    glow(ctx,
      w * (0.7 + d3), h * (0.56 + d4),
      w * 0.28, h * 0.22,
      [
        [0, 'rgba(195, 248, 240, 0.55)'],
        [0.25, 'rgba(150, 228, 218, 0.35)'],
        [0.55, 'rgba(100, 190, 182, 0.12)'],
        [1, 'rgba(8, 12, 34, 0)'],
      ],
      -0.1
    );

    // Bottom white
    glow(ctx,
      w * (0.42 + d1 * 0.3), h * 0.96,
      w * 0.55, h * 0.18,
      [
        [0, 'rgba(255, 255, 255, 0.8)'],
        [0.35, 'rgba(242, 248, 247, 0.45)'],
        [0.7, 'rgba(200, 218, 215, 0.12)'],
        [1, 'rgba(8, 12, 34, 0)'],
      ],
      0
    );

    // Cool grey — bottom-left
    glow(ctx,
      w * (0.06 + d3 * 0.5), h * (0.92 + d4 * 0.3),
      w * 0.3, h * 0.28,
      [
        [0, 'rgba(175, 190, 205, 0.4)'],
        [0.45, 'rgba(155, 172, 188, 0.15)'],
        [1, 'rgba(8, 12, 34, 0)'],
      ],
      0.1
    );

    // Orange accent — bottom-right, large, vivid and smooth
    glow(ctx,
      w * (0.88 + d3 * 0.15), h * (0.88 + d4 * 0.08),
      w * 0.28, h * 0.4,
      [
        [0, 'rgba(255, 210, 60, 0.9)'],
        [0.06, 'rgba(250, 175, 45, 0.75)'],
        [0.12, 'rgba(242, 130, 35, 0.55)'],
        [0.2, 'rgba(232, 95, 28, 0.38)'],
        [0.3, 'rgba(215, 70, 22, 0.22)'],
        [0.42, 'rgba(185, 50, 18, 0.12)'],
        [0.55, 'rgba(145, 38, 15, 0.05)'],
        [0.7, 'rgba(95, 25, 12, 0.02)'],
        [0.85, 'rgba(50, 18, 10, 0.005)'],
        [1, 'rgba(8, 12, 34, 0)'],
      ],
      0.35 + d1
    );

    // Top vignette
    const topGrad = ctx.createLinearGradient(0, 0, 0, h * 0.32);
    topGrad.addColorStop(0, 'rgba(6, 8, 20, 0.4)');
    topGrad.addColorStop(1, 'rgba(6, 8, 20, 0)');
    ctx.fillStyle = topGrad;
    ctx.fillRect(0, 0, w, h * 0.32);
  }

  let lastW = 0, lastH = 0;

  function draw(time) {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (w === 0 || h === 0) { requestAnimationFrame(draw); return; }

    if (w !== lastW || h !== lastH) {
      canvas.width = w;
      canvas.height = h;
      lastW = w;
      lastH = h;
    }
    ctx.clearRect(0, 0, w, h);
    paintScene(w, h, time);
    requestAnimationFrame(draw);
  }

  requestAnimationFrame(draw);
})();

// ============================================
// Gradient Mesh — Proof Section Background
// Different palette: deep purple/indigo base with
// magenta/pink flow and cool blue accents.
// ============================================

(function () {
  const canvas = document.getElementById('proof-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const buf = document.createElement('canvas');
  const bCtx = buf.getContext('2d');

  function glow(target, cx, cy, rx, ry, stops, angle) {
    const r = Math.max(rx, ry);
    const grad = target.createRadialGradient(cx, cy, 0, cx, cy, r);
    stops.forEach(([o, c]) => grad.addColorStop(o, c));
    target.save();
    target.translate(cx, cy);
    if (angle) target.rotate(angle);
    target.scale(rx / r, ry / r);
    target.translate(-cx, -cy);
    target.fillStyle = grad;
    target.fillRect(cx - r * 2, cy - r * 2, r * 4, r * 4);
    target.restore();
  }

  function softPlane(points, fillFn, blurRadius) {
    buf.width = canvas.width;
    buf.height = canvas.height;
    bCtx.clearRect(0, 0, buf.width, buf.height);
    bCtx.save();
    bCtx.beginPath();
    bCtx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) bCtx.lineTo(points[i][0], points[i][1]);
    bCtx.closePath();
    bCtx.clip();
    fillFn(bCtx);
    bCtx.restore();
    ctx.save();
    ctx.filter = 'blur(' + blurRadius + 'px)';
    ctx.drawImage(buf, 0, 0);
    ctx.filter = 'none';
    ctx.restore();
  }

  // Random drift set once on page load
  const d1 = (Math.random() - 0.5) * 0.04;
  const d2 = (Math.random() - 0.5) * 0.04;
  const d3 = (Math.random() - 0.5) * 0.03;
  const d4 = (Math.random() - 0.5) * 0.03;

  function paintScene(w, h) {
    const cssScale = Math.max(1, w / window.innerWidth);
    const blur = Math.max(18, w * 0.022) * cssScale;

    // Same dark navy base
    ctx.fillStyle = '#080c22';
    ctx.fillRect(0, 0, w, h);

    // PLANE: Dark blue shape — lower-left (mirrored from hero)
    softPlane([
      [-w * 0.15, h * 0.4],
      [-w * 0.15, h * 1.1],
      [w * 0.65, h * 1.1],
      [w * (0.55 + d3), h * (0.52 + d1)],
      [w * 0.35, h * 0.42 + d2 * h],
    ], (c) => {
      const grad = c.createLinearGradient(0, h * 0.5, w * 0.6, h);
      grad.addColorStop(0, '#141d4a');
      grad.addColorStop(0.5, '#1a2558');
      grad.addColorStop(1, '#141d4a');
      c.fillStyle = grad;
      c.fillRect(0, 0, w, h);
    }, blur);

    // PLANE: Main light sweep — diagonal from upper-right to lower-left
    const eY = h * (0.52 + d1);

    softPlane([
      [w * 1.15, eY - h * 0.18],
      [w * 1.15, h * 1.15],
      [-w * 0.15, h * 1.15],
      [-w * 0.15, eY + h * 0.12],
      [w * 0.2, eY + h * 0.06 + d2 * h],
      [w * 0.45, eY - h * 0.02 + d3 * h],
      [w * 0.72, eY - h * 0.08 + d1 * h],
    ], (c) => {
      // Vertical: teal → white — full intensity
      const vGrad = c.createLinearGradient(0, eY - h * 0.08, 0, h);
      vGrad.addColorStop(0, '#5ba39a');
      vGrad.addColorStop(0.1, '#78b8af');
      vGrad.addColorStop(0.22, '#a0d2ca');
      vGrad.addColorStop(0.38, '#c8e5df');
      vGrad.addColorStop(0.55, '#e8f2f0');
      vGrad.addColorStop(0.75, '#f8fbfb');
      vGrad.addColorStop(0.9, '#ffffff');
      vGrad.addColorStop(1, '#ecf0f2');
      c.fillStyle = vGrad;
      c.globalAlpha = 0.65;
      c.fillRect(0, 0, w, h);
      c.globalAlpha = 1;

      // Horizontal: teal push on left (flipped from hero)
      const hGrad = c.createLinearGradient(0, 0, w, 0);
      hGrad.addColorStop(0, 'rgba(130, 218, 210, 0.2)');
      hGrad.addColorStop(0.25, 'rgba(155, 230, 222, 0.22)');
      hGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.04)');
      hGrad.addColorStop(0.8, 'rgba(170, 185, 195, 0.12)');
      hGrad.addColorStop(1, 'rgba(85, 165, 158, 0.1)');
      c.fillStyle = hGrad;
      c.fillRect(0, 0, w, h);
    }, blur);

    // PLANE: Lower-right subtle depth
    softPlane([
      [w * 0.5, h * 1.1],
      [w * 1.15, h * 1.1],
      [w * 1.15, h * 0.7],
      [w * (0.7 + d3), h * (0.78 + d1)],
    ], (c) => {
      const grad = c.createLinearGradient(w * 0.6, h, w, h * 0.7);
      grad.addColorStop(0, 'rgba(6, 8, 22, 0.3)');
      grad.addColorStop(0.6, 'rgba(8, 12, 28, 0.15)');
      grad.addColorStop(1, 'rgba(10, 14, 32, 0)');
      c.fillStyle = grad;
      c.fillRect(0, 0, w, h);
    }, blur * 0.8);

    // Navy overlay — minimal tint for text readability
    ctx.fillStyle = 'rgba(8, 12, 34, 0.15)';
    ctx.fillRect(0, 0, w, h);

    // GLOW: White focal point — right-center
    glow(ctx,
      w * (0.7 + d1 * 0.5), h * (0.48 + d2 * 0.5),
      w * 0.25, h * 0.2,
      [
        [0, 'rgba(255, 255, 255, 0.4)'],
        [0.25, 'rgba(252, 255, 253, 0.25)'],
        [0.55, 'rgba(220, 240, 235, 0.1)'],
        [1, 'rgba(8, 12, 34, 0)'],
      ],
      -0.15 + d3
    );

    // GLOW: Bright teal — left-center
    glow(ctx,
      w * (0.28 + d3), h * (0.55 + d4),
      w * 0.32, h * 0.26,
      [
        [0, 'rgba(195, 248, 240, 0.3)'],
        [0.25, 'rgba(150, 228, 218, 0.18)'],
        [0.55, 'rgba(100, 190, 182, 0.06)'],
        [1, 'rgba(8, 12, 34, 0)'],
      ],
      0.1
    );

    // GLOW: Bottom white
    glow(ctx,
      w * (0.55 + d1 * 0.3), h * 0.96,
      w * 0.55, h * 0.18,
      [
        [0, 'rgba(255, 255, 255, 0.3)'],
        [0.35, 'rgba(242, 248, 247, 0.12)'],
        [0.7, 'rgba(200, 218, 215, 0.04)'],
        [1, 'rgba(8, 12, 34, 0)'],
      ],
      0
    );

    // GLOW: Orange accent — upper-left (reduced)
    glow(ctx,
      w * (0.08 + d3 * 0.15), h * (0.12 + d4 * 0.08),
      w * 0.22, h * 0.3,
      [
        [0, 'rgba(255, 210, 60, 0.25)'],
        [0.08, 'rgba(250, 175, 45, 0.18)'],
        [0.16, 'rgba(242, 130, 35, 0.12)'],
        [0.26, 'rgba(232, 95, 28, 0.07)'],
        [0.38, 'rgba(215, 70, 22, 0.03)'],
        [0.52, 'rgba(185, 50, 18, 0.01)'],
        [1, 'rgba(8, 12, 34, 0)'],
      ],
      -0.3 + d1
    );

    // GLOW: Cool grey — bottom-right (reduced)
    glow(ctx,
      w * (0.9 + d3 * 0.5), h * (0.88 + d4 * 0.3),
      w * 0.3, h * 0.28,
      [
        [0, 'rgba(175, 190, 205, 0.15)'],
        [0.45, 'rgba(155, 172, 188, 0.05)'],
        [1, 'rgba(8, 12, 34, 0)'],
      ],
      -0.1
    );

    // Bottom vignette
    const botGrad = ctx.createLinearGradient(0, h, 0, h * 0.7);
    botGrad.addColorStop(0, 'rgba(6, 8, 20, 0.35)');
    botGrad.addColorStop(1, 'rgba(6, 8, 20, 0)');
    ctx.fillStyle = botGrad;
    ctx.fillRect(0, h * 0.7, w, h * 0.3);
  }

  function render() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (w === 0 || h === 0) return;

    canvas.width = w;
    canvas.height = h;
    paintScene(w, h);
  }

  render();
  window.addEventListener('resize', render);
})();

// ============================================
// Gradient Mesh — Reusable for page-hero & cta-band
// Same visual language as the hero mesh.
// Targets all canvas.mesh-canvas elements.
// ============================================

(function () {
  var meshCanvases = document.querySelectorAll('canvas.mesh-canvas');
  if (!meshCanvases.length) return;

  meshCanvases.forEach(function (canvas) {
    var ctx = canvas.getContext('2d');
    var buf = document.createElement('canvas');
    var bCtx = buf.getContext('2d');

    function glow(target, cx, cy, rx, ry, stops, angle) {
      var r = Math.max(rx, ry);
      var grad = target.createRadialGradient(cx, cy, 0, cx, cy, r);
      stops.forEach(function (s) { grad.addColorStop(s[0], s[1]); });
      target.save();
      target.translate(cx, cy);
      if (angle) target.rotate(angle);
      target.scale(rx / r, ry / r);
      target.translate(-cx, -cy);
      target.fillStyle = grad;
      target.fillRect(cx - r * 2, cy - r * 2, r * 4, r * 4);
      target.restore();
    }

    function softPlane(points, fillFn, blurRadius) {
      buf.width = canvas.width;
      buf.height = canvas.height;
      bCtx.clearRect(0, 0, buf.width, buf.height);
      bCtx.save();
      bCtx.beginPath();
      bCtx.moveTo(points[0][0], points[0][1]);
      for (var i = 1; i < points.length; i++) bCtx.lineTo(points[i][0], points[i][1]);
      bCtx.closePath();
      bCtx.clip();
      fillFn(bCtx);
      bCtx.restore();
      ctx.save();
      ctx.filter = 'blur(' + blurRadius + 'px)';
      ctx.drawImage(buf, 0, 0);
      ctx.filter = 'none';
      ctx.restore();
    }

    // Random drift set once on page load, unique per canvas
    var d1 = (Math.random() - 0.5) * 0.04;
    var d2 = (Math.random() - 0.5) * 0.04;
    var d3 = (Math.random() - 0.5) * 0.03;

    function paintMesh(w, h) {
      var cssScale = Math.max(1, w / window.innerWidth);
      var blur = Math.max(18, w * 0.022) * cssScale;

      ctx.fillStyle = '#080c22';
      ctx.fillRect(0, 0, w, h);

      // Dark blue shape — upper-right
      softPlane([
        [w * 0.38, -h * 0.1], [w * 1.15, -h * 0.1], [w * 1.15, h * 0.6],
        [w * 0.65, h * 0.48 + d2 * h], [w * 0.42, h * 0.33 + d1 * h], [w * 0.28, h * 0.18],
      ], function (c) {
        var grad = c.createLinearGradient(w * 0.35, 0, w, h * 0.5);
        grad.addColorStop(0, '#0e1538');
        grad.addColorStop(0.5, '#111a45');
        grad.addColorStop(1, '#0c1232');
        c.fillStyle = grad;
        c.fillRect(0, 0, w, h);
      }, blur);

      // Main light band
      var eY = h * (0.56 + d1);
      softPlane([
        [-w * 0.15, eY + h * 0.15], [w * 0.15, eY + h * 0.06],
        [w * 0.32, eY + d2 * h], [w * 0.55, eY - h * 0.05 + d3 * h],
        [w * 0.8, eY - h * 0.07 + d1 * h], [w * 1.15, eY - h * 0.02],
        [w * 1.15, h * 1.15], [-w * 0.15, h * 1.15],
      ], function (c) {
        var vGrad = c.createLinearGradient(0, eY - h * 0.07, 0, h);
        vGrad.addColorStop(0, '#5ba39a');
        vGrad.addColorStop(0.1, '#78b8af');
        vGrad.addColorStop(0.22, '#a0d2ca');
        vGrad.addColorStop(0.38, '#c8e5df');
        vGrad.addColorStop(0.55, '#e8f2f0');
        vGrad.addColorStop(0.75, '#f8fbfb');
        vGrad.addColorStop(0.9, '#ffffff');
        vGrad.addColorStop(1, '#ecf0f2');
        c.fillStyle = vGrad;
        c.fillRect(0, 0, w, h);
        var hGrad = c.createLinearGradient(0, 0, w, 0);
        hGrad.addColorStop(0, 'rgba(170, 185, 195, 0.25)');
        hGrad.addColorStop(0.3, 'rgba(255, 255, 255, 0.05)');
        hGrad.addColorStop(0.55, 'rgba(130, 218, 210, 0.3)');
        hGrad.addColorStop(0.78, 'rgba(155, 230, 222, 0.4)');
        hGrad.addColorStop(1, 'rgba(85, 165, 158, 0.25)');
        c.fillStyle = hGrad;
        c.fillRect(0, 0, w, h);
      }, blur);

      // Upper-left darker area
      softPlane([
        [-w * 0.1, -h * 0.1], [w * 0.52, -h * 0.1],
        [w * (0.4 + d3), h * (0.3 + d1)], [w * 0.12, h * 0.24], [-w * 0.1, h * 0.13],
      ], function (c) {
        var grad = c.createLinearGradient(0, 0, w * 0.45, h * 0.3);
        grad.addColorStop(0, 'rgba(6, 8, 22, 0.65)');
        grad.addColorStop(0.6, 'rgba(8, 12, 28, 0.3)');
        grad.addColorStop(1, 'rgba(10, 14, 32, 0)');
        c.fillStyle = grad;
        c.fillRect(0, 0, w, h);
      }, blur * 0.8);

      // White focal point
      glow(ctx, w * 0.3, h * 0.7, w * 0.2, h * 0.15, [
        [0, 'rgba(255,255,255,0.9)'], [0.25, 'rgba(252,255,253,0.65)'],
        [0.55, 'rgba(220,240,235,0.25)'], [1, 'rgba(8,12,34,0)'],
      ], 0.15);

      // Bright teal
      glow(ctx, w * 0.7, h * 0.56, w * 0.28, h * 0.22, [
        [0, 'rgba(195,248,240,0.55)'], [0.25, 'rgba(150,228,218,0.35)'],
        [0.55, 'rgba(100,190,182,0.12)'], [1, 'rgba(8,12,34,0)'],
      ], -0.1);

      // Orange accent — bottom-right
      glow(ctx, w * 0.88, h * 0.88, w * 0.28, h * 0.4, [
        [0, 'rgba(255,210,60,0.9)'], [0.06, 'rgba(250,175,45,0.75)'],
        [0.12, 'rgba(242,130,35,0.55)'], [0.2, 'rgba(232,95,28,0.38)'],
        [0.3, 'rgba(215,70,22,0.22)'], [0.42, 'rgba(185,50,18,0.12)'],
        [0.55, 'rgba(145,38,15,0.05)'], [0.7, 'rgba(95,25,12,0.02)'],
        [1, 'rgba(8,12,34,0)'],
      ], 0.35);

      // Top vignette
      var topGrad = ctx.createLinearGradient(0, 0, 0, h * 0.32);
      topGrad.addColorStop(0, 'rgba(6,8,20,0.4)');
      topGrad.addColorStop(1, 'rgba(6,8,20,0)');
      ctx.fillStyle = topGrad;
      ctx.fillRect(0, 0, w, h * 0.32);
    }

    function render() {
      var w = canvas.clientWidth;
      var h = canvas.clientHeight;
      if (w === 0 || h === 0) return;
      canvas.width = w;
      canvas.height = h;
      paintMesh(w, h);
    }

    render();
    window.addEventListener('resize', render);
  });
})();
