RWCommon.initThemeSwitcher();
const DATA = window.RW_SECTOR_DATA || JSON.parse(document.getElementById('sector-data')?.textContent || '{}');
let readerLoadSeq = 0;
const _blogDetailInflight = new Map();
const _entityDetailInflight = new Map();
let _stackInflight = null;
let _rollupCache = null;
let _termsLineageInflight = null;
let _termsLookupCache = null;

function buildTermsLookupFromJson(doc) {
  const terms = (doc && doc.terms && typeof doc.terms === 'object') ? doc.terms : {};
  const entries = [];
  for (const [termId, tobj] of Object.entries(terms)) {
    if (!tobj || typeof tobj !== 'object') continue;
    const rawNames = [tobj.zh, tobj.name, ...(Array.isArray(tobj.aliases) ? tobj.aliases : [])];
    const cleanCands = [];
    const seenLow = new Set();
    for (const rn of rawNames) {
      const base = String(rn || '').split(/[（(]/)[0].trim();
      for (const cand of [String(rn || '').trim(), base]) {
        if (!cand || cand.length < 2) continue;
        const cl = cand.toLowerCase();
        if (seenLow.has(cl)) continue;
        seenLow.add(cl);
        cleanCands.push(cand);
      }
    }
    if (!cleanCands.length) continue;
    cleanCands.sort((a, b) => b.length - a.length);
    const regexParts = cleanCands.map(c => {
      const esc = c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      if (/^[A-Za-z0-9.+-]+$/.test(c)) {
        return `(?:^|(?<![A-Za-z0-9]))${esc}(?![A-Za-z0-9])`;
      }
      return esc;
    });
    try {
      entries.push({
        termId,
        maxLen: cleanCands[0].length,
        regex: new RegExp(regexParts.join('|'), 'i'),
      });
    } catch (_e) {}
  }
  entries.sort((a, b) => b.maxLen - a.maxLen);
  return { terms, patterns: entries };
}

function ensureTermsLineage() {
  if (_termsLookupCache) return Promise.resolve(_termsLookupCache);
  if (_termsLineageInflight) return _termsLineageInflight;
  _termsLineageInflight = fetch('../assets/terms-lineage.json')
    .then(r => {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    })
    .then(doc => {
      _termsLookupCache = buildTermsLookupFromJson(doc);
      return _termsLookupCache;
    })
    .catch(() => {
      _termsLookupCache = { terms: {}, patterns: [] };
      return _termsLookupCache;
    });
  return _termsLineageInflight;
}

function mountSharedEntityCoverage(containerEl, kindCounts, entName, getLens, setLens, isStillCurrent, extraOpts) {
  if (!containerEl || !window.RWCommon || typeof RWCommon.renderEntityCoverageHtml !== 'function') return;
  const normKey = RWCommon.normEntityLookupKey(entName || '');
  const paint = () => {
    const rollupEntry = (_rollupCache && _rollupCache.byKey && normKey) ? (_rollupCache.byKey[normKey] || null) : null;
    containerEl.innerHTML = RWCommon.renderEntityCoverageHtml({
      kindCounts: kindCounts || {},
      rollupEntry,
      rootPrefix: '../',
      activeLens: getLens() || 'all',
      compactModal: Boolean(extraOpts && extraOpts.compactModal),
      currentSector: (extraOpts && extraOpts.currentSector) || '',
    });
    containerEl.querySelectorAll('[data-ent-lens]').forEach(btn => {
      btn.addEventListener('click', () => {
        setLens(btn.getAttribute('data-ent-lens') || 'all');
        paint();
      });
    });
  };
  paint();
  if (!_rollupCache && typeof RWCommon.loadEntityRollup === 'function') {
    RWCommon.loadEntityRollup('../').then(data => {
      if (data) {
        _rollupCache = data;
        if (!isStillCurrent || isStillCurrent()) paint();
      }
    });
  }
}

function ensureBlogDetail(b) {
  if (!b || b._detailLoaded || typeof b.body === 'string') {
    return Promise.resolve(b);
  }
  if (!b.bodyRef) {
    b.body = '';
    b._detailLoaded = true;
    return Promise.resolve(b);
  }
  if (_blogDetailInflight.has(b.bodyRef)) return _blogDetailInflight.get(b.bodyRef);
  const p = fetch(b.bodyRef)
    .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(d => {
      Object.assign(b, d, { _detailLoaded: true });
      return b;
    })
    .catch(() => {
      b.body = b.body || '';
      b._detailLoaded = true;
      return b;
    });
  _blogDetailInflight.set(b.bodyRef, p);
  return p;
}

function ensureEntityDetail(ent) {
  if (!ent || ent._detailLoaded || typeof ent.sec1 === 'string' || typeof ent.sec2 === 'string' || typeof ent.curated === 'string') {
    return Promise.resolve(ent);
  }
  if (!ent.detailRef) {
    ent._detailLoaded = true;
    return Promise.resolve(ent);
  }
  if (_entityDetailInflight.has(ent.detailRef)) return _entityDetailInflight.get(ent.detailRef);
  const p = fetch(ent.detailRef)
    .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(d => {
      Object.assign(ent, d, { _detailLoaded: true });
      return ent;
    })
    .catch(() => {
      ent._detailLoaded = true;
      return ent;
    });
  _entityDetailInflight.set(ent.detailRef, p);
  return p;
}

function ensureEngineeringStack() {
  const es = DATA.engineeringStack;
  if (!es || Array.isArray(es.layers) || !es.dataRef) {
    return Promise.resolve(es || { totalClaims: 0, blogCount: 0, layers: [], multiLayerEntities: [], blogLatentEdges: {}, entityLatentEdges: [] });
  }
  if (_stackInflight) return _stackInflight;
  _stackInflight = fetch(es.dataRef)
    .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(d => {
      Object.assign(es, d);
      return es;
    })
    .catch(() => es);
  return _stackInflight;
}

// Pan & Zoom on SVG Viewport (Ctrl/Cmd + Wheel only, Pointer Events for Mouse & Touch)
const viewport = document.getElementById('svg-viewport');
const stage = document.getElementById('svg-stage');
let scale = 0.90, panX = 16, panY = 12, isDragging = false, startX = 0, startY = 0;
let activePointerId = null, pointerMoved = false;

function syncLegacyZoomReset() {
  const btn = document.getElementById('zoom-reset');
  if (!btn) return;
  const spotOn = document.getElementById('toggle-spotlight')?.textContent === '显示全部节点';
  const isDirty = Math.abs(scale - 0.90) > 0.001 || panX !== 16 || panY !== 12 || spotOn;
  btn.style.display = isDirty ? '' : 'none';
}

function applyTransform() {
  if (stage) stage.style.transform = `translate(${panX}px, ${panY}px) scale(${scale})`;
  syncLegacyZoomReset();
}
if (viewport && stage) {
  applyTransform();
  document.getElementById('toggle-spotlight')?.addEventListener('click', () => setTimeout(syncLegacyZoomReset, 0));
  stage.addEventListener('dblclick', () => setTimeout(syncLegacyZoomReset, 0));

  viewport.addEventListener('wheel', e => {
    if (!(e.ctrlKey || e.metaKey)) return; // Do not hijack normal two-finger page scroll
    e.preventDefault();
    const delta = e.deltaY < 0 ? 1.1 : 0.9;
    const rect = viewport.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const nextScale = Math.min(2.5, Math.max(0.45, scale * delta));
    panX = mx - (mx - panX) * (nextScale / scale);
    panY = my - (my - panY) * (nextScale / scale);
    scale = nextScale;
    applyTransform();
  }, { passive: false });

  viewport.addEventListener('pointerdown', e => {
    if (e.target.closest('.pele-node') || e.target.closest('button') || e.target.closest('a')) return;
    isDragging = true;
    pointerMoved = false;
    activePointerId = e.pointerId;
    startX = e.clientX - panX;
    startY = e.clientY - panY;
    viewport.classList.add('dragging');
    try { viewport.setPointerCapture(e.pointerId); } catch (_) {}
  });
  viewport.addEventListener('pointermove', e => {
    if (!isDragging || e.pointerId !== activePointerId) return;
    const nx = e.clientX - startX;
    const ny = e.clientY - startY;
    if (Math.abs(nx - panX) > 3 || Math.abs(ny - panY) > 3) pointerMoved = true;
    panX = nx;
    panY = ny;
    applyTransform();
  });
  function endPointerDrag(e) {
    if (!isDragging || (e && e.pointerId !== undefined && e.pointerId !== activePointerId)) return;
    isDragging = false;
    viewport.classList.remove('dragging');
    try { if (activePointerId !== null) viewport.releasePointerCapture(activePointerId); } catch (_) {}
    if (!pointerMoved && e && e.type === 'pointerup' && spotlightMode) {
      spotlightMode = false;
      if (spotBtn) spotBtn.textContent = '聚焦关联';
      applyNodeHighlight(currentSelectedId);
    }
    activePointerId = null;
  }
  viewport.addEventListener('pointerup', endPointerDrag);
  viewport.addEventListener('pointercancel', endPointerDrag);

  document.getElementById('zoom-reset')?.addEventListener('click', () => {
    scale = 0.90; panX = 16; panY = 12;
    spotlightMode = false;
    if (spotBtn) spotBtn.textContent = '聚焦关联';
    applyTransform();
    applyNodeHighlight(currentSelectedId);
  });
}

function normClientEntityKey(s) {
  return String(s || '').toLowerCase().split(/[（(:：·]/)[0].replace(/[^a-z0-9\u4e00-\u9fff]/g, '');
}

// Lookup helpers for Entities & Blogs
function findEntity(ref) {
  if (!ref) return null;
  let dec = ref;
  try { dec = decodeURIComponent(ref); } catch (e) {}
  const decBase = dec.replace(/^[^/]+\//, '').replace(/\.md$/, '');
  const decKey = normClientEntityKey(decBase);
  return DATA.allEntities.find(e =>
    e.id === ref ||
    e.id === dec ||
    e.file === dec ||
    e.file === decBase ||
    e.file === decBase + '.md' ||
    e.id.endsWith('/' + dec) ||
    e.id.endsWith('/' + decBase) ||
    e.id.endsWith('/' + dec + '.md') ||
    e.name === ref ||
    e.name === dec ||
    e.name === decBase ||
    (e.tearsheet && e.tearsheet.subslug === decBase) ||
    (decKey && normClientEntityKey(e.name) === decKey)
  );
}

function findBlog(ref) {
  if (!ref) return null;
  let dec = ref;
  try { dec = decodeURIComponent(ref); } catch (e) {}
  let decBase = dec.replace(/^.*\/blogs\//, '');
  if (decBase.includes('openai-future-of-the-firm')) {
    decBase = 'OpenAI最新文章：企业的未来（The Future of the Firm）.md';
  }
  return DATA.allBlogs.find(b =>
    b.id === ref ||
    b.rawFile === ref ||
    b.rawFile === dec ||
    b.rawFile === decBase ||
    b.title === ref ||
    b.title === dec ||
    b.title === decBase.replace(/\.md$/, '')
  );
}

const readerDialog = document.getElementById('reader-dialog');
(function initSectorReaderMobileToc() {
  const rdSidebar = document.getElementById('rd-sidebar');
  const rdTocList = document.getElementById('rd-toc-list');
  if (!rdSidebar || !rdTocList) return;
  const syncMask = () => {
    const more = (rdTocList.scrollHeight - rdTocList.scrollTop - rdTocList.clientHeight) > 4;
    rdTocList.classList.toggle('has-more-below', more);
  };
  rdTocList.addEventListener('scroll', syncMask, { passive: true });
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'reader-toc-toggle';
  btn.setAttribute('aria-expanded', 'false');
  btn.innerHTML = '<span>章节目录与关联</span><span class="reader-toc-caret" aria-hidden="true">▾</span>';
  btn.addEventListener('click', () => {
    const open = !rdSidebar.classList.contains('is-mobile-open');
    rdSidebar.classList.toggle('is-mobile-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) requestAnimationFrame(syncMask);
  });
  rdSidebar.insertBefore(btn, rdSidebar.firstChild);
  rdTocList.addEventListener('click', () => {
    if (window.innerWidth <= 760) {
      rdSidebar.classList.remove('is-mobile-open');
      btn.setAttribute('aria-expanded', 'false');
    }
  });
})();

function pickDefaultOrbitFocusEntity(blog, entities, networkEdges) {
  if (!Array.isArray(entities) || entities.length === 0) return null;
  const titleLower = String((blog && blog.title) || '').toLowerCase();
  const entIds = new Set(entities.map(e => e.id));
  const deg = new Map(entities.map(e => [e.id, 0]));
  for (const edge of (networkEdges || [])) {
    if (entIds.has(edge.from) && entIds.has(edge.to)) {
      deg.set(edge.from, (deg.get(edge.from) || 0) + 1);
      deg.set(edge.to, (deg.get(edge.to) || 0) + 1);
    }
  }
  const scored = entities.map((e, idx) => {
    const nm = String(e.name || '').toLowerCase().trim();
    const sn = String(e.shortName || '').toLowerCase().trim();
    const hitTitle = (nm && titleLower.includes(nm)) || (sn && sn.length >= 2 && titleLower.includes(sn)) ? 1 : 0;
    const edDeg = deg.get(e.id) || 0;
    const blogCnt = Array.isArray(e.blogFiles) ? e.blogFiles.length : 0;
    return { e, hitTitle, edDeg, blogCnt, idx };
  });
  scored.sort((a, b) =>
    (b.hitTitle - a.hitTitle) ||
    (b.edDeg - a.edDeg) ||
    (b.blogCnt - a.blogCnt) ||
    (a.idx - b.idx)
  );
  return scored[0].e;
}

function getSidebarOrbitSubgraphEdges(entities, networkEdges) {
  const entIds = new Set((entities || []).map(e => e.id));
  const seen = new Set();
  const out = [];
  for (const edge of (networkEdges || [])) {
    if (!edge || !entIds.has(edge.from) || !entIds.has(edge.to) || edge.from === edge.to) continue;
    const pair = edge.from < edge.to ? [edge.from, edge.to] : [edge.to, edge.from];
    const grp = edge.group || 'other';
    const key = `${pair[0]}|${pair[1]}|${grp}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(edge);
  }
  return out;
}

function orbitDotRadius(blogCount) {
  const n = Math.max(1, Number(blogCount) || 1);
  if (n <= 6) {
    return [4.2, 5.4, 6.4, 7.4, 8.1, 8.8][n - 1];
  }
  return Math.min(9.5, +(3.8 + Math.sqrt(n) * 2.0).toFixed(1));
}

function truncateOrbitLabel(name) {
  const s = String(name || '').trim();
  if (s.length <= 11) return s;
  return s.slice(0, 10) + '…';
}

function buildSidebarOntologyOrbitHtml(blog, entities, networkEdges, focusEntityId, blogLookup, expandAllBlogs = false) {
  if (!Array.isArray(entities) || entities.length === 0) return '';
  const entById = new Map(entities.map(e => [e.id, e]));
  const subEdges = getSidebarOrbitSubgraphEdges(entities, networkEdges);
  const focusEnt = (focusEntityId && entById.get(focusEntityId)) || pickDefaultOrbitFocusEntity(blog, entities, subEdges);
  if (!focusEnt) return '';
  const fId = focusEnt.id;

  const incidentByOther = new Map();
  for (const edge of subEdges) {
    const otherId = edge.from === fId ? edge.to : (edge.to === fId ? edge.from : '');
    if (!otherId) continue;
    if (!incidentByOther.has(otherId)) incidentByOther.set(otherId, []);
    incidentByOther.get(otherId).push(edge);
  }

  const others = entities
    .filter(e => e.id !== fId)
    .sort((a, b) => {
      const aHas = incidentByOther.has(a.id) ? 1 : 0;
      const bHas = incidentByOther.has(b.id) ? 1 : 0;
      if (bHas !== aHas) return bHas - aHas;
      const bc = (Array.isArray(b.blogFiles) ? b.blogFiles.length : 0) - (Array.isArray(a.blogFiles) ? a.blogFiles.length : 0);
      if (bc !== 0) return bc;
      return String(a.name || '').localeCompare(String(b.name || ''));
    });

  const orbitNodes = others.slice(0, 6);
  const overflowNodes = others.slice(6);

  const cx0 = 122;
  const cy0 = orbitNodes.length > 0 ? 94 : 44;
  const orbitR = 52;
  const startAngles = {
    1: [0],
    2: [180, 0],
    3: [-60, 60, 180],
    4: [-45, 45, 135, -135],
    5: [-90, -18, 54, 126, 198],
    6: [-60, 0, 60, 120, 180, 240],
  };
  const anglesDeg = startAngles[orbitNodes.length] || [];

  const edgePaint = grp => {
    if (grp === 'compete') return { stroke: '#8c5638', dash: '2.5,2.5', label: '竞争' };
    if (grp === 'invest') return { stroke: '#85632a', dash: '5,2.2,1.5,2.2', label: '投资' };
    if (grp === 'supply') return { stroke: 'var(--accent)', dash: '', label: '合作' };
    return { stroke: '#9da39e', dash: '1.5,2.5', label: '关联' };
  };

  const linesSvg = [];
  if (orbitNodes.length > 0) {
    linesSvg.push(`<circle cx="${cx0}" cy="${cy0}" r="${orbitR}" fill="none" stroke="var(--rule)" stroke-width="0.9" stroke-dasharray="2,3" />`);
  }

  const posMap = new Map();
  orbitNodes.forEach((ent, idx) => {
    const rad = (anglesDeg[idx] * Math.PI) / 180;
    const ox = cx0 + orbitR * Math.cos(rad);
    const oy = cy0 + orbitR * Math.sin(rad);
    posMap.set(ent.id, { ox, oy, deg: anglesDeg[idx] });
    const inc = incidentByOther.get(ent.id) || [];
    if (inc.length === 0) {
      linesSvg.push(`<line x1="${cx0}" y1="${cy0}" x2="${ox.toFixed(1)}" y2="${oy.toFixed(1)}" stroke="var(--rule-strong)" stroke-width="0.85" stroke-dasharray="1.5,3" opacity="0.65" />`);
    } else {
      const dx = ox - cx0;
      const dy = oy - cy0;
      const dist = Math.hypot(dx, dy) || 1;
      const nx = -dy / dist;
      const ny = dx / dist;
      inc.forEach((edge, k) => {
        const off = (k - (inc.length - 1) / 2) * 3.4;
        const paint = edgePaint(edge.group);
        const dashAttr = paint.dash ? ` stroke-dasharray="${paint.dash}"` : '';
        linesSvg.push(`<line x1="${(cx0 + nx * off).toFixed(1)}" y1="${(cy0 + ny * off).toFixed(1)}" x2="${(ox + nx * off).toFixed(1)}" y2="${(oy + ny * off).toFixed(1)}" stroke="${paint.stroke}" stroke-width="1.25"${dashAttr} opacity="0.84" />`);
      });
    }
  });

  const nodesSvg = [];
  const fCnt = Array.isArray(focusEnt.blogFiles) ? focusEnt.blogFiles.length : 1;
  const fR = Math.max(7.2, orbitDotRadius(fCnt));
  const fLabel = truncateOrbitLabel(focusEnt.shortName || focusEnt.name);
  nodesSvg.push(
    `<g class="onto-orbit-node is-focus" data-orbit-entity="${escHtml(fId)}">` +
    `<title>${escHtml(focusEnt.name)}（${fCnt} 篇关联导读）</title>` +
    `<circle cx="${cx0}" cy="${cy0}" r="${(fR + 5.5).toFixed(1)}" fill="none" stroke="var(--accent)" stroke-opacity="0.16" stroke-width="1" />` +
    `<circle cx="${cx0}" cy="${cy0}" r="${(fR + 2.6).toFixed(1)}" fill="none" stroke="var(--accent)" stroke-opacity="0.32" stroke-width="1" />` +
    `<circle cx="${cx0}" cy="${cy0}" r="${fR}" fill="var(--accent)" stroke="var(--paper)" stroke-width="1.5" />` +
    `<text x="${cx0}" y="${(cy0 + fR + 12).toFixed(1)}" text-anchor="middle" font-family="var(--font-sans)" font-size="10.8" font-weight="400" fill="var(--ink)" paint-order="stroke" stroke="var(--paper)" stroke-width="4" stroke-linejoin="round">${escHtml(fLabel)} <tspan font-family="var(--font-mono)" font-size="9" font-weight="400" fill="var(--muted)">${fCnt}</tspan></text>` +
    `</g>`
  );

  orbitNodes.forEach(ent => {
    const p = posMap.get(ent.id);
    const cnt = Array.isArray(ent.blogFiles) ? ent.blogFiles.length : 1;
    const r = orbitDotRadius(cnt);
    const hasEdge = incidentByOther.has(ent.id);
    const fill = hasEdge ? 'var(--highlight, var(--paper-alt))' : 'var(--paper)';
    const stroke = hasEdge ? 'var(--accent)' : 'var(--rule-strong)';
    const sw = hasEdge ? '1.45' : '1.1';
    const txtCol = hasEdge ? 'var(--ink)' : 'var(--muted)';
    const d = p.deg;
    let tx = p.ox;
    let ty = p.oy;
    let anchor = 'middle';
    const normDeg = ((d % 360) + 360) % 360;
    if (normDeg === 0) {
      tx = p.ox + r + 5; ty = p.oy + 3.5; anchor = 'start';
    } else if (normDeg === 180) {
      tx = p.ox - r - 5; ty = p.oy + 3.5; anchor = 'end';
    } else if (normDeg === 270) {
      tx = p.ox; ty = p.oy - r - 5; anchor = 'middle';
    } else if (normDeg === 90) {
      tx = p.ox; ty = p.oy + r + 12; anchor = 'middle';
    } else if (normDeg < 90 || normDeg > 270) {
      tx = p.ox + r + 4.5;
      ty = p.oy + (normDeg > 270 ? -2 : 7);
      anchor = 'start';
    } else {
      tx = p.ox - r - 4.5;
      ty = p.oy + (normDeg > 180 ? -2 : 7);
      anchor = 'end';
    }
    const shortLbl = truncateOrbitLabel(ent.shortName || ent.name);
    nodesSvg.push(
      `<g class="onto-orbit-node" data-orbit-entity="${escHtml(ent.id)}" tabindex="0" role="button" aria-label="切换至 ${escHtml(ent.name)}">` +
      `<title>${escHtml(ent.name)}（${cnt} 篇关联导读 · 点击切换）</title>` +
      `<circle cx="${p.ox.toFixed(1)}" cy="${p.oy.toFixed(1)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" />` +
      `<circle cx="${p.ox.toFixed(1)}" cy="${p.oy.toFixed(1)}" r="${Math.max(13, r + 5).toFixed(1)}" fill="transparent" />` +
      `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="${anchor}" font-family="var(--font-sans)" font-size="10" font-weight="400" fill="${txtCol}" paint-order="stroke" stroke="var(--paper)" stroke-width="3.5" stroke-linejoin="round">${escHtml(shortLbl)} <tspan font-family="var(--font-mono)" font-size="8.8" fill="var(--faint, var(--muted))">${cnt}</tspan></text>` +
      `</g>`
    );
  });

  const svgHeight = orbitNodes.length > 0 ? 198 : 82;
  const legendHtml = orbitNodes.length > 0
    ? `<g transform="translate(18,${svgHeight - 8})" font-family="var(--font-sans)" font-size="8.5" fill="var(--muted)">
        <line x1="0" y1="-3" x2="10" y2="-3" stroke="var(--accent)" stroke-width="1.3" />
        <text x="13" y="0">合作</text>
        <line x1="40" y1="-3" x2="50" y2="-3" stroke="#8c5638" stroke-width="1.3" stroke-dasharray="2.5,2.5" />
        <text x="53" y="0">竞争</text>
        <line x1="80" y1="-3" x2="90" y2="-3" stroke="#85632a" stroke-width="1.3" stroke-dasharray="5,2,1.5,2" />
        <text x="93" y="0">投资</text>
        <line x1="120" y1="-3" x2="130" y2="-3" stroke="var(--rule-strong)" stroke-width="1" stroke-dasharray="1.5,3" />
        <text x="133" y="0">同文共现</text>
      </g>`
    : '';

  const svgBlock = `<svg class="onto-orbit-svg" viewBox="-16 0 276 ${svgHeight}" width="100%" role="img" aria-label="本篇主体关系星盘">${linesSvg.join('')}${nodesSvg.join('')}${legendHtml}</svg>`;

  const overflowHtml = overflowNodes.length > 0
    ? `<div class="onto-overflow-row"><span class="onto-overflow-lbl">其余 ${overflowNodes.length} 个主体：</span>${overflowNodes.map(oe =>
        `<button type="button" class="onto-overflow-btn" data-orbit-entity="${escHtml(oe.id)}">${escHtml(oe.shortName || oe.name)}</button>`
      ).join('<span class="onto-dot-sep">·</span>')}</div>`
    : '';

  const relPhrases = [];
  const seenRel = new Set();
  for (const edge of subEdges) {
    const otherId = edge.from === fId ? edge.to : (edge.to === fId ? edge.from : '');
    if (!otherId) continue;
    const otherEnt = entById.get(otherId);
    const otherShort = (otherEnt && (otherEnt.shortName || otherEnt.name)) || otherId;
    const lbl = edgePaint(edge.group).label;
    const rKey = `${lbl}|${otherId}`;
    if (seenRel.has(rKey)) continue;
    seenRel.add(rKey);
    relPhrases.push(`<span class="onto-rel-phrase"><em>${escHtml(lbl)}</em> ${escHtml(truncateOrbitLabel(otherShort))}</span>`);
  }
  const relLineHtml = relPhrases.length > 0
    ? `<div class="onto-clean-rels">${relPhrases.join(' <span class="onto-dot-sep">·</span> ')}</div>`
    : '';

  const curRawFile = (blog && blog.rawFile) || '';
  const blogItems = (focusEnt.blogFiles || []).map(rf => {
    const matched = typeof blogLookup === 'function' ? blogLookup(rf) : null;
    return matched || {
      rawFile: rf,
      title: String(rf || '').replace(/\.md$/, ''),
      date: '',
      deepHash: '#blog=' + encodeURIComponent(rf || ''),
    };
  });
  blogItems.sort((a, b) => {
    const aCur = a.rawFile === curRawFile ? 1 : 0;
    const bCur = b.rawFile === curRawFile ? 1 : 0;
    if (bCur !== aCur) return bCur - aCur;
    return String(b.date || '').localeCompare(String(a.date || ''));
  });

  const maxShow = expandAllBlogs ? blogItems.length : 4;
  const visibleBlogs = blogItems.slice(0, maxShow);
  const hiddenCount = Math.max(0, blogItems.length - visibleBlogs.length);

  const listItemsHtml = visibleBlogs.map(item => {
    const isCur = item.rawFile === curRawFile;
    const curHtml = isCur ? '<span class="onto-cur-dot"></span><span class="onto-cur-txt">当前阅读</span>' : '';
    const openAttr = !isCur && item.rawFile ? ` data-open-blog="${escHtml(item.rawFile)}"` : '';
    const href = item.deepHash || ('#blog=' + encodeURIComponent(item.rawFile || ''));
    return `<li class="onto-blog-li${isCur ? ' is-cur' : ''}">` +
      `<a href="${escHtml(href)}" class="onto-blog-a"${openAttr} title="${escHtml(item.title || item.rawFile)}">` +
      `<div class="onto-blog-meta"><span>${escHtml(item.date || '日期未披露')}</span>${curHtml}</div>` +
      `<div class="onto-blog-title">${escHtml(item.title || item.rawFile)}</div>` +
      `</a></li>`;
  }).join('');

  const moreBtnHtml = hiddenCount > 0
    ? `<button type="button" class="onto-more-btn" data-onto-expand="${escHtml(fId)}">展开其余 ${hiddenCount} 篇 ▾</button>`
    : '';

  return `<div class="reader-side-title">本篇主体脉络 (${entities.length})</div>` +
    `<div class="onto-orbit-wrap">${svgBlock}${overflowHtml}` +
    `<div class="onto-detail-clean">` +
      `<div class="onto-clean-head">` +
        `<span class="onto-clean-name">${escHtml(focusEnt.name)}</span>` +
        `<a href="#entity=${encodeURIComponent(fId)}" class="onto-clean-link" data-open-entity="${escHtml(fId)}">档案 ↗</a>` +
      `</div>` +
      `${relLineHtml}` +
      `<ul class="onto-blog-ul">${listItemsHtml}</ul>` +
      `${moreBtnHtml}` +
    `</div></div>`;
}

function populateReaderSidebar(contentEl, linkedNodes, relatedEntities, lineagePeers = [], citePeers = [], opts = {}) {
  const tocSection = document.getElementById('rd-toc-section');
  const tocList = document.getElementById('rd-toc-list');
  const lineageSection = document.getElementById('rd-lineage-section');
  const ontoSection = document.getElementById('rd-onto-section');
  if (tocList && contentEl) {
    const selector = opts && opts.h2Only ? 'h2' : 'h2, h3';
    const headings = Array.from(contentEl.querySelectorAll(selector)).filter(
      h => !h.closest('.blog-lineage-block,.blog-upgrade-banner,.blog-latent-compare,details.audit-drawer')
    );
    const crossRefSec = contentEl.querySelector('#rd-crossref-section');
    if (headings.length > 0 || crossRefSec) {
      tocSection.style.display = 'block';
      const tocItems = headings.map((h, idx) => {
        const hid = 'sec-heading-' + idx;
        h.id = hid;
        const isH3 = h.tagName.toLowerCase() === 'h3';
        const fullLabel = (h.textContent || '').replace(/\s+/g, ' ').trim();
        const label = compressTocLabel(fullLabel, isH3);
        return `<li><a href="#${hid}" class="reader-toc-link ${isH3 ? 'toc-h3' : 'toc-h2'}" data-toc-target="${hid}" title="${escHtml(fullLabel)}">${escHtml(label)}</a></li>`;
      });
      if (crossRefSec) {
        const crCount = Number(crossRefSec.getAttribute('data-crossref-count') || '0');
        const latCount = Number(crossRefSec.getAttribute('data-latent-count') || '0');
        const tocLabel = latCount > 0
          ? `↓ 跨篇工程对照 (${crCount})`
          : `↓ 关联导读 (${crCount})`;
        tocItems.push(`<li><a href="#rd-crossref-section" class="reader-toc-link toc-h2 reader-toc-crossref" data-toc-target="rd-crossref-section">${escHtml(tocLabel)}</a></li>`);
      }
      tocList.innerHTML = tocItems.join('');
      tocList.querySelectorAll('[data-toc-target]').forEach(link => {
        link.addEventListener('click', ev => {
          ev.preventDefault();
          const targetEl = document.getElementById(link.getAttribute('data-toc-target'));
          if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });
    } else {
      tocSection.style.display = 'none';
      tocList.innerHTML = '';
    }
  }
  const useOrbit = Boolean(opts && opts.blog && Array.isArray(relatedEntities) && relatedEntities.length > 0);
  if (lineageSection) {
    if (useOrbit) {
      const blogRef = opts.blog;
      const networkEdges = (DATA.entityNetwork && DATA.entityNetwork.edges) || [];
      let activeFocusId = '';
      let expandBlogs = false;
      const renderOrbitIntoSidebar = () => {
        lineageSection.innerHTML = buildSidebarOntologyOrbitHtml(
          blogRef,
          relatedEntities,
          networkEdges,
          activeFocusId,
          typeof findBlog === 'function' ? findBlog : null,
          expandBlogs
        );
        lineageSection.style.display = 'block';
        lineageSection.querySelectorAll('[data-orbit-entity]').forEach(nodeEl => {
          const switchFocus = () => {
            const nextId = nodeEl.getAttribute('data-orbit-entity') || '';
            if (!nextId || nextId === activeFocusId) return;
            activeFocusId = nextId;
            expandBlogs = false;
            renderOrbitIntoSidebar();
          };
          nodeEl.addEventListener('click', switchFocus);
          nodeEl.addEventListener('keydown', ev => {
            if (ev.key === 'Enter' || ev.key === ' ') {
              ev.preventDefault();
              switchFocus();
            }
          });
        });
        const moreBtn = lineageSection.querySelector('[data-onto-expand]');
        if (moreBtn) {
          moreBtn.addEventListener('click', () => {
            expandBlogs = true;
            renderOrbitIntoSidebar();
          });
        }
      };
      const defaultEnt = pickDefaultOrbitFocusEntity(blogRef, relatedEntities, networkEdges);
      activeFocusId = defaultEnt ? defaultEnt.id : '';
      renderOrbitIntoSidebar();
    } else {
      const safeCites = Array.isArray(citePeers) ? citePeers : [];
      const safeLineage = Array.isArray(lineagePeers) ? lineagePeers : [];
      const sameSecCiteFiles = new Set(safeCites.filter(c => c.sameSector !== false).map(c => c.file));
      const filteredLineage = safeLineage.filter(item => item && item.peer && !sameSecCiteFiles.has(item.peer.rawFile));
      const citeLbl = { mutual: '⇄ 互引', backlink: '← 被引', forward: '引用 →' };
      const citeRows = safeCites.slice(0, 6).map(c => {
        const openAttr = c.sameSector !== false ? ` data-open-blog="${escHtml(c.file)}"` : '';
        const secMeta = c.sameSector === false && c.sector ? `<span>${escHtml(c.sector)}</span>` : '';
        return `<li><a class="rd-lineage-item" href="${escHtml(c.href)}"${openAttr} title="${escHtml(c.title)}">
          <div class="rd-lineage-item-top">
            <span class="rd-lineage-dot is-cite"></span>
            <span>${citeLbl[c.citeKind] || '互引'}</span>
            ${secMeta}
            <span>${escHtml(c.date || '')}</span>
          </div>
          <div class="rd-lineage-title">${escHtml(c.title)}</div>
        </a></li>`;
      }).join('');
      const totalSide = safeCites.length + filteredLineage.length;
      if (totalSide > 0) {
        const dirLbl = { after: '后续', same: '同期', before: '前置' };
        const linQuota = Math.max(0, 8 - Math.min(6, safeCites.length));
        const rows = filteredLineage.slice(0, linQuota).map(item => {
          const p = item.peer;
          return `<li><a class="rd-lineage-item" href="${escHtml(p.deepHash)}" data-open-blog="${escHtml(p.rawFile)}" title="${escHtml(p.title)}">
            <div class="rd-lineage-item-top">
              <span class="rd-lineage-dot is-${item.dir}"></span>
              <span>${dirLbl[item.dir] || '关联'}</span>
              <span>${escHtml(p.date || '')}</span>
            </div>
            <div class="rd-lineage-title">${escHtml(p.title)}</div>
          </a></li>`;
        }).join('');
        const headLabel = safeCites.length > 0 ? `互引与关联脉络 (${totalSide})` : `同主体 / 同话题脉络 (${totalSide})`;
        lineageSection.innerHTML = `<div class="reader-side-title">${headLabel}</div><ul class="rd-lineage-list">${citeRows}${rows}</ul>`;
        lineageSection.style.display = 'block';
      } else {
        lineageSection.innerHTML = '';
        lineageSection.style.display = 'none';
      }
    }
  }
  if (ontoSection) {
    const nodeChips = (linkedNodes || []).map(n =>
      `<button type="button" class="hub-pill" data-modal-jump-node="${escHtml(n.id)}" style="margin-right:8px;margin-bottom:5px;display:inline-block;text-align:left;">${n.isHub ? '中枢 ' : ''}${escHtml(n.id)} · ${escHtml(n.title)}</button>`
    ).join('');
    const relChips = useOrbit
      ? ''
      : (relatedEntities || []).slice(0, 14).map(r =>
          `<a href="#entity=${encodeURIComponent(r.id)}" class="text-btn" data-open-entity="${escHtml(r.id)}" style="color:var(--accent);border-bottom:1px dotted var(--rule-strong);padding:1px 0;margin-right:10px;margin-bottom:5px;display:inline-block;font-size:12px;"><span style="color:var(--ink);">${escHtml(r.catBadge)} · ${escHtml(r.name)}</span>${r.relLabel ? ` <span class="muted">(${escHtml(r.relLabel)})</span>` : ''}</a>`
        ).join('');
    let sideHtml = '';
    if (nodeChips) {
      sideHtml += `<div style="margin-bottom:14px;"><div class="reader-side-title">关联逻辑中枢</div><div>${nodeChips}</div></div>`;
    }
    if (relChips) {
      sideHtml += `<div><div class="reader-side-title">关联主体档案</div><div>${relChips}</div></div>`;
    }
    ontoSection.innerHTML = sideHtml;
    ontoSection.style.display = sideHtml ? 'block' : 'none';
    ontoSection.querySelectorAll('[data-modal-jump-node]').forEach(btn => {
      btn.addEventListener('click', () => {
        readerDialog.close();
        selectNode(btn.getAttribute('data-modal-jump-node'), true);
        document.getElementById('sec-map')?.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }
}

let _closingFromHistory = false;

function closeReaderFromRouter() {
  if (!readerDialog || !readerDialog.open) return;
  _closingFromHistory = true;
  readerDialog.close();
  _closingFromHistory = false;
}

function openFullPageReader(targetHash, updateHash) {
  document.body.style.overflow = 'hidden';
  if (!readerDialog.open) readerDialog.showModal();
  const backBtn = document.getElementById('rd-back-btn');
  if (backBtn && document.activeElement === backBtn && typeof backBtn.blur === 'function') backBtn.blur();
  if (typeof readerDialog.focus === 'function') {
    try { readerDialog.focus({ preventScroll: true }); } catch (_e) { readerDialog.focus(); }
  }
  readerDialog.scrollTop = 0;
  if (updateHash && window.location.hash !== targetHash) {
    if (window.history.state && window.history.state.readerOpen && (window.location.hash.startsWith('#blog=') || window.location.hash.startsWith('#entity='))) {
      history.replaceState({ readerOpen: true }, '', targetHash);
    } else {
      history.pushState({ readerOpen: true }, '', targetHash);
    }
  }
}

function renderEntityDisputesDrawer(sec1Md) {
  const trimmed = String(sec1Md || '').trim();
  if (!trimmed) return '';
  const qCount = (trimmed.match(/^###\s+💬/gm) || []).length;
  const gCount = (trimmed.match(/^-\s+\x60(?:not_disclosed|unavailable|pending_verification|unverified_claim|conflict)\x60/gm) || []).length;
  const parts = [];
  if (qCount) parts.push('追问 ' + qCount + ' 条');
  if (gCount) parts.push('缺口与争议 ' + gCount + ' 条');
  const suffix = parts.length ? '（' + parts.join(' · ') + '）' : '';
  return `<details class="fiveq-drawer audit-drawer entity-disputes-drawer"><summary>问题与待核查争议${suffix}</summary><div class="audit-drawer-body">${renderMdSnippet(trimmed)}</div></details>`;
}

let _orderedReaderBlogsCache = null;
function getOrderedReaderBlogs() {
  if (_orderedReaderBlogsCache) return _orderedReaderBlogsCache;
  _orderedReaderBlogsCache = [...(DATA.allBlogs || [])].sort((a, b) => {
    const da = (a.validDate ? a.rawDate : (a.addedDate || a.date || ''));
    const db = (b.validDate ? b.rawDate : (b.addedDate || b.date || ''));
    if (db !== da) return db.localeCompare(da);
    return String(b.addedSortKey || '').localeCompare(String(a.addedSortKey || ''));
  });
  return _orderedReaderBlogsCache;
}

function updateReaderSeqNav(curBlog) {
  const navEl = document.getElementById('rd-seq-nav');
  if (!navEl) return;
  if (!curBlog) {
    navEl.style.display = 'none';
    navEl.removeAttribute('data-cur-file');
    return;
  }
  const list = getOrderedReaderBlogs();
  const idx = list.findIndex(x => x.rawFile === curBlog.rawFile);
  if (idx < 0 || list.length <= 1) {
    navEl.style.display = 'none';
    return;
  }
  navEl.style.display = 'inline-flex';
  navEl.setAttribute('data-cur-file', curBlog.rawFile);
  const posEl = document.getElementById('rd-seq-pos');
  if (posEl) posEl.textContent = `${idx + 1}/${list.length}`;
  const prevBtn = document.getElementById('rd-prev-btn');
  const nextBtn = document.getElementById('rd-next-btn');
  if (prevBtn) prevBtn.disabled = idx <= 0;
  if (nextBtn) nextBtn.disabled = idx >= list.length - 1;
}

function stepReaderBlog(delta) {
  const navEl = document.getElementById('rd-seq-nav');
  const curFile = navEl ? navEl.getAttribute('data-cur-file') : '';
  if (!curFile) return;
  const list = getOrderedReaderBlogs();
  const idx = list.findIndex(x => x.rawFile === curFile);
  if (idx < 0) return;
  const target = list[idx + delta];
  if (target) openBlogModal(target.rawFile, true);
}

function enhanceReaderSemanticCallouts(contentEl) {
  if (!contentEl) return;
  const verdictRe = /^(?:==)?(?:核心观点|观点|核心定义|定义|核心判断|判断|核心结论|结论|本工作台判断|本工作台推断|本工作台核查)/;
  const boundaryRe = /^(?:==)?(?:核心实证与边界|实证与边界|披露与财务边界|证据与披露边界|证据边界|信息缺口|来源缺口|反方边界|关键边界|反方与风险|风险与证伪条件|已知缺口)/;
  contentEl.querySelectorAll('p, li').forEach(el => {
    if (el.closest('blockquote, table, details')) return;
    const txt = (el.textContent || '').trim();
    if (!txt) return;
    if (verdictRe.test(txt)) el.classList.add('rd-callout-verdict');
    else if (boundaryRe.test(txt)) el.classList.add('rd-callout-boundary');
  });
}

function openEntityModal(entityRef, updateHash = true) {
  const ent = findEntity(entityRef);
  if (!ent) return;
  const mySeq = ++readerLoadSeq;
  updateReaderSeqNav(null);
  const ts = ent.tearsheet || null;
  const hasOntoMeta = Boolean(ent.hasOntology || (ent.secOntology && ent.secOntology.trim()));
  const hasArticles = Boolean(ent.articleCount > 0 || hasOntoMeta || ent.hasSec1 || ent.hasHighlights || ent.hasSec2 || (ent.sec1 && ent.sec1.trim()) || (ent.secHighlights && ent.secHighlights.trim()) || (ent.sec2 && ent.sec2.trim()));
  const bcType = document.getElementById('rd-breadcrumb-type');
  if (bcType) bcType.textContent = (ts ? '主体档案与专题报告 · ' : '主体档案 · ') + ent.catBadge;
  const rdDatum = document.getElementById('rd-topbar-datum');
  if (rdDatum) rdDatum.textContent = ent.latestDate || DATA.latestDate || '';
  document.getElementById('rd-badge').textContent = ts
    ? ('主体档案 · ' + ent.catBadge + ' · ' + (ts.badge || '专题报告'))
    : ('主体档案 · ' + ent.catBadge);
  document.getElementById('rd-title').textContent = ent.name;

  const tsLink = document.getElementById('rd-tearsheet-link');
  if (tsLink) {
    if (ts) {
      tsLink.href = ts.href;
      tsLink.style.display = 'inline-block';
    } else {
      tsLink.removeAttribute('href');
      tsLink.style.display = 'none';
    }
  }

  const mdLink = document.getElementById('rd-md-link');
  if (mdLink) {
    if (ent.hasMdFile !== false) {
      mdLink.href = ent.relPath;
      mdLink.style.display = 'inline-block';
    } else {
      mdLink.removeAttribute('href');
      mdLink.style.display = 'none';
    }
  }

  const renderEntityMetaStrip = () => {
    const accHtml = (ent.accounts || []).map(a => `<a href="${escHtml(a.url)}" target="_blank" rel="noopener" class="reader-action-pill" style="margin-right:10px;margin-bottom:4px;display:inline-block;border-bottom:1px dotted var(--rule-strong);">${escHtml(a.platform)}（${escHtml(a.display)}）↗</a>`).join('');
    const cleanPos = String(ent.positioning || '').trim();
    const hasPos = Boolean(cleanPos && !/^[-—–]+$/.test(cleanPos));
    const metaStripEl = document.getElementById('rd-meta-strip');
    if (metaStripEl) {
      metaStripEl.innerHTML = `
        ${hasPos ? `<p class="muted" style="margin:4px 0 10px;font-size:14.5px;line-height:1.6;">${escHtml(cleanPos)}</p>` : ''}
        ${accHtml ? `<div style="margin-top:4px;">${accHtml}</div>` : ''}
      `;
    }
  };
  renderEntityMetaStrip();

  const renderEntityOntologyVizHtml = (rawMd) => {
    const cleanedMd = String(rawMd || '').replace(/\s*[（(](?:decision1_verified|rule_verified|human_certified|unverified)(?:\/verified|\/pending)?[)）]/g, '');
    const allEnts = DATA.allEntities || [];
    const byId = new Map(allEnts.map(e => [e.id, e]));
    const byName = new Map(allEnts.map(e => [String(e.name || '').toLowerCase(), e]));
    const truncViz = (s, n) => {
      const t = String(s || '').trim();
      return t.length > n ? t.slice(0, n - 1) + '…' : t;
    };
    const parsed = [];
    for (const rawLine of cleanedMd.split(/\r?\n/)) {
      const ln = rawLine.trim();
      if (!ln.startsWith('-')) continue;
      let body = ln.slice(1).trim();
      let dir = 'out';
      if (body.startsWith('←')) { dir = 'in'; body = body.slice(1).trim(); }
      else if (body.startsWith('→')) { dir = 'out'; body = body.slice(1).trim(); }
      const former = /\[已离任\/曾任\]|曾任/.test(body);
      body = body.replace(/\[已离任\/曾任\]/g, '').trim();
      const parts = body.split(/\s+·\s+/);
      const headRaw = (parts[0] || '').trim();
      let targetName = headRaw;
      let targetEnt = null;
      const linkM = headRaw.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkM) {
        targetName = linkM[1].trim();
        const rawHref = linkM[2].trim();
        let normId = rawHref;
        try { normId = decodeURIComponent(rawHref); } catch (_e) {}
        normId = normId.replace(/^\.\.\//, '').replace(/^\.\//, '');
        if (normId && !normId.includes('/') && ent.category) {
          const sameCat = `${ent.category}/${normId}`;
          if (byId.has(sameCat)) targetEnt = byId.get(sameCat);
        }
        if (!targetEnt && byId.has(normId)) targetEnt = byId.get(normId);
      }
      if (!targetEnt) targetEnt = byName.get(targetName.toLowerCase()) || null;
      const relType = (parts[1] || '').trim();
      const relDetail = parts.slice(2).join(' · ').trim();
      const fullRel = `${relType} ${relDetail}`;
      let group = 'partner';
      if (/竞争|竞品|competes/i.test(fullRel)) group = 'compete';
      else if (/投资|领投|参投|invest/i.test(fullRel)) group = 'invest';
      else if (/客户|供应|采购|代工|算力|使用|uses_artifact|supplies/i.test(fullRel)) group = 'supply';
      else if (/任职|隶属|创始人|负责人|一作|学者|教授|affiliated/i.test(fullRel)) group = 'lineage';
      const shortRole = relDetail && !/^research$/i.test(relDetail) ? relDetail : relType;
      parsed.push({
        dir,
        name: targetName,
        entityId: targetEnt ? targetEnt.id : '',
        category: targetEnt ? targetEnt.category : '',
        relType,
        relDetail,
        shortRole,
        former,
        group,
        caption: `${dir === 'in' ? '←' : '→'} ${targetName}${relType ? ' · ' + relType : ''}${relDetail ? ' · ' + relDetail : ''}${former ? '（曾任/离任）' : ''}`,
      });
    }
    if (!parsed.length) {
      return `<div class="ent-onto-list">${renderMdSnippet(cleanedMd)}</div>`;
    }

    const paintMap = {
      partner: { stroke: 'var(--accent)', label: '合作', dash: '' },
      lineage: { stroke: '#52605b', label: '隶属/团队', dash: '' },
      invest: { stroke: '#8a5a18', label: '投资', dash: '' },
      supply: { stroke: 'var(--ink-blue)', label: '供需/客户', dash: '' },
      compete: { stroke: '#9c4a39', label: '竞争', dash: '4,3' },
    };

    const byActive = (a, b) => Number(a.former) - Number(b.former);
    let leftList = parsed.filter(x => x.dir === 'in').sort(byActive);
    let rightList = parsed.filter(x => x.dir === 'out').sort(byActive);
    if ((!leftList.length || !rightList.length) && parsed.length >= 4) {
      const sorted = [...parsed].sort(byActive);
      const peopleSide = sorted.filter(x => x.category === 'people' || x.group === 'lineage');
      const orgSide = sorted.filter(x => !(x.category === 'people' || x.group === 'lineage'));
      if (peopleSide.length && orgSide.length) {
        leftList = peopleSide;
        rightList = orgSide;
      } else {
        const half = Math.ceil(sorted.length / 2);
        leftList = sorted.slice(0, half);
        rightList = sorted.slice(half);
      }
    }

    const visLeft = leftList.slice(0, 10);
    const visRight = rightList.slice(0, 10);
    const maxRows = Math.max(visLeft.length, visRight.length, 1);
    const rowH = 31;
    const svgW = 860;
    const svgH = Math.max(188, maxRows * rowH + 36);
    const cx = svgW * 0.5;
    const cy = svgH * 0.5;
    const pillW = Math.min(156, Math.max(108, ent.name.length * 9 + 34));
    const pillLeft = cx - pillW * 0.5;
    const pillRight = cx + pillW * 0.5;
    const leftX = 246;
    const rightX = 614;

    const edgesSvg = [];
    const nodesSvg = [];

    const drawWing = (list, side) => {
      const n = list.length;
      if (!n) return;
      const span = (n - 1) * rowH;
      const startY = cy - span * 0.5;
      list.forEach((item, idx) => {
        const ny = startY + idx * rowH;
        const nx = side === 'left' ? leftX : rightX;
        const sx = side === 'left' ? pillLeft : pillRight;
        const c1 = side === 'left' ? sx - 46 : sx + 46;
        const c2 = side === 'left' ? nx + 46 : nx - 46;
        const paint = paintMap[item.group] || paintMap.partner;
        const dash = item.former ? '3.5,3.5' : paint.dash;
        const dashAttr = dash ? ` stroke-dasharray="${dash}"` : '';
        const op = item.former ? '0.45' : '0.78';
        const eid = `ent-edge-${side}-${idx}`;
        edgesSvg.push(
          `<path class="ent-onto-edge" data-v-idx="${escHtml(eid)}" d="M ${sx.toFixed(1)} ${cy.toFixed(1)} C ${c1.toFixed(1)} ${cy.toFixed(1)}, ${c2.toFixed(1)} ${ny.toFixed(1)}, ${nx.toFixed(1)} ${ny.toFixed(1)}" stroke="${paint.stroke}" stroke-width="1.45" stroke-opacity="${op}"${dashAttr} />`
        );

        const isLink = Boolean(item.entityId);
        const anchor = side === 'left' ? 'end' : 'start';
        const tx = side === 'left' ? nx - 10 : nx + 10;
        const roleTxt = truncViz(item.shortRole, 14);
        const nameTxt = truncViz(item.name, roleTxt ? 15 : 22);
        const fillCol = item.former ? 'var(--paper)' : (isLink ? paint.stroke : 'var(--paper-alt)');
        const strokeCol = item.former ? 'var(--muted)' : paint.stroke;
        const linkAttrs = isLink
          ? `data-open-entity="${escHtml(item.entityId)}" tabindex="0" role="button" aria-label="打开 ${escHtml(item.name)} 档案"`
          : '';
        nodesSvg.push(
          `<g class="ent-onto-node${isLink ? ' is-link' : ''}" data-v-node="${escHtml(eid)}" data-v-cap="${escHtml(item.caption)}" ${linkAttrs}>` +
          `<title>${escHtml(item.caption)}${isLink ? '（点击查看主体档案）' : ''}</title>` +
          `<rect x="${side === 'left' ? 4 : nx - 8}" y="${(ny - 13).toFixed(1)}" width="${side === 'left' ? nx + 4 : svgW - nx + 4}" height="26" fill="transparent" />` +
          `<circle cx="${nx}" cy="${ny.toFixed(1)}" r="${isLink ? 5 : 4}" fill="${fillCol}" stroke="${strokeCol}" stroke-width="1.5"${item.former ? ' stroke-dasharray="2,1.5"' : ''} />` +
          `<text x="${tx}" y="${(ny + 4).toFixed(1)}" text-anchor="${anchor}" font-family="var(--font-sans)" font-size="11.5" fill="${item.former ? 'var(--muted)' : 'var(--ink)'}">` +
          `<tspan class="ent-onto-lbl">${escHtml(nameTxt)}</tspan>` +
          (roleTxt ? `<tspan font-family="var(--font-mono)" font-size="10" fill="var(--muted)"> · ${escHtml(roleTxt)}</tspan>` : '') +
          `</text></g>`
        );
      });
    };

    drawWing(visLeft, 'left');
    drawWing(visRight, 'right');

    const centerSvg =
      `<g>` +
      `<rect x="${pillLeft.toFixed(1)}" y="${(cy - 15).toFixed(1)}" width="${pillW.toFixed(1)}" height="30" rx="15" fill="var(--accent)" stroke="var(--paper)" stroke-width="1.5" />` +
      `<text x="${cx}" y="${(cy + 4.5).toFixed(1)}" text-anchor="middle" font-family="var(--font-sans)" font-size="12.5" fill="var(--paper)">${escHtml(truncViz(ent.name, 16))}</text>` +
      `</g>`;

    const presentGroups = ['partner', 'lineage', 'supply', 'invest', 'compete'].filter(g => parsed.some(p => p.group === g));
    const hasFormer = parsed.some(p => p.former);
    const legendHtml = presentGroups.map(g => {
      const p = paintMap[g];
      return `<span class="ent-onto-lg-item"><span class="ent-onto-lg-sw" style="background:${p.stroke};"></span>${escHtml(p.label)}</span>`;
    }).join('') + (hasFormer ? `<span class="ent-onto-lg-item"><span class="ent-onto-lg-sw is-dashed"></span>曾任/离任</span>` : '');

    const totalShown = visLeft.length + visRight.length;
    const listSummary = totalShown < parsed.length
      ? `查看完整关系文字清单（当前图示 ${totalShown} / 共 ${parsed.length} 条）`
      : `查看完整关系文字清单（${parsed.length} 条）`;

    return `
      <div class="ent-onto-viz">
        <div class="ent-onto-viz-head">
          <div class="ent-onto-legend">${legendHtml}</div>
        </div>
        <svg class="ent-onto-svg" viewBox="0 0 ${svgW} ${svgH}" role="img" aria-label="${escHtml(ent.name)} 关联实体关系网络图">${edgesSvg.join('')}${nodesSvg.join('')}${centerSvg}</svg>
      </div>
      <details class="ent-src-details"><summary>${listSummary}</summary><div class="ent-onto-list">${renderMdSnippet(cleanedMd)}</div></details>
    `;
  };

  const renderEntityArticlesTableHtml = (rawMd) => {
    const blocks = String(rawMd || '').split(/\n(?=###\s+)/).filter(b => b.trim());
    const rows = [];
    for (const blk of blocks) {
      const lines = blk.split(/\r?\n/);
      const hdr = (lines[0] || '').trim();
      if (!hdr.startsWith('###')) continue;
      const hdrRaw = hdr.replace(/^###\s+/, '').trim();
      let title = hdrRaw;
      let blogFile = '';
      const hm = hdrRaw.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (hm) {
        title = hm[1].trim();
        const urlPart = hm[2].trim();
        const bIdx = urlPart.lastIndexOf('blogs/');
        if (bIdx !== -1) {
          try { blogFile = decodeURIComponent(urlPart.slice(bIdx + 6)); } catch (_e) { blogFile = urlPart.slice(bIdx + 6); }
        }
      }
      const metaLine = lines.slice(1).find(l => /^\d{4}-\d{2}-\d{2}\s*·/.test(l.trim())) || '';
      const dateMatch = metaLine.match(/^(\d{4}-\d{2}-\d{2})/);
      const dateStr = dateMatch ? dateMatch[1] : '—';
      let sourceStr = '';
      const srcMatch = metaLine.match(/来源[:：]\s*(.+)$/);
      if (srcMatch) {
        sourceStr = srcMatch[1]
          .replace(/\s*·\s*状态[:：][^·\n]+/g, '')
          .replace(/\s*·\s*Original Technical Survey.*$/i, '')
          .trim();
      }
      const quoteLines = [];
      for (const l of lines.slice(1)) {
        const tl = l.trim();
        if (!tl.startsWith('>')) continue;
        let q = tl.slice(1).trim().replace(/^【[^】]{2,14}】\s*/, '').replace(/^导读(?:核心结论|要点)[:：]\s*/, '').replace(/^为什么重要[:：]\s*/, '');
        if (!q || /^说明[:：]/.test(q) || /^[-—]+$/.test(q) || /^—\s*(?:PDF|原文|批注)/i.test(q)) continue;
        quoteLines.push(q);
      }
      let summary = (quoteLines[0] || '').replace(/\\\[(\d+)\\\]/g, '[$1]');
      if (summary.length > 88) summary = summary.slice(0, 87).trimEnd() + '…';

      const extLinks = [];
      const seenUrls = new Set();
      let inSources = false;
      for (const l of lines.slice(1)) {
        const tl = l.trim();
        if (/^关联一手材料[:：]?$/.test(tl)) { inSources = true; continue; }
        if (!inSources || !tl.startsWith('-')) continue;
        const linkMatches = [...tl.matchAll(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g)];
        for (const lm of linkMatches) {
          const url = lm[2];
          if (seenUrls.has(url)) continue;
          if (/notebook\.google\.com|drive\.google\.com/i.test(url)) continue;
          seenUrls.add(url);
          let lbl = lm[1].trim();
          if (/arxiv\.org/i.test(url)) lbl = 'arXiv';
          else if (/sec\.gov/i.test(url)) lbl = 'SEC';
          else if (/github\.com/i.test(url)) lbl = 'GitHub';
          else if (lbl === '原站' || lbl.length > 8) lbl = '原站';
          extLinks.push({ label: lbl, url });
          if (extLinks.length >= 2) break;
        }
        if (extLinks.length >= 2) break;
      }
      rows.push({ title, blogFile, dateStr, sourceStr, summary, extLinks });
    }
    if (!rows.length) {
      const cleaned = String(rawMd || '')
        .replace(/\s*·\s*状态：有来源缺口/g, '')
        .replace(/\s*·\s*(?:固定)?版本\s*`?digest-material-[0-9a-f]+(?:@\d+)?`?/gi, '');
      return renderMdSnippet(cleaned);
    }

    const initialLimit = 10;
    const rowsHtml = rows.map((r, idx) => {
      const matchedBlog = r.blogFile ? findBlog(r.blogFile) : null;
      const ttlHtml = matchedBlog
        ? `<a href="#blog=${encodeURIComponent(matchedBlog.rawFile)}" data-open-blog="${escHtml(matchedBlog.rawFile)}">${escHtml(r.title)}</a>`
        : escHtml(r.title);
      const srcShort = r.sourceStr.length > 32 ? r.sourceStr.slice(0, 31) + '…' : (r.sourceStr || '—');
      const extHtml = r.extLinks.length
        ? r.extLinks.map(lk => `<a href="${escHtml(lk.url)}" target="_blank" rel="noopener">${escHtml(lk.label)} ↗</a>`).join('')
        : '—';
      const hiddenAttr = idx >= initialLimit ? ' class="ent-art-hidden" style="display:none;"' : '';
      return `<tr${hiddenAttr}>` +
        `<td class="ent-art-date">${escHtml(r.dateStr)}</td>` +
        `<td><div class="ent-art-ttl">${ttlHtml}</div>${r.summary ? `<div class="ent-art-sum">${escHtml(r.summary)}</div>` : ''}</td>` +
        `<td class="ent-art-src" title="${escHtml(r.sourceStr)}">${escHtml(srcShort)}</td>` +
        `<td class="ent-art-links">${extHtml}</td>` +
      `</tr>`;
    }).join('');
    const expandBtn = rows.length > initialLimit
      ? `<button type="button" class="ent-art-more-btn" data-ent-art-expand>展开其余 ${rows.length - initialLimit} 篇（共 ${rows.length} 篇）</button>`
      : '';
    return `<div class="ent-art-wrap"><div class="table-wrap"><table class="ent-art-table"><thead><tr><th>日期</th><th>文章与要点</th><th>来源</th><th>一手源</th></tr></thead><tbody>${rowsHtml}</tbody></table></div>${expandBtn}</div>`;
  };

  const wireEntityModalInteractions = (containerEl) => {
    if (!containerEl) return;
    const capEl = containerEl.querySelector('#ent-onto-caption');
    const defaultCap = capEl ? capEl.textContent : '';
    const allNodes = containerEl.querySelectorAll('.ent-onto-node');
    const allEdges = containerEl.querySelectorAll('.ent-onto-edge');
    allNodes.forEach(node => {
      const eid = node.getAttribute('data-v-node') || '';
      const cap = node.getAttribute('data-v-cap') || defaultCap;
      node.addEventListener('mouseenter', () => {
        if (capEl) capEl.textContent = cap;
        allNodes.forEach(n => n.classList.toggle('is-dim', n !== node));
        allEdges.forEach(ed => {
          const hit = ed.getAttribute('data-v-idx') === eid;
          ed.classList.toggle('is-lit', hit);
          ed.classList.toggle('is-dim', !hit);
        });
      });
      node.addEventListener('mouseleave', () => {
        if (capEl) capEl.textContent = defaultCap;
        allNodes.forEach(n => n.classList.remove('is-dim'));
        allEdges.forEach(ed => { ed.classList.remove('is-lit'); ed.classList.remove('is-dim'); });
      });
      node.addEventListener('keydown', ev => {
        if ((ev.key === 'Enter' || ev.key === ' ') && node.hasAttribute('data-open-entity')) {
          ev.preventDefault();
          openEntityModal(node.getAttribute('data-open-entity'), true);
        }
      });
    });
    const expBtn = containerEl.querySelector('[data-ent-art-expand]');
    if (expBtn) {
      expBtn.addEventListener('click', () => {
        containerEl.querySelectorAll('.ent-art-hidden').forEach(tr => { tr.style.display = ''; });
        expBtn.remove();
      });
    }
  };

  const pageGridEl = document.getElementById('rd-page-grid');
  const contentEl = document.getElementById('rd-content');

  const renderLoadedEntity = () => {
    renderEntityMetaStrip();
    const hasOntoSec = Boolean(ent.secOntology && ent.secOntology.trim());
    const hasHlSec = Boolean(ent.secHighlights && ent.secHighlights.trim());
    const hasSec2 = Boolean(ent.sec2 && ent.sec2.trim());
    let secNo = 1;
    const articlesHtml = `
      ${ent.curated ? renderMdSnippet(ent.curated) : ''}
      <div id="rd-ent-coverage"></div>
      ${hasOntoSec ? `<h2>${secNo++}. 关联实体网络（Verified Entity Ontology）</h2>${renderEntityOntologyVizHtml(ent.secOntology)}` : ''}
      ${hasHlSec ? `<h2>${secNo++}. 阅读笔记与原文 Highlight</h2>${renderMdSnippet(ent.secHighlights)}` : ''}
      ${hasSec2 ? `<h2>${secNo++}. 收录文章与一手材料</h2>${renderEntityArticlesTableHtml(ent.sec2)}` : ''}
      ${renderEntityDisputesDrawer(ent.sec1)}
    `;
    const mountModalCoverage = () => {
      let curModalLens = 'all';
      mountSharedEntityCoverage(
        document.getElementById('rd-ent-coverage'),
        ent.kindCounts,
        ent.name,
        () => curModalLens,
        nl => { curModalLens = nl; },
        () => mySeq === readerLoadSeq,
        { compactModal: true, currentSector: DATA.sector },
      );
    };

    if (ts) {
      pageGridEl?.classList.add('wide-tearsheet');
      contentEl.innerHTML = `
        <div class="entity-view-bar">
          <div class="entity-view-tabs">
            <button type="button" class="entity-view-tab active" data-ent-pane="tearsheet">专题报告${ts.date ? ' (' + escHtml(ts.date) + ')' : ''}</button>
            ${hasArticles ? `<button type="button" class="entity-view-tab" data-ent-pane="articles">收录文章与争议记录 (${ent.articleCount} 篇)</button>` : ''}
          </div>
          <a href="${escHtml(ts.href)}" target="_blank" rel="noopener" style="font-size:13px;color:var(--accent);">独立打开报告页 ↗</a>
        </div>
        <div id="ent-pane-tearsheet">
          <div style="background:transparent;border:0;border-bottom:1px solid var(--rule);padding:4px 0 12px;margin-bottom:14px;">
            <div style="font-family:var(--font-serif);font-size:16px;color:var(--ink);">${escHtml(ts.title)}</div>
            ${ts.summary ? `<div class="muted" style="font-size:13px;margin-top:4px;line-height:1.55;">${escHtml(ts.summary)}</div>` : ''}
          </div>
          <iframe src="${escHtml(ts.href)}" title="${escHtml(ts.title)}" style="width:100%;min-height:80vh;height:82vh;border:1px solid var(--rule-dark);border-radius:0;background:#faf7f0;display:block;"></iframe>
        </div>
        ${hasArticles ? `<div id="ent-pane-articles" style="display:none;">${articlesHtml}</div>` : ''}
      `;
      populateReaderSidebar(null, ent.linkedNodes || [], ent.relatedEntities || [], [], [], { h2Only: true });
      const tocSection = document.getElementById('rd-toc-section');
      if (tocSection) tocSection.style.display = 'none';

      contentEl.querySelectorAll('[data-ent-pane]').forEach(tabBtn => {
        tabBtn.addEventListener('click', () => {
          const mode = tabBtn.getAttribute('data-ent-pane');
          contentEl.querySelectorAll('[data-ent-pane]').forEach(b => b.classList.toggle('active', b === tabBtn));
          const tsPane = document.getElementById('ent-pane-tearsheet');
          const artPane = document.getElementById('ent-pane-articles');
          if (mode === 'tearsheet') {
            if (tsPane) tsPane.style.display = 'block';
            if (artPane) artPane.style.display = 'none';
            pageGridEl?.classList.add('wide-tearsheet');
            if (tocSection) tocSection.style.display = 'none';
          } else {
            if (tsPane) tsPane.style.display = 'none';
            if (artPane) artPane.style.display = 'block';
            pageGridEl?.classList.remove('wide-tearsheet');
            populateReaderSidebar(artPane, ent.linkedNodes || [], ent.relatedEntities || [], [], [], { h2Only: true });
          }
        });
      });
    } else {
      pageGridEl?.classList.remove('wide-tearsheet');
      contentEl.innerHTML = articlesHtml;
      mountModalCoverage();
      populateReaderSidebar(contentEl, ent.linkedNodes || [], ent.relatedEntities || [], [], [], { h2Only: true });
    }
      if (ts) {
        mountModalCoverage();
        wireEntityModalInteractions(document.getElementById('ent-pane-articles'));
      } else {
        wireEntityModalInteractions(contentEl);
      }
  };

  if (ent._detailLoaded || typeof ent.sec1 === 'string' || typeof ent.sec2 === 'string' || typeof ent.curated === 'string') {
    renderLoadedEntity();
  } else {
    pageGridEl?.classList.remove('wide-tearsheet');
    contentEl.innerHTML = '<p class="muted" style="padding:20px 0;">加载主体档案…</p>';
    populateReaderSidebar(null, ent.linkedNodes || [], ent.relatedEntities || []);
    ensureEntityDetail(ent).then(() => {
      if (mySeq === readerLoadSeq) renderLoadedEntity();
    });
  }
  openFullPageReader('#entity=' + encodeURIComponent(ent.id), updateHash);
}

function findBlogEntities(b) {
  if (!b) return [];
  return (DATA.allEntities || []).filter(e => (e.blogFiles || []).includes(b.rawFile));
}

function findUpgradedTearsheetsForBlog(b) {
  const ents = findBlogEntities(b);
  const seenHref = new Set();
  const items = [];
  for (const e of ents) {
    if (!e.tearsheet || !e.tearsheet.href || seenHref.has(e.tearsheet.href)) continue;
    seenHref.add(e.tearsheet.href);
    items.push({
      entityId: e.id,
      entityName: e.name,
      href: e.tearsheet.href,
      title: e.tearsheet.title || e.name,
      date: e.tearsheet.date || '',
      takeaway: e.tearsheet.takeaway || e.tearsheet.summary || '',
      relatedTearsheets: Array.isArray(e.tearsheet.relatedTearsheets) ? e.tearsheet.relatedTearsheets : [],
    });
  }
  return items;
}

function renderBlogUpgradeBanner(b, upgradeItems) {
  if (!upgradeItems || !upgradeItems.length) return '';
  return upgradeItems.map(item => {
    const seenRel = new Set([item.href]);
    const peers = (item.relatedTearsheets || []).filter(r => {
      if (!r || !r.href || seenRel.has(r.href)) return false;
      seenRel.add(r.href);
      return true;
    }).map(r =>
      `<a class="blog-upgrade-peer" href="${escHtml(r.href)}" target="_blank" rel="noopener">${escHtml(r.label || r.sector || '关联深度研究')} ↗</a>`
    ).join('');
    return `<section class="blog-upgrade-banner" aria-label="主体已升格深度研究">
      <div class="blog-upgrade-head">
        <span class="blog-upgrade-kicker">已升格为 /w 深度研究 · ${escHtml(item.entityName)}</span>
        ${item.date ? `<span class="blog-lineage-date">最近整合 ${escHtml(item.date)}</span>` : ''}
      </div>
      <div class="blog-upgrade-title">${escHtml(item.title)}</div>
      ${item.takeaway ? `<p class="blog-upgrade-takeaway">${escHtml(item.takeaway)}</p>` : ''}
      <div class="blog-upgrade-links">
        <a class="blog-upgrade-btn" href="${escHtml(item.href)}" target="_blank" rel="noopener">打开 ${escHtml(item.entityName)} /w 深度报告 ↗</a>
        ${peers}
      </div>
    </section>`;
  }).join('');
}

function findOverlapLineageBlogs(b) {
  const ents = findBlogEntities(b);
  const broadCutoff = Math.max(10, Math.ceil((DATA.allBlogs || []).length * 0.30));
  const curDate = String(b.rawDate || b.addedDate || b.date || '');
  const byFile = new Map();
  const ensureRec = rawFile => {
    const peer = findBlog(rawFile);
    if (!peer || peer.rawFile === b.rawFile) return null;
    let rec = byFile.get(rawFile);
    if (!rec) {
      const peerDate = String(peer.rawDate || peer.addedDate || peer.date || '');
      const dir = peerDate > curDate ? 'after' : (peerDate < curDate ? 'before' : 'same');
      rec = { peer, peerDate, dir, score: 0, specificCount: 0, entities: [], topicScore: 0, sharedTopic: '', matchKind: 'topic' };
      byFile.set(rawFile, rec);
    }
    return rec;
  };
  for (const e of ents) {
    const linked = e.blogFiles || [];
    const entCount = linked.length;
    if (entCount < 2) continue;
    const isBroad = entCount > broadCutoff;
    const weight = isBroad ? (0.05 / Math.max(1, entCount - 1)) : (1 / Math.max(1, entCount - 1));
    for (const rawFile of linked) {
      const rec = ensureRec(rawFile);
      if (!rec) continue;
      rec.score += weight;
      if (!isBroad) rec.specificCount += 1;
      if (!rec.entities.some(x => x.id === e.id)) rec.entities.push(e);
    }
  }
  const hasSpecificEntity = [...byFile.values()].some(x => x.specificCount > 0);
  if (hasSpecificEntity) {
    for (const [k, v] of byFile.entries()) {
      if (v.specificCount === 0) byFile.delete(k);
    }
  }
  for (const tp of (b.topicOverlapPeers || [])) {
    if (!tp || !tp.file) continue;
    const rec = ensureRec(tp.file);
    if (!rec) continue;
    rec.topicScore = Number(tp.score || 0);
    rec.sharedTopic = String(tp.topic || '');
  }
  const list = [...byFile.values()];
  if (!list.length) return [];
  for (const rec of list) {
    const hasEnt = rec.entities.length > 0;
    const hasTopic = rec.topicScore > 0;
    rec.matchKind = (hasEnt && hasTopic) ? 'both' : (hasEnt ? 'entity' : 'topic');
  }
  const dirRank = { after: 0, same: 1, before: 2 };
  const kindRank = { both: 0, entity: 1, topic: 2 };
  list.sort((a, c) => {
    const dr = dirRank[a.dir] - dirRank[c.dir];
    if (dr !== 0) return dr;
    const kr = kindRank[a.matchKind] - kindRank[c.matchKind];
    if (kr !== 0) return kr;
    if (a.matchKind === 'topic') {
      if (c.topicScore !== a.topicScore) return c.topicScore - a.topicScore;
    }
    if (a.dir === 'after' && a.peerDate !== c.peerDate) return a.peerDate.localeCompare(c.peerDate);
    if (a.dir === 'before' && a.peerDate !== c.peerDate) return c.peerDate.localeCompare(a.peerDate);
    const combC = c.score + (c.topicScore * 2);
    const combA = a.score + (a.topicScore * 2);
    if (combC !== combA) return combC - combA;
    return c.peerDate.localeCompare(a.peerDate);
  });
  return list.slice(0, 12);
}

const findSameEntityOverlapBlogs = findOverlapLineageBlogs;

function buildBlogCrossRefModel(b, precomputedPeers, precomputedLatent) {
  const peers = Array.isArray(precomputedPeers) ? precomputedPeers : findOverlapLineageBlogs(b);
  const vectorizedPeers = Array.isArray(b && b.vectorizedPeers) ? b.vectorizedPeers : [];
  const latentEdges = Array.isArray(precomputedLatent)
    ? precomputedLatent
    : ((DATA.engineeringStack && DATA.engineeringStack.blogLatentEdges && DATA.engineeringStack.blogLatentEdges[b.rawFile]) || []);
  const citeByKey = new Map();
  const addCiteEntry = (link, dirType) => {
    if (!link || !link.file) return;
    const sameSector = link.sameSector !== false;
    const key = sameSector ? link.file : `${link.sector || ''}::${link.file}`;
    let rec = citeByKey.get(key);
    if (!rec) {
      rec = {
        file: link.file,
        sector: link.sector || '',
        title: link.title || link.file,
        date: link.date || '',
        sameSector,
        href: link.href || ('#blog=' + encodeURIComponent(link.file)),
        anchor: link.anchor || '',
        hasForward: false,
        hasBacklink: false,
      };
      citeByKey.set(key, rec);
    }
    if (dirType === 'forward') rec.hasForward = true;
    if (dirType === 'backlink') rec.hasBacklink = true;
    if (!rec.anchor && link.anchor) rec.anchor = link.anchor;
  };
  for (const bl of ((b && b.backlinks) || [])) addCiteEntry(bl, 'backlink');
  for (const fl of ((b && b.forwardLinks) || [])) addCiteEntry(fl, 'forward');
  const citePeers = [...citeByKey.values()].map(rec => ({
    ...rec,
    citeKind: (rec.hasForward && rec.hasBacklink) ? 'mutual' : (rec.hasBacklink ? 'backlink' : 'forward'),
  }));
  const byFile = new Map();
  for (const cp of citePeers) {
    const key = cp.sameSector ? cp.file : `${cp.sector}::${cp.file}`;
    const matched = cp.sameSector && typeof findBlog === 'function' ? findBlog(cp.file) : null;
    byFile.set(key, {
      peer: matched || {
        rawFile: cp.file,
        title: cp.title,
        deepHash: cp.href,
        date: cp.date,
        summary: '',
      },
      dir: null,
      entities: [],
      sharedTopic: '',
      topicScore: 0,
      latentEdges: [],
      vectorEdge: null,
      lineageOrder: 998,
      sameSector: cp.sameSector,
      peerSector: cp.sector,
      peerHref: cp.href,
      hasForward: cp.hasForward,
      hasBacklink: cp.hasBacklink,
      citeKind: cp.citeKind,
      citeAnchor: cp.anchor || '',
    });
  }
  for (const ve of vectorizedPeers) {
    const rf = (ve && ve.peerFile) || '';
    if (!rf) continue;
    const sameSec = ve.sameSector !== false && (!ve.peerSector || ve.peerSector === DATA.sector);
    const key = sameSec ? rf : `${ve.peerSector || ''}::${rf}`;
    const matched = sameSec && typeof findBlog === 'function' ? findBlog(rf) : null;
    let rec = byFile.get(key);
    if (!rec) {
      rec = {
        peer: matched || {
          rawFile: rf,
          title: ve.peerTitle || rf,
          deepHash: ve.peerHref || ('#blog=' + encodeURIComponent(rf)),
          date: ve.peerDate || '',
          summary: '',
        },
        dir: null,
        entities: [],
        sharedTopic: '',
        topicScore: 0,
        latentEdges: [],
        vectorEdge: ve,
        lineageOrder: byFile.size,
        sameSector: sameSec,
        peerSector: ve.peerSector || '',
        peerHref: ve.peerHref || ('#blog=' + encodeURIComponent(rf)),
        hasForward: false,
        hasBacklink: false,
        citeKind: '',
        citeAnchor: '',
      };
      byFile.set(key, rec);
    } else if (!rec.vectorEdge) {
      rec.vectorEdge = ve;
    }
  }
  for (const p of peers) {
    const rf = (p && p.peer && p.peer.rawFile) || '';
    if (!rf) continue;
    const prev = byFile.get(rf);
    if (prev) {
      prev.peer = p.peer;
      prev.dir = p.dir || null;
      prev.entities = Array.isArray(p.entities) ? p.entities : [];
      prev.sharedTopic = p.sharedTopic || '';
      prev.topicScore = Number(p.topicScore) || 0;
      prev.lineageOrder = Math.min(prev.lineageOrder, byFile.size);
    } else {
      byFile.set(rf, {
        peer: p.peer,
        dir: p.dir || null,
        entities: Array.isArray(p.entities) ? p.entities : [],
        sharedTopic: p.sharedTopic || '',
        topicScore: Number(p.topicScore) || 0,
        latentEdges: [],
        vectorEdge: null,
        lineageOrder: byFile.size,
        sameSector: true,
        peerSector: '',
        peerHref: (p.peer && p.peer.deepHash) || ('#blog=' + encodeURIComponent(rf)),
        hasForward: false,
        hasBacklink: false,
        citeKind: '',
        citeAnchor: '',
      });
    }
  }
  for (const e of latentEdges) {
    const rf = (e && e.peerFile) || '';
    if (!rf) continue;
    let rec = byFile.get(rf);
    if (!rec) {
      const matched = typeof findBlog === 'function' ? findBlog(rf) : null;
      rec = {
        peer: matched || {
          rawFile: rf,
          title: e.peerTitle || rf,
          deepHash: e.peerDeepHash || ('#blog=' + encodeURIComponent(rf)),
          date: '',
          summary: '',
        },
        dir: null,
        entities: [],
        sharedTopic: '',
        topicScore: 0,
        latentEdges: [],
        vectorEdge: null,
        lineageOrder: 999,
        sameSector: true,
        peerSector: '',
        peerHref: e.peerDeepHash || ('#blog=' + encodeURIComponent(rf)),
        hasForward: false,
        hasBacklink: false,
        citeKind: '',
        citeAnchor: '',
      };
      byFile.set(rf, rec);
    }
    rec.latentEdges.push(e);
  }
  const rows = [...byFile.values()];
  const citeRank = { mutual: 3, backlink: 2, forward: 1, '': 0 };
  rows.sort((a, c) => {
    const cr = (citeRank[c.citeKind] || 0) - (citeRank[a.citeKind] || 0);
    if (cr !== 0) return cr;
    const aHasVec = a.vectorEdge ? 1 : 0;
    const cHasVec = c.vectorEdge ? 1 : 0;
    if (cHasVec !== aHasVec) return cHasVec - aHasVec;
    if (aHasVec && cHasVec) {
      const scDiff = Number(c.vectorEdge.score || 0) - Number(a.vectorEdge.score || 0);
      if (scDiff !== 0) return scDiff;
    }
    const aHasLat = a.latentEdges.length > 0 ? 1 : 0;
    const cHasLat = c.latentEdges.length > 0 ? 1 : 0;
    if (cHasLat !== aHasLat) return cHasLat - aHasLat;
    if (aHasLat) {
      const aHasLin = (a.dir || a.entities.length || a.topicScore > 0) ? 1 : 0;
      const cHasLin = (c.dir || c.entities.length || c.topicScore > 0) ? 1 : 0;
      if (cHasLin !== aHasLin) return cHasLin - aHasLin;
      const aCon = a.latentEdges.filter(x => x.kind === 'contrasts_with').length;
      const cCon = c.latentEdges.filter(x => x.kind === 'contrasts_with').length;
      if (cCon !== aCon) return cCon - aCon;
      if (c.latentEdges.length !== a.latentEdges.length) return c.latentEdges.length - a.latentEdges.length;
      const dCmp = String((c.peer && c.peer.date) || '').localeCompare(String((a.peer && a.peer.date) || ''));
      if (dCmp !== 0) return dCmp;
    }
    return a.lineageOrder - c.lineageOrder;
  });

  const sharedNames = new Set();
  let topicOnlyCount = 0;
  let fwdCnt = 0;
  let bwdCnt = 0;
  let contrastCnt = 0;
  let vectorCnt = 0;
  for (const r of rows) {
    for (const e of r.entities) sharedNames.add(e.name);
    if (r.topicScore > 0) topicOnlyCount += 1;
    if (r.hasForward) fwdCnt += 1;
    if (r.hasBacklink) bwdCnt += 1;
    if (r.vectorEdge) vectorCnt += 1;
  }
  for (const le of latentEdges) {
    if (le && le.kind === 'contrasts_with') contrastCnt += 1;
  }
  const highSignal = rows.filter(r => Boolean(r.citeKind) || Boolean(r.vectorEdge) || r.latentEdges.length > 0);
  const visibleCount = highSignal.length > 0
    ? Math.min(4, highSignal.length)
    : Math.min(2, rows.length);
  return {
    rows,
    latentEdges,
    sharedNames,
    topicOnlyCount,
    fwdCnt,
    bwdCnt,
    contrastCnt,
    vectorCnt,
    highSignalCount: highSignal.length,
    visibleCount,
  };
}

function renderBlogCrossRefJumpStrip(b, precomputedPeers, precomputedLatent) {
  const model = buildBlogCrossRefModel(b, precomputedPeers, precomputedLatent);
  if (!model.rows.length) return '';
  const parts = [];
  if (model.fwdCnt + model.bwdCnt > 0) parts.push(`显式互引 ${model.fwdCnt + model.bwdCnt}`);
  if (model.latentEdges.length > 0) {
    const diffNote = model.contrastCnt > 0 ? `（含 ${model.contrastCnt} 条路线分歧）` : '';
    parts.push(`工程对照 ${model.latentEdges.length} 条${diffNote}`);
  }
  if (model.sharedNames.size > 0) parts.push(`重合主体 ${model.sharedNames.size} 个`);
  parts.push(`关联导读 ${model.rows.length} 篇`);
  return `<div class="crossref-jump-strip">` +
    `<span>${escHtml(parts.join(' · '))}</span>` +
    `<button type="button" class="crossref-jump-btn" data-jump-crossref>文末直达 ↓</button>` +
    `</div>`;
}

function renderBlogCrossRefBlock(b, precomputedPeers, precomputedLatent) {
  const model = buildBlogCrossRefModel(b, precomputedPeers, precomputedLatent);
  const { rows, latentEdges, sharedNames, topicOnlyCount, fwdCnt, bwdCnt, visibleCount } = model;
  if (!rows.length) return '';

  const dirMeta = {
    after: { cls: 'is-after', label: '后续进展' },
    same: { cls: 'is-same', label: '同期关联' },
    before: { cls: 'is-before', label: '前置脉络' },
  };
  const citeMeta = {
    mutual: { cls: 'is-mutual', label: '⇄ 互引' },
    backlink: { cls: 'is-backlink', label: '← 被引用' },
    forward: { cls: 'is-forward', label: '引用 →' },
  };
  const renderRow = item => {
    const p = item.peer || {};
    const dm = item.dir ? (dirMeta[item.dir] || dirMeta.same) : null;
    const dirSpan = dm ? `<span class="blog-lineage-dir ${dm.cls}">${dm.label}</span>` : '';
    const cm = item.citeKind ? citeMeta[item.citeKind] : null;
    const citeSpan = cm ? `<span class="blog-cite-badge ${cm.cls}">${cm.label}</span>` : '';
    const sectorSpan = (!item.sameSector && item.peerSector)
      ? `<span class="blog-cite-sector">${escHtml(item.peerSector)}</span>`
      : '';
    const dateSpan = p.date ? `<span class="blog-lineage-date">${escHtml(p.date)}</span>` : '';
    const uniqueLatent = [];
    const seenLat = new Set();
    for (const e of item.latentEdges) {
      const latKey = `${e.layerId || ''}|${e.peerSystem || ''}|${e.peerMechanism || ''}`;
      if (seenLat.has(latKey)) continue;
      seenLat.add(latKey);
      uniqueLatent.push(e);
    }
    const kinds = new Set(uniqueLatent.map(x => x.kind));
    const mixedCrossLayerKinds = kinds.size > 1;
    const latBadges = [];
    if (uniqueLatent.length > 0 && !mixedCrossLayerKinds) {
      if (kinds.has('contrasts_with')) latBadges.push('<span class="blog-latent-badge is-contrast">路线分歧</span>');
      if (kinds.has('converges_on')) latBadges.push('<span class="blog-latent-badge is-converge">同向收敛</span>');
      const firstLayer = uniqueLatent.find(x => x.layerLabel)?.layerLabel || '';
      if (firstLayer) latBadges.push(`<span class="blog-latent-layer">${escHtml(firstLayer)}</span>`);
    }
    const entTags = item.entities.slice(0, 3).map(e =>
      `<a class="blog-lineage-ent" href="${escHtml(e.deepHash)}" data-open-entity="${escHtml(e.id)}">${escHtml(e.name)}</a>`
    ).join('');
    const topicTag = (item.topicScore > 0 && item.sharedTopic)
      ? `<span class="blog-lineage-topic">同话题 · ${escHtml(item.sharedTopic)}</span>`
      : '';
    const ve = item.vectorEdge || null;
    const vecClsMap = {
      prerequisite_problem: 'is-prereq',
      next_bottleneck: 'is-next',
      competing_route: 'is-collision',
      empirical_collision: 'is-collision',
      industrial_deployment: 'is-deploy',
    };
    const vecLabelMap = {
      prerequisite_problem: 'V-1 · 垫脚先修',
      next_bottleneck: 'V+1 · 进阶深潜',
      competing_route: '⇄ 同题对撞',
      empirical_collision: '⇄ 同题对撞',
      industrial_deployment: '⇢ 商业与订单验证',
    };
    const vecSpan = ve
      ? `<span class="blog-vector-badge ${vecClsMap[ve.vectorKind] || ''}">${escHtml(ve.badge || vecLabelMap[ve.vectorKind] || ve.vectorKind)}</span>` +
        (ve.peerVGrade ? `<span class="blog-vgrade-pill">${escHtml(ve.peerVGrade)}</span>` : '')
      : '';
    let detailHtml = '';
    if (ve && ve.vectorDelta) {
      detailHtml = `<div class="blog-vector-delta">${escHtml(ve.vectorDelta)}</div>`;
    } else if (uniqueLatent.length > 0) {
      const latItems = uniqueLatent.slice(0, 2).map(e => {
        const metricBit = e.peerMetric ? ' · ' + escHtml(e.peerMetric) : '';
        const itemBadge = mixedCrossLayerKinds
          ? `<span class="blog-latent-badge ${e.kind === 'converges_on' ? 'is-converge' : 'is-contrast'}">${e.kind === 'converges_on' ? '同向收敛' : '路线分歧'}</span>${e.layerLabel ? `<span class="blog-latent-layer">${escHtml(e.layerLabel)}</span>` : ''}`
          : '';
        return `<div class="blog-crossref-latent-item">${itemBadge}<span class="blog-crossref-sys">${escHtml(e.peerSystem || '')}${e.peerPattern ? ' · ' + escHtml(e.peerPattern) : ''}</span><span class="blog-crossref-mech">${escHtml(e.peerMechanism || '')}${metricBit}</span></div>`;
      }).join('');
      detailHtml = `<div class="blog-crossref-latent-list">${latItems}</div>`;
    } else if (item.citeAnchor || p.summary) {
      const text = item.citeAnchor && p.summary
        ? `引用语境：${item.citeAnchor} · ${p.summary}`
        : (item.citeAnchor ? `引用语境：${item.citeAnchor}` : p.summary);
      detailHtml = `<div class="blog-lineage-sum">${escHtml(text)}</div>`;
    }
    const href = item.peerHref || p.deepHash || ('#blog=' + encodeURIComponent(p.rawFile || ''));
    const openBlogAttr = item.sameSector !== false ? ` data-open-blog="${escHtml(p.rawFile || '')}"` : '';
    const primaryTag = citeSpan || vecSpan || latBadges[0] || sectorSpan || topicTag;
    return `<div class="blog-lineage-row${ve ? ' has-vector' : ''}${uniqueLatent.length ? ' has-latent' : ''}${item.citeKind ? ' has-cite' : ''}">
      <div class="blog-lineage-top">
        ${dateSpan}
        ${primaryTag}
        ${(ve && sectorSpan) ? sectorSpan : ''}
        <a class="blog-lineage-title" href="${escHtml(href)}"${openBlogAttr}>${escHtml(p.title || p.rawFile || '')}</a>
      </div>
      ${detailHtml}
    </div>`;
  };
  const visible = rows.slice(0, visibleCount).map(renderRow).join('');
  const restRows = rows.slice(visibleCount);
  const extra = restRows.length > 0
    ? `<details class="blog-lineage-more"><summary>展开其余 ${restRows.length} 篇关联导读（含同主体 / 同话题）</summary><div class="blog-lineage-list" style="margin-top:7px;">${restRows.map(renderRow).join('')}</div></details>`
    : '';
  return `<section class="blog-lineage-block blog-crossref-block" id="rd-crossref-section" data-crossref-count="${rows.length}" data-latent-count="${latentEdges.length}" aria-label="同主体脉络与工程对照">
    <div class="blog-lineage-head">
      <h3>互引网络、同主体脉络与工程对照（${rows.length} 篇关联导读）</h3>
    </div>
    <div class="blog-lineage-list">${visible}</div>
    ${extra}
  </section>`;
}

function blogFeedbackKey(b) {
  if (!b) return '';
  return b.rawSha ? ('item:' + b.rawSha) : ('blog:' + (DATA.sector || '') + '/' + (b.rawFile || ''));
}

function isBlogFeedbackSkipped(b) {
  const fb = window.RWCommon && window.RWCommon.Feedback;
  if (!fb) return false;
  return fb.getVerdict(blogFeedbackKey(b)) === 'skip';
}

function renderBlogFeedbackHostHtml(b, compact = true) {
  const key = blogFeedbackKey(b);
  if (!key) return '';
  return `<span class="rw-fb-host" data-fb-compact="${compact ? '1' : '0'}" data-fb-key="${escHtml(key)}" data-fb-kind="blog" data-item-id="${escHtml(b.rawSha || '')}" data-sector="${escHtml(DATA.sector || '')}" data-blog-file="${escHtml(b.rawFile || '')}" data-title="${escHtml(b.displayTitle || b.title || '')}" data-source-name="${escHtml(b.source || '')}" data-origin-url="${escHtml(b.originUrl || '')}"></span>`;
}

function renderTearsheetFeedbackHostHtml(ts) {
  const key = 'tearsheet:' + (ts.href || ts.title || '');
  if (!ts || !key) return '';
  return `<span class="rw-fb-host" data-fb-compact="1" data-fb-key="${escHtml(key)}" data-fb-kind="tearsheet" data-sector="${escHtml(DATA.sector || '')}" data-title="${escHtml(ts.title || '')}" data-source-name="${escHtml(ts.badge || '专题报告')}" data-origin-url="${escHtml(ts.href || '')}"></span>`;
}

function openBlogModal(blogRef, updateHash = true) {
  const b = findBlog(blogRef);
  if (!b) return;
  const mySeq = ++readerLoadSeq;
  updateReaderSeqNav(b);
  document.getElementById('rd-page-grid')?.classList.remove('wide-tearsheet');
  const tsLink = document.getElementById('rd-tearsheet-link');
  const upgradeItems = findUpgradedTearsheetsForBlog(b);
  if (tsLink) {
    if (upgradeItems.length > 0) {
      tsLink.href = upgradeItems[0].href;
      tsLink.textContent = '已升格 /w 报告 ↗';
      tsLink.style.display = 'inline-block';
    } else {
      tsLink.removeAttribute('href');
      tsLink.style.display = 'none';
    }
  }
  const mdLink = document.getElementById('rd-md-link');
  if (mdLink) {
    mdLink.href = b.relPath;
    mdLink.style.display = 'inline-block';
  }
  const bcType = document.getElementById('rd-breadcrumb-type');
  if (bcType) bcType.textContent = '单篇导读 · ' + (b.source || '一手信源');
  const rdDatum = document.getElementById('rd-topbar-datum');
  if (rdDatum) rdDatum.textContent = b.date || DATA.latestDate || '';
  const badgeEl = document.getElementById('rd-badge');
  if (badgeEl) {
    const badgeParts = ['单篇导读', b.date].filter(Boolean).map(escHtml);
    if (b.originUrl && /^https?:\/\//.test(b.originUrl)) {
      const originLabel = getSourceLabel(b.originUrl).replace(' ↗', '');
      const srcLabel = b.source || originLabel;
      badgeParts.push(
        '信源：<a class="reader-source-link" href="' + escHtml(b.originUrl) + '" target="_blank" rel="noopener" title="' + escHtml('一手原站（' + originLabel + '）') + '">' + escHtml(srcLabel) + ' ↗</a>'
      );
    } else if (b.source) {
      badgeParts.push('信源：' + escHtml(b.source));
    }
    badgeEl.innerHTML = badgeParts.join(' · ');
  }
  document.getElementById('rd-title').textContent = b.title;
  const metaStripEl = document.getElementById('rd-meta-strip');
  const syncCrossRefJumpStrip = () => {};
  if (metaStripEl) {
    metaStripEl.innerHTML = '';
    const fb = window.RWCommon && window.RWCommon.Feedback;
    if (fb) {
      const slot = document.createElement('div');
      slot.className = 'rw-fb-slot';
      metaStripEl.appendChild(slot);
      fb.mount(
        slot,
        {
          target_key: blogFeedbackKey(b),
          kind: 'blog',
          item_id: b.rawSha || '',
          sector: DATA.sector || '',
          blog_file: b.rawFile || '',
          title: b.displayTitle || b.title || '',
          source_name: b.source || '',
          origin_url: b.originUrl || '',
        },
        { onVerdictChange: function () { renderArchive(); } }
      );
    }
  }
  const contentEl = document.getElementById('rd-content');
  const blogEntities = DATA.allEntities
    .filter(e => (e.blogFiles || []).includes(b.rawFile))
    .map(e => ({
      id: e.id,
      name: e.name,
      shortName: e.shortName || '',
      catBadge: e.catBadge,
      deepHash: e.deepHash || ('#entity=' + encodeURIComponent(e.id)),
      blogFiles: Array.isArray(e.blogFiles) ? e.blogFiles : [],
      relLabel: '',
    }));

  const renderBlogCrossRefElement = (peers) => {
    const html = renderBlogCrossRefBlock(b, peers);
    if (!html) return null;
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.firstElementChild;
  };

  const buildBlogCitePeers = blogObj => {
    const byKey = new Map();
    const addLink = (link, dirType) => {
      if (!link || !link.file) return;
      const sameSector = link.sameSector !== false;
      const key = sameSector ? link.file : `${link.sector || ''}::${link.file}`;
      let rec = byKey.get(key);
      if (!rec) {
        rec = {
          file: link.file,
          sector: link.sector || '',
          title: link.title || link.file,
          date: link.date || '',
          sameSector,
          href: link.href || ('#blog=' + encodeURIComponent(link.file)),
          anchor: link.anchor || '',
          hasForward: false,
          hasBacklink: false,
        };
        byKey.set(key, rec);
      }
      if (dirType === 'forward') rec.hasForward = true;
      if (dirType === 'backlink') rec.hasBacklink = true;
      if (!rec.anchor && link.anchor) rec.anchor = link.anchor;
    };
    for (const bl of ((blogObj && blogObj.backlinks) || [])) addLink(bl, 'backlink');
    for (const fl of ((blogObj && blogObj.forwardLinks) || [])) addLink(fl, 'forward');
    const kindOrder = { mutual: 0, backlink: 1, forward: 2 };
    return [...byKey.values()]
      .map(rec => ({ ...rec, citeKind: (rec.hasForward && rec.hasBacklink) ? 'mutual' : (rec.hasBacklink ? 'backlink' : 'forward') }))
      .sort((a, c) => (kindOrder[a.citeKind] - kindOrder[c.citeKind]) || String(c.date || '').localeCompare(String(a.date || '')));
  };

  const renderLoadedBlog = () => {
    let cleanBody = String(b.body || '')
      .replace(/已针对你的批注（[^）]*）完成\s*/g, '本篇完成 ');
    let renderedHtml = renderBlogBodyWithAuditDrawer(cleanBody, {
      isBlog: true,
      originUrl: b.originUrl,
      humanRefined: Boolean(b.humanRefined),
      sec2Collapse: Boolean(b.sec2Collapse),
      sec2CollapseHeadings: Array.isArray(b.sec2CollapseHeadings) ? b.sec2CollapseHeadings : undefined,
      termsLookup: _termsLookupCache,
    });
    const upgradeHtml = renderBlogUpgradeBanner(b, upgradeItems);
    if (upgradeHtml) {
      renderedHtml = upgradeHtml + renderedHtml;
    }
    const lineagePeers = findOverlapLineageBlogs(b);
    const crossRefHtml = renderBlogCrossRefBlock(b, lineagePeers);
    if (crossRefHtml) {
      if (renderedHtml.includes('<div class="blog-nav-foot">')) {
        renderedHtml = renderedHtml.replace('<div class="blog-nav-foot">', crossRefHtml + '<div class="blog-nav-foot">');
      } else {
        renderedHtml += crossRefHtml;
      }
    }
    const endFbHtml = `<div class="rw-fb-article-end"><span class="rw-fb-end-label">单篇反馈</span>${renderBlogFeedbackHostHtml(b, false)}</div>`;
    if (renderedHtml.includes('<div class="blog-nav-foot">')) {
      renderedHtml = renderedHtml.replace('<div class="blog-nav-foot">', endFbHtml + '<div class="blog-nav-foot">');
    } else {
      renderedHtml += endFbHtml;
    }
    contentEl.innerHTML = renderedHtml;
    if (window.RWCommon && window.RWCommon.Feedback && typeof window.RWCommon.Feedback.autoMountHosts === 'function') {
      window.RWCommon.Feedback.autoMountHosts(contentEl);
    }
    enhanceReaderSemanticCallouts(contentEl);
    bindReaderTermHoverCards(contentEl);
    syncCrossRefJumpStrip(lineagePeers);
    populateReaderSidebar(contentEl, b.linkedNodes || [], blogEntities, lineagePeers, buildBlogCitePeers(b), { blog: b });
    if (!_termsLookupCache) {
      ensureTermsLineage().then(lookup => {
        if (mySeq !== readerLoadSeq || !lookup || !lookup.patterns || !lookup.patterns.length) return;
        if (typeof decorateFirstOccurrenceL1Terms === 'function') {
          contentEl.innerHTML = decorateFirstOccurrenceL1Terms(contentEl.innerHTML, lookup);
          if (window.RWCommon && window.RWCommon.Feedback && typeof window.RWCommon.Feedback.autoMountHosts === 'function') {
            window.RWCommon.Feedback.autoMountHosts(contentEl);
          }
          bindReaderTermHoverCards(contentEl);
        }
      });
    }
  };

  const patchBlogCrossRefAfterStack = () => {
    if (mySeq !== readerLoadSeq) return;
    const latentEdges = (DATA.engineeringStack && DATA.engineeringStack.blogLatentEdges && DATA.engineeringStack.blogLatentEdges[b.rawFile]) || [];
    if (!latentEdges.length) return;
    const lineagePeers = findOverlapLineageBlogs(b);
    const nextEl = renderBlogCrossRefElement(lineagePeers);
    if (!nextEl) return;
    const existingEl = contentEl.querySelector('.blog-crossref-block');
    if (existingEl) {
      existingEl.replaceWith(nextEl);
    } else {
      const navFootEl = contentEl.querySelector('.blog-nav-foot');
      if (navFootEl && navFootEl.parentNode === contentEl) {
        contentEl.insertBefore(nextEl, navFootEl);
      } else {
        contentEl.appendChild(nextEl);
      }
    }
    syncCrossRefJumpStrip(lineagePeers);
    const tocCrossRefLink = document.querySelector('#rd-toc-list .reader-toc-crossref');
    const crCount = Number(nextEl.getAttribute('data-crossref-count') || '0');
    const latCount = Number(nextEl.getAttribute('data-latent-count') || '0');
    const tocLabel = latCount > 0 ? `↓ 跨篇工程对照 (${crCount})` : `↓ 关联导读 (${crCount})`;
    if (tocCrossRefLink) {
      tocCrossRefLink.textContent = tocLabel;
    } else {
      const tocListEl = document.getElementById('rd-toc-list');
      const tocSecEl = document.getElementById('rd-toc-section');
      if (tocListEl && tocSecEl) {
        tocSecEl.style.display = 'block';
        const li = document.createElement('li');
        li.innerHTML = `<a href="#rd-crossref-section" class="reader-toc-link toc-h2 reader-toc-crossref" data-toc-target="rd-crossref-section">${escHtml(tocLabel)}</a>`;
        li.querySelector('a')?.addEventListener('click', ev => {
          ev.preventDefault();
          document.getElementById('rd-crossref-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
        tocListEl.appendChild(li);
      }
    }
  };

  const stackNeedsLazyLoad = Boolean(DATA.engineeringStack && DATA.engineeringStack.dataRef && !Array.isArray(DATA.engineeringStack.layers));
  const detailReady = Boolean(b._detailLoaded || typeof b.body === 'string');
  const detailPromise = detailReady
    ? Promise.resolve(b)
    : (() => {
        contentEl.innerHTML = '<p class="muted" style="padding:20px 0;">加载导读正文…</p>';
        const preLineage = findOverlapLineageBlogs(b);
        syncCrossRefJumpStrip(preLineage);
        populateReaderSidebar(null, b.linkedNodes || [], blogEntities, preLineage, buildBlogCitePeers(b), { blog: b });
        return ensureBlogDetail(b).then(() => {
          if (mySeq === readerLoadSeq) renderLoadedBlog();
        });
      })();

  if (detailReady) {
    renderLoadedBlog();
  }
  if (stackNeedsLazyLoad) {
    Promise.all([detailPromise, ensureEngineeringStack()]).then(() => {
      patchBlogCrossRefAfterStack();
    });
  }
  openFullPageReader('#blog=' + encodeURIComponent(b.rawFile), updateHash);
}

function closeFullPageReader() {
  hideTermHoverCard();
  if (readerDialog.open) readerDialog.close();
}

let _termHoverEl = null;
let _termHideTimer = null;

function ensureTermHoverCardEl() {
  if (_termHoverEl && _termHoverEl.isConnected) return _termHoverEl;
  const host = readerDialog || document.body;
  _termHoverEl = document.createElement('div');
  _termHoverEl.className = 'term-hover-card';
  _termHoverEl.setAttribute('role', 'tooltip');
  _termHoverEl.style.display = 'none';
  _termHoverEl.addEventListener('mouseenter', () => {
    if (_termHideTimer) {
      clearTimeout(_termHideTimer);
      _termHideTimer = null;
    }
  });
  _termHoverEl.addEventListener('mouseleave', () => {
    scheduleHideTermHoverCard();
  });
  host.appendChild(_termHoverEl);
  return _termHoverEl;
}

function hideTermHoverCard() {
  if (_termHideTimer) {
    clearTimeout(_termHideTimer);
    _termHideTimer = null;
  }
  if (_termHoverEl) _termHoverEl.style.display = 'none';
}

function scheduleHideTermHoverCard() {
  if (_termHideTimer) clearTimeout(_termHideTimer);
  _termHideTimer = setTimeout(() => {
    hideTermHoverCard();
  }, 160);
}

function showTermHoverCard(anchorEl, termId) {
  const terms = (_termsLookupCache && _termsLookupCache.terms) || {};
  const t = terms[termId];
  if (!t || !anchorEl) return;
  if (_termHideTimer) {
    clearTimeout(_termHideTimer);
    _termHideTimer = null;
  }
  const card = ensureTermHoverCardEl();
  const up = t.upstream || {};
  const chainNames = Array.isArray(up.chain) ? up.chain.map(x => x && x.name).filter(Boolean) : [];
  let entryHtml = '';
  if (t.entry_blog && t.entry_blog.route && String(t.entry_blog.route).startsWith('blog:')) {
    const bf = String(t.entry_blog.route).slice(5);
    const sameSec = !t.entry_blog.sector || t.entry_blog.sector === DATA.sector;
    const href = sameSec
      ? ('#blog=' + encodeURIComponent(bf))
      : ('../' + encodeURIComponent(t.entry_blog.sector) + '/index.html#blog=' + encodeURIComponent(bf));
    const openAttr = sameSec ? ` data-open-blog="${escHtml(bf)}"` : '';
    const vgStr = String(t.entry_blog.v_grade || 'V2').toUpperCase();
    const entryPrefix = (vgStr === 'V1' || vgStr === 'V2') ? '入门导读' : '代表导读';
    entryHtml = `<a class="term-hover-entry" href="${escHtml(href)}"${openAttr}>${entryPrefix} (${escHtml(vgStr)}) →</a>`;
  }
  card.innerHTML =
    `<div class="term-hover-head">` +
      `<span class="term-hover-title">${escHtml(t.zh || t.name || termId)}</span>` +
      (t.unit ? `<span class="term-hover-unit">${escHtml(t.unit)}</span>` : '') +
    `</div>` +
    (t.def ? `<div class="term-hover-step">${escHtml(t.def)}</div>` : '') +
    ((up.prior_problem || up.prior_solution)
      ? `<div class="term-hover-step"><span class="term-hover-kicker">旧题与前解</span>${escHtml([up.prior_problem, up.prior_solution].filter(Boolean).join(' → '))}</div>`
      : '') +
    (t.why_urgent_now
      ? `<div class="term-hover-step"><span class="term-hover-kicker">撞墙拐点</span>${escHtml(t.why_urgent_now)}</div>`
      : '') +
    (t.target_problem
      ? `<div class="term-hover-step"><span class="term-hover-kicker">当前目标</span>${escHtml(t.target_problem)}</div>`
      : '') +
    (chainNames.length > 1
      ? `<div class="term-hover-chain">${escHtml(chainNames.join(' → '))}</div>`
      : '') +
    entryHtml;

  card.style.display = 'block';
  const rect = anchorEl.getBoundingClientRect();
  const cw = card.offsetWidth || 340;
  const ch = card.offsetHeight || 180;
  const vw = window.innerWidth || 1280;
  const vh = window.innerHeight || 800;
  let left = Math.max(12, Math.min(vw - cw - 12, rect.left));
  let top = rect.bottom + 6;
  if (top + ch > vh - 12 && rect.top - ch - 6 >= 12) {
    top = rect.top - ch - 6;
  }
  card.style.left = `${Math.round(left)}px`;
  card.style.top = `${Math.round(top)}px`;
}

function bindReaderTermHoverCards(containerEl) {
  if (!containerEl) return;
  containerEl.querySelectorAll('.rw-term-ref[data-term-id]').forEach(el => {
    if (el.dataset.termBound) return;
    el.dataset.termBound = '1';
    const tid = el.getAttribute('data-term-id') || '';
    el.addEventListener('mouseenter', () => showTermHoverCard(el, tid));
    el.addEventListener('mouseleave', () => scheduleHideTermHoverCard());
    el.addEventListener('focus', () => showTermHoverCard(el, tid));
    el.addEventListener('blur', () => scheduleHideTermHoverCard());
    el.addEventListener('click', ev => {
      ev.stopPropagation();
      showTermHoverCard(el, tid);
    });
  });
}

document.addEventListener('keydown', ev => {
  if (ev.key === 'Escape') hideTermHoverCard();
});
document.addEventListener('click', ev => {
  if (_termHoverEl && _termHoverEl.style.display !== 'none') {
    if (!_termHoverEl.contains(ev.target) && !(ev.target && ev.target.closest && ev.target.closest('.rw-term-ref'))) {
      hideTermHoverCard();
    }
  }
});
document.getElementById('rd-close')?.addEventListener('click', closeFullPageReader);
document.getElementById('rd-back-btn')?.addEventListener('click', closeFullPageReader);
document.getElementById('rd-prev-btn')?.addEventListener('click', () => stepReaderBlog(-1));
document.getElementById('rd-next-btn')?.addEventListener('click', () => stepReaderBlog(1));
document.addEventListener('keydown', ev => {
  if (!readerDialog || !readerDialog.open || ev.metaKey || ev.ctrlKey || ev.altKey) return;
  const navEl = document.getElementById('rd-seq-nav');
  if (!navEl || navEl.style.display === 'none') return;
  const t = ev.target;
  const tag = t && t.tagName ? t.tagName.toUpperCase() : '';
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable)) return;
  if (ev.key === 'j' || ev.key === 'J') {
    ev.preventDefault();
    stepReaderBlog(1);
  } else if (ev.key === 'k' || ev.key === 'K') {
    ev.preventDefault();
    stepReaderBlog(-1);
  }
});
readerDialog.addEventListener('close', () => {
  document.body.style.overflow = '';
  if (_closingFromHistory) {
    _closingFromHistory = false;
    return;
  }
  if (location.hash.startsWith('#blog=') || location.hash.startsWith('#entity=')) {
    if (window.history.state && window.history.state.readerOpen) {
      history.back();
    } else {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }
});

// Global delegated click listener for all blog & entity triggers (page + modals)
document.addEventListener('click', ev => {
  const ftBtn = ev.target.closest('[data-fulltext-toggle]');
  if (ftBtn) {
    const box = ftBtn.closest('[data-fulltext-box]');
    if (box) {
      const expanded = box.classList.toggle('is-expanded');
      ftBtn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
      ftBtn.textContent = expanded ? '恢复滚动窗口' : '展开全文';
    }
    return;
  }
  const closeTrigger = ev.target.closest('[data-close-modal]');
  if (closeTrigger && readerDialog.open) {
    readerDialog.close();
  }
  const blogTrigger = ev.target.closest('[data-open-blog],[data-arch-blog]');
  if (blogTrigger) {
    ev.preventDefault();
    const ref = blogTrigger.getAttribute('data-open-blog') || blogTrigger.getAttribute('data-arch-blog');
    openBlogModal(ref, true);
    return;
  }
  const entTrigger = ev.target.closest('[data-open-entity],[data-arch-entity],[data-modal-open-entity]');
  if (entTrigger) {
    ev.preventDefault();
    const ref = entTrigger.getAttribute('data-open-entity') || entTrigger.getAttribute('data-arch-entity') || entTrigger.getAttribute('data-modal-open-entity');
    openEntityModal(ref, true);
    return;
  }
});

// Interactive primary visual gallery deck & top-layer lightbox
const visualLightbox = document.getElementById('visual-lightbox');
const vlbImg = document.getElementById('vlb-img');
const vlbCaption = document.getElementById('vlb-caption');
const vlbCounter = document.getElementById('vlb-counter');
const vlbNav = document.getElementById('vlb-nav');
const vlbPrev = document.getElementById('vlb-prev');
const vlbNext = document.getElementById('vlb-next');
let activeDeckForLightbox = null;

function ensureSlideLoaded(slideEl) {
  if (!slideEl) return '';
  const img = slideEl.querySelector('img');
  if (!img) return '';
  if (!img.getAttribute('src') && img.getAttribute('data-src')) {
    img.setAttribute('src', img.getAttribute('data-src'));
  }
  return img.getAttribute('src') || img.getAttribute('data-src') || '';
}

function syncVisualLightbox() {
  if (!visualLightbox || !visualLightbox.open || !activeDeckForLightbox) return;
  const slides = [...activeDeckForLightbox.querySelectorAll('.vd-slide')];
  const total = slides.length;
  const idx = Math.max(0, Math.min(total - 1, Number(activeDeckForLightbox.getAttribute('data-idx') || 0)));
  const slide = slides[idx];
  const src = ensureSlideLoaded(slide);
  const cap = slide ? (slide.getAttribute('data-cap') || '') : '';
  if (vlbImg && src) {
    vlbImg.src = src;
    vlbImg.alt = cap;
  }
  if (vlbCaption) vlbCaption.textContent = cap;
  if (vlbCounter) vlbCounter.textContent = (idx + 1) + ' / ' + total;
  if (vlbNav) vlbNav.style.display = total > 1 ? 'inline-flex' : 'none';
  if (vlbPrev) vlbPrev.disabled = idx <= 0;
  if (vlbNext) vlbNext.disabled = idx >= total - 1;
}

function setVisualDeckIndex(deck, targetIdx) {
  if (!deck) return;
  const slides = [...deck.querySelectorAll('.vd-slide')];
  const total = slides.length;
  if (!total) return;
  const idx = Math.max(0, Math.min(total - 1, Number(targetIdx)));
  deck.setAttribute('data-idx', String(idx));
  slides.forEach((el, i) => {
    el.classList.toggle('is-active', i === idx);
    if (i === idx || i === idx + 1 || i === idx - 1) ensureSlideLoaded(el);
  });
  const dots = [...deck.querySelectorAll('.vd-dot')];
  dots.forEach((d, i) => d.classList.toggle('is-active', i === idx));
  const counterEl = deck.querySelector('.vd-counter');
  if (counterEl) counterEl.textContent = (idx + 1) + ' / ' + total;
  const capEl = deck.querySelector('.vd-caption');
  if (capEl) capEl.textContent = slides[idx].getAttribute('data-cap') || '';
  const prevBtn = deck.querySelector('[data-vd-step="-1"]');
  const nextBtn = deck.querySelector('[data-vd-step="1"]');
  if (prevBtn) prevBtn.disabled = idx <= 0;
  if (nextBtn) nextBtn.disabled = idx >= total - 1;
  syncVisualLightbox();
}

function openVisualLightbox(deck, startIdx) {
  if (!visualLightbox || !deck) return;
  activeDeckForLightbox = deck;
  if (typeof startIdx === 'number' && !Number.isNaN(startIdx)) {
    setVisualDeckIndex(deck, startIdx);
  }
  if (!visualLightbox.open) visualLightbox.showModal();
  syncVisualLightbox();
}

function openSingleImageLightbox(src, caption) {
  if (!visualLightbox || !src) return;
  activeDeckForLightbox = null;
  if (vlbImg) {
    vlbImg.src = src;
    vlbImg.alt = caption || '';
  }
  if (vlbCaption) vlbCaption.textContent = caption || '';
  if (vlbCounter) vlbCounter.textContent = '1 / 1';
  if (vlbNav) vlbNav.style.display = 'none';
  if (!visualLightbox.open) visualLightbox.showModal();
}

document.addEventListener('click', ev => {
  const stepBtn = ev.target.closest('[data-vd-step]');
  if (stepBtn) {
    const deck = stepBtn.closest('[data-visual-deck]');
    if (!deck) return;
    const cur = Number(deck.getAttribute('data-idx') || 0);
    setVisualDeckIndex(deck, cur + Number(stepBtn.getAttribute('data-vd-step') || 0));
    return;
  }
  const dotBtn = ev.target.closest('[data-vd-dot]');
  if (dotBtn) {
    const deck = dotBtn.closest('[data-visual-deck]');
    if (!deck) return;
    setVisualDeckIndex(deck, Number(dotBtn.getAttribute('data-vd-dot') || 0));
    return;
  }
  const zoomBtn = ev.target.closest('[data-vd-zoom]');
  if (zoomBtn) {
    const deck = zoomBtn.closest('[data-visual-deck]');
    if (!deck) return;
    const raw = zoomBtn.getAttribute('data-vd-zoom');
    const idx = raw === 'current' ? Number(deck.getAttribute('data-idx') || 0) : Number(raw || 0);
    openVisualLightbox(deck, idx);
    return;
  }
  const slideImg = ev.target.closest('.vd-slide img');
  if (slideImg) {
    const deck = slideImg.closest('[data-visual-deck]');
    const slide = slideImg.closest('.vd-slide');
    if (deck && slide) {
      openVisualLightbox(deck, Number(slide.getAttribute('data-vd-slide') || 0));
    }
    return;
  }
  const bodyImg = ev.target.closest('.md-figure img, #rd-content img');
  if (bodyImg && !bodyImg.closest('[data-visual-deck], #visual-lightbox')) {
    const src = bodyImg.currentSrc || bodyImg.getAttribute('src') || '';
    const fig = bodyImg.closest('figure');
    const capEl = fig && fig.querySelector('figcaption');
    const cap = (capEl && capEl.textContent.trim()) || bodyImg.getAttribute('alt') || '';
    if (src) openSingleImageLightbox(src, cap);
  }
});

document.getElementById('vlb-close')?.addEventListener('click', () => {
  if (visualLightbox && visualLightbox.open) visualLightbox.close();
});
vlbPrev?.addEventListener('click', () => {
  if (!activeDeckForLightbox) return;
  const cur = Number(activeDeckForLightbox.getAttribute('data-idx') || 0);
  setVisualDeckIndex(activeDeckForLightbox, cur - 1);
});
vlbNext?.addEventListener('click', () => {
  if (!activeDeckForLightbox) return;
  const cur = Number(activeDeckForLightbox.getAttribute('data-idx') || 0);
  setVisualDeckIndex(activeDeckForLightbox, cur + 1);
});
visualLightbox?.addEventListener('click', ev => {
  if (ev.target === visualLightbox) visualLightbox.close();
});
document.addEventListener('keydown', ev => {
  if (ev.key !== 'ArrowLeft' && ev.key !== 'ArrowRight') return;
  const tag = (ev.target && ev.target.tagName) || '';
  if (tag === 'INPUT' || tag === 'TEXTAREA') return;
  const delta = ev.key === 'ArrowRight' ? 1 : -1;
  if (visualLightbox && visualLightbox.open && activeDeckForLightbox) {
    ev.preventDefault();
    const cur = Number(activeDeckForLightbox.getAttribute('data-idx') || 0);
    setVisualDeckIndex(activeDeckForLightbox, cur + delta);
    return;
  }
  if (readerDialog && readerDialog.open) {
    const deck = readerDialog.querySelector('#rd-content [data-visual-deck]');
    if (deck && Number(deck.getAttribute('data-total') || 0) > 1) {
      ev.preventDefault();
      const cur = Number(deck.getAttribute('data-idx') || 0);
      setVisualDeckIndex(deck, cur + delta);
    }
  }
});

// Node Inspector & Interconnected Hub Spotlight (Initial spotlightMode = false so no nodes are dimmed on load)
let spotlightMode = false;
let currentSelectedId = null;
const spotBtn = document.getElementById('toggle-spotlight');

function applyNodeHighlight(nodeId) {
  const node = DATA.nodes[nodeId];
  const neighborIds = new Set();
  if (node) {
    (node.incoming || []).forEach(inc => neighborIds.add(inc.from));
    (node.outgoing || []).forEach(out => neighborIds.add(out.to));
  }
  document.querySelectorAll('#ontology-svg .pele-node[data-id]').forEach(el => {
    const id = el.getAttribute('data-id');
    const n = DATA.nodes[id];
    el.classList.toggle('hub-node', Boolean(n && n.isHub));
    el.classList.toggle('selected', id === nodeId);
    el.classList.toggle('neighbor', id !== nodeId && neighborIds.has(id));
    el.classList.toggle('dimmed', Boolean(spotlightMode && nodeId && id !== nodeId && !neighborIds.has(id)));
  });
  document.querySelectorAll('[data-hub-jump]').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-hub-jump') === nodeId);
  });
}

function selectNode(nodeId, fromUserAction = false) {
  const node = DATA.nodes[nodeId];
  if (!node) return;
  currentSelectedId = nodeId;
  if (fromUserAction) {
    spotlightMode = true;
    if (spotBtn) spotBtn.textContent = '显示全部节点';
  }
  applyNodeHighlight(nodeId);
  const cat = DATA.categoryMeta[node.category] || { label: '节点' };
  document.getElementById('insp-id').textContent = node.id;
  document.getElementById('insp-cat').textContent = cat.label;
  document.getElementById('insp-hub').innerHTML = node.isHub
    ? `<span class="hub-badge">互联中枢 (${node.inDeg}入 · ${node.outDeg}出)</span>`
    : '';
  document.getElementById('insp-title').textContent = node.title;

  let html = '';
  if (node.details && node.details.length) {
    html += '<div class="insp-block">';
    for (const d of node.details) {
      html += '<div style="margin-bottom:8px;"><div class="insp-dhead">' + escHtml(d.heading) + '</div><div>' + renderMdSnippet(d.content) + '</div></div>';
    }
    html += '</div>';
  }

  if (node.articles && node.articles.length) {
    html += '<div class="insp-block"><div class="insp-label">关联导读 (' + node.articles.length + ')</div>';
    for (const a of node.articles) {
      html += '<button type="button" class="edge-row" data-open-blog="' + escHtml(a.rawFile || a.id) + '"><span>' + escHtml(a.title) + '</span><span class="edge-rel">阅读</span></button>';
    }
    html += '</div>';
  }

  if (node.entities && node.entities.length) {
    html += '<div class="insp-block"><div class="insp-label">关联主体 (' + node.entities.length + ')</div><div style="display:flex;flex-wrap:wrap;gap:8px;">';
    for (const e of node.entities) {
      html += '<a href="#entity=' + encodeURIComponent(e.id) + '" class="text-btn" style="color:var(--accent);" data-open-entity="' + escHtml(e.id) + '">' + escHtml(e.name) + ' <span class="muted">(' + escHtml(e.catBadge) + ')</span></a>';
    }
    html += '</div></div>';
  }

  if (node.incoming && node.incoming.length) {
    html += '<div class="insp-block"><div class="insp-label">上游输入 (' + node.incoming.length + ')</div>';
    for (const inc of node.incoming) {
      const target = DATA.nodes[inc.from];
      html += '<button type="button" class="edge-row" data-jump-node="' + escHtml(inc.from) + '"><span><span class="insp-edge-id">' + escHtml(inc.from) + '</span> · ' + escHtml(target ? target.title : '') + '</span><span class="edge-rel">' + escHtml(inc.rel) + '</span></button>';
    }
    html += '</div>';
  }

  if (node.outgoing && node.outgoing.length) {
    html += '<div class="insp-block"><div class="insp-label">下游传导 (' + node.outgoing.length + ')</div>';
    for (const out of node.outgoing) {
      const target = DATA.nodes[out.to];
      html += '<button type="button" class="edge-row" data-jump-node="' + escHtml(out.to) + '"><span><span class="insp-edge-id">' + escHtml(out.to) + '</span> · ' + escHtml(target ? target.title : '') + '</span><span class="edge-rel">' + escHtml(out.rel) + '</span></button>';
    }
    html += '</div>';
  }

  const bodyEl = document.getElementById('insp-body');
  bodyEl.innerHTML = html;
  bodyEl.querySelectorAll('[data-jump-node]').forEach(btn => {
    btn.addEventListener('click', () => selectNode(btn.getAttribute('data-jump-node'), true));
  });
}

for (const g of document.querySelectorAll('#ontology-svg .pele-node[data-id]')) {
  const id = g.getAttribute('data-id');
  if (!DATA.nodes[id]) continue;
  if (DATA.nodes[id].isHub) g.classList.add('hub-node');
  g.setAttribute('role', 'button');
  g.setAttribute('tabindex', '0');
  g.addEventListener('click', e => { e.stopPropagation(); selectNode(id, true); });
  g.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectNode(id, true); }
  });
}
document.querySelectorAll('[data-hub-jump]').forEach(btn => {
  btn.addEventListener('click', () => selectNode(btn.getAttribute('data-hub-jump'), true));
});
spotBtn?.addEventListener('click', () => {
  spotlightMode = !spotlightMode;
  spotBtn.textContent = spotlightMode ? '显示全部节点' : '聚焦关联';
  applyNodeHighlight(currentSelectedId);
});

// Search-First Archive Panel (+ Inline Topic & Week Filter)
const archiveInput = document.getElementById('archive-search');
const archiveClear = document.getElementById('archive-clear');
const archiveSearchBtn = document.getElementById('archive-search-btn');
const archiveResults = document.getElementById('archive-results');
const archiveTable = document.getElementById('archive-table');
const archiveTbody = document.getElementById('archive-tbody');
const archiveMoreBar = document.getElementById('archive-more-bar');
const archiveExpandBtn = document.getElementById('archive-expand-btn');
const archiveChartsGallery = document.getElementById('archive-charts-gallery');
const archiveChartsOnlyBtn = document.getElementById('archive-charts-only-btn');
const archiveEntitiesView = document.getElementById('archive-entities-view');
const archiveWeekBar = document.getElementById('archive-week-bar');
const archiveStatus = document.getElementById('archive-status');
const archiveCollapse = document.getElementById('archive-collapse');
const defaultArchiveCat = document.querySelector('#archive-pills .pill-btn[data-acat].active')?.getAttribute('data-acat') || 'blogs';
let activeArchiveCat = defaultArchiveCat;
let archiveChartsOnly = false;
let activeTopicFilter = '';
let activePriorityTopic = '';
let activeTopicDocKind = '';
let activeTopicDocKindLabel = '';
let topicBubblesCtrl = null;
let archiveShowAll = false;
let activeEntityRole = 'all';
let activeEntitySort = 'weight';
const weeklyRawEl = document.getElementById('weekly-updates-data');
const WEEKLY_META = weeklyRawEl ? JSON.parse(weeklyRawEl.textContent) : { weeks: [] };
const WEEKLY_LIST = WEEKLY_META.weeks || [];
let activeWeekIdx = -1; // -1 = all weeks

function syncArchivePillState() {
  document.querySelectorAll('#archive-pills .pill-btn[data-acat]').forEach(b => {
    const cat = b.getAttribute('data-acat');
    const isAct = (cat === activeArchiveCat) && !(cat === 'blogs' && archiveChartsOnly);
    b.classList.toggle('active', isAct);
  });
  if (archiveChartsOnlyBtn) {
    const on = activeArchiveCat === 'blogs' && archiveChartsOnly;
    archiveChartsOnlyBtn.classList.toggle('active', on);
    archiveChartsOnlyBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
  }
}

function renderOntoChipsHtml(links) {
  if (!links || !links.length) return '';
  const chips = links.map(r =>
    `<a href="#entity=${encodeURIComponent(r.id)}" class="text-btn" style="color:var(--ink-blue);font-size:11.5px;border-bottom:1px dotted var(--ink-blue);margin-right:6px;display:inline-block;" data-open-entity="${escHtml(r.id)}">${escHtml(r.catBadge)}·${escHtml(r.name)}</a>`
  ).join('');
  return `<div style="margin-top:3px;font-size:11.5px;"><span class="muted">图谱关联：</span>${chips}</div>`;
}

function wireJumpMapNodeEvents(container) {
  if (!container) return;
  container.querySelectorAll('[data-jump-map-node]').forEach(el => {
    el.addEventListener('click', ev => {
      ev.preventDefault();
      const nid = el.getAttribute('data-jump-map-node');
      if (nid) {
        selectNode(nid, true);
        document.getElementById('sec-map')?.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

function updateWeekBarUi() {
  const allBtn = document.getElementById('archive-week-all');
  const prevBtn = document.getElementById('archive-wk-prev');
  const nextBtn = document.getElementById('archive-wk-next');
  const rangeEl = document.getElementById('archive-wk-range');
  const noteEl = document.getElementById('archive-wk-note');
  if (!allBtn || !rangeEl || !WEEKLY_LIST.length) return;
  const isAll = activeWeekIdx < 0;
  allBtn.classList.toggle('active', isAll);
  rangeEl.classList.toggle('is-active', !isAll);
  const shownIdx = isAll ? WEEKLY_LIST.length - 1 : activeWeekIdx;
  const wk = WEEKLY_LIST[shownIdx];
  rangeEl.textContent = wk ? `${wk.rangeLabel} (+${wk.count})` : '';
  if (prevBtn) prevBtn.disabled = !isAll && shownIdx <= 0;
  if (nextBtn) nextBtn.disabled = !isAll && shownIdx >= WEEKLY_LIST.length - 1;
  if (noteEl) {
    noteEl.textContent = isAll
      ? '默认展示全部时间 · 点击上一周/周区间按周切片'
      : `仅显示 ${wk.rangeLabel} 入库（${wk.count} 项）`;
  }
}

function secEntStatLabel(e) {
  const parts = [];
  if (e.articleCount) parts.push(`${e.articleCount}篇`);
  if (e.relCount) parts.push(`${e.relCount}边`);
  if (!parts.length && e.tearsheet) parts.push('专题');
  return parts.join('·');
}

function secEntityHubCardHtml(e) {
  const stat = secEntStatLabel(e);
  const pos = (e.positioning && e.positioning !== '—') ? e.positioning : (e.tearsheet ? e.tearsheet.summary : '');
  const meta = e.tearsheet ? `${e.catBadge} · 专题报告` : e.catBadge;
  return RWCommon.renderEntityHubCardHtml({
    href: e.deepHash,
    dataOpenEntity: e.id,
    ecat: e.category,
    name: e.name,
    stat: stat,
    meta: meta,
    summary: pos,
  });
}

function secEntityIdxItemHtml(e) {
  const stat = secEntStatLabel(e);
  return RWCommon.renderEntityIdxItemHtml({
    href: e.deepHash,
    dataOpenEntity: e.id,
    titleAttr: e.positioning || e.name,
    ecat: e.category,
    name: e.name,
    stat: stat,
  });
}

let _sectorChartsStoreCache = null;
let _chartKeyByFileCache = null;
function getSectorChartsStore() {
  if (_sectorChartsStoreCache) return _sectorChartsStoreCache;
  _sectorChartsStoreCache = {};
  const rawEl = document.getElementById('sector-charts-data');
  if (rawEl) {
    try {
      _sectorChartsStoreCache = JSON.parse(rawEl.textContent || '{}') || {};
    } catch (_e) {
      _sectorChartsStoreCache = {};
    }
  } else {
    let idx = 0;
    for (const b of (DATA.allBlogs || [])) {
      if (!Array.isArray(b.charts) || b.charts.length === 0) continue;
      const k = `s:${idx++}`;
      _sectorChartsStoreCache[k] = {
        title: b.displayTitle || b.title || '',
        fullTitle: b.title || '',
        sector: DATA.sector || '',
        source: b.source || '',
        date: b.validDate ? b.rawDate : (b.addedDate || b.date || ''),
        rawFile: b.rawFile,
        blogUrl: b.deepHash,
        frames: b.charts,
      };
    }
  }
  return _sectorChartsStoreCache;
}
function getChartKeyByFile() {
  if (_chartKeyByFileCache) return _chartKeyByFileCache;
  _chartKeyByFileCache = {};
  for (const [k, v] of Object.entries(getSectorChartsStore())) {
    if (v && v.rawFile) _chartKeyByFileCache[v.rawFile] = k;
  }
  return _chartKeyByFileCache;
}

function renderUnifiedArchiveCard(item, chartKeys) {
  if (item.kind === 'tearsheet') {
    const ts = item.data;
    const fbApi = window.RWCommon && window.RWCommon.Feedback;
    const tsKey = 'tearsheet:' + (ts.href || ts.title || '');
    const tsSkipped = fbApi && fbApi.getVerdict(tsKey) === 'skip';
    return `<article class="dispatch-article is-text-only${tsSkipped ? ' is-fb-skipped' : ''}">` +
      `<div class="dispatch-meta"><span>${escHtml(ts.badge || '专题报告')}</span><span>${escHtml(ts.date || '')}</span></div>` +
      `<h3 class="dispatch-title"><a href="${escHtml(ts.href)}">${escHtml(ts.title)}</a></h3>` +
      `<div class="dispatch-body"><p class="archive-excerpt-clamp">${escHtml(ts.summary || '')}</p></div>` +
      `<div class="dispatch-foot"><a href="${escHtml(ts.href)}">阅读专题报告 ↗</a>${renderTearsheetFeedbackHostHtml(ts)}</div>` +
      `</article>`;
  }
  const b = item.data;
  const frames = Array.isArray(b.charts) ? b.charts : [];
  const key = frames.length ? (chartKeys[b.rawFile] || '') : '';
  const f0 = frames[0];
  let plateHtml = '';
  if (f0 && key) {
    const darkCls = f0.isDark ? ' is-dark' : '';
    const controlsHtml = frames.length > 1
      ? `<div class="living-controls"><div class="living-nav"><button type="button" class="living-step" data-lp-prev aria-label="上一张图表">‹</button><span class="living-idx" data-lp-idx>1/${frames.length}</span><button type="button" class="living-step" data-lp-next aria-label="下一张图表">›</button></div><button type="button" class="living-zoom" data-lp-open>放大</button></div>`
      : '';
    plateHtml = `<div class="living-plate${darkCls}" data-living-key="${escHtml(key)}" data-cur="0">` +
      `<div class="living-stage" data-lp-open title="点击放大阅图">` +
      `<div class="living-frame" style="height:160px;"><img src="${escHtml(f0.src)}" alt="${escHtml(b.displayTitle || b.title || '')}" width="${Number(f0.w) || 1200}" height="${Number(f0.h) || 675}" loading="lazy"></div>` +
      `</div>` +
      controlsHtml +
      `</div>`;
  }
  const dateLabel = b.validDate ? b.rawDate : (b.addedDate || b.date || '');
  const topicBadge = b.primaryTopic ? `<span class="topic-sec-chip">${escHtml(b.primaryTopic)}</span>` : '';
  const upTsList = findUpgradedTearsheetsForBlog(b);
  const upgradeBadge = upTsList.length > 0
    ? `<a class="archive-upgrade-chip" href="${escHtml(upTsList[0].href)}" target="_blank" rel="noopener" title="${escHtml(upTsList[0].entityName)} 已升格为 /w 深度研究">${escHtml(upTsList[0].entityName)} /w ↗</a>`
    : '';
  const skipped = isBlogFeedbackSkipped(b);
  const skipBadge = skipped ? '<span class="rw-fb-skipped-badge">已标记归档</span>' : '';
  const chipsHtml = (topicBadge || upgradeBadge || skipBadge)
    ? `<span class="archive-card-chips">${topicBadge}${upgradeBadge}${skipBadge}</span>`
    : '';
  const excerpt = b.cleanExcerpt || b.summary || b.title || '';
  const isPriorityHit = Boolean(
    activePriorityTopic &&
    (b.primaryTopic === activePriorityTopic || (Array.isArray(b.secondaryTopics) && b.secondaryTopics.includes(activePriorityTopic)))
  );
  const cardCls = (plateHtml ? 'dispatch-article has-plate' : 'dispatch-article is-text-only') + (isPriorityHit ? ' is-topic-priority' : '') + (skipped ? ' is-fb-skipped' : '');
  const bodyP = plateHtml
    ? `<p>${escHtml(excerpt)}</p>`
    : `<p class="archive-excerpt-clamp">${escHtml(excerpt)}</p>`;
  return `<article class="${cardCls}">` +
    `<div class="dispatch-meta"><span>${escHtml(b.source || DATA.sector || '')}</span><span>${escHtml(dateLabel)}</span></div>` +
    `<h3 class="dispatch-title"><a href="${escHtml(b.deepHash)}" data-open-blog="${escHtml(b.rawFile)}">${escHtml(b.displayTitle || b.title || '')}</a>${chipsHtml}</h3>` +
    `<div class="dispatch-body">${plateHtml}${bodyP}</div>` +
    `<div class="dispatch-foot">${b.originUrl ? `<a href="${escHtml(b.originUrl)}" target="_blank" rel="noopener">原件 ↗</a>` : '<span></span>'}${renderBlogFeedbackHostHtml(b, true)}</div>` +
    `</article>`;
}

function renderArchive() {
  if (!archiveTbody && !archiveChartsGallery) return;
  const q = (archiveInput?.value || '').trim().toLowerCase();
  if (archiveClear) archiveClear.style.display = q ? 'inline-block' : 'none';
  const wk = (activeWeekIdx >= 0 && WEEKLY_LIST[activeWeekIdx]) ? WEEKLY_LIST[activeWeekIdx] : null;
  const inWeekRange = iso => !wk || (iso && iso >= wk.weekStart && iso <= wk.weekEnd);
  const topicBar = document.getElementById('archive-topic-pills');
  const isEntitiesView = activeArchiveCat === 'entities';
  if (topicBar) topicBar.style.display = isEntitiesView ? 'none' : '';
  if (archiveWeekBar) archiveWeekBar.style.display = isEntitiesView ? 'none' : '';
  syncArchivePillState();

  if (isEntitiesView && archiveEntitiesView) {
    if (archiveTable) archiveTable.style.display = 'none';
    if (archiveMoreBar) archiveMoreBar.style.display = 'none';
    if (archiveChartsGallery) archiveChartsGallery.style.display = 'none';
    archiveEntitiesView.style.display = 'block';

    const allEnts = DATA.allEntities || [];
    const roleMatched = allEnts.filter(e => {
      if (activeEntityRole === 'org') return e.category === 'funds' || e.category === 'labs';
      if (activeEntityRole === 'companies' || activeEntityRole === 'people') return e.category === activeEntityRole;
      return true;
    });
    const filtered = roleMatched.filter(e => {
      if (!q) return true;
      const relNames = (e.relatedEntities || []).map(r => r.name).join(' ');
      const tsText = e.tearsheet ? (e.tearsheet.title + ' ' + e.tearsheet.summary) : '';
      const hay = (e.name + ' ' + e.positioning + ' ' + e.catBadge + ' ' + relNames + ' ' + tsText + ' ' + (e.secOntology || '') + ' ' + (e.sec1 || '') + ' ' + (e.sec2 || '')).toLowerCase();
      return hay.includes(q);
    });
    const ordered = [...filtered].sort((a, b) => {
      if (activeEntitySort === 'alpha') return String(a.name || '').localeCompare(String(b.name || ''), 'zh-Hans-CN');
      return (b.weight || 0) - (a.weight || 0) || (b.articleCount || 0) - (a.articleCount || 0) || String(a.name || '').localeCompare(String(b.name || ''));
    });
    const rCounts = {
      all: allEnts.length,
      companies: allEnts.filter(x => x.category === 'companies').length,
      people: allEnts.filter(x => x.category === 'people').length,
      org: allEnts.filter(x => x.category === 'funds' || x.category === 'labs').length,
    };
    const barHtml = '<div class="ent-bar">'
      + '<div class="ent-subpills">'
      + `<button type="button" class="ent-role-btn${activeEntityRole === 'all' ? ' is-active' : ''}" data-erole="all">全部 (${rCounts.all})</button>`
      + `<button type="button" class="ent-role-btn${activeEntityRole === 'companies' ? ' is-active' : ''}" data-erole="companies">公司 (${rCounts.companies})</button>`
      + `<button type="button" class="ent-role-btn${activeEntityRole === 'people' ? ' is-active' : ''}" data-erole="people">个人 (${rCounts.people})</button>`
      + `<button type="button" class="ent-role-btn${activeEntityRole === 'org' ? ' is-active' : ''}" data-erole="org">基金与机构 (${rCounts.org})</button>`
      + '</div>'
      + '<div class="ent-subpills">'
      + `<button type="button" class="ent-role-btn${activeEntitySort === 'weight' ? ' is-active' : ''}" data-esort="weight">按权重</button>`
      + `<button type="button" class="ent-role-btn${activeEntitySort === 'alpha' ? ' is-active' : ''}" data-esort="alpha">A–Z</button>`
      + '</div></div>';

    let bodyHtml = '';
    if (!ordered.length) {
      bodyHtml = '<p class="muted" style="padding:12px 0;">没有匹配的主体。换一个公司、人物或技术关键词再试。</p>';
    } else if (!q && activeEntitySort === 'weight' && ordered.length > 16) {
      const hubs = ordered.slice(0, 16);
      const rest = ordered.slice(16);
      bodyHtml = '<div class="ent-subhead">主要枢纽 · Top 16</div>'
        + '<div class="ent-hub-grid">' + hubs.map(secEntityHubCardHtml).join('') + '</div>'
        + `<div class="ent-subhead">书末索引 · 其余 ${rest.length} 项</div>`
        + '<div class="ent-book-index">' + rest.map(secEntityIdxItemHtml).join('') + '</div>';
    } else if (ordered.length <= 16) {
      bodyHtml = `<div class="ent-subhead">主体（${ordered.length}）</div>`
        + '<div class="ent-hub-grid">' + ordered.map(secEntityHubCardHtml).join('') + '</div>';
    } else {
      bodyHtml = `<div class="ent-subhead">主体索引（${ordered.length}）</div>`
        + '<div class="ent-book-index">' + ordered.map(secEntityIdxItemHtml).join('') + '</div>';
    }
    archiveEntitiesView.innerHTML = barHtml + bodyHtml;
    archiveEntitiesView.querySelectorAll('[data-erole]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeEntityRole = btn.getAttribute('data-erole') || 'all';
        renderArchive();
      });
    });
    archiveEntitiesView.querySelectorAll('[data-esort]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeEntitySort = btn.getAttribute('data-esort') || 'weight';
        renderArchive();
      });
    });
    archiveResults.classList.add('open');
    if (archiveCollapse) archiveCollapse.style.display = (q || activeArchiveCat !== defaultArchiveCat || activeEntityRole !== 'all' || activeEntitySort !== 'weight') ? 'inline' : 'none';
    archiveStatus.textContent = `${ordered.length} 个主体`;
    return;
  }
  if (archiveEntitiesView) archiveEntitiesView.style.display = 'none';

  const effDateOf = b => (b.validDate ? b.rawDate : (b.addedDate || b.date || ''));
  const priRank = b => {
    if (!activePriorityTopic) return 0;
    if (b.primaryTopic === activePriorityTopic) return 2;
    if (Array.isArray(b.secondaryTopics) && b.secondaryTopics.includes(activePriorityTopic)) return 1;
    return 0;
  };
  const sortedBlogs = [...(DATA.allBlogs || [])].sort((a, b) => {
    const ra = priRank(a);
    const rb = priRank(b);
    if (ra !== rb) return rb - ra;
    const da = effDateOf(a);
    const db = effDateOf(b);
    if (da !== db) return db.localeCompare(da);
    const ka = a.addedSortKey || a.addedDate || '';
    const kb = b.addedSortKey || b.addedDate || '';
    if (ka !== kb) return kb.localeCompare(ka);
    return String(a.title || '').localeCompare(String(b.title || ''));
  });

  const bannerEl = document.getElementById('archive-topic-banner');
  if (bannerEl) {
    if ((activePriorityTopic || activeTopicDocKind) && !isEntitiesView) {
      const hitCnt = sortedBlogs.filter(b => (!activePriorityTopic || priRank(b) > 0) && (!activeTopicDocKind || b.docKind === activeTopicDocKind)).length;
      const chipText = activeTopicDocKind
        ? `气泡筛选：${escHtml(activePriorityTopic || '当前主题')} · 仅体裁「${escHtml(activeTopicDocKindLabel || activeTopicDocKind)}」（${hitCnt} 篇）`
        : `气泡置顶：${escHtml(activePriorityTopic)}（${hitCnt} 篇已排在最前）`;
      bannerEl.innerHTML = `<span class="archive-topic-chip">${chipText}<button type="button" class="archive-topic-clear" id="archive-priority-clear" aria-label="取消气泡置顶">×</button></span>`;
      bannerEl.hidden = false;
      document.getElementById('archive-priority-clear')?.addEventListener('click', () => {
        activePriorityTopic = '';
        activeTopicDocKind = '';
        activeTopicDocKindLabel = '';
        if (topicBubblesCtrl && typeof topicBubblesCtrl.clear === 'function') topicBubblesCtrl.clear();
        else renderArchive();
      });
    } else {
      bannerEl.innerHTML = '';
      bannerEl.hidden = true;
    }
  }

  if (archiveChartsGallery) {
    if (archiveTable) archiveTable.style.display = 'none';
    const matched = [];
    if (q && !activeTopicFilter && !archiveChartsOnly) {
      for (const ts of (DATA.sectorTearsheets || [])) {
        if (activeTopicDocKind) break;
        if (!inWeekRange(ts.addedDate || ts.date)) continue;
        const hay = `${ts.title || ''} ${ts.summary || ''} ${ts.badge || ''} ${ts.date || ''}`.toLowerCase();
        if (hay.includes(q)) {
          matched.push({ kind: 'tearsheet', data: ts });
        }
      }
    }
    for (const b of sortedBlogs) {
      if (!inWeekRange(b.addedDate || (b.validDate ? b.rawDate : ''))) continue;
      if (activeTopicFilter && b.primaryTopic !== activeTopicFilter) continue;
      if (activeTopicDocKind && (b.docKind !== activeTopicDocKind || (activePriorityTopic && priRank(b) === 0))) continue;
      const hasCharts = Array.isArray(b.charts) && b.charts.length > 0;
      if (archiveChartsOnly && !hasCharts) continue;
      const hay = `${b.title || ''} ${b.displayTitle || ''} ${b.source || ''} ${b.date || ''} ${b.primaryTopic || ''} ${(b.secondaryTopics || []).join(' ')} ${b.docKindLabel || ''} ${b.summary || ''} ${b.cleanExcerpt || ''} ${b.searchKw || ''} ${b.body || ''}`.toLowerCase();
      if (!q || hay.includes(q)) {
        matched.push({ kind: 'blog', data: b });
      }
    }

    const pageSize = 12;
    const isDefaultFeed = !q && !activeTopicFilter && !activeTopicDocKind && activeWeekIdx < 0;
    const chartKeys = getChartKeyByFile();
    let visible = matched;
    if (isDefaultFeed && matched.length > pageSize && !archiveShowAll) {
      visible = matched.slice(0, pageSize);
      if (archiveMoreBar && archiveExpandBtn) {
        archiveMoreBar.style.display = 'flex';
        archiveExpandBtn.textContent = `展开全部 ${matched.length} 篇${archiveChartsOnly ? '附图表导读' : '导读'} ↓`;
      }
    } else if (isDefaultFeed && matched.length > pageSize && archiveShowAll) {
      visible = matched.slice(0, 200);
      if (archiveMoreBar && archiveExpandBtn) {
        archiveMoreBar.style.display = 'flex';
        archiveExpandBtn.textContent = `仅看最新 ${pageSize} 篇 ↑`;
      }
    } else {
      visible = matched.slice(0, 200);
      if (archiveMoreBar) archiveMoreBar.style.display = 'none';
    }

    archiveChartsGallery.style.display = visible.length ? 'grid' : 'block';
    archiveChartsGallery.innerHTML = visible.length
      ? visible.map(it => renderUnifiedArchiveCard(it, chartKeys)).join('')
      : '<p class="muted" style="padding:12px 0;">没有匹配的导读或专题图表，可尝试清空筛选条件。</p>';
    if (window.RWCommon && window.RWCommon.Feedback && typeof window.RWCommon.Feedback.autoMountHosts === 'function') {
      window.RWCommon.Feedback.autoMountHosts(archiveChartsGallery);
    }

    const totalIllustrated = sortedBlogs.filter(b => Array.isArray(b.charts) && b.charts.length > 0).length;
    if (isDefaultFeed) {
      archiveStatus.textContent = archiveChartsOnly
        ? `${archiveShowAll ? '全部' : `最新 ${Math.min(pageSize, matched.length)} 篇`}附图表导读（共 ${matched.length} 篇）`
        : `${archiveShowAll ? '全部' : `最新 ${Math.min(pageSize, matched.length)} 篇`}导读（共 ${matched.length} 篇，其中 ${totalIllustrated} 篇含附图）`;
    } else {
      archiveStatus.textContent = `${matched.length} 篇${archiveChartsOnly ? '附图表导读' : '记录'}${matched.length > 200 ? '（仅展示前 200 篇）' : ''}`;
    }
    archiveResults.classList.add('open');
    if (archiveCollapse) archiveCollapse.style.display = (q || activeArchiveCat !== defaultArchiveCat || archiveChartsOnly || activeTopicFilter || activePriorityTopic || activeTopicDocKind || activeWeekIdx >= 0) ? 'inline' : 'none';
    updateWeekBarUi();
    return;
  }
  if (archiveTable) archiveTable.style.display = '';

  const rows = [];
  const showTearsheets = Boolean(q) && !activeTopicFilter && !activeTopicDocKind && activeArchiveCat === 'blogs';
  const showEntities = false;
  const showBlogs = !activeArchiveCat || activeArchiveCat === 'blogs';

  if (showTearsheets) {
    const fbApi = window.RWCommon && window.RWCommon.Feedback;
    for (const ts of (DATA.sectorTearsheets || [])) {
      if (!inWeekRange(ts.addedDate || ts.date)) continue;
      const hay = (ts.title + ' ' + ts.summary + ' ' + ts.badge + ' ' + ts.date).toLowerCase();
      if (!q || hay.includes(q)) {
        const tsSkipped = fbApi && fbApi.getVerdict('tearsheet:' + (ts.href || ts.title || '')) === 'skip';
        rows.push(`
          <tr class="${tsSkipped ? 'is-fb-skipped' : ''}">
            <td class="mono-col">${escHtml(ts.date)}</td>
            <td>
              <a class="row-link" href="${escHtml(ts.href)}">${escHtml(ts.title)}</a>
              ${ts.summary ? '<div class="muted" style="margin-top:2px;">' + escHtml(ts.summary) + '</div>' : ''}
              <div style="margin-top:6px;">${renderTearsheetFeedbackHostHtml(ts)}</div>
            </td>
            <td class="muted src-col">${escHtml(ts.badge)}</td>
          </tr>
        `);
      }
    }
  }

  if (showEntities && !wk) {
    const subCat = activeArchiveCat?.startsWith('ent:') ? activeArchiveCat.slice(4) : null;
    for (const e of DATA.allEntities) {
      if (subCat && e.category !== subCat) continue;
      const relNames = (e.relatedEntities || []).map(r => r.name).join(' ');
      const tsText = e.tearsheet ? (e.tearsheet.title + ' ' + e.tearsheet.summary) : '';
      const hay = (e.name + ' ' + e.positioning + ' ' + e.catBadge + ' ' + relNames + ' ' + tsText + ' ' + (e.secOntology || '') + ' ' + (e.sec1 || '') + ' ' + (e.sec2 || '')).toLowerCase();
      if (!q || hay.includes(q)) {
        const ontoLinks = (e.relatedEntities || []).slice(0, 4);
        const tsBadge = e.tearsheet
          ? `<span style="margin-left:8px;color:var(--accent);font-family:var(--font-mono);font-size:11.5px;">专题报告</span>`
          : '';
        const rightMeta = e.tearsheet
          ? `<a href="${escHtml(e.tearsheet.href)}" target="_blank" rel="noopener" style="color:var(--accent);font-size:12px;">报告 ↗</a>${e.articleCount ? ' · ' + e.articleCount + ' 篇' : ''}`
          : (e.articleCount ? e.articleCount + ' 篇' : '');
        rows.push(`
          <tr>
            <td class="mono-col">主体 · ${escHtml(e.catBadge)}</td>
            <td>
              <a class="row-link" href="${escHtml(e.deepHash)}" data-open-entity="${escHtml(e.id)}">${escHtml(e.name)}</a>${tsBadge}
              <span class="muted" style="margin-left:6px;">${escHtml(e.positioning)}</span>
              ${renderOntoChipsHtml(ontoLinks)}
            </td>
            <td class="muted src-col">${rightMeta}</td>
          </tr>
        `);
      }
    }
  }

  if (showBlogs) {
    for (const b of sortedBlogs) {
      if (!inWeekRange(b.addedDate || (b.validDate ? b.rawDate : ''))) continue;
      if (activeTopicFilter && b.primaryTopic !== activeTopicFilter) continue;
      if (activeTopicDocKind && (b.docKind !== activeTopicDocKind || (activePriorityTopic && priRank(b) === 0))) continue;
      const hay = (b.title + ' ' + b.source + ' ' + b.date + ' ' + (b.primaryTopic || '') + ' ' + (b.secondaryTopics || []).join(' ') + ' ' + (b.docKindLabel || '') + ' ' + b.summary + ' ' + (b.cleanExcerpt || '') + ' ' + (b.searchKw || '') + ' ' + (b.body || '')).toLowerCase();
      if (!q || hay.includes(q)) {
        const topicBadge = b.primaryTopic
          ? `<span class="topic-sec-chip">${escHtml(b.primaryTopic)}</span>`
          : '';
        const chartBadge = (Array.isArray(b.charts) && b.charts.length > 0)
          ? `<button type="button" class="archive-chart-chip" data-open-chart="${escHtml(b.rawFile)}">附图 ${b.charts.length}</button>`
          : '';
        const upTsList = findUpgradedTearsheetsForBlog(b);
        const upgradeBadge = upTsList.length > 0
          ? `<a class="archive-upgrade-chip" href="${escHtml(upTsList[0].href)}" target="_blank" rel="noopener" title="${escHtml(upTsList[0].entityName)} 已升格为 /w 深度研究">${escHtml(upTsList[0].entityName)} /w ↗</a>`
          : '';
        const skipped = isBlogFeedbackSkipped(b);
        const skipBadge = skipped ? '<span class="rw-fb-skipped-badge">已标记归档</span>' : '';
        rows.push(`
          <tr class="${skipped ? 'is-fb-skipped' : ''}">
            <td class="mono-col">${escHtml(b.date)}</td>
            <td>
              <a class="row-link" href="${escHtml(b.deepHash)}" data-open-blog="${escHtml(b.rawFile)}">${escHtml(b.title)}</a>${topicBadge}${chartBadge}${upgradeBadge}${skipBadge}
              ${b.summary ? '<div class="muted" style="margin-top:2px;">' + escHtml(b.summary) + '</div>' : ''}
              <div style="margin-top:6px;">${renderBlogFeedbackHostHtml(b, true)}</div>
            </td>
            <td class="muted src-col" title="${escHtml(b.source)}">${escHtml(b.source)}</td>
          </tr>
        `);
      }
    }
  }

  archiveResults.classList.add('open');
  if (archiveCollapse) archiveCollapse.style.display = (q || activeArchiveCat !== defaultArchiveCat || activeTopicFilter || activePriorityTopic || activeTopicDocKind || activeWeekIdx >= 0) ? 'inline' : 'none';

  const isDefaultBlogsView = !q && activeArchiveCat === 'blogs' && !activeTopicFilter && !activeTopicDocKind && activeWeekIdx < 0;
  if (isDefaultBlogsView && rows.length > 10) {
    if (!archiveShowAll) {
      archiveStatus.textContent = `最新 10 篇导读（共 ${rows.length} 篇）`;
      archiveTbody.innerHTML = rows.slice(0, 10).join('');
      if (archiveMoreBar && archiveExpandBtn) {
        archiveMoreBar.style.display = 'flex';
        archiveExpandBtn.textContent = `展开全部 ${rows.length} 篇导读 ↓`;
      }
    } else {
      archiveStatus.textContent = `全部 ${rows.length} 篇导读`;
      archiveTbody.innerHTML = rows.join('');
      if (archiveMoreBar && archiveExpandBtn) {
        archiveMoreBar.style.display = 'flex';
        archiveExpandBtn.textContent = '仅看最新 10 篇 ↑';
      }
    }
  } else {
    if (archiveMoreBar) archiveMoreBar.style.display = 'none';
    archiveStatus.textContent = `${rows.length} 条记录`;
    archiveTbody.innerHTML = rows.slice(0, 200).join('');
  }
  if (window.RWCommon && window.RWCommon.Feedback && typeof window.RWCommon.Feedback.autoMountHosts === 'function') {
    window.RWCommon.Feedback.autoMountHosts(archiveTbody);
  }
  updateWeekBarUi();
}

archiveExpandBtn?.addEventListener('click', () => {
  archiveShowAll = !archiveShowAll;
  renderArchive();
});

archiveTbody?.addEventListener('click', ev => {
  const cBtn = ev.target.closest('[data-open-chart]');
  if (!cBtn) return;
  ev.preventDefault();
  window.dispatchEvent(new CustomEvent('rw-open-chart', { detail: cBtn.getAttribute('data-open-chart') || '' }));
});

archiveInput?.addEventListener('input', renderArchive);
archiveInput?.addEventListener('keydown', ev => { if (ev.key === 'Enter') { ev.preventDefault(); renderArchive(); } });
archiveSearchBtn?.addEventListener('click', renderArchive);
archiveClear?.addEventListener('click', () => {
  if (archiveInput) { archiveInput.value = ''; archiveInput.focus(); }
  renderArchive();
});
document.querySelectorAll('#archive-pills .pill-btn[data-acat]').forEach(btn => {
  btn.addEventListener('click', () => {
    activeArchiveCat = btn.getAttribute('data-acat');
    if (activeArchiveCat === 'blogs') archiveChartsOnly = false;
    archiveShowAll = false;
    renderArchive();
  });
});
archiveChartsOnlyBtn?.addEventListener('click', () => {
  if (activeArchiveCat !== 'blogs') {
    activeArchiveCat = 'blogs';
    archiveChartsOnly = true;
  } else {
    archiveChartsOnly = !archiveChartsOnly;
  }
  archiveShowAll = false;
  renderArchive();
});
document.querySelectorAll('#archive-topic-pills .pill-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    activeTopicFilter = btn.getAttribute('data-topic-filter') || '';
    archiveShowAll = false;
    document.querySelectorAll('#archive-topic-pills .pill-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    if (activeTopicFilter && activeArchiveCat !== 'blogs') {
      activeArchiveCat = 'blogs';
    }
    renderArchive();
  });
});
document.getElementById('archive-week-all')?.addEventListener('click', () => {
  activeWeekIdx = -1;
  archiveShowAll = false;
  renderArchive();
});
document.getElementById('archive-wk-range')?.addEventListener('click', () => {
  if (!WEEKLY_LIST.length) return;
  activeWeekIdx = activeWeekIdx < 0 ? WEEKLY_LIST.length - 1 : -1;
  archiveShowAll = false;
  renderArchive();
});
document.getElementById('archive-wk-prev')?.addEventListener('click', () => {
  if (!WEEKLY_LIST.length) return;
  activeWeekIdx = activeWeekIdx < 0 ? Math.max(0, WEEKLY_LIST.length - 2) : Math.max(0, activeWeekIdx - 1);
  archiveShowAll = false;
  renderArchive();
});
document.getElementById('archive-wk-next')?.addEventListener('click', () => {
  if (!WEEKLY_LIST.length) return;
  activeWeekIdx = activeWeekIdx < 0 ? WEEKLY_LIST.length - 1 : Math.min(WEEKLY_LIST.length - 1, activeWeekIdx + 1);
  archiveShowAll = false;
  renderArchive();
});
archiveCollapse?.addEventListener('click', () => {
  if (archiveInput) archiveInput.value = '';
  activeArchiveCat = defaultArchiveCat;
  archiveChartsOnly = false;
  activeTopicFilter = '';
  activePriorityTopic = '';
  activeTopicDocKind = '';
  activeTopicDocKindLabel = '';
  if (topicBubblesCtrl && typeof topicBubblesCtrl.clear === 'function') topicBubblesCtrl.clear();
  activeWeekIdx = -1;
  archiveShowAll = false;
  activeEntityRole = 'all';
  activeEntitySort = 'weight';
  document.querySelectorAll('#archive-topic-pills .pill-btn').forEach(b => {
    b.classList.toggle('active', (b.getAttribute('data-topic-filter') || '') === '');
  });
  renderArchive();
});

const defaultNodeId = (DATA.hubIds && DATA.hubIds[0]) || (DATA.nodes.P ? 'P' : Object.keys(DATA.nodes)[0]);
if (defaultNodeId) selectNode(defaultNodeId, false);
renderArchive();

// Topic Distribution Bubbles & Entity Industry Network (Migrated Single-Source-of-Truth Sectors)
(function initTopicAndEntityLandscape() {
  const secEl = document.getElementById('sec-landscape');
  if (!secEl) return;

  const tabs = [...secEl.querySelectorAll('.landscape-tab')];
  const paneTopics = document.getElementById('pane-topics');
  const paneNet = document.getElementById('pane-network');
  const paneStack = document.getElementById('pane-stack');
  const paneFocus = secEl.querySelector('#sec-focus');
  let networkBuilt = false;
  let stackBuilt = false;

  const stackData = DATA.engineeringStack || { totalClaims: 0, blogCount: 0, layers: [], multiLayerEntities: [], blogLatentEdges: {}, entityLatentEdges: [] };
  const stackCanvasEl = document.getElementById('stack-canvas-wrap');
  const stackDrawerEl = document.getElementById('stack-detail-drawer');
  const LAYER_PALETTE = ['#22543d', '#8f4310', '#2c5268', '#6b4c7a', '#7a5c1e', '#4c5652'];
  const SLOT_COLORS = ['#22543d', '#8f4310', '#2c5268'];

  const stackState = {
    couplingBasis: 'auto', // 'auto' | 'entity' | 'blog'
    couplingSort: 'cluster', // 'cluster' | 'layer'
    lockedEntityKey: null,
    lockedLayerId: null,
    lockedClusterKey: null,
    lockedClaimId: null,
    lockedPair: null,
    lockedArchetypeId: null,
  };

  function shortPatLabel(label, maxLen = 8) {
    const s = String(label || '').replace(/（.*?）|(.*?)/g, '').trim();
    return s.length > maxLen ? s.slice(0, maxLen) + '…' : s;
  }
  function shortLayerLabel(label) {
    const s = String(label || '').trim();
    return s.length > 8 ? s.slice(0, 8) + '…' : s;
  }

  function buildStackViewModel() {
    const layers = (stackData.layers || []).map((l, idx) => {
      const claims = (l.claims || []).slice();
      const patMap = new Map();
      for (const p of (l.patternSummary || [])) {
        patMap.set(p.patternId, { ...p, claims: [], entitySet: new Set(), blogSet: new Set() });
      }
      for (const c of claims) {
        if (!patMap.has(c.patternId)) {
          patMap.set(c.patternId, { patternId: c.patternId, patternLabel: c.patternLabel, count: 0, pct: 0, claims: [], entitySet: new Set(), blogSet: new Set() });
        }
        const pm = patMap.get(c.patternId);
        pm.claims.push(c);
        pm.entitySet.add(c.entityKey);
        if (c.blogFile) pm.blogSet.add(c.blogFile);
      }
      const patterns = [...patMap.values()].filter(p => p.claims.length > 0).sort((a, b) => b.claims.length - a.claims.length);
      const totalC = claims.length;
      patterns.forEach((p, rank) => {
        p.rank = rank;
        p.count = p.claims.length;
        p.pct = totalC ? Math.round((p.count / totalC) * 100) : 0;
        p.entityCount = p.entitySet.size;
      });
      const K = Math.max(patterns.length, 3);
      function calcEntropy(counts) {
        const tot = counts.reduce((a, b) => a + b, 0);
        if (!tot) return 1;
        let h = 0;
        const denom = tot + 0.5 * K;
        for (let i = 0; i < K; i += 1) {
          const c = counts[i] || 0;
          const p = (c + 0.5) / denom;
          h -= p * Math.log(p);
        }
        return h / Math.log(K);
      }
      const entPats = new Map();
      for (const c of claims) {
        if (!entPats.has(c.entityKey)) entPats.set(c.entityKey, { name: c.entity, pats: new Set(), count: 0 });
        const ep = entPats.get(c.entityKey);
        ep.pats.add(c.patternId);
        ep.count += 1;
      }
      const hedging = [];
      for (const [ek, v] of entPats.entries()) {
        if (v.pats.size >= 2) hedging.push({ entityKey: ek, entity: v.name, patternCount: v.pats.size, claimCount: v.count });
      }
      return {
        idx,
        code: `L${idx + 1}`,
        seqCode: `L0${idx + 1}`,
        color: LAYER_PALETTE[idx % LAYER_PALETTE.length],
        id: l.id,
        label: l.label,
        count: totalC,
        uniqueEntityCount: new Set(claims.map(c => c.entityKey)).size,
        patterns,
        claims,
        entropyClaim: calcEntropy(patterns.map(p => p.count)),
        entropyEntity: calcEntropy(patterns.map(p => p.entityCount)),
        hedging,
      };
    });

    const entMap = new Map();
    const blogMap = new Map();
    const claimById = new Map();
    for (const L of layers) {
      for (const c of L.claims) {
        claimById.set(c.claimId, c);
        if (!entMap.has(c.entityKey)) {
          entMap.set(c.entityKey, { entityKey: c.entityKey, entity: c.entity, layers: new Map(), layerPats: new Map(), claims: [] });
        }
        const em = entMap.get(c.entityKey);
        em.claims.push(c);
        if (!em.layers.has(L.id)) em.layers.set(L.id, []);
        em.layers.get(L.id).push(c);
        if (!em.layerPats.has(L.id)) em.layerPats.set(L.id, new Set());
        em.layerPats.get(L.id).add(c.patternId);

        if (c.blogFile) {
          if (!blogMap.has(c.blogFile)) {
            blogMap.set(c.blogFile, { blogFile: c.blogFile, title: c.blogDisplayTitle || c.blogTitle || c.blogFile, deepHash: c.blogDeepHash, layers: new Map(), layerPats: new Map(), claims: [] });
          }
          const bm = blogMap.get(c.blogFile);
          bm.claims.push(c);
          if (!bm.layers.has(L.id)) bm.layers.set(L.id, []);
          bm.layers.get(L.id).push(c);
          if (!bm.layerPats.has(L.id)) bm.layerPats.set(L.id, new Set());
          bm.layerPats.get(L.id).add(c.patternId);
        }
      }
    }
    const entities = [...entMap.values()].map(e => ({ ...e, layersCount: e.layers.size, claimCount: e.claims.length }))
      .sort((a, b) => (b.layersCount - a.layersCount) || (b.claimCount - a.claimCount) || a.entity.localeCompare(b.entity));
    const blogs = [...blogMap.values()].map(b => ({ ...b, layersCount: b.layers.size, claimCount: b.claims.length }));
    const multiEntities = entities.filter(e => e.layersCount >= 2);
    const layerById = new Map(layers.map(L => [L.id, L]));
    const nodes = [];
    layers.forEach((L, li) => {
      L.patterns.forEach(p => {
        nodes.push({ idx: nodes.length, key: `${L.id}::${p.patternId}`, layer: L, layerIdx: li, pattern: p });
      });
    });

    function computeCoupling(basis) {
      const units = basis === 'blog' ? blogs : entities;
      const multiUnits = units.filter(u => u.layers.size >= 2);
      const N = Math.max(1, multiUnits.length);
      const uSets = nodes.map(nd => {
        const s = new Set();
        multiUnits.forEach((u, idx) => {
          const lp = u.layerPats.get(nd.layer.id);
          if (lp && lp.has(nd.pattern.patternId)) s.add(idx);
        });
        return s;
      });
      const unitPatternSpan = multiUnits.map(u => {
        let tot = 0;
        for (const s of u.layerPats.values()) tot += s.size;
        return Math.max(2, tot);
      });
      const P = nodes.length;
      const mat = Array.from({ length: P }, () => Array(P).fill(null));
      const pairs = [];
      const zeroGaps = [];
      let pairsGe2 = 0;
      for (let i = 0; i < P; i += 1) {
        for (let j = 0; j < P; j += 1) {
          if (i === j) {
            mat[i][j] = { type: 'diag', count: nodes[i].pattern.count, unitCount: uSets[i].size };
            continue;
          }
          if (nodes[i].layer.id === nodes[j].layer.id) {
            const hedgeCo = [...(nodes[i].layer.hedging || [])].filter(h => {
              const em = entMap.get(h.entityKey);
              const lp = em && em.layerPats.get(nodes[i].layer.id);
              return lp && lp.has(nodes[i].pattern.patternId) && lp.has(nodes[j].pattern.patternId);
            }).length;
            mat[i][j] = { type: 'sameLayer', hedgeCo };
            continue;
          }
          let co = 0;
          let invW = 0;
          for (const uid of uSets[i]) {
            if (uSets[j].has(uid)) {
              co += 1;
              invW += 1 / (unitPatternSpan[uid] - 1);
            }
          }
          const fa = uSets[i].size;
          const fb = uSets[j].size;
          const denom = Math.sqrt(Math.max(1, fa * (N - fa) * fb * (N - fb)));
          const phi = denom > 0 ? (co * N - fa * fb) / denom : 0;
          const jacc = (fa + fb - co) > 0 ? co / (fa + fb - co) : 0;
          const pmi = (fa && fb && co) ? Math.log2((co * N) / (fa * fb)) : 0;
          const condAB = fa > 0 ? Math.round((co / fa) * 100) : 0;
          const condBA = fb > 0 ? Math.round((co / fb) * 100) : 0;
          if (i < j && co >= 2) pairsGe2 += 1;
          const cell = { type: 'cross', co, invW, fa, fb, phi, jacc, pmi, condAB, condBA, N, i, j };
          mat[i][j] = cell;
          if (i < j && co > 0) pairs.push(cell);
          if (i < j && co === 0 && fa >= 4 && fb >= 4) zeroGaps.push(cell);
        }
      }
      pairs.sort((a, b) => (b.phi * Math.log(1 + b.co) - a.phi * Math.log(1 + a.co)) || (b.co - a.co));
      zeroGaps.sort((a, b) => (b.fa * b.fb) - (a.fa * a.fb));
      return { basis, multiCount: multiUnits.length, uSets, mat, pairs, zeroGaps, pairsGe2 };
    }

    const entStats = computeCoupling('entity');
    const blogStats = computeCoupling('blog');

    function buildClusters(stats, sortMode) {
      let perm = nodes.map((_, i) => i);
      const clusters = [];
      if (sortMode === 'cluster' && stats.pairsGe2 >= 2) {
        const groups = nodes.map((_, i) => [i]);
        const groupOf = new Map(nodes.map((_, i) => [i, i]));
        const edges = stats.pairs.filter(p => p.phi > 0.12 && p.co >= 2).sort((a, b) => b.phi - a.phi);
        for (const e of edges) {
          const gi = groupOf.get(e.i);
          const gj = groupOf.get(e.j);
          if (gi === gj) continue;
          const g1 = groups[gi];
          const g2 = groups[gj];
          if (!g1 || !g2 || g1.length + g2.length > 6) continue;
          groups[gi] = g1.concat(g2);
          groups[gj] = null;
          g2.forEach(x => groupOf.set(x, gi));
        }
        const finalGroups = groups
          .filter(Boolean)
          .map(g => g.slice().sort((a, b) => (nodes[a].layerIdx - nodes[b].layerIdx) || (nodes[b].pattern.count - nodes[a].pattern.count) || (a - b)))
          .sort((a, b) => (b.length - a.length) || (nodes[a[0]].layerIdx - nodes[b[0]].layerIdx) || (a[0] - b[0]));
        perm = [];
        for (const g of finalGroups) {
          const start = perm.length;
          perm.push(...g);
          if (g.length >= 2) {
            const cid = `C${clusters.length + 1}`;
            const unitCounts = new Map();
            const units = stats.basis === 'blog' ? blogs : entities;
            g.forEach(ni => {
              for (const uid of stats.uSets[ni]) {
                unitCounts.set(uid, (unitCounts.get(uid) || 0) + 1);
              }
            });
            const multiUnits = units.filter(u => u.layers.size >= 2);
            const coreUnits = [...unitCounts.entries()]
              .filter(([, cnt]) => cnt >= 2)
              .sort((a, b) => b[1] - a[1])
              .map(([uid, cnt]) => ({ unit: multiUnits[uid], hitCount: cnt }));
            const layerSpan = new Set(g.map(ni => nodes[ni].layer.id)).size;
            clusters.push({ id: cid, start, end: perm.length - 1, indices: g, coreUnits, layerSpan });
          }
        }
      }
      return { perm, clusters };
    }

    return { layers, entities, multiEntities, blogs, claimById, layerById, nodes, entStats, blogStats, buildClusters };
  }

  let stackModel = buildStackViewModel();
  let stackModelLayerCount = stackModel.layers.length;
  function ensureStackModel() {
    const liveLayers = Array.isArray(stackData.layers) ? stackData.layers.length : 0;
    if (liveLayers !== stackModelLayerCount) {
      stackModel = buildStackViewModel();
      stackModelLayerCount = stackModel.layers.length;
    }
    return stackModel;
  }

  function getActiveCouplingContext() {
    const entPairs = stackModel.entStats.pairsGe2;
    const useBasis = stackState.couplingBasis === 'auto'
      ? (entPairs >= 4 ? 'entity' : 'blog')
      : stackState.couplingBasis;
    const stats = useBasis === 'blog' ? stackModel.blogStats : stackModel.entStats;
    const autoDegraded = stackState.couplingBasis === 'auto' && useBasis === 'blog';
    const { perm, clusters } = stackModel.buildClusters(stats, stackState.couplingSort);
    return { useBasis, stats, autoDegraded, entPairs, perm, clusters };
  }

  function clearStackLocks() {
    stackState.lockedEntityKey = null;
    stackState.lockedLayerId = null;
    stackState.lockedClusterKey = null;
    stackState.lockedClaimId = null;
    stackState.lockedPair = null;
    stackState.lockedArchetypeId = null;
  }

  function updateStackTopPills() {
    document.querySelectorAll('#stack-coupling-controls [data-sc-basis]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-sc-basis') === stackState.couplingBasis);
    });
    document.querySelectorAll('#stack-coupling-controls [data-sc-sort]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-sc-sort') === stackState.couplingSort);
    });
    document.querySelectorAll('#stack-entity-pills .pill-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-sentity') === stackState.lockedEntityKey);
    });
    const entSel = document.getElementById('stack-entity-select');
    if (entSel) {
      const hasOpt = [...entSel.options].some(o => o.value === stackState.lockedEntityKey);
      entSel.value = hasOpt ? stackState.lockedEntityKey : '';
    }
    const stackResetBtn = document.getElementById('stack-reset-btn');
    if (stackResetBtn) {
      const hasStackSel = Boolean(
        stackState.lockedEntityKey || stackState.lockedLayerId || stackState.lockedClusterKey ||
        stackState.lockedClaimId || stackState.lockedPair || stackState.lockedArchetypeId ||
        stackState.couplingSort !== 'cluster' || stackState.couplingBasis !== 'auto'
      );
      stackResetBtn.style.display = hasStackSel ? 'inline-block' : 'none';
    }
  }

  function formatPairReadout(ndA, ndB, cell, useBasis) {
    const unitWord = useBasis === 'blog' ? '篇文献' : '家主体';
    const la = `[${ndA.layer.code}] ${shortPatLabel(ndA.pattern.patternLabel)}`;
    const lb = `[${ndB.layer.code}] ${shortPatLabel(ndB.pattern.patternLabel)}`;
    if (cell.co === 0) {
      return `${la}(${cell.fa}${unitWord}) 与 ${lb}(${cell.fb}${unitWord})：0 ${unitWord}同时采用（高边际零共现 — 点击右侧对照各自阵营）`;
    }
    const phiStr = (cell.phi >= 0 ? '+' : '') + cell.phi.toFixed(2);
    const strength = cell.phi >= 0.3 ? '强绑定' : cell.phi >= 0.12 ? '正相关' : '弱共现';
    return `${la} ↔ ${lb}：${cell.co} ${unitWord}同时采用（${strength} φ=${phiStr}；选前者中有 ${cell.condAB}% 也选后者）— 点击右侧对读`;
  }

  function renderCouplingCanvas(ctx) {
    const { useBasis, stats, autoDegraded, entPairs, perm, clusters } = ctx;
    const isMobile = window.innerWidth <= 680;
    const unitWord = useBasis === 'blog' ? '篇文献' : '家主体';
    const traceEnt = stackState.lockedEntityKey ? stackModel.entities.find(e => e.entityKey === stackState.lockedEntityKey) : null;
    const traceHitIdx = new Set();
    if (traceEnt) {
      stackModel.nodes.forEach((nd, i) => {
        const lp = traceEnt.layerPats.get(nd.layer.id);
        if (lp && lp.has(nd.pattern.patternId)) traceHitIdx.add(i);
      });
    }

    const ctrlHtml = `
      ${autoDegraded ? `<div class="stack-basis-note">当前赛道以单层专精为主（实体跨层两两共现 ≥2 的组合数为 ${entPairs}），已自动切至「文献共现」；同一篇文献并置讨论两条路线，不等价于同一家公司同时采用。</div>` : ''}
      <div class="stack-layer-key" aria-label="工程层色点索引">
        <span style="color:var(--faint);">层色标：</span>
        ${stackModel.layers.map(L => `<button type="button" class="stack-layer-btn${stackState.lockedLayerId === L.id ? ' is-active' : ''}" data-sc-layer="${escHtml(L.id)}"><span class="stack-dot" style="background:${L.color};"></span>${escHtml(L.code)} ${escHtml(shortLayerLabel(L.label))}</button>`).join('')}
        <span class="muted" style="margin-left:auto;font-size:11px;font-family:var(--font-mono);">${useBasis === 'blog' ? '口径：文献同现' : '口径：实体跨层共现'} · ${stats.multiCount} 多层样本</span>
      </div>
    `;

    if (isMobile) {
      const mobileClusters = clusters.map(cl => {
        const names = cl.indices.map(ni => `[${stackModel.nodes[ni].layer.code}] ${shortPatLabel(stackModel.nodes[ni].pattern.patternLabel, 9)}`).join(' + ');
        return `<div class="stack-cluster-card" data-sc-arch="${escHtml(cl.id)}">
          <div style="display:flex;justify-content:space-between;font-size:12px;"><span>流派 ${escHtml(cl.id)}（${cl.indices.length} 条 · 跨 ${cl.layerSpan} 层）</span><span style="font-family:var(--font-mono);color:var(--accent);">${cl.coreUnits.length} 主要${useBasis === 'blog' ? '文献' : '主体'}</span></div>
          <div style="font-size:11.5px;color:var(--muted);margin-top:3px;">${escHtml(names)}</div>
        </div>`;
      }).join('');
      const mobilePairs = stats.pairs.slice(0, 8).map(pr => {
        const ndA = stackModel.nodes[pr.i];
        const ndB = stackModel.nodes[pr.j];
        return `<div class="stack-pair-card" data-sc-pair="${pr.i}::${pr.j}">
          <div>${escHtml(ndA.layer.code)} ${escHtml(shortPatLabel(ndA.pattern.patternLabel, 9))} ↔ ${escHtml(ndB.layer.code)} ${escHtml(shortPatLabel(ndB.pattern.patternLabel, 9))}</div>
          <div style="font-size:11px;font-family:var(--font-mono);color:var(--accent);margin-top:2px;">${pr.co} ${unitWord} · φ=${(pr.phi >= 0 ? '+' : '') + pr.phi.toFixed(2)} · 选前→后 ${pr.condAB}%</div>
        </div>`;
      }).join('');
      const mobileGaps = stats.zeroGaps.slice(0, 4).map(pr => {
        const ndA = stackModel.nodes[pr.i];
        const ndB = stackModel.nodes[pr.j];
        return `<div class="stack-pair-card is-gap" data-sc-pair="${pr.i}::${pr.j}">
          <div>${escHtml(ndA.layer.code)} ${escHtml(shortPatLabel(ndA.pattern.patternLabel, 9))} (${pr.fa}) × ${escHtml(ndB.layer.code)} ${escHtml(shortPatLabel(ndB.pattern.patternLabel, 9))} (${pr.fb})</div>
          <div style="font-size:11px;color:#8f4310;margin-top:2px;">各自常见但 0 共现（点选对照阵营）</div>
        </div>`;
      }).join('');
      stackCanvasEl.innerHTML = `${ctrlHtml}<div class="stack-mobile-cards">${mobileClusters}${mobilePairs}${mobileGaps}</div>`;
      bindCouplingDomEvents(ctx);
      return;
    }

    const P = stackModel.nodes.length;
    const labelW = 192;
    const W = 680;
    const cellSize = Math.max(22, Math.min(28, Math.floor((W - labelW - 20) / Math.max(1, P))));
    const matW = P * cellSize;
    const topH = 30;
    const H = topH + matW + 10;

    let svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="跨层路线下三角耦合流派矩阵">
      <defs>
        <pattern id="sc-same-layer" width="5" height="5" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
          <rect width="5" height="5" fill="#f1efe8" />
          <line x1="0" y1="0" x2="0" y2="5" stroke="#d9d3c5" stroke-width="1.2" />
        </pattern>
      </defs>`;

    svg += `<g id="sc-crosshairs" pointer-events="none"></g>`;

    // Column indices & layer dots tucked right above each diagonal cell
    perm.forEach((origIdx, colPos) => {
      const cx = labelW + colPos * cellSize + cellSize / 2;
      const diagY = topH + colPos * cellSize;
      const nd = stackModel.nodes[origIdx];
      svg += `<circle cx="${cx}" cy="${diagY - 17}" r="3" fill="${nd.layer.color}" />
        <text x="${cx}" y="${diagY - 5}" font-size="9.5" font-family="var(--font-mono)" text-anchor="middle" fill="#4b524c">${String(colPos + 1).padStart(2, '0')}</text>`;
    });

    perm.forEach((origI, rPos) => {
      const ndI = stackModel.nodes[origI];
      const ry = topH + rPos * cellSize;
      const isRowEntLit = traceHitIdx.has(origI);
      const tipRow = `[${ndI.layer.code}] ${ndI.layer.label} · ${ndI.pattern.patternLabel}（占本层 ${ndI.pattern.pct}%，共 ${ndI.pattern.count} 条 / ${ndI.pattern.entityCount} 主体）`;
      svg += `<g class="sc-row-label" data-sc-row="${rPos}" data-sc-pat="${escHtml(ndI.key)}" data-tip="${escHtml(tipRow)}" style="cursor:pointer;transition:opacity 120ms ease;">
        <rect class="sc-row-bg" x="0" y="${ry + 1}" width="${labelW - 4}" height="${cellSize - 2}" rx="2" fill="transparent" />
        <text x="3" y="${ry + cellSize * 0.66}" font-size="9.5" font-family="var(--font-mono)" fill="#4b524c">${String(rPos + 1).padStart(2, '0')}</text>
        <circle cx="23" cy="${ry + cellSize * 0.52}" r="3.2" fill="${ndI.layer.color}" />
        <text x="31" y="${ry + cellSize * 0.66}" font-size="11" fill="${isRowEntLit ? '#a6462e' : '#171c19'}">${escHtml(shortPatLabel(ndI.pattern.patternLabel, 8))}</text>
        <text x="${labelW - 9}" y="${ry + cellSize * 0.66}" font-size="10" font-family="var(--font-mono)" text-anchor="end" fill="#4b524c">${ndI.pattern.pct}%</text>
      </g>`;

      perm.forEach((origJ, cPos) => {
        if (cPos > rPos) return; // Lower-triangular + diagonal only
        const cx = labelW + cPos * cellSize;
        const cell = stats.mat[origI][origJ];
        const ndJ = stackModel.nodes[origJ];
        const isPairLocked = stackState.lockedPair && ((stackState.lockedPair.i === origI && stackState.lockedPair.j === origJ) || (stackState.lockedPair.i === origJ && stackState.lockedPair.j === origI));
        const isEntHighlight = traceHitIdx.has(origI) && traceHitIdx.has(origJ);

        if (cell.type === 'diag') {
          svg += `<g class="sc-diag" data-sc-pat="${escHtml(ndI.key)}" data-sc-pos="${rPos}:${cPos}" data-tip="${escHtml('[' + ndI.layer.code + '] ' + ndI.pattern.patternLabel + '：共 ' + cell.count + ' 条切片（占该层 ' + ndI.pattern.pct + '% / ' + ndI.pattern.entityCount + ' 家主体）— 点击右侧看明细与强耦合拍档')}" style="cursor:pointer;">
            <rect x="${cx}" y="${ry}" width="${cellSize}" height="${cellSize}" fill="#e9e5db" stroke="${isEntHighlight ? '#a6462e' : '#ccc6b8'}" stroke-width="${isEntHighlight ? 1.8 : 0.7}" />
            <text x="${cx + cellSize / 2}" y="${ry + cellSize * 0.66}" font-size="10.5" font-family="var(--font-mono)" text-anchor="middle" fill="#171c19">${cell.count}</text>
          </g>`;
        } else if (cell.type === 'sameLayer') {
          const tip = `同属「${ndI.layer.label}」（同层两条路线不计入跨层耦合${cell.hedgeCo ? '；当前有 ' + cell.hedgeCo + ' 家主体在同层双押这两条' : ''}）`;
          svg += `<rect class="sc-same" data-sc-pos="${rPos}:${cPos}" data-tip="${escHtml(tip)}" x="${cx}" y="${ry}" width="${cellSize}" height="${cellSize}" fill="url(#sc-same-layer)" stroke="#e4dfd4" stroke-width="0.6" />`;
        } else {
          const isZeroGap = cell.co === 0 && cell.fa >= 4 && cell.fb >= 4;
          const alpha = cell.co >= 2 ? Math.min(0.88, Math.max(0.22, 0.18 + Math.max(0, cell.phi) * 0.95)) : 0;
          const bg = cell.co >= 2
            ? `rgba(34, 84, 61, ${alpha.toFixed(2)})`
            : isZeroGap ? 'rgba(143, 67, 16, 0.10)' : '#faf9f5';
          const textCol = alpha >= 0.48 ? '#f8f7f2' : '#171c19';
          const tip = formatPairReadout(ndI, ndJ, cell, useBasis);
          svg += `<g class="sc-cell" data-sc-pair="${origI}::${origJ}" data-sc-pos="${rPos}:${cPos}" data-tip="${escHtml(tip)}" style="cursor:pointer;">
            <rect x="${cx}" y="${ry}" width="${cellSize}" height="${cellSize}" fill="${bg}" stroke="${isPairLocked || isEntHighlight ? '#a6462e' : '#e4dfd4'}" stroke-width="${isPairLocked || isEntHighlight ? 1.9 : 0.6}" />
            ${cell.co >= 2 ? `<text x="${cx + cellSize / 2}" y="${ry + cellSize * 0.66}" font-size="11" font-family="var(--font-mono)" text-anchor="middle" fill="${textCol}">${cell.co}</text>` : ''}
            ${cell.co === 1 ? `<circle cx="${cx + cellSize / 2}" cy="${ry + cellSize / 2}" r="2.6" fill="#9eb3a7" />` : ''}
            ${isZeroGap ? `<text x="${cx + cellSize / 2}" y="${ry + cellSize * 0.66}" font-size="10.5" text-anchor="middle" fill="#8f4310">×</text>` : ''}
          </g>`;
        }
      });
    });

    // Lower-triangular stepped cluster contour + snug corner tag in freed upper-right whitespace
    clusters.forEach(cl => {
      const s = cl.start;
      const e = cl.end;
      const x0 = labelW + s * cellSize;
      const y0 = topH + s * cellSize;
      const yBot = topH + (e + 1) * cellSize;
      let pts = [`${x0} ${y0}`];
      for (let k = s; k <= e; k += 1) {
        const xR = labelW + (k + 1) * cellSize;
        const yT = topH + k * cellSize;
        const yB = topH + (k + 1) * cellSize;
        pts.push(`${xR} ${yT}`, `${xR} ${yB}`);
      }
      pts.push(`${x0} ${yBot}`);
      const isArchLocked = stackState.lockedArchetypeId === cl.id;
      const strokeCol = isArchLocked ? '#8f4310' : '#22543d';
      svg += `<polygon points="${pts.join(' ')}" fill="none" stroke="${strokeCol}" stroke-width="${isArchLocked ? 2 : 1.6}" pointer-events="none" />`;

      const tagText = `${cl.id} · ${cl.indices.length}路线 · 跨${cl.layerSpan}层`;
      // Tuck corner tag to the right of column (s+1) where diagonal header only occupies (s+1, s)
      const xTry = labelW + (s + 2) * cellSize + 10;
      const yRow = topH + s * cellSize + cellSize * 0.65;
      if (xTry + 118 <= W) {
        svg += `<g class="sc-arch-hit" data-sc-arch="${escHtml(cl.id)}" data-tip="${escHtml(cl.id + ' 自动聚类流派（含 ' + cl.indices.length + ' 条路线、跨 ' + cl.layerSpan + ' 个工程层）— 点击右侧看全栈档案')}" style="cursor:pointer;">
          <line x1="${labelW + (s + 1) * cellSize + 2}" y1="${topH + s * cellSize + cellSize * 0.5}" x2="${xTry - 4}" y2="${topH + s * cellSize + cellSize * 0.5}" stroke="${strokeCol}" stroke-width="0.9" stroke-dasharray="2 2" />
          <text x="${xTry}" y="${yRow}" font-size="10.5" font-family="var(--font-mono)" fill="${strokeCol}">${escHtml(tagText)}</text>
        </g>`;
      } else {
        // Bottom cluster near right edge: place neatly 2 rows above cluster start in wide-open right half
        const anchorRow = Math.max(0, s - 2);
        const yFallback = topH + anchorRow * cellSize + cellSize * 0.65;
        const cornerX = labelW + (s + 1) * cellSize;
        const cornerY = topH + s * cellSize;
        svg += `<g class="sc-arch-hit" data-sc-arch="${escHtml(cl.id)}" data-tip="${escHtml(cl.id + ' 自动聚类流派（含 ' + cl.indices.length + ' 条路线、跨 ' + cl.layerSpan + ' 个工程层）— 点击右侧看全栈档案')}" style="cursor:pointer;">
          <line x1="${cornerX}" y1="${cornerY}" x2="${W - 118}" y2="${yFallback - 3}" stroke="${strokeCol}" stroke-width="0.9" stroke-dasharray="2 2" />
          <text x="${W - 4}" y="${yFallback}" font-size="10.5" font-family="var(--font-mono)" text-anchor="end" fill="${strokeCol}">${escHtml(tagText)}</text>
        </g>`;
      }
    });
    svg += `</svg>`;

    stackCanvasEl.innerHTML = `
      ${ctrlHtml}
      <div class="stack-svg-stage">${svg}</div>
      <div class="stack-read-key" id="stack-read-key">
        <span><span class="stack-swatch" style="background:#e9e5db;border-color:#ccc6b8;"></span>灰底=单路线总条数</span>
        <span><span class="stack-swatch" style="background:#22543d;"></span>绿底=跨层共现主体数</span>
        <span><span class="stack-swatch" style="background:rgba(143,67,16,0.12);border-color:#8f4310;"></span>赭色 ×=各自常见但0共现</span>
      </div>
    `;

    bindCouplingDomEvents(ctx, { labelW, topH, cellSize, matW, P });
  }

  function bindCouplingDomEvents(ctx, geom) {
    stackCanvasEl.querySelectorAll('[data-sc-layer]').forEach(btn => {
      btn.addEventListener('click', () => {
        const lid = btn.getAttribute('data-sc-layer');
        clearStackLocks();
        stackState.lockedLayerId = lid;
        renderStackView();
      });
    });
    stackCanvasEl.querySelectorAll('[data-sc-ent]').forEach(btn => {
      btn.addEventListener('click', () => {
        const ek = btn.getAttribute('data-sc-ent');
        clearStackLocks();
        stackState.lockedEntityKey = ek;
        renderStackView();
      });
    });
    stackCanvasEl.querySelectorAll('[data-sc-arch]').forEach(el => {
      el.addEventListener('mouseenter', () => {
        const ro = document.getElementById('stack-hover-readout');
        if (ro) ro.firstElementChild.textContent = el.getAttribute('data-tip') || '';
      });
      el.addEventListener('click', () => {
        clearStackLocks();
        stackState.lockedArchetypeId = el.getAttribute('data-sc-arch');
        renderStackView();
      });
    });
    stackCanvasEl.querySelectorAll('[data-sc-pat]').forEach(el => {
      el.addEventListener('mouseenter', () => {
        const ro = document.getElementById('stack-hover-readout');
        if (ro) ro.firstElementChild.textContent = el.getAttribute('data-tip') || '';
      });
      el.addEventListener('click', () => {
        clearStackLocks();
        stackState.lockedClusterKey = el.getAttribute('data-sc-pat');
        renderStackView();
      });
    });

    const crossLayer = document.getElementById('sc-crosshairs');
    const rowLabels = [...stackCanvasEl.querySelectorAll('.sc-row-label')];
    function showCrosshair(posStr) {
      if (!crossLayer || !geom || !posStr) return;
      const [r, c] = posStr.split(':').map(Number);
      const yRow = geom.topH + r * geom.cellSize;
      const xCol = geom.labelW + c * geom.cellSize;
      const rowBandW = (r + 1) * geom.cellSize;
      const colBandH = (geom.P - c) * geom.cellSize;
      crossLayer.innerHTML = `
        <rect x="${geom.labelW}" y="${yRow}" width="${rowBandW}" height="${geom.cellSize}" fill="rgba(250, 240, 200, 0.55)" />
        <rect x="${xCol}" y="${geom.topH + c * geom.cellSize}" width="${geom.cellSize}" height="${colBandH}" fill="rgba(250, 240, 200, 0.55)" />
      `;
      rowLabels.forEach(rl => {
        const idx = Number(rl.getAttribute('data-sc-row'));
        const hit = idx === r || idx === c;
        rl.style.opacity = hit ? '1' : '0.32';
        const bg = rl.querySelector('.sc-row-bg');
        if (bg) bg.setAttribute('fill', hit ? '#faf0c8' : 'transparent');
      });
    }
    function hideCrosshair() {
      if (crossLayer) crossLayer.innerHTML = '';
      rowLabels.forEach(rl => {
        rl.style.opacity = '1';
        const bg = rl.querySelector('.sc-row-bg');
        if (bg) bg.setAttribute('fill', 'transparent');
      });
    }

    stackCanvasEl.querySelectorAll('[data-sc-pos]').forEach(el => {
      el.addEventListener('mouseenter', () => {
        showCrosshair(el.getAttribute('data-sc-pos'));
        const ro = document.getElementById('stack-hover-readout');
        if (ro) ro.firstElementChild.textContent = el.getAttribute('data-tip') || '';
      });
      el.addEventListener('mouseleave', hideCrosshair);
    });

    stackCanvasEl.querySelectorAll('[data-sc-pair]').forEach(el => {
      el.addEventListener('click', () => {
        const [i, j] = el.getAttribute('data-sc-pair').split('::').map(Number);
        clearStackLocks();
        stackState.lockedPair = { i, j };
        renderStackView();
      });
    });
  }

  function renderStackClaimCard(c) {
    return `<div class="pnp-art-row">
      <div class="pnp-art-meta">${escHtml(c.layerLabel)} · ${escHtml(c.patternLabel)} · ${escHtml(c.blogDate || '')}</div>
      <div class="pnp-art-ttl">
        <button type="button" class="pnp-row-btn" data-jump-claim="${escHtml(c.claimId)}">${escHtml(c.system)}</button>
        <span class="muted" style="font-size:11.5px;">（${escHtml(c.entity)}）</span>
        · <a href="${escHtml(c.blogDeepHash)}" data-open-blog="${escHtml(c.blogFile)}">导读 ↗</a>
      </div>
      <div class="muted" style="font-size:12px;">${escHtml(c.mechanism)}${c.metric ? '（实测/取舍：' + escHtml(c.metric) + '）' : ''}</div>
    </div>`;
  }

  function renderStackDrawer(ctx) {
    if (!stackDrawerEl) return;
    const { useBasis, stats, clusters } = ctx || getActiveCouplingContext();
    const unitWord = useBasis === 'blog' ? '篇文献' : '家主体';
    const clearBtnHtml = '<button type="button" class="btn-secondary" id="stack-drawer-clear">← 概览</button>';

    if (stackState.lockedClaimId) {
      const c = stackModel.claimById.get(stackState.lockedClaimId);
      if (c) {
        const layerObj = stackModel.layerById.get(c.layerId);
        const sameEntClaims = stackModel.layers.flatMap(l => l.claims).filter(x => x.entityKey === c.entityKey);
        const peers = (layerObj ? layerObj.claims : []).filter(x => x.claimId !== c.claimId).slice(0, 14);
        stackDrawerEl.innerHTML = `
          <div class="drawer-head">
            <div>
              <h3 class="drawer-title">${escHtml(c.system)} <span class="muted" style="font-size:12.5px;">${escHtml(c.entity)}</span></h3>
              <div class="drawer-sub">${escHtml(c.layerLabel)} · ${escHtml(c.patternLabel)}</div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <a href="${escHtml(c.blogDeepHash)}" class="btn-primary" data-open-blog="${escHtml(c.blogFile)}">导读 ↗</a>
              ${clearBtnHtml}
            </div>
          </div>
          <div class="drawer-scroll">
            <div class="stack-drawer-mech">
              <div>${escHtml(c.mechanism)}</div>
              ${c.metric ? `<div class="stack-drawer-metric">实测 / 取舍：${escHtml(c.metric)}</div>` : ''}
            </div>
            <div class="pnp-art-row" style="padding:6px 0;">
              <div class="pnp-art-meta">${escHtml(c.blogDate || '')} · 出处导读</div>
              <div class="pnp-art-ttl"><a class="row-link" href="${escHtml(c.blogDeepHash)}" data-open-blog="${escHtml(c.blogFile)}">${escHtml(c.blogDisplayTitle || c.blogTitle)}</a></div>
            </div>
            ${sameEntClaims.length > 1 ? `<div class="pnp-subhead">${escHtml(c.entity)} 跨层架构切片（${sameEntClaims.length}）</div><div class="pnp-art-list">${sameEntClaims.map(x => `<div class="pnp-art-row"><div class="pnp-art-meta">${escHtml(x.layerLabel)} · ${escHtml(x.patternLabel)}</div><div class="pnp-art-ttl">${x.claimId === c.claimId ? escHtml(x.system) + '（当前）' : `<button type="button" class="pnp-row-btn" data-jump-claim="${escHtml(x.claimId)}">${escHtml(x.system)} →</button>`}</div></div>`).join('')}</div>` : ''}
            ${peers.length ? `<div class="pnp-subhead">同层工程对照（${peers.length}）</div><div class="pnp-art-list">${peers.map(p => `<div class="pnp-art-row"><div class="pnp-art-meta"><span class="blog-latent-badge ${p.patternId === c.patternId ? 'is-converge' : 'is-contrast'}">${p.patternId === c.patternId ? '同向收敛' : '路线分歧'}</span> ${escHtml(p.patternLabel)}</div><div class="pnp-art-ttl"><button type="button" class="pnp-row-btn" data-jump-claim="${escHtml(p.claimId)}">${escHtml(p.system)}</button></div></div>`).join('')}</div>` : ''}
          </div>`;
        bindStackDrawerNav();
        return;
      }
    }

    if (stackState.lockedPair) {
      const { i, j } = stackState.lockedPair;
      const ndA = stackModel.nodes[i];
      const ndB = stackModel.nodes[j];
      const cell = ndA && ndB && stats.mat[i] && stats.mat[i][j];
      if (ndA && ndB && cell) {
        const units = useBasis === 'blog' ? stackModel.blogs : stackModel.entities;
        const shared = units.filter(u => {
          const pa = u.layerPats.get(ndA.layer.id);
          const pb = u.layerPats.get(ndB.layer.id);
          return pa && pa.has(ndA.pattern.patternId) && pb && pb.has(ndB.pattern.patternId);
        });
        const onlyA = cell.co === 0 ? units.filter(u => (u.layerPats.get(ndA.layer.id) || new Set()).has(ndA.pattern.patternId)).slice(0, 6) : [];
        const onlyB = cell.co === 0 ? units.filter(u => (u.layerPats.get(ndB.layer.id) || new Set()).has(ndB.pattern.patternId)).slice(0, 6) : [];
        const bodyHtml = cell.co > 0
          ? `<div class="stack-guide-box">
              方向解读：在选「${escHtml(shortPatLabel(ndA.pattern.patternLabel))}」的 ${cell.fa} ${unitWord}中，有 ${cell.condAB}% 同时选「${escHtml(shortPatLabel(ndB.pattern.patternLabel))}」；反之从后者看前者的配套率为 ${cell.condBA}%。相关系数 φ=${(cell.phi >= 0 ? '+' : '') + cell.phi.toFixed(2)}，Jaccard=${cell.jacc.toFixed(2)}。
            </div>
            <div class="pnp-subhead">同时采用这两条路线的${useBasis === 'blog' ? '来源文章' : '主体'}（${shared.length}）</div>
            <div class="pnp-art-list">${shared.map(u => {
              const ca = (u.layers.get(ndA.layer.id) || []).filter(c => c.patternId === ndA.pattern.patternId);
              const cb = (u.layers.get(ndB.layer.id) || []).filter(c => c.patternId === ndB.pattern.patternId);
              const uHead = useBasis === 'blog'
                ? `<a class="row-link" href="${escHtml(u.deepHash)}" data-open-blog="${escHtml(u.blogFile)}">${escHtml(u.title)} ↗</a>`
                : `<button type="button" class="pnp-row-btn" data-jump-entity="${escHtml(u.entityKey)}">${escHtml(u.entity)} →</button>`;
              return `<div class="pnp-art-row">
                <div class="pnp-art-ttl">${uHead}</div>
                <div class="muted" style="font-size:12px;margin-top:3px;">[${escHtml(ndA.layer.code)}] ${escHtml(ca[0] ? ca[0].system + '：' + ca[0].mechanism : '')}</div>
                <div class="muted" style="font-size:12px;margin-top:3px;border-top:1px dashed var(--rule);padding-top:3px;">[${escHtml(ndB.layer.code)}] ${escHtml(cb[0] ? cb[0].system + '：' + cb[0].mechanism : '')}</div>
              </div>`;
            }).join('')}</div>`
          : `<div class="stack-guide-box" style="border-left-color:#8f4310;background:#faf2ea;">
              高边际零共现说明：两者单独出现都较频繁（${cell.fa} vs ${cell.fb} ${unitWord}），但在当前已入库资料中从未在同一${useBasis === 'blog' ? '文章' : '主体'}同时出现。这通常反映产业角色分工或报道圈层分离，不代表工程上物理互斥。
            </div>
            <div class="pnp-subhead">只出现在「${escHtml(shortPatLabel(ndA.pattern.patternLabel))}」（${cell.fa}）</div>
            <div class="pnp-edge-chips">${onlyA.map(u => useBasis === 'blog' ? `<a class="pnp-edge-chip" href="${escHtml(u.deepHash)}" data-open-blog="${escHtml(u.blogFile)}">${escHtml(u.title)}</a>` : `<button type="button" class="pnp-edge-chip" data-jump-entity="${escHtml(u.entityKey)}">${escHtml(u.entity)}</button>`).join('')}</div>
            <div class="pnp-subhead">只出现在「${escHtml(shortPatLabel(ndB.pattern.patternLabel))}」（${cell.fb}）</div>
            <div class="pnp-edge-chips">${onlyB.map(u => useBasis === 'blog' ? `<a class="pnp-edge-chip" href="${escHtml(u.deepHash)}" data-open-blog="${escHtml(u.blogFile)}">${escHtml(u.title)}</a>` : `<button type="button" class="pnp-edge-chip" data-jump-entity="${escHtml(u.entityKey)}">${escHtml(u.entity)}</button>`).join('')}</div>`;

        stackDrawerEl.innerHTML = `
          <div class="drawer-head">
            <div>
              <h3 class="drawer-title">${escHtml(shortPatLabel(ndA.pattern.patternLabel))} ↔ ${escHtml(shortPatLabel(ndB.pattern.patternLabel))}</h3>
              <div class="drawer-sub">${escHtml(ndA.layer.code)} ${escHtml(ndA.layer.label)} × ${escHtml(ndB.layer.code)} ${escHtml(ndB.layer.label)} · ${cell.co} ${unitWord}共现</div>
            </div>
            ${clearBtnHtml}
          </div>
          <div class="drawer-scroll">${bodyHtml}</div>`;
        bindStackDrawerNav();
        return;
      }
    }

    if (stackState.lockedArchetypeId) {
      const cl = clusters.find(c => c.id === stackState.lockedArchetypeId);
      if (cl) {
        const clNodes = cl.indices.map(ni => stackModel.nodes[ni]);
        const clClaims = clNodes.flatMap(nd => nd.pattern.claims).slice().sort((a, b) => String(b.blogDate || '').localeCompare(String(a.blogDate || '')));
        stackDrawerEl.innerHTML = `
          <div class="drawer-head">
            <div>
              <h3 class="drawer-title">流派 ${escHtml(cl.id)} 全栈档案（${clNodes.length} 条协同路线）</h3>
              <div class="drawer-sub">算法根据跨层正相关（φ&gt;0.12 且共现≥2）自动聚成，不含预设人工标签</div>
            </div>
            ${clearBtnHtml}
          </div>
          <div class="drawer-scroll">
            <div class="pnp-subhead">流派包含的路线（跨 ${new Set(clNodes.map(n => n.layer.id)).size} 个工程层）</div>
            <div class="pnp-art-list">
              ${clNodes.map(nd => `<div class="pnp-art-row"><div class="pnp-art-meta"><span class="stack-dot" style="background:${nd.layer.color};vertical-align:0;"></span> ${escHtml(nd.layer.code)} ${escHtml(nd.layer.label)}</div><div class="pnp-art-ttl"><button type="button" class="pnp-row-btn" data-jump-cluster="${escHtml(nd.key)}">${escHtml(nd.pattern.patternLabel)} (${nd.pattern.count}条)</button></div></div>`).join('')}
            </div>
            ${cl.coreUnits.length ? `<div class="pnp-subhead">高归属${useBasis === 'blog' ? '来源' : '主体'}（命中 ≥2 条流派内路线）</div><div class="pnp-edge-chips">${cl.coreUnits.slice(0, 12).map(cu => useBasis === 'blog' ? `<a class="pnp-edge-chip" href="${escHtml(cu.unit.deepHash)}" data-open-blog="${escHtml(cu.unit.blogFile)}">${escHtml(cu.unit.title)} (${cu.hitCount}项)</a>` : `<button type="button" class="pnp-edge-chip" data-jump-entity="${escHtml(cu.unit.entityKey)}">${escHtml(cu.unit.entity)} (${cu.hitCount}/${clNodes.length})</button>`).join('')}</div>` : ''}
            <div class="pnp-subhead">代表切片按时间倒序（共 ${clClaims.length} 条）</div>
            <div class="pnp-art-list">${clClaims.slice(0, 28).map(renderStackClaimCard).join('')}</div>
          </div>`;
        bindStackDrawerNav();
        return;
      }
    }

    if (stackState.lockedEntityKey) {
      const ent = stackModel.entities.find(e => e.entityKey === stackState.lockedEntityKey);
      if (ent) {
        const coveredSet = new Set(ent.layers.keys());
        stackDrawerEl.innerHTML = `
          <div class="drawer-head">
            <div>
              <h3 class="drawer-title">${escHtml(ent.entity)}</h3>
              <div class="drawer-sub">横跨 ${ent.layersCount} / ${stackModel.layers.length} 个工程层 · ${ent.claimCount} 条技术切片</div>
            </div>
            ${clearBtnHtml}
          </div>
          <div class="drawer-scroll">
            <div class="pnp-art-list">
              ${stackModel.layers.map(L => {
                const cs = ent.layers.get(L.id) || [];
                if (!cs.length) {
                  return `<div class="pnp-art-row"><div class="pnp-art-meta"><span class="stack-dot" style="background:${L.color};vertical-align:0;"></span> ${escHtml(L.code)} ${escHtml(L.label)}</div><div class="muted" style="font-size:11.5px;">未入库（当前语料暂无此层记录）</div></div>`;
                }
                return cs.map(renderStackClaimCard).join('');
              }).join('')}
            </div>
          </div>`;
        bindStackDrawerNav();
        return;
      }
    }

    if (stackState.lockedClusterKey) {
      const [lid, pid] = stackState.lockedClusterKey.split('::');
      const layerObj = stackModel.layerById.get(lid);
      const patObj = layerObj && layerObj.patterns.find(p => p.patternId === pid);
      if (layerObj && patObj) {
        const nodeIdx = stackModel.nodes.findIndex(n => n.key === stackState.lockedClusterKey);
        const partners = nodeIdx >= 0
          ? stats.pairs.filter(pr => pr.i === nodeIdx || pr.j === nodeIdx).slice(0, 5)
          : [];
        const otherPats = layerObj.patterns.filter(p => p.patternId !== pid);
        stackDrawerEl.innerHTML = `
          <div class="drawer-head">
            <div>
              <h3 class="drawer-title">${escHtml(patObj.patternLabel)}</h3>
              <div class="drawer-sub">${escHtml(layerObj.code)} ${escHtml(layerObj.label)} · ${patObj.count} 条切片 (${patObj.pct}%) · ${patObj.entityCount} 主体</div>
            </div>
            ${clearBtnHtml}
          </div>
          <div class="drawer-scroll">
            ${partners.length ? `<div class="pnp-subhead">跨层最强耦合拍档（点击对读）</div><div class="pnp-edge-chips">${partners.map(pr => {
              const otherIdx = pr.i === nodeIdx ? pr.j : pr.i;
              const other = stackModel.nodes[otherIdx];
              return `<button type="button" class="pnp-edge-chip" data-jump-pair="${pr.i}::${pr.j}">${escHtml(other.layer.code)} ${escHtml(shortPatLabel(other.pattern.patternLabel))} (${pr.co}${useBasis === 'blog' ? '篇' : '家'} · φ=${pr.phi.toFixed(2)})</button>`;
            }).join('')}</div>` : ''}
            ${otherPats.length ? `<div class="pnp-subhead">同层对比路线</div><div class="pnp-edge-chips">${otherPats.map(op => `<button type="button" class="pnp-edge-chip" data-jump-cluster="${escHtml(lid)}::${escHtml(op.patternId)}">${escHtml(shortPatLabel(op.patternLabel))} (${op.count}条·${op.pct}%)</button>`).join('')}</div>` : ''}
            <div class="pnp-subhead">一手切片明细（${patObj.claims.length}）</div>
            <div class="pnp-art-list">${patObj.claims.map(renderStackClaimCard).join('')}</div>
          </div>`;
        bindStackDrawerNav();
        return;
      }
    }

    if (stackState.lockedLayerId) {
      const L = stackModel.layerById.get(stackState.lockedLayerId);
      if (L) {
        stackDrawerEl.innerHTML = `
          <div class="drawer-head">
            <div>
              <h3 class="drawer-title">${escHtml(L.code)} ${escHtml(L.label)}</h3>
              <div class="drawer-sub">${L.count} 条切片 · ${L.uniqueEntityCount} 独立主体 · 平滑分歧熵 H=${L.entropyEntity.toFixed(2)}${L.hedging.length ? ' · 同层双押 ' + L.hedging.length + ' 家' : ''}</div>
            </div>
            ${clearBtnHtml}
          </div>
          <div class="drawer-scroll">
            <div class="pnp-subhead">三条竞争路线（点击看单路线明细）</div>
            <div class="pnp-art-list">
              ${L.patterns.map((p, idx) => `<div class="pnp-art-row"><div class="pnp-art-ttl"><button type="button" class="pnp-row-btn" data-jump-cluster="${escHtml(L.id)}::${escHtml(p.patternId)}"><span class="stack-swatch" style="background:${SLOT_COLORS[idx % 3]};"></span>${escHtml(p.patternLabel)}</button></div><div class="pnp-art-meta">${p.count} 条 (${p.pct}%) · ${p.entityCount} 主体</div></div>`).join('')}
            </div>
            <div class="pnp-subhead">最近切片记录（${L.claims.length}）</div>
            <div class="pnp-art-list">${L.claims.slice().sort((a, b) => String(b.blogDate || '').localeCompare(String(a.blogDate || ''))).slice(0, 30).map(renderStackClaimCard).join('')}</div>
          </div>`;
        bindStackDrawerNav();
        return;
      }
    }

    // Default overview drawer for coupling matrix
    const topPairs = stats.pairs.slice(0, 6);
    const topGaps = stats.zeroGaps.slice(0, 4);
    stackDrawerEl.innerHTML = `
      <div class="drawer-head">
        <div>
          <h3 class="drawer-title">跨层耦合流派导读</h3>
          <div class="drawer-sub">${stackModel.layers.length} 个工程层 · ${stackData.blogCount} 篇来源 · ${stackData.totalClaims} 条切片</div>
        </div>
      </div>
      <div class="drawer-scroll">
        ${clusters.length ? `<div class="pnp-subhead">算法自动聚出的架构流派（${clusters.length} 个 · 点击看档案）</div>
          ${clusters.map(cl => {
            const routeList = cl.indices.map(ni => `[${stackModel.nodes[ni].layer.code}] ${shortPatLabel(stackModel.nodes[ni].pattern.patternLabel, 10)}`).join(' → ');
            const repNames = cl.coreUnits.slice(0, 3).map(cu => useBasis === 'blog' ? cu.unit.title.slice(0, 14) : cu.unit.entity).join('、');
            return `<div class="stack-cluster-card" data-jump-arch="${escHtml(cl.id)}">
              <div style="display:flex;justify-content:space-between;align-items:baseline;font-size:12.5px;color:var(--ink);">
                <span>流派 ${escHtml(cl.id)}（${cl.indices.length} 条路线 · 跨 ${cl.layerSpan} 层）</span>
                <span style="font-family:var(--font-mono);font-size:11px;color:var(--accent);">${cl.coreUnits.length} 核心${useBasis === 'blog' ? '文献' : '主体'} →</span>
              </div>
              <div class="muted" style="font-size:11.5px;margin-top:3px;">${escHtml(routeList)}</div>
              ${repNames ? `<div style="font-size:11px;color:var(--ink-blue);margin-top:3px;">代表：${escHtml(repNames)}</div>` : ''}
            </div>`;
          }).join('')}` : '<div class="muted" style="font-size:12px;margin-bottom:8px;">当前样本未形成 ≥2 条跨层强正相关流派块，可直接点选下方最强共现路线对。</div>'}
        ${topPairs.length ? `<div class="pnp-subhead">跨层强绑定组合 Top ${topPairs.length}（点击对读）</div>
          ${topPairs.map(pr => {
            const ndA = stackModel.nodes[pr.i];
            const ndB = stackModel.nodes[pr.j];
            return `<div class="stack-pair-card" data-jump-pair="${pr.i}::${pr.j}">
              <div style="color:var(--ink);">[${escHtml(ndA.layer.code)}] ${escHtml(shortPatLabel(ndA.pattern.patternLabel, 10))} ↔ [${escHtml(ndB.layer.code)}] ${escHtml(shortPatLabel(ndB.pattern.patternLabel, 10))}</div>
              <div style="font-size:11px;font-family:var(--font-mono);color:var(--accent);margin-top:2px;">${pr.co} ${unitWord}同时采用 · φ=${(pr.phi >= 0 ? '+' : '') + pr.phi.toFixed(2)} · 配套率 ${pr.condAB}% / ${pr.condBA}%</div>
            </div>`;
          }).join('')}` : ''}
        ${topGaps.length ? `<div class="pnp-subhead">高边际零共现组合（各自热门但从未同现）</div>
          ${topGaps.map(pr => {
            const ndA = stackModel.nodes[pr.i];
            const ndB = stackModel.nodes[pr.j];
            return `<div class="stack-pair-card is-gap" data-jump-pair="${pr.i}::${pr.j}">
              <div style="color:var(--ink);">[${escHtml(ndA.layer.code)}] ${escHtml(shortPatLabel(ndA.pattern.patternLabel, 10))} (${pr.fa}) × [${escHtml(ndB.layer.code)}] ${escHtml(shortPatLabel(ndB.pattern.patternLabel, 10))} (${pr.fb})</div>
              <div style="font-size:11px;color:#8f4310;margin-top:2px;">0 共现 — 点击对照两侧各自阵营</div>
            </div>`;
          }).join('')}` : ''}
      </div>`;
    bindStackDrawerNav();
  }

  function bindStackDrawerNav() {
    if (!stackDrawerEl) return;
    document.getElementById('stack-drawer-clear')?.addEventListener('click', () => {
      clearStackLocks();
      renderStackView();
    });
    stackDrawerEl.querySelectorAll('[data-jump-claim]').forEach(btn => {
      btn.addEventListener('click', () => {
        const cid = btn.getAttribute('data-jump-claim');
        const c = stackModel.claimById.get(cid);
        if (!c) return;
        clearStackLocks();
        stackState.lockedClaimId = cid;
        stackState.lockedEntityKey = c.entityKey;
        renderStackView();
      });
    });
    stackDrawerEl.querySelectorAll('[data-jump-entity]').forEach(btn => {
      btn.addEventListener('click', () => {
        clearStackLocks();
        stackState.lockedEntityKey = btn.getAttribute('data-jump-entity');
        renderStackView();
      });
    });
    stackDrawerEl.querySelectorAll('[data-jump-layer]').forEach(btn => {
      btn.addEventListener('click', () => {
        clearStackLocks();
        stackState.lockedLayerId = btn.getAttribute('data-jump-layer');
        renderStackView();
      });
    });
    stackDrawerEl.querySelectorAll('[data-jump-cluster]').forEach(btn => {
      btn.addEventListener('click', () => {
        clearStackLocks();
        stackState.lockedClusterKey = btn.getAttribute('data-jump-cluster');
        renderStackView();
      });
    });
    stackDrawerEl.querySelectorAll('[data-jump-pair]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [i, j] = btn.getAttribute('data-jump-pair').split('::').map(Number);
        clearStackLocks();
        stackState.lockedPair = { i, j };
        renderStackView();
      });
    });
    stackDrawerEl.querySelectorAll('[data-jump-arch]').forEach(btn => {
      btn.addEventListener('click', () => {
        clearStackLocks();
        stackState.lockedArchetypeId = btn.getAttribute('data-jump-arch');
        renderStackView();
      });
    });
  }

  function renderStackView() {
    if (!stackCanvasEl) return;
    if (stackData.dataRef && !Array.isArray(stackData.layers)) {
      ensureEngineeringStack().then(() => renderStackView());
      return;
    }
    ensureStackModel();
    updateStackTopPills();
    const ctx = getActiveCouplingContext();
    renderCouplingCanvas(ctx);
    renderStackDrawer(ctx);
  }

  document.querySelectorAll('#stack-coupling-controls [data-sc-basis]').forEach(btn => {
    btn.addEventListener('click', () => {
      stackState.couplingBasis = btn.getAttribute('data-sc-basis') || 'auto';
      stackState.lockedPair = null;
      stackState.lockedArchetypeId = null;
      renderStackView();
    });
  });

  document.querySelectorAll('#stack-coupling-controls [data-sc-sort]').forEach(btn => {
    btn.addEventListener('click', () => {
      stackState.couplingSort = btn.getAttribute('data-sc-sort') || 'cluster';
      renderStackView();
    });
  });

  document.querySelectorAll('#stack-entity-pills .pill-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const ek = btn.getAttribute('data-sentity');
      const wasSame = stackState.lockedEntityKey === ek;
      clearStackLocks();
      stackState.lockedEntityKey = wasSame ? null : ek;
      renderStackView();
    });
  });

  document.getElementById('stack-entity-select')?.addEventListener('change', e => {
    const ek = e.target.value || null;
    clearStackLocks();
    stackState.lockedEntityKey = ek;
    renderStackView();
  });

  document.getElementById('stack-reset-btn')?.addEventListener('click', () => {
    clearStackLocks();
    stackState.couplingSort = 'cluster';
    stackState.couplingBasis = 'auto';
    renderStackView();
  });

  let lastMobileStack = window.innerWidth <= 680;
  window.addEventListener('resize', () => {
    const nowMobile = window.innerWidth <= 680;
    if (nowMobile !== lastMobileStack && paneStack && paneStack.style.display !== 'none') {
      lastMobileStack = nowMobile;
      renderStackView();
    }
  });

  function activateLandscapeTab(target) {
    tabs.forEach(t => {
      const on = t.getAttribute('data-ltab') === target;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    if (paneTopics) paneTopics.style.display = target === 'topics' ? 'block' : 'none';
    if (paneNet) paneNet.style.display = target === 'network' ? 'block' : 'none';
    if (paneStack) paneStack.style.display = target === 'stack' ? 'block' : 'none';
    if (paneFocus) paneFocus.style.display = target === 'focus' ? 'block' : 'none';
    if (target === 'network' && !networkBuilt) {
      networkBuilt = true;
      ensureEngineeringStack().finally(() => buildEntityNetwork());
    }
    if (target === 'stack' && !stackBuilt) {
      stackBuilt = true;
      if (stackCanvasEl && !(DATA.engineeringStack && Array.isArray(DATA.engineeringStack.layers))) {
        stackCanvasEl.innerHTML = '<p class="muted" style="padding:20px;">加载工程栈数据…</p>';
      }
      ensureEngineeringStack().then(() => renderStackView());
    }
    if (target === 'focus' && typeof window.__mountSectorLineageTree === 'function') {
      window.__mountSectorLineageTree();
    }
  }
  window.__activateLandscapeTab = activateLandscapeTab;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      activateLandscapeTab(tab.getAttribute('data-ltab'));
    });
  });
  if (paneStack && paneStack.style.display !== 'none' && !stackBuilt) {
    stackBuilt = true;
    if (stackCanvasEl && !(DATA.engineeringStack && Array.isArray(DATA.engineeringStack.layers))) {
      stackCanvasEl.innerHTML = '<p class="muted" style="padding:20px;">加载工程栈数据…</p>';
    }
    ensureEngineeringStack().then(() => renderStackView());
  }

  // 1. Topic Bubbles (shared component code/tools/assets/topic-bubbles.js)
  const bubbleSvgEl = document.getElementById('topic-bubbles-svg');
  if (window.TopicBubbles && bubbleSvgEl && DATA.topicLandscape && (DATA.topicLandscape.buckets || []).length > 0) {
    topicBubblesCtrl = window.TopicBubbles.mount({
      mode: 'sector',
      sidePanel: true,
      topicLandscape: DATA.topicLandscape,
      recentFeed: DATA.sectorRecentFeed,
      svgEl: bubbleSvgEl,
      propStripEl: document.getElementById('topic-prop-strip'),
      drawerEl: document.getElementById('topic-detail-drawer'),
      tooltipEl: document.getElementById('topic-tooltip'),
      onOpenBlog: rawFile => openBlogModal(rawFile, true),
      onSelectTopic: sel => {
        activePriorityTopic = sel && sel.label ? sel.label : '';
        activeTopicDocKind = sel && sel.docKind ? sel.docKind : '';
        activeTopicDocKindLabel = sel && sel.docKindLabel ? sel.docKindLabel : '';
        if ((activePriorityTopic || activeTopicDocKind) && activeArchiveCat !== 'blogs') {
          activeArchiveCat = 'blogs';
        }
        archiveShowAll = false;
        renderArchive();
      },
    });
  }

  // 2. Entity Industry Network
  const netData = DATA.entityNetwork || { nodes: [], edges: [] };
  const netSvg = document.getElementById('entity-network-svg');
  const netDrawer = document.getElementById('entity-net-drawer');
  const netTip = document.getElementById('network-tooltip');
  const maxNetDeg = Math.max(1, ...netData.nodes.map(n => n.degree || 0));
  const maxNetArt = Math.max(1, ...netData.nodes.map(n => n.articleCount || 0));
  const rawNetProm = n => (
    0.58 * (Math.log1p(n.degree || 0) / Math.log1p(maxNetDeg)) +
    0.42 * (Math.log1p(n.articleCount || 0) / Math.log1p(maxNetArt))
  );
  const rawPromList = netData.nodes.map(rawNetProm);
  const minRawProm = rawPromList.length ? Math.min(...rawPromList) : 0;
  const maxRawProm = rawPromList.length ? Math.max(...rawPromList) : 1;
  const rawPromSpan = maxRawProm - minRawProm;
  const netPromMap = new Map();
  netData.nodes.forEach(n => {
    const raw = rawNetProm(n);
    const norm = rawPromSpan < 1e-6 ? 0.5 : Math.max(0, Math.min(1, (raw - minRawProm) / rawPromSpan));
    const tier = norm >= 0.50 ? 3 : norm >= 0.30 ? 2 : norm >= 0.14 ? 1 : 0;
    netPromMap.set(n.id, { raw, norm, tier });
  });
  const netPromOf = id => netPromMap.get(id) || { raw: 0, norm: 0, tier: 0 };
  let activeNetGroup = 'all';
  let activeNetRigor = 'all';
  let activeDrawerLens = 'all';
  let selectedNetNodeId = null;
  const edgeMatchesNetFilters = e =>
    (activeNetGroup === 'all' || e.group === activeNetGroup) &&
    (activeNetRigor === 'all' || e.rigor === activeNetRigor);
  let showLatentEdges = false;
  const latentToggleBtn = document.getElementById('net-latent-toggle');
  const getLatentEdges = () => (DATA.engineeringStack && DATA.engineeringStack.entityLatentEdges) || [];
  const PRED_VERB_MAP = {
    invested_in: '投资',
    acquired: '并购',
    supplies: '供应',
    partners_with: '合作',
    competes_with: '竞争',
    regulatory_or_legal: '合规',
    founded: '创立',
    affiliated_with: '任职',
    mentored_by: '师承',
    spun_out_of: '衍生',
  };
  const GROUP_VERB_MAP = { invest: '投资', supply: '合作', compete: '竞争', lineage: '渊源' };
  const compactEdgeVerb = e => {
    const p = String(e.predicate || '').trim().toLowerCase();
    if (PRED_VERB_MAP[p]) return PRED_VERB_MAP[p];
    const head = String(e.relLabel || '').split(/\s*[·（(]\s*/)[0].trim();
    if (head && head.length <= 6 && !/[A-Za-z]/.test(head)) return head;
    return GROUP_VERB_MAP[e.group] || '关联';
  };
  function renderEdgeVerbTags(edgesToTag, fracBase) {
    if (!netSvg) return;
    const tagLayer = netSvg.querySelector('#net-edge-tags');
    if (!tagLayer) return;
    tagLayer.innerHTML = '';
    if (!edgesToTag || !edgesToTag.length) return;
    const NS = 'http://www.w3.org/2000/svg';
    const placedTags = [];
    edgesToTag.forEach((e, idx) => {
      const p1 = netNodePositions.get(e.from);
      const p2 = netNodePositions.get(e.to);
      if (!p1 || !p2) return;
      const fromSelected = selectedNetNodeId && e.from === selectedNetNodeId;
      const f = fracBase != null ? (fromSelected ? fracBase : 1 - fracBase) : (idx % 2 === 0 ? 0.56 : 0.64);
      let tx = p1.x + (p2.x - p1.x) * f;
      let ty = p1.y + (p2.y - p1.y) * f - 4;
      for (const pt of placedTags) {
        if (Math.abs(tx - pt.x) < 58 && Math.abs(ty - pt.y) < 16) {
          ty = pt.y + (ty >= pt.y ? 16 : -16);
        }
      }
      tx = Math.max(40, Math.min(1080, tx));
      ty = Math.max(18, Math.min(606, ty));
      placedTags.push({ x: tx, y: ty });
      const t = document.createElementNS(NS, 'text');
      t.setAttribute('class', 'net-edge-tag');
      t.setAttribute('x', String(Math.round(tx)));
      t.setAttribute('y', String(Math.round(ty)));
      t.setAttribute('text-anchor', 'middle');
      t.textContent = compactEdgeVerb(e);
      tagLayer.appendChild(t);
    });
  }

  function showNetTip(node, sx, sy) {
    if (!netTip || !netSvg) return;
    const catName = node.catBadge || node.category || '';
    let relNote = '';
    if (selectedNetNodeId && node.id !== selectedNetNodeId) {
      const directEdges = netData.edges.filter(e =>
        edgeMatchesNetFilters(e) &&
        ((e.from === selectedNetNodeId && e.to === node.id) || (e.to === selectedNetNodeId && e.from === node.id))
      );
      if (directEdges.length) {
        const verbs = [...new Set(directEdges.map(compactEdgeVerb))];
        relNote = verbs.join(' / ') + ' · ';
        if (lastIncidentCount > 8) renderEdgeVerbTags(directEdges.slice(0, 2), 0.56);
      }
    }
    netTip.innerHTML =
      '<div class="lt-tip-title">' + escHtml(node.name) + (catName ? ' · ' + escHtml(catName) : '') + '</div>' +
      '<div class="lt-tip-meta">' + escHtml(relNote) + node.degree + ' 条关系 · ' + node.articleCount + ' 篇导读 · 点击查看详情</div>';
    netTip.style.left = '0px';
    netTip.style.top = '0px';
    netTip.style.visibility = 'hidden';
    netTip.style.display = 'block';
    const hostEl = netTip.offsetParent || netSvg.parentElement;
    const hostRect = hostEl ? hostEl.getBoundingClientRect() : netSvg.getBoundingClientRect();
    const svgRect = netSvg.getBoundingClientRect();
    const px = (svgRect.left - hostRect.left) + (sx / 1120) * (svgRect.width || 1120);
    const py = (svgRect.top - hostRect.top) + (sy / 620) * (svgRect.height || 620);
    const hostW = Math.max(240, hostRect.width || svgRect.width || 640);
    const hostH = Math.max(180, hostRect.height || svgRect.height || 400);
    const tipW = netTip.offsetWidth || 220;
    const tipH = netTip.offsetHeight || 52;
    const left = px + 14 + tipW <= hostW - 6 ? (px + 14) : Math.max(6, px - tipW - 14);
    const top = py - tipH - 12 >= 6 ? (py - tipH - 12) : Math.min(Math.max(6, hostH - tipH - 6), py + 14);
    netTip.style.left = Math.round(left) + 'px';
    netTip.style.top = Math.round(top) + 'px';
    netTip.style.visibility = 'visible';
  }
  function hideNetTip() {
    if (netTip) {
      netTip.style.display = 'none';
      netTip.style.visibility = '';
    }
    if (lastIncidentCount > 8) renderEdgeVerbTags([]);
  }

  function renderEntityNetDrawer(node) {
    if (!netDrawer) return;
    const citeEdges = Array.isArray(netData.citationEdges) ? netData.citationEdges : [];
    if (!node) {
      const topHubs = [...netData.nodes]
        .sort((a, b) => (netPromOf(b.id).norm - netPromOf(a.id).norm) || (b.degree - a.degree) || (b.articleCount - a.articleCount))
        .slice(0, 12);
      const hubChips = topHubs.map(n =>
        `<button type="button" class="pnp-edge-chip" data-net-jump="${escHtml(n.id)}">${escHtml(n.shortName || n.name)} <span>(${n.degree}·${n.articleCount}篇)</span></button>`
      ).join('');
      const sampleEdges = netData.edges.filter(edgeMatchesNetFilters).slice(0, 8).map(e =>
        `<div class="pnp-art-row">
          <div class="pnp-art-ttl">
            <button type="button" class="pnp-row-btn" data-net-jump="${escHtml(e.from)}">${escHtml(e.fromName)}</button>
            <span class="muted"> · ${escHtml(e.relLabel)} · </span>
            <button type="button" class="pnp-row-btn" data-net-jump="${escHtml(e.to)}">${escHtml(e.toName)}</button>
          </div>
        </div>`
      ).join('');
      const citeOverviewSuffix = citeEdges.length > 0 ? ` · ${citeEdges.length} 互引补充` : '';
      netDrawer.innerHTML = `
        <div class="drawer-head">
          <div>
            <h3 class="drawer-title">主体与机构详情</h3>
            <div class="drawer-sub">核心枢纽集中于中心（${netData.nodes.length} 节点 · ${netData.edges.length} 关系${citeOverviewSuffix}），点击查看连线与导读</div>
          </div>
        </div>
        <div class="drawer-scroll">
          ${hubChips ? `<div class="pnp-subhead">高权重中心主体</div><div class="pnp-edge-chips">${hubChips}</div>` : ''}
          ${sampleEdges ? `<div class="pnp-subhead">重点关系</div><div class="pnp-art-list">${sampleEdges}</div>` : ''}
        </div>
      `;
      netDrawer.classList.add('open');
      netDrawer.querySelectorAll('[data-net-jump]').forEach(btn => {
        btn.addEventListener('click', () => selectNetNode(btn.getAttribute('data-net-jump')));
      });
      return;
    }
    const rels = netData.edges.filter(e =>
      edgeMatchesNetFilters(e) &&
      (e.from === node.id || e.to === node.id)
    );
    const relChips = rels.map(e => {
      const otherId = e.from === node.id ? e.to : e.from;
      const otherName = e.from === node.id ? e.toName : e.fromName;
      const arrow = e.from === node.id ? '→' : '←';
      return `<button type="button" class="pnp-edge-chip" data-net-jump="${escHtml(otherId)}">${arrow} ${escHtml(otherName)} <span>(${escHtml(e.relLabel)})</span></button>`;
    }).join('');
    const linkedBlogs = (node.blogFiles || []).map(bf => findBlog(bf)).filter(Boolean);
    const blogLinksHtml = linkedBlogs.map(b =>
      `<div class="pnp-art-row">
        <div class="pnp-art-meta">${escHtml(b.date)}</div>
        <div class="pnp-art-ttl"><a href="${escHtml(b.deepHash)}" data-open-blog="${escHtml(b.rawFile)}">${escHtml(b.title)}</a></div>
      </div>`
    ).join('');
    const latRels = getLatentEdges().filter(e => e.from === node.id || e.to === node.id);
    const latentDrawerHtml = latRels.map(e => {
      const isFrom = e.from === node.id;
      const peerId = isFrom ? e.to : e.from;
      const peerName = isFrom ? e.toName : e.fromName;
      const peerPattern = isFrom ? e.toPattern : e.fromPattern;
      const peerMech = isFrom ? e.toMechanism : e.fromMechanism;
      const peerBlog = isFrom ? e.toBlog : e.fromBlog;
      const peerObj = peerBlog ? findBlog(peerBlog) : null;
      const isConv = e.kind === 'converges_on';
      return `<div class="pnp-art-row">
        <div class="pnp-art-meta">
          <span class="blog-latent-badge ${isConv ? 'is-converge' : 'is-contrast'}">${isConv ? '同向收敛' : '路线分歧'}</span>
          <span> ${escHtml(e.layerLabel)}</span>
        </div>
        <div class="pnp-art-ttl">
          <button type="button" class="pnp-row-btn" data-net-jump="${escHtml(peerId)}">${escHtml(peerName)}</button>
          <span class="muted"> · ${escHtml(peerPattern)}</span>
          ${peerObj ? ` · <a href="${escHtml(peerObj.deepHash)}" data-open-blog="${escHtml(peerObj.rawFile)}">导读 ↗</a>` : ''}
        </div>
        <div class="muted" style="font-size:12px;">${escHtml(peerMech)}</div>
      </div>`;
    }).join('');
    const entCiteRels = citeEdges.filter(e => e.from === node.id || e.to === node.id);
    const citeDrawerHtml = entCiteRels.map(e => {
      const isFrom = e.from === node.id;
      const peerId = isFrom ? e.to : e.from;
      const peerName = isFrom ? e.toName : e.fromName;
      const badgeCls = isFrom ? 'is-forward' : 'is-backlink';
      const badgeLbl = isFrom ? '引用 →' : '← 被引';
      const srcBlog = e.sampleSourceBlog ? findBlog(e.sampleSourceBlog) : null;
      const cntTag = Number(e.citeCount) > 1 ? ` ×${e.citeCount}` : '';
      const viaLink = srcBlog
        ? ` · <a href="${escHtml(srcBlog.deepHash)}" data-open-blog="${escHtml(srcBlog.rawFile)}">via ${escHtml(e.sampleSourceTitle || '导读')} ↗</a>`
        : '';
      return `<div class="pnp-art-row">
        <div class="pnp-art-meta">
          <span class="blog-cite-badge ${badgeCls}">${badgeLbl}</span>
          <span class="muted">${cntTag}${viaLink}</span>
        </div>
        <div class="pnp-art-ttl">
          <button type="button" class="pnp-row-btn" data-net-jump="${escHtml(peerId)}">${escHtml(peerName)}</button>
          ${e.sampleAnchor ? `<span class="muted"> · 语境「${escHtml(e.sampleAnchor)}」</span>` : ''}
        </div>
      </div>`;
    }).join('');

    const fullEnt = findEntity(node.id) || node;
    netDrawer.innerHTML = `
      <div class="drawer-head">
        <div>
          <h3 class="drawer-title">${escHtml(node.name)} <span class="muted" style="font-size:12.5px;">${escHtml(node.catBadge)} · ${node.degree} 关系 · ${node.articleCount} 篇</span></h3>
          ${node.positioning ? `<div class="drawer-sub">${escHtml(node.positioning)}</div>` : ''}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <a href="${escHtml(node.deepHash)}" class="btn-primary" data-open-entity="${escHtml(node.id)}">档案 ↗</a>
          <button type="button" class="btn-secondary" id="net-drawer-close">← 概览</button>
        </div>
      </div>
      <div class="drawer-scroll">
        <div id="net-ent-coverage"></div>
        ${relChips ? `<div class="pnp-subhead">图谱关系（${rels.length}）</div><div class="pnp-edge-chips">${relChips}</div>` : ''}
        ${latentDrawerHtml ? `<div class="pnp-subhead">工程潜边对照（${latRels.length}）</div><div class="pnp-art-list">${latentDrawerHtml}</div>` : ''}
        ${citeDrawerHtml ? `<div class="pnp-subhead">跨篇互引补充（${entCiteRels.length}）</div><div class="pnp-art-list">${citeDrawerHtml}</div>` : ''}
        ${blogLinksHtml ? `<div class="pnp-subhead">关联导读（${linkedBlogs.length}）</div><div class="pnp-art-list">${blogLinksHtml}</div>` : ''}
      </div>
    `;
    mountSharedEntityCoverage(
      document.getElementById('net-ent-coverage'),
      fullEnt.kindCounts || node.kindCounts || {},
      node.name,
      () => activeDrawerLens,
      nl => { activeDrawerLens = nl; },
      () => selectedNetNodeId === node.id,
    );
    netDrawer.classList.add('open');
    document.getElementById('net-drawer-close')?.addEventListener('click', () => selectNetNode(null));
    netDrawer.querySelectorAll('[data-net-jump]').forEach(btn => {
      btn.addEventListener('click', () => selectNetNode(btn.getAttribute('data-net-jump')));
    });
  }

  let netNodePositions = new Map();
  let lastIncidentCount = 0;
  function selectNetNode(nid) {
    if (nid !== selectedNetNodeId) activeDrawerLens = 'all';
    selectedNetNodeId = (selectedNetNodeId === nid) ? null : nid;
    if (!netSvg) return;
    const activeEdges = netData.edges.filter(edgeMatchesNetFilters);
    const neighborSet = new Set();
    if (selectedNetNodeId) {
      activeEdges.forEach(e => {
        if (e.from === selectedNetNodeId) neighborSet.add(e.to);
        if (e.to === selectedNetNodeId) neighborSet.add(e.from);
      });
    }
    netSvg.querySelectorAll('.net-node-g').forEach(g => {
      const id = g.getAttribute('data-nid');
      const isSel = id === selectedNetNodeId;
      const isNbr = neighborSet.has(id);
      g.classList.toggle('is-selected', isSel);
      g.classList.toggle('is-neighbor', isNbr);
      g.classList.toggle('is-dimmed', Boolean(selectedNetNodeId && !isSel && !isNbr));
    });
    netSvg.querySelectorAll('.net-edge-line').forEach(ln => {
      const fr = ln.getAttribute('data-from');
      const to = ln.getAttribute('data-to');
      const grp = ln.getAttribute('data-group');
      const rig = ln.getAttribute('data-rigor') || 'interpretive';
      const groupMatch = activeNetGroup === 'all' || grp === activeNetGroup;
      const rigorMatch = activeNetRigor === 'all' || rig === activeNetRigor;
      ln.style.display = groupMatch ? 'block' : 'none';
      ln.classList.toggle('is-rigor-dim', !rigorMatch);
      const lit = Boolean(selectedNetNodeId && rigorMatch && (fr === selectedNetNodeId || to === selectedNetNodeId));
      ln.classList.toggle('is-lit', lit);
      ln.classList.toggle('is-dimmed', Boolean(selectedNetNodeId && !lit));
    });
    netSvg.querySelectorAll('.net-latent-line').forEach(ln => {
      if (!showLatentEdges) {
        ln.style.display = 'none';
        ln.classList.remove('is-visible', 'is-lit', 'is-dimmed');
        return;
      }
      ln.style.display = 'block';
      const fr = ln.getAttribute('data-from');
      const to = ln.getAttribute('data-to');
      const lit = Boolean(selectedNetNodeId && (fr === selectedNetNodeId || to === selectedNetNodeId));
      ln.classList.toggle('is-visible', !selectedNetNodeId);
      ln.classList.toggle('is-lit', lit);
      ln.classList.toggle('is-dimmed', Boolean(selectedNetNodeId && !lit));
    });
    const incident = selectedNetNodeId
      ? activeEdges.filter(e => e.from === selectedNetNodeId || e.to === selectedNetNodeId)
      : [];
    lastIncidentCount = incident.length;
    renderEdgeVerbTags(incident.length > 0 && incident.length <= 8 ? incident : [], 0.62);
    const node = netData.nodes.find(n => n.id === selectedNetNodeId) || null;
    renderEntityNetDrawer(node);
    const netResetBtn = document.getElementById('net-reset-btn');
    if (netResetBtn) {
      const hasNetSel = Boolean(selectedNetNodeId || activeNetGroup !== 'all' || activeNetRigor !== 'all' || showLatentEdges);
      netResetBtn.style.display = hasNetSel ? 'inline-block' : 'none';
    }
  }

  function buildEntityNetwork() {
    if (!netSvg || !netData.nodes.length) return;
    const W = 1120, H = 620, CX = 560, CY = 310;
    const N = netData.nodes.length;
    const rxScale = 1.72;
    const maxEllR = N > 45 ? 236 : (N > 22 ? 208 : 182);
    const maxBoundEllR = 258;
    const goldenAng = Math.PI * (3 - Math.sqrt(5));

    const sortedNodes = [...netData.nodes].sort((a, b) => {
      const pa = netPromOf(a.id).norm;
      const pb = netPromOf(b.id).norm;
      return (pb - pa) || ((b.degree || 0) - (a.degree || 0)) || ((b.articleCount || 0) - (a.articleCount || 0)) || String(a.name).localeCompare(String(b.name));
    });

    const nList = sortedNodes.map((n, idx) => {
      const p = netPromOf(n.id);
      const targetEllR = p.norm >= 0.85
        ? (18 + (1 - p.norm) * 160)
        : (26 + (1 - Math.pow(p.norm, 0.82)) * maxEllR);
      const r = Math.round((5.5 + Math.pow(p.norm, 1.15) * 14.5) * 10) / 10;
      const ang = idx * goldenAng;
      return {
        ...n,
        norm: p.norm,
        tier: p.tier,
        targetEllR,
        r,
        x: CX + targetEllR * rxScale * Math.cos(ang),
        y: CY + targetEllR * Math.sin(ang),
      };
    });
    const posById = new Map(nList.map(n => [n.id, n]));
    const nbrsById = new Map();
    netData.edges.forEach(e => {
      if (!nbrsById.has(e.from)) nbrsById.set(e.from, []);
      if (!nbrsById.has(e.to)) nbrsById.set(e.to, []);
      nbrsById.get(e.from).push(e.to);
      nbrsById.get(e.to).push(e.from);
    });
    nList.forEach((n, idx) => {
      if (n.norm >= 0.32) return;
      const nbrIds = nbrsById.get(n.id) || [];
      let bestAnchor = null;
      let bestNorm = n.norm;
      nbrIds.forEach(nid => {
        const nb = posById.get(nid);
        if (nb && nb.norm > bestNorm) {
          bestNorm = nb.norm;
          bestAnchor = nb;
        }
      });
      if (bestAnchor) {
        const baseAng = Math.atan2(bestAnchor.y - CY, (bestAnchor.x - CX) / rxScale);
        const jitAng = baseAng + ((idx % 7) - 3) * 0.18;
        n.x = CX + n.targetEllR * rxScale * Math.cos(jitAng);
        n.y = CY + n.targetEllR * Math.sin(jitAng);
      }
    });

    // Deterministic centrality-shell radial + repulsion simulation
    for (let step = 0; step < 180; step++) {
      const cool = 1 - step / 220;
      for (let i = 0; i < nList.length; i++) {
        for (let j = i + 1; j < nList.length; j++) {
          const a = nList[i], b = nList[j];
          let dx = b.x - a.x, dy = b.y - a.y;
          let dist = Math.hypot(dx, dy);
          if (dist < 0.5) {
            dx = Math.cos(i * 1.7 + j);
            dy = Math.sin(i * 1.7 + j);
            dist = 1;
          }
          const minD = a.r + b.r + (N > 45 ? 46 : 56) + Math.min(a.norm, b.norm) * 20;
          if (dist < minD) {
            const wA = 0.28 + 0.72 * (1 - a.norm);
            const wB = 0.28 + 0.72 * (1 - b.norm);
            const sumW = wA + wB || 1;
            const mag = ((minD - dist) / dist) * 0.48 * (0.55 + 0.45 * cool);
            a.x -= dx * mag * (wA / sumW) * 2;
            a.y -= dy * mag * (wA / sumW) * 2;
            b.x += dx * mag * (wB / sumW) * 2;
            b.y += dy * mag * (wB / sumW) * 2;
          }
        }
      }
      netData.edges.forEach(e => {
        const a = posById.get(e.from), b = posById.get(e.to);
        if (!a || !b) return;
        const dx = b.x - a.x, dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 1;
        const idealEdge = 86 + (1 - Math.max(a.norm, b.norm)) * 58;
        if (dist > idealEdge) {
          const wA = 0.28 + 0.72 * (1 - a.norm);
          const wB = 0.28 + 0.72 * (1 - b.norm);
          const sumW = wA + wB || 1;
          const pull = ((dist - idealEdge) / dist) * 0.045 * (0.4 + 0.6 * cool);
          a.x += dx * pull * (wA / sumW) * 2;
          a.y += dy * pull * (wA / sumW) * 2;
          b.x -= dx * pull * (wB / sumW) * 2;
          b.y -= dy * pull * (wB / sumW) * 2;
        }
      });
      nList.forEach((n, idx) => {
        if (idx === 0 && n.norm >= 0.85) {
          n.x += (CX - n.x) * 0.12;
          n.y += (CY - n.y) * 0.12;
        } else {
          const ex = (n.x - CX) / rxScale;
          const ey = n.y - CY;
          const curEllR = Math.hypot(ex, ey) || 0.01;
          const tx = CX + (ex / curEllR) * n.targetEllR * rxScale;
          const ty = CY + (ey / curEllR) * n.targetEllR;
          const radialStiff = n.norm >= 0.45 ? 0.14 : 0.08;
          n.x += (tx - n.x) * radialStiff;
          n.y += (ty - n.y) * radialStiff;
        }
        const bx = (n.x - CX) / rxScale;
        const by = n.y - CY;
        const bEllR = Math.hypot(bx, by) || 0.01;
        if (bEllR > maxBoundEllR) {
          n.x = CX + (bx / bEllR) * maxBoundEllR * rxScale;
          n.y = CY + (by / bEllR) * maxBoundEllR;
        }
        n.x = Math.max(82, Math.min(W - 82, n.x));
        n.y = Math.max(36, Math.min(H - 42, n.y));
      });
    }
    netNodePositions = new Map(nList.map(n => [n.id, { x: n.x, y: n.y }]));

    const textW = (s, tier) => {
      const rawW = Array.from(String(s || '')).reduce((acc, ch) => acc + (ch.charCodeAt(0) > 127 ? 11.5 : 6.6), 0);
      return rawW * (tier >= 3 ? 1.12 : (tier === 2 ? 1.04 : 1.0));
    };
    const circleBoxes = nList.map(n => ({ x1: n.x - n.r - 4, y1: n.y - n.r - 4, x2: n.x + n.r + 4, y2: n.y + n.r + 4 }));
    const labelBoxes = [];
    const overlaps = (b1, b2) => !(b1.x2 <= b2.x1 || b1.x1 >= b2.x2 || b1.y2 <= b2.y1 || b1.y1 >= b2.y2);
    const labelPlacements = new Map();
    nList.forEach(n => {
      const w = Math.max(36, textW(n.shortName, n.tier)) + 8;
      const h = n.tier >= 3 ? 17 : 15;
      const cands = [
        { x: n.x, y: n.y + n.r + 14, anchor: 'middle', box: { x1: n.x - w / 2, y1: n.y + n.r + 2, x2: n.x + w / 2, y2: n.y + n.r + 2 + h } },
        { x: n.x, y: n.y - n.r - 6, anchor: 'middle', box: { x1: n.x - w / 2, y1: n.y - n.r - 6 - h + 3, x2: n.x + w / 2, y2: n.y - n.r - 3 } },
        { x: n.x + n.r + 6, y: n.y + 4, anchor: 'start', box: { x1: n.x + n.r + 4, y1: n.y - 8, x2: n.x + n.r + 4 + w, y2: n.y + 7 } },
        { x: n.x - n.r - 6, y: n.y + 4, anchor: 'end', box: { x1: n.x - n.r - 4 - w, y1: n.y - 8, x2: n.x - n.r - 4, y2: n.y + 7 } },
      ];
      let chosen = null;
      for (const c of cands) {
        if (c.box.x1 < 6 || c.box.x2 > W - 6 || c.box.y1 < 4 || c.box.y2 > H - 4) continue;
        if (circleBoxes.some(cb => overlaps(c.box, cb))) continue;
        if (labelBoxes.some(lb => overlaps(c.box, lb))) continue;
        chosen = { x: c.x, y: c.y, anchor: c.anchor, collided: false };
        labelBoxes.push(c.box);
        break;
      }
      if (!chosen) {
        chosen = { x: n.x, y: n.y + n.r + 14, anchor: 'middle', collided: true };
      }
      labelPlacements.set(n.id, chosen);
    });

    const NS = 'http://www.w3.org/2000/svg';
    netSvg.innerHTML = '';
    const guideLayer = document.createElementNS(NS, 'g');
    guideLayer.setAttribute('aria-hidden', 'true');
    [95, 180].forEach(ryGuide => {
      const ell = document.createElementNS(NS, 'ellipse');
      ell.setAttribute('class', 'net-guide-ring');
      ell.setAttribute('cx', String(CX));
      ell.setAttribute('cy', String(CY));
      ell.setAttribute('rx', String(Math.round(ryGuide * rxScale)));
      ell.setAttribute('ry', String(ryGuide));
      guideLayer.appendChild(ell);
    });
    const edgeLayer = document.createElementNS(NS, 'g');
    const latentLayer = document.createElementNS(NS, 'g');
    latentLayer.setAttribute('id', 'net-latent-layer');
    const tagLayer = document.createElementNS(NS, 'g');
    tagLayer.setAttribute('id', 'net-edge-tags');
    const nodeLayer = document.createElementNS(NS, 'g');

    netData.edges.forEach(e => {
      const a = posById.get(e.from), b = posById.get(e.to);
      if (!a || !b) return;
      const isCoreEdge = a.tier >= 2 || b.tier >= 2;
      const line = document.createElementNS(NS, 'line');
      line.setAttribute('class', 'net-edge-line' + (isCoreEdge ? ' is-core-edge' : ''));
      line.setAttribute('data-from', e.from);
      line.setAttribute('data-to', e.to);
      line.setAttribute('data-group', e.group);
      line.setAttribute('data-rigor', e.rigor || 'interpretive');
      line.setAttribute('x1', String(Math.round(a.x)));
      line.setAttribute('y1', String(Math.round(a.y)));
      line.setAttribute('x2', String(Math.round(b.x)));
      line.setAttribute('y2', String(Math.round(b.y)));
      edgeLayer.appendChild(line);
    });

    getLatentEdges().forEach(e => {
      const a = posById.get(e.from), b = posById.get(e.to);
      if (!a || !b) return;
      const line = document.createElementNS(NS, 'line');
      line.setAttribute('class', 'net-latent-line ' + (e.kind === 'converges_on' ? 'is-converge' : 'is-contrast'));
      line.setAttribute('data-from', e.from);
      line.setAttribute('data-to', e.to);
      line.setAttribute('x1', String(Math.round(a.x)));
      line.setAttribute('y1', String(Math.round(a.y)));
      line.setAttribute('x2', String(Math.round(b.x)));
      line.setAttribute('y2', String(Math.round(b.y)));
      line.style.display = 'none';
      latentLayer.appendChild(line);
    });

    // Draw peripheral nodes first so high-prominence hubs sit cleanly on top
    [...nList].reverse().forEach(n => {
      const g = document.createElementNS(NS, 'g');
      g.setAttribute('class', 'net-node-g');
      g.setAttribute('data-nid', n.id);
      g.setAttribute('data-cat', n.category);
      g.setAttribute('data-tier', String(n.tier));
      const r = n.r;
      const cxStr = String(Math.round(n.x));
      const cyStr = String(Math.round(n.y));
      if (n.tier >= 3) {
        const halo = document.createElementNS(NS, 'circle');
        halo.setAttribute('class', 'net-node-halo');
        halo.setAttribute('cx', cxStr);
        halo.setAttribute('cy', cyStr);
        halo.setAttribute('r', String(Math.round((r + 4.5) * 10) / 10));
        g.appendChild(halo);
      }
      const hitC = document.createElementNS(NS, 'circle');
      hitC.setAttribute('class', 'net-node-hit');
      hitC.setAttribute('cx', cxStr);
      hitC.setAttribute('cy', cyStr);
      hitC.setAttribute('r', String(Math.max(18, Math.round(r + 10))));
      hitC.setAttribute('fill', 'transparent');
      g.appendChild(hitC);
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('class', 'net-node-circle');
      c.setAttribute('cx', cxStr);
      c.setAttribute('cy', cyStr);
      c.setAttribute('r', String(r));
      g.appendChild(c);

      const pl = labelPlacements.get(n.id) || { x: n.x, y: n.y + r + 14, anchor: 'middle', collided: false };
      const lbl = document.createElementNS(NS, 'text');
      lbl.setAttribute('class', 'net-node-label' + (pl.collided ? ' is-collided' : ''));
      lbl.setAttribute('x', String(Math.round(pl.x)));
      lbl.setAttribute('y', String(Math.round(pl.y)));
      lbl.setAttribute('text-anchor', pl.anchor);
      lbl.textContent = n.shortName;
      g.appendChild(lbl);

      const canHoverNet = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      if (canHoverNet) {
        g.addEventListener('mouseenter', () => showNetTip(n, n.x, n.y));
        g.addEventListener('mouseleave', hideNetTip);
      }
      g.addEventListener('click', () => selectNetNode(n.id));
      nodeLayer.appendChild(g);
    });

    netSvg.addEventListener('mouseleave', hideNetTip);
    netSvg.appendChild(guideLayer);
    netSvg.appendChild(latentLayer);
    netSvg.appendChild(edgeLayer);
    netSvg.appendChild(nodeLayer);
    netSvg.appendChild(tagLayer);
    renderEntityNetDrawer(null);
    requestAnimationFrame(() => {
      const wrap = netSvg.parentElement;
      if (wrap && wrap.scrollWidth > wrap.clientWidth) {
        wrap.scrollLeft = Math.round((wrap.scrollWidth - wrap.clientWidth) * 0.5);
      }
    });
  }
  secEl.querySelectorAll('.landscape-tab[data-ltab="network"], .landscape-tab').forEach(tb => {
    tb.addEventListener('click', () => {
      requestAnimationFrame(() => {
        if (netSvg && paneNet && paneNet.style.display !== 'none') {
          const wrap = netSvg.parentElement;
          if (wrap && wrap.scrollWidth > wrap.clientWidth && wrap.scrollLeft === 0) {
            wrap.scrollLeft = Math.round((wrap.scrollWidth - wrap.clientWidth) * 0.5);
          }
        }
      });
    });
  });

  if (latentToggleBtn) {
    latentToggleBtn.addEventListener('click', () => {
      ensureEngineeringStack().then(() => {
        showLatentEdges = !showLatentEdges;
        latentToggleBtn.classList.toggle('active', showLatentEdges);
        latentToggleBtn.setAttribute('aria-pressed', showLatentEdges ? 'true' : 'false');
        selectNetNode(selectedNetNodeId);
      });
    });
  }
  document.querySelectorAll('#net-filter-pills .pill-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      activeNetGroup = btn.getAttribute('data-ngroup') || 'all';
      document.querySelectorAll('#net-filter-pills .pill-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectNetNode(selectedNetNodeId);
    });
  });
  document.querySelectorAll('#net-rigor-pills .pill-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetRigor = btn.getAttribute('data-nrigor') || 'hard';
      if (targetRigor === 'hard' && document.querySelectorAll('#net-rigor-pills .pill-btn').length === 1) {
        activeNetRigor = activeNetRigor === 'hard' ? 'all' : 'hard';
        btn.classList.toggle('active', activeNetRigor === 'hard');
        btn.setAttribute('aria-pressed', activeNetRigor === 'hard' ? 'true' : 'false');
      } else {
        activeNetRigor = targetRigor;
        document.querySelectorAll('#net-rigor-pills .pill-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      }
      selectNetNode(selectedNetNodeId);
    });
  });
  document.getElementById('net-reset-btn')?.addEventListener('click', () => {
    activeNetGroup = 'all';
    activeNetRigor = 'all';
    document.querySelectorAll('#net-filter-pills .pill-btn').forEach(b => b.classList.toggle('active', b.getAttribute('data-ngroup') === 'all'));
    document.querySelectorAll('#net-rigor-pills .pill-btn').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-nrigor') === 'all');
      b.setAttribute('aria-pressed', 'false');
    });
    showLatentEdges = false;
    if (latentToggleBtn) {
      latentToggleBtn.classList.remove('active');
      latentToggleBtn.setAttribute('aria-pressed', 'false');
    }
    selectedNetNodeId = null;
    selectNetNode(null);
  });
})();

