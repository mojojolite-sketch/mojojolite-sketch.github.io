RWCommon.initThemeSwitcher();

const ARCHIVE = JSON.parse(document.getElementById('archive-data').textContent);
const RECS = JSON.parse(document.getElementById('rec-data').textContent);
const PORTAL_SECTORS = JSON.parse(document.getElementById('portal-sectors-data').textContent);
const PORTAL_CHARTS = JSON.parse(document.getElementById('portal-charts-data').textContent || '[]');
const CHART_BY_KEY = Object.fromEntries(PORTAL_CHARTS.map(c => [c.key, c]));
const qInput = document.getElementById('archive-q');
const resultsEl = document.getElementById('archive-results');
const clearBtn = document.getElementById('archive-clear');
let activeKind = 'recommended';
let activeEntityRole = 'all';
let activeEntitySort = 'weight';
let activeChartSector = 'all';
let chartsPageSize = 12;
let blogPageSize = 120;

const escHtml = RWCommon.escHtml;

(function initSectorStage() {
  const stageEl = document.getElementById('sector-stage-panel');
  const tabs = [...document.querySelectorAll('.index-rail .idx-tab[data-sec-idx]')];
  if (!stageEl || !tabs.length || !PORTAL_SECTORS.length) return;
  const INIT_SEC_IDX = Number(document.getElementById('portal-sectors-data')?.dataset.defaultSectorIdx || 0);

  function setPortalRailInspect(isInspecting) {
    const railFeedEl = document.getElementById('portal-rail-feed');
    const panelEl = document.getElementById('portal-node-panel');
    const on = Boolean(isInspecting);
    if (railFeedEl) railFeedEl.hidden = on;
    if (panelEl) {
      panelEl.hidden = !on;
      if (!on) panelEl.innerHTML = '';
    }
  }

  function bindPortalMap(secIdx) {
    const s = PORTAL_SECTORS[secIdx];
    const layoutEl = document.getElementById('portal-stage-layout');
    const viewport = document.getElementById('portal-svg-viewport');
    const svgStage = document.getElementById('portal-svg-stage');
    const panelEl = document.getElementById('portal-node-panel');
    const bubbleEl = document.getElementById('portal-topic-bubbles-svg');
    setPortalRailInspect(false);
    if (s && bubbleEl && window.TopicBubbles && s.topicLandscape && (s.topicLandscape.buckets || []).length > 0) {
      window.TopicBubbles.mount({
        mode: 'portal',
        sectorUrl: s.url,
        topicLandscape: s.topicLandscape,
        svgEl: bubbleEl,
        propStripEl: null,
        drawerEl: panelEl,
        tooltipEl: document.getElementById('portal-topic-tooltip'),
        onInspectChange: function (state) {
          setPortalRailInspect(Boolean(state));
        },
      });
      return;
    }
    if (!s || !viewport || !svgStage) return;
    const graph = s.graph || { nodes: {}, hubIds: [], categoryMeta: {} };
    const nodesMap = graph.nodes || {};
    const catMeta = graph.categoryMeta || {};
    let scale = 1, panX = 0, panY = 0, dragging = false, startX = 0, startY = 0, moved = false, curNodeId = null;

    const resetZoomBtn = stageEl.querySelector('[data-map-zoom="reset"]');
    function syncZoomReset() {
      if (!resetZoomBtn) return;
      const dirty = Math.abs(scale - 1) > 0.001 || panX !== 0 || panY !== 0 || Boolean(curNodeId);
      resetZoomBtn.style.display = dirty ? '' : 'none';
    }
    function applyTransform() {
      svgStage.style.transform = 'translate(' + panX + 'px,' + panY + 'px) scale(' + scale + ')';
      syncZoomReset();
    }
    function applyHighlight(nodeId) {
      const nd = nodeId ? nodesMap[nodeId] : null;
      const neighbors = new Set();
      if (nd) {
        (nd.incoming || []).forEach(x => neighbors.add(x.from));
        (nd.outgoing || []).forEach(x => neighbors.add(x.to));
      }
      svgStage.querySelectorAll('.pele-node[data-id]').forEach(el => {
        const id = el.getAttribute('data-id');
        const info = nodesMap[id];
        el.classList.toggle('hub-node', Boolean(info && info.isHub));
        el.classList.toggle('selected', id === nodeId);
        el.classList.toggle('neighbor', Boolean(nodeId && id !== nodeId && neighbors.has(id)));
        el.classList.toggle('dimmed', Boolean(nodeId && id !== nodeId && !neighbors.has(id)));
      });
    }
    function renderNodePanel(nodeId) {
      if (!panelEl) return;
      const nd = nodeId ? nodesMap[nodeId] : null;
      if (!nd) {
        curNodeId = null;
        applyHighlight(null);
        setPortalRailInspect(false);
        syncZoomReset();
        return;
      }
      curNodeId = nodeId;
      applyHighlight(nodeId);
      syncZoomReset();
      const cat = catMeta[nd.category] || { label: '核心节点' };
      const detHtml = (nd.details || []).map(d =>
        '<div class="pnp-det-item"><div class="pnp-det-head">' + escHtml(d.heading) + '</div><p class="pnp-det-body">' + escHtml(d.text) + '</p></div>'
      ).join('') || '<p class="pnp-det-body">该节点详情可跳转至赛道完整图谱查看。</p>';

      let relHtml = '';
      if ((nd.incoming || []).length) {
        relHtml += '<div class="pnp-subhead">上游输入</div><div class="pnp-rel-list">' + nd.incoming.map(inc => {
          const t = nodesMap[inc.from];
          return '<button type="button" class="pnp-jump" data-portal-jump-node="' + escHtml(inc.from) + '"><span>' + escHtml(inc.from) + (t ? ' · ' + escHtml(t.title) : '') + '</span><span class="pnp-jump-rel">' + escHtml(inc.rel) + '</span></button>';
        }).join('') + '</div>';
      }
      if ((nd.outgoing || []).length) {
        relHtml += '<div class="pnp-subhead">下游传导</div><div class="pnp-rel-list">' + nd.outgoing.map(out => {
          const t = nodesMap[out.to];
          return '<button type="button" class="pnp-jump" data-portal-jump-node="' + escHtml(out.to) + '"><span>' + escHtml(out.to) + (t ? ' · ' + escHtml(t.title) : '') + '</span><span class="pnp-jump-rel">' + escHtml(out.rel) + '</span></button>';
        }).join('') + '</div>';
      }
      if ((nd.articles || []).length) {
        relHtml += '<div class="pnp-subhead">关联导读</div><div class="pnp-links" style="margin-bottom:8px;">' + nd.articles.map(a =>
          '<a href="' + escHtml(a.url) + '">' + escHtml(a.title) + '</a>'
        ).join('') + '</div>';
      }
      if ((nd.entities || []).length) {
        relHtml += '<div class="pnp-subhead">关联主体</div><div class="pnp-links">' + nd.entities.map(e =>
          '<a href="' + escHtml(e.url) + '">' + escHtml(e.name) + '</a>'
        ).join('') + '</div>';
      }

      panelEl.innerHTML =
        '<div class="pnp-head">'
        + '<div class="pnp-meta"><span class="pnp-id">' + escHtml(nd.id) + '</span><span>' + escHtml(cat.label || '核心节点') + '</span>'
        + (nd.isHub ? '<span class="pnp-hub">互联中枢 (' + nd.inDeg + '入 · ' + nd.outDeg + '出)</span>' : '')
        + '</div>'
        + '<div class="pnp-head-actions"><a href="' + escHtml(s.url) + '#node=' + encodeURIComponent(nd.id) + '">在赛道中查看 ↗</a>'
        + '<button type="button" class="pnp-close" data-pnp-close>收起 ×</button></div>'
        + '</div>'
        + '<h3 class="pnp-title">' + escHtml(nd.title) + '</h3>'
        + '<div class="pnp-grid"><div>' + detHtml + '</div><div>' + relHtml + '</div></div>';
      setPortalRailInspect(true);
      panelEl.querySelectorAll('[data-portal-jump-node]').forEach(btn => {
        btn.addEventListener('click', () => renderNodePanel(btn.getAttribute('data-portal-jump-node')));
      });
      panelEl.querySelector('[data-pnp-close]')?.addEventListener('click', () => renderNodePanel(null));
    }

    svgStage.querySelectorAll('.pele-node[data-id]').forEach(el => {
      const id = el.getAttribute('data-id');
      if (!nodesMap[id]) return;
      if (nodesMap[id].isHub) el.classList.add('hub-node');
      el.setAttribute('role', 'button');
      el.setAttribute('tabindex', '0');
      el.addEventListener('click', ev => {
        ev.stopPropagation();
        renderNodePanel(curNodeId === id ? null : id);
      });
      el.addEventListener('keydown', ev => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          renderNodePanel(curNodeId === id ? null : id);
        }
      });
    });

    viewport.addEventListener('wheel', ev => {
      if (!(ev.ctrlKey || ev.metaKey)) return;
      ev.preventDefault();
      scale = Math.min(2.4, Math.max(0.7, scale * (ev.deltaY < 0 ? 1.12 : 0.89)));
      applyTransform();
    }, { passive: false });

    viewport.addEventListener('pointerdown', ev => {
      if (ev.target.closest('.pele-node')) return;
      dragging = true;
      moved = false;
      startX = ev.clientX - panX;
      startY = ev.clientY - panY;
      viewport.classList.add('dragging');
      try { viewport.setPointerCapture(ev.pointerId); } catch (_e) {}
    });
    viewport.addEventListener('pointermove', ev => {
      if (!dragging) return;
      const nx = ev.clientX - startX;
      const ny = ev.clientY - startY;
      if (Math.abs(nx - panX) > 3 || Math.abs(ny - panY) > 3) moved = true;
      panX = nx; panY = ny;
      applyTransform();
    });
    function endDrag(ev) {
      if (!dragging) return;
      dragging = false;
      viewport.classList.remove('dragging');
      try { viewport.releasePointerCapture(ev.pointerId); } catch (_e) {}
      if (!moved && !ev.target.closest('.pele-node') && curNodeId) renderNodePanel(null);
    }
    viewport.addEventListener('pointerup', endDrag);
    viewport.addEventListener('pointercancel', endDrag);

    stageEl.querySelectorAll('[data-map-zoom]').forEach(btn => {
      btn.addEventListener('click', () => {
        const act = btn.getAttribute('data-map-zoom');
        if (act === '+') scale = Math.min(2.4, scale * 1.2);
        else if (act === '-') scale = Math.max(0.7, scale / 1.2);
        else { scale = 1; panX = 0; panY = 0; renderNodePanel(null); }
        applyTransform();
      });
    });
    syncZoomReset();
  }

  function renderStage(idx) {
    const s = PORTAL_SECTORS[idx];
    if (!s) return;
    const stats = [(s.metricCount ?? s.nodes) + ' ' + (s.metricUnit || '节点')];
    if (s.entities > 0) stats.push(s.entities + ' 主体');
    if (s.blogs > 0) stats.push(s.blogs + ' 篇');
    const tlBuckets = (s.topicLandscape && s.topicLandscape.buckets) || [];
    let diagHtml = '';
    if (s.svgMarkup || s.svgSrc) {
      const plateInner = s.svgMarkup
        ? s.svgMarkup
        : '<img src="' + escHtml(s.svgSrc) + '" alt="' + escHtml(s.sector) + ' 逻辑演变图谱" loading="eager">';
      diagHtml = '<div class="plate-stage-layout" id="portal-stage-layout">'
        + '<div class="plate-mat">'
        + '<div class="plate-sheet" id="portal-map-sheet">'
        + '<div class="plate-viewport" id="portal-svg-viewport">'
        + '<div class="plate-svg-stage" id="portal-svg-stage">' + plateInner + '</div>'
        + '</div></div>'
        + '<div class="plate-specimen">'
        + '<span>' + escHtml(s.sector) + ' · ' + escHtml(stats.join(' · ')) + '</span>'
        + '<div class="stage-ctrl-group">'
        + '<button type="button" class="stage-ctrl-btn" data-map-zoom="-" aria-label="缩小图谱">−</button>'
        + '<button type="button" class="stage-ctrl-btn" data-map-zoom="+" aria-label="放大图谱">+</button>'
        + '<button type="button" class="stage-ctrl-btn" data-map-zoom="reset" style="display:none;">重置</button>'
        + '<a href="' + escHtml(s.mapUrl) + '">完整图谱 ↗</a>'
        + '</div></div>'
        + '</div>'
        + '</div>';
    } else if (tlBuckets.length > 0) {
      diagHtml = '<div class="plate-stage-layout is-bubbles-layout" id="portal-stage-layout">'
        + '<div class="plate-mat">'
        + '<div class="plate-sheet is-bubbles" id="portal-map-sheet">'
        + '<div class="plate-viewport is-bubbles" id="portal-svg-viewport">'
        + '<svg id="portal-topic-bubbles-svg" viewBox="0 0 960 540" role="img" aria-label="' + escHtml(s.sector) + ' 资料主题分布气泡图"></svg>'
        + '<div class="landscape-tooltip" id="portal-topic-tooltip"></div>'
        + '</div></div>'
        + '<div class="plate-specimen">'
        + '<div class="topic-legend-bar" style="padding:0;gap:4px 12px;">'
        + '<span class="topic-legend-item"><span class="topic-legend-dot is-hard"></span>硬证据（披露/论文/工程）</span>'
        + '<span class="topic-legend-item"><span class="topic-legend-dot is-secondary"></span>访谈/研报</span>'
        + '<span class="topic-legend-item"><span class="topic-legend-dot is-news"></span>市场动态</span>'
        + '</div>'
        + '</div>'
        + '</div>'
        + '</div>';
    } else {
      diagHtml = '<p class="muted" style="margin:6px 0 0;font-size:13.5px;">' + escHtml(stats.join(' · ')) + ' · 主题气泡与关系网见 <a href="' + escHtml(s.mapUrl) + '">' + escHtml(s.sector) + '研究工作台 ↗</a></p>';
    }
    stageEl.setAttribute('aria-labelledby', 'sec-tab-' + idx);
    stageEl.innerHTML =
      '<div class="stage-head">'
      + '<div class="stage-title-wrap">'
      + '<h2 class="stage-title"><a href="' + escHtml(s.url) + '">' + escHtml(s.sector) + '</a></h2>'
      + '<p class="stage-thesis">' + escHtml(s.leadCopy) + '</p>'
      + '</div>'
      + '<a class="btn-primary stage-cta" href="' + escHtml(s.url) + '">进入赛道</a>'
      + '</div>'
      + diagHtml;

    tabs.forEach((t, i) => {
      const active = i === idx;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    bindPortalMap(idx);
  }
  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => renderStage(idx));
    tab.addEventListener('keydown', ev => {
      if (ev.key === 'ArrowRight') {
        ev.preventDefault();
        const next = (idx + 1) % tabs.length;
        tabs[next].focus();
        renderStage(next);
      } else if (ev.key === 'ArrowLeft') {
        ev.preventDefault();
        const prev = (idx - 1 + tabs.length) % tabs.length;
        tabs[prev].focus();
        renderStage(prev);
      }
    });
  });
  bindPortalMap(INIT_SEC_IDX);
})();

