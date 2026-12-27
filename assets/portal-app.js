RWCommon.initThemeSwitcher();

const escHtml = RWCommon.escHtml;

(function initPortalConstellation() {
  const svgEl = document.getElementById('portal-constellation-svg');
  const dataEl = document.getElementById('portal-constellation-data');
  if (!svgEl || !dataEl || !window.PortalConstellation) return;
  let constellationData = {};
  try {
    constellationData = JSON.parse(dataEl.textContent || '{}');
  } catch (_e) {
    return;
  }
  const tipEl = document.getElementById('portal-constellation-tip');
  const dockEl = document.getElementById('sector-dock');
  const railFeedEl = document.getElementById('portal-rail-feed');
  const panelEl = document.getElementById('portal-node-panel');
  const api = window.PortalConstellation.mount({
    svgEl,
    tipEl,
    dockEl,
    railFeedEl,
    panelEl,
    data: constellationData,
  });

  // Anchored floating hub card positioner & dismissal
  if (panelEl) {
    let cardRaf = 0;
    const triggerBloom = () => {
      panelEl.classList.remove('is-blooming');
      void panelEl.offsetWidth;
      panelEl.classList.add('is-blooming');
    };
    const positionCard = (shouldBloom) => {
      if (panelEl.hidden || !panelEl.classList.contains('is-floating-card')) {
        panelEl.classList.remove('is-blooming');
        return;
      }
      const vw = window.innerWidth || 1280;
      const vh = window.innerHeight || 900;
      if (vw <= 640) {
        panelEl.style.left = '';
        panelEl.style.top = '';
        panelEl.style.transformOrigin = 'center bottom';
        if (shouldBloom) triggerBloom();
        return;
      }
      const hubBead = svgEl.querySelector('.cs-hub-g.is-active .cs-hub-bead');
      if (!hubBead) return;
      const ar = hubBead.getBoundingClientRect();
      const cardW = Math.min(322, vw - 32);
      const maxH = Math.min(388, Math.max(200, vh - 96));
      const estH = Math.min(maxH, Math.max(180, panelEl.scrollHeight || 280));
      const gap = 16;
      let left = 16;
      let origin = 'left ';
      if (ar.right + gap + cardW <= vw - 16) {
        left = ar.right + gap;
        origin = 'left ';
      } else if (ar.left - gap - cardW >= 16) {
        left = ar.left - gap - cardW;
        origin = 'right ';
      } else {
        left = Math.max(16, Math.min(vw - cardW - 16, ar.left + ar.width * 0.5 - cardW * 0.5));
        origin = 'center ';
      }
      const cy = ar.top + ar.height * 0.5;
      const top = Math.max(60, Math.min(vh - estH - 18, cy - 48));
      origin += Math.round(Math.max(12, Math.min(estH - 12, cy - top))) + 'px';
      panelEl.style.left = Math.round(left) + 'px';
      panelEl.style.top = Math.round(top) + 'px';
      panelEl.style.transformOrigin = origin;
      if (shouldBloom) triggerBloom();
    };
    window.rwPortalPositionCard = positionCard;

    const scheduleReposition = () => {
      if (panelEl.hidden || !panelEl.classList.contains('is-floating-card')) return;
      if (cardRaf) cancelAnimationFrame(cardRaf);
      cardRaf = requestAnimationFrame(() => {
        cardRaf = 0;
        positionCard(false);
      });
    };
    window.addEventListener('resize', scheduleReposition, { passive: true });
    window.addEventListener('scroll', scheduleReposition, { passive: true });

    document.addEventListener('click', (ev) => {
      if (panelEl.hidden) return;
      const t = ev.target;
      if (!t || !t.closest || !t.isConnected) return;
      if (t.closest('#portal-node-panel') || t.closest('.cs-hub-g') || t.closest('.sec-chip')) return;
      if (t.closest('#portal-constellation-svg') || t.closest('.cos-zoom-bar')) return;
      if (api && typeof api.clear === 'function') api.clear();
    });
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && !panelEl.hidden) {
        if (api && typeof api.clear === 'function') api.clear();
      }
    });
  }

  // Constellation zoom, pan, semantic LOD, and clickable article labels
  const baseW = Number(constellationData.w || 1000);
  const baseH = Number(constellationData.h || 640);
  const hubs = constellationData.hubs || [];
  const arts = constellationData.articles || [];
  const gridBg = svgEl.closest('.cos-grid-bg');
  const SVG_NS = 'http://www.w3.org/2000/svg';

  const zoomG = document.createElementNS(SVG_NS, 'g');
  zoomG.setAttribute('id', 'm1-zoom-g');
  ['pc-wash-layer', 'pc-fil-layer', 'pc-vec-layer', 'pc-stars-layer', 'pc-hubs-layer', 'pc-labels-layer'].forEach((lid) => {
    const node = svgEl.querySelector('#' + lid);
    if (node) zoomG.appendChild(node);
  });
  const artLabelsLayer = document.createElementNS(SVG_NS, 'g');
  artLabelsLayer.setAttribute('id', 'pc-art-labels-layer');
  const labelsLayer = zoomG.querySelector('#pc-labels-layer');
  if (labelsLayer) zoomG.insertBefore(artLabelsLayer, labelsLayer);
  else zoomG.appendChild(artLabelsLayer);
  svgEl.appendChild(zoomG);

  const lblNodes = Array.from(zoomG.querySelectorAll('#pc-labels-layer .cs-hub-lbl'));
  const hubNodes = Array.from(zoomG.querySelectorAll('#pc-hubs-layer .cs-hub-g'));
  const starNodes = Array.from(zoomG.querySelectorAll('#pc-stars-layer .cs-star'));
  const filHubNodes = Array.from(zoomG.querySelectorAll('#pc-fil-layer .cs-fil-hub'));
  const filArtNodes = Array.from(zoomG.querySelectorAll('#pc-fil-layer .cs-fil-art'));
  const baseStarRs = starNodes.map((c, i) => Number(c.getAttribute('r') || (arts[i] && arts[i].r) || 1.8));
  const baseBeadRs = hubNodes.map((g) => {
    const b = g.querySelector('.cs-hub-bead');
    return b ? Number(b.getAttribute('r') || 5) : 5;
  });
  const restFlags = hubs.map((h) => Boolean(h.showLbl));

  let zoom = 1;
  let tx = 0;
  let ty = 0;
  const MIN_Z = 1;
  const MAX_Z = 3.8;

  const readoutEl = document.getElementById('cos-zoom-readout');
  const resetBtn = document.getElementById('cos-zoom-reset');
  const hintEl = document.getElementById('cos-zoom-hint');
  const zoomInBtn = document.getElementById('cos-zoom-in');
  const zoomOutBtn = document.getElementById('cos-zoom-out');

  const clientToSvgPt = (cx, cy) => {
    const ctm = svgEl.getScreenCTM ? svgEl.getScreenCTM() : null;
    if (!ctm || typeof svgEl.createSVGPoint !== 'function') {
      const sr = svgEl.getBoundingClientRect();
      return {
        x: ((cx - sr.left) / Math.max(1, sr.width)) * baseW,
        y: ((cy - sr.top) / Math.max(1, sr.height)) * baseH,
      };
    }
    const pt = svgEl.createSVGPoint();
    pt.x = cx;
    pt.y = cy;
    const res = pt.matrixTransform(ctm.inverse());
    return { x: res.x, y: res.y };
  };

  const getVisibleSvgBounds = () => {
    const sr = svgEl.getBoundingClientRect();
    const tl = clientToSvgPt(sr.left, sr.top);
    const br = clientToSvgPt(sr.right, sr.bottom);
    return { l: tl.x, t: tl.y, r: br.x, b: br.y, w: br.x - tl.x, h: br.y - tl.y };
  };

  const estW = (str, fs) => {
    let w = 0;
    for (let i = 0; i < str.length; i++) w += str.charCodeAt(i) > 127 ? fs * 1.02 : fs * 0.56;
    return w + fs * 1.25;
  };

  const shortArtLabel = (raw, maxChars) => {
    let s = String(raw || '').trim();
    s = s.replace(/^@[A-Za-z0-9_]+\s*(?:\([^)]*\))?[：:]\s*/, '');
    s = s.replace(/\s+/g, ' ');
    if (s.length <= maxChars) return s;
    return s.slice(0, maxChars - 1).trim() + '…';
  };

  const clampPan = () => {
    const vis = getVisibleSvgBounds();
    if (zoom <= 1.001) {
      zoom = 1;
      tx = 0;
      ty = 0;
      return;
    }
    const spanW = baseW * zoom;
    const spanH = baseH * zoom;
    if (spanW <= vis.w + 0.5) tx = vis.l + (vis.w - spanW) * 0.5;
    else tx = Math.min(vis.l, Math.max(vis.r - spanW, tx));
    if (spanH <= vis.h + 0.5) ty = vis.t + (vis.h - spanH) * 0.5;
    else ty = Math.min(vis.t, Math.max(vis.b - spanH, ty));
  };

  const updateLOD = () => {
    const isMob = (window.innerWidth || 1280) <= 640;
    const sr = svgEl.getBoundingClientRect();
    const scale = (sr.width && sr.width > 80 ? sr.width : Math.max(300, (window.innerWidth || 390) - 24)) / baseW;
    const baseFs = isMob ? Math.min(25, Math.max(10.2, 9.6 / scale)) : 10.2;
    const invFont = 1 / Math.pow(zoom, 0.72);
    const fs = Math.max(3.8, baseFs * invFont);
    const sw = Math.max(0.85, (isMob ? 3.8 : 2.2) * invFont);
    const showCounts = zoom >= 2.05;
    const tier = zoom >= 2.05 ? 3 : (zoom >= 1.45 ? 2 : 1);

    const beadFactor = 1 / Math.pow(zoom, 0.52);
    const starFactor = 1 / Math.pow(zoom, 0.44);
    const starOp = zoom >= 2.25 ? '0.72' : (zoom >= 1.7 ? '0.56' : '');
    hubNodes.forEach((g, idx) => {
      const b = g.querySelector('.cs-hub-bead');
      if (b) b.setAttribute('r', (baseBeadRs[idx] * beadFactor).toFixed(2));
    });
    starNodes.forEach((c, idx) => {
      c.setAttribute('r', (baseStarRs[idx] * starFactor).toFixed(2));
      c.style.opacity = starOp;
    });

    const filHubOp = tier === 3 ? 'rgba(28, 32, 30, 0.13)' : (tier === 2 ? 'rgba(28, 32, 30, 0.095)' : 'rgba(28, 32, 30, 0.075)');
    const filArtOp = tier === 3 ? 'rgba(28, 32, 30, 0.09)' : (tier === 2 ? 'rgba(28, 32, 30, 0.064)' : 'rgba(28, 32, 30, 0.048)');
    const filW = Math.max(0.35, 0.9 / Math.pow(zoom, 0.58));
    const artW = Math.max(0.28, 0.65 / Math.pow(zoom, 0.58));
    filHubNodes.forEach((el) => { el.style.stroke = filHubOp; el.style.strokeWidth = filW.toFixed(2) + 'px'; });
    filArtNodes.forEach((el) => { el.style.stroke = filArtOp; el.style.strokeWidth = artW.toFixed(2) + 'px'; });

    const vis = getVisibleSvgBounds();
    const vx0 = (vis.l - tx) / zoom;
    const vy0 = (vis.t - ty) / zoom;
    const vx1 = (vis.r - tx) / zoom;
    const vy1 = (vis.b - ty) / zoom;

    const rankedIdx = hubs.map((_h, i) => i).sort((a, b) => {
      const ha = hubs[a], hb = hubs[b];
      if (tier === 1 && !isMob) {
        return (restFlags[b] ? 1 : 0) - (restFlags[a] ? 1 : 0) || (hb.cnt - ha.cnt);
      }
      const ta = ha.short && !/(?:…|\.\.)$/.test(ha.short) ? 1 : 0;
      const tb = hb.short && !/(?:…|\.\.)$/.test(hb.short) ? 1 : 0;
      return (restFlags[b] ? 1 : 0) - (restFlags[a] ? 1 : 0)
        || ((hb.cross ? 1 : 0) - (ha.cross ? 1 : 0))
        || (tb - ta)
        || (hb.cnt - ha.cnt);
    });

    const maxHubLabels = tier === 3 ? 48 : (tier === 2 ? 30 : (isMob ? 8 : 16));
    const placed = [];
    let shownHubs = 0;

    lblNodes.forEach((lbl, idx) => {
      const h = hubs[idx];
      if (!h) return;
      lbl.classList.remove('is-lod-rest', 'is-mob-rest');
      lbl.style.fontSize = fs.toFixed(2) + 'px';
      lbl.style.strokeWidth = sw.toFixed(2) + 'px';
      lbl.textContent = showCounts ? (h.short + ' · ' + h.cnt) : h.short;
    });

    if (tier === 1 && !isMob) {
      lblNodes.forEach((lbl, idx) => {
        if (!restFlags[idx]) return;
        const h = hubs[idx];
        if (!h) return;
        const lw = estW(lbl.textContent || h.short, fs);
        const lh = fs * 1.65;
        const cy = Number(lbl.getAttribute('y') || h.lblY);
        placed.push([h.x - lw * 0.5, cy - lh * 0.65, h.x + lw * 0.5, cy + lh * 0.35]);
        lbl.classList.add('is-lod-rest');
      });
    } else {
      rankedIdx.forEach((idx) => {
        if (shownHubs >= maxHubLabels) return;
        const h = hubs[idx];
        const lbl = lblNodes[idx];
        if (!h || !lbl) return;
        if (tier === 1 && isMob && !restFlags[idx]) return;
        if (tier === 2 && !restFlags[idx] && !h.cross && h.cnt < 3) return;
        const txt = lbl.textContent || h.short;
        const lw = estW(txt, fs);
        const lh = fs * (isMob ? 1.48 : 1.65);
        const pad = fs * (isMob ? 0.45 : 0.35);
        const hr = baseBeadRs[idx] * beadFactor;
        const cands = [h.y - hr - fs * 0.65, h.y + hr + fs * 1.1];
        for (let ci = 0; ci < cands.length; ci++) {
          const cy = cands[ci];
          const x1 = h.x - lw * 0.5, x2 = h.x + lw * 0.5;
          const y1 = cy - lh * 0.65, y2 = cy + lh * 0.35;
          if (x1 < vx0 + 6 || x2 > vx1 - 6 || y1 < vy0 + 6 || y2 > vy1 - 6) continue;
          let hit = false;
          for (let pi = 0; pi < placed.length; pi++) {
            const b = placed[pi];
            if (!(x2 + pad < b[0] || x1 - pad > b[2] || y2 + pad < b[1] || y1 - pad > b[3])) {
              hit = true;
              break;
            }
          }
          if (!hit) {
            placed.push([x1, y1, x2, y2]);
            lbl.setAttribute('y', cy.toFixed(1));
            lbl.classList.add('is-lod-rest');
            shownHubs += 1;
            break;
          }
        }
      });
    }

    artLabelsLayer.innerHTML = '';
    if (!isMob && zoom >= 1.70) {
      const artBudget = zoom >= 2.25 ? 32 : 18;
      const maxChars = zoom >= 2.25 ? 16 : 12;
      const showDate = zoom >= 2.25;
      const artFs = Math.max(3.2, 8.8 / Math.pow(zoom, 0.78));
      const artSw = Math.max(0.32, 0.95 / Math.pow(zoom, 0.78));
      const artPad = artFs * 0.52;
      const artLh = artFs * 1.62;

      const candsArt = arts.filter((a) => (
        a.x >= vx0 + 10 && a.x <= vx1 - 10 && a.y >= vy0 + 10 && a.y <= vy1 - 10
      )).sort((a, b) => {
        const da = /^\d{4}-\d{2}-\d{2}$/.test(a.date || '') ? a.date : '';
        const db = /^\d{4}-\d{2}-\d{2}$/.test(b.date || '') ? b.date : '';
        if (db !== da) return db.localeCompare(da);
        return (b.r || 0) - (a.r || 0);
      });

      let shownArt = 0;
      for (let ai = 0; ai < candsArt.length && shownArt < artBudget; ai++) {
        const art = candsArt[ai];
        const shortT = shortArtLabel(art.title, maxChars);
        const dm = /^\d{4}-(\d{2})-(\d{2})$/.exec(art.date || '');
        const dateTag = (showDate && dm) ? (' · ' + dm[1] + '.' + dm[2]) : '';
        const fullStr = shortT + dateTag;
        const alw = estW(fullStr, artFs);
        const ar = (art.r || 1.8) * starFactor;
        let acy = art.y - ar - artFs * 0.52;
        const ax1 = art.x - alw * 0.5, ax2 = art.x + alw * 0.5;
        let ay1 = acy - artLh * 0.65, ay2 = acy + artLh * 0.35;
        if (ax1 < vx0 + 6 || ax2 > vx1 - 6 || ay1 < vy0 + 6 || ay2 > vy1 - 6) {
          acy = art.y + ar + artFs * 1.05;
          ay1 = acy - artLh * 0.65;
          ay2 = acy + artLh * 0.35;
          if (ax1 < vx0 + 6 || ax2 > vx1 - 6 || ay1 < vy0 + 6 || ay2 > vy1 - 6) continue;
        }
        let aHit = false;
        for (let pIdx = 0; pIdx < placed.length; pIdx++) {
          const pb = placed[pIdx];
          if (!(ax2 + artPad < pb[0] || ax1 - artPad > pb[2] || ay2 + artPad < pb[1] || ay1 - artPad > pb[3])) {
            aHit = true;
            break;
          }
        }
        if (aHit) continue;
        placed.push([ax1, ay1, ax2, ay2]);
        const txtEl = document.createElementNS(SVG_NS, 'text');
        txtEl.setAttribute('class', 'cs-art-lbl');
        txtEl.setAttribute('x', art.x.toFixed(1));
        txtEl.setAttribute('y', acy.toFixed(1));
        txtEl.setAttribute('text-anchor', 'middle');
        txtEl.style.fontSize = artFs.toFixed(2) + 'px';
        txtEl.style.strokeWidth = artSw.toFixed(2) + 'px';
        const tt = document.createElementNS(SVG_NS, 'title');
        tt.textContent = art.title + (art.date ? ' (' + art.date + ')' : '');
        txtEl.appendChild(tt);
        txtEl.appendChild(document.createTextNode(shortT));
        if (dateTag) {
          const sp = document.createElementNS(SVG_NS, 'tspan');
          sp.setAttribute('class', 'cs-art-lbl-sub');
          sp.textContent = dateTag;
          txtEl.appendChild(sp);
        }
        txtEl.addEventListener('click', (ev) => {
          ev.stopPropagation();
          if (ev.metaKey || ev.ctrlKey) window.open(art.href, '_blank', 'noopener');
          else window.location.href = art.href;
        });
        artLabelsLayer.appendChild(txtEl);
        shownArt += 1;
      }
    }
  };

  const applyTransform = () => {
    clampPan();
    zoomG.setAttribute('transform', 'translate(' + tx.toFixed(2) + ' ' + ty.toFixed(2) + ') scale(' + zoom.toFixed(3) + ')');
    if (readoutEl) readoutEl.textContent = zoom.toFixed(1) + '×';
    const isZ = zoom > 1.02;
    if (resetBtn) resetBtn.hidden = !isZ;
    if (hintEl) hintEl.textContent = isZ ? '拖拽平移 · ⌘/双指缩放' : '⌘+滚轮/双指缩放';
    if (gridBg) gridBg.classList.toggle('is-zoomed', isZ);
    updateLOD();
    if (panelEl && !panelEl.hidden && panelEl.classList.contains('is-floating-card') && typeof window.rwPortalPositionCard === 'function') {
      window.rwPortalPositionCard(false);
    }
  };

  const zoomAround = (nextZ, svgPx, svgPy) => {
    const clamped = Math.max(MIN_Z, Math.min(MAX_Z, nextZ));
    if (Math.abs(clamped - zoom) < 0.005) return;
    const worldX = (svgPx - tx) / zoom;
    const worldY = (svgPy - ty) / zoom;
    zoom = clamped;
    tx = svgPx - worldX * zoom;
    ty = svgPy - worldY * zoom;
    applyTransform();
  };

  if (zoomInBtn) zoomInBtn.addEventListener('click', () => zoomAround(zoom * 1.4, baseW * 0.5, baseH * 0.5));
  if (zoomOutBtn) zoomOutBtn.addEventListener('click', () => zoomAround(zoom / 1.4, baseW * 0.5, baseH * 0.5));
  if (resetBtn) resetBtn.addEventListener('click', () => { zoom = 1; tx = 0; ty = 0; applyTransform(); });

  svgEl.addEventListener('wheel', (ev) => {
    if (!(ev.ctrlKey || ev.metaKey)) return;
    ev.preventDefault();
    const pt = clientToSvgPt(ev.clientX, ev.clientY);
    zoomAround(zoom * (ev.deltaY < 0 ? 1.14 : (1 / 1.14)), pt.x, pt.y);
  }, { passive: false });

  svgEl.addEventListener('dblclick', (ev) => {
    if (ev.target && ev.target.closest && ev.target.closest('.cs-hub-g, .cs-star, .cs-art-lbl')) return;
    const pt = clientToSvgPt(ev.clientX, ev.clientY);
    const next = zoom < 1.5 ? 1.85 : (zoom < 2.35 ? 2.55 : 1);
    zoomAround(next, pt.x, pt.y);
  });

  // Touch pinch zoom
  const activeTouches = new Map();
  let pinchState = null;
  svgEl.addEventListener('pointerdown', (ev) => {
    if (ev.pointerType === 'touch') {
      activeTouches.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
      if (activeTouches.size === 2) {
        const pts = Array.from(activeTouches.values());
        pinchState = { dist: Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y), zoom };
      }
      return;
    }
    if (zoom <= 1.02 || ev.button !== 0) return;
    dragState = { id: ev.pointerId, startX: ev.clientX, startY: ev.clientY, startTx: tx, startTy: ty, moved: false };
  });
  let dragState = null;
  window.addEventListener('pointermove', (ev) => {
    if (ev.pointerType === 'touch' && activeTouches.has(ev.pointerId)) {
      activeTouches.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
      if (activeTouches.size === 2 && pinchState && pinchState.dist > 10) {
        const pts = Array.from(activeTouches.values());
        const d = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        const mid = clientToSvgPt((pts[0].x + pts[1].x) * 0.5, (pts[0].y + pts[1].y) * 0.5);
        zoomAround(pinchState.zoom * (d / pinchState.dist), mid.x, mid.y);
      }
      return;
    }
    if (!dragState || ev.pointerId !== dragState.id) return;
    const dxPx = ev.clientX - dragState.startX;
    const dyPx = ev.clientY - dragState.startY;
    if (!dragState.moved && Math.hypot(dxPx, dyPx) > 4) {
      dragState.moved = true;
      if (gridBg) gridBg.classList.add('is-dragging');
    }
    if (!dragState.moved) return;
    const p0 = clientToSvgPt(0, 0);
    const p1 = clientToSvgPt(dxPx, dyPx);
    tx = dragState.startTx + (p1.x - p0.x);
    ty = dragState.startTy + (p1.y - p0.y);
    applyTransform();
  });
  const endPointer = (ev) => {
    if (ev.pointerType === 'touch') {
      activeTouches.delete(ev.pointerId);
      if (activeTouches.size < 2) pinchState = null;
    }
    if (!dragState || ev.pointerId !== dragState.id) return;
    if (dragState.moved) {
      svgEl.dataset.justDragged = '1';
      window.setTimeout(() => { delete svgEl.dataset.justDragged; }, 160);
    }
    dragState = null;
    if (gridBg) gridBg.classList.remove('is-dragging');
  };
  window.addEventListener('pointerup', endPointer);
  window.addEventListener('pointercancel', endPointer);

  if (tipEl && gridBg) {
    svgEl.addEventListener('pointermove', (ev) => {
      if (zoom <= 1.02 || tipEl.style.display === 'none') return;
      const gr = gridBg.getBoundingClientRect();
      const tw = tipEl.offsetWidth || 248;
      const th = tipEl.offsetHeight || 68;
      let lx = ev.clientX - gr.left + 14;
      if (lx + tw > gr.width - 10) lx = ev.clientX - gr.left - tw - 14;
      lx = Math.max(8, Math.min(gr.width - tw - 8, lx));
      const ly = Math.max(8, Math.min(gr.height - th - 8, ev.clientY - gr.top - th * 0.5));
      tipEl.style.left = Math.round(lx) + 'px';
      tipEl.style.top = Math.round(ly) + 'px';
    }, { passive: true });
  }

  applyTransform();
  requestAnimationFrame(() => window.setTimeout(updateLOD, 36));
  window.addEventListener('resize', () => window.setTimeout(applyTransform, 36), { passive: true });
})();