// Weekly Recent Updates Week Switcher
(function initWeeklyUpdates() {
  const rawEl = document.getElementById('weekly-updates-data');
  const boardEl = document.getElementById('lt-wk-board');
  const rangeEl = document.getElementById('lt-wk-range');
  const statEl = document.getElementById('lt-wk-stat');
  const footEl = document.getElementById('lt-wk-foot');
  const prevBtn = document.getElementById('lt-wk-prev');
  const nextBtn = document.getElementById('lt-wk-next');
  if (!rawEl || !boardEl || !rangeEl || !statEl || !footEl) return;
  const wkData = JSON.parse(rawEl.textContent);
  const weeks = wkData.weeks || [];
  if (!weeks.length) return;
  let curIdx = weeks.length - 1;
  function renderWeek(idx) {
    if (idx < 0 || idx >= weeks.length) return;
    curIdx = idx;
    const wk = weeks[curIdx];
    boardEl.innerHTML = renderWeeklyBoardHtml(wk, wkData.todayIso, false);
    rangeEl.textContent = wk.rangeLabel;
    statEl.textContent = `本周 +${wk.count} · 共 ${wkData.totalCount} 篇`;
    footEl.innerHTML = renderWeeklyFootHtml(weeks, curIdx, wkData.folio || '');
    if (prevBtn) prevBtn.disabled = curIdx <= 0;
    if (nextBtn) nextBtn.disabled = curIdx >= weeks.length - 1;
  }
  prevBtn?.addEventListener('click', () => renderWeek(curIdx - 1));
  nextBtn?.addEventListener('click', () => renderWeek(curIdx + 1));
  footEl.addEventListener('click', ev => {
    const btn = ev.target.closest('[data-wk-idx]');
    if (!btn) return;
    renderWeek(Number(btn.getAttribute('data-wk-idx')));
  });
})();