function fmtSummary(s, maxLen = 96) {
  const str = String(s || '').trim();
  if (!str) return '';
  return str.length > maxLen ? str.slice(0, maxLen) + '…' : str;
}

function rowHtml(item, summary, showSec = true) {
  return `
    <tr>
      <td class="r-badge">${escHtml(item.badge)}</td>
      ${showSec ? `<td class="r-sec">${escHtml(item.sector)}</td>` : ''}
      <td>
        <a class="r-title" href="${escHtml(item.url)}">${escHtml(item.title)}</a>
        ${summary ? '<span class="r-sum">' + escHtml(summary) + '</span>' : ''}
      </td>
    </tr>`;
}

function isEntityKind(kind) {
  return kind === 'companies' || kind === 'people' || kind === 'funds' || kind === 'labs';
}

function entityCntLabel(item) {
  if (item.articleCount > 0) return item.articleCount + '篇';
  if (item.relCount > 0) return item.relCount + '边';
  return '';
}

function entityHubCardHtml(item) {
  return RWCommon.renderEntityHubCardHtml({
    href: item.url,
    titleAttr: (item.badge || '') + ' · ' + (item.sector || ''),
    ecat: item.kind,
    name: item.title,
    stat: entityCntLabel(item),
    meta: item.sector,
    summary: fmtSummary(item.summary, 64),
  });
}