(function initTodayFeedPager() {
  const rawEl = document.getElementById('portal-today-feed');
  const listEl = document.getElementById('today-feed-list');
  const railFeedEl = document.getElementById('portal-rail-feed');
  const sectorsEl = document.getElementById('sectors');
  const pagerEl = document.getElementById('today-feed-pager');
  const archiveLinkEl = document.getElementById('today-feed-archive-link');
  const idxEl = document.getElementById('feed-page-idx');
  const prevBtn = document.getElementById('feed-prev');
  const nextBtn = document.getElementById('feed-next');
  if (!rawEl || !listEl || !listEl.classList.contains('feed-list')) return;
  let data = {};
  try { data = JSON.parse(rawEl.textContent || '{}'); } catch (_e) { return; }
  const entries = Array.isArray(data.entries) ? data.entries : [];
  if (!entries.length) return;

  let pages = [entries];
  let page = 0;

  function renderRowsHtml(slice, forceAllSecTags) {
    let prevSec = '';
    return slice.map(item => {
      const sec = item.sector || '';
      const showSec = forceAllSecTags || (sec && sec !== prevSec);
      const secTag = showSec && sec ? '<span class="feed-sec">' + escHtml(sec) + '</span>' : '';
      prevSec = sec;
      return '<li class="feed-row">'
        + '<div class="feed-content">'
        + secTag
        + '<a class="feed-ttl" href="' + escHtml(item.href) + '" title="' + escHtml(item.title) + '">' + escHtml(item.title) + '</a>'
        + '</div>'
        + '</li>';
    }).join('');
  }

  function computeAvailableBudgetPx() {
    if (!railFeedEl || !sectorsEl) return 540;
    const frontEl = sectorsEl.parentElement;
    if (frontEl) {
      const cols = (window.getComputedStyle(frontEl).gridTemplateColumns || '').trim().split(/\s+/);
      if (cols.length < 2) {
        return 640;
      }
    }
    const sectorsRect = sectorsEl.getBoundingClientRect();
    const feedRect = railFeedEl.getBoundingClientRect();
    if (sectorsRect.height <= 0 || listEl.clientWidth <= 0) return 540;
    const headEl = railFeedEl.querySelector('.rail-head');
    const actionsEl = railFeedEl.querySelector('.rail-actions');
    const headH = headEl ? headEl.getBoundingClientRect().height + 8 : 28;
    const actionsH = actionsEl ? Math.max(36, actionsEl.getBoundingClientRect().height) : 40;
    const targetRailH = Math.max(300, sectorsRect.bottom - feedRect.top);
    return Math.max(180, targetRailH - headH - actionsH - 12);
  }

  function packPagesByHeight() {
    if (railFeedEl && railFeedEl.hidden) return;
    if (listEl.clientWidth <= 0) return;

    const anchorItem = (pages[page] && pages[page][0]) || entries[0];
    const budgetPx = computeAvailableBudgetPx();

    listEl.innerHTML = renderRowsHtml(entries, true);
    const rowNodes = Array.from(listEl.children);
    if (rowNodes.length !== entries.length) {
      pages = [entries];
      renderPage(0);
      return;
    }

    const metrics = rowNodes.map(li => {
      const fullH = li.getBoundingClientRect().height || 46;
      const secNode = li.querySelector('.feed-sec');
      let secH = 0;
      if (secNode) {
        const st = window.getComputedStyle(secNode);
        secH = secNode.getBoundingClientRect().height + (parseFloat(st.marginBottom) || 0);
      }
      return { fullH, bareH: Math.max(24, fullH - secH) };
    });

    const packed = [];
    let curSlice = [];
    let usedH = 0;
    let prevSec = '';

    for (let i = 0; i < entries.length; i += 1) {
      const ent = entries[i];
      const sec = ent.sector || '';
      const m = metrics[i];
      const needsSec = curSlice.length === 0 || (sec && sec !== prevSec);
      const cost = needsSec ? m.fullH : m.bareH;

      if (curSlice.length > 0 && (usedH + cost) > budgetPx) {
        packed.push(curSlice);
        curSlice = [ent];
        usedH = m.fullH;
        prevSec = sec;
      } else {
        curSlice.push(ent);
        usedH += cost;
        prevSec = sec;
      }
    }
    if (curSlice.length > 0) packed.push(curSlice);
    pages = packed.length ? packed : [entries];

    let targetPage = 0;
    if (anchorItem) {
      const foundIdx = pages.findIndex(sl => sl.includes(anchorItem));
      if (foundIdx >= 0) targetPage = foundIdx;
    }
    renderPage(targetPage);
  }

  function renderPage(nextPage) {
    const totalPages = Math.max(1, pages.length);
    page = ((nextPage % totalPages) + totalPages) % totalPages;
    listEl.innerHTML = renderRowsHtml(pages[page] || [], false);
    const multi = totalPages > 1;
    if (pagerEl) pagerEl.hidden = !multi;
    if (archiveLinkEl) archiveLinkEl.hidden = multi;
    if (idxEl) idxEl.textContent = (page + 1) + '/' + totalPages;
  }

  prevBtn?.addEventListener('click', () => renderPage(page - 1));
  nextBtn?.addEventListener('click', () => renderPage(page + 1));

  packPagesByHeight();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => packPagesByHeight()).catch(() => {});
  }

  let resizeTimer = 0;
  function scheduleRepack() {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(packPagesByHeight, 120);
  }
  if (typeof ResizeObserver === 'function' && sectorsEl) {
    const ro = new ResizeObserver(scheduleRepack);
    ro.observe(sectorsEl);
    if (railFeedEl) ro.observe(railFeedEl);
  } else {
    window.addEventListener('resize', scheduleRepack, { passive: true });
  }
})();