// Living Interactive Broadsheet Chart Plates & Lightbox
(function initSectorLivingCharts() {
  const CHARTS = getSectorChartsStore();
  if (!CHARTS || Object.keys(CHARTS).length === 0) return;
  RWCommon.initLivingCharts({
    chartMap: CHARTS,
    onReadBlog: function (st) {
      if (st && st.rawFile) openBlogModal(st.rawFile, true);
    },
    extraChartEvent: 'rw-open-chart',
  });
})();

// URL Hash Deep-Linking (#blog=..., #entity=..., #node=..., #entities, #blogs, #charts, #ontology)
function clearReloadQueryParam() {
  try {
    if (!window.location.search || !window.location.search.includes('_r=')) return;
    const u = new URL(window.location.href);
    if (u.searchParams.has('_r')) {
      u.searchParams.delete('_r');
      history.replaceState(null, '', u.pathname + (u.search || '') + (u.hash || ''));
    }
  } catch (_e) {}
}

function tryReloadStaleHash(hash) {
  try {
    const key = 'rw-stale-hash:' + window.location.pathname + hash;
    const prev = Number(window.sessionStorage.getItem(key) || 0);
    const now = Date.now();
    if (prev && now - prev < 60000) return false;
    window.sessionStorage.setItem(key, String(now));
    const u = new URL(window.location.href);
    u.searchParams.set('_r', String(now));
    window.location.replace(u.toString());
    return true;
  } catch (_e) {
    return false;
  }
}