function entityIdxItemHtml(item) {
  const tip = (item.badge || '') + ' · ' + (item.sector || '') + (item.summary ? ' — ' + item.summary : '');
  return RWCommon.renderEntityIdxItemHtml({
    href: item.url,
    titleAttr: tip,
    ecat: item.kind,
    name: item.title,
    stat: entityCntLabel(item),
  });
}

function renderPortalLivingPlate(c) {
  const frames = c.frames || [];
  if (!frames.length) return '';
  const f0 = frames[0];
  const darkCls = f0.isDark ? ' is-dark' : '';
  const controlsHtml = frames.length > 1
    ? `<div class="living-controls"><div class="living-nav"><button type="button" class="living-step" data-lp-prev aria-label="上一张图表">‹</button><span class="living-idx" data-lp-idx>1/${frames.length}</span><button type="button" class="living-step" data-lp-next aria-label="下一张图表">›</button></div><button type="button" class="living-zoom" data-lp-open>放大</button></div>`
    : '';
  return `<div class="living-plate${darkCls}" data-living-key="${escHtml(c.key)}" data-cur="0">`
    + `<div class="living-stage" data-lp-open title="点击放大阅图">`
    + `<div class="living-frame" style="height:160px;"><img src="${escHtml(f0.src)}" alt="${escHtml(c.title)}" width="${Number(f0.w) || 1200}" height="${Number(f0.h) || 675}" loading="lazy"></div>`
    + `</div>`
    + controlsHtml
    + `</div>`;
}

