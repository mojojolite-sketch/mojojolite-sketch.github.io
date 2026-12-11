(function() {
  RWCommon.initThemeSwitcher();

  const DATA = JSON.parse(document.getElementById('factory-data').textContent);
  const svgEl = document.getElementById('factory-svg');
  const drawerEl = document.getElementById('factory-drawer');
  const tickerEl = document.getElementById('wb-ticker');
  const routePillsEl = document.getElementById('wb-route-pills');
  const articleSelectEl = document.getElementById('wb-article-select');
  const runSelectEl = document.getElementById('wb-run-select');
  const routeBarEl = document.getElementById('wb-route-bar');
  const stageBarEl = document.getElementById('wb-stage-bar');
  const stagePillsEl = document.getElementById('wb-stage-pills');
  const kpiStripEl = document.getElementById('wb-kpi-strip');
  const articleCookingEl = document.getElementById('wb-article-cooking');
  const playBtn = document.getElementById('wb-play-btn');
  const stepBtn = document.getElementById('wb-step-btn');
  const speedBtn = document.getElementById('wb-speed-btn');
  const resetBtn = document.getElementById('wb-reset-btn');
  const ontoToolbarEl = document.getElementById('wb-onto-toolbar');
  const kgSvgEl = document.getElementById('wb-kg-svg');
  const kgLegendEl = document.getElementById('wb-kg-legend');
  const kgDrawerEl = document.getElementById('wb-kg-drawer');
  const leftTabsEl = document.getElementById('wb-left-tabs');
  const calSvgEl = document.getElementById('wb-cal-svg');
  const calGridWrapEl = document.getElementById('wb-cal-grid-wrap');
  const calTooltipEl = document.getElementById('wb-cal-tooltip');
  const calDetailEl = document.getElementById('wb-cal-detail');
  const calRangeTabsEl = document.getElementById('wb-cal-range-tabs');

  const stationById = new Map((DATA.stations || []).map(s => [s.id, s]));
  const edgeById = new Map((DATA.edges || []).map(e => [e.id, e]));
  const routeById = new Map((DATA.routes || []).map(r => [r.id, r]));
  const hasArticleSamples = Array.isArray(DATA.article_cooking) && DATA.article_cooking.length > 0;
  const calMeta = DATA.activity_calendar || {};
  const calDays = calMeta.days || {};

  const state = {
    mode: hasArticleSamples ? 'article' : 'route',
    leftTab: hasArticleSamples ? 'cooking' : 'drawer',
    articleIndex: 0,
    routeId: (DATA.routes && DATA.routes[0] && DATA.routes[0].id) || 'tg_capture',
    runIndex: 0,
    stepIdx: 0,
    playing: true,
    speed: 1,
    progress: 0,
    selectedStationId: null,
    selectedCookingItem: null,
    inspectStageIdx: null,
    ontoTab: 'tension',
    kgFocus: null,
    calRange: '26w',
    calDate: calMeta.default_date || calMeta.end_date || null,
  };

  function setLeftTab(nextTab) {
    const canCooking = state.mode === 'article' && hasArticleSamples;
    const resolved = (nextTab === 'cooking' && canCooking) ? 'cooking' : 'drawer';
    state.leftTab = resolved;
    const tabCooking = document.getElementById('wb-ltab-cooking');
    const tabDrawer = document.getElementById('wb-ltab-drawer');
    if (tabCooking) {
      tabCooking.disabled = !canCooking;
      tabCooking.classList.toggle('is-active', resolved === 'cooking');
      tabCooking.setAttribute('aria-selected', resolved === 'cooking' ? 'true' : 'false');
    }
    if (tabDrawer) {
      tabDrawer.classList.toggle('is-active', resolved === 'drawer');
      tabDrawer.setAttribute('aria-selected', resolved === 'drawer' ? 'true' : 'false');
    }
    if (articleCookingEl) {
      articleCookingEl.style.display = (resolved === 'cooking' && canCooking) ? 'block' : 'none';
    }
    if (drawerEl) {
      drawerEl.style.display = resolved === 'drawer' ? 'flex' : 'none';
    }
    if (resolved === 'cooking' && canCooking) {
      renderArticleCookingSection();
      requestAnimationFrame(() => {
        layoutCookingBridge();
        syncCookingFrameVisuals();
      });
    } else {
      renderDrawer();
    }
  }

  const escHtml = RWCommon.escHtml;

  function tierAccent(tier) {
    if (tier === 'decision1') return 'var(--ink-blue)';
    if (tier === 'policy_md') return 'var(--ink-blue)';
    if (tier === 'storage') return '#8f4310';
    if (tier === 'llm') return 'var(--accent)';
    if (tier === 'human') return '#4c5652';
    return 'var(--ink)';
  }

  function edgePathD(e) {
    const a = stationById.get(e.from);
    const b = stationById.get(e.to);
    if (!a || !b) return '';
    if (e.kind === 'feedback') {
      const x1 = a.x + a.w * 0.5;
      const y1 = a.y + a.h;
      const x2 = b.x + b.w * 0.5;
      const y2 = b.y;
      return `M ${x1} ${y1} C ${x1} 596, ${x2} 596, ${x2} 154 L ${x2} ${y2}`;
    }
    const ax = a.x + a.w;
    const ay = a.y + a.h * 0.5;
    const bx = b.x;
    const by = b.y + b.h * 0.5;
    if (Math.abs(a.x - b.x) < 20) {
      const cx = a.x + a.w * 0.5;
      const yStart = a.y < b.y ? a.y + a.h : a.y;
      const yEnd = a.y < b.y ? b.y : b.y + b.h;
      return `M ${cx} ${yStart} L ${cx} ${yEnd}`;
    }
    if (bx < ax) {
      const mx = (a.x + b.x + b.w) * 0.5;
      return `M ${a.x} ${ay} C ${mx} ${ay}, ${mx} ${by}, ${b.x + b.w} ${by}`;
    }
    const mx = (ax + bx) * 0.5;
    return `M ${ax} ${ay} C ${mx} ${ay}, ${mx} ${by}, ${bx} ${by}`;
  }

  const edgeSvgRefs = new Map();
  const stationSvgRefs = new Map();
  let mojoChefEl = null;

  function buildBlueprintSvg() {
    const NS = 'http://www.w3.org/2000/svg';
    svgEl.innerHTML = '';

    const defs = document.createElementNS(NS, 'defs');
    const marker = document.createElementNS(NS, 'marker');
    marker.setAttribute('id', 'wb-arrow');
    marker.setAttribute('viewBox', '0 0 8 8');
    marker.setAttribute('refX', '6');
    marker.setAttribute('refY', '4');
    marker.setAttribute('markerWidth', '5');
    marker.setAttribute('markerHeight', '5');
    marker.setAttribute('orient', 'auto-start-reverse');
    const mp = document.createElementNS(NS, 'path');
    mp.setAttribute('d', 'M 0 1 L 7 4 L 0 7 z');
    mp.setAttribute('fill', 'var(--muted)');
    marker.appendChild(mp);
    defs.appendChild(marker);
    svgEl.appendChild(defs);

    const wsLayer = document.createElementNS(NS, 'g');
    (DATA.workshops || []).forEach(ws => {
      const rect = document.createElementNS(NS, 'rect');
      rect.setAttribute('x', String(ws.x));
      rect.setAttribute('y', String(ws.y));
      rect.setAttribute('width', String(ws.w));
      rect.setAttribute('height', String(ws.h));
      rect.setAttribute('rx', '3');
      rect.setAttribute('fill', ws.id === 'bus' ? 'var(--paper-alt)' : 'transparent');
      rect.setAttribute('stroke', 'var(--rule)');
      rect.setAttribute('stroke-dasharray', ws.id === 'bus' ? 'none' : '4 4');
      wsLayer.appendChild(rect);

      const lbl = document.createElementNS(NS, 'text');
      lbl.setAttribute('x', String(ws.x + 10));
      lbl.setAttribute('y', String(ws.y + 18));
      lbl.setAttribute('font-size', '11');
      lbl.setAttribute('font-family', 'var(--font-mono)');
      lbl.setAttribute('fill', 'var(--muted)');
      lbl.textContent = `${ws.code} ${ws.label}`;
      wsLayer.appendChild(lbl);
    });
    svgEl.appendChild(wsLayer);

    const edgeLayer = document.createElementNS(NS, 'g');
    edgeSvgRefs.clear();
    (DATA.edges || []).forEach(e => {
      const d = edgePathD(e);
      if (!d) return;
      const p = document.createElementNS(NS, 'path');
      p.setAttribute('d', d);
      p.setAttribute('class', 'wb-edge-path' + (e.kind === 'store' ? ' is-store' : ''));
      p.setAttribute('marker-end', 'url(#wb-arrow)');
      edgeLayer.appendChild(p);
      edgeSvgRefs.set(e.id, p);
    });
    svgEl.appendChild(edgeLayer);

    const stLayer = document.createElementNS(NS, 'g');
    stationSvgRefs.clear();
    (DATA.stations || []).forEach(st => {
      const g = document.createElementNS(NS, 'g');
      g.setAttribute('class', 'wb-station-g');
      g.setAttribute('data-sid', st.id);

      const rect = document.createElementNS(NS, 'rect');
      rect.setAttribute('class', 'wb-station-box');
      rect.setAttribute('x', String(st.x));
      rect.setAttribute('y', String(st.y));
      rect.setAttribute('width', String(st.w));
      rect.setAttribute('height', String(st.h));
      rect.setAttribute('rx', '3');
      g.appendChild(rect);

      const stripe = document.createElementNS(NS, 'rect');
      stripe.setAttribute('x', String(st.x));
      stripe.setAttribute('y', String(st.y));
      stripe.setAttribute('width', '4');
      stripe.setAttribute('height', String(st.h));
      stripe.setAttribute('rx', '1');
      stripe.setAttribute('fill', tierAccent(st.tier));
      g.appendChild(stripe);

      const t1 = document.createElementNS(NS, 'text');
      t1.setAttribute('x', String(st.x + 12));
      t1.setAttribute('y', String(st.y + 23));
      t1.setAttribute('font-size', '12.5');
      t1.setAttribute('font-family', 'var(--font-serif)');
      t1.setAttribute('fill', 'var(--ink)');
      t1.textContent = st.title;
      g.appendChild(t1);

      const t2 = document.createElementNS(NS, 'text');
      t2.setAttribute('x', String(st.x + 12));
      t2.setAttribute('y', String(st.y + 42));
      t2.setAttribute('font-size', '10.5');
      t2.setAttribute('font-family', 'var(--font-mono)');
      t2.setAttribute('fill', 'var(--muted)');
      t2.textContent = st.subtitle;
      g.appendChild(t2);

      const t3 = document.createElementNS(NS, 'text');
      t3.setAttribute('x', String(st.x + 12));
      t3.setAttribute('y', String(st.y + st.h - 10));
      t3.setAttribute('font-size', '10.5');
      t3.setAttribute('fill', tierAccent(st.tier));
      t3.textContent = `${st.tierLabel} · ${(st.files || []).length} 项`;
      g.appendChild(t3);

      g.addEventListener('click', () => selectStation(st.id));
      stLayer.appendChild(g);
      stationSvgRefs.set(st.id, g);
    });
    svgEl.appendChild(stLayer);

    const tokenLayer = document.createElementNS(NS, 'g');
    mojoChefEl = document.createElementNS(NS, 'g');
    mojoChefEl.setAttribute('id', 'wb-mojo-chef');
    mojoChefEl.setAttribute('aria-hidden', 'true');
    mojoChefEl.style.display = 'none';
    mojoChefEl.style.pointerEvents = 'none';

    function addEl(tag, attrs) {
      const el = document.createElementNS(NS, tag);
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
      mojoChefEl.appendChild(el);
      return el;
    }
    // Warm-paper medallion halo so Chef Mojo reads cleanly over any track or box
    addEl('circle', { cx: 0, cy: 0, r: 19, fill: 'var(--paper)', 'fill-opacity': '0.94', stroke: 'var(--accent)', 'stroke-width': '1.4' });
    // Tiny purple cape collar
    addEl('path', { d: 'M -9 10 Q 0 15 9 10 L 7 15 Q 0 17 -7 15 Z', fill: '#6b4ca5', stroke: '#1b1f1c', 'stroke-width': '1' });
    // Monkey round ears
    addEl('circle', { cx: -10.5, cy: 2, r: 3.6, fill: '#7db86a', stroke: '#1b1f1c', 'stroke-width': '1.1' });
    addEl('circle', { cx: -10.5, cy: 2, r: 1.7, fill: '#b8dfaa' });
    addEl('circle', { cx: 10.5, cy: 2, r: 3.6, fill: '#7db86a', stroke: '#1b1f1c', 'stroke-width': '1.1' });
    addEl('circle', { cx: 10.5, cy: 2, r: 1.7, fill: '#b8dfaa' });
    // Face base (green Mojo Jojo skin + tan lower snout)
    addEl('ellipse', { cx: 0, cy: 2.5, rx: 9.5, ry: 8.5, fill: '#7db86a', stroke: '#1b1f1c', 'stroke-width': '1.15' });
    addEl('ellipse', { cx: 0, cy: 6.2, rx: 6.8, ry: 4.1, fill: '#d8ceb2', stroke: '#1b1f1c', 'stroke-width': '0.9' });
    // Cheeky grin
    addEl('path', { d: 'M -3.5 6.8 Q 0 9.6 3.5 6.8', fill: 'none', stroke: '#1b1f1c', 'stroke-width': '1.1', 'stroke-linecap': 'round' });
    // Expressive eyes + furrowed V-brow
    addEl('circle', { cx: -3.5, cy: 1.6, r: 2.7, fill: '#ffffff', stroke: '#1b1f1c', 'stroke-width': '0.95' });
    addEl('circle', { cx: 3.5, cy: 1.6, r: 2.7, fill: '#ffffff', stroke: '#1b1f1c', 'stroke-width': '0.95' });
    addEl('circle', { cx: -3.2, cy: 1.8, r: 1.2, fill: '#c93b5b' });
    addEl('circle', { cx: 3.2, cy: 1.8, r: 1.2, fill: '#c93b5b' });
    addEl('path', { d: 'M -6.8 -1.2 L 0 0.9 L 6.8 -1.2', fill: 'none', stroke: '#1b1f1c', 'stroke-width': '1.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    // Puffy pleated white Chef Toque hat + purple Mojo headband
    addEl('path', { d: 'M -8 -7 C -13 -11, -10 -19, -4 -17.5 C -2 -22, 2 -22, 4 -17.5 C 10 -19, 13 -11, 8 -7 Z', fill: '#ffffff', stroke: '#1b1f1c', 'stroke-width': '1.15', 'stroke-linejoin': 'round' });
    addEl('path', { d: 'M -3.5 -15 L -3.2 -8 M 3.5 -15 L 3.2 -8', fill: 'none', stroke: '#b8b4a8', 'stroke-width': '0.9', 'stroke-linecap': 'round' });
    addEl('rect', { x: -8.5, y: -7.5, width: 17, height: 4.2, rx: '1.2', fill: '#6b4ca5', stroke: '#1b1f1c', 'stroke-width': '1.05' });
    addEl('rect', { x: -4.2, y: -7.1, width: 8.4, height: 1.6, fill: '#ffffff', 'fill-opacity': '0.9' });

    tokenLayer.appendChild(mojoChefEl);
    svgEl.appendChild(tokenLayer);
  }

  function currentArticle() {
    const arr = DATA.article_cooking || [];
    return arr[state.articleIndex] || arr[0] || null;
  }

  function currentSequence() {
    if (state.mode === 'article') {
      const art = currentArticle();
      const stages = (art && art.stages) || [];
      const seq = stages.map(st => ({
        station: st.station,
        edge: st.edge || null,
        extra_stations: st.extra_stations || [],
        governance: st.governance || [],
        action: `${st.title} · ${st.transform}`,
        duration_ms: 0,
      }));
      return {
        title: art ? `${art.sector} · ${truncStr(art.material?.title || '', 34)}` : '单篇入库联动',
        tag: art ? `${art.entry_label} · sha256 ${art.material?.sha256 || ''}` : '',
        summary: art ? `${art.primary_topic} (${((art.topic_confidence || 0) * 100).toFixed(0)}%)` : '',
        governance: stages.length ? (stages[state.stepIdx % stages.length]?.governance || []) : ['gov_rules', 'gov_schemas'],
        steps: seq,
      };
    }
    if (state.mode === 'replay') {
      const run = (DATA.runs || [])[state.runIndex] || (DATA.runs || [])[0];
      const steps = (run && run.steps) || [];
      const seq = [];
      for (let i = 0; i < steps.length; i += 1) {
        const cur = steps[i];
        const prev = i > 0 ? steps[i - 1] : null;
        let edgeId = null;
        if (prev && prev.station !== cur.station) {
          const match = (DATA.edges || []).find(e => e.from === prev.station && e.to === cur.station);
          if (match) edgeId = match.id;
        }
        seq.push({
          station: cur.station,
          edge: edgeId,
          action: `${cur.step} · ${cur.summary_text || ''}`,
          duration_ms: cur.duration_ms || 0,
        });
      }
      return {
        title: run ? `${run.trigger} (${run.timestamp || ''})` : '运行回放',
        tag: run ? `${run.status} · ${run.total_ms} ms` : '',
        summary: run && run.counts ? `导读 ${run.counts.blogs ?? '-'} · 主体 ${run.counts.entities ?? '-'}` : '',
        governance: ['gov_schemas', 'gov_decision1'],
        steps: seq,
      };
    }
    const r = routeById.get(state.routeId) || (DATA.routes || [])[0];
    return {
      title: r ? r.label : '',
      tag: r ? r.tag : '',
      summary: r ? r.summary : '',
      governance: (r && r.governance) || [],
      steps: (r && r.steps) || [],
    };
  }

  function refreshSceneVisuals() {
    const seqObj = currentSequence();
    const steps = seqObj.steps || [];
    const activeStations = new Set();
    steps.forEach(s => {
      if (s.station) activeStations.add(s.station);
      (s.extra_stations || []).forEach(es => activeStations.add(es));
    });
    const activeEdges = new Set(steps.map(s => s.edge).filter(Boolean));
    const curStep = steps.length ? steps[state.stepIdx % steps.length] : null;
    const curGov = (curStep && curStep.governance) ? curStep.governance : (seqObj.governance || []);
    const govSet = new Set(curGov);
    const curExtra = new Set((curStep && curStep.extra_stations) || []);
    const isOverview = state.mode === 'route' && state.routeId === 'overview';

    stationSvgRefs.forEach((g, sid) => {
      const isGov = govSet.has(sid);
      const isCur = Boolean(curStep && (curStep.station === sid || curExtra.has(sid)));
      const isInRoute = activeStations.has(sid);
      g.classList.toggle('is-selected', state.selectedStationId === sid);
      g.classList.toggle('is-on', isCur);
      g.classList.toggle('is-gov-on', isGov);
      g.classList.toggle('is-dim', !isOverview && steps.length > 0 && !isInRoute && !isGov && state.selectedStationId !== sid);
    });

    edgeSvgRefs.forEach((p, eid) => {
      const on = isOverview || activeEdges.has(eid);
      p.classList.toggle('is-active', Boolean(curStep && curStep.edge === eid));
      p.classList.toggle('is-dim', !on);
    });

    if (curStep) {
      const st = stationById.get(curStep.station);
      const durTxt = curStep.duration_ms ? ` · ${curStep.duration_ms} ms` : '';
      tickerEl.innerHTML = `
        <div><span class="wb-ticker-step">[${(state.stepIdx % steps.length) + 1}/${steps.length}] ${escHtml(seqObj.title)}</span> · ${escHtml(st ? st.title : curStep.station)}：${escHtml(curStep.action)}${escHtml(durTxt)}</div>
        <div class="muted" style="font-size:12px;">${escHtml(seqObj.tag)}</div>`;
    } else {
      tickerEl.innerHTML = `
        <div><span class="wb-ticker-step">${escHtml(seqObj.title)}</span> · ${escHtml(seqObj.summary)}</div>
        <div class="muted" style="font-size:12px;">${escHtml(seqObj.tag)}</div>`;
    }

    if (state.mode === 'article') {
      renderStageBar();
      renderArticleCookingSection();
      if (!state.selectedCookingItem && state.inspectStageIdx === null) {
        renderDrawer();
      }
    }
  }

  function openInspectStage(stIdx) {
    state.stepIdx = Number(stIdx || 0);
    state.progress = 0;
    state.playing = false;
    playBtn.textContent = '播放';
    state.selectedStationId = null;
    state.selectedCookingItem = null;
    state.inspectStageIdx = state.stepIdx;
    setLeftTab('drawer');
    refreshSceneVisuals();
  }

  function stationToCookingStage(sid) {
    if (['in_tg', 'in_skills', 'in_cron', 'proc_fetch', 'proc_triage'].includes(sid)) return 0;
    if (sid === 'proc_resolve') return state.stepIdx === 2 ? 2 : 1;
    if (sid === 'store_sqlite') return state.stepIdx === 3 ? 3 : 4;
    if (['store_ingest', 'build_charts', 'build_render', 'build_sector', 'build_portal', 'gate_workspace', 'gate_policy', 'ship_publish'].includes(sid)) return 5;
    return state.stepIdx;
  }

  function selectStation(sid) {
    state.selectedStationId = sid;
    state.inspectStageIdx = null;
    if (state.mode === 'article' && sid) {
      const mapped = stationToCookingStage(sid);
      state.stepIdx = mapped;
      state.progress = 0;
      state.playing = false;
      playBtn.textContent = '播放';
      state.selectedCookingItem = null;
      setLeftTab('drawer');
    } else {
      renderDrawer();
    }
    refreshSceneVisuals();
  }

  function resolveCookingItem(art, itemSpec) {
    if (!art || !itemSpec) return null;
    const k = itemSpec.kind;
    const i = itemSpec.idx;
    if (k === 'material') return { kind: 'material', rec: art.material };
    if (k === 'lineage') return { kind: 'lineage', rec: (art.lineage_rels || [])[i] };
    if (k === 'evidence') return { kind: 'evidence', rec: (art.evidences || [])[i] };
    if (k === 'entity') return { kind: 'entity', rec: (art.entities || [])[i] };
    if (k === 'observation') return { kind: 'observation', rec: (art.observations || [])[i] };
    if (k === 'relationship') return { kind: 'relationship', rec: (art.relationships || [])[i] };
    if (k === 'stack_claim') return { kind: 'stack_claim', rec: (art.stack_claims || [])[i] };
    if (k === 'question') return { kind: 'question', rec: (art.questions || [])[i] };
    return null;
  }

  function renderKvRows(entries) {
    return `<div class="wb-kv-grid">${entries.filter(([, v]) => v !== undefined && v !== null && String(v) !== '').map(([k, v]) => `
      <div class="wb-kv-k">${escHtml(k)}</div>
      <div class="wb-kv-v">${escHtml(typeof v === 'object' ? JSON.stringify(v) : v)}</div>
    `).join('')}</div>`;
  }

  function renderStationDrawer(st, inArticleMode, stageLabel) {
    if (!st) {
      const latestRun = (DATA.runs || [])[0];
      const topRuns = (DATA.runs || []).slice(0, 6).map((r, i) => `
        <div class="wb-file-row">
          <div class="wb-file-path"><button type="button" class="pnp-row-btn" data-jump-run="${i}">${escHtml(r.trigger)} · ${escHtml(r.status)} (${r.total_ms} ms)</button></div>
          <div class="wb-file-meta">${escHtml(r.timestamp)} · ${(r.steps || []).length} 工步</div>
        </div>`).join('');
      const astRows = (DATA.ast_edges || []).slice(0, 8).map(ae => `
        <button type="button" class="wb-chip-btn" data-jump-station="${escHtml(ae.to)}">${escHtml((stationById.get(ae.from)||{}).title || ae.from)} → ${escHtml((stationById.get(ae.to)||{}).title || ae.to)}</button>
      `).join('');
      const canCrossToArticle = hasArticleSamples && state.mode === 'route' && ['tg_capture', 'chat_c', 'daily_0840'].includes(state.routeId);
      drawerEl.innerHTML = `
        <div class="wb-drawer-head">
          <div>
            <h3 class="wb-drawer-title">全厂运行快照与工位索引</h3>
            <div class="wb-drawer-sub">${DATA.stations.length} 个工位 · ${DATA.ast_edges.length} 条自动扫描模块调用链</div>
          </div>
          ${canCrossToArticle ? '<button type="button" class="wb-drawer-tab" id="wb-switch-article-btn">单篇入库实景 →</button>' : ''}
        </div>
        <div class="wb-drawer-scroll">
          ${latestRun ? `<div class="wb-subhead">最近一次出厂流水（${escHtml(latestRun.timestamp)}）</div>
          <div class="wb-file-row"><div class="wb-file-path">${escHtml(latestRun.trigger)} · ${escHtml(latestRun.status)} · ${latestRun.total_ms} ms</div>
          <div class="wb-file-meta">含 ${(latestRun.steps || []).length} 个工步记录</div></div>` : ''}
          <div class="wb-subhead">最近运行历史</div>
          ${topRuns}
          ${astRows ? `<div class="wb-subhead">AST 自动扫描模块依赖样本</div><div class="wb-chip-wrap">${astRows}</div>` : ''}
        </div>`;
      bindDrawerActions();
      return;
    }

    const upEdges = (DATA.edges || []).filter(e => e.to === st.id);
    const downEdges = (DATA.edges || []).filter(e => e.from === st.id);
    const filesHtml = (st.files || []).map(f => `
      <div class="wb-file-row">
        <div class="wb-file-path">${escHtml(f.path)}</div>
        <div class="wb-file-meta">${escHtml(f.kindLabel)}${f.lines ? ` · ${f.lines} 行` : ''}${f.mtime ? ` · 更新 ${escHtml(f.mtime)}` : ''}</div>
        ${f.summary ? `<div class="wb-file-meta">${escHtml(f.summary)}</div>` : ''}
        ${(f.commands && f.commands.length) ? `<div class="wb-file-meta">CLI：${escHtml(f.commands.join(', '))}</div>` : ''}
      </div>`).join('');

    const upHtml = upEdges.map(e => `<button type="button" class="wb-chip-btn" data-jump-station="${escHtml(e.from)}">← ${escHtml((stationById.get(e.from)||{}).title || e.from)} (${escHtml(e.label)})</button>`).join('');
    const downHtml = downEdges.map(e => `<button type="button" class="wb-chip-btn" data-jump-station="${escHtml(e.to)}">${escHtml((stationById.get(e.to)||{}).title || e.to)} → (${escHtml(e.label)})</button>`).join('');

    const runHistory = (DATA.runs || []).slice(0, 5).flatMap(r =>
      (r.steps || []).filter(s => s.station === st.id).map(s => `
        <div class="wb-file-row">
          <div class="wb-file-path">${escHtml(s.step)} · ${s.duration_ms} ms</div>
          <div class="wb-file-meta">${escHtml(r.timestamp)} · ${escHtml(s.summary_text)}</div>
        </div>`)
    ).join('');

    const headTabs = inArticleMode
      ? `<button type="button" class="btn-secondary" id="wb-drawer-back-cooking">← 返回单篇增量</button>`
      : `<button type="button" class="btn-secondary" id="wb-drawer-back">← 总览</button>`;

    drawerEl.innerHTML = `
      <div class="wb-drawer-head">
        <div>
          <h3 class="wb-drawer-title">${escHtml(st.title)}</h3>
          <div class="wb-drawer-sub">${escHtml(st.tierLabel)} · ${escHtml(st.subtitle)}</div>
        </div>
        ${headTabs}
      </div>
      <div class="wb-drawer-scroll">
        <div class="wb-file-row">
          <div class="wb-file-path">${escHtml(st.role)}</div>
          <div class="wb-file-meta">${escHtml(st.io)}</div>
        </div>
        ${upHtml || downHtml ? `<div class="wb-subhead">上下游连接</div><div class="wb-chip-wrap">${upHtml}${downHtml}</div>` : ''}
        <div class="wb-subhead">管辖代码 / 规则 .md / 状态文件（${(st.files || []).length}）</div>
        ${filesHtml || '<div class="wb-file-meta">暂无扫描文件</div>'}
        ${runHistory ? `<div class="wb-subhead">最近实测耗时与产出</div>${runHistory}` : ''}
      </div>`;
    bindDrawerActions();
  }

  function renderDrawer() {
    if (state.mode !== 'article' || !hasArticleSamples) {
      const st = state.selectedStationId ? stationById.get(state.selectedStationId) : null;
      renderStationDrawer(st, false);
      return;
    }

    const art = currentArticle();
    const stages = (art && art.stages) || [];
    const sIdx = stages.length ? (state.stepIdx % stages.length) : 0;
    const curStage = stages[sIdx] || { id: 1, title: '01 · 原件摄入', station: 'proc_fetch', transform: '' };

    const resolved = resolveCookingItem(art, state.selectedCookingItem);
    if (!resolved || !resolved.rec) {
      if (state.inspectStageIdx !== null) {
        const inspIdx = stages.length ? (state.inspectStageIdx % stages.length) : 0;
        const inspStage = stages[inspIdx] || curStage;
        let listHtml = '';
        if (inspIdx === 0) {
          listHtml = `
            <div class="wb-file-row">
              <div class="wb-file-path"><button type="button" class="pnp-row-btn" data-ac-stage="0" data-ac-kind="material" data-ac-idx="0">${escHtml(art.material.record_id)}@1</button></div>
              <div class="wb-file-meta">sha256: ${escHtml(art.material.sha256)} · 发布 ${escHtml(art.material.published_at || '—')}</div>
            </div>` + (art.lineage_rels || []).map((lr, idx) => `
            <div class="wb-file-row">
              <div class="wb-file-path"><button type="button" class="pnp-row-btn" data-ac-stage="0" data-ac-kind="lineage" data-ac-idx="${idx}">血缘 · ${escHtml(lr.relation)} → ${escHtml(lr.target_title)}</button></div>
              <div class="wb-file-meta">${escHtml(lr.record_id)}</div>
            </div>`).join('');
        } else if (inspIdx === 1) {
          listHtml = (art.evidences || []).map((ev, idx) => `
            <div class="wb-file-row">
              <div class="wb-file-path"><button type="button" class="pnp-row-btn" data-ac-stage="1" data-ac-kind="evidence" data-ac-idx="${idx}">${escHtml(ev.record_id)}</button></div>
              <div class="wb-file-meta">${escHtml(truncStr(ev.excerpt, 120))}</div>
            </div>`).join('');
        } else if (inspIdx === 2) {
          listHtml = `<div class="wb-chip-wrap">` + (art.entities || []).map((e, idx) =>
            `<button type="button" class="wb-chip-btn" data-ac-stage="2" data-ac-kind="entity" data-ac-idx="${idx}">${escHtml(e.title)} (${escHtml(e.entity_type)})</button>`
          ).join('') + `</div>`;
        } else if (inspIdx === 3) {
          listHtml = (art.observations || []).map((o, idx) => `
            <div class="wb-file-row">
              <div class="wb-file-path"><button type="button" class="pnp-row-btn" data-ac-stage="3" data-ac-kind="observation" data-ac-idx="${idx}">${escHtml(o.title)}</button></div>
              <div class="wb-file-meta">${o.value === null || o.value === undefined ? '未披露缺口 (value=null)' : `${escHtml(o.value)} ${escHtml(o.unit)}`} · ${escHtml(o.verification)}</div>
            </div>`).join('');
        } else if (inspIdx === 4) {
          listHtml = (art.relationships || []).map((r, idx) => `
            <div class="wb-file-row">
              <div class="wb-file-path"><button type="button" class="pnp-row-btn" data-ac-stage="4" data-ac-kind="relationship" data-ac-idx="${idx}">${escHtml(r.from_name)} → ${escHtml(r.to_name)}</button></div>
              <div class="wb-file-meta">${escHtml(r.relation)} · ${escHtml(r.certification)}</div>
            </div>`).join('');
        } else {
          const scHtml = (art.stack_claims || []).map((sc, idx) => `
            <div class="wb-file-row">
              <div class="wb-file-path"><button type="button" class="pnp-row-btn" data-ac-stage="5" data-ac-kind="stack_claim" data-ac-idx="${idx}">${escHtml(sc.layer_label)} · ${escHtml(sc.system)}</button></div>
              <div class="wb-file-meta">${escHtml(truncStr(sc.metric_or_tradeoff || sc.mechanism, 110))}</div>
            </div>`).join('');
          const qHtml = (art.questions || []).map((q, idx) => `
            <div class="wb-file-row">
              <div class="wb-file-path"><button type="button" class="pnp-row-btn" data-ac-stage="5" data-ac-kind="question" data-ac-idx="${idx}">[${escHtml(q.question_class)}] ${escHtml(q.title)}</button></div>
              <div class="wb-file-meta">${escHtml(truncStr(q.text, 100))}</div>
            </div>`).join('');
          listHtml = scHtml + qHtml;
        }
        drawerEl.innerHTML = `
          <div class="wb-drawer-head">
            <div>
              <h3 class="wb-drawer-title">${escHtml(inspStage.title)}</h3>
              <div class="wb-drawer-sub">${escHtml(art.sector)} · 按需核验本步 SQLite 记录（点击条目查看字段）</div>
            </div>
            <button type="button" class="wb-chip-btn" id="wb-clear-inspect">← 返回工位代码</button>
          </div>
          <div class="wb-drawer-scroll">
            <div class="wb-file-row">
              <div class="wb-file-path">${escHtml(inspStage.transform)}</div>
              <div class="wb-file-meta"><a href="${escHtml(art.blog_href)}">查看已发布导读全文 ↗</a> · <a href="${escHtml(art.material.origin_url)}" target="_blank" rel="noopener">一手原件直链 ↗</a></div>
            </div>
            ${listHtml || '<div class="wb-file-meta">本篇文章在该阶段无新增记录</div>'}
          </div>`;
        bindDrawerActions();
        return;
      }
      const activeSt = stationById.get(state.selectedStationId || curStage.station);
      renderStationDrawer(activeSt, true, `当前工步 · ${curStage.short || ''}`);
      return;
    }

    const r = resolved.rec;
    let kv = [];
    if (resolved.kind === 'material') {
      kv = [
        ['record_id', r.record_id],
        ['title', r.title],
        ['published_at', r.published_at],
        ['display_source', r.display_source],
        ['origin_url', r.origin_url],
        ['sha256', r.sha256],
      ];
    } else if (resolved.kind === 'lineage') {
      kv = [
        ['record_id', r.record_id],
        ['relation', r.relation],
        ['target_id', r.target_id],
        ['target_title', r.target_title],
      ];
    } else if (resolved.kind === 'evidence') {
      kv = [
        ['record_id', r.record_id],
        ['title', r.title],
        ['location', r.location || 'article'],
        ['excerpt', r.excerpt],
      ];
    } else if (resolved.kind === 'entity') {
      kv = [
        ['record_id', r.record_id],
        ['title', r.title],
        ['entity_type', r.entity_type],
      ];
    } else if (resolved.kind === 'observation') {
      kv = [
        ['record_id', r.record_id],
        ['title', r.title],
        ['metric', r.metric],
        ['value', r.value === null || r.value === undefined ? 'null（未披露缺口）' : r.value],
        ['unit', r.unit],
        ['period', r.period],
        ['verification', r.verification],
        ['note', r.note],
      ];
    } else if (resolved.kind === 'relationship') {
      kv = [
        ['record_id', r.record_id],
        ['from_name', r.from_name],
        ['relation', r.relation],
        ['to_name', r.to_name],
        ['certification', r.certification],
        ['verification', r.verification],
        ['decision1_scores', r.scores && Object.keys(r.scores).length ? r.scores : '—'],
      ];
    } else if (resolved.kind === 'stack_claim') {
      kv = [
        ['layer', `${r.layer_label} (${r.layer_id})`],
        ['pattern_id', r.pattern_id],
        ['system', r.system],
        ['entity', r.entity],
        ['mechanism', r.mechanism],
        ['tradeoff', r.metric_or_tradeoff],
      ];
    } else if (resolved.kind === 'question') {
      kv = [
        ['record_id', r.record_id],
        ['title', r.title],
        ['question_class', r.question_class],
        ['gap_type', r.gap_type],
        ['status', r.status],
        ['text', r.text],
      ];
    }

    drawerEl.innerHTML = `
      <div class="wb-drawer-head">
        <div>
          <h3 class="wb-drawer-title">${escHtml(curStage.title)}</h3>
          <div class="wb-drawer-sub">${escHtml(art.sector)} · 命中数据库记录 ${escHtml(resolved.kind)}</div>
        </div>
        <button type="button" class="wb-chip-btn" id="wb-clear-ac-item">${state.inspectStageIdx !== null ? '← 返回记录列表' : '← 返回工位代码'}</button>
      </div>
      <div class="wb-drawer-scroll">
        <div class="wb-file-row">
          <div class="wb-file-path">${escHtml(curStage.transform)}</div>
          <div class="wb-file-meta"><a href="${escHtml(art.blog_href)}">查看已发布导读全文 ↗</a> · <a href="${escHtml(art.material.origin_url)}" target="_blank" rel="noopener">一手原件直链 ↗</a></div>
        </div>
        ${renderKvRows(kv)}
      </div>`;
    bindDrawerActions();
  }

  function renderStageBar() {
    if (!stageBarEl || !stagePillsEl || !kpiStripEl) return;
    if (state.mode !== 'article' || !hasArticleSamples) {
      stageBarEl.style.display = 'none';
      return;
    }
    const art = currentArticle();
    const stages = (art && art.stages) || [];
    const curIdx = stages.length ? (state.stepIdx % stages.length) : 0;
    const c = (art && art.counts) || {};
    stageBarEl.style.display = 'flex';
    stagePillsEl.innerHTML = stages.map((st, idx) => `
      <button type="button" class="wb-route-btn${idx === curIdx ? ' is-active' : ''}" data-stidx="${idx}">${escHtml(st.short)}${idx === curIdx ? '<span class="wb-stage-prog" aria-hidden="true"></span>' : ''}</button>
    `).join('');
    stagePillsEl.querySelectorAll('[data-stidx]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.stepIdx = Number(btn.getAttribute('data-stidx') || '0');
        state.progress = 0;
        state.playing = false;
        playBtn.textContent = '播放';
        state.selectedStationId = null;
        state.selectedCookingItem = null;
        state.inspectStageIdx = null;
        renderDrawer();
        refreshSceneVisuals();
      });
    });

    const stepNum = curIdx + 1;
    const kpis = [
      { sIdx: 0, lbl: '01 不可变原件', val: stepNum >= 1 ? `${c.materials || 1} (+${c.lineage || 0}血缘)` : '0', lit: stepNum === 1 },
      { sIdx: 1, lbl: '02 证据摘录', val: stepNum >= 2 ? (c.evidences || 0) : 0, lit: stepNum === 2 },
      { sIdx: 2, lbl: '03 归一实体', val: stepNum >= 3 ? (c.entities || 0) : 0, lit: stepNum === 3 },
      { sIdx: 3, lbl: '04 量化观测', val: stepNum >= 4 ? (c.observations || 0) : 0, lit: stepNum === 4 },
      { sIdx: 4, lbl: '05 有向本体边', val: stepNum >= 5 ? (c.relationships || 0) : 0, lit: stepNum === 5 },
      { sIdx: 5, lbl: '06 工程栈 / 命题', val: stepNum >= 6 ? `${c.stack_claims || 0} / ${c.questions || 0}` : '0 / 0', lit: stepNum === 6 },
    ];
    kpiStripEl.innerHTML = kpis.map(k => `
      <button type="button" class="wb-kpi-box${k.lit ? ' is-lit' : ''}" data-inspect-stage="${k.sIdx}" title="点击在右侧抽屉核验本步数据库记录">
        <div class="wb-kpi-lbl">${escHtml(k.lbl)}</div>
        <div class="wb-kpi-val">${escHtml(k.val)}</div>
      </button>
    `).join('');
    kpiStripEl.querySelectorAll('[data-inspect-stage]').forEach(btn => {
      btn.addEventListener('click', () => openInspectStage(Number(btn.getAttribute('data-inspect-stage') || '0')));
    });
  }

  function layoutCookingBridge() {
    const commitWrap = document.getElementById('wb-db-commit-wrap');
    const commitSvg = document.getElementById('wb-db-commit-svg');
    const ontoCard = document.getElementById('wb-delta-ontology');
    const latCard = document.getElementById('wb-delta-latent');
    if (!commitWrap || !commitSvg) return;
    const cRect = commitWrap.getBoundingClientRect();
    if (cRect.width < 40 || cRect.height < 20) return;
    const cw = Math.round(cRect.width);
    const ch = Math.round(cRect.height);
    commitSvg.setAttribute('viewBox', `0 0 ${cw} ${ch}`);
    const sx = cw * 0.5;
    let ox = cw * 0.25;
    let lx = cw * 0.75;
    if (ontoCard && latCard) {
      const or = ontoCard.getBoundingClientRect();
      const lr = latCard.getBoundingClientRect();
      const stackedSingleCol = Math.abs((or.left + or.width * 0.5) - (lr.left + lr.width * 0.5)) < 40;
      if (stackedSingleCol) {
        ox = cw * 0.27;
        lx = cw * 0.73;
      } else {
        if (or.width > 0) ox = (or.left + or.width * 0.5) - cRect.left;
        if (lr.width > 0) lx = (lr.left + lr.width * 0.5) - cRect.left;
      }
    }
    const ontoP = commitSvg.querySelector('[data-commit-pipe="ontology"]');
    const latP = commitSvg.querySelector('[data-commit-pipe="latent"]');
    if (ontoP) ontoP.setAttribute('d', `M ${sx.toFixed(1)} 0 C ${sx.toFixed(1)} ${(ch * 0.48).toFixed(1)}, ${ox.toFixed(1)} ${(ch * 0.52).toFixed(1)}, ${ox.toFixed(1)} ${ch}`);
    if (latP) latP.setAttribute('d', `M ${sx.toFixed(1)} 0 C ${sx.toFixed(1)} ${(ch * 0.48).toFixed(1)}, ${lx.toFixed(1)} ${(ch * 0.52).toFixed(1)}, ${lx.toFixed(1)} ${ch}`);
    const ontoPill = document.getElementById('wb-commit-pill-onto');
    const latPill = document.getElementById('wb-commit-pill-lat');
    if (ontoPill) ontoPill.style.left = `${((sx + ox) * 0.5).toFixed(1)}px`;
    if (latPill) latPill.style.left = `${((sx + lx) * 0.5).toFixed(1)}px`;
  }

  function syncCookingFrameVisuals() {
    if (state.mode !== 'article') return;
    const pct = Math.min(1, Math.max(0, state.progress));
    const progEl = document.querySelector('#wb-stage-pills .wb-route-btn.is-active .wb-stage-prog');
    if (progEl) {
      progEl.style.width = `${(pct * 100).toFixed(1)}%`;
    }
    const commitSvg = document.getElementById('wb-db-commit-svg');
    if (commitSvg) {
      ['ontology', 'latent'].forEach(target => {
        const cp = commitSvg.querySelector(`[data-commit-pipe="${target}"]`);
        const isAct = cp && cp.classList.contains('is-active');
        const dots = commitSvg.querySelectorAll(`.wb-commit-dot[data-commit-for="${target}"]`);
        if (isAct && cp.getTotalLength) {
          const cLen = cp.getTotalLength();
          const offsets = [0.05, 0.55];
          dots.forEach((dot, idx) => {
            const t = (pct + offsets[idx % offsets.length]) % 1;
            const dPt = cp.getPointAtLength(cLen * t);
            dot.setAttribute('cx', dPt.x.toFixed(1));
            dot.setAttribute('cy', dPt.y.toFixed(1));
            dot.classList.add('is-on');
          });
        } else {
          dots.forEach(dot => dot.classList.remove('is-on'));
        }
      });
    }
  }

  function renderArticleCookingSection() {
    if (!articleCookingEl) return;
    if (state.mode !== 'article' || !hasArticleSamples) {
      articleCookingEl.style.display = 'none';
      return;
    }
    const art = currentArticle();
    if (!art) {
      articleCookingEl.style.display = 'none';
      return;
    }
    articleCookingEl.style.display = state.leftTab === 'cooking' ? 'block' : 'none';
    const stages = art.stages || [];
    const curIdx = stages.length ? (state.stepIdx % stages.length) : 0;

    const delta = art.db_delta || {};
    const ontoD = delta.ontology || {};
    const latD = delta.latent_space || {};
    const entLit = curIdx >= 2;
    const obsLit = curIdx >= 3;
    const edgeLit = curIdx >= 4;
    const nbrLit = curIdx >= 2;
    const ontoPipeCls = (curIdx >= 2 && curIdx <= 4) ? 'wb-commit-pipe is-active' : (curIdx > 4 ? 'wb-commit-pipe is-done' : 'wb-commit-pipe');
    const latPipeCls = (curIdx === 2 || curIdx === 5) ? 'wb-commit-pipe is-latent is-active' : (curIdx > 5 ? 'wb-commit-pipe is-latent is-done' : 'wb-commit-pipe is-latent');
    const ontoPillAct = (curIdx >= 2 && curIdx <= 4) ? ' is-active' : '';
    const latPillAct = (curIdx === 2 || curIdx === 5) ? ' is-active' : '';

    const hits = ontoD.ontology_hits || {};
    const jumpChips = [
      ...(hits.stars || []).map(st => `<button type="button" class="wb-delta-chip is-onto-jump" data-jump-onto="products|product_star|${escHtml(st.id)}">产物星团 · ${escHtml(st.name)} (${st.total_entities}链)</button>`),
      ...(hits.dual_bindings || []).map(db => `<button type="button" class="wb-delta-chip is-onto-jump" data-jump-onto="tension|dual_bind|${escHtml(db.id)}">双重绑定 · ${escHtml(db.label)}</button>`),
      ...(hits.competing_bridges || []).map(cb => `<button type="button" class="wb-delta-chip is-onto-jump" data-jump-onto="tension|comp_bridge|${escHtml(cb.id)}">跨竞品桥 · ${escHtml(cb.name)} (${cb.pair_count}对)</button>`),
      ...(hits.role_hubs || []).map(rh => `<button type="button" class="wb-delta-chip is-onto-jump" data-jump-onto="tension|entity_role|${escHtml(rh.id)}">多角色枢纽 · ${escHtml(rh.name)} (${rh.active_dims}维)</button>`),
    ];

    const newEntChips = (ontoD.new_entities || []).map(ne =>
      `<span class="wb-delta-chip is-new">+ ${escHtml(ne.title)} (${escHtml(ne.entity_type)})</span>`
    ).join('');
    const growHubChips = (ontoD.enriched_hubs || []).map(gh =>
      `<span class="wb-delta-chip is-grow">${escHtml(gh.title)} (${gh.deg_before}→${gh.deg_after}边)</span>`
    ).join('');
    const predChips = (ontoD.predicate_deltas || []).map(pd =>
      `<span class="wb-delta-chip${pd.in_shadow ? ' is-shadow' : ''}">${escHtml(pd.relation)} ×${pd.count}${pd.in_shadow ? ' [观察池]' : ''}</span>`
    ).join('');

    const convRows = (latD.converges_on || []).map(le => `
      <div class="wb-latent-row is-converge">
        <div class="wb-latent-meta">同向收敛 · ${escHtml(le.layer_label)} · ${escHtml(le.self_pattern || '')}</div>
        <div>${escHtml(le.self_system)} ∥ <a href="${escHtml(le.peer_href)}">${escHtml(le.peer_system)}</a>（${escHtml(le.peer_title)} ↗）</div>
      </div>`).join('');
    const contRows = (latD.contrasts_with || []).map(le => `
      <div class="wb-latent-row is-contrast">
        <div class="wb-latent-meta">路线分歧 · ${escHtml(le.layer_label)} · ${escHtml(le.self_pattern)} vs ${escHtml(le.peer_pattern)}</div>
        <div>${escHtml(le.self_system)} vs <a href="${escHtml(le.peer_href)}">${escHtml(le.peer_system)}</a>（${escHtml(le.peer_title)} ↗）</div>
      </div>`).join('');
    const nbrRows = (latD.co_mentioned_articles || []).map(nb => `
      <div class="wb-latent-row is-neighbor">
        <div class="wb-latent-meta">共现 ${nb.shared_count} 实体 · ${escHtml(nb.sector)} · ${escHtml((nb.shared_entities || []).join(' / '))}</div>
        <div><a href="${escHtml(nb.blog_href)}">${escHtml(nb.title)} ↗</a></div>
      </div>`).join('');

    articleCookingEl.innerHTML = `
      <div class="wb-ac-head">
        <h3 class="wb-ac-title"><a href="${escHtml(art.blog_href)}">${escHtml(art.material.title)} ↗</a></h3>
        <div class="wb-ac-meta">
          <span>${escHtml(art.sector)}</span>
          <span>· ${escHtml(art.entry_label)}</span>
          <span>· ${escHtml(art.material.published_at || '—')}</span>
          <span>· sha256:${escHtml(art.material.sha256)}</span>
          <span>· <a href="${escHtml(art.material.origin_url)}" target="_blank" rel="noopener">一手原件直链 ↗</a></span>
        </div>
      </div>
      <div class="wb-db-commit-wrap" id="wb-db-commit-wrap" aria-hidden="true">
        <svg id="wb-db-commit-svg" viewBox="0 0 800 52">
          <path class="${ontoPipeCls}" data-commit-pipe="ontology" d="M 400 0 C 400 24, 200 28, 200 52"></path>
          <path class="${latPipeCls}" data-commit-pipe="latent" d="M 400 0 C 400 24, 600 28, 600 52"></path>
          <circle class="wb-commit-dot" data-commit-for="ontology" cx="200" cy="26" r="4"></circle>
          <circle class="wb-commit-dot" data-commit-for="ontology" cx="200" cy="26" r="3.2" opacity="0.75"></circle>
          <circle class="wb-commit-dot is-latent" data-commit-for="latent" cx="600" cy="26" r="4"></circle>
          <circle class="wb-commit-dot is-latent" data-commit-for="latent" cx="600" cy="26" r="3.2" opacity="0.75"></circle>
        </svg>
        <span class="wb-commit-pill${ontoPillAct}" id="wb-commit-pill-onto">ONTOLOGY MAP</span>
        <span class="wb-commit-pill is-latent${latPillAct}" id="wb-commit-pill-lat">LATENT SPACE</span>
      </div>
      <div class="wb-db-delta-grid">
        <section class="wb-delta-card${entLit ? ' is-visible' : ''}${(curIdx >= 2 && curIdx <= 4) ? ' is-active' : ''}" id="wb-delta-ontology" aria-label="Ontology Map 增量">
          <div class="wb-delta-head">
            <span class="wb-delta-title">Ontology Map 增量</span>
            <span class="wb-delta-badge">+${ontoD.new_entities_count || 0} 新建 · ${ontoD.enriched_entities_count || 0} 枢纽增边 · +${ontoD.added_edges || 0} 有向边</span>
          </div>
          <div class="wb-delta-metrics">
            <button type="button" class="wb-delta-metric${entLit ? ' is-lit' : ''}" data-inspect-stage="2" title="点击在右侧抽屉查看归一实体明细">
              <div class="wb-delta-mlbl">台账实体</div>
              <div class="wb-delta-mval">${entLit ? `${ontoD.entities_before || 0} → ${ontoD.entities_after || 0} <span class="wb-delta-mplus">+${ontoD.new_entities_count || 0}新/${ontoD.enriched_entities_count || 0}丰</span>` : `${ontoD.entities_before || 0} (基线)`}</div>
            </button>
            <button type="button" class="wb-delta-metric${edgeLit ? ' is-lit' : ''}" data-inspect-stage="4" title="点击在右侧抽屉查看本体有向边明细">
              <div class="wb-delta-mlbl">有向本体边</div>
              <div class="wb-delta-mval">${edgeLit ? `${ontoD.edges_before || 0} → ${ontoD.edges_after || 0} <span class="wb-delta-mplus">+${ontoD.added_edges || 0}</span>` : `${ontoD.edges_before || 0} (基线)`}</div>
            </button>
            <button type="button" class="wb-delta-metric${obsLit ? ' is-lit' : ''}" data-inspect-stage="3" title="点击在右侧抽屉查看量化观测与缺口">
              <div class="wb-delta-mlbl">量化观测</div>
              <div class="wb-delta-mval">${obsLit ? `${ontoD.observations_before || 0} → ${ontoD.observations_after || 0} <span class="wb-delta-mplus">+${ontoD.added_observations || 0}</span>` : `${ontoD.observations_before || 0} (基线)`}</div>
            </button>
          </div>
          ${newEntChips ? `<div class="wb-delta-sub">本篇新建孤立/首见实体（${ontoD.new_entities_count || 0}）</div><div class="wb-delta-chips">${newEntChips}</div>` : ''}
          ${growHubChips ? `<div class="wb-delta-sub">既有台账实体度数增长（${ontoD.enriched_entities_count || 0}）</div><div class="wb-delta-chips">${growHubChips}</div>` : ''}
          ${predChips ? `<div class="wb-delta-sub">写入谓词分布</div><div class="wb-delta-chips">${predChips}</div>` : ''}
          ${jumpChips.length ? `<div class="wb-delta-sub">击中「02 本体结构」（点击在下方定位）</div><div class="wb-delta-chips">${jumpChips.join('')}</div>` : ''}
        </section>
        <section class="wb-delta-card is-latent${nbrLit ? ' is-visible' : ''}${(curIdx === 2 || curIdx === 5) ? ' is-active' : ''}" id="wb-delta-latent" aria-label="Latent Space 增量">
          <div class="wb-delta-head">
            <span class="wb-delta-title">Latent Space 增量</span>
            <span class="wb-delta-badge">${(latD.layers_touched || []).length} 工程层 · ${(latD.converges_on || []).length} 收敛 · ${(latD.contrasts_with || []).length} 分歧 · ${(latD.co_mentioned_articles || []).length} 邻域文</span>
          </div>
          ${convRows || contRows ? `${convRows ? `<div class="wb-delta-sub">工程潜边 · 同向收敛（${latD.converges_on.length}）</div><div class="wb-latent-list">${convRows}</div>` : ''}${contRows ? `<div class="wb-delta-sub">工程潜边 · 路线分歧（${latD.contrasts_with.length}）</div><div class="wb-latent-list">${contRows}</div>` : ''}` : '<div class="wb-file-meta">本赛道暂无工程技术栈潜边（以下展示跨篇共享实体语义邻域）</div>'}
          ${nbrRows ? `<div class="wb-delta-sub">实体共现语义邻域（跨文关联扩展 Top ${(latD.co_mentioned_articles || []).length}）</div><div class="wb-latent-list">${nbrRows}</div>` : ''}
        </section>
      </div>`;

    layoutCookingBridge();
    syncCookingFrameVisuals();

    articleCookingEl.querySelectorAll('[data-inspect-stage]').forEach(btn => {
      btn.addEventListener('click', () => openInspectStage(Number(btn.getAttribute('data-inspect-stage') || '0')));
    });
    articleCookingEl.querySelectorAll('[data-jump-onto]').forEach(btn => {
      btn.addEventListener('click', () => {
        const parts = (btn.getAttribute('data-jump-onto') || '').split('|');
        if (parts.length >= 3) {
          state.ontoTab = parts[0] || 'tension';
          state.kgFocus = { type: parts[1], key: parts.slice(2).join('|') };
          renderKnowledgeView();
          document.getElementById('knowledge-growth')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  function bindDrawerActions() {
    document.getElementById('wb-drawer-back')?.addEventListener('click', () => selectStation(null));
    document.getElementById('wb-drawer-back-cooking')?.addEventListener('click', () => {
      state.selectedStationId = null;
      state.inspectStageIdx = null;
      state.selectedCookingItem = null;
      setLeftTab('cooking');
      refreshSceneVisuals();
    });
    document.getElementById('wb-clear-inspect')?.addEventListener('click', () => {
      state.inspectStageIdx = null;
      state.selectedCookingItem = null;
      setLeftTab('cooking');
      refreshSceneVisuals();
    });
    document.getElementById('wb-clear-ac-item')?.addEventListener('click', () => {
      state.selectedCookingItem = null;
      renderDrawer();
      refreshSceneVisuals();
    });
    document.getElementById('wb-switch-article-btn')?.addEventListener('click', () => {
      const stIdx = state.selectedStationId ? stationToCookingStage(state.selectedStationId) : 0;
      setMode('article', undefined, stIdx);
    });
    drawerEl.querySelectorAll('[data-ac-kind]').forEach(btn => {
      btn.addEventListener('click', () => {
        const stIdx = Number(btn.getAttribute('data-ac-stage') || '0');
        const kind = btn.getAttribute('data-ac-kind');
        const idx = Number(btn.getAttribute('data-ac-idx') || '0');
        state.stepIdx = stIdx;
        state.progress = 0;
        state.playing = false;
        playBtn.textContent = '播放';
        state.selectedStationId = null;
        state.selectedCookingItem = { stageIdx: stIdx, kind, idx };
        renderDrawer();
        refreshSceneVisuals();
      });
    });
    drawerEl.querySelectorAll('[data-jump-station]').forEach(btn => {
      btn.addEventListener('click', () => selectStation(btn.getAttribute('data-jump-station')));
    });
    drawerEl.querySelectorAll('[data-jump-run]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-jump-run') || '0');
        setMode('replay', idx);
      });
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
    renderOntoToolbar();
    if (kgSvgEl) {
      if (state.ontoTab === 'products') drawOntologyProductsSvg();
      else drawOntologyTensionSvg();
    }
    renderKgDrawer();
  }

  function populateRouteAndRunControls() {
    if (articleSelectEl) {
      articleSelectEl.innerHTML = (DATA.article_cooking || []).map((art, i) =>
        `<option value="${i}">[${escHtml(art.sector)}] ${escHtml(truncStr(art.material?.title || '', 44))} (${escHtml(art.material?.published_at || '')})</option>`
      ).join('');
      articleSelectEl.addEventListener('change', () => {
        state.articleIndex = Number(articleSelectEl.value || '0');
        state.stepIdx = 0;
        state.progress = 0;
        state.selectedStationId = null;
        state.selectedCookingItem = null;
        state.inspectStageIdx = null;
        state.playing = true;
        playBtn.textContent = '暂停';
        renderDrawer();
        refreshSceneVisuals();
      });
    }

    routePillsEl.innerHTML = (DATA.routes || []).map(r =>
      `<button type="button" class="wb-route-btn${r.id === state.routeId ? ' is-active' : ''}" data-rid="${escHtml(r.id)}">${escHtml(r.label)}</button>`
    ).join('');
    routePillsEl.querySelectorAll('[data-rid]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.routeId = btn.getAttribute('data-rid');
        state.stepIdx = 0;
        state.progress = 0;
        state.playing = state.routeId !== 'overview';
        playBtn.textContent = state.playing ? '暂停' : '播放';
        routePillsEl.querySelectorAll('[data-rid]').forEach(b => b.classList.toggle('is-active', b.getAttribute('data-rid') === state.routeId));
        renderDrawer();
        refreshSceneVisuals();
      });
    });

    runSelectEl.innerHTML = (DATA.runs || []).map((r, i) =>
      `<option value="${i}">${escHtml(r.timestamp)} · ${escHtml(r.trigger)} (${r.total_ms} ms)</option>`
    ).join('');
    runSelectEl.addEventListener('change', () => {
      state.runIndex = Number(runSelectEl.value || '0');
      state.stepIdx = 0;
      state.progress = 0;
      state.playing = true;
      playBtn.textContent = '暂停';
      refreshSceneVisuals();
    });
  }

  function setMode(nextMode, runIdx, initStepIdx) {
    if (nextMode === 'article' && !hasArticleSamples) nextMode = 'route';
    state.mode = nextMode;
    if (typeof runIdx === 'number') state.runIndex = runIdx;
    state.stepIdx = typeof initStepIdx === 'number' ? initStepIdx : 0;
    state.progress = 0;
    state.selectedStationId = null;
    state.selectedCookingItem = null;
    state.inspectStageIdx = null;
    state.playing = nextMode !== 'route' || state.routeId !== 'overview';
    playBtn.textContent = state.playing ? '暂停' : '播放';
    const mArt = document.getElementById('mode-article-btn');
    const mRte = document.getElementById('mode-route-btn');
    const mRep = document.getElementById('mode-replay-btn');
    mArt?.classList.toggle('is-active', state.mode === 'article');
    mArt?.setAttribute('aria-selected', state.mode === 'article' ? 'true' : 'false');
    mRte?.classList.toggle('is-active', state.mode === 'route');
    mRte?.setAttribute('aria-selected', state.mode === 'route' ? 'true' : 'false');
    mRep?.classList.toggle('is-active', state.mode === 'replay');
    mRep?.setAttribute('aria-selected', state.mode === 'replay' ? 'true' : 'false');
    if (articleSelectEl) {
      articleSelectEl.style.display = state.mode === 'article' ? 'inline-block' : 'none';
      if (state.mode === 'article') articleSelectEl.value = String(state.articleIndex);
    }
    routeBarEl.style.display = state.mode === 'route' ? 'flex' : 'none';
    runSelectEl.style.display = state.mode === 'replay' ? 'inline-block' : 'none';
    if (state.mode === 'replay') runSelectEl.value = String(state.runIndex);
    if (stageBarEl) stageBarEl.style.display = state.mode === 'article' ? 'flex' : 'none';
    setLeftTab(state.mode === 'article' ? 'cooking' : 'drawer');
    refreshSceneVisuals();
  }

  leftTabsEl?.querySelectorAll('[data-left-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      setLeftTab(btn.getAttribute('data-left-tab') || 'drawer');
    });
  });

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

  function renderCalendarDetail(dateStr) {
    if (!calDetailEl) return;
    const info = dateStr ? calDays[dateStr] : null;
    if (!info) {
      calDetailEl.innerHTML = `
        <div class="wb-cal-det-head">
          <div class="wb-cal-det-date">${escHtml(dateStr || '暂无选中日期')}</div>
          <div class="wb-cal-det-meta"><span>当日无新增归档记录</span></div>
        </div>
        <p class="wb-cal-det-sum">选择左侧任意深松绿方格，回溯该日的概念主题、方法演进与精选导读。</p>`;
      return;
    }
    const c = info.counts || {};
    const countPills = [
      c.digests ? `日报信号 ${c.digests}` : '',
      c.materials ? `原件 +${c.materials}` : '',
      c.entities ? `实体 +${c.entities}` : '',
      c.relationships ? `关系 +${c.relationships}` : '',
      c.questions ? `追问 +${c.questions}` : '',
      c.reviews ? `复核 ${c.reviews}` : '',
    ].filter(Boolean).map(t => `<span class="wb-cal-det-pill">${escHtml(t)}</span>`).join('');

    const milestonesHtml = (info.milestones || []).length
      ? `<div class="wb-cal-det-sub">概念与方法演化</div><ul class="wb-cal-det-list">${
          info.milestones.map(ms => `<li class="wb-cal-det-item">${escHtml(ms)}</li>`).join('')
        }</ul>`
      : '';

    const highlightsHtml = (info.highlights || []).length
      ? `<div class="wb-cal-det-sub">当日研究脉络 (${info.highlights.length})</div><ul class="wb-cal-det-list">${
          info.highlights.map(hl => {
            const ttlHtml = hl.href
              ? `<a href="${escHtml(hl.href)}">${escHtml(hl.title)} ↗</a>`
              : escHtml(hl.title);
            return `<li class="wb-cal-det-item">
              <div><span class="wb-cal-det-sec">[${escHtml(hl.sector || '研究')}]</span>${ttlHtml}</div>
              ${hl.takeaway ? `<div class="wb-cal-det-take">${escHtml(hl.takeaway)}</div>` : ''}
            </li>`;
          }).join('')
        }</ul>`
      : '';

    calDetailEl.innerHTML = `
      <div class="wb-cal-det-head">
        <div class="wb-cal-det-date">${escHtml(info.date)}${info.weekday ? ` · ${escHtml(info.weekday)}` : ''}</div>
        <div class="wb-cal-det-meta">
          ${(info.sectors || []).slice(0, 3).map(s => `<span>${escHtml(s)}</span>`).join('')}
          ${info.daily_href ? `<a href="${escHtml(info.daily_href)}">完整日报 ↗</a>` : ''}
        </div>
      </div>
      <div class="wb-cal-det-sum">${escHtml(info.summary || '研究记录增量')}</div>
      ${countPills ? `<div class="wb-cal-det-counts">${countPills}</div>` : ''}
      ${milestonesHtml}
      ${highlightsHtml}`;
  }

  function renderActivityCalendar() {
    if (!calSvgEl) return;
    const endDate = calMeta.end_date || state.calDate;
    const earliestDate = calMeta.start_date || endDate;
    if (!endDate) return;

    const endSunOffset = 6 - isoWeekdayMon0(endDate);
    const gridEnd = isoDateOffset(endDate, endSunOffset);
    let gridStart = state.calRange === '26w' ? isoDateOffset(gridEnd, -(26 * 7 - 1)) : earliestDate;
    if (gridStart > earliestDate && state.calRange === 'all') {
      gridStart = earliestDate;
    }
    gridStart = isoDateOffset(gridStart, -isoWeekdayMon0(gridStart));

    const cells = [];
    for (let d = gridStart; d <= gridEnd; d = isoDateOffset(d, 1)) {
      cells.push(d);
    }
    const weekCount = Math.max(1, Math.ceil(cells.length / 7));
    const cellSz = 12;
    const gap = 3.5;
    const step = cellSz + gap;
    const padL = 24;
    const padT = 18;
    const w = padL + weekCount * step + 4;
    const h = padT + 7 * step + 2;

    const NS = 'http://www.w3.org/2000/svg';
    calSvgEl.setAttribute('viewBox', `0 0 ${w} ${h}`);
    calSvgEl.setAttribute('tabindex', '0');
    calSvgEl.innerHTML = '';

    [0, 2, 4].forEach(wd => {
      const lbl = ['一', '', '三', '', '五', '', ''][wd];
      const ty = padT + wd * step + cellSz - 2;
      calSvgEl.appendChild(makeSvgEl(NS, 'text', {
        x: 0, y: ty, 'font-size': 10, 'font-family': 'var(--font-mono)', fill: 'var(--faint)',
      }, lbl));
    });

    let lastMonth = '';
    for (let wk = 0; wk < weekCount; wk += 1) {
      const dWeek = cells[wk * 7];
      if (!dWeek) continue;
      const mon = dWeek.slice(0, 7);
      if (mon !== lastMonth) {
        lastMonth = mon;
        const monNum = Number(dWeek.slice(5, 7));
        calSvgEl.appendChild(makeSvgEl(NS, 'text', {
          x: padL + wk * step, y: 11, 'font-size': 10, 'font-family': 'var(--font-mono)', fill: 'var(--muted)',
        }, `${monNum}月`));
      }
    }

    const levelColor = lvl => `var(--cal-${Math.max(0, Math.min(4, Number(lvl || 0)))})`;
    cells.forEach((dstr, idx) => {
      if (dstr > endDate) return;
      const wk = Math.floor(idx / 7);
      const wd = idx % 7;
      const info = calDays[dstr];
      const lvl = info ? (info.level || 1) : 0;
      const rect = makeSvgEl(NS, 'rect', {
        class: `wb-cal-cell${state.calDate === dstr ? ' is-selected' : ''}`,
        x: (padL + wk * step).toFixed(1),
        y: (padT + wd * step).toFixed(1),
        width: cellSz,
        height: cellSz,
        rx: 2,
        fill: levelColor(lvl),
        'data-cal-date': dstr,
      });
      rect.addEventListener('mouseenter', ev => {
        if (!calTooltipEl || !calGridWrapEl) return;
        const wrapRect = calGridWrapEl.getBoundingClientRect();
        const rRect = rect.getBoundingClientRect();
        const tipText = info
          ? `${dstr}${info.weekday ? ' · ' + info.weekday : ''}\n${info.summary}`
          : `${dstr} · 无新增归档`;
        calTooltipEl.textContent = tipText;
        calTooltipEl.style.whiteSpace = 'pre-line';
        calTooltipEl.style.display = 'block';
        const leftPx = Math.max(4, Math.min(wrapRect.width - 260, rRect.left - wrapRect.left - 20));
        const topPx = Math.max(4, rRect.top - wrapRect.top - 48);
        calTooltipEl.style.left = `${leftPx.toFixed(0)}px`;
        calTooltipEl.style.top = `${topPx.toFixed(0)}px`;
      });
      rect.addEventListener('mouseleave', () => {
        if (calTooltipEl) calTooltipEl.style.display = 'none';
      });
      rect.addEventListener('click', () => {
        state.calDate = dstr;
        calSvgEl.querySelectorAll('.wb-cal-cell').forEach(c => {
          c.classList.toggle('is-selected', c.getAttribute('data-cal-date') === dstr);
        });
        renderCalendarDetail(dstr);
      });
      calSvgEl.appendChild(rect);
    });
    renderCalendarDetail(state.calDate);
  }

  function initActivityCalendar() {
    if (!calSvgEl) return;
    calRangeTabsEl?.querySelectorAll('[data-cal-range]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.calRange = btn.getAttribute('data-cal-range') || '26w';
        calRangeTabsEl.querySelectorAll('[data-cal-range]').forEach(b => {
          b.classList.toggle('is-active', b === btn);
        });
        renderActivityCalendar();
      });
    });
    calSvgEl.addEventListener('keydown', ev => {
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
        renderActivityCalendar();
      }
    });
    renderActivityCalendar();
  }

  document.getElementById('mode-article-btn')?.addEventListener('click', () => setMode('article'));
  document.getElementById('mode-route-btn')?.addEventListener('click', () => setMode('route'));
  document.getElementById('mode-replay-btn')?.addEventListener('click', () => setMode('replay', state.runIndex));
  playBtn?.addEventListener('click', () => {
    state.playing = !state.playing;
    playBtn.textContent = state.playing ? '暂停' : '播放';
  });
  stepBtn?.addEventListener('click', () => {
    const steps = currentSequence().steps || [];
    if (!steps.length) return;
    state.playing = false;
    playBtn.textContent = '播放';
    state.stepIdx = (state.stepIdx + 1) % steps.length;
    state.progress = 0;
    state.selectedCookingItem = null;
    state.inspectStageIdx = null;
    renderDrawer();
    refreshSceneVisuals();
  });
  speedBtn?.addEventListener('click', () => {
    state.speed = state.speed === 1 ? 2 : 1;
    speedBtn.textContent = `${state.speed}x`;
  });
  resetBtn?.addEventListener('click', () => {
    state.stepIdx = 0;
    state.progress = 0;
    state.selectedStationId = null;
    state.selectedCookingItem = null;
    state.inspectStageIdx = null;
    state.playing = state.mode !== 'route' || state.routeId !== 'overview';
    playBtn.textContent = state.playing ? '暂停' : '播放';
    renderDrawer();
    refreshSceneVisuals();
  });

  let lastTs = 0;
  function animateFrame(ts) {
    if (!lastTs) lastTs = ts;
    const dtSec = Math.min(0.1, (ts - lastTs) / 1000);
    lastTs = ts;

    const seqObj = currentSequence();
    const steps = seqObj.steps || [];
    if (steps.length) {
      if (state.playing) {
        state.progress += dtSec * (state.mode === 'article' ? 0.52 : 0.72) * state.speed;
        if (state.progress >= 1) {
          state.progress = 0;
          state.stepIdx = (state.stepIdx + 1) % steps.length;
          refreshSceneVisuals();
        }
      }
      const cur = steps[state.stepIdx % steps.length];
      const ep = cur.edge ? edgeSvgRefs.get(cur.edge) : null;
      const bob = state.playing ? Math.sin(ts / 140) * 1.8 : 0;
      if (ep && ep.getTotalLength) {
        const len = ep.getTotalLength();
        const pt = ep.getPointAtLength(len * Math.min(1, Math.max(0, state.progress)));
        mojoChefEl.setAttribute('transform', `translate(${pt.x.toFixed(1)}, ${(pt.y + bob).toFixed(1)})`);
        mojoChefEl.style.display = 'block';
      } else {
        const st = stationById.get(cur.station);
        if (st) {
          const cx = st.x + st.w * 0.5;
          const cy = st.y + st.h * 0.5 + bob;
          mojoChefEl.setAttribute('transform', `translate(${cx.toFixed(1)}, ${cy.toFixed(1)})`);
          mojoChefEl.style.display = 'block';
        }
      }
      syncCookingFrameVisuals();
    } else {
      mojoChefEl.style.display = 'none';
    }
    requestAnimationFrame(animateFrame);
  }

  buildBlueprintSvg();
  populateRouteAndRunControls();
  initActivityCalendar();
  renderKnowledgeView();
  setMode(state.mode);
  window.addEventListener('resize', () => {
    layoutCookingBridge();
    syncCookingFrameVisuals();
  });
  requestAnimationFrame(animateFrame);
})();
