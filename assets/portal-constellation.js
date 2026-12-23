(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.PortalConstellation = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function escHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var ARM_HEX = ['#176b5e', '#20428d', '#b56f0e', '#b83324'];
  var ARM_FILL = ['#176b5e', '#20428d', '#9e5d06', '#b02f20'];
  var ARM_VIVID = ['#1aa384', '#2474d6', '#e59a16', '#e54d34'];
  var NS = 'http://www.w3.org/2000/svg';

  function el(tag, attrs) {
    var n = document.createElementNS(NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) { n.setAttribute(k, String(attrs[k])); });
    }
    return n;
  }

  function estLabelW(str, cjk, asc, pad) {
    var w = 0;
    for (var i = 0; i < str.length; i++) w += str.charCodeAt(i) > 127 ? cjk : asc;
    return w + pad;
  }

  function mount(opts) {
    var cfg = opts || {};
    var svgEl = cfg.svgEl;
    var tipEl = cfg.tipEl;
    var dockEl = cfg.dockEl;
    var railFeedEl = cfg.railFeedEl;
    var panelEl = cfg.panelEl;
    var data = cfg.data || {};
    if (!svgEl || !dockEl) return { clear: function () {} };

    var W = data.w || 1000;
    var H = data.h || 640;
    var sectors = data.sectors || [];
    var arts = data.articles || [];
    var hubs = data.hubs || [];
    var hubEdges = data.hubEdges || [];
    var washes = data.washes || [];

    var secByName = new Map(sectors.map(function (s) { return [s.sector, s]; }));
    var hubByIdx = new Map(hubs.map(function (h) { return [h.i, h]; }));
    var artByIdx = new Map(arts.map(function (a) { return [a.i, a]; }));
    var hubNbrs = new Map();
    hubs.forEach(function (h) { hubNbrs.set(h.i, []); });
    hubEdges.forEach(function (e) {
      hubNbrs.get(e.a).push({ to: e.b, w: e.w, cross: e.cross });
      hubNbrs.get(e.b).push({ to: e.a, w: e.w, cross: e.cross });
    });

    var reducedMotion = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var selectedHubIdx = null;
    var selectedSector = null;
    var hoveredSector = null;
    var boilTimer = null;
    var boilFrame = 0;
    var dockBoilTimer = null;
    var dockBoilFrame = 0;
    var ctaBoilTimer = null;
    var ctaBoilFrame = 0;

    function createRawGouacheFilters(targetDefs, prefix, x, y, w, h, shapeScale, boilScale) {
      [2, 11, 29].forEach(function (seed, fi) {
        var wf = el('filter', {
          id: prefix + '-' + fi,
          filterUnits: 'userSpaceOnUse',
          x: String(x), y: String(y),
          width: String(w), height: String(h),
        });
        wf.appendChild(el('feTurbulence', {
          type: 'fractalNoise', baseFrequency: '0.028', numOctaves: '3', seed: '9', result: 'shapeNoise',
        }));
        wf.appendChild(el('feDisplacementMap', {
          in: 'SourceGraphic', in2: 'shapeNoise', scale: String(shapeScale),
          xChannelSelector: 'R', yChannelSelector: 'G', result: 'gouache',
        }));
        wf.appendChild(el('feTurbulence', {
          type: 'turbulence', baseFrequency: '0.038', numOctaves: '2', seed: String(seed), result: 'boilNoise',
        }));
        wf.appendChild(el('feDisplacementMap', {
          in: 'gouache', in2: 'boilNoise', scale: String(boilScale),
          xChannelSelector: 'R', yChannelSelector: 'G',
        }));
        targetDefs.appendChild(wf);
      });
    }

    function buildYuasaMainSlash(rx, ry, rw, rh, variant, padL, padR, padY, maxW) {
      var xL = rx - padL;
      var xR = Math.min(maxW, rx + rw + padR);
      var slant = (variant === 1 ? -1 : 1) * 3.0;
      var flickY = variant === 0 ? -4.0 : variant === 1 ? 3.8 : -2.6;
      var cyMid = ry + rh * 0.5;
      var txL = xL + (variant === 1 ? 3.2 : 0.8);
      var tyL = ry - padY - slant * 0.45;
      var bxL = xL + (variant === 1 ? 0.5 : 4.0);
      var byL = ry + rh + padY - slant * 0.35;
      var txR = Math.max(txL + 12, xR - 9.5);
      var tyR = ry - padY + slant * 0.52 + (flickY < 0 ? -1.0 : 1.8);
      var bxR = Math.max(bxL + 12, xR - 11.0);
      var byR = ry + rh + padY + slant * 0.42 + (flickY > 0 ? 1.0 : -2.8);
      var tipY = cyMid + slant * 0.35 + flickY;
      var mx = (txL + txR) * 0.52;
      var topCtrlY = (tyL + tyR) * 0.5 + (variant === 0 ? -3.0 : variant === 1 ? 1.8 : -2.4);
      var botCtrlY = (byL + byR) * 0.5 + (variant === 0 ? 2.8 : variant === 1 ? -1.6 : 3.2);
      return 'M ' + txL.toFixed(1) + ' ' + tyL.toFixed(1)
        + ' Q ' + mx.toFixed(1) + ' ' + topCtrlY.toFixed(1) + ' ' + txR.toFixed(1) + ' ' + tyR.toFixed(1)
        + ' Q ' + (xR - 1.5).toFixed(1) + ' ' + (tyR * 0.45 + tipY * 0.55).toFixed(1) + ' ' + xR.toFixed(1) + ' ' + tipY.toFixed(1)
        + ' Q ' + (xR - 3.0).toFixed(1) + ' ' + (tipY * 0.55 + byR * 0.45).toFixed(1) + ' ' + bxR.toFixed(1) + ' ' + byR.toFixed(1)
        + ' Q ' + mx.toFixed(1) + ' ' + botCtrlY.toFixed(1) + ' ' + bxL.toFixed(1) + ' ' + byL.toFixed(1)
        + ' Q ' + (xL - 4.0).toFixed(1) + ' ' + (cyMid - slant * 0.22).toFixed(1) + ' ' + txL.toFixed(1) + ' ' + tyL.toFixed(1) + ' Z';
    }

    function buildYuasaOverprintSlash(rx, ry, rw, rh, variant, maxW) {
      var dx = variant === 1 ? -3.5 : 4.0;
      var dy = variant === 2 ? -2.2 : 2.6;
      var slant = (variant === 1 ? -1 : 1) * 3.0;
      var oppSlant = -slant * 1.15;
      var sh = rh * 0.66;
      var cy = ry + rh * 0.5 + dy;
      var xL = rx + dx - 6.0;
      var xR = Math.min(maxW, rx + rw + dx + 6.5);
      var txL = xL + 2.0;
      var tyL = cy - sh * 0.5 - oppSlant * 0.48;
      var byL = cy + sh * 0.5 - oppSlant * 0.36;
      var txR = Math.max(txL + 10, xR - 7.0);
      var tyR = cy - sh * 0.42 + oppSlant * 0.52;
      var bxR = Math.max(xL + 10, xR - 8.5);
      var byR = cy + sh * 0.34 + oppSlant * 0.42;
      var tipY = cy + oppSlant * 0.48 + (variant === 1 ? -2.4 : 2.0);
      var mx = (txL + txR) * 0.5;
      return 'M ' + txL.toFixed(1) + ' ' + tyL.toFixed(1)
        + ' Q ' + mx.toFixed(1) + ' ' + (Math.min(tyL, tyR) - 2.0).toFixed(1) + ' ' + txR.toFixed(1) + ' ' + tyR.toFixed(1)
        + ' Q ' + (xR - 1.2).toFixed(1) + ' ' + (tyR * 0.45 + tipY * 0.55).toFixed(1) + ' ' + xR.toFixed(1) + ' ' + tipY.toFixed(1)
        + ' Q ' + (xR - 2.4).toFixed(1) + ' ' + (tipY * 0.55 + byR * 0.45).toFixed(1) + ' ' + bxR.toFixed(1) + ' ' + byR.toFixed(1)
        + ' Q ' + mx.toFixed(1) + ' ' + (Math.max(byL, byR) + 1.8).toFixed(1) + ' ' + xL.toFixed(1) + ' ' + byL.toFixed(1)
        + ' Q ' + (xL - 3.0).toFixed(1) + ' ' + (cy - oppSlant * 0.2).toFixed(1) + ' ' + txL.toFixed(1) + ' ' + tyL.toFixed(1) + ' Z';
    }

    function stopDockBoil() {
      if (dockBoilTimer) { clearInterval(dockBoilTimer); dockBoilTimer = null; }
      var wl = dockEl.querySelector('#pc-dock-wash-layer');
      if (wl) wl.removeAttribute('filter');
    }

    function stopCtaBoil() {
      if (ctaBoilTimer) { clearInterval(ctaBoilTimer); ctaBoilTimer = null; }
      if (panelEl) {
        var wl = panelEl.querySelector('.cta-wash-layer');
        if (wl) wl.setAttribute('filter', 'url(#pc-cta-wash-0)');
      }
    }

    function renderDockWashes() {
      stopDockBoil();
      var dockSvg = dockEl.querySelector('#portal-dock-svg');
      if (!dockSvg) return;
      var dockRect = dockEl.getBoundingClientRect();
      var dw = Math.max(120, Math.round(dockRect.width));
      var dh = Math.max(36, Math.round(dockRect.height));
      dockSvg.setAttribute('viewBox', '0 0 ' + dw + ' ' + dh);
      dockSvg.innerHTML = '';

      var litChips = [];
      dockEl.querySelectorAll('.sec-chip').forEach(function (ch, idx) {
        var sec = ch.getAttribute('data-sec');
        var isAct = sec === selectedSector;
        var isLit = isAct || sec === hoveredSector;
        ch.classList.toggle('is-active', isAct);
        ch.classList.toggle('is-slash', isLit);
        if (isLit) litChips.push({ ch: ch, isPrimary: isAct, idx: idx });
      });
      if (!litChips.length) return;

      var dDefs = el('defs');
      createRawGouacheFilters(dDefs, 'pc-dock-wash', -36, -24, dw + 72, dh + 48, 6.4, 2.0);
      var washG = el('g', { id: 'pc-dock-wash-layer', filter: 'url(#pc-dock-wash-0)', 'pointer-events': 'none' });

      litChips.forEach(function (item) {
        var r = item.ch.getBoundingClientRect();
        var rx = r.left - dockRect.left;
        var ry = r.top - dockRect.top;
        var rw = r.width;
        var rh = r.height;
        var arm = Number(item.ch.getAttribute('data-arm') || 0);
        var color = ARM_VIVID[arm] || ARM_VIVID[0];
        var variant = item.idx % 3;
        var g = el('g', { 'class': 'dock-wash-g is-painted' + (item.isPrimary ? ' is-primary' : '') });
        g.appendChild(el('path', {
          'class': 'dock-wash-outer',
          d: buildYuasaMainSlash(rx, ry, rw, rh, variant, 7, 9, 2.5, dw + 8),
          fill: color,
        }));
        g.appendChild(el('path', {
          'class': 'dock-wash-core',
          d: buildYuasaOverprintSlash(rx, ry, rw, rh, variant, dw + 8),
          fill: color,
        }));
        var fx1 = Math.min(dw + 7, rx + rw + 6);
        var fy1 = ry + rh * 0.35;
        var fx2 = Math.max(-6, rx - 5);
        var fy2 = ry + rh * 0.72;
        [
          { cx: fx1, cy: fy1, frx: 1.9, fry: 1.0, rot: variant === 1 ? 14 : -14 },
          { cx: fx2, cy: fy2, frx: 1.35, fry: 0.85, rot: variant === 1 ? -10 : 12 },
        ].forEach(function (fl) {
          g.appendChild(el('ellipse', {
            'class': 'dock-wash-fleck',
            cx: fl.cx.toFixed(1),
            cy: fl.cy.toFixed(1),
            rx: fl.frx.toFixed(1),
            ry: fl.fry.toFixed(1),
            transform: 'rotate(' + fl.rot + ' ' + fl.cx.toFixed(1) + ' ' + fl.cy.toFixed(1) + ')',
            fill: color,
          }));
        });
        washG.appendChild(g);
      });

      dockSvg.appendChild(dDefs);
      dockSvg.appendChild(washG);

      if (!reducedMotion) {
        dockBoilFrame = 0;
        dockBoilTimer = setInterval(function () {
          if (!washG.isConnected || !dockEl.querySelector('.sec-chip.is-slash')) {
            stopDockBoil();
            return;
          }
          dockBoilFrame = (dockBoilFrame + 1) % 3;
          washG.setAttribute('filter', 'url(#pc-dock-wash-' + dockBoilFrame + ')');
        }, 165);
      }
    }

    function mountCtaWash() {
      stopCtaBoil();
      if (!panelEl) return;
      var ctaEl = panelEl.querySelector('.pnp-sector-cta');
      if (!ctaEl) return;
      var ctaSvg = ctaEl.querySelector('.cta-yuasa-svg');
      if (!ctaSvg) return;
      var arm = Number(ctaEl.getAttribute('data-cta-arm') || 0);
      var color = ARM_VIVID[arm] || ARM_VIVID[0];
      var rect = ctaEl.getBoundingClientRect();
      var cw = Math.max(160, Math.round(rect.width));
      var ch = Math.max(32, Math.round(rect.height));
      ctaSvg.setAttribute('viewBox', '0 0 ' + cw + ' ' + ch);
      ctaSvg.innerHTML = '';

      var cDefs = el('defs');
      createRawGouacheFilters(cDefs, 'pc-cta-wash', -18, -14, cw + 36, ch + 28, 6.2, 1.9);
      var cLayer = el('g', { 'class': 'cta-wash-layer', filter: 'url(#pc-cta-wash-0)', 'pointer-events': 'none' });
      var cg = el('g', { 'class': 'cta-wash-g is-painted' });
      var rx = 10;
      var ry = 3;
      var rw = Math.max(80, cw - 20);
      var rh = Math.max(24, ch - 6);
      cg.appendChild(el('path', {
        'class': 'cta-wash-outer',
        d: buildYuasaMainSlash(rx, ry, rw, rh, 0, 7, 9, 2.2, cw - 2),
        fill: color,
      }));
      cg.appendChild(el('path', {
        'class': 'cta-wash-core',
        d: buildYuasaOverprintSlash(rx, ry, rw, rh, 0, cw - 3),
        fill: color,
      }));
      [
        { cx: Math.max(3, Math.min(cw - 3, cw - 6)), cy: ch * 0.30, frx: 1.9, fry: 1.0, rot: -14 },
        { cx: 6, cy: ch * 0.74, frx: 1.35, fry: 0.85, rot: 12 },
      ].forEach(function (fl) {
        cg.appendChild(el('ellipse', {
          'class': 'cta-wash-fleck',
          cx: fl.cx.toFixed(1), cy: fl.cy.toFixed(1),
          rx: fl.frx.toFixed(1), ry: fl.fry.toFixed(1),
          transform: 'rotate(' + fl.rot + ' ' + fl.cx.toFixed(1) + ' ' + fl.cy.toFixed(1) + ')',
          fill: color,
        }));
      });
      cLayer.appendChild(cg);
      ctaSvg.appendChild(cDefs);
      ctaSvg.appendChild(cLayer);

      ctaEl.addEventListener('mouseenter', function () {
        ctaEl.classList.add('is-hovered');
        if (reducedMotion || ctaBoilTimer) return;
        ctaBoilFrame = 0;
        ctaBoilTimer = setInterval(function () {
          if (!cLayer.isConnected || !ctaEl.classList.contains('is-hovered')) {
            stopCtaBoil();
            return;
          }
          ctaBoilFrame = (ctaBoilFrame + 1) % 3;
          cLayer.setAttribute('filter', 'url(#pc-cta-wash-' + ctaBoilFrame + ')');
        }, 165);
      });
      ctaEl.addEventListener('mouseleave', function () {
        ctaEl.classList.remove('is-hovered');
        stopCtaBoil();
      });
    }

    svgEl.innerHTML = '';
    svgEl.setAttribute('viewBox', '0 0 ' + W + ' ' + H);

    // SVG-scoped filter defs (userSpaceOnUse prevents stroke clipping)
    var defs = el('defs');
    var wf = el('filter', { id: 'pc-yuasa-wash', filterUnits: 'userSpaceOnUse', x: '-40', y: '-40', width: String(W + 80), height: String(H + 80) });
    wf.appendChild(el('feTurbulence', { type: 'fractalNoise', baseFrequency: '0.017', numOctaves: '3', seed: '4', result: 'noise' }));
    wf.appendChild(el('feDisplacementMap', { in: 'SourceGraphic', in2: 'noise', scale: '15', xChannelSelector: 'R', yChannelSelector: 'G', result: 'disp' }));
    wf.appendChild(el('feGaussianBlur', { in: 'disp', stdDeviation: '1.4' }));
    defs.appendChild(wf);

    // Gentle ink-soak bleed filter for translucent mineral hub beads (no hard sticker rim)
    var ibf = el('filter', { id: 'pc-yuasa-ink-bleed', filterUnits: 'userSpaceOnUse', x: '-24', y: '-24', width: String(W + 48), height: String(H + 48) });
    ibf.appendChild(el('feTurbulence', { type: 'fractalNoise', baseFrequency: '0.048', numOctaves: '2', seed: '17', result: 'ibn' }));
    ibf.appendChild(el('feDisplacementMap', { in: 'SourceGraphic', in2: 'ibn', scale: '2.1', xChannelSelector: 'R', yChannelSelector: 'G', result: 'ibd' }));
    ibf.appendChild(el('feGaussianBlur', { in: 'ibd', stdDeviation: '0.75', result: 'ibb' }));
    var ibm = el('feMerge');
    ibm.appendChild(el('feMergeNode', { in: 'ibb' }));
    ibm.appendChild(el('feMergeNode', { in: 'ibd' }));
    ibf.appendChild(ibm);
    defs.appendChild(ibf);

    [2, 11, 29].forEach(function (seed, fi) {
      var bf = el('filter', { id: 'pc-yuasa-boil-' + fi, filterUnits: 'userSpaceOnUse', x: '-40', y: '-40', width: String(W + 80), height: String(H + 80) });
      bf.appendChild(el('feTurbulence', { type: 'turbulence', baseFrequency: '0.032', numOctaves: '2', seed: String(seed), result: 'tn' }));
      bf.appendChild(el('feDisplacementMap', { in: 'SourceGraphic', in2: 'tn', scale: '2.4', xChannelSelector: 'R', yChannelSelector: 'G' }));
      defs.appendChild(bf);
    });
    svgEl.appendChild(defs);

    var washLayer = el('g', { id: 'pc-wash-layer', filter: 'url(#pc-yuasa-wash)', 'pointer-events': 'none' });
    var filLayer = el('g', { id: 'pc-fil-layer', 'pointer-events': 'none' });
    var vecLayer = el('g', { id: 'pc-vec-layer', 'pointer-events': 'none' });
    var starsLayer = el('g', { id: 'pc-stars-layer' });
    var hubsLayer = el('g', { id: 'pc-hubs-layer', filter: 'url(#pc-yuasa-ink-bleed)' });
    var labelsLayer = el('g', { id: 'pc-labels-layer' });

    var washEls = [];
    washes.slice().sort(function (a, b) { return a.layer - b.layer; }).forEach(function (wObj) {
      var wp = el('path', { 'class': 'cs-wash arm-' + wObj.arm + ' layer-' + wObj.layer, d: wObj.d });
      washLayer.appendChild(wp);
      washEls.push({ arm: wObj.arm, el: wp });
    });

    var starElByIdx = new Map();
    var hubElByIdx = new Map();
    var hubLblByIdx = new Map();
    var canHover = typeof window !== 'undefined'
      && typeof window.matchMedia === 'function'
      && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    function stopBoil() {
      if (boilTimer) { clearInterval(boilTimer); boilTimer = null; }
      vecLayer.removeAttribute('filter');
    }
    function startBoil() {
      if (reducedMotion || boilTimer) return;
      vecLayer.setAttribute('filter', 'url(#pc-yuasa-boil-0)');
      boilTimer = setInterval(function () {
        if (!svgEl.classList.contains('has-focus')) { stopBoil(); return; }
        boilFrame = (boilFrame + 1) % 3;
        vecLayer.setAttribute('filter', 'url(#pc-yuasa-boil-' + boilFrame + ')');
      }, 165);
    }

    function hideTip() {
      if (!tipEl) return;
      tipEl.style.display = 'none';
      tipEl.style.visibility = '';
    }
    function placeTip(svgX, svgY) {
      if (!tipEl) return;
      tipEl.style.left = '0px';
      tipEl.style.top = '0px';
      tipEl.style.visibility = 'hidden';
      tipEl.style.display = 'block';
      var host = tipEl.offsetParent || svgEl.parentElement;
      var hr = host.getBoundingClientRect();
      var sr = svgEl.getBoundingClientRect();
      var ox = sr.left - hr.left, oy = sr.top - hr.top;
      var sx = (sr.width || 1) / W, sy = (sr.height || 1) / H;
      var ax = ox + svgX * sx, ay = oy + svgY * sy;
      var tw = Math.min(hr.width - 16, tipEl.offsetWidth || 248);
      var th = Math.min(hr.height - 16, tipEl.offsetHeight || 68);
      var lx = ax + 14;
      if (lx + tw > hr.width - 10) lx = ax - tw - 14;
      lx = Math.max(10, Math.min(hr.width - tw - 10, lx));
      var ly = Math.max(10, Math.min(hr.height - th - 10, ay - th / 2));
      tipEl.style.left = Math.round(lx) + 'px';
      tipEl.style.top = Math.round(ly) + 'px';
      tipEl.style.visibility = 'visible';
    }

    function clearVectors() {
      stopBoil();
      while (vecLayer.firstChild) vecLayer.removeChild(vecLayer.firstChild);
      svgEl.classList.remove('has-focus');
      svgEl.querySelectorAll('.is-src, .is-lit, .is-hover').forEach(function (n) {
        n.classList.remove('is-src', 'is-lit', 'is-hover');
      });
      hubs.forEach(function (h) {
        var lbl = hubLblByIdx.get(h.i);
        if (lbl) lbl.setAttribute('y', String(h.lblY));
      });
    }

    function drawReticle(cx, cy, s, cls, withRipple) {
      var rg = el('g', { 'pointer-events': 'none' });
      var b = 3.2;
      rg.appendChild(el('path', {
        'class': 'cs-reticle ' + (cls || ''),
        d: 'M ' + (cx - s) + ' ' + (cy - s + b) + ' V ' + (cy - s) + ' H ' + (cx - s + b)
          + ' M ' + (cx + s - b) + ' ' + (cy - s) + ' H ' + (cx + s) + ' V ' + (cy - s + b)
          + ' M ' + (cx - s) + ' ' + (cy + s - b) + ' V ' + (cy + s) + ' H ' + (cx - s + b)
          + ' M ' + (cx + s - b) + ' ' + (cy + s) + ' H ' + (cx + s) + ' V ' + (cy + s - b),
      }));
      if (withRipple && !reducedMotion) {
        rg.appendChild(el('rect', {
          'class': 'cs-hanko-ripple',
          x: (cx - s * 1.08).toFixed(1), y: (cy - s * 1.08).toFixed(1),
          width: (s * 2.16).toFixed(1), height: (s * 2.16).toFixed(1),
        }));
      }
      return rg;
    }

    function drawCurveVec(x1, y1, x2, y2, kindCls, seed, soft) {
      var dx = x2 - x1, dy = y2 - y1;
      var dist = Math.hypot(dx, dy);
      var len = Math.max(12, Math.ceil(dist));
      var dStr;
      if (dist > 16) {
        var nx = -dy / dist, ny = dx / dist;
        var sgn = ((seed || 0) % 2 === 0) ? 1 : -1;
        var bend = Math.min(34, dist * 0.14) * sgn;
        var cx = (x1 + x2) * 0.5 + nx * bend;
        var cy = (y1 + y2) * 0.5 + ny * bend;
        dStr = 'M ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' Q ' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ' ' + x2.toFixed(1) + ' ' + y2.toFixed(1);
        len = Math.max(12, Math.ceil(dist * 1.08));
      } else {
        dStr = 'M ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' L ' + x2.toFixed(1) + ' ' + y2.toFixed(1);
      }
      var g = el('g', { 'class': 'cs-vec-g ' + kindCls + (soft ? ' is-soft' : '') });
      g.appendChild(el('path', { 'class': 'cs-vec-glow', d: dStr }));
      g.appendChild(el('path', { 'class': 'cs-vec-core', d: dStr }));
      vecLayer.appendChild(g);
      g.style.setProperty('--vec-len', len + 'px');
    }

    function getMobileLabelFont() {
      if (typeof window === 'undefined' || window.innerWidth > 640) return 0;
      var sr = svgEl.getBoundingClientRect();
      var scale = (sr.width && sr.width > 80 ? sr.width : Math.max(300, window.innerWidth - 32)) / W;
      return Math.min(32, Math.max(12, Math.round(10.8 / scale)));
    }

    function resolveLabels(priorityHubIdxs) {
      var mobFs = getMobileLabelFont();
      var cjkW = mobFs ? mobFs * 1.04 : 10.6;
      var ascW = mobFs ? mobFs * 0.62 : 6.0;
      var lh = mobFs ? mobFs + 10 : 20;
      var maxCount = mobFs ? 9 : 999;
      var placed = [];
      var seen = new Set();
      priorityHubIdxs.forEach(function (hi) {
        if (placed.length >= maxCount) return;
        if (seen.has(hi)) return;
        seen.add(hi);
        var h = hubByIdx.get(hi);
        var lbl = hubLblByIdx.get(hi);
        if (!h || !lbl) return;
        var lw = estLabelW(h.short, cjkW, ascW, mobFs ? 18 : 12);
        var x1 = h.x - lw * 0.5, x2 = h.x + lw * 0.5;
        if (x1 < 8 || x2 > W - 8) return;
        var candYs = [mobFs ? (h.y + h.beadR + mobFs * 0.92) : h.lblY];
        var altBelow = h.y + (h.beadR || h.r || 5) + (mobFs ? mobFs * 0.95 : 14.0);
        var altAbove = h.y - (h.beadR || h.r || 5) - (mobFs ? mobFs * 0.48 : 7.0);
        if (Math.abs(altBelow - candYs[0]) > 2 && altBelow < H - 12) candYs.push(altBelow);
        if (Math.abs(altAbove - candYs[0]) > 2 && altAbove > lh) candYs.push(altAbove);
        for (var ci = 0; ci < candYs.length; ci++) {
          var cy = candYs[ci];
          if (cy < lh * 0.75 || cy > H - 10) continue;
          var y1 = cy - lh * 0.65, y2 = cy + lh * 0.35;
          var hit = false;
          for (var pi = 0; pi < placed.length; pi++) {
            var b = placed[pi];
            if (!(x2 + 4 < b[0] || x1 - 4 > b[2] || y2 + 4 < b[1] || y1 - 4 > b[3])) { hit = true; break; }
          }
          if (!hit) {
            placed.push([x1, y1, x2, y2]);
            lbl.setAttribute('y', cy.toFixed(1));
            lbl.classList.add('is-lit');
            return;
          }
        }
      });
    }

    function setPanel(html, mode) {
      if (!panelEl || !railFeedEl) return;
      stopCtaBoil();
      if (!html) {
        railFeedEl.classList.remove('is-rail-covered');
        railFeedEl.removeAttribute('aria-hidden');
        railFeedEl.hidden = false;
        panelEl.hidden = true;
        panelEl.innerHTML = '';
        panelEl.classList.remove('is-floating-card', 'is-blooming');
        panelEl.style.left = '';
        panelEl.style.top = '';
        panelEl.style.transformOrigin = '';
        delete panelEl.dataset.panelMode;
        return;
      }
      var isHubCard = (mode === 'hub');
      if (isHubCard) {
        railFeedEl.classList.remove('is-rail-covered');
        railFeedEl.removeAttribute('aria-hidden');
        railFeedEl.hidden = false;
        panelEl.dataset.panelMode = 'hub';
        panelEl.classList.add('is-floating-card');
      } else {
        railFeedEl.hidden = false;
        railFeedEl.classList.add('is-rail-covered');
        railFeedEl.setAttribute('aria-hidden', 'true');
        panelEl.dataset.panelMode = 'sector';
        panelEl.classList.remove('is-floating-card', 'is-blooming');
        panelEl.style.left = '';
        panelEl.style.top = '';
        panelEl.style.transformOrigin = '';
      }
      panelEl.hidden = false;
      panelEl.innerHTML = html;
      panelEl.scrollTop = 0;
      var cb = panelEl.querySelector('#pc-close');
      if (cb) {
        cb.addEventListener('click', function (ev) {
          ev.stopPropagation();
          clearSelection();
        });
      }
      panelEl.querySelectorAll('[data-jump-hub]').forEach(function (btn) {
        btn.addEventListener('click', function (ev) {
          ev.stopPropagation();
          selectHub(Number(btn.getAttribute('data-jump-hub')), true);
        });
      });
      if (isHubCard && typeof window !== 'undefined' && typeof window.rwPortalPositionCard === 'function') {
        requestAnimationFrame(function () { window.rwPortalPositionCard(true); });
      } else {
        mountCtaWash();
      }
      if (!isHubCard && typeof window !== 'undefined' && window.innerWidth <= 760) {
        var targetTitle = panelEl.querySelector('.pnp-title') || panelEl;
        if (targetTitle && typeof targetTitle.scrollIntoView === 'function') {
          var tr = targetTitle.getBoundingClientRect();
          if (tr.top < 52 || tr.top > window.innerHeight - 140) {
            targetTitle.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
          }
        }
      }
    }

    function syncDockActive() {
      renderDockWashes();
    }

    function clearSelection() {
      selectedHubIdx = null;
      selectedSector = null;
      hoveredSector = null;
      syncDockActive();
      clearVectors();
      hubElByIdx.forEach(function (g) { g.classList.remove('is-active'); });
      setPanel('');
    }

    function highlightHub(hi) {
      clearVectors();
      hubElByIdx.forEach(function (g, k) { g.classList.toggle('is-active', k === hi); });
      var h = hubByIdx.get(hi);
      if (!h) return;
      svgEl.classList.add('has-focus');
      washEls.forEach(function (we) { if (we.arm === h.arm) we.el.classList.add('is-lit'); });
      var hEl = hubElByIdx.get(hi), hLbl = hubLblByIdx.get(hi);
      if (hEl) hEl.classList.add('is-lit');
      if (hLbl) hLbl.classList.add('is-active');

      var nbrList = (hubNbrs.get(hi) || []).slice().sort(function (a, b) {
        var ha = hubByIdx.get(a.to), hb = hubByIdx.get(b.to);
        return (b.w - a.w) || ((hb ? hb.cnt : 0) - (ha ? ha.cnt : 0));
      }).slice(0, 14);
      var prio = [hi];
      nbrList.forEach(function (nb, idx) {
        var nh = hubByIdx.get(nb.to);
        if (!nh) return;
        var ne = hubElByIdx.get(nb.to);
        if (ne) ne.classList.add('is-lit');
        prio.push(nb.to);
        drawCurveVec(h.x, h.y, nh.x, nh.y, 'k-hub', hi + nb.to + idx, false);
        vecLayer.appendChild(drawReticle(nh.x, nh.y, nh.beadR + 3.2, '', false));
      });
      (h.artIdxs || []).forEach(function (ai) {
        var a = artByIdx.get(ai);
        if (!a) return;
        var ae = starElByIdx.get(ai);
        if (ae) ae.classList.add('is-lit');
        drawCurveVec(h.x, h.y, a.x, a.y, 'k-art', ai + hi, true);
      });
      vecLayer.appendChild(drawReticle(h.x, h.y, h.beadR + 4.8, 'is-art', true));
      resolveLabels(prio);
      startBoil();
    }

    function highlightSector(secName) {
      clearVectors();
      hubElByIdx.forEach(function (g) { g.classList.remove('is-active'); });
      if (!secName) return;
      svgEl.classList.add('has-focus');
      var secObj = secByName.get(secName);
      if (secObj) washEls.forEach(function (we) { if (we.arm === secObj.arm) we.el.classList.add('is-lit'); });
      arts.forEach(function (a) {
        if (a.sec === secName) {
          var ae = starElByIdx.get(a.i);
          if (ae) ae.classList.add('is-lit');
        }
      });
      var matchedHubs = [];
      hubs.forEach(function (h) {
        if (h.secs.indexOf(secName) >= 0) {
          matchedHubs.push(h);
          var he = hubElByIdx.get(h.i);
          if (he) he.classList.add('is-lit');
        }
      });
      matchedHubs.sort(function (a, b) {
        var da = a.domSec === secName ? 1 : 0, db = b.domSec === secName ? 1 : 0;
        return (db - da) || (b.cnt - a.cnt) || (b.secCnt - a.secCnt);
      });
      resolveLabels(matchedHubs.map(function (h) { return h.i; }));

      var secEdges = hubEdges.filter(function (e) {
        var ha = hubByIdx.get(e.a), hb = hubByIdx.get(e.b);
        return ha && hb && ha.secs.indexOf(secName) >= 0 && hb.secs.indexOf(secName) >= 0;
      }).sort(function (a, b) {
        return (b.cross - a.cross) || (b.w - a.w);
      }).slice(0, 24);
      secEdges.forEach(function (e, idx) {
        var ha = hubByIdx.get(e.a), hb = hubByIdx.get(e.b);
        drawCurveVec(ha.x, ha.y, hb.x, hb.y, e.cross ? 'k-hub' : 'k-art', e.a + e.b + idx, !e.cross);
      });
      startBoil();
    }

    function selectHub(hi, forceOpen) {
      selectedSector = null;
      syncDockActive();
      selectedHubIdx = (!forceOpen && selectedHubIdx === hi) ? null : hi;
      if (selectedHubIdx === null) {
        clearVectors();
        hubElByIdx.forEach(function (g) { g.classList.remove('is-active'); });
        setPanel('');
        return;
      }
      highlightHub(selectedHubIdx);
      var h = hubByIdx.get(selectedHubIdx);
      if (!h) return;
      var nbrChips = (hubNbrs.get(h.i) || []).slice().sort(function (a, b) { return b.w - a.w; }).slice(0, 12).map(function (nb) {
        var nh = hubByIdx.get(nb.to);
        if (!nh) return '';
        var nhDot = ARM_HEX[nh.arm] || '#176b5e';
        return '<button type="button" class="pnp-edge-chip" data-jump-hub="' + nh.i + '">'
          + '<i class="pnp-chip-dot" style="background:' + nhDot + '"></i>'
          + escHtml(nh.short) + ' <span>' + nb.w + '</span></button>';
      }).filter(Boolean).join('');
      var artRows = (h.artIdxs || []).map(function (ai) {
        var a = artByIdx.get(ai);
        if (!a) return '';
        return '<div class="pnp-art-row">'
          + '<div class="pnp-art-meta">' + escHtml(a.sec) + ' · ' + escHtml(a.dk) + (a.date ? ' · ' + escHtml(a.date) : '') + '</div>'
          + '<div class="pnp-art-ttl"><a href="' + escHtml(a.href) + '">' + escHtml(a.title) + '</a></div>'
          + '</div>';
      }).filter(Boolean).join('');
      setPanel(
        '<div class="pnp-head">'
        + '<div class="pnp-meta"><span class="pnp-id">[' + escHtml(h.catLbl) + ']</span><span>' + h.cnt + ' 篇 · ' + h.secCnt + ' 赛道</span></div>'
        + '<div class="pnp-head-actions"><a href="' + escHtml(h.url) + '">主体档案 ↗</a><button type="button" class="pnp-close" id="pc-close" aria-label="收起">×</button></div>'
        + '</div>'
        + '<h3 class="pnp-title">' + escHtml(h.name) + '</h3>'
        + '<p class="pnp-det-body" style="margin-bottom:10px;">涉及赛道：' + escHtml(h.secs.join(' · ')) + '</p>'
        + (nbrChips ? '<div class="pnp-subhead">共现引力邻居</div><div class="pnp-edge-chips">' + nbrChips + '</div>' : '')
        + '<div class="pnp-subhead">全部关联导读（' + (h.artIdxs || []).length + '）</div><div class="pnp-art-list">' + artRows + '</div>',
        'hub'
      );
    }

    function selectSector(secName) {
      selectedHubIdx = null;
      selectedSector = selectedSector === secName ? null : secName;
      syncDockActive();
      if (!selectedSector) {
        clearVectors();
        setPanel('');
        return;
      }
      highlightSector(selectedSector);
      var s = secByName.get(selectedSector);
      if (!s) return;
      var dotC = ARM_HEX[s.arm] || '#176b5e';
      var secHubs = hubs.filter(function (h) { return h.secs.indexOf(selectedSector) >= 0; })
        .sort(function (a, b) { return b.cnt - a.cnt; }).slice(0, 12);
      var hChips = secHubs.map(function (h) {
        var hDot = ARM_HEX[h.arm] || '#176b5e';
        return '<button type="button" class="pnp-edge-chip" data-jump-hub="' + h.i + '">'
          + '<i class="pnp-chip-dot" style="background:' + hDot + '"></i>'
          + escHtml(h.short) + ' <span>' + h.cnt + '</span></button>';
      }).join('');
      var sArts = arts.filter(function (a) { return a.sec === selectedSector; })
        .sort(function (a, b) { return (b.date || '').localeCompare(a.date || ''); }).slice(0, 12);
      var aRows = sArts.map(function (a) {
        return '<div class="pnp-art-row">'
          + '<div class="pnp-art-meta">' + escHtml(a.dk) + ' · ' + escHtml(a.sub) + (a.date ? ' · ' + escHtml(a.date) : '') + '</div>'
          + '<div class="pnp-art-ttl"><a href="' + escHtml(a.href) + '">' + escHtml(a.title) + '</a></div>'
          + '</div>';
      }).join('');
      var sTsRows = (s.tearsheets || []).map(function (ts) {
        return '<div class="pnp-art-row"><div class="pnp-art-ttl"><a href="' + escHtml(ts.href) + '" title="' + escHtml(ts.title) + '">↳ ' + escHtml(ts.title) + '</a></div></div>';
      }).join('');
      setPanel(
        '<div class="pnp-head">'
        + '<div class="pnp-meta"><span class="pnp-id"><i class="pnp-arm-dot" style="background:' + dotC + '"></i>赛道</span><span>' + s.count + ' 篇 · ' + s.entities + ' 主体</span></div>'
        + '<div class="pnp-head-actions"><button type="button" class="pnp-close" id="pc-close" aria-label="收起">×</button></div>'
        + '</div>'
        + '<h3 class="pnp-title">' + escHtml(s.sector) + '</h3>'
        + (s.leadCopy ? '<p class="pnp-det-body" style="margin-bottom:10px;">' + escHtml(s.leadCopy) + '</p>' : '')
        + '<a class="pnp-sector-cta arm-' + s.arm + '" data-cta-arm="' + s.arm + '" href="' + escHtml(s.url) + '"><svg class="cta-yuasa-svg" aria-hidden="true"></svg><span class="pnp-sector-cta-lbl">进入「' + escHtml(s.sector) + '」完整专栏 →</span></a>'
        + (sTsRows ? '<div class="pnp-subhead">深度报告</div><div class="pnp-art-list" style="margin-bottom:12px;">' + sTsRows + '</div>' : '')
        + (hChips ? '<div class="pnp-subhead">该赛道引力枢纽</div><div class="pnp-edge-chips">' + hChips + '</div>' : '')
        + '<div class="pnp-subhead">近期导读</div><div class="pnp-art-list">' + aRows + '</div>',
        'sector'
      );
    }

    function restoreFocus() {
      if (selectedHubIdx !== null) highlightHub(selectedHubIdx);
      else if (selectedSector) highlightSector(selectedSector);
      else clearVectors();
    }

    // Resting filaments
    arts.forEach(function (a) {
      (a.hubs || []).forEach(function (hi) {
        var h = hubByIdx.get(hi);
        if (!h) return;
        filLayer.appendChild(el('line', { 'class': 'cs-fil-art', x1: a.x, y1: a.y, x2: h.x, y2: h.y }));
      });
    });
    hubEdges.forEach(function (e) {
      var ha = hubByIdx.get(e.a), hb = hubByIdx.get(e.b);
      if (!ha || !hb) return;
      filLayer.appendChild(el('line', {
        'class': 'cs-fil-hub' + (e.cross ? ' is-cross' : ''),
        x1: ha.x, y1: ha.y, x2: hb.x, y2: hb.y,
      }));
    });

    // 625 mineral star droplets
    arts.forEach(function (a) {
      var c = el('circle', { 'class': 'cs-star arm-' + a.arm, cx: a.x, cy: a.y, r: a.r });
      starElByIdx.set(a.i, c);
      c.addEventListener('click', function (ev) {
        ev.stopPropagation();
        var win = typeof window !== 'undefined' ? window : null;
        if (!win) return;
        if (ev.metaKey || ev.ctrlKey) win.open(a.href, '_blank', 'noopener');
        else win.location.href = a.href;
      });
      c.addEventListener('mouseenter', function () {
        if (!canHover) return;
        clearVectors();
        svgEl.classList.add('has-focus');
        washEls.forEach(function (we) { if (we.arm === a.arm) we.el.classList.add('is-lit'); });
        c.classList.add('is-src');
        var hNames = [], prio = [];
        (a.hubs || []).forEach(function (hi, idx) {
          var h = hubByIdx.get(hi);
          if (!h) return;
          hNames.push(h.short);
          prio.push(hi);
          var he = hubElByIdx.get(hi);
          if (he) he.classList.add('is-lit');
          drawCurveVec(a.x, a.y, h.x, h.y, 'k-art', a.i + hi + idx, false);
          vecLayer.appendChild(drawReticle(h.x, h.y, h.beadR + 3.2, '', false));
        });
        resolveLabels(prio);
        vecLayer.appendChild(drawReticle(a.x, a.y, 5.2, 'is-art', true));
        startBoil();
        if (tipEl) {
          tipEl.innerHTML = '<div class="tt-code">[' + escHtml(a.sec) + ' · ' + escHtml(a.dk) + ']</div>'
            + '<div class="tt-ttl">' + escHtml(a.title) + '</div>'
            + (hNames.length ? '<div class="tt-links">→ ' + escHtml(hNames.join(' · ')) + '</div>' : '')
            + '<div class="tt-foot">' + escHtml(a.sub) + (a.date ? ' · ' + escHtml(a.date) : '') + ' · 点击直开</div>';
          placeTip(a.x, a.y);
        }
      });
      c.addEventListener('mouseleave', function () { hideTip(); restoreFocus(); });
      starsLayer.appendChild(c);
    });

    // 56 solid mineral watercolor hub beads (zero concentric rings)
    hubs.forEach(function (h) {
      h.beadR = h.cross
        ? Math.min(8.6, 3.6 + Math.sqrt(h.cnt) * 0.92)
        : Math.min(6.4, 3.0 + Math.sqrt(h.cnt) * 0.72);
      var g = el('g', { 'class': 'cs-hub-g ' + (h.cross ? 'is-cross' : 'is-single'), 'data-hub': h.i });
      g.appendChild(el('circle', {
        'class': 'cs-hub-hit',
        cx: h.x, cy: h.y, r: '18',
        fill: 'transparent',
      }));
      g.appendChild(el('circle', {
        'class': 'cs-hub-bead',
        cx: h.x, cy: h.y, r: h.beadR.toFixed(2),
        fill: ARM_HEX[h.arm] || '#176b5e',
      }));
      hubElByIdx.set(h.i, g);

      var lbl = el('text', {
        'class': 'cs-hub-lbl' + (h.showLbl ? ' is-rest' : ''),
        x: h.x, y: h.lblY, 'text-anchor': 'middle',
      });
      lbl.textContent = h.short;
      hubLblByIdx.set(h.i, lbl);
      labelsLayer.appendChild(lbl);

      g.addEventListener('click', function (ev) { ev.stopPropagation(); selectHub(h.i); });
      g.addEventListener('mouseenter', function () {
        if (!canHover) return;
        if (selectedHubIdx === null && !selectedSector) highlightHub(h.i);
        lbl.classList.add('is-hover');
        if (tipEl) {
          tipEl.innerHTML = '<div class="tt-code">[' + escHtml(h.catLbl) + ' · ' + h.secCnt + ' 赛道]</div>'
            + '<div class="tt-ttl">' + escHtml(h.name) + '</div>'
            + '<div class="tt-links">' + escHtml(h.secs.join(' · ')) + '</div>'
            + '<div class="tt-foot">' + h.cnt + ' 篇关联 · 点击锁邻居</div>';
          placeTip(h.x, h.y);
        }
      });
      g.addEventListener('mouseleave', function () {
        hideTip();
        lbl.classList.remove('is-hover');
        restoreFocus();
      });
      hubsLayer.appendChild(g);
    });

    // Color-synced vertical sector legend & directory in right rail
    dockEl.innerHTML = '<svg class="dock-yuasa-svg" id="portal-dock-svg" aria-hidden="true"></svg>'
      + sectors.map(function (s) {
        var thesisHtml = (s.shortThesis || s.leadCopy) ? '<span class="sec-chip-thesis">' + escHtml(s.shortThesis || s.leadCopy) + '</span>' : '';
        return '<div role="button" tabindex="0" class="sec-chip arm-' + s.arm + '" data-arm="' + s.arm + '" data-sec="' + escHtml(s.sector) + '" data-url="' + escHtml(s.url) + '" title="单击聚焦并看详情">'
          + '<span class="sec-chip-head">'
          + '<span class="sec-chip-title-grp"><span class="sec-chip-dot"></span><span class="sec-chip-name">' + escHtml(s.sector) + '</span></span>'
          + '</span>'
          + thesisHtml
          + '</div>';
      }).join('');
    var dockSvgEl = dockEl.querySelector('#portal-dock-svg');
    if (dockSvgEl) dockSvgEl.setAttribute('preserveAspectRatio', 'none');
    dockEl.querySelectorAll('.sec-chip-ts-link').forEach(function (lnk) {
      lnk.addEventListener('click', function (ev) { ev.stopPropagation(); });
      lnk.addEventListener('dblclick', function (ev) { ev.stopPropagation(); });
    });
    dockEl.querySelectorAll('.sec-chip').forEach(function (btn) {
      var sec = btn.getAttribute('data-sec');
      var url = btn.getAttribute('data-url');
      btn.addEventListener('click', function (ev) {
        if (ev.target && ev.target.closest && ev.target.closest('a')) return;
        if (ev.detail > 0 && typeof btn.blur === 'function') btn.blur();
        if (ev.metaKey || ev.ctrlKey) {
          if (typeof window !== 'undefined') window.open(url, '_blank', 'noopener');
          return;
        }
        selectSector(sec);
      });
      btn.addEventListener('keydown', function (ev) {
        if (ev.target !== btn) return;
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          selectSector(sec);
        }
      });
      btn.addEventListener('dblclick', function (ev) {
        if (ev.target && ev.target.closest && ev.target.closest('a')) return;
        ev.preventDefault();
        ev.stopPropagation();
      });
      btn.addEventListener('mouseenter', function () {
        if (!canHover) return;
        hoveredSector = sec;
        renderDockWashes();
        if (selectedHubIdx === null && !selectedSector) highlightSector(sec);
      });
      btn.addEventListener('mouseleave', function () {
        if (hoveredSector === sec) hoveredSector = null;
        renderDockWashes();
        if (selectedHubIdx === null && !selectedSector) clearVectors();
      });
    });
    function syncMobileConstellationChrome() {
      if (typeof window === 'undefined') return;
      var hintEl = document.getElementById('cos-legend-hint');
      var isTouchOrMobile = !canHover || window.innerWidth <= 760;
      if (hintEl) {
        hintEl.textContent = isTouchOrMobile
          ? '点赛道看详情与直达 · 点枢纽锁邻居 · 点星开导读'
          : '点赛道聚焦（再点取消）· 点星点开导读';
      }
      var mobFs = getMobileLabelFont();
      var placed = [];
      var orderedHubs = hubs.slice().sort(function (a, b) {
        return ((b.cross ? 1 : 0) - (a.cross ? 1 : 0)) || (b.cnt - a.cnt);
      });
      orderedHubs.forEach(function (h) {
        var lbl = hubLblByIdx.get(h.i);
        if (!lbl) return;
        lbl.classList.remove('is-mob-rest');
        if (mobFs) {
          lbl.style.fontSize = mobFs + 'px';
          lbl.style.strokeWidth = '4.4px';
        } else {
          lbl.style.fontSize = '';
          lbl.style.strokeWidth = '';
          lbl.setAttribute('y', String(h.lblY));
        }
      });
      if (mobFs) {
        orderedHubs.forEach(function (h) {
          if (placed.length >= 10) return;
          var lbl = hubLblByIdx.get(h.i);
          if (!lbl) return;
          var lw = estLabelW(h.short, mobFs * 1.04, mobFs * 0.62, 18);
          var lh = mobFs + 10;
          var x1 = h.x - lw * 0.5, x2 = h.x + lw * 0.5;
          if (x1 < 10 || x2 > W - 10) return;
          var cy = h.y + (h.beadR || 5) + mobFs * 0.92;
          if (cy > H - 12) cy = h.y - (h.beadR || 5) - mobFs * 0.45;
          if (cy < lh * 0.8 || cy > H - 10) return;
          var y1 = cy - lh * 0.65, y2 = cy + lh * 0.35;
          for (var pi = 0; pi < placed.length; pi++) {
            var b = placed[pi];
            if (!(x2 + 6 < b[0] || x1 - 6 > b[2] || y2 + 6 < b[1] || y1 - 6 > b[3])) return;
          }
          placed.push([x1, y1, x2, y2]);
          lbl.setAttribute('y', cy.toFixed(1));
          lbl.classList.add('is-mob-rest');
        });
        if (selectedHubIdx !== null) highlightHub(selectedHubIdx);
        else if (selectedSector) highlightSector(selectedSector);
      }
    }

    if (typeof window !== 'undefined') {
      window.addEventListener('resize', function () {
        syncMobileConstellationChrome();
        if (selectedSector || hoveredSector) renderDockWashes();
        if (panelEl && panelEl.querySelector('.pnp-sector-cta')) mountCtaWash();
      });
      requestAnimationFrame(syncMobileConstellationChrome);
    }

    svgEl.appendChild(washLayer);
    svgEl.appendChild(filLayer);
    svgEl.appendChild(vecLayer);
    svgEl.appendChild(starsLayer);
    svgEl.appendChild(hubsLayer);
    svgEl.appendChild(labelsLayer);

    svgEl.addEventListener('mouseleave', function () { hideTip(); restoreFocus(); });
    svgEl.addEventListener('click', function (ev) {
      if (svgEl.dataset.justDragged === '1') return;
      if (ev.target !== svgEl) return;
      var sr = svgEl.getBoundingClientRect();
      if (sr.width > 0 && sr.height > 0 && typeof ev.clientX === 'number') {
        var px = 0, py = 0;
        var zg = svgEl.querySelector('#m1-zoom-g') || svgEl;
        var ctm = zg.getScreenCTM ? zg.getScreenCTM() : null;
        if (ctm && typeof svgEl.createSVGPoint === 'function') {
          var pt = svgEl.createSVGPoint();
          pt.x = ev.clientX;
          pt.y = ev.clientY;
          var wp = pt.matrixTransform(ctm.inverse());
          px = wp.x;
          py = wp.y;
        } else {
          px = (ev.clientX - sr.left) * (W / sr.width);
          py = (ev.clientY - sr.top) * (H / sr.height);
        }
        var bestHub = null, bestHubD = 26;
        hubs.forEach(function (h) {
          var d = Math.hypot(h.x - px, h.y - py);
          if (d < bestHubD) { bestHubD = d; bestHub = h; }
        });
        if (bestHub) { selectHub(bestHub.i); return; }
        var bestArt = null, bestArtD = 18;
        arts.forEach(function (a) {
          var d = Math.hypot(a.x - px, a.y - py);
          if (d < bestArtD) { bestArtD = d; bestArt = a; }
        });
        if (bestArt && typeof window !== 'undefined') {
          window.location.href = bestArt.href;
          return;
        }
      }
      if (selectedHubIdx !== null || selectedSector) clearSelection();
    });

    return { clear: clearSelection };
  }

  return { mount: mount };
});