function renderArchive() {
  const q = qInput ? qInput.value.trim().toLowerCase() : '';
  const hasActiveArchiveFilter = Boolean(q)
    || (activeKind === 'charts' && activeChartSector !== 'all')
    || (activeKind === 'entity' && (activeEntityRole !== 'all' || activeEntitySort !== 'weight'));
  if (!q && activeKind === 'recommended') {
    clearBtn.style.display = 'none';
    resultsEl.innerHTML = '<table class="res-table"><tbody>' + RECS.map(item => rowHtml(item, item.summary, false)).join('') + '</tbody></table>';
    return;
  }
  clearBtn.style.display = hasActiveArchiveFilter ? 'inline-block' : 'none';

  if (activeKind === 'charts') {
    const qMatched = PORTAL_CHARTS.filter(c =>
      !q || (c.title + ' ' + c.fullTitle + ' ' + c.source + ' ' + c.sector + ' ' + c.primaryTopic + ' ' + c.summary).toLowerCase().includes(q)
    );
    const secCounts = new Map();
    for (const c of qMatched) {
      secCounts.set(c.sector, (secCounts.get(c.sector) || 0) + 1);
    }
    const orderedSecs = [...secCounts.entries()].sort((a, b) => b[1] - a[1]);
    const barHtml = '<div class="ent-bar">'
      + '<div class="ent-subpills">'
      + `<button type="button" class="ent-role-btn${activeChartSector === 'all' ? ' is-active' : ''}" data-csec="all">全部赛道 (${qMatched.length})</button>`
      + orderedSecs.map(([sec, cnt]) =>
          `<button type="button" class="ent-role-btn${activeChartSector === sec ? ' is-active' : ''}" data-csec="${escHtml(sec)}">${escHtml(sec)} (${cnt})</button>`
        ).join('')
      + '</div></div>';
    const filtered = activeChartSector === 'all'
      ? qMatched
      : qMatched.filter(c => c.sector === activeChartSector);
    if (!filtered.length) {
      resultsEl.innerHTML = barHtml + '<p class="archive-empty-note">没有匹配的专题附图。换一个关键词或切换赛道再试。</p>';
    } else {
      const shown = filtered.slice(0, chartsPageSize);
      const cardsHtml = shown.map(c =>
        `<article class="dispatch-article">`
        + `<div class="dispatch-meta"><span>${escHtml(c.sector)} · ${escHtml(c.source)}</span><span>${escHtml(c.date)}</span></div>`
        + `<h3 class="dispatch-title"><a href="${escHtml(c.blogUrl)}">${escHtml(c.title)}</a></h3>`
        + `<div class="dispatch-body">${renderPortalLivingPlate(c)}<p>${escHtml(fmtSummary(c.summary, 180))}</p></div>`
        + (c.originUrl ? `<div class="dispatch-foot"><a href="${escHtml(c.originUrl)}" target="_blank" rel="noopener">原件 ↗</a></div>` : '')
        + `</article>`
      ).join('');
      const moreHtml = filtered.length > shown.length
        ? `<div class="charts-more-bar"><button type="button" class="ent-role-btn" id="charts-load-more">展开更多专题附图（剩余 ${filtered.length - shown.length} 篇） ↓</button></div>`
        : '';
      resultsEl.innerHTML = barHtml + `<div class="broadsheet-columns" id="portal-charts-gallery">${cardsHtml}</div>` + moreHtml;
    }
    resultsEl.querySelectorAll('[data-csec]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeChartSector = btn.getAttribute('data-csec') || 'all';
        chartsPageSize = 12;
        renderArchive();
      });
    });
    resultsEl.querySelector('#charts-load-more')?.addEventListener('click', () => {
      chartsPageSize += 18;
      renderArchive();
    });
    return;
  }

  if (activeKind === 'entity') {
    const allEnts = ARCHIVE.filter(item => isEntityKind(item.kind));
    const roleMatched = allEnts.filter(item => {
      if (activeEntityRole === 'org') return item.kind === 'funds' || item.kind === 'labs';
      if (activeEntityRole === 'companies' || activeEntityRole === 'people') return item.kind === activeEntityRole;
      return true;
    });
    const filtered = roleMatched.filter(item =>
      !q || (item.title + ' ' + item.summary + ' ' + item.sector + ' ' + item.badge).toLowerCase().includes(q)
    );
    const ordered = [...filtered].sort((a, b) => {
      if (activeEntitySort === 'alpha') return String(a.title || '').localeCompare(String(b.title || ''), 'zh-Hans-CN');
      return (b.weight || 0) - (a.weight || 0) || (b.articleCount || 0) - (a.articleCount || 0) || String(a.title || '').localeCompare(String(b.title || ''));
    });
    const rCounts = {
      all: allEnts.length,
      companies: allEnts.filter(x => x.kind === 'companies').length,
      people: allEnts.filter(x => x.kind === 'people').length,
      org: allEnts.filter(x => x.kind === 'funds' || x.kind === 'labs').length,
    };
    const barHtml = '<div class="ent-bar">'
      + '<div class="ent-subpills">'
      + `<button type="button" class="ent-role-btn${activeEntityRole === 'all' ? ' is-active' : ''}" data-erole="all">全部 (${rCounts.all})</button>`
      + `<button type="button" class="ent-role-btn${activeEntityRole === 'companies' ? ' is-active' : ''}" data-erole="companies">公司 (${rCounts.companies})</button>`
      + `<button type="button" class="ent-role-btn${activeEntityRole === 'people' ? ' is-active' : ''}" data-erole="people">人物 (${rCounts.people})</button>`
      + `<button type="button" class="ent-role-btn${activeEntityRole === 'org' ? ' is-active' : ''}" data-erole="org">基金与实验室 (${rCounts.org})</button>`
      + '</div>'
      + `<div class="ent-subpills">`
      + `<button type="button" class="ent-role-btn${activeEntitySort === 'weight' ? ' is-active' : ''}" data-esort="weight">按权重</button>`
      + `<button type="button" class="ent-role-btn${activeEntitySort === 'alpha' ? ' is-active' : ''}" data-esort="alpha">A–Z</button>`
      + '</div></div>';

    let bodyHtml = '';
    if (!ordered.length) {
      bodyHtml = '<p class="archive-empty-note">没有匹配的主体。换一个公司、人物或技术关键词再试。</p>';
    } else if (!q && activeEntitySort === 'weight' && ordered.length > 20) {
      const hubs = ordered.slice(0, 20);
      const rest = ordered.slice(20);
      bodyHtml = '<div class="ent-subhead">核心枢纽 · Top 20</div>'
        + '<div class="ent-hub-grid">' + hubs.map(entityHubCardHtml).join('') + '</div>'
        + `<div class="ent-subhead">书末索引 · 其余 ${rest.length} 项</div>`
        + '<div class="ent-book-index">' + rest.map(entityIdxItemHtml).join('') + '</div>';
    } else if (q && ordered.length <= 12) {
      bodyHtml = `<div class="ent-subhead">命中主体（${ordered.length}）</div>`
        + '<div class="ent-hub-grid">' + ordered.map(entityHubCardHtml).join('') + '</div>';
    } else {
      bodyHtml = `<div class="ent-subhead">主体索引（${ordered.length}）</div>`
        + '<div class="ent-book-index">' + ordered.map(entityIdxItemHtml).join('') + '</div>';
    }
    resultsEl.innerHTML = barHtml + bodyHtml;
    resultsEl.querySelectorAll('[data-erole]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeEntityRole = btn.getAttribute('data-erole') || 'all';
        renderArchive();
      });
    });
    resultsEl.querySelectorAll('[data-esort]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeEntitySort = btn.getAttribute('data-esort') || 'weight';
        renderArchive();
      });
    });
    return;
  }

  const filtered = ARCHIVE.filter(item => {
    if (item.kind === 'deep_dive') return false;
    const kMatch = activeKind === 'blog' ? item.kind === 'blog' : true;
    const qMatch = !q || (item.title + ' ' + item.summary + ' ' + item.sector + ' ' + item.badge).toLowerCase().includes(q);
    return kMatch && qMatch;
  });
  if (filtered.length === 0) {
    resultsEl.innerHTML = '<p class="archive-empty-note">没有匹配条目。换一个公司、人物或技术关键词再试。</p>';
    return;
  }
  const cap = activeKind === 'blog' ? blogPageSize : 80;
  const moreBlogsHtml = (activeKind === 'blog' && filtered.length > cap)
    ? `<div class="charts-more-bar"><button type="button" class="ent-role-btn" id="blogs-load-more">展开更多导读（已显示 ${cap} / 共 ${filtered.length} 条） ↓</button></div>`
    : (filtered.length > cap ? `<p class="archive-empty-note">显示前 ${cap} 条，共匹配 ${filtered.length} 条。继续输入关键词可缩小范围。</p>` : '');
  resultsEl.innerHTML = '<table class="res-table"><tbody>' + filtered.slice(0, cap).map(item => rowHtml(item, fmtSummary(item.summary, 96))).join('') + '</tbody></table>'
    + moreBlogsHtml;
  resultsEl.querySelector('#blogs-load-more')?.addEventListener('click', () => {
    blogPageSize += 120;
    renderArchive();
  });
}

