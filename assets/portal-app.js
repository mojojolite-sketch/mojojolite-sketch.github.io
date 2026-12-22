RWCommon.initThemeSwitcher();

const ARCHIVE = JSON.parse(document.getElementById('archive-data').textContent);
const RECS = JSON.parse(document.getElementById('rec-data').textContent);
const PORTAL_SECTORS = JSON.parse(document.getElementById('portal-sectors-data').textContent);
const PORTAL_CHARTS = JSON.parse(document.getElementById('portal-charts-data').textContent || '[]');
const CHART_BY_KEY = Object.fromEntries(PORTAL_CHARTS.map(c => [c.key, c]));
const qInput = document.getElementById('archive-q');
const resultsEl = document.getElementById('archive-results');
const clearBtn = document.getElementById('archive-clear');
let activeKind = 'blog';
let activeEntityRole = 'all';
let activeEntitySort = 'weight';
let activeChartSector = 'all';
const BLOG_PAGE_STEP = 10;
const BLOG_LOAD_INCREMENT = 20;
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const BLOG_ITEMS = ARCHIVE.filter(item => item.kind === 'blog');
const BLOG_DATE_COUNTS = new Map();
let BLOG_UNDATED_COUNT = 0;
for (const item of BLOG_ITEMS) {
  const d = String(item.date || '').trim();
  if (ISO_DATE_RE.test(d)) {
    BLOG_DATE_COUNTS.set(d, (BLOG_DATE_COUNTS.get(d) || 0) + 1);
  } else {
    BLOG_UNDATED_COUNT += 1;
  }
}
const BLOG_ISO_DATES = [...BLOG_DATE_COUNTS.keys()].sort((a, b) => b.localeCompare(a));
const RECENT_BLOG_DATES = BLOG_ISO_DATES.slice(0, 5);
let chartsPageSize = 12;
let blogPageSize = BLOG_PAGE_STEP;
let activeBlogDate = 'all';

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
  window.PortalConstellation.mount({
    svgEl,
    tipEl: document.getElementById('portal-constellation-tip'),
    dockEl: document.getElementById('sector-dock'),
    railFeedEl: document.getElementById('portal-rail-feed'),
    panelEl: document.getElementById('portal-node-panel'),
    data: constellationData,
  });
})();

function fmtSummary(s, maxLen = 96) {
  const str = String(s || '').trim();
  if (!str) return '';
  return str.length > maxLen ? str.slice(0, maxLen) + '…' : str;
}