(function initFocusRadarDrawer() {
  const radarEl = document.getElementById('focus-radar');
  const drawerEl = document.getElementById('focus-radar-drawer');
  const pulseEl = document.getElementById('focus-pulse-data');
  if (!radarEl || !drawerEl || !pulseEl) return;

  let pulse = {};
  try {
    pulse = JSON.parse(pulseEl.textContent || '{}');
  } catch (_e) {
    return;
  }
  const bySym = {};
  (pulse.symbols || []).forEach(function (s) {
    if (s && s.symbol) bySym[s.symbol] = s;
  });

  const rootPrefix = radarEl.getAttribute('data-root-prefix') || '';
  const catalystsHref = radarEl.getAttribute('data-catalysts-href') || (rootPrefix + 'catalysts/index.html');
  const pills = Array.from(radarEl.querySelectorAll('.focus-pill[data-focus-sym]'));
  let openSym = '';

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function closeDrawer() {
    openSym = '';
    drawerEl.hidden = true;
    drawerEl.innerHTML = '';
    pills.forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
  }

  function prefixHref(rel) {
    const s = String(rel || '');
    if (!s || !rootPrefix) return s;
    if (s.startsWith(rootPrefix) || s.startsWith('../') || s.startsWith('http://') || s.startsWith('https://')) return s;
    return rootPrefix + s;
  }

  function openDrawer(sym) {
    const item = bySym[sym];
    if (!item) return;
    openSym = sym;
    pills.forEach(function (b) {
      b.setAttribute('aria-expanded', b.getAttribute('data-focus-sym') === sym ? 'true' : 'false');
    });

    const thText = (item.theses && item.theses.length) ? ('关联：' + item.theses.join(' · ')) : '';
    const entLink = item.entity_url
      ? ('<a href="' + esc(prefixHref(item.entity_url)) + '">主体档案 ↗</a>')
      : '';
    const matrixLink = '<a href="' + esc(catalystsHref + '#sym=' + encodeURIComponent(sym)) + '">在矩阵中打开 →</a>';

    const rows = (item.timeline || []).map(function (ev) {
      const isDir = ev.hit === 'direct';
      const kindCls = isDir ? 'fd-kind is-direct' : 'fd-kind is-ripple';
      const kindTxt = (isDir ? '● ' : '⇢ ') + (ev.sub || '披露');
      const rpNote = (!isDir && ev.rp) ? (' <span class="muted">(' + esc(ev.rp) + ')</span>') : '';
      const acts = [];
      if (ev.u) {
        acts.push('<a href="' + esc(ev.u) + '" target="_blank" rel="noopener">原件 ↗</a>');
      }
      if (ev.bu) {
        acts.push('<a href="' + esc(prefixHref(ev.bu)) + '">因果导读</a>');
      } else if (ev.u) {
        const cmd = '/c ' + ev.u + ' [Catalyst: ' + sym + (ev.dl ? (' ' + ev.dl) : '') + (ev.th ? (' -> ' + ev.th) : '') + ']';
        acts.push('<button type="button" class="fd-promote-btn" data-promote-cmd="' + esc(cmd) + '">生成因果导读</button>');
      }
      return (
        '<tr>' +
        '<td class="fd-date">' + esc(ev.d) + '</td>' +
        '<td class="' + kindCls + '">' + esc(kindTxt) + '</td>' +
        '<td>' + esc(ev.t) + rpNote + '</td>' +
        '<td class="fd-delta">' + esc(ev.dl || '—') + '</td>' +
        '<td class="fd-actions">' + acts.join(' · ') + '</td>' +
        '</tr>'
      );
    });

    drawerEl.innerHTML =
      '<div class="focus-drawer-head">' +
      '<span class="focus-drawer-title">' + esc(item.symbol + ' · ' + (item.cn_alias || item.name)) +
      (item.market ? (' (' + esc(item.market) + ')') : '') + '</span>' +
      (thText ? ('<span>' + esc(thText) + '</span>') : '') +
      '<span class="focus-drawer-rollup">90d：' + esc(item.rollup_90d || '') + '</span>' +
      '<span class="focus-drawer-links">' +
      (entLink ? (entLink + ' · ') : '') +
      matrixLink + ' · ' +
      '<button type="button" class="focus-drawer-close" aria-label="收起">收起</button>' +
      '</span>' +
      '</div>' +
      '<div class="focus-drawer-table-wrap"><table class="focus-drawer-table"><tbody>' +
      (rows.join('') || '<tr><td class="muted">近 90d 暂无披露明细。</td></tr>') +
      '</tbody></table></div>';
    drawerEl.hidden = false;
  }

  pills.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const sym = btn.getAttribute('data-focus-sym') || '';
      if (openSym === sym) closeDrawer();
      else openDrawer(sym);
    });
  });

  drawerEl.addEventListener('click', function (e) {
    if (e.target && e.target.closest('.focus-drawer-close')) {
      closeDrawer();
      return;
    }
    const pBtn = e.target && e.target.closest('.fd-promote-btn');
    if (pBtn) {
      const cmd = pBtn.getAttribute('data-promote-cmd') || '';
      if (cmd && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(cmd).then(function () {
          const prev = pBtn.textContent;
          pBtn.textContent = '已复制 /c';
          window.setTimeout(function () { pBtn.textContent = prev; }, 1500);
        }).catch(function () {});
      }
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && openSym) closeDrawer();
  });
})();

RWCommon.initScrollSpy({ offset: 140 });