qInput?.addEventListener('input', () => {
  blogPageSize = 120;
  chartsPageSize = 12;
  renderArchive();
});
for (const btn of document.querySelectorAll('#archive-pills button[data-kind]')) {
  btn.addEventListener('click', () => {
    const k = btn.getAttribute('data-kind');
    if (k === 'clear') {
      activeKind = 'recommended';
      activeEntityRole = 'all';
      activeEntitySort = 'weight';
      activeChartSector = 'all';
      chartsPageSize = 12;
      blogPageSize = 120;
      if (qInput) qInput.value = '';
      document.querySelectorAll('#archive-pills button').forEach(b => b.classList.toggle('active', b.getAttribute('data-kind') === 'recommended'));
      renderArchive();
      return;
    }
    activeKind = k;
    document.querySelectorAll('#archive-pills button').forEach(b => b.classList.toggle('active', b === btn));
    renderArchive();
  });
}
renderArchive();

RWCommon.initLivingCharts({
  chartMap: CHART_BY_KEY,
  onReadBlog: function (st) {
    if (st && st.blogUrl) window.location.href = st.blogUrl;
  },
});

(function initTodayFeedPager() {
  const rawEl = document.getElementById('portal-today-feed');
  const listEl = document.getElementById('today-feed-list');
  const idxEl = document.getElementById('feed-page-idx');
  const prevBtn = document.getElementById('feed-prev');
  const nextBtn = document.getElementById('feed-next');
  if (!rawEl || !listEl) return;
  let data = {};
  try { data = JSON.parse(rawEl.textContent || '{}'); } catch (_e) { return; }
  const entries = data.entries || [];
  const pageSize = Number(data.pageSize) || 8;
  const totalPages = Math.max(1, Math.ceil(entries.length / pageSize));
  if (totalPages <= 1) return;
  let page = 0;

  function renderPage(nextPage) {
    page = ((nextPage % totalPages) + totalPages) % totalPages;
    const slice = entries.slice(page * pageSize, (page + 1) * pageSize);
    let prevSec = '';
    listEl.innerHTML = slice.map(item => {
      const sec = item.sector || '';
      const secTag = sec !== prevSec ? '<span class="feed-sec">' + escHtml(sec) + '</span>' : '';
      prevSec = sec;
      return '<li class="feed-row">'
        + '<div class="feed-content">'
        + secTag
        + '<a class="feed-ttl" href="' + escHtml(item.href) + '" title="' + escHtml(item.title) + '">' + escHtml(item.title) + '</a>'
        + '</div>'
        + '</li>';
    }).join('');
    if (idxEl) idxEl.textContent = (page + 1) + '/' + totalPages;
  }
  prevBtn?.addEventListener('click', () => renderPage(page - 1));
  nextBtn?.addEventListener('click', () => renderPage(page + 1));
})();

RWCommon.initScrollSpy({ offset: 140 });