function rowHtml(item, summary, showSec = true) {
  const rawDate = String(item.date || '').trim();
  const dateStr = rawDate && rawDate !== '日期未披露' ? rawDate : '';
  return `
    <tr>
      <td class="r-badge">${escHtml(item.badge)}</td>
      ${showSec ? `<td class="r-sec">${escHtml(item.sector)}${dateStr ? `<span class="r-date">${escHtml(dateStr)}</span>` : ''}</td>` : ''}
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
    || (activeKind === 'blog' && activeBlogDate !== 'all')
    || (activeKind === 'charts' && activeChartSector !== 'all')
    || (activeKind === 'entity' && (activeEntityRole !== 'all' || activeEntitySort !== 'weight'));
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

  if (activeKind === 'blog') {
    const qMatched = BLOG_ITEMS.filter(item =>
      !q || (item.title + ' ' + item.summary + ' ' + item.sector + ' ' + item.badge + ' ' + (item.date || '')).toLowerCase().includes(q)
    );
    const qDateCounts = new Map();
    let qUndatedCount = 0;
    for (const item of qMatched) {
      const d = String(item.date || '').trim();
      if (ISO_DATE_RE.test(d)) {
        qDateCounts.set(d, (qDateCounts.get(d) || 0) + 1);
      } else {
        qUndatedCount += 1;
      }
    }
    const curDateIdx = BLOG_ISO_DATES.indexOf(activeBlogDate);
    const prevDisabled = !BLOG_ISO_DATES.length
      || activeBlogDate === 'undated'
      || curDateIdx >= BLOG_ISO_DATES.length - 1;
    const nextDisabled = !BLOG_ISO_DATES.length
      || activeBlogDate === 'all'
      || activeBlogDate === 'undated'
      || curDateIdx <= 0;
    const chipsHtml = RECENT_BLOG_DATES.map(d => {
      const cnt = qDateCounts.get(d) || 0;
      const shortD = d.slice(5);
      return `<button type="button" class="ent-role-btn${activeBlogDate === d ? ' is-active' : ''}" data-bdate="${escHtml(d)}">${escHtml(shortD)} (${cnt})</button>`;
    }).join('');
    const selectOptsHtml = `<option value="all"${activeBlogDate === 'all' ? ' selected' : ''}>全部日期 (${qMatched.length})</option>`
      + BLOG_ISO_DATES.map(d => {
          const cnt = qDateCounts.get(d) || 0;
          return `<option value="${escHtml(d)}"${activeBlogDate === d ? ' selected' : ''}>${escHtml(d)} (${cnt})</option>`;
        }).join('')
      + (BLOG_UNDATED_COUNT > 0
          ? `<option value="undated"${activeBlogDate === 'undated' ? ' selected' : ''}>日期未披露 (${qUndatedCount})</option>`
          : '');
    const barHtml = '<div class="ent-bar blog-date-bar">'
      + '<div class="ent-subpills">'
      + `<button type="button" class="ent-role-btn${activeBlogDate === 'all' ? ' is-active' : ''}" data-bdate="all">全部 (${qMatched.length})</button>`
      + chipsHtml
      + '</div>'
      + '<div class="blog-date-nav">'
      + `<button type="button" class="ent-role-btn blog-date-step" id="blog-date-prev"${prevDisabled ? ' disabled' : ''}>‹ 前一天</button>`
      + `<select id="blog-date-select" class="blog-date-select" aria-label="按日期筛选导读">${selectOptsHtml}</select>`
      + `<button type="button" class="ent-role-btn blog-date-step" id="blog-date-next"${nextDisabled ? ' disabled' : ''}>后一天 ›</button>`
      + '</div></div>';
    const filtered = activeBlogDate === 'all'
      ? qMatched
      : activeBlogDate === 'undated'
        ? qMatched.filter(item => !ISO_DATE_RE.test(String(item.date || '').trim()))
        : qMatched.filter(item => String(item.date || '').trim() === activeBlogDate);
    let bodyHtml = '';
    if (!filtered.length) {
      bodyHtml = '<p class="archive-empty-note">该日期或筛选条件下暂无导读。可切换日期或点击「全部」。</p>';
    } else {
      const cap = blogPageSize;
      const moreBlogsHtml = filtered.length > cap
        ? `<div class="charts-more-bar"><button type="button" class="ent-role-btn" id="blogs-load-more">展开更多导读（已显示 ${cap} / 共 ${filtered.length} 条） ↓</button></div>`
        : '';
      bodyHtml = '<table class="res-table"><tbody>'
        + filtered.slice(0, cap).map(item => rowHtml(item, fmtSummary(item.summary, 96))).join('')
        + '</tbody></table>'
        + moreBlogsHtml;
    }
    resultsEl.innerHTML = barHtml + bodyHtml;
    resultsEl.querySelectorAll('[data-bdate]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeBlogDate = btn.getAttribute('data-bdate') || 'all';
        blogPageSize = BLOG_PAGE_STEP;
        renderArchive();
      });
    });
    resultsEl.querySelector('#blog-date-select')?.addEventListener('change', (ev) => {
      activeBlogDate = ev.target.value || 'all';
      blogPageSize = BLOG_PAGE_STEP;
      renderArchive();
    });
    resultsEl.querySelector('#blog-date-prev')?.addEventListener('click', () => {
      if (!BLOG_ISO_DATES.length || activeBlogDate === 'undated') return;
      if (activeBlogDate === 'all') {
        activeBlogDate = BLOG_ISO_DATES[0];
      } else {
        const idx = BLOG_ISO_DATES.indexOf(activeBlogDate);
        if (idx >= 0 && idx < BLOG_ISO_DATES.length - 1) activeBlogDate = BLOG_ISO_DATES[idx + 1];
      }
      blogPageSize = BLOG_PAGE_STEP;
      renderArchive();
    });
    resultsEl.querySelector('#blog-date-next')?.addEventListener('click', () => {
      const idx = BLOG_ISO_DATES.indexOf(activeBlogDate);
      if (idx > 0) {
        activeBlogDate = BLOG_ISO_DATES[idx - 1];
        blogPageSize = BLOG_PAGE_STEP;
        renderArchive();
      }
    });
    resultsEl.querySelector('#blogs-load-more')?.addEventListener('click', () => {
      blogPageSize += BLOG_LOAD_INCREMENT;
      renderArchive();
    });
    return;
  }

  const filtered = ARCHIVE.filter(item => {
    if (item.kind === 'deep_dive') return false;
    const qMatch = !q || (item.title + ' ' + item.summary + ' ' + item.sector + ' ' + item.badge).toLowerCase().includes(q);
    return qMatch;
  });
  if (filtered.length === 0) {
    resultsEl.innerHTML = '<p class="archive-empty-note">没有匹配条目。换一个公司、人物或技术关键词再试。</p>';
    return;
  }
  const cap = 80;
  const moreHtml = filtered.length > cap
    ? `<p class="archive-empty-note">显示前 ${cap} 条，共匹配 ${filtered.length} 条。继续输入关键词可缩小范围。</p>`
    : '';
  resultsEl.innerHTML = '<table class="res-table"><tbody>' + filtered.slice(0, cap).map(item => rowHtml(item, fmtSummary(item.summary, 96))).join('') + '</tbody></table>'
    + moreHtml;
}

qInput?.addEventListener('input', () => {
  blogPageSize = BLOG_PAGE_STEP;
  chartsPageSize = 12;
  renderArchive();
});
for (const btn of document.querySelectorAll('#archive-pills button[data-kind]')) {
  btn.addEventListener('click', () => {
    const k = btn.getAttribute('data-kind');
    if (k === 'clear') {
      activeKind = 'blog';
      activeEntityRole = 'all';
      activeEntitySort = 'weight';
      activeChartSector = 'all';
      activeBlogDate = 'all';
      chartsPageSize = 12;
      blogPageSize = BLOG_PAGE_STEP;
      if (qInput) qInput.value = '';
      document.querySelectorAll('#archive-pills button').forEach(b => b.classList.toggle('active', b.getAttribute('data-kind') === 'blog'));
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
