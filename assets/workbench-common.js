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

    let curSector = (document.documentElement.getAttribute('data-sector') || document.getElementById('main-content')?.getAttribute('data-sector') || '').trim();
    const secDataEl = document.getElementById('sector-data');
    if (!curSector && window.RW_SECTOR_DATA && window.RW_SECTOR_DATA.sector) {
      curSector = String(window.RW_SECTOR_DATA.sector);
    }
    if (!curSector && secDataEl) {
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
      let secObj = window.RW_SECTOR_DATA || null;
      if (!secObj && secDataEl) {
        try { secObj = JSON.parse(secDataEl.textContent || '{}'); } catch (_e) {}
      }
      if (secObj) {
        const d = secObj;
        const sec = String(d.sector || curSector || '');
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

    function mountOmnibox(hostEl, suffix, appendMode) {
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
          '<input type="search" id="rw-omnibox-input' + suffix + '" class="rw-omnibox-input" placeholder="检索全站 ⌘K" autocomplete="off" enterkeyhint="search" autocapitalize="none" autocorrect="off" spellcheck="false" aria-label="检索全站 (⌘K)" aria-expanded="false" aria-controls="rw-omnibox-drop' + suffix + '" />' +
          '<button type="button" class="rw-omnibox-clear" id="rw-omnibox-clear' + suffix + '" aria-label="清空检索" hidden>×</button>' +
        '</div>' +
        '<div class="rw-omnibox-drop" id="rw-omnibox-drop' + suffix + '" hidden>' +
          '<div class="rw-omnibox-drop-head">' +
            scopeHtml +
            '<span class="rw-search-status" id="rw-omnibox-status' + suffix + '">加载索引中…</span>' +
          '</div>' +
          '<div class="rw-search-list" id="rw-omnibox-list' + suffix + '" role="listbox"></div>' +
        '</div>';
      if (appendMode) {
        hostEl.appendChild(wrap);
      } else {
        hostEl.insertBefore(wrap, hostEl.firstChild);
      }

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

      function syncPlaceholder() {
        if (!inst.inputEl) return;
        const isNarrow = typeof window !== 'undefined' && window.innerWidth <= 760;
        if (isNarrow && !inst.isOpen) {
          inst.inputEl.placeholder = '检索';
        } else if (isNarrow && inst.isOpen) {
          inst.inputEl.placeholder = '检索全站导读、主体或赛道…';
        } else {
          inst.inputEl.placeholder = '检索全站 ⌘K';
        }
      }

      function syncInputControls() {
        const hasVal = Boolean(inst.inputEl && inst.inputEl.value);
        if (inst.clearEl) inst.clearEl.hidden = !hasVal;
        if (inst.kbdEl) inst.kbdEl.hidden = inst.isOpen || hasVal;
        syncPlaceholder();
      }
      window.addEventListener('resize', syncPlaceholder, { passive: true });
      syncPlaceholder();
      wrap.querySelector('.rw-omnibox-bar')?.addEventListener('click', function (ev) {
        if (ev.target.closest('.rw-omnibox-clear')) return;
        if (!inst.isOpen) openDrop(false);
        else inst.inputEl?.focus();
      });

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

      function syncDropViewportPos() {
        if (!inst.isOpen || !inst.dropEl || !inst.boxEl) return;
        const barEl = inst.boxEl.querySelector('.rw-omnibox-bar') || inst.boxEl;
        const rect = barEl.getBoundingClientRect();
        const vv = window.visualViewport;
        const vh = vv ? vv.height : window.innerHeight;
        const vTop = vv ? vv.offsetTop : 0;
        const topPx = Math.max(44, Math.round(rect.bottom + 6));
        const maxH = Math.max(160, Math.round(vh + vTop - topPx - 12));
        inst.dropEl.style.setProperty('--rw-drop-top', topPx + 'px');
        inst.dropEl.style.setProperty('--rw-drop-maxh', maxH + 'px');
      }
      if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', syncDropViewportPos, { passive: true });
        window.visualViewport.addEventListener('scroll', syncDropViewportPos, { passive: true });
      }
      window.addEventListener('resize', syncDropViewportPos, { passive: true });

      function openDrop(selectText) {
        inst.isOpen = true;
        inst.boxEl.classList.add('is-open');
        inst.dropEl.hidden = false;
        inst.dropEl.style.display = '';
        syncDropViewportPos();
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
      const topbarRightNav = document.querySelector('.site-topbar .topbar-right .topbar-nav');
      if (topbarRightNav && topbarRightNav.parentElement) {
        mountOmnibox(topbarRightNav.parentElement, '', true);
      } else {
        const topbarLeftNav = document.querySelector('.site-topbar .topbar-left .topbar-nav');
        if (topbarLeftNav && topbarLeftNav.parentElement) {
          mountOmnibox(topbarLeftNav.parentElement, '', true);
        } else {
          const topbarRight = document.querySelector('.site-topbar .topbar-right');
          if (topbarRight) mountOmnibox(topbarRight, '', false);
        }
      }
      const readerTopbarRight = document.querySelector('.reader-topbar .reader-topbar-right');
      if (readerTopbarRight) {
        const hasReaderNav = Boolean(readerTopbarRight.querySelector('.topbar-nav'));
        mountOmnibox(readerTopbarRight, '-reader', hasReaderNav);
      }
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
    function mergeCommentsList(aList, bList, tombstones) {
      const dead = {};
      (tombstones || []).forEach(function (id) { if (id) dead[id] = true; });
      const byId = {};
      [aList || [], bList || []].forEach(function (arr) {
        if (!Array.isArray(arr)) return;
        arr.forEach(function (cm) {
          if (!cm || typeof cm !== 'object' || !cm.id || dead[cm.id]) return;
          const prev = byId[cm.id];
          if (!prev || String(cm.updated_at || cm.created_at || '') >= String(prev.updated_at || prev.created_at || '')) {
            byId[cm.id] = cm;
          }
        });
      });
      return Object.keys(byId).map(function (id) { return byId[id]; }).sort(function (x, y) {
        return String(y.created_at || '').localeCompare(String(x.created_at || ''));
      });
    }
    function mergeTimestampMap(aMap, bMap) {
      const out = {};
      [aMap || {}, bMap || {}].forEach(function (m) {
        if (!m || typeof m !== 'object') return;
        Object.keys(m).forEach(function (k) {
          const ts = String(m[k] || '');
          if (!out[k] || ts >= out[k]) out[k] = ts;
        });
      });
      return out;
    }
    function mergeSingleEntry(prev, entry) {
      if (!prev) return Object.assign({}, entry);
      const newerFirst = String(entry.updated_at || '') >= String(prev.updated_at || '');
      const base = Object.assign({}, newerFirst ? prev : entry, newerFirst ? entry : prev);
      if (base.kind === 'mobile_prefs' || entry.kind === 'mobile_prefs' || prev.kind === 'mobile_prefs') {
        base.kind = 'mobile_prefs';
        base.followed = mergeTimestampMap(prev.followed, entry.followed);
        base.unfollowed = mergeTimestampMap(prev.unfollowed, entry.unfollowed);
        return base;
      }
      const tombMap = {};
      [prev.deleted_comment_ids || [], entry.deleted_comment_ids || []].forEach(function (arr) {
        if (Array.isArray(arr)) arr.forEach(function (id) { if (id) tombMap[id] = true; });
      });
      const tombs = Object.keys(tombMap);
      const mergedComments = mergeCommentsList(prev.comments, entry.comments, tombs);
      if (mergedComments.length > 0) base.comments = mergedComments;
      else delete base.comments;
      if (tombs.length > 0) base.deleted_comment_ids = tombs;
      return base;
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
          merged.items[k] = mergeSingleEntry(merged.items[k], entry);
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
    function nowIsoSec() {
      return new Date().toISOString().slice(0, 19) + 'Z';
    }
    function setToken(tk) {
      const clean = String(tk || '').trim();
      lsSet(TOKEN_KEY, clean || null);
      if (clean) {
        pullPromise = null;
        return pushToRemote();
      }
      return Promise.resolve('local');
    }
    function getEntry(targetKey) {
      if (!targetKey) return null;
      const doc = loadLedger();
      return (doc.items && doc.items[targetKey]) || null;
    }
    function buildBaseEntry(prev, meta, key) {
      const base = Object.assign({}, prev || {});
      base.target_key = key;
      base.kind = (meta && meta.kind) || base.kind || 'blog';
      if (meta && meta.item_id) base.item_id = meta.item_id;
      else if (base.item_id === undefined) base.item_id = '';
      if (meta && meta.card_id) base.card_id = meta.card_id;
      else if (base.card_id === undefined) base.card_id = '';
      if (meta && meta.entity_ref) base.entity_ref = meta.entity_ref;
      else if (base.entity_ref === undefined) base.entity_ref = '';
      if (meta && meta.sector) base.sector = meta.sector;
      else if (base.sector === undefined) base.sector = '';
      if (meta && meta.blog_file) base.blog_file = meta.blog_file;
      else if (base.blog_file === undefined) base.blog_file = '';
      if (meta && meta.title) base.title = meta.title;
      else if (base.title === undefined) base.title = '';
      if (meta && meta.source_name) base.source_name = meta.source_name;
      else if (base.source_name === undefined) base.source_name = '';
      if (meta && meta.origin_url) base.origin_url = meta.origin_url;
      else if (base.origin_url === undefined) base.origin_url = '';
      if (!base.verdict) base.verdict = '';
      base.updated_at = nowIsoSec();
      return base;
    }
    function setVerdict(meta, nextVerdict) {
      const key = String((meta && meta.target_key) || '');
      if (!key) return { verdict: '' };
      const doc = loadLedger();
      const prev = doc.items[key];
      const entry = buildBaseEntry(prev, meta, key);
      entry.verdict = (nextVerdict === 'recommend' || nextVerdict === 'skip') ? nextVerdict : 'clear';
      doc.items[key] = entry;
      saveLedger(doc);
      if (typeof global.dispatchEvent === 'function') {
        global.dispatchEvent(new CustomEvent('rw-feedback-change', { detail: entry }));
      }
      const syncPromise = pushToRemote();
      return { verdict: entry.verdict === 'clear' ? '' : entry.verdict, entry: entry, syncPromise: syncPromise };
    }
    function isStarred(targetKey) {
      const it = getEntry(targetKey);
      return Boolean(it && it.starred);
    }
    function setStarred(meta, flag) {
      const key = String((meta && meta.target_key) || '');
      if (!key) return { starred: false };
      const doc = loadLedger();
      const entry = buildBaseEntry(doc.items[key], meta, key);
      entry.starred = Boolean(flag);
      doc.items[key] = entry;
      saveLedger(doc);
      if (typeof global.dispatchEvent === 'function') {
        global.dispatchEvent(new CustomEvent('rw-feedback-change', { detail: entry }));
      }
      const syncPromise = pushToRemote();
      return { starred: entry.starred, entry: entry, syncPromise: syncPromise };
    }
    function getComments(targetKey) {
      const it = getEntry(targetKey);
      return (it && Array.isArray(it.comments)) ? it.comments.slice() : [];
    }
    function getAllComments() {
      const doc = loadLedger();
      const out = [];
      Object.keys(doc.items || {}).forEach(function (k) {
        const it = doc.items[k];
        if (!it || !Array.isArray(it.comments) || !it.comments.length) return;
        it.comments.forEach(function (cm) {
          out.push({ target_key: k, entry: it, comment: cm });
        });
      });
      out.sort(function (a, b) {
        return String((b.comment && b.comment.created_at) || '').localeCompare(String((a.comment && a.comment.created_at) || ''));
      });
      return out;
    }
    function addComment(meta, text) {
      const key = String((meta && meta.target_key) || '');
      const clean = String(text || '').trim();
      if (!key || !clean) return null;
      const doc = loadLedger();
      const entry = buildBaseEntry(doc.items[key], meta, key);
      const ts = nowIsoSec();
      const cm = {
        id: 'cm_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6),
        author: '我的投研笔记',
        text: clean,
        created_at: ts,
        updated_at: ts,
      };
      const prevList = Array.isArray(entry.comments) ? entry.comments.slice() : [];
      prevList.unshift(cm);
      entry.comments = prevList;
      doc.items[key] = entry;
      saveLedger(doc);
      if (typeof global.dispatchEvent === 'function') {
        global.dispatchEvent(new CustomEvent('rw-feedback-change', { detail: entry }));
      }
      const syncPromise = pushToRemote();
      return { comment: cm, entry: entry, syncPromise: syncPromise };
    }
    function deleteComment(targetKey, commentId) {
      const key = String(targetKey || '');
      const cid = String(commentId || '');
      if (!key || !cid) return null;
      const doc = loadLedger();
      const prev = doc.items[key];
      if (!prev) return null;
      const entry = Object.assign({}, prev);
      entry.comments = (Array.isArray(entry.comments) ? entry.comments : []).filter(function (c) { return c && c.id !== cid; });
      if (!entry.comments.length) delete entry.comments;
      const tombs = Array.isArray(entry.deleted_comment_ids) ? entry.deleted_comment_ids.slice() : [];
      if (tombs.indexOf(cid) === -1) tombs.push(cid);
      entry.deleted_comment_ids = tombs;
      entry.updated_at = nowIsoSec();
      doc.items[key] = entry;
      saveLedger(doc);
      if (typeof global.dispatchEvent === 'function') {
        global.dispatchEvent(new CustomEvent('rw-feedback-change', { detail: entry }));
      }
      const syncPromise = pushToRemote();
      return { entry: entry, syncPromise: syncPromise };
    }
    const MOBILE_FOLLOWS_KEY = 'prefs:mobile_follows';
    function getMobileFollowMap(defaultKeys) {
      const out = {};
      (defaultKeys || []).forEach(function (k) { if (k) out[k] = true; });
      const pref = getEntry(MOBILE_FOLLOWS_KEY);
      if (!pref) return out;
      const fMap = (pref.followed && typeof pref.followed === 'object') ? pref.followed : {};
      const uMap = (pref.unfollowed && typeof pref.unfollowed === 'object') ? pref.unfollowed : {};
      const allK = {};
      Object.keys(fMap).forEach(function (k) { allK[k] = true; });
      Object.keys(uMap).forEach(function (k) { allK[k] = true; });
      Object.keys(allK).forEach(function (k) {
        const fTs = String(fMap[k] || '');
        const uTs = String(uMap[k] || '');
        if (fTs && (!uTs || fTs >= uTs)) out[k] = true;
        else if (uTs && uTs > fTs) delete out[k];
      });
      return out;
    }
    function setEntityFollowed(entityKey, followFlag) {
      const ek = String(entityKey || '').trim();
      if (!ek) return null;
      const doc = loadLedger();
      const prev = doc.items[MOBILE_FOLLOWS_KEY] || {};
      const ts = nowIsoSec();
      const followed = Object.assign({}, prev.followed || {});
      const unfollowed = Object.assign({}, prev.unfollowed || {});
      if (followFlag) followed[ek] = ts;
      else unfollowed[ek] = ts;
      const entry = {
        target_key: MOBILE_FOLLOWS_KEY,
        kind: 'mobile_prefs',
        followed: followed,
        unfollowed: unfollowed,
        updated_at: ts,
      };
      doc.items[MOBILE_FOLLOWS_KEY] = entry;
      saveLedger(doc);
      if (typeof global.dispatchEvent === 'function') {
        global.dispatchEvent(new CustomEvent('rw-feedback-change', { detail: entry }));
      }
      const syncPromise = pushToRemote();
      return { followed: Boolean(followFlag), entry: entry, syncPromise: syncPromise };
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
      getToken: getToken,
      setToken: setToken,
      getRepo: getRepo,
      getEntry: getEntry,
      getVerdict: getVerdict,
      setVerdict: setVerdict,
      isStarred: isStarred,
      setStarred: setStarred,
      getComments: getComments,
      getAllComments: getAllComments,
      addComment: addComment,
      deleteComment: deleteComment,
      getMobileFollowMap: getMobileFollowMap,
      setEntityFollowed: setEntityFollowed,
      pushToRemote: pushToRemote,
      syncFromRemote: syncFromRemote,
      mount: mount,
      autoMountHosts: autoMountHosts,
    };
  })();

  let yuasaInkInitialized = false;
  function initYuasaLinkInk() {
    if (yuasaInkInitialized || typeof document === 'undefined' || typeof window === 'undefined') return;
    yuasaInkInitialized = true;

    const NS = 'http://www.w3.org/2000/svg';
    const PILL_SELECTOR = '.cat-pills button, .ent-role-btn, .living-step, .living-zoom, .sig-pill, .landscape-tab, .pill-btn, .wk-range-btn, .ab-pill, .rw-scope-pill, .btn-secondary';
    const ACTIVE_PILL_SELECTOR = '.cat-pills button.active, .ent-role-btn.is-active, .sig-pill.is-active, .landscape-tab.active, .pill-btn.active, .wk-range-btn.is-active, .ab-pill.is-active, .rw-scope-pill.is-active';
    const TARGET_SELECTOR = 'a[href], .pnp-edge-chip, .pnp-row-btn, .pnp-jump, .wb-cv-copy, [data-open-blog], [data-open-entity], ' + PILL_SELECTOR;
    const BOX_SELECTOR = '.ent-hub-card, .ent-idx-item, .pnp-edge-chip';
    const SKIP_SELECTOR = '.skip-link, .pnp-sector-cta, .sec-chip, .btn-primary, .wb-st-bloom, .wb-st-node, .wb-st-era-btn, .theme-swatch, .living-stage, .rw-search-item, #xhs-mobile-app, #xhs-mobile-app *';

    const THEME_YUASA = {
      pine: { main: '#1d6b56', ink: '#175242', ext: '#a84a3c', extInk: '#87382c' },
      cobalt: { main: '#2f5d9f', ink: '#22457a', ext: '#a84a3c', extInk: '#87382c' },
      slate: { main: '#256f7c', ink: '#1a535e', ext: '#ad6a2a', extInk: '#87501d' },
      leuchtturm: { main: '#a84a3c', ink: '#87382c', ext: '#b57a28', extInk: '#8c5c1a' },
    };
    const TONE_YUASA = {
      accent: { main: '#1d6b56', ink: '#175242' },
      ochre: { main: '#b57a28', ink: '#8c5c1a' },
      terracotta: { main: '#a84a3c', ink: '#87382c' },
      violet: { main: '#635499', ink: '#493d75' },
      cobalt: { main: '#2f5d9f', ink: '#22457a' },
    };
    const SECTOR_YUASA = {
      '具身智能': { main: '#1d6b56', ink: '#175242' },
      'AI训练与数据': { main: '#256f7c', ink: '#1a535e' },
      '分布式计算': { main: '#2f5d9f', ink: '#22457a' },
      '视频与传感器分析': { main: '#4a6b8a', ink: '#344f68' },
      'AI应用与开发工具': { main: '#b57a28', ink: '#8c5c1a' },
      'AI产业与商业': { main: '#ad6a2a', ink: '#87501d' },
      '宏观与金融': { main: '#997630', ink: '#73561f' },
      'AI医药': { main: '#a84a3c', ink: '#87382c' },
      'Longevity': { main: '#9e5068', ink: '#78384c' },
      'BookList': { main: '#635499', ink: '#493d75' },
    };
    const SECTOR_NAMES = Object.keys(SECTOR_YUASA);

    const reducedMotion = Boolean(
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );

    let svgEl = null;
    let activeEl = null;
    let boilTimer = null;
    let boilFrame = 0;

    function mkEl(tag, attrs) {
      const n = document.createElementNS(NS, tag);
      if (attrs) {
        Object.keys(attrs).forEach(function (k) { n.setAttribute(k, String(attrs[k])); });
      }
      return n;
    }

    function ensureSvg(host) {
      if (!svgEl) {
        svgEl = mkEl('svg', {
          id: 'rw-yuasa-link-svg',
          'class': 'rw-yuasa-link-svg',
          'aria-hidden': 'true',
        });
      }
      if (svgEl.parentNode !== host) {
        host.appendChild(svgEl);
      }
      return svgEl;
    }

    function isTopbarIcon(el) {
      return Boolean(el && el.closest && el.closest('.topbar-nav') && !String(el.textContent || '').trim() && el.querySelector && el.querySelector('svg'));
    }

    function resolveTopbarIconPalette(el) {
      const href = String(el.getAttribute('href') || '').toLowerCase();
      const label = String(el.getAttribute('aria-label') || el.getAttribute('title') || '').toLowerCase();
      if (href.indexOf('workbench') >= 0 || label.indexOf('cooking') >= 0) {
        return { main: '#e59a16', ink: '#9e6208' };
      }
      if (href.indexOf('sources') >= 0 || label.indexOf('sources') >= 0) {
        return { main: '#e54d34', ink: '#b3321d' };
      }
      const theme = document.documentElement.getAttribute('data-theme') || 'pine';
      const th = THEME_YUASA[theme] || THEME_YUASA.pine;
      return { main: th.main, ink: th.ink };
    }

    function buildIconDabOuter(cx, cy) {
      return 'M ' + (cx - 12.5).toFixed(1) + ' ' + (cy - 5.5).toFixed(1)
        + ' Q ' + (cx - 2.0).toFixed(1) + ' ' + (cy - 13.0).toFixed(1) + ' ' + (cx + 10.5).toFixed(1) + ' ' + (cy - 8.5).toFixed(1)
        + ' Q ' + (cx + 16.0).toFixed(1) + ' ' + (cy - 5.5).toFixed(1) + ' ' + (cx + 13.5).toFixed(1) + ' ' + (cy + 3.0).toFixed(1)
        + ' Q ' + (cx + 10.0).toFixed(1) + ' ' + (cy + 11.8).toFixed(1) + ' ' + (cx - 1.5).toFixed(1) + ' ' + (cy + 10.5).toFixed(1)
        + ' Q ' + (cx - 14.5).toFixed(1) + ' ' + (cy + 11.5).toFixed(1) + ' ' + (cx - 13.5).toFixed(1) + ' ' + (cy + 1.0).toFixed(1)
        + ' Q ' + (cx - 14.8).toFixed(1) + ' ' + (cy - 3.5).toFixed(1) + ' ' + (cx - 12.5).toFixed(1) + ' ' + (cy - 5.5).toFixed(1) + ' Z';
    }

    function buildIconDabCore(cx, cy) {
      const x = cx + 1.8;
      const y = cy + 1.4;
      return 'M ' + (x - 9.2).toFixed(1) + ' ' + (y - 3.2).toFixed(1)
        + ' Q ' + (x + 1.0).toFixed(1) + ' ' + (y - 9.5).toFixed(1) + ' ' + (x + 9.2).toFixed(1) + ' ' + (y - 4.8).toFixed(1)
        + ' Q ' + (x + 11.5).toFixed(1) + ' ' + (y + 1.0).toFixed(1) + ' ' + (x + 7.2).toFixed(1) + ' ' + (y + 7.2).toFixed(1)
        + ' Q ' + (x - 1.5).toFixed(1) + ' ' + (y + 9.2).toFixed(1) + ' ' + (x - 9.5).toFixed(1) + ' ' + (y + 5.5).toFixed(1)
        + ' Q ' + (x - 11.8).toFixed(1) + ' ' + (y + 0.5).toFixed(1) + ' ' + (x - 9.2).toFixed(1) + ' ' + (y - 3.2).toFixed(1) + ' Z';
    }

    function mountTopbarCurrentDab() {
      const curLinks = Array.from(document.querySelectorAll('.topbar-nav a.is-current, .topbar-nav a[aria-current="page"], .topbar-nav a[aria-current="location"]'));
      curLinks.forEach(function (a) {
        if (!isTopbarIcon(a)) return;
        const pal = resolveTopbarIconPalette(a);
        a.classList.add('is-yuasa-current');
        const old = a.querySelector('svg.topbar-yuasa-cur-svg');
        if (old) old.remove();
        const curSvg = mkEl('svg', {
          'class': 'topbar-yuasa-cur-svg',
          viewBox: '0 0 42 36',
          'aria-hidden': 'true',
        });
        const defs = mkEl('defs');
        const wf = mkEl('filter', {
          id: 'rw-tb-cur-wash',
          filterUnits: 'userSpaceOnUse',
          x: '-10', y: '-10',
          width: '62', height: '56',
        });
        wf.appendChild(mkEl('feTurbulence', {
          type: 'fractalNoise', baseFrequency: '0.065', numOctaves: '2', seed: '9', result: 'n',
        }));
        wf.appendChild(mkEl('feDisplacementMap', {
          in: 'SourceGraphic', in2: 'n', scale: '3.6',
          xChannelSelector: 'R', yChannelSelector: 'G',
        }));
        defs.appendChild(wf);
        const g = mkEl('g', { filter: 'url(#rw-tb-cur-wash)' });
        g.appendChild(mkEl('path', { 'class': 'topbar-cur-outer', d: buildIconDabOuter(21, 18), fill: pal.main }));
        g.appendChild(mkEl('path', { 'class': 'topbar-cur-core', d: buildIconDabCore(21, 18), fill: pal.main }));
        g.appendChild(mkEl('ellipse', { 'class': 'topbar-cur-fleck', cx: '34.5', cy: '10.0', rx: '2.1', ry: '1.1', transform: 'rotate(-20 34.5 10.0)', fill: pal.main }));
        g.appendChild(mkEl('ellipse', { 'class': 'topbar-cur-fleck', cx: '8.2', cy: '25.8', rx: '1.4', ry: '0.95', transform: 'rotate(16 8.2 25.8)', fill: pal.main }));
        curSvg.appendChild(defs);
        curSvg.appendChild(g);
        a.insertBefore(curSvg, a.firstChild);
      });
    }

    function matchSectorText(raw) {
      if (!raw) return '';
      let txt = String(raw);
      try { txt = decodeURIComponent(txt); } catch (_e) {}
      for (let i = 0; i < SECTOR_NAMES.length; i++) {
        if (txt.indexOf(SECTOR_NAMES[i]) >= 0) return SECTOR_NAMES[i];
      }
      return '';
    }

    function resolveSectorPalette(el) {
      const isPillBtn = el && el.matches && el.matches(PILL_SELECTOR);
      const href = String(el.getAttribute('href') || '');
      let sec = matchSectorText(href);
      if (!sec && isPillBtn) {
        sec = matchSectorText(el.getAttribute('data-csec'))
          || matchSectorText(el.getAttribute('data-sec-filter'))
          || matchSectorText(el.textContent);
      }
      if (!sec) {
        const dsEl = el.closest('[data-sector]');
        if (dsEl) sec = matchSectorText(dsEl.getAttribute('data-sector'));
      }
      if (!sec) {
        const tr = el.closest('tr');
        const rSec = tr ? tr.querySelector('.r-sec') : null;
        if (rSec) sec = matchSectorText(rSec.textContent);
      }
      if (!sec) {
        const row = el.closest('.pnp-art-row, .feed-row, .dispatch-article, .ent-hub-card');
        if (row) {
          const metaEl = row.querySelector('.pnp-art-meta, .feed-sec, .dispatch-meta, .ent-hub-meta');
          if (metaEl) sec = matchSectorText(metaEl.textContent);
        }
      }
      if (!sec && typeof window !== 'undefined' && window.location) {
        sec = matchSectorText(window.location.pathname || '');
      }
      return (sec && SECTOR_YUASA[sec]) ? SECTOR_YUASA[sec] : null;
    }

    function resolvePillPalette(el) {
      if (!el || !el.matches || !el.matches(PILL_SELECTOR)) return null;
      const ltab = el.getAttribute('data-ltab');
      if (ltab === 'topics') return { main: '#26c29b', ink: '#146e5b' };
      if (ltab === 'network') return { main: '#3d8ef0', ink: '#1a4f9c' };
      if (ltab === 'stack') return { main: '#f2a922', ink: '#9e6208' };
      if (ltab === 'focus') return { main: '#f06449', ink: '#b3321d' };
      const acat = el.getAttribute('data-acat');
      if (acat === 'blogs') return { main: '#26c29b', ink: '#146e5b' };
      if (acat === 'entities') return { main: '#f06449', ink: '#b3321d' };
      if (el.hasAttribute('data-charts-only') || el.id === 'archive-charts-only-btn') return { main: '#3d8ef0', ink: '#1a4f9c' };
      if (el.id === 'archive-week-all') return { main: '#29b8cc', ink: '#0e6c7a' };
      const ngroup = el.getAttribute('data-ngroup');
      if (ngroup === 'all') return { main: '#29b8cc', ink: '#0e6c7a' };
      if (ngroup === 'invest') return { main: '#f2a922', ink: '#9e6208' };
      if (ngroup === 'supply') return { main: '#3d8ef0', ink: '#1a4f9c' };
      if (ngroup === 'compete') return { main: '#f06449', ink: '#b3321d' };
      if (ngroup === 'lineage') return { main: '#8f74e8', ink: '#543eb0' };
      const kind = el.getAttribute('data-kind');
      if (kind === 'blog') return { main: '#26c29b', ink: '#146e5b' };
      if (kind === 'charts') return { main: '#3d8ef0', ink: '#1a4f9c' };
      if (kind === 'entity') return { main: '#f06449', ink: '#b3321d' };
      if (kind === 'clear') return { main: '#29b8cc', ink: '#0e6c7a' };
      const bdate = el.getAttribute('data-bdate');
      if (bdate === 'all') return { main: '#29b8cc', ink: '#0e6c7a' };
      if (bdate) return { main: '#f2a922', ink: '#9e6208' };
      const erole = el.getAttribute('data-erole');
      if (erole === 'all') return { main: '#29b8cc', ink: '#0e6c7a' };
      if (erole === 'companies') return { main: '#f06449', ink: '#b3321d' };
      if (erole === 'people') return { main: '#8f74e8', ink: '#543eb0' };
      if (erole === 'org') return { main: '#3d8ef0', ink: '#1a4f9c' };
      const esort = el.getAttribute('data-esort');
      if (esort === 'weight') return { main: '#f2a922', ink: '#9e6208' };
      if (esort === 'alpha') return { main: '#26c29b', ink: '#146e5b' };
      if (el.getAttribute('data-csec') === 'all') return { main: '#3d8ef0', ink: '#1a4f9c' };
      if (el.matches('.blog-date-step, .living-step, .wk-range-btn')) return { main: '#f2a922', ink: '#9e6208' };
      if (el.matches('.rw-scope-pill, .ab-pill')) return { main: '#29b8cc', ink: '#0e6c7a' };
      return null;
    }

    function resolvePalette(el) {
      if (isTopbarIcon(el)) return resolveTopbarIconPalette(el);
      const toneHost = el.closest('[data-tone]');
      const toneKey = toneHost ? toneHost.getAttribute('data-tone') : '';
      if (toneKey && TONE_YUASA[toneKey]) return TONE_YUASA[toneKey];
      const href = String(el.getAttribute('href') || '');
      const isExt = el.getAttribute('target') === '_blank'
        || /^https?:\/\//i.test(href)
        || el.matches('.rail-actions a, .pnp-head-actions a, .dispatch-foot a, .wb-cv-link, .wb-cv-copy');
      if (isExt) {
        const themeExt = document.documentElement.getAttribute('data-theme') || 'pine';
        const thExt = THEME_YUASA[themeExt] || THEME_YUASA.pine;
        return { main: thExt.ext, ink: thExt.extInk };
      }
      const pillPal = resolvePillPalette(el);
      if (pillPal) return pillPal;
      const secPal = resolveSectorPalette(el);
      if (secPal) return secPal;
      const theme = document.documentElement.getAttribute('data-theme') || 'pine';
      const th = THEME_YUASA[theme] || THEME_YUASA.pine;
      return { main: th.main, ink: th.ink };
    }

    function isEligible(el) {
      if (!el || !el.nodeType || el.nodeType !== 1) return false;
      if (el.closest('svg')) return false;
      if (el.matches(SKIP_SELECTOR)) return false;
      if (el.disabled || el.getAttribute('aria-disabled') === 'true') return false;
      const r = el.getBoundingClientRect();
      return r.width >= 4 && r.height >= 6;
    }

    function isCompactStep(el) {
      if (!el || !el.matches) return false;
      if (el.matches('.living-step')) return true;
      if (!el.matches(PILL_SELECTOR)) return false;
      const r = el.getBoundingClientRect();
      return r.width <= 32 && r.height <= 32;
    }

    function buildPillSlabOuter(rx, ry, rw, rh, variant) {
      const padL = 4;
      const padR = 6;
      const padY = 1.5;
      const slant = (variant === 1 ? -1 : 1) * 1.8;
      const flickY = variant === 0 ? -2.2 : (variant === 1 ? 2.0 : -1.4);
      const xL = rx - padL;
      const xR = rx + rw + padR;
      const cyMid = ry + rh * 0.5;
      const txL = xL + (variant === 1 ? 2.2 : 0.6);
      const tyL = ry - padY - slant * 0.35;
      const bxL = xL + (variant === 1 ? 0.4 : 2.6);
      const byL = ry + rh + padY - slant * 0.25;
      const txR = Math.max(txL + 10, xR - 6.5);
      const tyR = ry - padY + slant * 0.38 + (flickY < 0 ? -0.6 : 1.0);
      const bxR = Math.max(bxL + 10, xR - 7.5);
      const byR = ry + rh + padY + slant * 0.32 + (flickY > 0 ? 0.7 : -1.5);
      const tipY = cyMid + slant * 0.25 + flickY;
      const mx = (txL + txR) * 0.52;
      const topCtrlY = (tyL + tyR) * 0.5 + (variant === 0 ? -1.8 : (variant === 1 ? 1.1 : -1.4));
      const botCtrlY = (byL + byR) * 0.5 + (variant === 0 ? 1.7 : (variant === 1 ? -1.0 : 1.9));
      return 'M ' + txL.toFixed(1) + ' ' + tyL.toFixed(1)
        + ' Q ' + mx.toFixed(1) + ' ' + topCtrlY.toFixed(1) + ' ' + txR.toFixed(1) + ' ' + tyR.toFixed(1)
        + ' Q ' + (xR - 1.0).toFixed(1) + ' ' + (tyR * 0.45 + tipY * 0.55).toFixed(1) + ' ' + xR.toFixed(1) + ' ' + tipY.toFixed(1)
        + ' Q ' + (xR - 2.0).toFixed(1) + ' ' + (tipY * 0.55 + byR * 0.45).toFixed(1) + ' ' + bxR.toFixed(1) + ' ' + byR.toFixed(1)
        + ' Q ' + mx.toFixed(1) + ' ' + botCtrlY.toFixed(1) + ' ' + bxL.toFixed(1) + ' ' + byL.toFixed(1)
        + ' Q ' + (xL - 2.4).toFixed(1) + ' ' + (cyMid - slant * 0.16).toFixed(1) + ' ' + txL.toFixed(1) + ' ' + tyL.toFixed(1) + ' Z';
    }

    function buildPillSlabCore(rx, ry, rw, rh, variant) {
      const dx = variant === 1 ? -2.0 : 2.2;
      const dy = variant === 2 ? -1.2 : 1.4;
      const slant = (variant === 1 ? -1 : 1) * 1.8;
      const oppSlant = -slant * 1.1;
      const sh = rh * 0.68;
      const cy = ry + rh * 0.5 + dy;
      const xL = rx + dx - 2.6;
      const xR = rx + rw + dx + 3.2;
      const txL = xL + 1.4;
      const tyL = cy - sh * 0.5 - oppSlant * 0.35;
      const byL = cy + sh * 0.5 - oppSlant * 0.28;
      const txR = Math.max(txL + 8, xR - 4.8);
      const tyR = cy - sh * 0.42 + oppSlant * 0.38;
      const bxR = Math.max(xL + 8, xR - 5.6);
      const byR = cy + sh * 0.34 + oppSlant * 0.32;
      const tipY = cy + oppSlant * 0.35 + (variant === 1 ? -1.4 : 1.2);
      const mx = (txL + txR) * 0.5;
      return 'M ' + txL.toFixed(1) + ' ' + tyL.toFixed(1)
        + ' Q ' + mx.toFixed(1) + ' ' + (Math.min(tyL, tyR) - 1.2).toFixed(1) + ' ' + txR.toFixed(1) + ' ' + tyR.toFixed(1)
        + ' Q ' + (xR - 0.9).toFixed(1) + ' ' + (tyR * 0.45 + tipY * 0.55).toFixed(1) + ' ' + xR.toFixed(1) + ' ' + tipY.toFixed(1)
        + ' Q ' + (xR - 1.6).toFixed(1) + ' ' + (tipY * 0.55 + byR * 0.45).toFixed(1) + ' ' + bxR.toFixed(1) + ' ' + byR.toFixed(1)
        + ' Q ' + mx.toFixed(1) + ' ' + (Math.max(byL, byR) + 1.1).toFixed(1) + ' ' + xL.toFixed(1) + ' ' + byL.toFixed(1)
        + ' Q ' + (xL - 1.8).toFixed(1) + ' ' + (cy - oppSlant * 0.14).toFixed(1) + ' ' + txL.toFixed(1) + ' ' + tyL.toFixed(1) + ' Z';
    }

    function buildSmallDabOuter(cx, cy) {
      return 'M ' + (cx - 8.6).toFixed(1) + ' ' + (cy - 3.6).toFixed(1)
        + ' Q ' + (cx - 1.2).toFixed(1) + ' ' + (cy - 9.4).toFixed(1) + ' ' + (cx + 7.2).toFixed(1) + ' ' + (cy - 6.0).toFixed(1)
        + ' Q ' + (cx + 11.2).toFixed(1) + ' ' + (cy - 3.4).toFixed(1) + ' ' + (cx + 9.4).toFixed(1) + ' ' + (cy + 2.4).toFixed(1)
        + ' Q ' + (cx + 6.8).toFixed(1) + ' ' + (cy + 8.6).toFixed(1) + ' ' + (cx - 1.0).toFixed(1) + ' ' + (cy + 7.6).toFixed(1)
        + ' Q ' + (cx - 10.2).toFixed(1) + ' ' + (cy + 8.2).toFixed(1) + ' ' + (cx - 9.4).toFixed(1) + ' ' + (cy + 0.8).toFixed(1)
        + ' Q ' + (cx - 10.4).toFixed(1) + ' ' + (cy - 2.4).toFixed(1) + ' ' + (cx - 8.6).toFixed(1) + ' ' + (cy - 3.6).toFixed(1) + ' Z';
    }

    function buildSmallDabCore(cx, cy) {
      const x = cx + 1.1;
      const y = cy + 0.9;
      return 'M ' + (x - 6.2).toFixed(1) + ' ' + (y - 2.2).toFixed(1)
        + ' Q ' + (x + 0.8).toFixed(1) + ' ' + (y - 6.6).toFixed(1) + ' ' + (x + 6.4).toFixed(1) + ' ' + (y - 3.4).toFixed(1)
        + ' Q ' + (x + 8.0).toFixed(1) + ' ' + (y + 0.8).toFixed(1) + ' ' + (x + 4.8).toFixed(1) + ' ' + (y + 5.2).toFixed(1)
        + ' Q ' + (x - 1.0).toFixed(1) + ' ' + (y + 6.4).toFixed(1) + ' ' + (x - 6.6).toFixed(1) + ' ' + (y + 3.8).toFixed(1)
        + ' Q ' + (x - 8.2).toFixed(1) + ' ' + (y + 0.3).toFixed(1) + ' ' + (x - 6.2).toFixed(1) + ' ' + (y - 2.2).toFixed(1) + ' Z';
    }

    function ensurePillWashDefs() {
      let dSvg = document.getElementById('rw-pill-wash-defs');
      if (!dSvg) {
        dSvg = mkEl('svg', {
          id: 'rw-pill-wash-defs',
          'class': 'rw-pill-wash-defs',
          'aria-hidden': 'true',
          focusable: 'false',
        });
        const defs = mkEl('defs');
        const wf = mkEl('filter', {
          id: 'rw-pill-cur-wash',
          x: '-12%', y: '-24%', width: '124%', height: '148%',
        });
        wf.appendChild(mkEl('feTurbulence', {
          type: 'fractalNoise', baseFrequency: '0.055', numOctaves: '2', seed: '9', result: 'n',
        }));
        wf.appendChild(mkEl('feDisplacementMap', {
          in: 'SourceGraphic', in2: 'n', scale: '3.4',
          xChannelSelector: 'R', yChannelSelector: 'G',
        }));
        defs.appendChild(wf);
        dSvg.appendChild(defs);
        document.body.appendChild(dSvg);
      }
      return dSvg;
    }

    let pillSyncRaf = 0;
    function syncActivePillWashes() {
      if (!document.body) return;
      ensurePillWashDefs();
      const activeSet = new Set();
      document.querySelectorAll(ACTIVE_PILL_SELECTOR).forEach(function (el) {
        if (!el || el.closest('svg') || el.matches(SKIP_SELECTOR)) return;
        if (el.disabled || el.getAttribute('aria-disabled') === 'true') return;
        activeSet.add(el);
      });

      document.querySelectorAll('.is-yuasa-pill-active').forEach(function (el) {
        if (!activeSet.has(el)) {
          el.classList.remove('is-yuasa-pill-active');
          const oldSvg = el.querySelector(':scope > svg.rw-pill-cur-wash-svg');
          if (oldSvg) oldSvg.remove();
        }
      });

      activeSet.forEach(function (el, idx) {
        const pal = resolvePalette(el);
        if (!el.classList.contains('is-yuasa-pill-active')) {
          el.classList.add('is-yuasa-pill-active');
        }
        const existing = el.querySelector(':scope > svg.rw-pill-cur-wash-svg');
        if (existing && existing.getAttribute('data-fill') === pal.main) return;
        if (existing) existing.remove();
        const variant = idx % 3;
        const wSvg = mkEl('svg', {
          'class': 'rw-pill-cur-wash-svg',
          viewBox: '0 0 120 34',
          preserveAspectRatio: 'none',
          'aria-hidden': 'true',
          focusable: 'false',
          'data-fill': pal.main,
        });
        const g = mkEl('g', { filter: 'url(#rw-pill-cur-wash)' });
        g.appendChild(mkEl('path', {
          'class': 'rw-pill-cur-outer',
          d: buildPillSlabOuter(6, 5, 108, 24, variant),
          fill: pal.main,
        }));
        g.appendChild(mkEl('path', {
          'class': 'rw-pill-cur-core',
          d: buildPillSlabCore(6, 5, 108, 24, variant),
          fill: pal.main,
        }));
        g.appendChild(mkEl('ellipse', {
          'class': 'rw-pill-cur-fleck',
          cx: '115.2',
          cy: '10.6',
          rx: '2.1',
          ry: '1.1',
          transform: 'rotate(-16 115.2 10.6)',
          fill: pal.main,
        }));
        wSvg.appendChild(g);
        el.insertBefore(wSvg, el.firstChild);
      });
    }

    function schedulePillSync() {
      if (pillSyncRaf) return;
      pillSyncRaf = window.requestAnimationFrame(function () {
        pillSyncRaf = 0;
        syncActivePillWashes();
      });
    }

    function isInternalWashNode(node) {
      if (!node || node.nodeType !== 1) return false;
      if (node.id === 'rw-pill-wash-defs' || node.id === 'rw-yuasa-link-svg') return true;
      if (node.classList && node.classList.contains('rw-pill-cur-wash-svg')) return true;
      if (node.closest && (node.closest('#rw-yuasa-link-svg') || node.closest('#rw-pill-wash-defs') || node.closest('.rw-pill-cur-wash-svg'))) return true;
      return false;
    }

    function getMergedLineRects(el, isBox) {
      if (isBox) {
        const br = el.getBoundingClientRect();
        return br.width >= 4 && br.height >= 6 ? [{ left: br.left, top: br.top, right: br.right, bottom: br.bottom, width: br.width, height: br.height }] : [];
      }
      let raw = [];
      try {
        const range = document.createRange();
        range.selectNodeContents(el);
        raw = Array.from(range.getClientRects()).filter(function (r) {
          return r.width >= 3 && r.height >= 6;
        });
      } catch (_e) {
        raw = [];
      }
      if (!raw.length) {
        const fr = el.getBoundingClientRect();
        return fr.width >= 4 && fr.height >= 6 ? [{ left: fr.left, top: fr.top, right: fr.right, bottom: fr.bottom, width: fr.width, height: fr.height }] : [];
      }
      const sorted = raw.map(function (r) {
        return { left: r.left, top: r.top, right: r.right, bottom: r.bottom, width: r.width, height: r.height };
      }).sort(function (a, b) {
        return (Math.abs(a.top - b.top) < 4) ? (a.left - b.left) : (a.top - b.top);
      });
      const merged = [];
      for (let i = 0; i < sorted.length; i++) {
        const r = sorted[i];
        const prev = merged.length ? merged[merged.length - 1] : null;
        if (prev && Math.abs(r.top - prev.top) < Math.min(r.height, prev.height) * 0.55) {
          prev.left = Math.min(prev.left, r.left);
          prev.right = Math.max(prev.right, r.right);
          prev.top = Math.min(prev.top, r.top);
          prev.bottom = Math.max(prev.bottom, r.bottom);
          prev.width = prev.right - prev.left;
          prev.height = prev.bottom - prev.top;
        } else {
          merged.push(r);
        }
      }
      return merged.slice(0, 4);
    }

    function computeClipRect(el, vw, vh) {
      let x1 = 0;
      let y1 = 0;
      let x2 = vw;
      let y2 = vh;
      let anc = el.parentElement;
      while (anc && anc !== document.body && anc !== document.documentElement) {
        const cs = window.getComputedStyle(anc);
        const ovX = cs.overflowX;
        const ovY = cs.overflowY;
        const clipX = ovX === 'auto' || ovX === 'scroll' || ovX === 'hidden' || ovX === 'clip';
        const clipY = ovY === 'auto' || ovY === 'scroll' || ovY === 'hidden' || ovY === 'clip';
        if (clipX || clipY) {
          const ar = anc.getBoundingClientRect();
          if (clipX) {
            x1 = Math.max(x1, ar.left);
            x2 = Math.min(x2, ar.right);
          }
          if (clipY) {
            y1 = Math.max(y1, ar.top);
            y2 = Math.min(y2, ar.bottom);
          }
        }
        if (anc.tagName === 'DIALOG') break;
        anc = anc.parentElement;
      }
      return {
        x: Math.max(0, x1 - 14),
        y: Math.max(0, y1 - 8),
        w: Math.max(0, Math.min(vw, x2 + 14) - Math.max(0, x1 - 14)),
        h: Math.max(0, Math.min(vh, y2 + 8) - Math.max(0, y1 - 8)),
      };
    }

    function buildDelicateWisp(x, by, w, variant, isLast) {
      const rw = Math.max(12, w);
      const lift = variant === 1 ? 0.6 : (variant === 2 ? -0.5 : 0);
      const x0 = x - 1.5;
      const x1 = x + rw + (isLast ? 2.5 : 1.0);
      const c1x = x0 + rw * 0.28;
      const c2x = x0 + rw * 0.68;
      const t0 = by - 3.0 + lift * 0.5;
      const t1 = by - 4.8 - lift;
      const t2 = by - 4.2 + lift * 0.6;
      const t3 = by - 3.6 - (isLast ? 0.8 : 0);
      const b3 = by + 1.2 - (isLast ? 0.3 : 0);
      const b2 = by + 1.9 + lift * 0.4;
      const b1 = by + 2.3 - lift * 0.5;
      const b0 = by + 1.4 + lift * 0.3;
      return 'M ' + x0.toFixed(1) + ' ' + t0.toFixed(1)
        + ' C ' + c1x.toFixed(1) + ' ' + t1.toFixed(1) + ' ' + c2x.toFixed(1) + ' ' + t2.toFixed(1) + ' ' + x1.toFixed(1) + ' ' + t3.toFixed(1)
        + ' L ' + (x1 - (isLast ? 2.2 : 0.8)).toFixed(1) + ' ' + b3.toFixed(1)
        + ' C ' + c2x.toFixed(1) + ' ' + b2.toFixed(1) + ' ' + c1x.toFixed(1) + ' ' + b1.toFixed(1) + ' ' + (x0 + 1.2).toFixed(1) + ' ' + b0.toFixed(1)
        + ' Z';
    }

    function clearActive() {
      if (boilTimer !== null) {
        clearInterval(boilTimer);
        boilTimer = null;
      }
      if (activeEl) {
        activeEl.classList.remove('is-yuasa-link-hover', 'is-yuasa-box-hover', 'is-yuasa-icon-hover', 'is-yuasa-pill-hover');
        activeEl = null;
      }
      if (svgEl) {
        svgEl.innerHTML = '';
      }
    }

    function paintFor(el) {
      clearActive();
      if (!isEligible(el)) return;
      const isIcon = isTopbarIcon(el);
      const isPill = !isIcon && el.matches(PILL_SELECTOR);
      const isStep = isPill && isCompactStep(el);
      const isBox = !isIcon && !isPill && el.matches(BOX_SELECTOR);
      const rects = (isIcon || isPill)
        ? (function () {
            const ir = el.getBoundingClientRect();
            return [{ left: ir.left, top: ir.top, right: ir.right, bottom: ir.bottom, width: ir.width, height: ir.height }];
          })()
        : getMergedLineRects(el, isBox);
      if (!rects.length) return;

      activeEl = el;
      el.classList.add(isIcon ? 'is-yuasa-icon-hover' : (isPill ? 'is-yuasa-pill-hover' : (isBox ? 'is-yuasa-box-hover' : 'is-yuasa-link-hover')));

      const host = el.closest('dialog[open]') || document.body;
      const svg = ensureSvg(host);
      const vw = Math.max(1, window.innerWidth || document.documentElement.clientWidth || 1280);
      const vh = Math.max(1, window.innerHeight || document.documentElement.clientHeight || 800);
      svg.setAttribute('viewBox', '0 0 ' + vw + ' ' + vh);
      svg.innerHTML = '';

      let minX = Infinity;
      let minY = Infinity;
      let maxX = -Infinity;
      let maxY = -Infinity;
      rects.forEach(function (r) {
        if (r.left < minX) minX = r.left;
        if (r.top < minY) minY = r.top;
        if (r.right > maxX) maxX = r.right;
        if (r.bottom > maxY) maxY = r.bottom;
      });
      const fx = Math.round(minX - 36);
      const fy = Math.round(minY - 24);
      const fw = Math.max(80, Math.round((maxX - minX) + 72));
      const fh = Math.max(52, Math.round((maxY - minY) + 48));

      const defs = mkEl('defs');
      const shapeScale = isIcon ? '3.6' : (isPill ? (isStep ? '2.8' : '4.2') : '2.3');
      const boilScale = isIcon ? '1.3' : (isPill ? (isStep ? '1.1' : '1.5') : '1.0');
      [2, 11, 29].forEach(function (seed, fi) {
        const wf = mkEl('filter', {
          id: 'rw-yl-wash-' + fi,
          filterUnits: 'userSpaceOnUse',
          x: String(fx), y: String(fy),
          width: String(fw), height: String(fh),
        });
        wf.appendChild(mkEl('feTurbulence', {
          type: 'fractalNoise', baseFrequency: '0.036', numOctaves: '2', seed: '9', result: 'shapeNoise',
        }));
        wf.appendChild(mkEl('feDisplacementMap', {
          in: 'SourceGraphic', in2: 'shapeNoise', scale: shapeScale,
          xChannelSelector: 'R', yChannelSelector: 'G', result: 'gouache',
        }));
        wf.appendChild(mkEl('feTurbulence', {
          type: 'turbulence', baseFrequency: '0.042', numOctaves: '2', seed: String(seed), result: 'boilNoise',
        }));
        wf.appendChild(mkEl('feDisplacementMap', {
          in: 'gouache', in2: 'boilNoise', scale: boilScale,
          xChannelSelector: 'R', yChannelSelector: 'G',
        }));
        defs.appendChild(wf);
      });

      const clip = computeClipRect(el, vw, vh);
      const cp = mkEl('clipPath', { id: 'rw-yl-clip' });
      cp.appendChild(mkEl('rect', {
        x: clip.x.toFixed(1), y: clip.y.toFixed(1),
        width: clip.w.toFixed(1), height: clip.h.toFixed(1),
      }));
      defs.appendChild(cp);

      const pal = resolvePalette(el);
      const clipG = mkEl('g', { id: 'rw-yl-clip-g', 'clip-path': 'url(#rw-yl-clip)' });
      const layer = mkEl('g', { id: 'rw-yl-layer', filter: 'url(#rw-yl-wash-0)' });
      const isPillActive = isPill && el.matches(ACTIVE_PILL_SELECTOR);
      const grp = mkEl('g', { 'class': 'rw-yl-g is-painted' + (isIcon ? ' is-icon' : (isPill ? (' is-pill' + (isPillActive ? ' is-active-hover' : '')) : (isBox ? ' is-box' : ''))) });

      if (isIcon) {
        const ir = rects[0];
        const cx = (ir.left + ir.right) * 0.5;
        const cy = (ir.top + ir.bottom) * 0.5;
        grp.appendChild(mkEl('path', { 'class': 'rw-yl-outer', d: buildIconDabOuter(cx, cy), fill: pal.main }));
        grp.appendChild(mkEl('path', { 'class': 'rw-yl-core', d: buildIconDabCore(cx, cy), fill: pal.main }));
        grp.appendChild(mkEl('ellipse', { 'class': 'rw-yl-fleck', cx: (cx + 13.8).toFixed(1), cy: (cy - 8.2).toFixed(1), rx: '2.2', ry: '1.15', transform: 'rotate(-20 ' + (cx + 13.8).toFixed(1) + ' ' + (cy - 8.2).toFixed(1) + ')', fill: pal.main }));
        grp.appendChild(mkEl('ellipse', { 'class': 'rw-yl-fleck', cx: (cx - 12.6).toFixed(1), cy: (cy + 8.0).toFixed(1), rx: '1.5', ry: '1.0', transform: 'rotate(16 ' + (cx - 12.6).toFixed(1) + ' ' + (cy + 8.0).toFixed(1) + ')', fill: pal.main }));
      } else if (isPill) {
        const pr = rects[0];
        if (isStep) {
          const cx = (pr.left + pr.right) * 0.5;
          const cy = (pr.top + pr.bottom) * 0.5;
          grp.appendChild(mkEl('path', { 'class': 'rw-yl-outer', d: buildSmallDabOuter(cx, cy), fill: pal.main }));
          grp.appendChild(mkEl('path', { 'class': 'rw-yl-core', d: buildSmallDabCore(cx, cy), fill: pal.main }));
          grp.appendChild(mkEl('ellipse', { 'class': 'rw-yl-fleck', cx: (cx + 9.4).toFixed(1), cy: (cy - 5.6).toFixed(1), rx: '1.6', ry: '0.9', transform: 'rotate(-18 ' + (cx + 9.4).toFixed(1) + ' ' + (cy - 5.6).toFixed(1) + ')', fill: pal.main }));
        } else {
          const pv = Math.round(pr.left + pr.top) % 3;
          grp.appendChild(mkEl('path', { 'class': 'rw-yl-outer', d: buildPillSlabOuter(pr.left, pr.top, pr.width, pr.height, pv), fill: pal.main }));
          grp.appendChild(mkEl('path', { 'class': 'rw-yl-core', d: buildPillSlabCore(pr.left, pr.top, pr.width, pr.height, pv), fill: pal.main }));
          grp.appendChild(mkEl('ellipse', { 'class': 'rw-yl-fleck', cx: (pr.right + 4.8).toFixed(1), cy: (pr.top + pr.height * 0.30).toFixed(1), rx: '1.7', ry: '0.92', transform: 'rotate(' + (pv === 1 ? 14 : -14) + ' ' + (pr.right + 4.8).toFixed(1) + ' ' + (pr.top + pr.height * 0.30).toFixed(1) + ')', fill: pal.main }));
          grp.appendChild(mkEl('ellipse', { 'class': 'rw-yl-fleck', cx: (pr.left - 3.6).toFixed(1), cy: (pr.top + pr.height * 0.74).toFixed(1), rx: '1.25', ry: '0.78', transform: 'rotate(' + (pv === 1 ? -10 : 12) + ' ' + (pr.left - 3.6).toFixed(1) + ' ' + (pr.top + pr.height * 0.74).toFixed(1) + ')', fill: pal.main }));
        }
      } else {
        rects.forEach(function (r, li) {
          const isLast = li === rects.length - 1;
          const variant = li % 3;
          grp.appendChild(mkEl('path', {
            'class': 'rw-yl-outer',
            d: buildDelicateWisp(r.left - 2, r.bottom - 0.8, Math.max(12, r.width + 4), variant, isLast),
            fill: pal.main,
          }));
          if (isLast) {
            grp.appendChild(mkEl('ellipse', {
              'class': 'rw-yl-fleck',
              cx: (r.right + 5.0).toFixed(1),
              cy: (r.bottom - 1.6).toFixed(1),
              rx: '1.55', ry: '0.88',
              transform: 'rotate(' + (variant === 1 ? 10 : -10) + ' ' + (r.right + 5.0).toFixed(1) + ' ' + (r.bottom - 1.6).toFixed(1) + ')',
              fill: pal.main,
            }));
          }
        });
      }

      layer.appendChild(grp);
      clipG.appendChild(layer);
      svg.appendChild(defs);
      svg.appendChild(clipG);

      if (!reducedMotion) {
        boilFrame = 0;
        boilTimer = setInterval(function () {
          if (!activeEl || !activeEl.isConnected || !layer.isConnected) {
            clearActive();
            return;
          }
          boilFrame = (boilFrame + 1) % 3;
          layer.setAttribute('filter', 'url(#rw-yl-wash-' + boilFrame + ')');
        }, 165);
      }
    }

    document.addEventListener('pointerover', function (ev) {
      if (ev.pointerType === 'touch') return;
      const target = ev.target && ev.target.closest ? ev.target.closest(TARGET_SELECTOR) : null;
      if (!target) {
        if (activeEl) clearActive();
        return;
      }
      if (target === activeEl) return;
      if (!isEligible(target)) {
        if (activeEl) clearActive();
        return;
      }
      paintFor(target);
    });

    document.addEventListener('pointerout', function (ev) {
      if (!activeEl) return;
      const rel = ev.relatedTarget;
      if (ev.target && activeEl.contains(ev.target) && (!rel || !activeEl.contains(rel))) {
        clearActive();
      }
    });

    document.addEventListener('mouseleave', clearActive);
    document.addEventListener('scroll', clearActive, { capture: true, passive: true });
    document.addEventListener('pointerdown', clearActive, { passive: true });
    window.addEventListener('blur', clearActive);
    window.addEventListener('resize', clearActive, { passive: true });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) clearActive();
    });
    window.addEventListener('rw-theme-change', function () {
      mountTopbarCurrentDab();
      syncActivePillWashes();
    });
    mountTopbarCurrentDab();
    syncActivePillWashes();
    if (typeof MutationObserver === 'function' && document.body) {
      const obs = new MutationObserver(function (mutations) {
        let shouldSync = false;
        for (let i = 0; i < mutations.length; i++) {
          const m = mutations[i];
          if (isInternalWashNode(m.target)) continue;
          if (m.type === 'attributes') {
            if (m.target && m.target.nodeType === 1 && m.target.matches && (m.target.matches(PILL_SELECTOR) || m.target.classList.contains('is-yuasa-pill-active'))) {
              shouldSync = true;
              break;
            }
            continue;
          }
          const added = m.addedNodes || [];
          const removed = m.removedNodes || [];
          let hasExt = false;
          for (let j = 0; j < added.length; j++) {
            if (!isInternalWashNode(added[j]) && added[j].nodeType === 1) { hasExt = true; break; }
          }
          if (!hasExt) {
            for (let k = 0; k < removed.length; k++) {
              if (!isInternalWashNode(removed[k]) && removed[k].nodeType === 1) { hasExt = true; break; }
            }
          }
          if (hasExt) {
            shouldSync = true;
            break;
          }
        }
        if (shouldSync) schedulePillSync();
      });
      obs.observe(document.body, {
        subtree: true,
        childList: true,
        attributes: true,
        attributeFilter: ['class'],
      });
    }
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () {
        Feedback.autoMountHosts();
        initYuasaLinkInk();
      });
    } else {
      Feedback.autoMountHosts();
      initYuasaLinkInk();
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
    initYuasaLinkInk: initYuasaLinkInk,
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