function handleHashDeepLink() {
  const h = window.location.hash || '';
  if (!h || h === '#') {
    closeReaderFromRouter();
    document.body.style.overflow = '';
    return;
  }
  if (h.startsWith('#blog=')) {
    const target = decodeURIComponent(h.slice(6));
    if (!findBlog(target) && tryReloadStaleHash(h)) return;
    clearReloadQueryParam();
    openBlogModal(target, false);
  } else if (h.startsWith('#entity=')) {
    const target = decodeURIComponent(h.slice(8));
    if (!findEntity(target) && tryReloadStaleHash(h)) return;
    clearReloadQueryParam();
    openEntityModal(target, false);
  } else if (h.startsWith('#node=')) {
    closeReaderFromRouter();
    const target = decodeURIComponent(h.slice(6));
    if (DATA.nodes[target]) {
      selectNode(target, true);
      document.getElementById('sec-map')?.scrollIntoView({ behavior: 'smooth' });
    }
  } else if (h.startsWith('#topic=')) {
    closeReaderFromRouter();
    const bucketId = decodeURIComponent(h.slice(7));
    if (typeof window.__activateLandscapeTab === 'function') window.__activateLandscapeTab('topics');
    if (topicBubblesCtrl && typeof topicBubblesCtrl.selectBucket === 'function') {
      topicBubblesCtrl.selectBucket(bucketId, true);
    }
    document.getElementById('sec-landscape')?.scrollIntoView({ behavior: 'smooth' });
  } else if (h.startsWith('#edge=')) {
    closeReaderFromRouter();
    const edgeId = decodeURIComponent(h.slice(6));
    if (typeof window.__activateLandscapeTab === 'function') window.__activateLandscapeTab('topics');
    if (topicBubblesCtrl && typeof topicBubblesCtrl.selectEdge === 'function') {
      topicBubblesCtrl.selectEdge(edgeId, true);
    }
    document.getElementById('sec-landscape')?.scrollIntoView({ behavior: 'smooth' });
  } else if (h === '#sec-landscape' || h === '#sec-map') {
    closeReaderFromRouter();
    document.getElementById(h.slice(1))?.scrollIntoView({ behavior: 'smooth' });
  } else if (h === '#ontology' || h === '#sec-focus') {
    closeReaderFromRouter();
    const focusEl = document.getElementById('sec-focus');
    if (focusEl) {
      if (typeof window.__activateLandscapeTab === 'function') window.__activateLandscapeTab('focus');
      focusEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      document.getElementById('sec-landscape')?.scrollIntoView({ behavior: 'smooth' });
    }
  } else if (h === '#entities' || h === '#blogs' || h === '#blogs-anchor' || h === '#charts' || h === '#sec-charts') {
    closeReaderFromRouter();
    const wantCharts = (h === '#charts' || h === '#sec-charts');
    activeArchiveCat = (h === '#entities') ? 'entities' : 'blogs';
    archiveChartsOnly = wantCharts;
    archiveShowAll = false;
    renderArchive();
    document.getElementById('sec-archive')?.scrollIntoView({ behavior: 'smooth' });
  }
}
handleHashDeepLink();
window.addEventListener('hashchange', handleHashDeepLink);
window.addEventListener('popstate', handleHashDeepLink);

