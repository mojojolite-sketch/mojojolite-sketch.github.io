/**
 * workbench-common.js — Shared theme switcher, escaping, living chart lightbox,
 * scrollspy, and entity book-index helpers across Portal, Sector, and Workbench views.
 */
(function (global) {
  'use strict';

  const THEME_BG = {
    pine: '#f8f7f2',
    cobalt: '#fafaf8',
    slate: '#f8fafb',
    leuchtturm: '#faf7f0',
  };

  function escHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  const THEME_ORDER = ['pine', 'cobalt', 'slate', 'leuchtturm'];

  function initThemeSwitcher() {
    const btns = Array.from(document.querySelectorAll('[data-set-theme]'));
    function applyTheme(t, persist) {
      const next = THEME_BG[t] ? t : 'pine';
      document.documentElement.setAttribute('data-theme', next);
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', THEME_BG[next]);
      btns.forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-set-theme') === next ? 'true' : 'false');
      });
      if (persist) {
        try {
          localStorage.setItem('rw-theme', next);
        } catch (_e) {}
      }
      window.dispatchEvent(new CustomEvent('rw-theme-change', { detail: next }));
    }
    applyTheme(document.documentElement.getAttribute('data-theme') || 'pine', false);
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        const picked = b.getAttribute('data-set-theme') || 'pine';
        const cur = document.documentElement.getAttribute('data-theme') || 'pine';
        if (b.getAttribute('aria-pressed') === 'true') {
          const idx = THEME_ORDER.indexOf(cur);
          applyTheme(THEME_ORDER[(idx + 1) % THEME_ORDER.length], true);
        } else {
          applyTheme(picked, true);
        }
      });
    });
    return applyTheme;
  }

  function initScrollSpy(opts) {
    const cfg = opts || {};
    const offset = Number(cfg.offset) || 140;
    const navLinks = Array.from(document.querySelectorAll(cfg.selector || '.topbar-nav a[href^="#"]'));
    if (!navLinks.length) return;
    const pairs = navLinks
      .map(function (a) {
        return { a: a, href: a.getAttribute('href'), sec: document.querySelector(a.getAttribute('href')) };
      })
      .filter(function (p) { return p.sec; });
    if (!pairs.length) return;

    function update() {
      const y = window.scrollY + offset;
      let active = pairs[0];
      for (let i = 0; i < pairs.length; i++) {
        if (pairs[i].sec.offsetTop <= y) active = pairs[i];
      }
      for (let i = 0; i < pairs.length; i++) {
        const isCur = pairs[i] === active;
        pairs[i].a.classList.toggle('is-current', isCur);
        if (isCur) pairs[i].a.setAttribute('aria-current', 'location');
        else pairs[i].a.removeAttribute('aria-current');
      }
    }

    let ticking = false;
    window.addEventListener(
      'scroll',
      function () {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(function () {
            ticking = false;
            update();
          });
        }
      },
      { passive: true }
    );
    update();
  }

  function initLivingCharts(cfg) {
    const chartMap = (cfg && cfg.chartMap) || {};
    const onReadBlog = cfg && cfg.onReadBlog;
    const extraChartEvent = cfg && cfg.extraChartEvent;
    const lbDialog = document.getElementById('chart-lightbox');
    const lbTitle = document.getElementById('lb-title');
    const lbReadBtn = document.getElementById('lb-read-btn');
    const lbStage = document.getElementById('lb-stage');
    const lbImg = document.getElementById('lb-img');
    const lbCaption = document.getElementById('lb-caption');
    const lbCounter = document.getElementById('lb-counter');
    const lbPrev = document.getElementById('lb-prev');
    const lbNext = document.getElementById('lb-next');
    let lbState = null;

    function syncLb() {
      if (!lbState || !lbState.frames || !lbState.frames.length) return;
      const len = lbState.frames.length;
      const idx = ((lbState.idx % len) + len) % len;
      lbState.idx = idx;
      const fr = lbState.frames[idx];
      if (lbStage) lbStage.classList.toggle('is-dark', Boolean(fr.isDark));
      if (lbImg) {
        lbImg.src = fr.src;
        lbImg.alt = lbState.fullTitle || lbState.title || '';
      }
      if (lbCounter) lbCounter.textContent = (idx + 1) + '/' + len;
      const nav = document.getElementById('lb-nav');
      if (nav) nav.style.display = len > 1 ? 'inline-flex' : 'none';
    }

    function openLightbox(ch, startIdx) {
      if (!ch || !ch.frames || !ch.frames.length || !lbDialog) return;
      lbState = Object.assign({}, ch, { idx: Number(startIdx) || 0 });
      if (lbTitle) lbTitle.textContent = ch.fullTitle || ch.title || '';
      if (lbCaption) lbCaption.textContent = [ch.sector, ch.source, ch.date].filter(Boolean).join(' · ');
      syncLb();
      if (!lbDialog.open) lbDialog.showModal();
    }

    const closeBtn = document.getElementById('lb-close');
    if (closeBtn) closeBtn.addEventListener('click', function () { if (lbDialog) lbDialog.close(); });
    if (lbDialog) {
      lbDialog.addEventListener('click', function (ev) {
        if (ev.target === lbDialog) lbDialog.close();
      });
    }
    if (lbPrev) lbPrev.addEventListener('click', function () { if (lbState) { lbState.idx -= 1; syncLb(); } });
    if (lbNext) lbNext.addEventListener('click', function () { if (lbState) { lbState.idx += 1; syncLb(); } });
    if (lbReadBtn && typeof onReadBlog === 'function') {
      lbReadBtn.addEventListener('click', function () {
        const st = lbState;
        if (lbDialog) lbDialog.close();
        onReadBlog(st);
      });
    }

    function setFrame(plateEl, nextIdx) {
      const ch = chartMap[plateEl.getAttribute('data-living-key')];
      if (!ch || !ch.frames || !ch.frames.length) return;
      const len = ch.frames.length;
      const idx = ((nextIdx % len) + len) % len;
      const fr = ch.frames[idx];
      plateEl.setAttribute('data-cur', String(idx));
      plateEl.classList.toggle('is-dark', Boolean(fr.isDark));
      const img = plateEl.querySelector('img');
      if (img && img.getAttribute('src') !== fr.src) {
        img.style.opacity = '0.35';
        img.setAttribute('src', fr.src);
        requestAnimationFrame(function () { img.style.opacity = '1'; });
      }
      const idxEl = plateEl.querySelector('[data-lp-idx]');
      if (idxEl) idxEl.textContent = (idx + 1) + '/' + len;
    }

    document.addEventListener('click', function (ev) {
      const prevBtn = ev.target.closest('[data-lp-prev]');
      if (prevBtn) {
        ev.preventDefault();
        const plate = prevBtn.closest('.living-plate');
        if (plate) setFrame(plate, Number(plate.getAttribute('data-cur') || 0) - 1);
        return;
      }
      const nextBtn = ev.target.closest('[data-lp-next]');
      if (nextBtn) {
        ev.preventDefault();
        const plate = nextBtn.closest('.living-plate');
        if (plate) setFrame(plate, Number(plate.getAttribute('data-cur') || 0) + 1);
        return;
      }
      const openBtn = ev.target.closest('[data-lp-open]');
      if (openBtn && lbDialog) {
        ev.preventDefault();
        const plate = openBtn.closest('.living-plate');
        if (!plate) return;
        const ch = chartMap[plate.getAttribute('data-living-key')];
        openLightbox(ch, Number(plate.getAttribute('data-cur') || 0));
      }
    });

    if (extraChartEvent) {
      window.addEventListener(extraChartEvent, function (ev) {
        const rf = ev.detail || '';
        const ch = Object.values(chartMap).find(function (x) { return x && x.rawFile === rf; });
        openLightbox(ch, 0);
      });
    }
  }

  function renderEntityHubCardHtml(spec) {
    const extraAttr = spec.dataOpenEntity ? (' data-open-entity="' + escHtml(spec.dataOpenEntity) + '"') : '';
    const titleAttr = spec.titleAttr ? (' title="' + escHtml(spec.titleAttr) + '"') : '';
    return '<a class="ent-hub-card" href="' + escHtml(spec.href) + '"' + extraAttr + titleAttr + '>'
      + '<div class="ent-hub-top">'
      + '<span class="ent-hub-title"><span class="ent-dot" data-ecat="' + escHtml(spec.ecat) + '"></span><span>' + escHtml(spec.name) + '</span></span>'
      + (spec.stat ? '<span class="ent-hub-cnt">' + escHtml(spec.stat) + '</span>' : '')
      + '</div>'
      + '<div class="ent-hub-meta">' + escHtml(spec.meta) + '</div>'
      + (spec.summary ? '<div class="ent-hub-sum">' + escHtml(spec.summary) + '</div>' : '')
      + '</a>';
  }

  function renderEntityIdxItemHtml(spec) {
    const extraAttr = spec.dataOpenEntity ? (' data-open-entity="' + escHtml(spec.dataOpenEntity) + '"') : '';
    const titleAttr = spec.titleAttr ? (' title="' + escHtml(spec.titleAttr) + '"') : '';
    return '<a class="ent-idx-item" href="' + escHtml(spec.href) + '"' + extraAttr + titleAttr + '>'
      + '<span class="ent-idx-main"><span class="ent-dot" data-ecat="' + escHtml(spec.ecat) + '"></span><span>' + escHtml(spec.name) + '</span></span>'
      + (spec.stat ? '<span class="ent-idx-cnt">' + escHtml(spec.stat) + '</span>' : '')
      + '</a>';
  }

  const DOC_KINDS = [
    { id: 'filing', label: '披露', rigor: 'hard', color: '#1a1713' },
    { id: 'paper', label: '论文', rigor: 'hard', color: '#22543d' },
    { id: 'engineering', label: '工程', rigor: 'hard', color: '#2f6f52' },
    { id: 'dialogue', label: '访谈', rigor: 'interpretive', color: '#5c7a6b' },
    { id: 'research', label: '研报', rigor: 'interpretive', color: '#575f59' },
    { id: 'news', label: '动态', rigor: 'soft', color: '#8b3a2b' },
  ];

  const RESEARCH_LENSES = [
    { id: 'tech_arch', label: '技术机理' },
    { id: 'company_deal', label: '公司与交易' },
    { id: 'sector_macro', label: '赛道与宏观' },
    { id: 'framework_bio', label: '方法论与框架' },
  ];

  const KIND_ALIAS_MAP = {
    'filing': 'filing', '披露': 'filing', '8-k': 'filing', '10-k': 'filing', '10-q': 'filing',
    'paper': 'paper', '论文': 'paper', 'arxiv': 'paper',
    'engineering': 'engineering', '工程': 'engineering', '开源': 'engineering',
    'dialogue': 'dialogue', '访谈': 'dialogue', '播客': 'dialogue',
    'research': 'research', '研报': 'research', '研究': 'research',
    'news': 'news', '动态': 'news', '新闻': 'news',
  };

  const LENS_ALIAS_MAP = {
    'tech_arch': 'tech_arch', 'tech': 'tech_arch', '技术': 'tech_arch', '技术机理': 'tech_arch',
    'company_deal': 'company_deal', 'deal': 'company_deal', 'company': 'company_deal', '公司': 'company_deal', '交易': 'company_deal',
    'sector_macro': 'sector_macro', 'macro': 'sector_macro', '宏观': 'sector_macro', '赛道': 'sector_macro',
    'framework_bio': 'framework_bio', 'framework': 'framework_bio', '方法论': 'framework_bio',
  };

  let _entityRollupPromise = null;
  function loadEntityRollup(rootPrefix) {
    if (_entityRollupPromise) return _entityRollupPromise;
    const pref = rootPrefix != null ? rootPrefix : '';
    _entityRollupPromise = fetch(pref + 'entity-rollup.json', { cache: 'default' })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .catch(function () { return null; });
    return _entityRollupPromise;
  }

  function normEntityLookupKey(name) {
    return String(name || '')
      .toLowerCase()
      .split(/[（(:：·]/)[0]
      .replace(/[^a-z0-9\u4e00-\u9fff]+/g, '');
  }

  function renderEpistemicMixBarHtml(blogs, activeKind) {
    const list = Array.isArray(blogs) ? blogs : [];
    const total = list.length;
    if (!total) return '';
    const counts = {};
    DOC_KINDS.forEach(function (k) { counts[k.id] = 0; });
    list.forEach(function (b) {
      const dk = (b && b.docKind) || '';
      if (counts[dk] != null) counts[dk] += 1;
    });
    const nonZero = DOC_KINDS.filter(function (k) { return counts[k.id] > 0; });
    if (!nonZero.length) return '';

    const segs = nonZero.map(function (k) {
      const pct = Math.max(2, Math.round((counts[k.id] / total) * 1000) / 10);
      const op = (!activeKind || activeKind === k.id) ? '1' : '0.28';
      return '<button type="button" class="epistemic-seg" data-ep-kind="' + escHtml(k.id) + '" style="width:' + pct + '%;background:' + k.color + ';opacity:' + op + ';" title="' + escHtml(k.label) + ' ' + counts[k.id] + ' 篇（点击筛选）"></button>';
    }).join('');

    const legend = nonZero.map(function (k) {
      const pct = Math.round((counts[k.id] / total) * 100);
      const isAct = activeKind === k.id;
      return '<button type="button" class="epistemic-chip' + (isAct ? ' is-active' : '') + '" data-ep-kind="' + escHtml(k.id) + '">'
        + '<span class="epistemic-swatch" style="background:' + k.color + ';"></span>'
        + escHtml(k.label) + ' ' + pct + '%</button>';
    }).join('');

    const hardCnt = (counts.filing || 0) + (counts.paper || 0) + (counts.engineering || 0);
    const hardPct = Math.round((hardCnt / total) * 100);
    return '<div class="epistemic-box">'
      + '<div class="epistemic-box-head"><span>证据体裁构成</span><span>硬证据 ' + hardPct + '% (' + hardCnt + '/' + total + ')</span></div>'
      + '<div class="epistemic-bar">' + segs + '</div>'
      + '<div class="epistemic-legend">' + legend
      + (activeKind ? '<button type="button" class="epistemic-chip" data-ep-kind="" style="margin-left:auto;color:var(--accent);">全部</button>' : '')
      + '</div></div>';
  }

  function renderEntityCoverageHtml(opts) {
    const o = opts || {};
    const kindCounts = o.kindCounts || {};
    const rollupEntry = o.rollupEntry || null;
    const rootPrefix = o.rootPrefix != null ? o.rootPrefix : '';
    const activeLens = o.activeLens || 'all';
    const compactModal = Boolean(o.compactModal);
    const currentSector = String(o.currentSector || '').trim();

    const totalKinds = DOC_KINDS.reduce(function (s, k) { return s + Number(kindCounts[k.id] || 0); }, 0);
    let kindHtml = '';
    if (totalKinds > 0) {
      if (compactModal) {
        const pills = DOC_KINDS.map(function (k) {
          const v = Number(kindCounts[k.id] || 0);
          return '<span class="ent-kind-pill' + (v === 0 ? ' is-zero' : '') + '">'
            + escHtml(k.label) + '<span class="ent-kind-pill-v">' + v + '</span>'
            + '</span>';
        }).join('');
        kindHtml = '<div class="pnp-subhead">证据体裁分布</div><div class="ent-kind-strip">' + pills + '</div>';
      } else {
        const cells = DOC_KINDS.map(function (k) {
          const v = Number(kindCounts[k.id] || 0);
          return '<div class="ent-kind-cell' + (v === 0 ? ' is-zero' : '') + '">'
            + '<div class="ent-kind-lbl">' + escHtml(k.label) + '</div>'
            + '<div class="ent-kind-val">' + v + '</div>'
            + '</div>';
        }).join('');
        kindHtml = '<div class="pnp-subhead">证据体裁矩阵</div><div class="ent-kind-matrix">' + cells + '</div>';
      }
    }

    let gapText = '';
    if (totalKinds > 0) {
      const nFiling = Number(kindCounts.filing || 0);
      const nEng = Number(kindCounts.engineering || 0);
      const nPaper = Number(kindCounts.paper || 0);
      const nNews = Number(kindCounts.news || 0);
      if (nNews >= 2 && (nFiling + nEng + nPaper) === 0) {
        gapText = '盲区提示：当前关联偏市场动态（' + nNews + ' 篇），缺一手披露与工程/论文实证，建议纳入下轮 /w 核查。';
      }
    }

    let crossHtml = '';
    if (rollupEntry && Array.isArray(rollupEntry.blogs) && rollupEntry.blogs.length) {
      const sourceBlogs = (compactModal && currentSector)
        ? rollupEntry.blogs.filter(function (b) { return b && b.sector && b.sector !== currentSector; })
        : rollupEntry.blogs;
      const secs = compactModal && currentSector
        ? (rollupEntry.sectors || []).filter(function (s) { return s !== currentSector; })
        : (rollupEntry.sectors || []);
      if (sourceBlogs.length > 0) {
        const lensTabs = ['<button type="button" class="ent-lens-tab' + (activeLens === 'all' ? ' is-active' : '') + '" data-ent-lens="all">全部视角 (' + sourceBlogs.length + ')</button>'];
        let nonEmptyLensCount = 0;
        RESEARCH_LENSES.forEach(function (rl) {
          const cnt = sourceBlogs.filter(function (b) { return b.researchLens === rl.id; }).length;
          if (cnt > 0) {
            nonEmptyLensCount += 1;
            lensTabs.push('<button type="button" class="ent-lens-tab' + (activeLens === rl.id ? ' is-active' : '') + '" data-ent-lens="' + escHtml(rl.id) + '">' + escHtml(rl.label) + ' (' + cnt + ')</button>');
          }
        });
        const shown = sourceBlogs.filter(function (b) {
          return activeLens === 'all' || b.researchLens === activeLens;
        }).slice(0, 8);
        const rows = shown.map(function (b) {
          const href = escHtml(rootPrefix + b.url);
          return '<div class="pnp-art-row">'
            + '<div class="pnp-art-meta">' + escHtml(b.docKindLabel || '研报') + ' · ' + escHtml(b.sector) + (b.date ? ' · ' + escHtml(b.date) : '') + '</div>'
            + '<div class="pnp-art-ttl"><a href="' + href + '">' + escHtml(b.title) + '</a></div>'
            + '</div>';
        }).join('');
        const subHead = (compactModal && currentSector)
          ? ('跨赛道关联（另见于 ' + secs.length + ' 个赛道：' + escHtml(secs.join(' / ')) + '）')
          : ('跨赛道视角延伸（覆盖 ' + secs.length + ' 个赛道：' + escHtml(secs.join(' / ')) + '）');
        crossHtml = '<div class="ent-cross-box">'
          + '<div class="pnp-subhead">' + subHead + '</div>'
          + (sourceBlogs.length > 6 && nonEmptyLensCount > 1 ? '<div class="ent-lens-tabs">' + lensTabs.join('') + '</div>' : '')
          + '<div class="pnp-art-list">' + rows + '</div>'
          + '</div>';
      }
    }

    if (!totalKinds && !crossHtml) return '';
    return (totalKinds > 0
      ? kindHtml + (gapText ? '<div class="ent-gap-note">' + escHtml(gapText) + '</div>' : '')
      : '')
      + crossHtml;
  }

  function initGlobalSearch() {
    if (typeof document === 'undefined' || global.__rwGlobalSearchReady) return;
    global.__rwGlobalSearchReady = true;

    const scriptEl = document.querySelector('script[src*="workbench-common.js"]');
    const scriptSrc = scriptEl ? (scriptEl.getAttribute('src') || '') : '';
    const rootPrefix = (scriptSrc.match(/^(?:\.\.\/)+/) || [''])[0];

    let curSector = '';
    const secDataEl = document.getElementById('sector-data');
    if (secDataEl) {
      try {
        const parsed = JSON.parse(secDataEl.textContent || '{}');
        if (parsed && parsed.sector) curSector = String(parsed.sector);
      } catch (_e) {}
    }

    let boxEl = null;
    let indexPromise = null;
    let cachedItems = null;
    let scopeMode = 'all';
    const instances = [];

    function buildDomFallbackItems() {
      const out = [];
      if (secDataEl) {
        try {
          const d = JSON.parse(secDataEl.textContent || '{}');
          const sec = String(d.sector || '');
          const qSec = encodeURIComponent(sec);
          (d.allBlogs || []).forEach(function (b) {
            out.push({
              k: 'b',
              s: sec,
              t: b.displayTitle || b.title || '',
              d: b.date || '',
              src: b.source || '',
              sub: String(b.summary || '').slice(0, 70),
              u: qSec + '/index.html' + (b.deepHash || ('#blog=' + encodeURIComponent(b.rawFile || ''))),
            });
          });
          (d.allEntities || []).forEach(function (e) {
            out.push({
              k: 'e',
              s: sec,
              t: e.name || '',
              d: '',
              src: e.catBadge || '',
              sub: String(e.positioning || '').slice(0, 70),
              u: qSec + '/index.html' + (e.deepHash || ('#entity=' + encodeURIComponent(e.id || ''))),
            });
          });
        } catch (_e) {}
      }
      const arcEl = document.getElementById('archive-data');
      if (arcEl && !out.length) {
        try {
          const arr = JSON.parse(arcEl.textContent || '[]');
          arr.forEach(function (it) {
            out.push({
              k: (it.kind === 'blog' || it.kind === 'tearsheet') ? 'b' : 'e',
              s: it.sector || '',
              t: it.title || '',
              d: it.date === '日期未披露' ? '' : (it.date || ''),
              src: it.badge || '',
              sub: String(it.summary || '').slice(0, 70),
              u: it.url || '',
            });
          });
        } catch (_e) {}
      }
      return out;
    }

    function loadIndex() {
      if (cachedItems) return Promise.resolve(cachedItems);
      if (indexPromise) return indexPromise;
      indexPromise = fetch(rootPrefix + 'search-index.json', { cache: 'default' })
        .then(function (r) {
          if (!r.ok) throw new Error('HTTP ' + r.status);
          return r.json();
        })
        .then(function (data) {
          cachedItems = Array.isArray(data && data.items) ? data.items : [];
          return cachedItems;
        })
        .catch(function () {
          cachedItems = buildDomFallbackItems();
          return cachedItems;
        });
      return indexPromise;
    }

    function mountOmnibox(hostEl, suffix) {
      const boxId = 'rw-omnibox' + suffix;
      if (!hostEl || document.getElementById(boxId)) return null;

      const wrap = document.createElement('div');
      wrap.className = 'rw-omnibox';
      wrap.id = boxId;
      const scopeHtml = curSector
        ? '<div class="rw-search-scopes">' +
          '<button type="button" class="rw-scope-pill is-active" data-rw-scope="all">全站</button>' +
          '<button type="button" class="rw-scope-pill" data-rw-scope="sector">仅 ' + escHtml(curSector) + '</button>' +
          '</div>'
        : '';
      wrap.innerHTML =
        '<div class="rw-omnibox-bar">' +
          '<svg class="rw-omnibox-icon" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">' +
            '<circle cx="7" cy="7" r="4.8" stroke="currentColor" stroke-width="1.5"/>' +
            '<line x1="10.7" y1="10.7" x2="14" y2="14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>' +
          '</svg>' +
          '<input type="search" id="rw-omnibox-input' + suffix + '" class="rw-omnibox-input" placeholder="检索全站 ⌘K" autocomplete="off" aria-label="检索全站 (⌘K)" aria-expanded="false" aria-controls="rw-omnibox-drop' + suffix + '" />' +
          '<button type="button" class="rw-omnibox-clear" id="rw-omnibox-clear' + suffix + '" aria-label="清空检索" hidden>×</button>' +
        '</div>' +
        '<div class="rw-omnibox-drop" id="rw-omnibox-drop' + suffix + '" hidden>' +
          '<div class="rw-omnibox-drop-head">' +
            scopeHtml +
            '<span class="rw-search-status" id="rw-omnibox-status' + suffix + '">加载索引中…</span>' +
          '</div>' +
          '<div class="rw-search-list" id="rw-omnibox-list' + suffix + '" role="listbox"></div>' +
        '</div>';
      hostEl.insertBefore(wrap, hostEl.firstChild);

      const inst = {
        id: boxId,
        boxEl: wrap,
        inputEl: document.getElementById('rw-omnibox-input' + suffix),
        clearEl: document.getElementById('rw-omnibox-clear' + suffix),
        kbdEl: document.getElementById('rw-omnibox-kbd' + suffix),
        dropEl: document.getElementById('rw-omnibox-drop' + suffix),
        resultsEl: document.getElementById('rw-omnibox-list' + suffix),
        statusEl: document.getElementById('rw-omnibox-status' + suffix),
        dialogEl: wrap.closest('dialog'),
        isOpen: false,
        lastEscAt: 0,
        activeIdx: 0,
        lastMatches: [],
      };

      function syncInputControls() {
        const hasVal = Boolean(inst.inputEl && inst.inputEl.value);
        if (inst.clearEl) inst.clearEl.hidden = !hasVal;
        if (inst.kbdEl) inst.kbdEl.hidden = inst.isOpen || hasVal;
      }

      function syncScopeButtons() {
        wrap.querySelectorAll('[data-rw-scope]').forEach(function (x) {
          x.classList.toggle('is-active', (x.getAttribute('data-rw-scope') || 'all') === scopeMode);
        });
      }

      function closeDrop(shouldBlur) {
        inst.isOpen = false;
        inst.boxEl.classList.remove('is-open');
        inst.dropEl.hidden = true;
        inst.dropEl.style.display = 'none';
        if (inst.inputEl) {
          inst.inputEl.setAttribute('aria-expanded', 'false');
          if (shouldBlur) inst.inputEl.blur();
        }
        syncInputControls();
      }

      function navigateTo(item) {
        const rawUrl = String(item && item.u ? item.u : '');
        closeDrop(true);
        if (!rawUrl) return;
        if (curSector) {
          const samePrefix = encodeURIComponent(curSector) + '/index.html#';
          const decodedPrefix = curSector + '/index.html#';
          if (rawUrl.startsWith(samePrefix) || rawUrl.startsWith(decodedPrefix)) {
            const hashIdx = rawUrl.indexOf('#');
            if (hashIdx !== -1) {
              window.location.hash = rawUrl.slice(hashIdx);
              return;
            }
          }
        }
        window.location.href = rootPrefix + rawUrl;
      }

      function syncActiveRow() {
        if (!inst.resultsEl) return;
        const rows = inst.resultsEl.querySelectorAll('.rw-search-item');
        rows.forEach(function (r, idx) {
          const act = idx === inst.activeIdx;
          r.classList.toggle('is-active', act);
          if (act) r.scrollIntoView({ block: 'nearest' });
        });
      }

      function renderResults() {
        if (!inst.resultsEl || !inst.statusEl) return;
        syncScopeButtons();
        const pool = cachedItems || [];
        let scoped = (scopeMode === 'sector' && curSector)
          ? pool.filter(function (it) { return String(it.s || '').split(' · ').includes(curSector); })
          : pool;
        const q = (inst.inputEl ? inst.inputEl.value : '').trim();
        const rawTokens = q ? q.split(/\s+/).filter(Boolean) : [];
        const tokens = [];
        let prefixKind = '';
        let prefixLens = '';
        let prefixOrigin = '';
        rawTokens.forEach(function (tk) {
          const low = tk.toLowerCase();
          if (low.startsWith('kind:') || low.startsWith('form:')) {
            const arg = low.split(':')[1] || '';
            prefixKind = KIND_ALIAS_MAP[arg] || arg;
          } else if (low.startsWith('lens:')) {
            const arg = low.split(':')[1] || '';
            prefixLens = LENS_ALIAS_MAP[arg] || arg;
          } else if (low.startsWith('origin:') || low.startsWith('domain:')) {
            prefixOrigin = low.split(':')[1] || '';
          } else {
            tokens.push(low);
          }
        });
        if (prefixKind) {
          scoped = scoped.filter(function (it) { return it.k === 'b' && (it.dk === prefixKind || it.dkl === prefixKind); });
        }
        if (prefixLens) {
          scoped = scoped.filter(function (it) { return it.rl === prefixLens; });
        }
        if (prefixOrigin) {
          scoped = scoped.filter(function (it) { return String(it.od || '').toLowerCase().includes(prefixOrigin); });
        }
        let hits = [];
        if (!tokens.length) {
          hits = scoped
            .filter(function (it) { return prefixKind || prefixLens || prefixOrigin ? true : it.k === 'b'; })
            .slice(0, 10);
          inst.statusEl.textContent = (scopeMode === 'sector' && curSector ? curSector : '全站') + ' · 共 ' + scoped.length + ' 条（最新 ' + hits.length + ' 篇）';
        } else {
          const scored = [];
          for (let i = 0; i < scoped.length; i++) {
            const it = scoped[i];
            const tLow = String(it.t || '').toLowerCase();
            const hay = (tLow + ' ' + String(it.src || '').toLowerCase() + ' ' + String(it.s || '').toLowerCase() + ' ' + String(it.dkl || '') + ' ' + String(it.sub || '').toLowerCase() + ' ' + String(it.d || '')).trim();
            let ok = true;
            for (let j = 0; j < tokens.length; j++) {
              if (!hay.includes(tokens[j])) {
                ok = false;
                break;
              }
            }
            if (!ok) continue;
            const titleHit = tokens.every(function (tk) { return tLow.includes(tk); }) ? 2 : 0;
            const secBoost = curSector && String(it.s || '').includes(curSector) ? 1 : 0;
            scored.push({ it: it, score: titleHit * 10 + secBoost, d: String(it.d || '') });
          }
          scored.sort(function (a, b) {
            if (b.score !== a.score) return b.score - a.score;
            return b.d.localeCompare(a.d);
          });
          hits = scored.slice(0, 24).map(function (x) { return x.it; });
          inst.statusEl.textContent = '命中 ' + scored.length + ' 条' + (scored.length > 24 ? '（显示前 24 条）' : '');
        }
        inst.lastMatches = hits;
        if (inst.activeIdx >= hits.length) inst.activeIdx = 0;
        if (!hits.length) {
          inst.resultsEl.innerHTML = '<div class="rw-search-empty">没有匹配结果。支持 kind:paper / lens:deal / origin:sec 前缀或切换「全站」。</div>';
          return;
        }
        inst.resultsEl.innerHTML = hits.map(function (it, idx) {
          const isBlog = it.k === 'b';
          const kindTag = isBlog ? (it.dkl || '导读') : (it.src || '主体');
          const kindCls = isBlog ? 'is-blog' : 'is-ent';
          const metaParts = [it.s, isBlog ? it.src : '', it.d].filter(Boolean);
          return '<a class="rw-search-item' + (idx === inst.activeIdx ? ' is-active' : '') + '" href="' + escHtml(rootPrefix + it.u) + '" data-rw-idx="' + idx + '" role="option">' +
            '<div class="rw-search-row-top">' +
              '<span class="rw-search-kind ' + kindCls + '">' + escHtml(kindTag) + '</span>' +
              '<span class="rw-search-ttl">' + escHtml(it.t) + '</span>' +
              '<span class="rw-search-meta">' + escHtml(metaParts.join(' · ')) + '</span>' +
            '</div>' +
            (it.sub ? '<div class="rw-search-sub">' + escHtml(it.sub) + '</div>' : '') +
          '</a>';
        }).join('');
      }

      function openDrop(selectText) {
        inst.isOpen = true;
        inst.boxEl.classList.add('is-open');
        inst.dropEl.hidden = false;
        inst.dropEl.style.display = '';
        if (inst.inputEl) {
          inst.inputEl.setAttribute('aria-expanded', 'true');
          if (document.activeElement !== inst.inputEl) inst.inputEl.focus();
          if (selectText && inst.inputEl.value) inst.inputEl.select();
        }
        syncInputControls();
        loadIndex().then(function () {
          if (inst.isOpen) renderResults();
        });
      }

      inst.openDrop = openDrop;
      inst.closeDrop = closeDrop;
      inst.renderResults = renderResults;
      instances.push(inst);

      inst.inputEl?.addEventListener('focus', function () {
        if (Date.now() - inst.lastEscAt < 120) return;
        openDrop(false);
      });
      inst.inputEl?.addEventListener('click', function () {
        if (!inst.isOpen) openDrop(false);
      });
      inst.inputEl?.addEventListener('input', function () {
        if (Date.now() - inst.lastEscAt < 120) return;
        inst.activeIdx = 0;
        syncInputControls();
        if (!inst.isOpen) openDrop(false);
        else renderResults();
      });
      inst.inputEl?.addEventListener('keydown', function (ev) {
        if (ev.key === 'Escape') {
          inst.lastEscAt = Date.now();
          ev.preventDefault();
          ev.stopPropagation();
          closeDrop(true);
        } else if (ev.key === 'ArrowDown') {
          ev.preventDefault();
          if (!inst.isOpen) openDrop(false);
          else if (inst.lastMatches.length) {
            inst.activeIdx = (inst.activeIdx + 1) % inst.lastMatches.length;
            syncActiveRow();
          }
        } else if (ev.key === 'ArrowUp') {
          ev.preventDefault();
          if (inst.lastMatches.length) {
            inst.activeIdx = (inst.activeIdx - 1 + inst.lastMatches.length) % inst.lastMatches.length;
            syncActiveRow();
          }
        } else if (ev.key === 'Enter') {
          if (inst.isOpen && inst.lastMatches[inst.activeIdx]) {
            ev.preventDefault();
            navigateTo(inst.lastMatches[inst.activeIdx]);
          }
        }
      });

      inst.clearEl?.addEventListener('click', function () {
        if (inst.inputEl) {
          inst.inputEl.value = '';
          inst.inputEl.focus();
        }
        inst.activeIdx = 0;
        syncInputControls();
        renderResults();
      });

      wrap.querySelectorAll('[data-rw-scope]').forEach(function (b) {
        b.addEventListener('click', function () {
          scopeMode = b.getAttribute('data-rw-scope') || 'all';
          instances.forEach(function (other) {
            if (other.isOpen) other.renderResults();
          });
          if (!inst.isOpen) openDrop(false);
          else renderResults();
          inst.inputEl?.focus();
        });
      });

      inst.resultsEl?.addEventListener('click', function (ev) {
        const row = ev.target.closest('[data-rw-idx]');
        if (!row) return;
        if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey || ev.button !== 0) {
          closeDrop(false);
          return;
        }
        ev.preventDefault();
        const item = inst.lastMatches[Number(row.getAttribute('data-rw-idx'))];
        if (item) navigateTo(item);
      });

      document.addEventListener('mousedown', function (ev) {
        if (inst.isOpen && !inst.boxEl.contains(ev.target)) {
          closeDrop(false);
        }
      });

      if (inst.dialogEl) {
        inst.dialogEl.addEventListener('cancel', function (ev) {
          if (inst.isOpen) {
            ev.preventDefault();
            closeDrop(true);
          }
        });
      }

      return inst;
    }

    function injectAllOmniboxes() {
      const topbarRight = document.querySelector('.site-topbar .topbar-right');
      if (topbarRight) mountOmnibox(topbarRight, '');
      const readerTopbarRight = document.querySelector('.reader-topbar .reader-topbar-right');
      if (readerTopbarRight) mountOmnibox(readerTopbarRight, '-reader');
    }

    function activeOmnibox() {
      const openDialog = document.querySelector('dialog[open]');
      if (openDialog) {
        const inside = instances.find(function (inst) { return inst.dialogEl === openDialog; });
        if (inside) return inside;
      }
      return instances[0] || null;
    }

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') {
        let closedAny = false;
        instances.forEach(function (inst) {
          if (inst.isOpen) {
            inst.lastEscAt = Date.now();
            inst.closeDrop(true);
            closedAny = true;
          }
        });
        if (closedAny) {
          ev.preventDefault();
          ev.stopPropagation();
        }
      }
    }, true);

    document.addEventListener('keydown', function (ev) {
      if ((ev.metaKey || ev.ctrlKey) && String(ev.key || '').toLowerCase() === 'k') {
        ev.preventDefault();
        injectAllOmniboxes();
        const inst = activeOmnibox();
        if (!inst) return;
        if (inst.isOpen && document.activeElement === inst.inputEl) inst.closeDrop(true);
        else inst.openDrop(true);
        return;
      }
      if (ev.key === '/' && !ev.metaKey && !ev.ctrlKey && !ev.altKey) {
        const t = ev.target;
        const tag = t && t.tagName ? t.tagName.toUpperCase() : '';
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable)) return;
        injectAllOmniboxes();
        const inst = activeOmnibox();
        if (!inst) return;
        ev.preventDefault();
        inst.openDrop(true);
      }
    });

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', injectAllOmniboxes);
    } else {
      injectAllOmniboxes();
    }
    return {
      open: function () { injectAllOmniboxes(); const inst = activeOmnibox(); if (inst) inst.openDrop(true); },
      close: function () { instances.forEach(function (inst) { inst.closeDrop(true); }); },
    };
  }

  const Feedback = (function () {
    const STORAGE_KEY = 'rw-site-feedback-v1';
    const TOKEN_KEY = 'rw-feedback-token';
    const LEGACY_TOKEN_KEY = 'rw-annot-token';
    const REPO_KEY = 'rw-feedback-repo';
    const LEGACY_REPO_KEY = 'rw-annot-repo';
    const DEFAULT_REPO = 'mojojolite-sketch/research-annotations';
    const LEDGER_PATH = 'feedback/ledger.json';
    let pullPromise = null;
    let syncQueue = Promise.resolve();

    function lsGet(k, fb) {
      try { const v = localStorage.getItem(k); return v === null ? fb : v; } catch (_e) { return fb; }
    }
    function lsSet(k, v) {
      try { if (v === null || v === undefined) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (_e) {}
    }
    function loadLedger() {
      try {
        const parsed = JSON.parse(lsGet(STORAGE_KEY, '') || '{}');
        if (parsed && typeof parsed === 'object' && parsed.items && typeof parsed.items === 'object') {
          return parsed;
        }
      } catch (_e) {}
      return { schema: 1, items: {} };
    }
    function saveLedger(doc) {
      lsSet(STORAGE_KEY, JSON.stringify(doc));
    }
    function mergeLedgers(localDoc, remoteDoc) {
      const merged = { schema: 1, items: {} };
      const allDocs = [remoteDoc, localDoc];
      for (let d = 0; d < allDocs.length; d += 1) {
        const items = allDocs[d] && allDocs[d].items;
        if (!items || typeof items !== 'object') continue;
        Object.keys(items).forEach(function (k) {
          const entry = items[k];
          if (!entry || typeof entry !== 'object') return;
          const prev = merged.items[k];
          if (!prev || String(entry.updated_at || '') >= String(prev.updated_at || '')) {
            merged.items[k] = entry;
          }
        });
      }
      return merged;
    }
    function getToken() {
      return (lsGet(TOKEN_KEY, '') || lsGet(LEGACY_TOKEN_KEY, '') || '').trim();
    }
    function getRepo() {
      return (lsGet(REPO_KEY, '') || lsGet(LEGACY_REPO_KEY, '') || DEFAULT_REPO).trim() || DEFAULT_REPO;
    }
    function getVerdict(targetKey) {
      if (!targetKey) return '';
      const doc = loadLedger();
      const it = doc.items && doc.items[targetKey];
      const v = it && it.verdict ? String(it.verdict) : '';
      return (v === 'recommend' || v === 'skip') ? v : '';
    }
    function b64EncodeUtf8(s) {
      const bytes = new TextEncoder().encode(s);
      let bin = '';
      for (let i = 0; i < bytes.length; i += 0x8000) {
        bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
      }
      return btoa(bin);
    }
    function b64DecodeUtf8(b64) {
      const bin = atob(String(b64 || '').replace(/\s+/g, ''));
      const arr = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i += 1) arr[i] = bin.charCodeAt(i);
      return new TextDecoder().decode(arr);
    }
    async function remoteGet(repo, token) {
      const url = 'https://api.github.com/repos/' + repo + '/contents/' + LEDGER_PATH + '?ref=main&t=' + Date.now();
      const r = await fetch(url, {
        headers: {
          Authorization: 'Bearer ' + token,
          Accept: 'application/vnd.github+json',
          'X-GitHub-Api-Version': '2022-11-28',
        },
        cache: 'no-store',
      });
      if (r.status === 404) return { doc: { schema: 1, items: {} }, sha: null };
      if (!r.ok) throw new Error('GET ' + r.status);
      const j = await r.json();
      return { doc: JSON.parse(b64DecodeUtf8(j.content || '') || '{}'), sha: j.sha || null };
    }
    async function syncFromRemote() {
      const token = getToken();
      if (!token) return loadLedger();
      if (pullPromise) return pullPromise;
      pullPromise = (async function () {
        try {
          const repo = getRepo();
          const res = await remoteGet(repo, token);
          const merged = mergeLedgers(loadLedger(), res.doc);
          saveLedger(merged);
          if (typeof global.dispatchEvent === 'function') {
            global.dispatchEvent(new CustomEvent('rw-feedback-sync', { detail: merged }));
          }
          return merged;
        } catch (_e) {
          return loadLedger();
        }
      })();
      return pullPromise;
    }
    function pushToRemote() {
      const token = getToken();
      if (!token) return Promise.resolve('local');
      syncQueue = syncQueue.then(async function () {
        const repo = getRepo();
        for (let attempt = 0; attempt < 3; attempt += 1) {
          const res = await remoteGet(repo, token);
          const merged = mergeLedgers(loadLedger(), res.doc);
          saveLedger(merged);
          const body = {
            message: 'feedback: sync site ledger',
            content: b64EncodeUtf8(JSON.stringify(merged, null, 2) + '\n'),
            branch: 'main',
          };
          if (res.sha) body.sha = res.sha;
          const r = await fetch('https://api.github.com/repos/' + repo + '/contents/' + LEDGER_PATH, {
            method: 'PUT',
            headers: {
              Authorization: 'Bearer ' + token,
              Accept: 'application/vnd.github+json',
              'X-GitHub-Api-Version': '2022-11-28',
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
          });
          if (r.ok) return 'synced';
          if (r.status !== 409 && r.status !== 422) throw new Error('PUT ' + r.status);
        }
        throw new Error('conflict');
      }).catch(function () { return 'error'; });
      return syncQueue;
    }
    function setVerdict(meta, nextVerdict) {
      const key = String((meta && meta.target_key) || '');
      if (!key) return { verdict: '' };
      const doc = loadLedger();
      const entry = {
        target_key: key,
        kind: (meta && meta.kind) || 'blog',
        verdict: (nextVerdict === 'recommend' || nextVerdict === 'skip') ? nextVerdict : 'clear',
        item_id: (meta && meta.item_id) || '',
        card_id: (meta && meta.card_id) || '',
        entity_ref: (meta && meta.entity_ref) || '',
        sector: (meta && meta.sector) || '',
        blog_file: (meta && meta.blog_file) || '',
        title: (meta && meta.title) || '',
        source_name: (meta && meta.source_name) || '',
        origin_url: (meta && meta.origin_url) || '',
        updated_at: new Date().toISOString().slice(0, 19) + 'Z',
      };
      doc.items[key] = entry;
      saveLedger(doc);
      if (typeof global.dispatchEvent === 'function') {
        global.dispatchEvent(new CustomEvent('rw-feedback-change', { detail: entry }));
      }
      const syncPromise = pushToRemote();
      return { verdict: entry.verdict === 'clear' ? '' : entry.verdict, entry: entry, syncPromise: syncPromise };
    }
    function isLocalOrigin() {
      try {
        const h = global.location && global.location.hostname;
        return h === '127.0.0.1' || h === 'localhost';
      } catch (_e) { return false; }
    }
    function mount(container, meta, opts) {
      if (!container || !meta || !meta.target_key) return;
      const options = opts || {};
      const key = String(meta.target_key);
      const isCompact = Boolean(options.compact);
      container.innerHTML = '';
      const bar = document.createElement('div');
      bar.className = 'rw-fb-bar' + (isCompact ? ' is-compact' : '');
      bar.setAttribute('data-fb-key', key);

      const recBtn = document.createElement('button');
      recBtn.type = 'button';
      recBtn.className = 'rw-fb-btn is-recommend';
      recBtn.setAttribute('data-fb-act', 'recommend');
      recBtn.textContent = '★ Recommend';

      const skipBtn = document.createElement('button');
      skipBtn.type = 'button';
      skipBtn.className = 'rw-fb-btn is-skip';
      skipBtn.setAttribute('data-fb-act', 'skip');
      skipBtn.textContent = '✕ Skip';

      const statusEl = document.createElement('span');
      statusEl.className = 'rw-fb-status';

      let tokenRow = null;
      function refresh(syncSuffix, notifyChange) {
        const v = getVerdict(key);
        recBtn.classList.toggle('is-active', v === 'recommend');
        recBtn.setAttribute('aria-pressed', v === 'recommend' ? 'true' : 'false');
        skipBtn.classList.toggle('is-active', v === 'skip');
        skipBtn.setAttribute('aria-pressed', v === 'skip' ? 'true' : 'false');
        if (isCompact) {
          if (syncSuffix === '待重试') statusEl.textContent = '待重试';
          else if (v === 'skip') statusEl.textContent = '已归档';
          else statusEl.textContent = '';
        } else if (v === 'recommend') {
          statusEl.textContent = syncSuffix ? ('已 Recommend · ' + syncSuffix) : '已 Recommend';
        } else if (v === 'skip') {
          statusEl.textContent = '已标记归档（下次构建移除，再次点击可撤销）' + (syncSuffix ? ' · ' + syncSuffix : '');
        } else {
          statusEl.textContent = syncSuffix || '';
        }
        if (notifyChange && typeof options.onVerdictChange === 'function') {
          options.onVerdictChange(v);
        }
      }
      function ensureTokenPrompt() {
        if (getToken() || isLocalOrigin() || tokenRow) return;
        tokenRow = document.createElement('div');
        tokenRow.className = 'rw-fb-token-row';
        const inp = document.createElement('input');
        inp.type = 'password';
        inp.placeholder = 'GitHub Token（用于跨端同步，已暂存本机）';
        inp.className = 'rw-fb-token-input';
        const saveBtn = document.createElement('button');
        saveBtn.type = 'button';
        saveBtn.className = 'rw-fb-btn';
        saveBtn.textContent = '保存并同步';
        saveBtn.addEventListener('click', function () {
          const tk = (inp.value || '').trim();
          if (!tk) return;
          lsSet(TOKEN_KEY, tk);
          tokenRow.remove();
          tokenRow = null;
          refresh('同步中…', false);
          pushToRemote().then(function (st) { refresh(st === 'synced' ? '已同步' : '本地已存', false); });
        });
        tokenRow.appendChild(inp);
        tokenRow.appendChild(saveBtn);
        container.appendChild(tokenRow);
      }
      function handleClick(act) {
        const cur = getVerdict(key);
        const targetV = cur === act ? 'clear' : act;
        const out = setVerdict(meta, targetV);
        if (!getToken() && !isLocalOrigin()) {
          refresh('仅存本机', true);
          ensureTokenPrompt();
          return;
        }
        refresh(getToken() ? '同步中…' : '已存本机', true);
        out.syncPromise.then(function (st) {
          if (st === 'synced') refresh('已同步', false);
          else if (st === 'error') refresh('待重试', false);
        });
      }

      recBtn.addEventListener('click', function (ev) { ev.stopPropagation(); handleClick('recommend'); });
      skipBtn.addEventListener('click', function (ev) { ev.stopPropagation(); handleClick('skip'); });
      bar.appendChild(recBtn);
      bar.appendChild(skipBtn);
      bar.appendChild(statusEl);
      container.appendChild(bar);
      refresh('', false);

      function onSync() {
        if (!bar.isConnected) {
          global.removeEventListener('rw-feedback-sync', onSync);
          return;
        }
        refresh('', true);
      }
      function onPeerChange(ev) {
        if (!bar.isConnected) {
          global.removeEventListener('rw-feedback-change', onPeerChange);
          return;
        }
        if (ev && ev.detail && ev.detail.target_key === key) {
          refresh('', false);
        }
      }
      global.addEventListener('rw-feedback-sync', onSync);
      global.addEventListener('rw-feedback-change', onPeerChange);
      syncFromRemote();
    }
    function autoMountHosts(rootEl) {
      const scope = rootEl || document;
      const hosts = scope.querySelectorAll('.rw-fb-host[data-fb-key]');
      hosts.forEach(function (host) {
        if (host.getAttribute('data-fb-mounted') === '1') return;
        host.setAttribute('data-fb-mounted', '1');
        const meta = {
          target_key: host.getAttribute('data-fb-key') || '',
          kind: host.getAttribute('data-fb-kind') || 'blog',
          item_id: host.getAttribute('data-item-id') || '',
          card_id: host.getAttribute('data-card-id') || '',
          entity_ref: host.getAttribute('data-entity-ref') || '',
          sector: host.getAttribute('data-sector') || '',
          blog_file: host.getAttribute('data-blog-file') || '',
          title: host.getAttribute('data-title') || '',
          source_name: host.getAttribute('data-source-name') || '',
          origin_url: host.getAttribute('data-origin-url') || '',
        };
        const parentCard = host.closest('.signal-item, article, tr');
        const isCompact = host.getAttribute('data-fb-compact') === '1';
        if (parentCard) parentCard.classList.toggle('is-fb-skipped', getVerdict(meta.target_key) === 'skip');
        mount(host, meta, {
          compact: isCompact,
          onVerdictChange: function (v) {
            if (parentCard) parentCard.classList.toggle('is-fb-skipped', v === 'skip');
          },
        });
      });
    }
    return {
      STORAGE_KEY: STORAGE_KEY,
      loadLedger: loadLedger,
      getVerdict: getVerdict,
      setVerdict: setVerdict,
      syncFromRemote: syncFromRemote,
      mount: mount,
      autoMountHosts: autoMountHosts,
    };
  })();

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () { Feedback.autoMountHosts(); });
    } else {
      Feedback.autoMountHosts();
    }
  }

  initGlobalSearch();

  const api = {
    THEME_BG: THEME_BG,
    DOC_KINDS: DOC_KINDS,
    RESEARCH_LENSES: RESEARCH_LENSES,
    escHtml: escHtml,
    initThemeSwitcher: initThemeSwitcher,
    initScrollSpy: initScrollSpy,
    initLivingCharts: initLivingCharts,
    initGlobalSearch: initGlobalSearch,
    loadEntityRollup: loadEntityRollup,
    normEntityLookupKey: normEntityLookupKey,
    renderEpistemicMixBarHtml: renderEpistemicMixBarHtml,
    renderEntityCoverageHtml: renderEntityCoverageHtml,
    renderEntityHubCardHtml: renderEntityHubCardHtml,
    renderEntityIdxItemHtml: renderEntityIdxItemHtml,
    Feedback: Feedback,
  };
  global.RWCommon = api;
  global.RW = Object.assign(global.RW || {}, api);
})(typeof window !== 'undefined' ? window : globalThis);
