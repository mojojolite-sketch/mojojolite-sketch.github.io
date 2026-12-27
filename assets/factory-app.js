(function() {
  RWCommon.initThemeSwitcher();

  const DATA = JSON.parse(document.getElementById('factory-data').textContent);
  const ontoToolbarEl = document.getElementById('wb-onto-toolbar');
  const kgSvgEl = document.getElementById('wb-kg-svg');
  const kgLegendEl = document.getElementById('wb-kg-legend');
  const kgDrawerEl = document.getElementById('wb-kg-drawer');
  const calSvgEl = document.getElementById('wb-cal-svg');
  const calGridWrapEl = document.getElementById('wb-cal-grid-wrap');
  const calTooltipEl = document.getElementById('wb-cal-tooltip');

  const calMeta = DATA.activity_calendar || {};
  const calDays = calMeta.days || {};

  const state = {
    ontoTab: 'tension',
    kgFocus: null,
    calDate: calMeta.default_date || calMeta.end_date || null,
    calLockedDate: null,
  };

  const escHtml = RWCommon.escHtml;

  function initSkillTree() {
    const cvEl = document.getElementById('wb-cv');
    const stWrapEl = document.getElementById('wb-st-wrap');
    const stSvgEl = document.getElementById('wb-st-svg');
    if (!cvEl || !stWrapEl || !stSvgEl) return;

    const eraBtns = Array.from(stWrapEl.querySelectorAll('.wb-st-era-btn'));
    const bloomBtns = Array.from(stWrapEl.querySelectorAll('.wb-st-bloom'));
    const nodeBtns = Array.from(stWrapEl.querySelectorAll('.wb-st-node'));

    const toneColors = {
      accent: 'var(--era-accent, #22543d)',
      ochre: 'var(--era-ochre, #8f5616)',
      terracotta: 'var(--era-terracotta, #9c4638)',
      violet: 'var(--era-violet, #4b5678)',
      cobalt: 'var(--era-cobalt, #2c587c)',
    };
    const toneColor = tone => toneColors[tone] || toneColors.accent;

    const yuasaWashColors = {
      accent: '#1aa384',
      ochre: '#e59a16',
      terracotta: '#e54d34',
      violet: '#6d5bd0',
      cobalt: '#2474d6',
    };
    const washColor = tone => yuasaWashColors[tone] || yuasaWashColors.accent;

    let lockedFocus = null;
    let hoverFocus = null;
    let curveRafId = null;
    let boilTimer = null;
    let boilFrame = 0;

    function stopBoil() {
      if (boilTimer !== null) {
        clearInterval(boilTimer);
        boilTimer = null;
      }
      const washLayer = stSvgEl.querySelector('#wb-st-wash-layer');
      if (washLayer) washLayer.removeAttribute('filter');
      const vecLayer = stSvgEl.querySelector('#wb-st-vec-layer');
      if (vecLayer) vecLayer.removeAttribute('filter');
    }

    function startBoil(washLayer, vecLayer, reducedMotion) {
      if (!washLayer) return;
      if (reducedMotion) {
        washLayer.setAttribute('filter', 'url(#wb-st-yuasa-wash-0)');
        return;
      }
      if (boilTimer !== null) return;
      boilFrame = 0;
      washLayer.setAttribute('filter', 'url(#wb-st-yuasa-wash-0)');
      if (vecLayer) vecLayer.setAttribute('filter', 'url(#wb-st-yuasa-boil-0)');
      boilTimer = setInterval(() => {
        if (!stWrapEl.classList.contains('has-focus') || !washLayer.isConnected) {
          stopBoil();
          return;
        }
        boilFrame = (boilFrame + 1) % 3;
        washLayer.setAttribute('filter', `url(#wb-st-yuasa-wash-${boilFrame})`);
        if (vecLayer && vecLayer.isConnected) {
          vecLayer.setAttribute('filter', `url(#wb-st-yuasa-boil-${boilFrame})`);
        }
      }, 165);
    }

    function parseRoots(el) {
      return String(el.getAttribute('data-roots') || '')
        .split(',')
        .map(s => s.trim())
        .filter(Boolean);
    }

    function buildYuasaMainSlash(rx, ry, rw, rh, variant, isBloom, maxW) {
      const xL = rx - (isBloom ? 14 : 12);
      const xR = Math.min(maxW + 12, rx + rw + (isBloom ? 16 : 15));
      const padY = isBloom ? 4.5 : 3.8;
      const slant = (variant === 1 ? -1 : 1) * (isBloom ? 4.5 : 3.5);
      const flickY = variant === 0 ? -5.5 : variant === 1 ? 5.0 : -3.5;
      const cyMid = ry + rh * 0.5;
      const txL = xL + (variant === 1 ? 4.5 : 1.0);
      const tyL = ry - padY - slant * 0.45;
      const bxL = xL + (variant === 1 ? 0.5 : 5.5);
      const byL = ry + rh + padY - slant * 0.35;
      const txR = Math.max(txL + 16, xR - (isBloom ? 13 : 11));
      const tyR = ry - padY + slant * 0.55 + (flickY < 0 ? -1.5 : 2.5);
      const bxR = Math.max(bxL + 16, xR - (isBloom ? 15 : 13));
      const byR = ry + rh + padY + slant * 0.45 + (flickY > 0 ? 1.5 : -3.8);
      const tipY = cyMid + slant * 0.4 + flickY;
      const mx = (txL + txR) * 0.52;
      const topCtrlY = (tyL + tyR) * 0.5 + (variant === 0 ? -4.2 : variant === 1 ? 2.4 : -3.2);
      const botCtrlY = (byL + byR) * 0.5 + (variant === 0 ? 3.8 : variant === 1 ? -2.2 : 4.2);
      return `M ${txL.toFixed(1)} ${tyL.toFixed(1)}`
        + ` Q ${mx.toFixed(1)} ${topCtrlY.toFixed(1)} ${txR.toFixed(1)} ${tyR.toFixed(1)}`
        + ` Q ${(xR - 2).toFixed(1)} ${(tyR * 0.45 + tipY * 0.55).toFixed(1)} ${xR.toFixed(1)} ${tipY.toFixed(1)}`
        + ` Q ${(xR - 4).toFixed(1)} ${(tipY * 0.55 + byR * 0.45).toFixed(1)} ${bxR.toFixed(1)} ${byR.toFixed(1)}`
        + ` Q ${mx.toFixed(1)} ${botCtrlY.toFixed(1)} ${bxL.toFixed(1)} ${byL.toFixed(1)}`
        + ` Q ${(xL - 5.5).toFixed(1)} ${(cyMid - slant * 0.25).toFixed(1)} ${txL.toFixed(1)} ${tyL.toFixed(1)} Z`;
    }

    function buildYuasaOverprintSlash(rx, ry, rw, rh, variant, isBloom, maxW) {
      const dx = variant === 1 ? -5 : 6;
      const dy = variant === 2 ? -3 : 3.5;
      const slant = (variant === 1 ? -1 : 1) * (isBloom ? 4.5 : 3.5);
      const oppSlant = -slant * 1.15;
      const sh = rh * 0.66;
      const cy = ry + rh * 0.5 + dy;
      const xL = rx + dx - (isBloom ? 10 : 8);
      const xR = Math.min(maxW + 10, rx + rw + dx + (isBloom ? 9 : 8));
      const txL = xL + 2.5;
      const tyL = cy - sh * 0.5 - oppSlant * 0.48;
      const byL = cy + sh * 0.5 - oppSlant * 0.36;
      const txR = Math.max(txL + 14, xR - 9);
      const tyR = cy - sh * 0.42 + oppSlant * 0.52;
      const bxR = Math.max(xL + 14, xR - 11);
      const byR = cy + sh * 0.34 + oppSlant * 0.42;
      const tipY = cy + oppSlant * 0.5 + (variant === 1 ? -3.2 : 2.8);
      const mx = (txL + txR) * 0.5;
      return `M ${txL.toFixed(1)} ${tyL.toFixed(1)}`
        + ` Q ${mx.toFixed(1)} ${(Math.min(tyL, tyR) - 2.6).toFixed(1)} ${txR.toFixed(1)} ${tyR.toFixed(1)}`
        + ` Q ${(xR - 1.5).toFixed(1)} ${(tyR * 0.45 + tipY * 0.55).toFixed(1)} ${xR.toFixed(1)} ${tipY.toFixed(1)}`
        + ` Q ${(xR - 3).toFixed(1)} ${(tipY * 0.55 + byR * 0.45).toFixed(1)} ${bxR.toFixed(1)} ${byR.toFixed(1)}`
        + ` Q ${mx.toFixed(1)} ${(Math.max(byL, byR) + 2.4).toFixed(1)} ${xL.toFixed(1)} ${byL.toFixed(1)}`
        + ` Q ${(xL - 4.0).toFixed(1)} ${(cy - oppSlant * 0.2).toFixed(1)} ${txL.toFixed(1)} ${tyL.toFixed(1)} Z`;
    }

    function drawCurves(pairs, litCards = []) {
      const NS = 'http://www.w3.org/2000/svg';
      stopBoil();
      if (curveRafId !== null) {
        cancelAnimationFrame(curveRafId);
        curveRafId = null;
      }
      const wrapRect = stWrapEl.getBoundingClientRect();
      const w = Math.max(100, Math.round(wrapRect.width));
      const h = Math.max(100, Math.round(wrapRect.height));
      stSvgEl.setAttribute('viewBox', `0 0 ${w} ${h}`);
      stSvgEl.innerHTML = '';
      if (!pairs.length && !litCards.length) return;

      const reducedMotion = Boolean(
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      );
      const defs = document.createElementNS(NS, 'defs');

      [2, 11, 29].forEach((seed, fi) => {
        const wf = document.createElementNS(NS, 'filter');
        wf.setAttribute('id', `wb-st-yuasa-wash-${fi}`);
        wf.setAttribute('filterUnits', 'userSpaceOnUse');
        wf.setAttribute('x', '-56');
        wf.setAttribute('y', '-44');
        wf.setAttribute('width', String(w + 112));
        wf.setAttribute('height', String(h + 88));
        const sNoise = document.createElementNS(NS, 'feTurbulence');
        sNoise.setAttribute('type', 'fractalNoise');
        sNoise.setAttribute('baseFrequency', '0.025');
        sNoise.setAttribute('numOctaves', '3');
        sNoise.setAttribute('seed', '9');
        sNoise.setAttribute('result', 'shapeNoise');
        const sDisp = document.createElementNS(NS, 'feDisplacementMap');
        sDisp.setAttribute('in', 'SourceGraphic');
        sDisp.setAttribute('in2', 'shapeNoise');
        sDisp.setAttribute('scale', '4.2');
        sDisp.setAttribute('xChannelSelector', 'R');
        sDisp.setAttribute('yChannelSelector', 'G');
        sDisp.setAttribute('result', 'gouache');
        const bNoise = document.createElementNS(NS, 'feTurbulence');
        bNoise.setAttribute('type', 'turbulence');
        bNoise.setAttribute('baseFrequency', '0.036');
        bNoise.setAttribute('numOctaves', '2');
        bNoise.setAttribute('seed', String(seed));
        bNoise.setAttribute('result', 'boilNoise');
        const bDisp = document.createElementNS(NS, 'feDisplacementMap');
        bDisp.setAttribute('in', 'gouache');
        bDisp.setAttribute('in2', 'boilNoise');
        bDisp.setAttribute('scale', '1.5');
        bDisp.setAttribute('xChannelSelector', 'R');
        bDisp.setAttribute('yChannelSelector', 'G');
        wf.appendChild(sNoise);
        wf.appendChild(sDisp);
        wf.appendChild(bNoise);
        wf.appendChild(bDisp);
        defs.appendChild(wf);
      });

      const washLayer = document.createElementNS(NS, 'g');
      washLayer.setAttribute('id', 'wb-st-wash-layer');
      washLayer.setAttribute('filter', 'url(#wb-st-yuasa-wash-0)');
      washLayer.setAttribute('pointer-events', 'none');
      const paintedWashes = [];

      litCards.forEach((card, ci) => {
        if (!card || !card.el) return;
        const titleEl = card.el.querySelector('.wb-st-bloom-title, .wb-st-node-title') || card.el;
        const tr = titleEl.getBoundingClientRect();
        const rx = tr.left - wrapRect.left;
        const rw = Math.max(24, tr.width);
        const rh = 7.5;
        const ry = tr.bottom - wrapRect.top - 4.5;
        const toneName = card.el.getAttribute('data-tone');
        const fillTone = washColor(toneName);
        const variant = ci % 3;
        const isBloom = Boolean(card.isBloom);
        const isPrimary = Boolean(card.isPrimary);

        const washG = document.createElementNS(NS, 'g');
        washG.setAttribute(
          'class',
          `wb-st-wash-g${isBloom ? ' is-bloom' : ' is-node'}${isPrimary ? ' is-primary' : ''}`
        );

        const outerPath = document.createElementNS(NS, 'path');
        outerPath.setAttribute('class', 'wb-st-wash-outer');
        outerPath.setAttribute('d', `M ${(rx - 3).toFixed(1)} ${(ry + rh * 0.72).toFixed(1)} Q ${(rx + rw * 0.48).toFixed(1)} ${(ry + 0.6).toFixed(1)} ${(rx + rw + 5).toFixed(1)} ${(ry + 0.8).toFixed(1)} L ${(rx + rw + 2).toFixed(1)} ${(ry + rh * 0.82).toFixed(1)} Q ${(rx + rw * 0.48).toFixed(1)} ${(ry + rh + 0.8).toFixed(1)} ${(rx - 1).toFixed(1)} ${(ry + rh).toFixed(1)} Z`);
        outerPath.setAttribute('fill', fillTone);
        washG.appendChild(outerPath);

        const corePath = document.createElementNS(NS, 'path');
        corePath.setAttribute('class', 'wb-st-wash-core');
        corePath.setAttribute('d', `M ${(rx + 1).toFixed(1)} ${(ry + rh * 0.68).toFixed(1)} Q ${(rx + rw * 0.52).toFixed(1)} ${(ry + 1.8).toFixed(1)} ${(rx + rw + 1).toFixed(1)} ${(ry + 2.2).toFixed(1)} L ${(rx + rw - 1).toFixed(1)} ${(ry + rh * 0.72).toFixed(1)} Z`);
        corePath.setAttribute('fill', fillTone);
        washG.appendChild(corePath);

        const deg = variant === 1 ? 12 : -12;
        const dot = document.createElementNS(NS, 'ellipse');
        dot.setAttribute('class', 'wb-st-wash-fleck');
        const fx = Math.min(w + 8, rx + rw + 8.5);
        const fy = ry + rh * 0.38;
        dot.setAttribute('cx', fx.toFixed(1));
        dot.setAttribute('cy', fy.toFixed(1));
        dot.setAttribute('rx', '1.9');
        dot.setAttribute('ry', '1.0');
        dot.setAttribute('transform', `rotate(${deg} ${fx.toFixed(1)} ${fy.toFixed(1)})`);
        dot.setAttribute('fill', fillTone);
        washG.appendChild(dot);

        washLayer.appendChild(washG);
        paintedWashes.push({
          washG,
          delay: isPrimary ? 0 : 75 + Math.min(ci, 5) * 35,
        });
      });

      const drawnItems = [];
      let vecLayer = null;

      if (pairs.length > 0) {
        const bloomCounts = new Map();
        pairs.forEach(pair => {
          bloomCounts.set(pair.bloom, (bloomCounts.get(pair.bloom) || 0) + 1);
        });
        const bloomSeen = new Map();

        [2, 11, 29].forEach((seed, fi) => {
          const bf = document.createElementNS(NS, 'filter');
          bf.setAttribute('id', `wb-st-yuasa-boil-${fi}`);
          bf.setAttribute('filterUnits', 'userSpaceOnUse');
          bf.setAttribute('x', '-32');
          bf.setAttribute('y', '-32');
          bf.setAttribute('width', String(w + 64));
          bf.setAttribute('height', String(h + 64));
          const turb = document.createElementNS(NS, 'feTurbulence');
          turb.setAttribute('type', 'turbulence');
          turb.setAttribute('baseFrequency', '0.032');
          turb.setAttribute('numOctaves', '2');
          turb.setAttribute('seed', String(seed));
          turb.setAttribute('result', 'tn');
          const disp = document.createElementNS(NS, 'feDisplacementMap');
          disp.setAttribute('in', 'SourceGraphic');
          disp.setAttribute('in2', 'tn');
          disp.setAttribute('scale', '2.3');
          disp.setAttribute('xChannelSelector', 'R');
          disp.setAttribute('yChannelSelector', 'G');
          bf.appendChild(turb);
          bf.appendChild(disp);
          defs.appendChild(bf);
        });

        vecLayer = document.createElementNS(NS, 'g');
        vecLayer.setAttribute('id', 'wb-st-vec-layer');
        vecLayer.setAttribute('pointer-events', 'none');

        pairs.forEach((pair, idx) => {
          const bRect = pair.bloom.getBoundingClientRect();
          const nRect = pair.node.getBoundingClientRect();
          const countInBloom = bloomCounts.get(pair.bloom) || 1;
          const idxInBloom = bloomSeen.get(pair.bloom) || 0;
          bloomSeen.set(pair.bloom, idxInBloom + 1);
          const isRailMode = (typeof window !== 'undefined' && window.innerWidth <= 760) || w <= 700;
          const spread = (idxInBloom - (countInBloom - 1) * 0.5) * 10;
          const bx = isRailMode
            ? Math.max(16, (bRect.left - wrapRect.left) - 3)
            : (bRect.left + bRect.width * 0.5) - wrapRect.left + spread;
          const by = isRailMode
            ? (bRect.top + bRect.height * 0.5) - wrapRect.top + spread * 0.35
            : bRect.bottom - wrapRect.top;
          const nx = isRailMode
            ? Math.max(16, (nRect.left - wrapRect.left) - 3)
            : (nRect.left + nRect.width * 0.5) - wrapRect.left;
          const ny = isRailMode
            ? (nRect.top + nRect.height * 0.5) - wrapRect.top
            : nRect.top - wrapRect.top;
          const dy = Math.max(18, ny - by);
          const bloomToneName = pair.bloom.getAttribute('data-tone');
          const nodeToneName = pair.node.getAttribute('data-tone');
          const bloomTone = toneColor(bloomToneName);
          const nodeTone = toneColor(nodeToneName);
          const bloomVivid = washColor(bloomToneName);
          const nodeVivid = washColor(nodeToneName);

          const gradId = `wb-st-grad-${idx}`;
          const grad = document.createElementNS(NS, 'linearGradient');
          grad.setAttribute('id', gradId);
          grad.setAttribute('gradientUnits', 'userSpaceOnUse');
          grad.setAttribute('x1', bx.toFixed(1));
          grad.setAttribute('y1', by.toFixed(1));
          grad.setAttribute('x2', nx.toFixed(1));
          grad.setAttribute('y2', ny.toFixed(1));
          const s1 = document.createElementNS(NS, 'stop');
          s1.setAttribute('offset', '0%');
          s1.setAttribute('stop-color', bloomTone);
          const s2 = document.createElementNS(NS, 'stop');
          s2.setAttribute('offset', '100%');
          s2.setAttribute('stop-color', nodeTone);
          grad.appendChild(s1);
          grad.appendChild(s2);
          defs.appendChild(grad);

          const glowGradId = `wb-st-glow-grad-${idx}`;
          const glowGrad = document.createElementNS(NS, 'linearGradient');
          glowGrad.setAttribute('id', glowGradId);
          glowGrad.setAttribute('gradientUnits', 'userSpaceOnUse');
          glowGrad.setAttribute('x1', bx.toFixed(1));
          glowGrad.setAttribute('y1', by.toFixed(1));
          glowGrad.setAttribute('x2', nx.toFixed(1));
          glowGrad.setAttribute('y2', ny.toFixed(1));
          const gs1 = document.createElementNS(NS, 'stop');
          gs1.setAttribute('offset', '0%');
          gs1.setAttribute('stop-color', bloomVivid);
          const gs2 = document.createElementNS(NS, 'stop');
          gs2.setAttribute('offset', '100%');
          gs2.setAttribute('stop-color', nodeVivid);
          glowGrad.appendChild(gs1);
          glowGrad.appendChild(gs2);
          defs.appendChild(glowGrad);

          const dist = Math.hypot(nx - bx, ny - by);
          const sgn = idx % 2 === 0 ? 1 : -1;
          const sway = sgn * Math.min(34, Math.max(12, dist * 0.09));
          const railX = Math.max(3.5, 12.5 - (idx % 3) * 3.2);
          const spanY = ny - by;
          const d = isRailMode
            ? `M ${bx.toFixed(1)} ${by.toFixed(1)} C ${railX.toFixed(1)} ${(by + spanY * 0.20).toFixed(1)}, ${railX.toFixed(1)} ${(ny - spanY * 0.20).toFixed(1)}, ${nx.toFixed(1)} ${ny.toFixed(1)}`
            : `M ${bx.toFixed(1)} ${by.toFixed(1)} C ${(bx + sway).toFixed(1)} ${(by + dy * 0.50).toFixed(1)}, ${(nx - sway * 0.65).toFixed(1)} ${(ny - dy * 0.46).toFixed(1)}, ${nx.toFixed(1)} ${ny.toFixed(1)}`;

          const vecG = document.createElementNS(NS, 'g');
          vecG.setAttribute('class', 'wb-st-vec-g');

          const glow = document.createElementNS(NS, 'path');
          glow.setAttribute('class', 'wb-st-link-glow');
          glow.setAttribute('d', d);
          glow.setAttribute('stroke', `url(#${glowGradId})`);
          vecG.appendChild(glow);

          const path = document.createElementNS(NS, 'path');
          path.setAttribute('class', 'wb-st-link-path');
          path.setAttribute('d', d);
          path.setAttribute('stroke', `url(#${gradId})`);
          vecG.appendChild(path);

          const srcDot = document.createElementNS(NS, 'circle');
          srcDot.setAttribute('class', 'wb-st-link-src');
          srcDot.setAttribute('cx', bx.toFixed(1));
          srcDot.setAttribute('cy', by.toFixed(1));
          srcDot.setAttribute('r', '2.6');
          srcDot.setAttribute('fill', bloomVivid);
          vecG.appendChild(srcDot);

          const dot = document.createElementNS(NS, 'circle');
          dot.setAttribute('class', 'wb-st-link-dot');
          dot.setAttribute('cx', nx.toFixed(1));
          dot.setAttribute('cy', ny.toFixed(1));
          dot.setAttribute('r', '4.2');
          dot.setAttribute('fill', nodeVivid);
          vecG.appendChild(dot);

          const fleck = document.createElementNS(NS, 'circle');
          fleck.setAttribute('class', 'wb-st-link-dot');
          fleck.setAttribute('cx', (isRailMode ? Math.max(2.5, nx - 4.5) : (nx + sgn * 6.5)).toFixed(1));
          fleck.setAttribute('cy', (ny - 3.5).toFixed(1));
          fleck.setAttribute('r', '1.5');
          fleck.setAttribute('fill', nodeVivid);
          vecG.appendChild(fleck);

          let ripple = null;
          if (!reducedMotion) {
            ripple = document.createElementNS(NS, 'circle');
            ripple.setAttribute('class', 'wb-st-link-ripple');
            ripple.setAttribute('cx', nx.toFixed(1));
            ripple.setAttribute('cy', ny.toFixed(1));
            ripple.setAttribute('r', '4.2');
            ripple.setAttribute('stroke', nodeVivid);
            vecG.appendChild(ripple);
          }

          vecLayer.appendChild(vecG);
          drawnItems.push({ glow, path, srcDot, dot, fleck, ripple, idx });
        });
      }

      stSvgEl.appendChild(defs);
      stSvgEl.appendChild(washLayer);
      if (vecLayer) stSvgEl.appendChild(vecLayer);

      if (reducedMotion) {
        paintedWashes.forEach(({ washG }) => {
          washG.classList.add('is-painted');
        });
        drawnItems.forEach(({ srcDot, dot, fleck }) => {
          srcDot.classList.add('is-drawn');
          dot.classList.add('is-drawn');
          fleck.classList.add('is-drawn');
        });
        startBoil(washLayer, vecLayer, true);
        return;
      }

      drawnItems.forEach(({ path }) => {
        path.style.transition = 'none';
        const len = typeof path.getTotalLength === 'function' ? path.getTotalLength() : 0;
        if (len > 0) {
          const lenStr = len.toFixed(2);
          path.style.strokeDasharray = lenStr;
          path.style.strokeDashoffset = lenStr;
        }
      });

      stSvgEl.getBoundingClientRect();

      drawnItems.forEach(({ path }) => {
        path.style.transition = '';
      });

      curveRafId = requestAnimationFrame(() => {
        curveRafId = null;
        paintedWashes.forEach(({ washG, delay }) => {
          washG.style.animationDelay = `${delay}ms`;
          washG.classList.add('is-painted');
        });
        drawnItems.forEach(({ glow, path, srcDot, dot, fleck, ripple, idx }) => {
          const delay = idx * 40;
          path.style.transitionDelay = `${delay}ms`;
          path.style.strokeDashoffset = '0';
          glow.style.animationDelay = `${delay}ms`;
          glow.classList.add('is-blooming');
          srcDot.style.transitionDelay = `${delay}ms`;
          srcDot.classList.add('is-drawn');
          dot.style.transitionDelay = `${210 + delay}ms`;
          dot.classList.add('is-drawn');
          fleck.style.transitionDelay = `${235 + delay}ms`;
          fleck.classList.add('is-drawn');
          if (ripple) {
            ripple.style.animationDelay = `${200 + delay}ms`;
            ripple.classList.add('is-rippling');
          }
        });
      });

      startBoil(washLayer, vecLayer, false);
    }

    function applyFocus() {
      const active = hoverFocus || lockedFocus;
      eraBtns.forEach(c => {
        c.classList.remove('is-selected');
        c.classList.remove('is-lit');
      });
      bloomBtns.forEach(b => b.classList.remove('is-lit'));
      nodeBtns.forEach(n => n.classList.remove('is-lit'));

      if (!active) {
        stWrapEl.classList.remove('has-focus');
        drawCurves([], []);
        return;
      }

      stWrapEl.classList.add('has-focus');
      const litEras = new Set();
      const pairs = [];
      const litCards = [];

      if (active.kind === 'bloom') {
        const bloom = bloomBtns.find(b => b.getAttribute('data-bloom-id') === active.id);
        if (bloom) {
          bloom.classList.add('is-lit');
          litEras.add(bloom.getAttribute('data-era'));
          litCards.push({ el: bloom, isPrimary: true, isBloom: true });
          const rootSet = new Set(parseRoots(bloom));
          nodeBtns.forEach(nd => {
            if (rootSet.has(nd.getAttribute('data-node-id'))) {
              nd.classList.add('is-lit');
              litEras.add(nd.getAttribute('data-era'));
              litCards.push({ el: nd, isPrimary: false, isBloom: false });
              pairs.push({ bloom, node: nd });
            }
          });
        }
      } else if (active.kind === 'node') {
        const node = nodeBtns.find(n => n.getAttribute('data-node-id') === active.id);
        if (node) {
          node.classList.add('is-lit');
          litEras.add(node.getAttribute('data-era'));
          litCards.push({ el: node, isPrimary: true, isBloom: false });
          bloomBtns.forEach(b => {
            if (parseRoots(b).includes(active.id)) {
              b.classList.add('is-lit');
              litEras.add(b.getAttribute('data-era'));
              litCards.push({ el: b, isPrimary: false, isBloom: true });
              pairs.push({ bloom: b, node });
            }
          });
        }
      } else if (active.kind === 'era') {
        litEras.add(active.id);
        eraBtns.forEach(c => {
          if (c.getAttribute('data-era') === active.id) c.classList.add('is-selected');
        });
        bloomBtns.forEach(b => {
          if (b.getAttribute('data-era') === active.id) {
            b.classList.add('is-lit');
            litCards.push({ el: b, isPrimary: false, isBloom: true });
          }
        });
        nodeBtns.forEach(n => {
          if (n.getAttribute('data-era') === active.id) {
            n.classList.add('is-lit');
            litCards.push({ el: n, isPrimary: false, isBloom: false });
          }
        });
      }

      eraBtns.forEach(h => {
        if (litEras.has(h.getAttribute('data-era'))) h.classList.add('is-lit');
      });
      drawCurves(pairs, litCards);
    }

    function toggleLock(spec) {
      const same = lockedFocus && lockedFocus.kind === spec.kind && lockedFocus.id === spec.id;
      lockedFocus = same ? null : spec;
      hoverFocus = null;
      applyFocus();
    }

    const canHoverSt = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    bloomBtns.forEach(b => {
      const id = b.getAttribute('data-bloom-id');
      if (canHoverSt) {
        b.addEventListener('mouseenter', () => {
          if (lockedFocus) return;
          hoverFocus = { kind: 'bloom', id };
          applyFocus();
        });
        b.addEventListener('mouseleave', () => {
          if (lockedFocus) return;
          hoverFocus = null;
          applyFocus();
        });
      }
      b.addEventListener('click', ev => {
        ev.stopPropagation();
        toggleLock({ kind: 'bloom', id });
      });
    });

    nodeBtns.forEach(n => {
      const id = n.getAttribute('data-node-id');
      if (canHoverSt) {
        n.addEventListener('mouseenter', () => {
          if (lockedFocus) return;
          hoverFocus = { kind: 'node', id };
          applyFocus();
        });
        n.addEventListener('mouseleave', () => {
          if (lockedFocus) return;
          hoverFocus = null;
          applyFocus();
        });
      }
      n.addEventListener('click', ev => {
        if (ev.target.closest('a')) return;
        ev.stopPropagation();
        toggleLock({ kind: 'node', id });
      });
      n.addEventListener('keydown', ev => {
        if (ev.target.closest('a')) return;
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          toggleLock({ kind: 'node', id });
        }
      });
    });

    eraBtns.forEach(c => {
      const id = c.getAttribute('data-era');
      c.addEventListener('click', ev => {
        if (ev.target.closest('a')) return;
        ev.stopPropagation();
        toggleLock({ kind: 'era', id });
      });
      c.addEventListener('keydown', ev => {
        if (ev.target.closest('a')) return;
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          toggleLock({ kind: 'era', id });
        }
      });
    });

    cvEl.addEventListener('click', () => {
      if (lockedFocus || hoverFocus) {
        lockedFocus = null;
        hoverFocus = null;
        applyFocus();
      }
    });

    document.addEventListener('keydown', ev => {
      if (ev.key === 'Escape' && (lockedFocus || hoverFocus)) {
        lockedFocus = null;
        hoverFocus = null;
        applyFocus();
      }
    });

    window.addEventListener('resize', () => {
      if (lockedFocus || hoverFocus) applyFocus();
    });
  }

  function truncStr(s, maxLen) {
    const str = String(s || '');
    return str.length > maxLen ? `${str.slice(0, maxLen - 1)}…` : str;
  }

  function ekindColor(kind) {
    if (kind === 'people') return '#4c5652';
    if (kind === 'funds') return '#8a5a18';
    if (kind === 'labs') return 'var(--ink-blue)';
    return 'var(--accent)';
  }

  function sectorShortName(sec) {
    const map = {
      '具身智能': '具身',
      '分布式计算': '算力',
      'AI应用与开发工具': '应用',
      'AI训练与数据': '训练',
      'AI产业与商业': '商业',
      '宏观与金融': '宏观',
      'AI医药': '医药',
      'Longevity': '长寿',
      'BookList': '书单',
      '视频与传感器分析': '传感',
    };
    return map[sec] || truncStr(sec, 3);
  }

  function makeSvgEl(NS, tag, attrs, text) {
    const el = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs || {})) el.setAttribute(k, String(v));
    if (text !== undefined) el.textContent = String(text);
    return el;
  }

  function renderOntoToolbar() {
    if (!ontoToolbarEl) return;
    const onto = DATA.knowledge_growth?.ontology || {};
    const sum = onto.summary || {};
    const shadowCnt = (onto.shadow_queue || []).length;
    const isGovFocus = state.kgFocus && ['governance', 'shadow', 'predicate', 'temporal'].includes(state.kgFocus.type);
    ontoToolbarEl.style.display = 'flex';
    ontoToolbarEl.innerHTML = `
      <div class="wb-onto-tabs" role="tablist" aria-label="本体结构切面">
        <button type="button" role="tab" class="wb-onto-tab${state.ontoTab === 'tension' ? ' is-active' : ''}" data-ontotab="tension" aria-selected="${state.ontoTab === 'tension' ? 'true' : 'false'}">依存与张力</button>
        <button type="button" role="tab" class="wb-onto-tab${state.ontoTab === 'products' ? ' is-active' : ''}" data-ontotab="products" aria-selected="${state.ontoTab === 'products' ? 'true' : 'false'}">产物生态星团</button>
      </div>
      <button type="button" class="wb-gov-pill${isGovFocus ? ' is-active' : ''}" id="wb-gov-trigger">
        ${(sum.shadow_ready_count || 0) > 0 ? '<span class="wb-gov-dot" aria-hidden="true"></span>' : ''}
        <span>谓词治理 · ${shadowCnt} 观察池</span>
      </button>`;
    ontoToolbarEl.querySelectorAll('[data-ontotab]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.ontoTab = btn.getAttribute('data-ontotab') || 'tension';
        state.kgFocus = null;
        renderKnowledgeView();
      });
    });
    document.getElementById('wb-gov-trigger')?.addEventListener('click', () => {
      state.kgFocus = isGovFocus ? null : { type: 'governance', key: 'overview' };
      renderKnowledgeView();
    });
  }

  function drawOntologyTensionSvg() {
    const NS = 'http://www.w3.org/2000/svg';
    kgSvgEl.setAttribute('viewBox', '0 0 820 520');
    kgSvgEl.innerHTML = '';
    const onto = DATA.knowledge_growth?.ontology || {};
    const dualBinds = onto.dual_bindings || [];
    const compBridges = onto.competing_bridges || [];
    const roleMatrix = (onto.role_matrix || []).slice(0, 14);
    const focus = state.kgFocus;

    // Top-left card: Dual Bindings
    kgSvgEl.appendChild(makeSvgEl(NS, 'rect', { x: 16, y: 12, width: 500, height: 102, rx: 4, fill: 'var(--paper-alt)', stroke: 'var(--rule-strong)' }));
    kgSvgEl.appendChild(makeSvgEl(NS, 'text', { x: 26, y: 29, 'font-size': 11, 'font-family': 'var(--font-mono)', fill: 'var(--ink)' }, `双重绑定（同对实体叠加 ≥2 业务谓词 · ${dualBinds.length}）`));
    if (dualBinds.length === 0) {
      kgSvgEl.appendChild(makeSvgEl(NS, 'text', { x: 26, y: 58, 'font-size': 11.5, 'font-family': 'var(--font-sans)', fill: 'var(--muted)' }, '暂无跨谓词双重绑定实体对'));
    } else {
      dualBinds.slice(0, 4).forEach((db, idx) => {
        const ry = 46 + idx * 17;
        const lit = focus && focus.type === 'dual_bind' && focus.key === db.id;
        const g = makeSvgEl(NS, 'g', { class: `wb-kg-svg-item${lit ? ' is-lit' : ''}` });
        g.appendChild(makeSvgEl(NS, 'rect', { class: 'wb-kg-row-bg', x: 22, y: ry - 11, width: 488, height: 16, rx: 2, stroke: lit ? 'var(--accent)' : 'transparent', 'stroke-width': '1' }));
        g.appendChild(makeSvgEl(NS, 'text', { x: 28, y: ry + 1, 'font-size': 11, 'font-family': 'var(--font-sans)', fill: 'var(--ink)' }, `${truncStr(db.a_name, 14)} ↔ ${truncStr(db.b_name, 14)}`));
        g.appendChild(makeSvgEl(NS, 'text', { x: 504, y: ry + 1, 'font-size': 10, 'font-family': 'var(--font-mono)', 'text-anchor': 'end', fill: 'var(--accent)' }, (db.predicates || []).join(' + ')));
        g.addEventListener('click', () => {
          state.kgFocus = lit ? null : { type: 'dual_bind', key: db.id };
          renderKnowledgeView();
        });
        kgSvgEl.appendChild(g);
      });
    }

    // Top-right card: Competing Bridges
    kgSvgEl.appendChild(makeSvgEl(NS, 'rect', { x: 528, y: 12, width: 276, height: 102, rx: 4, fill: 'var(--paper-alt)', stroke: 'var(--rule-strong)' }));
    kgSvgEl.appendChild(makeSvgEl(NS, 'text', { x: 538, y: 29, 'font-size': 11, 'font-family': 'var(--font-mono)', fill: 'var(--ink)' }, `跨竞品枢纽（2-hop · ${compBridges.length}）`));
    if (compBridges.length === 0) {
      kgSvgEl.appendChild(makeSvgEl(NS, 'text', { x: 538, y: 58, 'font-size': 11, 'font-family': 'var(--font-sans)', fill: 'var(--muted)' }, '暂无同时覆盖竞争双方的枢纽'));
    } else {
      compBridges.slice(0, 3).forEach((cb, idx) => {
        const ry = 48 + idx * 21;
        const lit = focus && focus.type === 'comp_bridge' && focus.key === cb.hub_id;
        const p0 = (cb.pairs && cb.pairs[0]) || {};
        const pairTxt = p0.a_name ? `${truncStr(p0.a_name, 8)} vs ${truncStr(p0.b_name, 8)}` : `${cb.pair_count} 对`;
        const g = makeSvgEl(NS, 'g', { class: `wb-kg-svg-item${lit ? ' is-lit' : ''}` });
        g.appendChild(makeSvgEl(NS, 'rect', { class: 'wb-kg-row-bg', x: 534, y: ry - 11, width: 264, height: 18, rx: 2, stroke: lit ? 'var(--accent)' : 'transparent', 'stroke-width': '1' }));
        g.appendChild(makeSvgEl(NS, 'text', { x: 538, y: ry + 2, 'font-size': 11, 'font-family': 'var(--font-sans)', fill: 'var(--ink)' }, truncStr(cb.hub_name, 12)));
        g.appendChild(makeSvgEl(NS, 'text', { x: 794, y: ry + 2, 'font-size': 10, 'font-family': 'var(--font-mono)', 'text-anchor': 'end', fill: 'var(--ink-blue)' }, pairTxt));
        g.addEventListener('click', () => {
          state.kgFocus = lit ? null : { type: 'comp_bridge', key: cb.hub_id };
          renderKnowledgeView();
        });
        kgSvgEl.appendChild(g);
      });
    }

    // Bottom main matrix: Multi-role & Supply Hub Matrix
    kgSvgEl.appendChild(makeSvgEl(NS, 'text', { x: 16, y: 140, 'font-size': 11.5, 'font-family': 'var(--font-mono)', fill: 'var(--muted)' }, `多角色与供需拓扑矩阵（Top ${roleMatrix.length} 枢纽 × 5 类有向业务角色）`));

    const cols = [
      { key: 'sup_in', label: '上游←', x: 288, color: '#8f4310' },
      { key: 'sup_out', label: '下游→', x: 388, color: 'var(--accent)' },
      { key: 'inv', label: '资本', x: 488, color: '#8a5a18' },
      { key: 'part', label: '合作', x: 588, color: '#4c5652' },
      { key: 'comp', label: '竞争', x: 688, color: 'var(--ink-blue)' },
    ];
    cols.forEach(c => {
      kgSvgEl.appendChild(makeSvgEl(NS, 'line', { x1: c.x, y1: 170, x2: c.x, y2: 506, stroke: 'var(--rule)', 'stroke-dasharray': '2 3' }));
      kgSvgEl.appendChild(makeSvgEl(NS, 'text', { x: c.x, y: 162, 'font-size': 11, 'font-family': 'var(--font-mono)', 'text-anchor': 'middle', fill: c.color }, c.label));
    });
    kgSvgEl.appendChild(makeSvgEl(NS, 'text', { x: 800, y: 162, 'font-size': 10.5, 'font-family': 'var(--font-mono)', 'text-anchor': 'end', fill: 'var(--muted)' }, '总度数'));

    roleMatrix.forEach((row, idx) => {
      const cy = 186 + idx * 23;
      const lit = focus && focus.type === 'entity_role' && focus.key === row.id;
      const dim = focus && focus.type === 'entity_role' && !lit;
      const g = makeSvgEl(NS, 'g', { class: `wb-kg-svg-item${lit ? ' is-lit' : ''}${dim ? ' is-dim' : ''}` });
      g.appendChild(makeSvgEl(NS, 'rect', { class: 'wb-kg-row-bg', x: 12, y: cy - 11, width: 796, height: 22, rx: 3, stroke: lit ? 'var(--accent)' : 'transparent', 'stroke-width': '1' }));
      g.appendChild(makeSvgEl(NS, 'text', { x: 204, y: cy + 4, 'font-size': 11.5, 'font-family': 'var(--font-sans)', 'text-anchor': 'end', fill: 'var(--ink)' }, truncStr(row.name, 16)));
      g.appendChild(makeSvgEl(NS, 'text', { x: 214, y: cy + 4, 'font-size': 10, 'font-family': 'var(--font-mono)', fill: 'var(--muted)' }, `${row.active_dims}维`));

      const activeXs = cols.filter(c => (row[c.key] || 0) > 0).map(c => c.x);
      if (activeXs.length >= 2) {
        g.appendChild(makeSvgEl(NS, 'line', {
          x1: activeXs[0], y1: cy, x2: activeXs[activeXs.length - 1], y2: cy,
          stroke: lit ? 'var(--accent)' : 'var(--rule-strong)', 'stroke-width': lit ? '1.8' : '1.3',
        }));
      }
      cols.forEach(c => {
        const cnt = row[c.key] || 0;
        if (cnt > 0) {
          const r = Math.min(9.5, 4.5 + Math.sqrt(cnt) * 1.65);
          g.appendChild(makeSvgEl(NS, 'circle', { cx: c.x, cy: cy, r: r.toFixed(1), fill: c.color, stroke: 'var(--paper)', 'stroke-width': '1' }));
          if (r >= 6.8) {
            g.appendChild(makeSvgEl(NS, 'text', { x: c.x, y: cy + 3.5, 'font-size': 9.5, 'font-family': 'var(--font-mono)', 'text-anchor': 'middle', fill: '#ffffff' }, String(cnt)));
          } else {
            g.appendChild(makeSvgEl(NS, 'text', { x: c.x + r + 3, y: cy + 3.5, 'font-size': 9.5, 'font-family': 'var(--font-mono)', fill: 'var(--ink-body)' }, String(cnt)));
          }
        } else {
          g.appendChild(makeSvgEl(NS, 'circle', { cx: c.x, cy: cy, r: 1.6, fill: 'var(--rule-strong)' }));
        }
      });
      g.appendChild(makeSvgEl(NS, 'text', { x: 800, y: cy + 4, 'font-size': 10.5, 'font-family': 'var(--font-mono)', 'text-anchor': 'end', fill: 'var(--muted)' }, `${row.biz_deg}边`));
      g.addEventListener('click', () => {
        state.kgFocus = lit ? null : { type: 'entity_role', key: row.id };
        renderKnowledgeView();
      });
      kgSvgEl.appendChild(g);
    });

    if (kgLegendEl) {
      kgLegendEl.innerHTML =
        '<span><span class="wb-legend-dot" style="background:#8f4310;"></span>上游依赖 (supplies←)</span>'
        + '<span><span class="wb-legend-dot" style="background:var(--accent);"></span>下游供货 (supplies→)</span>'
        + '<span><span class="wb-legend-dot" style="background:#8a5a18;"></span>资本投资</span>'
        + '<span><span class="wb-legend-dot" style="background:#4c5652;"></span>合作</span>'
        + '<span><span class="wb-legend-dot" style="background:var(--ink-blue);"></span>竞争</span>';
    }
  }

  function drawOntologyProductsSvg() {
    const NS = 'http://www.w3.org/2000/svg';
    kgSvgEl.setAttribute('viewBox', '0 0 820 520');
    kgSvgEl.innerHTML = '';
    const onto = DATA.knowledge_growth?.ontology || {};
    const stars = (onto.product_stars || []).slice(0, 11);
    const prodHubs = onto.product_hubs || [];
    const gapCands = prodHubs.filter(ph => !ph.linked_complete);
    const focus = state.kgFocus;

    kgSvgEl.appendChild(makeSvgEl(NS, 'text', { x: 254, y: 22, 'font-size': 11, 'font-family': 'var(--font-mono)', 'text-anchor': 'end', fill: 'var(--ink-blue)' }, '产出方 (produces)'));
    kgSvgEl.appendChild(makeSvgEl(NS, 'text', { x: 410, y: 22, 'font-size': 11, 'font-family': 'var(--font-mono)', 'text-anchor': 'middle', fill: 'var(--ink)' }, `核心产物 / 模型 / 构件（共 ${(onto.product_stars || []).length} 簇）`));
    kgSvgEl.appendChild(makeSvgEl(NS, 'text', { x: 566, y: 22, 'font-size': 11, 'font-family': 'var(--font-mono)', 'text-anchor': 'start', fill: 'var(--accent)' }, '使用方与生态 (uses_artifact)'));

    stars.forEach((st, idx) => {
      const cy = 48 + idx * 33;
      const lit = focus && focus.type === 'product_star' && focus.key === st.id;
      const dim = focus && focus.type === 'product_star' && !lit;
      const g = makeSvgEl(NS, 'g', { class: `wb-kg-svg-item${lit ? ' is-lit' : ''}${dim ? ' is-dim' : ''}` });
      g.appendChild(makeSvgEl(NS, 'rect', { class: 'wb-kg-row-bg', x: 12, y: cy - 14, width: 796, height: 28, rx: 3, stroke: lit ? 'var(--accent)' : 'transparent', 'stroke-width': '1' }));

      const pNames = (st.producers || []).slice(0, 2).map(x => x.name);
      const pTxt = pNames.length ? pNames.join(' · ') + ((st.producers || []).length > 2 ? ` +${st.producers.length - 2}` : '') : '— 缺产出边';
      g.appendChild(makeSvgEl(NS, 'text', { x: 254, y: cy + 4, 'font-size': 11, 'font-family': 'var(--font-sans)', 'text-anchor': 'end', fill: pNames.length ? 'var(--ink)' : 'var(--muted)' }, truncStr(pTxt, 20)));
      if (pNames.length) {
        g.appendChild(makeSvgEl(NS, 'path', { d: `M 262 ${cy} C 284 ${cy}, 292 ${cy}, 314 ${cy}`, fill: 'none', stroke: 'var(--ink-blue)', 'stroke-width': lit ? '2' : '1.4' }));
      }

      g.appendChild(makeSvgEl(NS, 'rect', { x: 314, y: cy - 11, width: 192, height: 22, rx: 11, fill: lit ? 'var(--highlight)' : 'var(--paper)', stroke: lit ? 'var(--accent)' : (st.has_both ? 'var(--rule-strong)' : 'var(--rule)'), 'stroke-width': lit ? '1.5' : '1' }));
      g.appendChild(makeSvgEl(NS, 'circle', { cx: 326, cy: cy, r: 3.2, fill: st.has_both ? 'var(--accent)' : 'var(--muted)' }));
      g.appendChild(makeSvgEl(NS, 'text', { x: 414, y: cy + 4, 'font-size': 11, 'font-family': 'var(--font-mono)', 'text-anchor': 'middle', fill: 'var(--ink)' }, truncStr(st.name, 16)));

      const uNames = (st.users || []).map(x => x.name);
      const oNames = (st.others || []).map(x => `${x.name}`);
      const rightList = uNames.length ? uNames : oNames;
      const rTxt = rightList.length ? rightList.slice(0, 2).join(' · ') + (rightList.length > 2 ? ` +${rightList.length - 2}` : '') : '— 缺 uses_artifact';
      if (rightList.length) {
        const strokeColor = uNames.length ? 'var(--accent)' : '#8f4310';
        g.appendChild(makeSvgEl(NS, 'path', { d: `M 506 ${cy} C 528 ${cy}, 536 ${cy}, 558 ${cy}`, fill: 'none', stroke: strokeColor, 'stroke-width': lit ? '2' : '1.4', 'stroke-dasharray': uNames.length ? 'none' : '3 2' }));
      }
      g.appendChild(makeSvgEl(NS, 'text', { x: 566, y: cy + 4, 'font-size': 11, 'font-family': 'var(--font-sans)', fill: rightList.length ? 'var(--ink)' : 'var(--muted)' }, truncStr(rTxt, 20)));

      g.addEventListener('click', () => {
        state.kgFocus = lit ? null : { type: 'product_star', key: st.id };
        renderKnowledgeView();
      });
      kgSvgEl.appendChild(g);
    });

    // Bottom strip: Plan-C Cross-entity Artifacts missing two-sided links
    const gapLit = focus && focus.type === 'products_gap';
    kgSvgEl.appendChild(makeSvgEl(NS, 'rect', { x: 16, y: 424, width: 788, height: 84, rx: 4, fill: 'var(--paper-alt)', stroke: gapLit ? 'var(--accent)' : 'var(--rule-strong)' }));
    kgSvgEl.appendChild(makeSvgEl(NS, 'text', { x: 28, y: 444, 'font-size': 11, 'font-family': 'var(--font-mono)', fill: 'var(--ink)' }, `跨主体提及但缺双端连边（Plan-C 扫描 · ${gapCands.length} 项待补 / 共 ${prodHubs.length} 候选）`));
    const gAllBtn = makeSvgEl(NS, 'g', { class: 'wb-kg-svg-item' });
    gAllBtn.appendChild(makeSvgEl(NS, 'text', { x: 792, y: 444, 'font-size': 11, 'font-family': 'var(--font-sans)', 'text-anchor': 'end', fill: 'var(--accent)' }, '查看缺边清单 →'));
    gAllBtn.addEventListener('click', () => {
      state.kgFocus = gapLit ? null : { type: 'products_gap', key: 'all' };
      renderKnowledgeView();
    });
    kgSvgEl.appendChild(gAllBtn);

    gapCands.slice(0, 4).forEach((ph, idx) => {
      const px = 28 + idx * 192;
      const gp = makeSvgEl(NS, 'g', { class: 'wb-kg-svg-item' });
      gp.appendChild(makeSvgEl(NS, 'rect', { x: px, y: 458, width: 184, height: 36, rx: 3, fill: 'var(--paper)', stroke: 'var(--rule)' }));
      gp.appendChild(makeSvgEl(NS, 'text', { x: px + 8, y: 474, 'font-size': 11, 'font-family': 'var(--font-mono)', fill: 'var(--ink)' }, truncStr(ph.artifact, 19)));
      gp.appendChild(makeSvgEl(NS, 'text', { x: px + 8, y: 488, 'font-size': 10, 'font-family': 'var(--font-mono)', fill: '#8f4310' }, `${ph.entity_count}主体 · ${ph.evidence_count}证 · 待补边`));
      gp.addEventListener('click', () => {
        state.kgFocus = { type: 'products_gap', key: 'all' };
        renderKnowledgeView();
      });
      kgSvgEl.appendChild(gp);
    });

    if (kgLegendEl) {
      kgLegendEl.innerHTML =
        '<span><span class="wb-legend-dot" style="background:var(--ink-blue);"></span>产出方 (produces)</span>'
        + '<span><span class="wb-legend-dot" style="background:var(--accent);"></span>使用方 (uses_artifact)</span>'
        + '<span><span class="wb-legend-dot" style="background:#8f4310;"></span>其他关联 / 缺双端连边</span>'
        + '<span style="margin-left:auto;font-family:var(--font-mono);">点击中心产物展开全量边与出处</span>';
    }
  }

  function svgAppendAll(parent, nodes) {
    nodes.forEach(n => parent.appendChild(n));
  }

  function renderKgDrawer() {
    if (!kgDrawerEl) return;
    const kg = DATA.knowledge_growth || {};
    const focus = state.kgFocus;
    const onto = kg.ontology || {};
    const sum = onto.summary || {};
    const preds = onto.predicates || [];
    const shadowQueue = onto.shadow_queue || [];
    const tempEdges = onto.temporal_boundaries || [];
    const prodHubs = onto.product_hubs || [];
    const dualBinds = onto.dual_bindings || [];
      const compBridges = onto.competing_bridges || [];
      const roleMatrix = onto.role_matrix || [];
      const prodStars = onto.product_stars || [];

      if (focus && focus.type === 'dual_bind') {
        const db = dualBinds.find(x => x.id === focus.key);
        if (db) {
          kgDrawerEl.innerHTML = `
            <div class="wb-drawer-head">
              <div>
                <h3 class="wb-drawer-title">${escHtml(db.a_name)} ↔ ${escHtml(db.b_name)}</h3>
                <div class="wb-drawer-sub">双重绑定：${escHtml((db.predicate_labels || []).join(' + '))}（${db.edge_count} 条边）</div>
              </div>
              <button type="button" class="btn-secondary" id="wb-kg-back">← 返回本体视图</button>
            </div>
            <div class="wb-drawer-scroll">
              ${(db.edges || []).map(ed => `
                <div class="wb-file-row">
                  <div class="wb-file-path">${escHtml(ed.from_name)} --[${escHtml(ed.label_zh)} (${escHtml(ed.relation)})]--> ${escHtml(ed.to_name)}</div>
                  <div class="wb-file-meta">${escHtml(ed.certification)} · ${escHtml(ed.verification)} · ${escHtml(ed.status)}${ed.rationale ? ' · ' + escHtml(ed.rationale) : ''}</div>
                </div>`).join('')}
            </div>`;
          bindKgDrawerActions();
          return;
        }
      }

      if (focus && focus.type === 'comp_bridge') {
        const cb = compBridges.find(x => x.hub_id === focus.key);
        if (cb) {
          kgDrawerEl.innerHTML = `
            <div class="wb-drawer-head">
              <div>
                <h3 class="wb-drawer-title">${escHtml(cb.hub_name)} · 跨竞品枢纽</h3>
                <div class="wb-drawer-sub">同时连向 ${cb.pair_count} 对存在 competes_with 关系的公司</div>
              </div>
              <button type="button" class="btn-secondary" id="wb-kg-back">← 返回本体视图</button>
            </div>
            <div class="wb-drawer-scroll">
              ${(cb.pairs || []).map(pr => `
                <div class="wb-file-row">
                  <div class="wb-file-path">${escHtml(pr.a_name)} [${escHtml((pr.a_rels || []).join(', '))}] ⚔ ${escHtml(pr.b_name)} [${escHtml((pr.b_rels || []).join(', '))}]</div>
                  <div class="wb-file-meta">2-hop 结构重叠：同一上游/资本同时绑定直接竞争双方</div>
                </div>`).join('')}
            </div>`;
          bindKgDrawerActions();
          return;
        }
      }

      if (focus && focus.type === 'entity_role') {
        const row = roleMatrix.find(x => x.id === focus.key);
        if (row) {
          kgDrawerEl.innerHTML = `
            <div class="wb-drawer-head">
              <div>
                <h3 class="wb-drawer-title">${escHtml(row.name)}</h3>
                <div class="wb-drawer-sub">${row.active_dims} 维业务角色 · 上游 ${row.sup_in} / 下游 ${row.sup_out} / 资本 ${row.inv} / 合作 ${row.part} / 竞争 ${row.comp}</div>
              </div>
              <button type="button" class="btn-secondary" id="wb-kg-back">← 返回本体视图</button>
            </div>
            <div class="wb-drawer-scroll">
              ${(row.edges || []).map(ed => `
                <div class="wb-file-row">
                  <div class="wb-file-path">${ed.dir === 'in' ? '← 来自' : '→ 指向'} ${escHtml(ed.peer_name)} [${escHtml(ed.label_zh)}]</div>
                  <div class="wb-file-meta">${escHtml(ed.certification)} · ${escHtml(ed.verification)} · ${escHtml(ed.status)}${ed.rationale ? ' · ' + escHtml(ed.rationale) : ''}</div>
                </div>`).join('')}
            </div>`;
          bindKgDrawerActions();
          return;
        }
      }

      if (focus && focus.type === 'product_star') {
        const st = prodStars.find(x => x.id === focus.key);
        if (st) {
          kgDrawerEl.innerHTML = `
            <div class="wb-drawer-head">
              <div>
                <h3 class="wb-drawer-title">${escHtml(st.name)}</h3>
                <div class="wb-drawer-sub">关联 ${st.total_entities} 个规范主体 · 产出 ${(st.producers || []).length} / 使用 ${(st.users || []).length}</div>
              </div>
              <button type="button" class="btn-secondary" id="wb-kg-back">← 返回产物星团</button>
            </div>
            <div class="wb-drawer-scroll">
              <div class="wb-subhead">产出方 (produces)</div>
              ${(st.producers || []).length ? st.producers.map(x => `<div class="wb-file-row"><div class="wb-file-path">${escHtml(x.name)}</div><div class="wb-file-meta">${escHtml(x.entity_type)}</div></div>`).join('') : '<div class="wb-file-row"><div class="wb-file-meta">缺 produces 边</div></div>'}
              <div class="wb-subhead">使用方 (uses_artifact)</div>
              ${(st.users || []).length ? st.users.map(x => `<div class="wb-file-row"><div class="wb-file-path">${escHtml(x.name)}</div><div class="wb-file-meta">${escHtml(x.entity_type)}</div></div>`).join('') : '<div class="wb-file-row"><div class="wb-file-meta">缺 uses_artifact 边</div></div>'}
              ${(st.edges || []).length ? `<div class="wb-subhead">底层证据边（${st.edges.length}）</div>` + st.edges.map(ed => `<div class="wb-file-row"><div class="wb-file-path">${escHtml(ed.from_name)} --[${escHtml(ed.label_zh)}]--> ${escHtml(ed.to_name)}</div><div class="wb-file-meta">${escHtml(ed.certification)} · ${escHtml(ed.verification)}${ed.rationale ? ' · ' + escHtml(ed.rationale) : ''}</div></div>`).join('') : ''}
            </div>`;
          bindKgDrawerActions();
          return;
        }
      }

      if (focus && focus.type === 'products_gap') {
        const unlinked = prodHubs.filter(x => !x.linked_complete);
        const linked = prodHubs.filter(x => x.linked_complete);
        kgDrawerEl.innerHTML = `
          <div class="wb-drawer-head">
            <div>
              <h3 class="wb-drawer-title">Plan-C 跨主体产物与缺边清单（${prodHubs.length}）</h3>
              <div class="wb-drawer-sub">${unlinked.length} 项待补连边 · ${linked.length} 项已双端成团</div>
            </div>
            <button type="button" class="btn-secondary" id="wb-kg-back">← 返回产物星团</button>
          </div>
          <div class="wb-drawer-scroll">
            <div class="wb-subhead">待补连边 / 待升格为 product 实体（${unlinked.length}）</div>
            ${unlinked.map(ph => `
              <div class="wb-file-row">
                <div class="wb-file-path">${escHtml(ph.artifact)}</div>
                <div class="wb-file-meta">关联 ${ph.entity_count} 个主体 · ${ph.evidence_count} 份证据 · 尚未完成 produces + uses_artifact 闭环</div>
              </div>`).join('')}
            ${linked.length ? `<div class="wb-subhead">已成团产物（${linked.length}）</div>` + linked.map(ph => `<div class="wb-file-row"><div class="wb-file-path">${escHtml(ph.artifact)}</div><div class="wb-file-meta">${ph.entity_count} 主体 · ${ph.evidence_count} 证</div></div>`).join('') : ''}
          </div>`;
        bindKgDrawerActions();
        return;
      }

      if (focus && focus.type === 'shadow') {
        const item = shadowQueue.find(x => x.proposed_predicate === focus.key);
        if (item) {
          const pp = item.proposed_predicate;
          const predOpts = preds.filter(p => p.id !== 'other_relation').map(p => `<option value="${escHtml(p.id)}">${escHtml(p.id)} (${escHtml(p.label_zh)})</option>`).join('');
          const defAct = item.ready ? 'promote' : 'alias';
          kgDrawerEl.innerHTML = `
            <div class="wb-drawer-head">
              <div>
                <h3 class="wb-drawer-title">${escHtml(pp)}</h3>
                <div class="wb-drawer-sub">${item.ready ? '已达 >=3 独立信源就绪阈值' : '观察池累计中'} · ${item.distinct_sources} 个信源</div>
              </div>
              <button type="button" class="btn-secondary" id="wb-kg-back">← 谓词治理</button>
            </div>
            <div class="wb-drawer-scroll">
              <div class="wb-subhead">样例三元组（work/registry.sqlite3）</div>
              ${(item.samples || []).map(s => `<div class="wb-file-row"><div class="wb-file-path" style="font-size:12px;">${escHtml(s)}</div></div>`).join('')}
              <div class="wb-subhead">交互裁决（生成结构化指令后复制或发送 Telegram）</div>
              <form class="wb-shadow-form" id="wb-shadow-form" data-pred="${escHtml(pp)}">
                <div class="wb-shadow-radios">
                  <label class="wb-shadow-radio"><input type="radio" name="shadow_action" value="promote"${defAct === 'promote' ? ' checked' : ''}> 晋升为正式谓词</label>
                  <label class="wb-shadow-radio"><input type="radio" name="shadow_action" value="alias"${defAct === 'alias' ? ' checked' : ''}> 归并到同义谓词</label>
                  <label class="wb-shadow-radio"><input type="radio" name="shadow_action" value="keep"> 维持观察</label>
                  <label class="wb-shadow-radio"><input type="radio" name="shadow_action" value="dismiss"> 忽略关闭</label>
                </div>
                <label class="wb-form-field" data-for-act="promote">
                  <span>中文名称</span>
                  <input type="text" class="wb-form-input" id="wb-sh-label" placeholder="如：停工项目银团债抛售">
                </label>
                <label class="wb-form-field" data-for-act="promote">
                  <span>口径说明（可选）</span>
                  <input type="text" class="wb-form-input" id="wb-sh-desc" placeholder="如：银行持有的停工数据中心项目银团债务转让/抛售">
                </label>
                <label class="wb-form-field" data-for-act="alias">
                  <span>目标正式谓词</span>
                  <select class="wb-form-input" id="wb-sh-alias">${predOpts}</select>
                </label>
                <label class="wb-form-field">
                  <span>备注 / 边界（可选）</span>
                  <input type="text" class="wb-form-input" id="wb-sh-note" placeholder="如：区分债权持有人与股权投资人">
                </label>
                <pre class="wb-cmd-pre" id="wb-shadow-cmd"></pre>
                <div class="wb-form-actions">
                  <button type="button" class="wb-btn-primary" id="wb-shadow-copy">复制裁决指令</button>
                  <a class="wb-route-btn" id="wb-shadow-tg" target="_blank" rel="noopener noreferrer" href="https://t.me/share/url?url=&text=">打开 Telegram 发送 ↗</a>
                  <span class="wb-file-meta" id="wb-shadow-status" style="margin:0;"></span>
                </div>
              </form>
            </div>`;
          bindKgDrawerActions();
          bindShadowDecisionForm();
          return;
        }
      }

      if (focus && focus.type === 'predicate') {
        const p = preds.find(x => x.id === focus.key);
        if (p) {
          kgDrawerEl.innerHTML = `
            <div class="wb-drawer-head">
              <div>
                <h3 class="wb-drawer-title">${escHtml(p.label_zh)} · ${escHtml(p.id)}</h3>
                <div class="wb-drawer-sub">${p.total} 条边 · 人锁 ${p.human_certified} / 规则 ${p.rule_verified} / D1 ${p.decision1_verified} / 候选 ${p.auto_proposed}</div>
              </div>
              <button type="button" class="btn-secondary" id="wb-kg-back-gov">← 谓词治理</button>
            </div>
            <div class="wb-drawer-scroll">
              ${p.description ? `<div class="wb-file-row"><div class="wb-file-meta">${escHtml(p.description)}</div></div>` : ''}
              <div class="wb-subhead">代表性有向边（共展示 ${(p.samples || []).length} 条）</div>
              ${(p.samples || []).map(r => `
                <div class="wb-file-row">
                  <div class="wb-file-path">${escHtml(r.from_name)} → ${escHtml(r.to_name)}</div>
                  <div class="wb-file-meta">${escHtml(r.certification)} · ${escHtml(r.verification)} · ${escHtml(r.status)}${r.rationale ? ' · ' + escHtml(r.rationale) : ''}</div>
                </div>`).join('')}
            </div>`;
          bindKgDrawerActions();
          return;
        }
      }

      if (focus && focus.type === 'temporal') {
        kgDrawerEl.innerHTML = `
          <div class="wb-drawer-head">
            <div>
              <h3 class="wb-drawer-title">时态断链边界（${sum.former_edges || 0} former / ${sum.announced_edges || 0} announced）</h3>
              <div class="wb-drawer-sub">用于 1-2 hop 召回隔离已卸任高管与拟定交割并购</div>
            </div>
            <button type="button" class="btn-secondary" id="wb-kg-back-gov">← 谓词治理</button>
          </div>
          <div class="wb-drawer-scroll">
            ${tempEdges.map(r => `
              <div class="wb-file-row">
                <div class="wb-file-path">${escHtml(r.from_name)} --[${escHtml(r.label_zh)}]--> ${escHtml(r.to_name)}</div>
                <div class="wb-file-meta">${escHtml(r.status)} · ${escHtml(r.certification)}${r.rationale ? ' · ' + escHtml(r.rationale) : ''}</div>
              </div>`).join('')}
          </div>`;
        bindKgDrawerActions();
        return;
      }

      if (focus && focus.type === 'governance') {
        kgDrawerEl.innerHTML = `
          <div class="wb-drawer-head">
            <div>
              <h3 class="wb-drawer-title">谓词治理与观察池（${shadowQueue.length} 待裁决）</h3>
              <div class="wb-drawer-sub">${sum.business_edges_total || 0} 有向边 · ${sum.verified_edges || 0} 已核 / ${sum.pending_edges || 0} 待核</div>
            </div>
            <button type="button" class="btn-secondary" id="wb-kg-back">← 返回本体视图</button>
          </div>
          <div class="wb-drawer-scroll">
            <div class="wb-subhead">影子谓词观察池（点击进入交互裁决表单）</div>
            ${shadowQueue.length ? shadowQueue.map(item => `
              <div class="wb-file-row">
                <div class="wb-file-path"><button type="button" class="pnp-row-btn" data-kg-pick="shadow:${escHtml(item.proposed_predicate)}">[${item.ready ? '就绪 · ' + item.distinct_sources + '源' : '观察中 · ' + item.distinct_sources + '源'}] ${escHtml(item.proposed_predicate)} →</button></div>
                <div class="wb-file-meta">${escHtml((item.samples && item.samples[0]) || '')}</div>
              </div>`).join('') : '<div class="wb-file-row"><div class="wb-file-meta">观察池为空</div></div>'}
            <div class="wb-subhead">时态断链与认证漏斗</div>
            <div class="wb-chip-wrap" style="margin-bottom:8px;">
              <button type="button" class="wb-chip-btn" data-kg-pick="temporal:all">时态断链 (${sum.former_edges || 0} former / ${sum.announced_edges || 0} announced)</button>
            </div>
            ${preds.map(p => `
              <div class="wb-file-row">
                <div class="wb-file-path"><button type="button" class="pnp-row-btn" data-kg-pick="predicate:${escHtml(p.id)}">${escHtml(p.label_zh)} · ${escHtml(p.id)} (${p.total})</button></div>
                <div class="wb-file-meta">已验 ${p.verified} · 待核 ${p.pending} · 人锁 ${p.human_certified} / 规则 ${p.rule_verified} / D1 ${p.decision1_verified}</div>
              </div>`).join('')}
          </div>`;
        bindKgDrawerActions();
        return;
      }

      if (state.ontoTab === 'products') {
        const gapOnly = prodHubs.filter(x => !x.linked_complete);
        kgDrawerEl.innerHTML = `
          <div class="wb-drawer-head">
            <div>
              <h3 class="wb-drawer-title">产物生态星团总览（${prodStars.length} 簇）</h3>
              <div class="wb-drawer-sub">${sum.product_complete_stars_count || 0} 个具备产出+使用闭环 · ${gapOnly.length} 项待补连边</div>
            </div>
          </div>
          <div class="wb-drawer-scroll">
            <div class="wb-subhead">完整与多主体产物星团（点击查看关联边）</div>
            ${prodStars.slice(0, 12).map(st => `
              <div class="wb-file-row">
                <div class="wb-file-path"><button type="button" class="pnp-row-btn" data-kg-pick="product_star:${escHtml(st.id)}">${escHtml(st.name)} (${st.total_entities}主体)</button></div>
                <div class="wb-file-meta">产：${escHtml((st.producers || []).map(x => x.name).join('、') || '缺')} · 用：${escHtml((st.users || []).map(x => x.name).join('、') || '缺')}</div>
              </div>`).join('')}
            <div class="wb-subhead">Plan-C 缺边候选（Top 8 · <button type="button" class="pnp-row-btn" data-kg-pick="products_gap:all" style="font-size:11px;color:var(--accent);">展开全部</button>）</div>
            ${gapOnly.slice(0, 8).map(ph => `
              <div class="wb-file-row">
                <div class="wb-file-path">${escHtml(ph.artifact)}</div>
                <div class="wb-file-meta">${ph.entity_count} 主体 · ${ph.evidence_count} 证</div>
              </div>`).join('')}
          </div>`;
        bindKgDrawerActions();
        return;
      }

      kgDrawerEl.innerHTML = `
        <div class="wb-drawer-head">
          <div>
            <h3 class="wb-drawer-title">依存与张力总览（${roleMatrix.length} 多角色枢纽）</h3>
            <div class="wb-drawer-sub">${dualBinds.length} 对双重绑定 · ${compBridges.length} 个跨竞品枢纽 · ${sum.supply_hubs_count || 0} 个供需枢纽</div>
          </div>
        </div>
        <div class="wb-drawer-scroll">
          ${dualBinds.length ? `<div class="wb-subhead">双重绑定实体对（${dualBinds.length}）</div>` + dualBinds.map(db => `
            <div class="wb-file-row">
              <div class="wb-file-path"><button type="button" class="pnp-row-btn" data-kg-pick="dual_bind:${escHtml(db.id)}">${escHtml(db.a_name)} ↔ ${escHtml(db.b_name)}</button></div>
              <div class="wb-file-meta">${escHtml((db.predicates || []).join(' + '))} (${db.edge_count}边)</div>
            </div>`).join('') : ''}
          ${compBridges.length ? `<div class="wb-subhead">跨竞品枢纽（${compBridges.length}）</div>` + compBridges.map(cb => `
            <div class="wb-file-row">
              <div class="wb-file-path"><button type="button" class="pnp-row-btn" data-kg-pick="comp_bridge:${escHtml(cb.hub_id)}">${escHtml(cb.hub_name)} (${cb.pair_count}对)</button></div>
              <div class="wb-file-meta">${escHtml((cb.pairs || []).slice(0, 2).map(p => `${p.a_name} vs ${p.b_name}`).join('；'))}</div>
            </div>`).join('') : ''}
          <div class="wb-subhead">多角色与供需集中度排行（Top 14）</div>
          ${roleMatrix.slice(0, 14).map(r => `
            <div class="wb-file-row">
              <div class="wb-file-path"><button type="button" class="pnp-row-btn" data-kg-pick="entity_role:${escHtml(r.id)}">${escHtml(r.name)} · ${r.active_dims}维/${r.biz_deg}边</button></div>
              <div class="wb-file-meta">上游 ${r.sup_in} · 下游 ${r.sup_out} · 资本 ${r.inv} · 合作 ${r.part} · 竞争 ${r.comp}</div>
            </div>`).join('')}
        </div>`;
      bindKgDrawerActions();
  }

  function bindKgDrawerActions() {
    document.getElementById('wb-kg-back')?.addEventListener('click', () => {
      state.kgFocus = null;
      renderKnowledgeView();
    });
    document.getElementById('wb-kg-back-gov')?.addEventListener('click', () => {
      state.kgFocus = { type: 'governance', key: 'overview' };
      renderKnowledgeView();
    });
    kgDrawerEl.querySelectorAll('[data-kg-pick]').forEach(btn => {
      btn.addEventListener('click', () => {
        const raw = btn.getAttribute('data-kg-pick') || '';
        const sep = raw.indexOf(':');
        if (sep > 0) {
          state.kgFocus = { type: raw.slice(0, sep), key: raw.slice(sep + 1) };
          renderKnowledgeView();
        }
      });
    });
  }

  function bindShadowDecisionForm() {
    const form = document.getElementById('wb-shadow-form');
    if (!form) return;
    const pp = form.getAttribute('data-pred') || '';
    const cmdEl = document.getElementById('wb-shadow-cmd');
    const tgEl = document.getElementById('wb-shadow-tg');
    const copyBtn = document.getElementById('wb-shadow-copy');
    const statusEl = document.getElementById('wb-shadow-status');
    const labelIn = document.getElementById('wb-sh-label');
    const descIn = document.getElementById('wb-sh-desc');
    const aliasSel = document.getElementById('wb-sh-alias');
    const noteIn = document.getElementById('wb-sh-note');

    function syncForm() {
      const checked = form.querySelector('input[name="shadow_action"]:checked');
      const act = checked ? checked.value : 'promote';
      form.querySelectorAll('[data-for-act]').forEach(el => {
        el.style.display = el.getAttribute('data-for-act') === act ? 'flex' : 'none';
      });
      const parts = [`action=${act}`, `predicate=${pp}`];
      if (act === 'promote') {
        const lbl = (labelIn && labelIn.value || '').trim() || '待定中文名';
        parts.push(`label_zh=${lbl}`);
        const d = (descIn && descIn.value || '').trim();
        if (d) parts.push(`desc=${d}`);
      } else if (act === 'alias') {
        parts.push(`alias_to=${(aliasSel && aliasSel.value) || 'other_relation'}`);
      }
      const noteVal = (noteIn && noteIn.value || '').trim();
      if (noteVal) parts.push(`note=${noteVal}`);
      const cmd = `本体观察池裁决：${parts.join(' | ')}`;
      if (cmdEl) cmdEl.textContent = cmd;
      if (tgEl) tgEl.setAttribute('href', `https://t.me/share/url?url=&text=${encodeURIComponent(cmd)}`);
    }

    form.querySelectorAll('input, select').forEach(inp => {
      inp.addEventListener('input', syncForm);
      inp.addEventListener('change', syncForm);
    });
    copyBtn?.addEventListener('click', async () => {
      const txt = cmdEl ? cmdEl.textContent : '';
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(txt);
        } else {
          const ta = document.createElement('textarea');
          ta.value = txt;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
        }
        if (statusEl) statusEl.textContent = '已复制到剪贴板';
      } catch (_e) {
        if (statusEl) statusEl.textContent = '请手动全选上方指令复制';
      }
    });
    syncForm();
  }

  function renderKnowledgeView() {
    if (!kgSvgEl && !ontoToolbarEl) return;
    renderOntoToolbar();
    if (kgSvgEl) {
      if (state.ontoTab === 'products') drawOntologyProductsSvg();
      else drawOntologyTensionSvg();
    }
    renderKgDrawer();
  }

  function isoDateOffset(isoStr, daysDelta) {
    const parts = String(isoStr || '').split('-').map(Number);
    if (parts.length !== 3) return isoStr;
    const d = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2] + daysDelta));
    return d.toISOString().slice(0, 10);
  }

  function isoWeekdayMon0(isoStr) {
    const parts = String(isoStr || '').split('-').map(Number);
    if (parts.length !== 3) return 0;
    const d = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
    return (d.getUTCDay() + 6) % 7; // Mon=0 .. Sun=6
  }

  function showCalPopover(dstr, anchorEl, locked) {
    if (!calTooltipEl || !calGridWrapEl) return;
    const info = dstr ? calDays[dstr] : null;
    if (locked) {
      const ms = (info && info.milestones) || [];
      const hl = (info && info.highlights) || [];
      const lines = ms.length
        ? ms.slice(0, 2).map(m => `<li class="wb-cal-pop-item">${escHtml(m)}</li>`).join('')
        : hl.slice(0, 2).map(h => `<li class="wb-cal-pop-item">${h.href ? `<a href="${escHtml(h.href)}">${escHtml(h.title)} ↗</a>` : escHtml(h.title)}</li>`).join('');
      const headDate = info ? `${info.date}${info.weekday ? ' · ' + info.weekday : ''}` : dstr;
      const sumText = info ? (info.summary || '研究记录增量') : '当日无新增归档';
      const dailyLink = info && info.daily_href ? `<a class="wb-cal-pop-link" href="${escHtml(info.daily_href)}">日报 ↗</a>` : '';
      calTooltipEl.classList.add('is-locked');
      calTooltipEl.setAttribute('aria-hidden', 'false');
      calTooltipEl.innerHTML = `
        <div class="wb-cal-pop-head">
          <span class="wb-cal-pop-date">${escHtml(headDate)}</span>
          <span class="wb-cal-pop-acts">${dailyLink}<button type="button" class="wb-cal-pop-close" id="wb-cal-pop-close" aria-label="关闭">×</button></span>
        </div>
        <div class="wb-cal-pop-sum">${escHtml(sumText)}</div>
        ${lines ? `<ul class="wb-cal-pop-list">${lines}</ul>` : ''}`;
      document.getElementById('wb-cal-pop-close')?.addEventListener('click', ev => {
        ev.stopPropagation();
        hideCalPopover(true);
      });
    } else {
      calTooltipEl.classList.remove('is-locked');
      calTooltipEl.setAttribute('aria-hidden', 'false');
      const tipText = info
        ? `${dstr}${info.weekday ? ' · ' + info.weekday : ''}\n${info.summary}`
        : `${dstr} · 无新增归档`;
      calTooltipEl.textContent = tipText;
    }

    calTooltipEl.style.display = 'block';
    const wrapRect = calGridWrapEl.getBoundingClientRect();
    const rRect = anchorEl.getBoundingClientRect();
    const popW = locked ? 290 : 250;
    const popH = calTooltipEl.offsetHeight || (locked ? 110 : 48);
    let leftPx = (rRect.left - wrapRect.left) + (rRect.width * 0.5) - (popW * 0.35);
    leftPx = Math.max(4, Math.min(Math.max(4, wrapRect.width - popW - 4), leftPx));
    let topPx = (rRect.top - wrapRect.top) - popH - 8;
    if (topPx < 4) topPx = (rRect.bottom - wrapRect.top) + 8;
    calTooltipEl.style.left = `${leftPx.toFixed(0)}px`;
    calTooltipEl.style.top = `${topPx.toFixed(0)}px`;
  }

  let onCalForceUnlock = null;

  function hideCalPopover(forceUnlock) {
    const wasLocked = Boolean(state.calLockedDate);
    if (forceUnlock) state.calLockedDate = null;
    if (state.calLockedDate) return;
    if (forceUnlock && wasLocked && typeof onCalForceUnlock === 'function') {
      onCalForceUnlock();
    }
    if (!calTooltipEl) return;
    calTooltipEl.classList.remove('is-locked');
    calTooltipEl.style.display = 'none';
    calTooltipEl.setAttribute('aria-hidden', 'true');
  }

  function renderActivityCalendar() {
    if (!calSvgEl) return;
    const endDate = calMeta.end_date || state.calDate;
    const earliestDate = calMeta.start_date || endDate;
    if (!endDate) return;

    const endSunOffset = 6 - isoWeekdayMon0(endDate);
    const gridEnd = isoDateOffset(endDate, endSunOffset);
    const minStart = isoDateOffset(gridEnd, -(36 * 7 - 1));
    let gridStart = earliestDate < minStart ? earliestDate : minStart;
    gridStart = isoDateOffset(gridStart, -isoWeekdayMon0(gridStart));

    const cells = [];
    for (let d = gridStart; d <= gridEnd; d = isoDateOffset(d, 1)) {
      cells.push(d);
    }
    const weekCount = Math.max(1, Math.ceil(cells.length / 7));

    // Strict 1:1 uniform pixel mosaic grid (Top-left 36w Calendar + 19x5 Wok closer up + 27x23 Mojo Jojo)
    const u = 8.5;
    const gap = 1.5;
    const px = u - gap; // 7.0
    const rx = 1.2;
    const padL = 20;
    const padT = 0;
    const calCol0 = 0;
    const calRow0 = 1;
    const calCols = weekCount;
    const wokW = 19;
    const wokR = calCol0 + calCols - 1;
    const wokL = Math.max(1, wokR - wokW + 1);
    const sprite = DATA.mojo_sprite || {};
    const mojoW = Number(sprite.w || 27);
    const mojoH = Number(sprite.h || 23);
    const mojoCol0 = wokR + 3;
    const mojoRow0 = 2;
    const totalCols = mojoCol0 + mojoW + 1;
    const totalRows = Math.max(25, mojoRow0 + mojoH);
    const w = Math.ceil(padL + totalCols * u - gap);
    const h = Math.ceil(padT + totalRows * u - gap);

    const NS = 'http://www.w3.org/2000/svg';
    calSvgEl.setAttribute('width', String(w));
    calSvgEl.setAttribute('height', String(h));
    calSvgEl.setAttribute('viewBox', `0 0 ${w} ${h}`);
    calSvgEl.setAttribute('tabindex', '0');
    calSvgEl.innerHTML = '';

    // Clean up any existing timers before wiring fresh SVG layers
    if (state.calSimmerTimer) {
      clearInterval(state.calSimmerTimer);
      state.calSimmerTimer = null;
    }
    if (state.calTossTimers && state.calTossTimers.length) {
      state.calTossTimers.forEach(t => clearTimeout(t));
      state.calTossTimers = [];
    }
    if (state.calBubbleTimer) {
      clearTimeout(state.calBubbleTimer);
      state.calBubbleTimer = null;
    }

    // Layer 0: Shared background pixel matrix pattern
    const defs = document.createElementNS(NS, 'defs');
    const pat = makeSvgEl(NS, 'pattern', {
      id: 'wb-px-grid', x: padL, y: padT, width: u, height: u, patternUnits: 'userSpaceOnUse',
    });
    pat.appendChild(makeSvgEl(NS, 'rect', {
      x: 0, y: 0, width: px.toFixed(1), height: px.toFixed(1), rx, fill: 'var(--cal-0)', opacity: '0.32',
    }));
    defs.appendChild(pat);
    calSvgEl.appendChild(defs);
    calSvgEl.appendChild(makeSvgEl(NS, 'rect', {
      x: padL,
      y: padT,
      width: (totalCols * u - gap).toFixed(1),
      height: (totalRows * u - gap).toFixed(1),
      fill: 'url(#wb-px-grid)',
      'pointer-events': 'none',
    }));

    const pxRect = (parent, col, row, fill, cls) => {
      if (row < 0 || row >= totalRows || col < 0 || col >= totalCols) return;
      const attrs = {
        x: (padL + col * u).toFixed(1),
        y: (padT + row * u).toFixed(1),
        width: px.toFixed(1),
        height: px.toFixed(1),
        rx,
        fill,
      };
      if (cls) attrs.class = cls;
      parent.appendChild(makeSvgEl(NS, 'rect', attrs));
    };

    // Axis labels anchored cleanly to top-left calendar rows/cols
    [0, 2, 4].forEach(wd => {
      const lbl = ['一', '', '三', '', '五', '', ''][wd];
      const ty = padT + (calRow0 + wd) * u + px * 0.88;
      calSvgEl.appendChild(makeSvgEl(NS, 'text', {
        x: 2, y: ty.toFixed(1), 'font-size': 9, 'font-family': 'var(--font-mono)', fill: 'var(--faint)',
      }, lbl));
    });

    const monthY = 7.4;
    let lastMonth = '';
    let lastLabelWk = -99;
    for (let wk = 0; wk < weekCount; wk += 1) {
      const dWeek = cells[wk * 7];
      if (!dWeek) continue;
      const mon = dWeek.slice(0, 7);
      if (mon !== lastMonth) {
        lastMonth = mon;
        if (wk === 0 && cells[2 * 7] && cells[2 * 7].slice(0, 7) !== mon) continue;
        if (wk - lastLabelWk < 3) continue;
        lastLabelWk = wk;
        const monNum = Number(dWeek.slice(5, 7));
        calSvgEl.appendChild(makeSvgEl(NS, 'text', {
          x: (padL + (calCol0 + wk) * u).toFixed(1), y: monthY.toFixed(1),
          'font-size': 9, 'font-family': 'var(--font-mono)', fill: 'var(--muted)',
        }, `${monNum}月`));
      }
    }

    // Persistent Layer 1: Dynamic Wok + Flames + 27x26 Mojo Jojo scene (updated in-place on beat/state/toss)
    const decorG = makeSvgEl(NS, 'g', {
      class: 'wb-cal-wok-decor',
      id: 'wb-cal-scene',
      'pointer-events': 'none',
      'aria-hidden': 'true',
    });
    calSvgEl.appendChild(decorG);

    const mojoPal = sprite.palette || {};
    const mojoPoses = sprite.poses || {};
    const simmerRows = mojoPoses.simmer || sprite.rows || [];
    const deadpanRows = mojoPoses.deadpan || simmerRows;
    const tossRows = mojoPoses.toss || simmerRows;

    const getRestMode = () => {
      if (!state.calLockedDate) {
        const pose = DATA.synthesis_meter && DATA.synthesis_meter.mojo_pose;
        if (pose === 'deadpan') return 'deadpan';
        if (pose === 'toss') return 'wok_hei';
        return 'simmer';
      }
      const info = calDays[state.calLockedDate];
      const lvl = info ? Number(info.level || 1) : 0;
      if (lvl <= 0) return 'deadpan';
      if (lvl >= 3) return 'wok_hei';
      return 'simmer';
    };

    const sceneState = { mode: getRestMode(), flameTick: 0, tossing: false };

    function drawCookScene(mode, opts) {
      const tossDy = (opts && opts.tossDy) || 0;
      const wokTilt = (opts && opts.wokTilt) || 0;
      const mojoDy = (opts && opts.mojoDy) || 0;
      const flameTick = (opts && opts.flameTick) || 0;
      const sparkLift = (opts && opts.sparkLift) || 0;
      decorG.innerHTML = '';

      // 1a. Flames / Deadpan Smoke underneath wok belly (totalRows = 25, wok rows 12..16)
      const fStart = wokL + 4;
      const fEnd = wokR - 4;
      const fCenter = (fStart + fEnd) * 0.5;
      if (mode === 'deadpan') {
        [
          [wokL + 6, 18, '#9ca3ab'],
          [wokL + 9, 19, '#b9b4a7'],
          [wokL + 12, 18, '#9ca3ab'],
          [wokL + 5, 10, '#b9b4a7'],
          [wokL + 8, 9, '#ebeae2'],
          [wokL + 13, 10, '#b9b4a7'],
        ].forEach(([sc, sr, hx]) => pxRect(decorG, sc, sr, hx));
      } else if (mode === 'wok_hei') {
        const fS2 = wokL + 2;
        const fE2 = wokR - 2;
        const fC2 = (fS2 + fE2) * 0.5;
        for (let c = fS2; c <= fE2; c += 1) {
          const norm = Math.abs(c - fC2) / Math.max(1, (fE2 - fS2) * 0.5);
          const lick = ((c + flameTick) % 2 === 0) ? 1 : 0;
          const topR = Math.min(21, 17 + Math.floor(norm * 2.0) + lick);
          for (let r = topR; r <= 23; r += 1) {
            let color = '#e55925';
            if (r === topR && norm > 0.55) color = '#1b1f1c';
            else if (r >= 21 && norm < 0.52) color = '#fff3b0';
            else if (r >= 19 && norm < 0.85) color = '#f6c945';
            pxRect(decorG, c, r, color);
          }
        }
        [
          [wokL - 1, 10, '#f6c945'],
          [wokR, 10, '#fff3b0'],
          [wokL + 1, 9, '#e55925'],
        ].forEach(([sc, sr, hx]) => pxRect(decorG, sc, sr, hx));
      } else {
        const lift = tossDy < 0 ? 1 : 0;
        for (let c = fStart; c <= fEnd; c += 1) {
          const norm = Math.abs(c - fCenter) / Math.max(1, (fEnd - fStart) * 0.5);
          const lick = ((c * 7 + flameTick) % 3 === 0) ? 1 : 0;
          const topR = Math.min(21, 18 - lift + Math.floor(norm * 1.6) + lick);
          for (let r = topR; r <= 23; r += 1) {
            let color = '#e55925';
            if (r === topR && (c % 2 === 0 || norm > 0.72)) color = '#1b1f1c';
            else if (r >= 22 && norm < 0.45) color = '#fff3b0';
            else if (r >= 20 && norm < 0.75) color = '#f6c945';
            pxRect(decorG, c, r, color);
          }
        }
      }

      // 1b. Animated cast-iron wok close underneath calendar (rows 12..16) + handle into Mojo's fist
      const wokTop = 12 + tossDy;
      const wokMid = Math.floor((wokL + wokR) * 0.5);
      const earDy = (wokTilt === 1) ? -1 : 0;
      pxRect(decorG, wokL - 1, wokTop + earDy, '#1b1f1c');
      pxRect(decorG, wokL - 1, wokTop + 1 + earDy, '#1b1f1c');

      const useTossPose = tossDy < 0 || mojoDy < 0;
      const poseRows = mode === 'deadpan' ? deadpanRows : (useTossPose ? tossRows : simmerRows);
      const fistAbsCol = mojoCol0 + Number(sprite.fist_col || 4);
      const fistAbsRow = mojoRow0 + mojoDy + (useTossPose ? 16 : Number(sprite.fist_row || 17));
      const hStart = wokTop + 2;
      for (let c = wokR; c <= fistAbsCol; c += 1) {
        const t = (c - wokR) / Math.max(1, fistAbsCol - wokR);
        const hr = Math.round(hStart + t * ((fistAbsRow - 1) - hStart));
        pxRect(decorG, c, hr, '#1b1f1c');
        pxRect(decorG, c, hr + 1, '#343a40');
      }

      for (let r = wokTop; r < wokTop + 5; r += 1) {
        const inset = r <= wokTop ? 0 : (r - wokTop);
        const c0 = wokL + Math.max(0, inset - 1);
        const c1 = wokR - Math.max(0, inset - 1);
        for (let c = c0; c <= c1; c += 1) {
          let fill = '#343a40';
          if (r === wokTop) {
            fill = (c === c0 || c === c1) ? '#1b1f1c' : '#68737d';
          } else if (r === wokTop + 4 || c === c0 || c === c1) {
            fill = '#1b1f1c';
          }
          const tiltOffset = (wokTilt === 1 && c < wokMid) ? -1 : 0;
          pxRect(decorG, c, r + tiltOffset, fill);
        }
      }

      // 1c. Sizzling green pixel sparks bridging calendar row 7 directly into wok rim row 12
      const sparks = mode === 'deadpan'
        ? []
        : mode === 'wok_hei'
          ? [
              [wokL + 2, 10 + tossDy, 'var(--cal-3)'],
              [wokL + 6, 9 + tossDy, 'var(--cal-4)'],
              [wokL + 10, 8 + tossDy, 'var(--cal-2)'],
              [wokL + 14, 9 + tossDy, 'var(--cal-4)'],
              [wokL + 17, 10 + tossDy, 'var(--cal-3)'],
              [wokR, 9 + tossDy, 'var(--cal-4)'],
              [wokR + 1, 8 + tossDy, 'var(--cal-2)'],
              [wokR + 2, 7, 'var(--cal-3)'],
              [wokL + 12, 10, 'var(--cal-2)'],
            ]
          : [
              [wokL + 3, 10 - Math.min(1, sparkLift), 'var(--cal-2)'],
              [wokL + 7, 11 - sparkLift, 'var(--cal-3)'],
              [wokL + 11, 10 - Math.min(1, sparkLift), 'var(--cal-4)'],
              [wokL + 15, 11 - sparkLift, 'var(--cal-2)'],
              [wokL + 5, 9 - Math.min(1, sparkLift), 'var(--cal-1)'],
              [wokR + 1, 10 - Math.min(1, sparkLift), 'var(--cal-2)'],
              [wokR + 2, 8, 'var(--cal-3)'],
            ];
      sparks.forEach(([sc, sr, sf]) => pxRect(decorG, sc, sr, sf));

      // 1d. 27x23 1998 PPG Mojo Jojo sprite
      poseRows.forEach((rowStr, rIdx) => {
        for (let cIdx = 0; cIdx < rowStr.length; cIdx += 1) {
          const ch = rowStr[cIdx];
          if (ch === '.' || !mojoPal[ch]) continue;
          pxRect(decorG, mojoCol0 + cIdx, mojoRow0 + mojoDy + rIdx, mojoPal[ch]);
        }
      });
    }

    const reducedMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    function clearTossTimers() {
      if (state.calTossTimers && state.calTossTimers.length) {
        state.calTossTimers.forEach(t => clearTimeout(t));
        state.calTossTimers = [];
      }
      sceneState.tossing = false;
    }

    function setRestScene(mode) {
      clearTossTimers();
      sceneState.mode = mode;
      drawCookScene(mode, { flameTick: sceneState.flameTick });
    }

    function triggerOneShotToss(endMode) {
      clearTossTimers();
      sceneState.mode = 'wok_hei';
      if (reducedMotion) {
        drawCookScene(endMode || 'wok_hei', { tossDy: 0, mojoDy: 0, flameTick: sceneState.flameTick });
        return;
      }
      sceneState.tossing = true;
      drawCookScene('wok_hei', { tossDy: -1, mojoDy: 0, flameTick: 1 });
      const t1 = setTimeout(() => {
        drawCookScene('wok_hei', { tossDy: -1, mojoDy: -1, flameTick: 0 });
      }, 220);
      const t2 = setTimeout(() => {
        drawCookScene('wok_hei', { tossDy: 0, mojoDy: 0, flameTick: 1 });
      }, 460);
      const t3 = setTimeout(() => {
        sceneState.tossing = false;
        sceneState.mode = endMode || 'wok_hei';
        drawCookScene(sceneState.mode, { tossDy: 0, mojoDy: 0, flameTick: sceneState.flameTick });
      }, 720);
      state.calTossTimers = [t1, t2, t3];
    }

    drawCookScene(sceneState.mode, { flameTick: 0 });

    const IDLE_BEATS = [
      { tossDy: 0, wokTilt: 0, sparkLift: 0, flameTick: 0 },
      { tossDy: 0, wokTilt: 0, sparkLift: 0, flameTick: 1 },
      { tossDy: 0, wokTilt: 1, sparkLift: 1, flameTick: 0 },
      { tossDy: -1, wokTilt: 0, sparkLift: 2, flameTick: 1 },
      { tossDy: 0, wokTilt: 0, sparkLift: 1, flameTick: 0 },
      { tossDy: 0, wokTilt: 0, sparkLift: 0, flameTick: 1 },
    ];
    let beatIdx = 0;
    if (!reducedMotion) {
      state.calSimmerTimer = setInterval(() => {
        if (sceneState.mode !== 'simmer' || sceneState.tossing) return;
        beatIdx = (beatIdx + 1) % IDLE_BEATS.length;
        const b = IDLE_BEATS[beatIdx];
        sceneState.flameTick = b.flameTick;
        drawCookScene('simmer', b);
      }, 480);
    }

    // Persistent Layer 2: Interactive 1x1 green calendar day squares (never rebuilt during beat/hover/toss)
    const cellsG = makeSvgEl(NS, 'g', { id: 'wb-cal-cells' });
    const levelColor = lvl => `var(--cal-${Math.max(0, Math.min(4, Number(lvl || 0)))})`;
    cells.forEach((dstr, idx) => {
      if (dstr > endDate) return;
      const wk = Math.floor(idx / 7);
      const wd = idx % 7;
      const info = calDays[dstr];
      const lvl = info ? (info.level || 1) : 0;
      const cx = padL + (calCol0 + wk) * u;
      const cy = padT + (calRow0 + wd) * u;
      const rect = makeSvgEl(NS, 'rect', {
        class: `wb-cal-cell${state.calDate === dstr ? ' is-selected' : ''}`,
        x: cx.toFixed(1),
        y: cy.toFixed(1),
        width: px.toFixed(1),
        height: px.toFixed(1),
        rx: String(rx),
        fill: levelColor(lvl),
        'data-cal-date': dstr,
      });
      rect.addEventListener('mouseenter', () => {
        if (!state.calLockedDate) {
          showCalPopover(dstr, rect, false);
          if (lvl <= 0) setRestScene('deadpan');
          else if (lvl >= 3) triggerOneShotToss('wok_hei');
          else setRestScene('simmer');
        }
      });
      rect.addEventListener('mouseleave', () => {
        hideCalPopover(false);
        setRestScene(getRestMode());
      });
      rect.addEventListener('click', ev => {
        ev.stopPropagation();
        if (state.calLockedDate === dstr) {
          hideCalPopover(true);
          return;
        }
        state.calDate = dstr;
        state.calLockedDate = dstr;
        cellsG.querySelectorAll('.wb-cal-cell').forEach(c => {
          c.classList.toggle('is-selected', c.getAttribute('data-cal-date') === dstr);
        });
        showCalPopover(dstr, rect, true);
        if (lvl >= 3) triggerOneShotToss('wok_hei');
        else if (lvl <= 0) setRestScene('deadpan');
        else setRestScene('simmer');
      });
      cellsG.appendChild(rect);
    });
    calSvgEl.appendChild(cellsG);
    onCalForceUnlock = () => {
      const defDate = calMeta.default_date || calMeta.end_date || null;
      state.calDate = defDate;
      cellsG.querySelectorAll('.wb-cal-cell').forEach(c => {
        c.classList.toggle('is-selected', Boolean(defDate && c.getAttribute('data-cal-date') === defDate));
      });
      setRestScene(getRestMode());
    };

    // Layer 3: Mojo Jojo comic speech bubble ("Mojojojo!") + transparent click hitbox (NO persistent badge)
    const bubbleW = 84;
    const bubbleH = 16;
    const bubbleX = Math.round(padL + (mojoCol0 + mojoW * 0.48) * u - bubbleW * 0.5);
    const bubbleY = 1;
    const tailX = bubbleX + Math.round(bubbleW * 0.48);
    const bubbleG = makeSvgEl(NS, 'g', {
      class: 'wb-mojo-bubble',
      id: 'wb-mojo-bubble',
      'pointer-events': 'none',
      'aria-live': 'polite',
    });
    bubbleG.appendChild(makeSvgEl(NS, 'rect', {
      x: bubbleX, y: bubbleY, width: bubbleW, height: bubbleH, rx: 3,
      fill: '#ffffff', stroke: '#1b1f1c', 'stroke-width': 1.2,
    }));
    bubbleG.appendChild(makeSvgEl(NS, 'polygon', {
      points: `${tailX - 4},${bubbleY + bubbleH - 0.5} ${tailX + 4},${bubbleY + bubbleH - 0.5} ${tailX},${bubbleY + bubbleH + 4}`,
      fill: '#ffffff', stroke: '#1b1f1c', 'stroke-width': 1.2,
    }));
    bubbleG.appendChild(makeSvgEl(NS, 'line', {
      x1: tailX - 3.5, y1: bubbleY + bubbleH - 0.3, x2: tailX + 3.5, y2: bubbleY + bubbleH - 0.3,
      stroke: '#ffffff', 'stroke-width': 1.8,
    }));
    bubbleG.appendChild(makeSvgEl(NS, 'text', {
      x: bubbleX + bubbleW * 0.5,
      y: bubbleY + 11.4,
      'text-anchor': 'middle',
      'font-size': 10,
      'font-weight': 700,
      'font-family': 'var(--font-mono)',
      fill: '#1b1f1c',
    }, 'Mojojojo!'));
    calSvgEl.appendChild(bubbleG);

    const mojoHit = makeSvgEl(NS, 'rect', {
      class: 'wb-mojo-hit',
      x: (padL + mojoCol0 * u).toFixed(1),
      y: (padT + mojoRow0 * u).toFixed(1),
      width: (mojoW * u).toFixed(1),
      height: (mojoH * u).toFixed(1),
      fill: 'transparent',
      role: 'button',
      tabindex: '0',
      'aria-label': '点击 Mojo Jojo 触发台词 Mojojojo!',
    });

    function triggerMojoRoar() {
      triggerOneShotToss(getRestMode());
      bubbleG.classList.add('is-open');
      if (state.calBubbleTimer) clearTimeout(state.calBubbleTimer);
      state.calBubbleTimer = setTimeout(() => {
        bubbleG.classList.remove('is-open');
        state.calBubbleTimer = null;
      }, 2100);
    }

    mojoHit.addEventListener('click', ev => {
      ev.stopPropagation();
      triggerMojoRoar();
    });
    mojoHit.addEventListener('keydown', ev => {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        ev.stopPropagation();
        triggerMojoRoar();
      }
    });
    calSvgEl.appendChild(mojoHit);
    if (calGridWrapEl && !calGridWrapEl.dataset.scrollMaskBound) {
      calGridWrapEl.dataset.scrollMaskBound = '1';
      calGridWrapEl.addEventListener('scroll', () => {
        const atEnd = (calGridWrapEl.scrollWidth - calGridWrapEl.scrollLeft - calGridWrapEl.clientWidth) <= 6;
        calGridWrapEl.classList.toggle('at-right-end', atEnd);
      }, { passive: true });
    }
    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(() => {
        if (calGridWrapEl && calGridWrapEl.scrollWidth > calGridWrapEl.clientWidth) {
          calGridWrapEl.scrollLeft = calGridWrapEl.scrollWidth;
          calGridWrapEl.classList.add('at-right-end');
        }
      });
    }
  }

  function initActivityCalendar() {
    if (!calSvgEl) return;
    calSvgEl.addEventListener('keydown', ev => {
      if (ev.key === 'Escape') {
        hideCalPopover(true);
        return;
      }
      if (!state.calDate) return;
      const stepMap = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 };
      const delta = stepMap[ev.key];
      if (!delta) return;
      ev.preventDefault();
      const cand = isoDateOffset(state.calDate, delta);
      const minD = calMeta.start_date || cand;
      const maxD = calMeta.end_date || cand;
      if (cand >= minD && cand <= maxD) {
        state.calDate = cand;
        state.calLockedDate = cand;
        renderActivityCalendar();
        const targetCell = calSvgEl.querySelector(`.wb-cal-cell[data-cal-date="${cand}"]`);
        if (targetCell) showCalPopover(cand, targetCell, true);
      }
    });
    document.addEventListener('click', ev => {
      if (!state.calLockedDate) return;
      if (calTooltipEl && calTooltipEl.contains(ev.target)) return;
      hideCalPopover(true);
    });
    document.addEventListener('keydown', ev => {
      if (ev.key === 'Escape' && state.calLockedDate) hideCalPopover(true);
    });
    renderActivityCalendar();
  }

  function initEmailCopy() {
    document.querySelectorAll('[data-copy-email]').forEach(btn => {
      const origLabel = btn.textContent || 'Email';
      let resetTimer = null;
      btn.addEventListener('click', () => {
        const addr = btn.getAttribute('data-copy-email') || '';
        if (!addr) return;
        const finish = () => {
          btn.textContent = '已复制邮箱';
          if (resetTimer) clearTimeout(resetTimer);
          resetTimer = setTimeout(() => {
            btn.textContent = origLabel;
          }, 1600);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(addr).then(finish, () => {
            const ta = document.createElement('textarea');
            ta.value = addr;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            try { document.execCommand('copy'); } catch (_e) {}
            document.body.removeChild(ta);
            finish();
          });
        } else {
          const ta = document.createElement('textarea');
          ta.value = addr;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand('copy'); } catch (_e) {}
          document.body.removeChild(ta);
          finish();
        }
      });
    });
  }

  function initPersonalBenchmarks() {
    const dataEl = document.getElementById('pb-benchmarks-data');
    const spineEl = document.getElementById('pbSSpine');
    const svgEl = document.getElementById('pbSSvg');
    const ctxEl = document.getElementById('pbSContext');
    const whEl = document.getElementById('pbSWhisper');
    if (!dataEl || !spineEl || !svgEl || !ctxEl || !whEl) return;

    let payload;
    try {
      payload = JSON.parse(dataEl.textContent || '{}');
    } catch (_e) {
      return;
    }
    const suites = payload.suites || [];
    const decay = payload.decay || { keep: 0.10, prune: 0.03 };
    if (!suites.length) return;

    let selectedId = suites.some(s => s.id === 'writing_bench') ? 'writing_bench' : suites[0].id;
    let lockedSeriesId = null;

    const SVG_SERIF = '"Iowan Old Style","Palatino Linotype",Georgia,serif';
    const SVG_ZH = '-apple-system,BlinkMacSystemFont,"PingFang SC","Hiragino Sans GB",sans-serif';
    const SVG_MONO = 'ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace';

    const esc = v => String(v).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

    const wispSvg = () => (
      '<svg class="pbS-wisp" viewBox="0 0 180 12" preserveAspectRatio="none" aria-hidden="true" focusable="false">' +
        '<g data-pb-brush filter="url(#pbSDry)">' +
          '<path d="M2 8.4C50 5.4 118 4.2 175 2.8L172 7.5C118 8.9 54 9.7 5 10.6Z"/>' +
          '<circle cx="177" cy="4.4" r="1.25"/>' +
        '</g>' +
      '</svg>'
    );

    const getSuite = id => suites.find(s => s.id === id) || suites[0];

    function renderSpine() {
      spineEl.innerHTML = suites.map(s => {
        const on = s.id === selectedId;
        return (
          '<button type="button" role="tab" class="pbS-item pbS-boilable' + (on ? ' is-active' : '') + '"' +
            ' data-pb-suite="' + esc(s.id) + '" style="--c:' + esc(s.color) + '" aria-selected="' + (on ? 'true' : 'false') + '">' +
            '<span class="pbS-dot" aria-hidden="true"></span>' +
            '<span class="pbS-item-name-wrap">' + wispSvg() + '<span class="pbS-item-name">' + esc(s.label) + '</span></span>' +
            '<span class="pbS-item-meta">' + esc(s.meta) + '</span>' +
          '</button>'
        );
      }).join('');
    }

    function resolveLabelYs(items, minY, maxY, minGap) {
      items.sort((a, b) => a.rawY - b.rawY);
      const ys = items.map(it => it.rawY);
      for (let i = 1; i < ys.length; i++) {
        if (ys[i] - ys[i - 1] < minGap) ys[i] = ys[i - 1] + minGap;
      }
      if (ys.length && ys[ys.length - 1] > maxY) {
        ys[ys.length - 1] = maxY;
        for (let j = ys.length - 2; j >= 0; j--) {
          if (ys[j + 1] - ys[j] < minGap) ys[j] = ys[j + 1] - minGap;
        }
      }
      if (ys.length && ys[0] < minY) {
        ys[0] = minY;
        for (let k = 1; k < ys.length; k++) {
          if (ys[k] - ys[k - 1] < minGap) ys[k] = ys[k - 1] + minGap;
        }
      }
      items.forEach((it, idx) => { it.labelY = ys[idx]; });
      return items;
    }

    function decayVerdict(suite, sr) {
      const d = sr.vals[2] - sr.vals[0];
      const sign = d >= 0 ? '+' : '−';
      const absStr = suite.id === 'taste_bench'
        ? (Math.abs(d * 10).toFixed(0) + '/10')
        : Math.abs(d).toFixed(3);
      let cue = '保留约束';
      if (d < 0) cue = '疑似过约束，需检查规则';
      else if (Math.abs(d) <= decay.prune) cue = '±' + Number(decay.prune).toFixed(2) + ' 内（裸跑已近金标，可精简约束）';
      else if (d <= decay.keep) cue = '轻度增益（建议复核）';
      return sr.name + '：' + sr.fmtVals.join(' → ') + ' · 全约束净变化 ' + sign + absStr + ' · ' + cue;
    }

    function renderSlopeSvg(s, isCompact) {
      const yTop = 28;
      const yBot = s.axisBreak ? 152 : 186;
      const dMin = s.yDomain[0];
      const dMax = s.yDomain[1];
      const mapY = v => yBot - Math.max(0, Math.min(1, (v - dMin) / (dMax - dMin))) * (yBot - yTop);
      const xs = isCompact ? [55, 138, 221] : [118, 418, 718];
      const armNames = isCompact
        ? ['裸跑 Def', '轻约束 Slim', '全约束 Full']
        : ['Default 裸跑', 'Slim 轻约束', 'Full 全约束'];
      const xGrid0 = isCompact ? 38 : 52;
      const xTick = isCompact ? 33 : 42;
      const tickFs = isCompact ? '10' : '10.5';
      const out = [];

      xs.forEach((x, idx) => {
        out.push('<line x1="' + x + '" y1="' + (yTop - 4) + '" x2="' + x + '" y2="' + (yBot + 6) + '" stroke="#141916" stroke-opacity="0.10" stroke-width="1" stroke-dasharray="2 4"/>');
        out.push('<text x="' + x + '" y="13" text-anchor="middle" fill="#4b544f" font-size="' + tickFs + '" font-family="' + SVG_ZH + '">' + armNames[idx] + '</text>');
      });

      s.yTicks.forEach(tk => {
        const y = mapY(tk[0]);
        out.push('<line x1="' + xGrid0 + '" y1="' + y.toFixed(1) + '" x2="' + (xs[2] + 4) + '" y2="' + y.toFixed(1) + '" stroke="#141916" stroke-opacity="0.06" stroke-width="1"/>');
        out.push('<text x="' + xTick + '" y="' + (y + 3.5).toFixed(1) + '" text-anchor="end" fill="#4b544f" font-size="' + tickFs + '" font-family="' + SVG_MONO + '">' + esc(tk[1]) + '</text>');
      });

      const gy = mapY(s.gold);
      out.push('<line x1="' + xGrid0 + '" y1="' + gy.toFixed(1) + '" x2="' + (xs[2] + (isCompact ? 5 : 8)) + '" y2="' + gy.toFixed(1) + '" stroke="#141916" stroke-opacity="0.32" stroke-width="1" stroke-dasharray="4 4"/>');

      if (s.axisBreak && s.histAnchor) {
        const bx0 = isCompact ? 24 : 40;
        const bx1 = isCompact ? 34 : 50;
        out.push(
          '<line x1="' + bx0 + '" y1="165" x2="' + bx1 + '" y2="161" stroke="#141916" stroke-opacity="0.34" stroke-width="1"/>' +
          '<line x1="' + bx0 + '" y1="170" x2="' + bx1 + '" y2="166" stroke="#141916" stroke-opacity="0.34" stroke-width="1"/>'
        );
        const hy = 194;
        const hx = isCompact ? 34 : (xs[0] + 10);
        const hty = isCompact ? 214 : (hy - 7);
        const hfs = isCompact ? '9.8' : '10.5';
        out.push(
          '<line x1="' + xs[0] + '" y1="' + hy + '" x2="' + xs[2] + '" y2="' + hy + '" stroke="#141916" stroke-opacity="0.14" stroke-width="1" stroke-dasharray="2 3"/>' +
          '<circle cx="' + xs[0] + '" cy="' + hy + '" r="3.2" fill="#f8f7f2" stroke="#4b544f" stroke-width="1.2"/>' +
          '<text x="' + hx + '" y="' + hty + '" fill="#4b544f" font-size="' + hfs + '" font-family="' + SVG_ZH + '">' + esc(s.histAnchor.label) + '</text>'
        );
      }

      const labelItems = [{ id: '_gold', rawY: gy, name: s.goldLabel, score: '', color: '#4b544f', isGold: true }];

      if (s.refLine) {
        const ry0 = mapY(s.refLine.startVal);
        const ry1 = mapY(s.refLine.endVal);
        const rfs = isCompact ? '9.8' : '10.5';
        out.push(
          '<g class="pbS-series" data-pb-series="v23_ref">' +
            '<line class="pbS-line-main" x1="' + xs[0] + '" y1="' + ry0.toFixed(1) + '" x2="' + xs[2] + '" y2="' + ry1.toFixed(1) + '"' +
            ' stroke="' + s.refLine.color + '" stroke-width="1.35" stroke-dasharray="4 4" stroke-opacity="0.72"/>' +
            '<circle cx="' + xs[0] + '" cy="' + ry0.toFixed(1) + '" r="3.2" fill="#f8f7f2" stroke="' + s.refLine.color + '" stroke-width="1.25"/>' +
            '<circle class="pbS-line-main" cx="' + xs[2] + '" cy="' + ry1.toFixed(1) + '" r="5.5" fill="' + s.refLine.color + '" fill-opacity="0.32"/>' +
            '<circle cx="' + xs[2] + '" cy="' + ry1.toFixed(1) + '" r="2.3" fill="' + s.refLine.color + '"/>' +
            '<line x1="' + xs[0] + '" y1="' + (ry0 + 4).toFixed(1) + '" x2="' + xs[0] + '" y2="178" stroke="' + s.refLine.color + '" stroke-opacity="0.30" stroke-width="0.9" stroke-dasharray="2 2"/>' +
            '<text x="' + (xs[0] + (isCompact ? 6 : 8)) + '" y="182" fill="' + s.refLine.color + '" font-size="' + rfs + '"' +
            ' style="paint-order:stroke;stroke:#f8f7f2;stroke-width:4px;stroke-linejoin:round;" font-family="' + SVG_ZH + '">' + esc(s.refLine.startLabel) + '</text>' +
          '</g>'
        );
        labelItems.push({ id: 'v23_ref', rawY: ry1, name: s.refLine.name, score: s.refLine.endFmt, color: s.refLine.color, isRef: true });
      }

      (s.series || []).forEach(sr => {
        const pts = sr.vals.map((v, i) => [xs[i], mapY(v)]);
        const d = 'M' + pts[0][0] + ',' + pts[0][1].toFixed(1) + ' L' + pts[1][0] + ',' + pts[1][1].toFixed(1) + ' L' + pts[2][0] + ',' + pts[2][1].toFixed(1);
        const dashAttr = sr.dash ? (' stroke-dasharray="' + sr.dash + '"') : '';
        const seg = [
          '<g class="pbS-series" data-pb-series="' + esc(sr.id) + '" tabindex="0" role="button" aria-label="' + esc(sr.name + ' ' + sr.fmtVals.join(' to ')) + '">',
          '<path class="pbS-halo" d="' + d + '" fill="none" stroke="' + sr.color + '" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" filter="url(#pbSDry)"/>',
          '<path d="' + d + '" fill="none" stroke="transparent" stroke-width="8"/>',
          '<path class="pbS-line-main" d="' + d + '" fill="none" stroke="' + sr.color + '" stroke-width="1.45" stroke-opacity="0.88" stroke-linejoin="round"' + dashAttr + '/>',
        ];
        pts.forEach((pt, idx) => {
          seg.push('<circle cx="' + pt[0] + '" cy="' + pt[1].toFixed(1) + '" r="' + (idx === 2 ? '3.7' : '3.0') + '" fill="' + (idx === 0 ? '#f8f7f2' : sr.color) + '" stroke="' + sr.color + '" stroke-width="1.25"/>');
          seg.push('<circle cx="' + pt[0] + '" cy="' + pt[1].toFixed(1) + '" r="6.5" fill="transparent" stroke="none" pointer-events="all"/>');
          seg.push('<text class="pbS-node-val" x="' + pt[0] + '" y="' + (pt[1] - 9).toFixed(1) + '" text-anchor="middle" fill="#141916" font-size="' + tickFs + '" font-family="' + SVG_MONO + '">' + esc(sr.fmtVals[idx]) + '</text>');
        });
        seg.push('</g>');
        out.push(seg.join(''));
        labelItems.push({ id: sr.id, rawY: pts[2][1], name: sr.name, score: sr.fmtVals[2], color: sr.color });
      });

      resolveLabelYs(labelItems, 26, yBot + 10, isCompact ? 16 : 17);
      const cStart = xs[2] + (isCompact ? 6 : 7);
      const cMid = xs[2] + (isCompact ? 11 : 15);
      const cEnd = xs[2] + (isCompact ? 16 : 22);
      const lxName = xs[2] + (isCompact ? 20 : 28);
      const nameFs = isCompact ? '10.8' : '11.5';
      const scoreFs = isCompact ? '10.2' : '10.5';
      labelItems.forEach(it => {
        const ly = it.labelY;
        const dy = Math.abs(ly - it.rawY);
        if (it.isGold) {
          if (dy > 1.5) out.push('<line x1="' + (xs[2] + (isCompact ? 5 : 8)) + '" y1="' + it.rawY.toFixed(1) + '" x2="' + cEnd + '" y2="' + ly.toFixed(1) + '" stroke="#4b544f" stroke-opacity="0.32" stroke-width="0.9"/>');
          out.push('<text x="' + lxName + '" y="' + (ly + 3.5).toFixed(1) + '" fill="#4b544f" font-size="' + tickFs + '" font-family="' + SVG_ZH + '">' + esc(it.name) + '</text>');
          return;
        }
        out.push('<g class="pbS-series" data-pb-series="' + esc(it.id) + '">');
        if (dy > 1.5) {
          out.push('<path d="M' + cStart + ',' + it.rawY.toFixed(1) + ' L' + cMid + ',' + it.rawY.toFixed(1) + ' L' + (cEnd + 1) + ',' + ly.toFixed(1) + '" fill="none" stroke="' + it.color + '" stroke-opacity="0.38" stroke-width="0.9"/>');
        } else {
          out.push('<line x1="' + cStart + '" y1="' + it.rawY.toFixed(1) + '" x2="' + cEnd + '" y2="' + ly.toFixed(1) + '" stroke="' + it.color + '" stroke-opacity="0.38" stroke-width="0.9"/>');
        }
        out.push('<text x="' + lxName + '" y="' + (ly + 3.5).toFixed(1) + '" fill="#141916" font-size="' + nameFs + '" font-family="' + SVG_SERIF + '">' + esc(it.name) + '</text>');
        if (isCompact) {
          out.push('<text x="354" y="' + (ly + 3.5).toFixed(1) + '" text-anchor="end" fill="#4b544f" font-size="' + scoreFs + '" font-family="' + SVG_MONO + '">' + esc(it.score) + '</text>');
        } else {
          out.push('<text x="' + (xs[2] + 104) + '" y="' + (ly + 3.5).toFixed(1) + '" fill="#4b544f" font-size="10.5" font-family="' + SVG_MONO + '">' + esc(it.score) + '</text>');
        }
        out.push('</g>');
      });

      return out.join('');
    }

    function renderTwoStageSvg(s, isCompact) {
      const yTop = isCompact ? 26 : 28;
      const yBot = isCompact ? 136 : 184;
      const mapY = v => yBot - Math.max(0, Math.min(1, v)) * (yBot - yTop);
      const x0 = isCompact ? 76 : 122;
      const x1 = isCompact ? 220 : 412;
      const xGrid0 = isCompact ? 34 : 52;
      const xGrid1 = isCompact ? 252 : 458;
      const xTick = isCompact ? 28 : 42;
      const tickFs = isCompact ? '10' : '10.5';
      const by = mapY(s.baseVal);
      const hy = mapY(s.harnessVal);
      const gy = mapY(s.gold);
      const delta = s.harnessVal - s.baseVal;
      const gapPct = ((delta / (s.gold - s.baseVal)) * 100).toFixed(1);
      const out = [];

      s.yTicks.forEach(tk => {
        const y = mapY(tk[0]);
        out.push('<line x1="' + xGrid0 + '" y1="' + y.toFixed(1) + '" x2="' + xGrid1 + '" y2="' + y.toFixed(1) + '" stroke="#141916" stroke-opacity="0.06" stroke-width="1"/>');
        out.push('<text x="' + xTick + '" y="' + (y + 3.5).toFixed(1) + '" text-anchor="end" fill="#4b544f" font-size="' + tickFs + '" font-family="' + SVG_MONO + '">' + esc(tk[1]) + '</text>');
      });

      out.push('<line x1="' + xGrid0 + '" y1="' + gy.toFixed(1) + '" x2="' + xGrid1 + '" y2="' + gy.toFixed(1) + '" stroke="#141916" stroke-opacity="0.32" stroke-width="1" stroke-dasharray="4 4"/>');
      out.push('<text x="' + (xGrid1 + 6) + '" y="' + (gy + 3.5).toFixed(1) + '" fill="#4b544f" font-size="' + tickFs + '" font-family="' + SVG_ZH + '">' + esc(s.goldLabel) + '</text>');
      out.push('<line x1="' + x0 + '" y1="22" x2="' + x0 + '" y2="' + (yBot + 6) + '" stroke="#141916" stroke-opacity="0.10" stroke-width="1" stroke-dasharray="2 4"/>');
      out.push('<line x1="' + x1 + '" y1="22" x2="' + x1 + '" y2="' + (yBot + 6) + '" stroke="#141916" stroke-opacity="0.10" stroke-width="1" stroke-dasharray="2 4"/>');
      out.push('<text x="' + x0 + '" y="13" text-anchor="middle" fill="#4b544f" font-size="' + tickFs + '" font-family="' + SVG_ZH + '">改造前基线</text>');
      out.push('<text x="' + x1 + '" y="13" text-anchor="middle" fill="#4b544f" font-size="' + tickFs + '" font-family="' + SVG_ZH + '">当前约束版</text>');

      const d = 'M' + x0 + ',' + by.toFixed(1) + ' L' + x1 + ',' + hy.toFixed(1);
      out.push('<path d="' + d + '" fill="none" stroke="' + s.color + '" stroke-opacity="0.20" stroke-width="8" stroke-linecap="round" style="mix-blend-mode:multiply" filter="url(#pbSDry)"/>');
      out.push('<path class="pbS-line-main" d="' + d + '" fill="none" stroke="' + s.color + '" stroke-opacity="0.90" stroke-width="1.5"/>');
      out.push('<circle cx="' + x0 + '" cy="' + by.toFixed(1) + '" r="4.0" fill="#f8f7f2" stroke="#141916" stroke-width="1.25"/>');
      out.push('<circle class="pbS-line-main" cx="' + x1 + '" cy="' + hy.toFixed(1) + '" r="6.8" fill="' + s.color + '" fill-opacity="0.30"/>');
      out.push('<circle cx="' + x1 + '" cy="' + hy.toFixed(1) + '" r="3.0" fill="#141916"/>');
      out.push('<text x="' + x0 + '" y="' + (by + 16).toFixed(1) + '" text-anchor="middle" fill="#141916" font-size="' + (isCompact ? '10.5' : '11') + '" font-family="' + SVG_MONO + '">' + s.baseVal.toFixed(3) + '</text>');
      out.push('<text x="' + x0 + '" y="' + (by + 29).toFixed(1) + '" text-anchor="middle" fill="#4b544f" font-size="' + tickFs + '" font-family="' + SVG_ZH + '">' + esc(s.baseLabel) + '</text>');
      out.push('<text x="' + x1 + '" y="' + (hy - (isCompact ? 15 : 13)).toFixed(1) + '" text-anchor="middle" fill="#141916" font-size="' + (isCompact ? '11' : '11.5') + '" font-family="' + SVG_MONO + '">' + s.harnessVal.toFixed(3) + '</text>');
      out.push('<text x="' + x1 + '" y="' + (hy + 18).toFixed(1) + '" text-anchor="middle" fill="#4b544f" font-size="' + tickFs + '" font-family="' + SVG_ZH + '">' + esc(s.harnessLabel) + '</text>');
      const midX = isCompact ? ((x0 + x1) / 2 - 14) : ((x0 + x1) / 2);
      const midY = isCompact ? (((by + hy) / 2) - 17) : (((by + hy) / 2) - 13);
      out.push('<text x="' + midX.toFixed(0) + '" y="' + midY.toFixed(1) + '" text-anchor="middle" fill="' + s.color + '" font-size="' + tickFs + '" font-family="' + SVG_ZH + '">+' + delta.toFixed(3) + ' · 补齐 ' + gapPct + '% 差距</text>');
      const hlList = s.highlights || [];
      if (isCompact) {
        out.push('<line x1="8" y1="176" x2="352" y2="176" stroke="#141916" stroke-opacity="0.10" stroke-width="1" stroke-dasharray="2 3"/>');
        out.push('<text x="8" y="193" fill="#4b544f" font-size="10.2" letter-spacing="0.06em" font-family="' + SVG_ZH + '">实测变化</text>');
        hlList.forEach((h, i) => {
          const ry = 212 + i * 20;
          out.push('<circle cx="13" cy="' + (ry - 3.5).toFixed(1) + '" r="2.3" fill="' + s.color + '" fill-opacity="0.72"/>');
          out.push('<text x="21" y="' + ry + '" fill="#141916" font-size="10.2" font-family="' + SVG_ZH + '">' + esc(h) + '</text>');
        });
      } else {
        const denseHl = hlList.length >= 4;
        const hlHeadY = denseHl ? 48 : 72;
        const hlStartY = denseHl ? 74 : 100;
        const hlStep = denseHl ? 27 : 28;
        const hlSize = denseHl ? '10.5' : '11';
        out.push('<text x="556" y="' + hlHeadY + '" fill="#4b544f" font-size="10.5" letter-spacing="0.06em" font-family="' + SVG_ZH + '">实测变化</text>');
        hlList.forEach((h, i) => {
          const ry = hlStartY + i * hlStep;
          out.push('<circle cx="560" cy="' + (ry - 3.5) + '" r="2.5" fill="' + s.color + '" fill-opacity="0.72"/>');
          out.push('<text x="572" y="' + ry + '" fill="#141916" font-size="' + hlSize + '" font-family="' + SVG_ZH + '">' + esc(h) + '</text>');
        });
      }
      return out.join('');
    }

    function setActiveSeries(sid) {
      const s = getSuite(selectedId);
      if (s.mode !== 'slope') return;
      svgEl.querySelectorAll('[data-pb-series]').forEach(el => {
        const match = el.getAttribute('data-pb-series') === sid;
        el.classList.toggle('is-lit', Boolean(sid && match));
        el.classList.toggle('is-dim', Boolean(sid && !match));
      });
      if (!sid) {
        whEl.textContent = s.whisper;
        return;
      }
      if (sid === 'v23_ref' && s.refLine) {
        whEl.textContent = 'v2.3 Ref：' + s.refLine.startLabel + ' → 全约束 ' + s.refLine.endFmt + ' · 通过全部 10 项机械门禁';
        return;
      }
      const sr = (s.series || []).find(x => x.id === sid);
      if (sr) whEl.textContent = decayVerdict(s, sr);
    }

    function renderChart() {
      const s = getSuite(selectedId);
      const isCompact = window.innerWidth <= 700;
      lockedSeriesId = null;
      ctxEl.textContent = s.context;
      if (!isCompact) {
        svgEl.setAttribute('viewBox', '0 0 940 212');
      } else if (s.mode === 'slope') {
        svgEl.setAttribute('viewBox', '0 0 360 ' + (s.axisBreak && s.histAnchor ? 224 : 216));
      } else {
        const hlCount = (s.highlights || []).length;
        svgEl.setAttribute('viewBox', '0 0 360 ' + Math.max(216, 202 + hlCount * 20));
      }
      svgEl.innerHTML = s.mode === 'slope' ? renderSlopeSvg(s, isCompact) : renderTwoStageSvg(s, isCompact);
      whEl.textContent = s.whisper;
      if (s.mode === 'slope') {
        svgEl.querySelectorAll('[data-pb-series]').forEach(el => {
          const sid = el.getAttribute('data-pb-series');
          el.addEventListener('pointerenter', () => setActiveSeries(sid));
          el.addEventListener('pointerleave', () => setActiveSeries(lockedSeriesId));
          el.addEventListener('click', ev => {
            ev.stopPropagation();
            lockedSeriesId = lockedSeriesId === sid ? null : sid;
            setActiveSeries(lockedSeriesId);
          });
        });
        svgEl.onclick = () => {
          lockedSeriesId = null;
          setActiveSeries(null);
        };
      }
    }

    let pbBoilTimer = null;
    let pbBoilEl = null;
    let pbBoilTick = 0;
    const pbBoilTurbs = document.querySelectorAll('#pbSDryBoil feTurbulence');
    const pbSeeds = [[4, 7], [9, 2], [13, 5]];
    const pbReduced = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    const pbApplyFlt = (el, flt) => {
      if (!el) return;
      el.querySelectorAll('[data-pb-brush]').forEach(g => g.setAttribute('filter', flt));
    };

    const pbStopBoil = () => {
      if (pbBoilTimer !== null) {
        clearInterval(pbBoilTimer);
        pbBoilTimer = null;
      }
      if (pbBoilEl) {
        pbApplyFlt(pbBoilEl, 'url(#pbSDry)');
        pbBoilEl = null;
      }
      if (pbBoilTurbs.length >= 2) {
        pbBoilTurbs[0].setAttribute('seed', '4');
        pbBoilTurbs[1].setAttribute('seed', '7');
      }
    };

    const pbStartBoil = el => {
      if (pbReduced || !el) return;
      pbStopBoil();
      pbBoilEl = el;
      pbBoilTick = 0;
      pbApplyFlt(el, 'url(#pbSDryBoil)');
      pbBoilTimer = setInterval(() => {
        pbBoilTick++;
        const sd = pbSeeds[pbBoilTick % 3];
        if (pbBoilTurbs.length >= 2) {
          pbBoilTurbs[0].setAttribute('seed', String(sd[0]));
          pbBoilTurbs[1].setAttribute('seed', String(sd[1]));
        }
        if (pbBoilTick >= 9) pbStopBoil();
      }, 165);
    };

    const pbBound = new WeakSet();
    const bindPbBoil = root => {
      (root || document).querySelectorAll('.pbS-boilable').forEach(el => {
        if (pbBound.has(el)) return;
        pbBound.add(el);
        el.addEventListener('pointerenter', () => pbStartBoil(el));
        el.addEventListener('pointerleave', pbStopBoil);
        el.addEventListener('blur', pbStopBoil);
      });
    };

    renderSpine();
    renderChart();
    bindPbBoil(spineEl);
    const act = spineEl.querySelector('.pbS-item.is-active');
    if (act && spineEl.scrollWidth > spineEl.clientWidth) {
      spineEl.scrollLeft = Math.max(0, act.offsetLeft - (spineEl.clientWidth - act.offsetWidth) / 2);
    }
    spineEl.addEventListener('click', ev => {
      const btn = ev.target.closest('[data-pb-suite]');
      if (!btn) return;
      selectedId = btn.getAttribute('data-pb-suite');
      renderSpine();
      renderChart();
      bindPbBoil(spineEl);
    });
    if (window.matchMedia) {
      const pbMq = window.matchMedia('(max-width: 700px)');
      const onPbMq = () => renderChart();
      if (typeof pbMq.addEventListener === 'function') pbMq.addEventListener('change', onPbMq);
    }
    window.addEventListener('blur', pbStopBoil);
  }

  function initSynthesisInitiator() {
    const dataEl = document.getElementById('wb-synthesis-data');
    const spineEl = document.getElementById('wbSynthSpine');
    const stageEl = document.getElementById('wbSynthStage');
    const asideEl = document.getElementById('wbSynthAside');
    if (!dataEl || !spineEl || !stageEl) return;

    let payload;
    try {
      payload = JSON.parse(dataEl.textContent || '{}');
    } catch (_e) {
      return;
    }
    const meter = payload.meter || {};
    const cards = Array.isArray(payload.cards) ? payload.cards : [];
    const esc = v => String(v == null ? '' : v).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

    if (asideEl && typeof meter.unsettled_engaged === 'number') {
      asideEl.textContent = '待合成深度输入 ' + meter.unsettled_engaged + ' / ' + (meter.target_ratio || 20) + ' 篇 · 已沉淀输出 ' + (meter.committed_outputs || 0) + ' 次';
    }

    if (!cards.length) {
      spineEl.innerHTML = '';
      stageEl.innerHTML = '<p class="wb-synth-empty">当前待合成深度输入尚不足以构成多源对撞簇，继续阅读或批注后自动浮现候选命题。</p>';
      return;
    }

    let activeCardId = cards[0].card_id;
    const wispSvg = () => (
      '<svg class="pbS-wisp" viewBox="0 0 180 12" preserveAspectRatio="none" aria-hidden="true" focusable="false">' +
        '<g data-pb-brush filter="url(#pbSDry)">' +
          '<path d="M2 8.4C50 5.4 118 4.2 175 2.8L172 7.5C118 8.9 54 9.7 5 10.6Z"/>' +
          '<circle cx="177" cy="4.4" r="1.25"/>' +
        '</g>' +
      '</svg>'
    );

    function renderSynthSpine() {
      spineEl.innerHTML = cards.map(c => {
        const on = c.card_id === activeCardId;
        return (
          '<button type="button" role="tab" class="pbS-item pbS-boilable' + (on ? ' is-active' : '') + '"' +
            ' data-synth-card="' + esc(c.card_id) + '" style="--c:' + esc(c.color || '#1d5c47') + '" aria-selected="' + (on ? 'true' : 'false') + '">' +
            '<span class="pbS-dot" aria-hidden="true"></span>' +
            '<span class="pbS-item-name-wrap">' + wispSvg() + '<span class="pbS-item-name">' + esc(c.spine_en || 'Synthesis') + '</span></span>' +
            '<span class="pbS-item-meta">' + esc(c.spine_meta || c.sector || '') + '</span>' +
          '</button>'
        );
      }).join('');
    }

    function renderSideColumn(side, sideCode) {
      if (!side) return '';
      const itemsHtml = (side.items || []).map(it => (
        '<li class="wb-synth-src-item">' +
          '<span class="wb-synth-vgrade">' + esc(it.v_grade || 'V2') + '</span>' +
          '<a class="wb-synth-src-link" href="' + esc(it.href || '../index.html') + '">' + esc(it.title || '') + '</a>' +
          (it.publisher ? '<span class="wb-synth-src-pub"> · ' + esc(it.publisher) + '</span>' : '') +
        '</li>'
      )).join('');
      return (
        '<div class="wb-synth-side">' +
          '<div class="wb-synth-side-head">' +
            '<span class="wb-synth-side-code">' + esc(sideCode) + '</span>' +
            '<span class="wb-synth-side-stance">' + esc(side.stance_label || '') + '</span>' +
          '</div>' +
          (side.regime_assumption ? '<div class="wb-synth-regime">适用域：' + esc(side.regime_assumption) + '</div>' : '') +
          '<ul class="wb-synth-src-list">' + itemsHtml + '</ul>' +
        '</div>'
      );
    }

    function renderSynthStage() {
      const c = cards.find(x => x.card_id === activeCardId) || cards[0];
      const wlPills = (c.watchlist_symbols || []).map(sym => '<span class="wb-synth-wl-tag">' + esc(sym) + '</span>').join('');
      const gapsHtml = (c.open_gaps || []).slice(0, 2).map(g => '<span>' + esc(g) + '</span>').join(' · ');
      const ks = c.proposed_kill_signal || {};
      const killLine = ks.metric_or_event ? (ks.metric_or_event + ' → ' + (ks.threshold || '')) : '';

      stageEl.innerHTML =
        '<div class="wb-synth-meta-row">' +
          '<span class="wb-synth-thesis-ref">' + esc(c.governing_thesis_ref || c.sector || '') + ' · ' + esc(c.governing_thesis_title || '') + '</span>' +
          (wlPills ? '<span class="wb-synth-wl-wrap">' + wlPills + '</span>' : '') +
        '</div>' +
        '<p class="wb-synth-crux">' + esc(c.crux_question || '') + '</p>' +
        (c.regime_split ? '<p class="wb-synth-split-note">' + esc(c.regime_split) + '</p>' : '') +
        '<div class="wb-synth-duel">' +
          renderSideColumn(c.side_a, 'Side A') +
          renderSideColumn(c.side_b, 'Side B') +
        '</div>' +
        '<div class="wb-synth-foot">' +
          '<div class="wb-synth-gaps-kill">' +
            (gapsHtml ? '<div class="wb-synth-foot-line"><span class="wb-synth-foot-lbl">待核缺口</span>' + gapsHtml + '</div>' : '') +
            (killLine ? '<div class="wb-synth-foot-line"><span class="wb-synth-foot-lbl">建议证伪线</span>' + esc(killLine) + '</div>' : '') +
          '</div>' +
          '<button type="button" class="wb-synth-cmd-btn" data-copy-synth="' + esc(c.cli_command || '') + '">' +
            '<span class="wb-synth-cmd-code">' + esc(c.cli_command || '') + '</span>' +
            '<span class="wb-synth-cmd-act">复制指令</span>' +
          '</button>' +
        '</div>';

      const cmdBtn = stageEl.querySelector('[data-copy-synth]');
      if (cmdBtn) {
        cmdBtn.addEventListener('click', () => {
          const cmd = cmdBtn.getAttribute('data-copy-synth') || '';
          const actEl = cmdBtn.querySelector('.wb-synth-cmd-act');
          const done = () => {
            if (actEl) actEl.textContent = '已复制';
            setTimeout(() => { if (actEl) actEl.textContent = '复制指令'; }, 1600);
          };
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(cmd).then(done, done);
          } else {
            done();
          }
        });
      }
    }

    renderSynthSpine();
    renderSynthStage();
    spineEl.addEventListener('click', ev => {
      const btn = ev.target.closest('[data-synth-card]');
      if (!btn) return;
      activeCardId = btn.getAttribute('data-synth-card');
      renderSynthSpine();
      renderSynthStage();
    });
  }

  initEmailCopy();
  initSkillTree();
  initActivityCalendar();
  renderKnowledgeView();
  initSynthesisInitiator();
  initPersonalBenchmarks();
})();