(() => {
  function bootSectorLineageTree() {
    const host = document.getElementById('sector-lineage-tree-host');
    const dataEl = document.getElementById('sector-lineage-tree-data');
    if (!host || !dataEl || !window.LineageTree || host.dataset.mounted === '1') return;
    if (host.offsetParent === null) return;
    let treeData = null;
    try { treeData = JSON.parse(dataEl.textContent); } catch (_) { return; }
    host.dataset.mounted = '1';
    window.LineageTree.mount(host, treeData, {
      compactHeader: true,
      layout: 'horizontal',
      simplified: Boolean(host.closest('.landscape-subsec')),
      onOpenRoute: route => {
        if (!route) return;
        if (route.startsWith('blog:')) {
          openBlogModal(route.slice(5), true);
        } else if (route.startsWith('entity:')) {
          openEntityModal(route.slice(7), true);
        } else if (route.startsWith('node:')) {
          const nid = route.slice(5);
          if (DATA.nodes[nid]) {
            selectNode(nid, true);
            document.getElementById('sec-map')?.scrollIntoView({ behavior: 'smooth' });
          }
        } else if (route.startsWith('href:')) {
          window.open(route.slice(5), '_blank', 'noopener,noreferrer');
        } else if (route.startsWith('url:')) {
          window.open(route.slice(4), '_blank', 'noopener,noreferrer');
        }
      },
    });
  }
  window.__mountSectorLineageTree = bootSectorLineageTree;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootSectorLineageTree);
  } else {
    bootSectorLineageTree();
  }
  window.addEventListener('rw-feedback-sync', () => renderArchive());
})();

RWCommon.initScrollSpy({ offset: 130 });
