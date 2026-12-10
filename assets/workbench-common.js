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
        applyTheme(b.getAttribute('data-set-theme'), true);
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
      + '<div class="epistemic-box-head"><span>证据体裁构成（点击切分）</span><span>硬证据 ' + hardPct + '% (' + hardCnt + '/' + total + ')</span></div>'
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

    const cells = DOC_KINDS.map(function (k) {
      const v = Number(kindCounts[k.id] || 0);
      return '<div class="ent-kind-cell' + (v === 0 ? ' is-zero' : '') + '">'
        + '<div class="ent-kind-lbl">' + escHtml(k.label) + '</div>'
        + '<div class="ent-kind-val">' + v + '</div>'
        + '</div>';
    }).join('');

    const totalKinds = DOC_KINDS.reduce(function (s, k) { return s + Number(kindCounts[k.id] || 0); }, 0);
    let gapText = '';
    if (totalKinds > 0) {
      const nFiling = Number(kindCounts.filing || 0);
      const nEng = Number(kindCounts.engineering || 0);
      const nPaper = Number(kindCounts.paper || 0);
      const nNews = Number(kindCounts.news || 0);
      if (nNews >= 2 && (nFiling + nEng + nPaper) === 0) {
        gapText = '盲区提示：当前关联偏市场动态（' + nNews + ' 篇），缺一手披露与工程/论文实证，建议纳入下轮 /w 核查。';
      } else if (nFiling === 0 && (nEng + nPaper) >= 2) {
        gapText = '实证结构：技术与论文依据充足，缺法定财务或商业订单披露（披露 0）。';
      } else if (nFiling >= 1 && nEng === 0 && nPaper === 0) {
        gapText = '实证结构：以法定财务披露为主，可按需补充一线工程或学术基准验证。';
      }
    }

    let crossHtml = '';
    if (rollupEntry && Array.isArray(rollupEntry.blogs) && rollupEntry.blogs.length) {
      const secs = rollupEntry.sectors || [];
      const tabs = ['<button type="button" class="ent-lens-tab' + (activeLens === 'all' ? ' is-active' : '') + '" data-ent-lens="all">全部视角 (' + rollupEntry.blogs.length + ')</button>'];
      RESEARCH_LENSES.forEach(function (rl) {
        const cnt = rollupEntry.blogs.filter(function (b) { return b.researchLens === rl.id; }).length;
        if (cnt > 0) {
          tabs.push('<button type="button" class="ent-lens-tab' + (activeLens === rl.id ? ' is-active' : '') + '" data-ent-lens="' + escHtml(rl.id) + '">' + escHtml(rl.label) + ' (' + cnt + ')</button>');
        }
      });
      const shown = rollupEntry.blogs.filter(function (b) {
        return activeLens === 'all' || b.researchLens === activeLens;
      }).slice(0, 8);
      const rows = shown.map(function (b) {
        const href = escHtml(rootPrefix + b.url);
        return '<div class="pnp-art-row">'
          + '<div class="pnp-art-meta">' + escHtml(b.docKindLabel || '研报') + ' · ' + escHtml(b.sector) + (b.date ? ' · ' + escHtml(b.date) : '') + '</div>'
          + '<div class="pnp-art-ttl"><a href="' + href + '">' + escHtml(b.title) + '</a></div>'
          + '</div>';
      }).join('');
      crossHtml = '<div class="ent-cross-box">'
        + '<div class="pnp-subhead">跨赛道视角延伸（覆盖 ' + secs.length + ' 个赛道：' + escHtml(secs.join(' / ')) + '）</div>'
        + '<div class="ent-lens-tabs">' + tabs.join('') + '</div>'
        + '<div class="pnp-art-list">' + rows + '</div>'
        + '</div>';
    }

    if (!totalKinds && !crossHtml) return '';
    return (totalKinds > 0
      ? '<div class="pnp-subhead">证据体裁矩阵</div><div class="ent-kind-matrix">' + cells + '</div>'
        + (gapText ? '<div class="ent-gap-note">' + escHtml(gapText) + '</div>' : '')
      : '')
      + crossHtml;
  }

  function initGlobalSearch() {
    if (typeof document === 'undefined' || global.__rwGlobalSearchReady) return;
    global.__rwGlobalSearchReady = true;

    const scriptEl = document.querySelector('script[src*="workbench-common.js"]');
    const scriptSrc = scriptEl ? (scriptEl.getAttribute('src') || '') : '';
    const rootPrefix = scriptSrc.startsWith('../') ? '../' : '';

    let curSector = '';
    const secDataEl = document.getElementById('sector-data');
    if (secDataEl) {
      try {
        const parsed = JSON.parse(secDataEl.textContent || '{}');
        if (parsed && parsed.sector) curSector = String(parsed.sector);
      } catch (_e) {}
    }

    let r1HostEl = document.getElementById('rw-r1-masthead-search');
    const hosts = []; // active search controls (r1 masthead + topbar scroll fallback)
    let cachedItems = null;
    let indexPromise = null;
    let scopeMode = 'all';
    let kindFilter = 'all';
    let activeIdx = 0;
    let lastMatches = [];
    let activeHost = null;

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
              dk: b.docKind || '',
              dkl: b.docKindLabel || '研报',
              rl: b.researchLens || '',
              od: b.originDomain || '',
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
              dk: it.docKind || '',
              dkl: it.docKindLabel || (it.kind === 'blog' ? '研报' : (it.badge || '主体')),
              rl: it.researchLens || '',
              od: it.originDomain || '',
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

    function syncAllInputs(val, sourceInput) {
      hosts.forEach(function (h) {
        if (h.input && h.input !== sourceInput) h.input.value = val;
        if (h.clearBtn) h.clearBtn.hidden = !val;
        if (h.kbd) h.kbd.hidden = Boolean((activeHost === h && !h.drop.hidden) || val);
      });
    }

    function closeAll(shouldBlur) {
      hosts.forEach(function (h) {
        h.box.classList.remove('is-open');
        h.drop.hidden = true;
        if (h.input) {
          h.input.setAttribute('aria-expanded', 'false');
          if (shouldBlur) h.input.blur();
        }
        if (h.kbd) h.kbd.hidden = Boolean(h.input && h.input.value);
      });
      activeHost = null;
    }

    function navigateTo(item) {
      const rawUrl = String(item && item.u ? item.u : '');
      closeAll(true);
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

    function syncActiveRow(host) {
      if (!host || !host.list) return;
      host.list.querySelectorAll('.rw-search-item').forEach(function (r, idx) {
        const act = idx === activeIdx;
        r.classList.toggle('is-active', act);
        if (act) r.scrollIntoView({ block: 'nearest' });
      });
    }

    function renderResultsFor(host) {
      if (!host || !host.list || !host.status) return;
      const pool = cachedItems || [];
      let scoped = (scopeMode === 'sector' && curSector)
        ? pool.filter(function (it) { return String(it.s || '').split(' · ').includes(curSector); })
        : pool;
      if (kindFilter && kindFilter !== 'all') {
        if (kindFilter === 'entity') {
          scoped = scoped.filter(function (it) { return it.k === 'e'; });
        } else {
          scoped = scoped.filter(function (it) { return it.k === 'b' && it.dk === kindFilter; });
        }
      }
      const rawQ = (host.input ? host.input.value : '').trim();
      const rawTokens = rawQ ? rawQ.split(/\s+/).filter(Boolean) : [];
      const textTokens = [];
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
          textTokens.push(low);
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
      if (!textTokens.length) {
        hits = scoped.slice(0, 12);
        host.status.textContent = (scopeMode === 'sector' && curSector ? curSector : '全站') + ' · 共 ' + scoped.length + ' 条';
      } else {
        const scored = [];
        for (let i = 0; i < scoped.length; i++) {
          const it = scoped[i];
          const tLow = String(it.t || '').toLowerCase();
          const hay = (tLow + ' ' + String(it.src || '').toLowerCase() + ' ' + String(it.s || '').toLowerCase() + ' ' + String(it.dkl || '') + ' ' + String(it.sub || '').toLowerCase() + ' ' + String(it.d || '')).trim();
          let ok = true;
          for (let j = 0; j < textTokens.length; j++) {
            if (!hay.includes(textTokens[j])) {
              ok = false;
              break;
            }
          }
          if (!ok) continue;
          const titleHit = textTokens.every(function (tk) { return tLow.includes(tk); }) ? 2 : 0;
          const secBoost = curSector && String(it.s || '').includes(curSector) ? 1 : 0;
          scored.push({ it: it, score: titleHit * 10 + secBoost, d: String(it.d || '') });
        }
        scored.sort(function (a, b) {
          if (b.score !== a.score) return b.score - a.score;
          return b.d.localeCompare(a.d);
        });
        hits = scored.slice(0, 24).map(function (x) { return x.it; });
        host.status.textContent = '命中 ' + scored.length + ' 条' + (scored.length > 24 ? '（显示前 24 条）' : '');
      }
      lastMatches = hits;
      if (activeIdx >= hits.length) activeIdx = 0;
      if (!hits.length) {
        host.list.innerHTML = '<div class="rw-search-empty">没有匹配结果。支持 kind:paper / lens:deal / origin:sec 前缀或切换范围。</div>';
        return;
      }
      host.list.innerHTML = hits.map(function (it, idx) {
        const isBlog = it.k === 'b';
        const kindTag = isBlog ? (it.dkl || '研报') : (it.src || '主体');
        const kindCls = isBlog ? 'is-blog' : 'is-ent';
        const metaParts = [it.s, isBlog ? it.src : '', it.d].filter(Boolean);
        return '<a class="rw-search-item' + (idx === activeIdx ? ' is-active' : '') + '" href="' + escHtml(rootPrefix + it.u) + '" data-rw-idx="' + idx + '" role="option">' +
          '<div class="rw-search-row-top">' +
            '<span class="rw-search-kind ' + kindCls + '">' + escHtml(kindTag) + '</span>' +
            '<span class="rw-search-ttl">' + escHtml(it.t) + '</span>' +
            '<span class="rw-search-meta">' + escHtml(metaParts.join(' · ')) + '</span>' +
          '</div>' +
          (it.sub ? '<div class="rw-search-sub">' + escHtml(it.sub) + '</div>' : '') +
        '</a>';
      }).join('');
    }

    function openHostDrop(host, selectText) {
      if (!host) return;
      hosts.forEach(function (h) {
        if (h !== host) {
          h.box.classList.remove('is-open');
          h.drop.hidden = true;
          if (h.input) h.input.setAttribute('aria-expanded', 'false');
        }
      });
      activeHost = host;
      host.box.classList.add('is-open');
      host.drop.hidden = false;
      if (host.input) {
        host.input.setAttribute('aria-expanded', 'true');
        if (document.activeElement !== host.input) host.input.focus();
        if (selectText && host.input.value) host.input.select();
      }
      if (host.kbd) host.kbd.hidden = true;
      loadIndex().then(function () {
        if (activeHost === host && !host.drop.hidden) renderResultsFor(host);
      });
    }

    function bindHost(host) {
      hosts.push(host);
      host.input.addEventListener('focus', function () {
        openHostDrop(host, false);
      });
      host.input.addEventListener('click', function () {
        if (host.drop.hidden) openHostDrop(host, false);
      });
      host.input.addEventListener('input', function () {
        activeIdx = 0;
        syncAllInputs(host.input.value, host.input);
        if (host.drop.hidden) openHostDrop(host, false);
        else renderResultsFor(host);
      });
      host.input.addEventListener('keydown', function (ev) {
        if (ev.key === 'Escape') {
          ev.preventDefault();
          closeAll(true);
        } else if (ev.key === 'ArrowDown') {
          ev.preventDefault();
          if (host.drop.hidden) openHostDrop(host, false);
          else if (lastMatches.length) {
            activeIdx = (activeIdx + 1) % lastMatches.length;
            syncActiveRow(host);
          }
        } else if (ev.key === 'ArrowUp') {
          ev.preventDefault();
          if (lastMatches.length) {
            activeIdx = (activeIdx - 1 + lastMatches.length) % lastMatches.length;
            syncActiveRow(host);
          }
        } else if (ev.key === 'Enter') {
          if (!host.drop.hidden && lastMatches[activeIdx]) {
            ev.preventDefault();
            navigateTo(lastMatches[activeIdx]);
          }
        }
      });
      host.clearBtn?.addEventListener('click', function () {
        syncAllInputs('', null);
        activeIdx = 0;
        host.input.focus();
        renderResultsFor(host);
      });
      host.box.querySelectorAll('[data-rw-scope]').forEach(function (b) {
        b.addEventListener('click', function () {
          scopeMode = b.getAttribute('data-rw-scope') || 'all';
          hosts.forEach(function (h) {
            h.box.querySelectorAll('[data-rw-scope]').forEach(function (x) {
              x.classList.toggle('is-active', x.getAttribute('data-rw-scope') === scopeMode);
            });
          });
          activeIdx = 0;
          renderResultsFor(host);
          host.input.focus();
        });
      });
      host.list.addEventListener('click', function (ev) {
        const row = ev.target.closest('[data-rw-idx]');
        if (!row) return;
        ev.preventDefault();
        const item = lastMatches[Number(row.getAttribute('data-rw-idx'))];
        if (item) navigateTo(item);
      });
    }

    function dropMarkup(idPrefix) {
      const scopeHtml = curSector
        ? '<button type="button" class="rw-scope-pill is-active" data-rw-scope="all">全站</button>' +
          '<button type="button" class="rw-scope-pill" data-rw-scope="sector">仅 ' + escHtml(curSector) + '</button>'
        : '<button type="button" class="rw-scope-pill is-active" data-rw-scope="all">全站</button>';
      return '<div class="rw-omnibox-drop" id="' + idPrefix + '-drop" hidden>' +
        '<div class="rw-omnibox-drop-head">' +
          '<div class="rw-search-scopes">' + scopeHtml + '</div>' +
          '<span class="rw-search-status" id="' + idPrefix + '-status">加载索引中…</span>' +
        '</div>' +
        '<div class="rw-search-list" id="' + idPrefix + '-list" role="listbox"></div>' +
      '</div>';
    }

    function injectSearchHosts() {
      if (!r1HostEl) r1HostEl = document.getElementById('rw-r1-masthead-search');
      // 1. Mount R1 Masthead baseline search if placeholder exists
      if (r1HostEl && !r1HostEl.dataset.rwBound) {
        r1HostEl.dataset.rwBound = '1';
        const scopeTabs = [
          { k: 'all', lbl: '全部' },
          { k: 'filing', lbl: '披露' },
          { k: 'paper', lbl: '论文' },
          { k: 'engineering', lbl: '工程' },
          { k: 'dialogue', lbl: '访谈' },
          { k: 'research', lbl: '研报' },
          { k: 'news', lbl: '动态' },
          { k: 'entity', lbl: '主体' },
        ];
        r1HostEl.innerHTML =
          '<div class="rw-r1-line">' +
            '<svg class="rw-omnibox-icon" width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">' +
              '<circle cx="7" cy="7" r="4.8" stroke="currentColor" stroke-width="1.5"/>' +
              '<line x1="10.7" y1="10.7" x2="14" y2="14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>' +
            '</svg>' +
            '<input type="search" id="rw-r1-input" class="rw-r1-input" placeholder="检索全库导读、主体与 6 类体裁（支持 kind: / lens:）" autocomplete="off" aria-label="检索全库 (⌘K)" aria-expanded="false" aria-controls="rw-r1-drop" />' +
            '<button type="button" class="rw-omnibox-clear" id="rw-r1-clear" aria-label="清空检索" hidden>×</button>' +
            '<kbd class="rw-omnibox-kbd" id="rw-r1-kbd">/</kbd>' +
          '</div>' +
          '<div class="rw-r1-scopes">' +
            scopeTabs.map(function (st) {
              return '<button type="button" class="rw-r1-scope' + (st.k === kindFilter ? ' is-active' : '') + '" data-r1-kind="' + st.k + '">' + escHtml(st.lbl) + '</button>';
            }).join('') +
          '</div>' +
          dropMarkup('rw-r1');

        const r1Host = {
          box: r1HostEl,
          input: document.getElementById('rw-r1-input'),
          clearBtn: document.getElementById('rw-r1-clear'),
          kbd: document.getElementById('rw-r1-kbd'),
          drop: document.getElementById('rw-r1-drop'),
          list: document.getElementById('rw-r1-list'),
          status: document.getElementById('rw-r1-status'),
        };
        bindHost(r1Host);
        r1HostEl.querySelectorAll('[data-r1-kind]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            kindFilter = btn.getAttribute('data-r1-kind') || 'all';
            r1HostEl.querySelectorAll('[data-r1-kind]').forEach(function (b) {
              b.classList.toggle('is-active', b.getAttribute('data-r1-kind') === kindFilter);
            });
            activeIdx = 0;
            openHostDrop(r1Host, false);
            renderResultsFor(r1Host);
          });
        });
      }

      // 2. Mount compact topbar baseline omnibox (hidden while R1 masthead is visible on scroll-top, shown when scrolled past or on pages without R1)
      const topbarRight = document.querySelector('.site-topbar .topbar-right');
      if (topbarRight && !document.getElementById('rw-omnibox')) {
        const wrap = document.createElement('div');
        wrap.className = 'rw-omnibox' + (r1HostEl ? ' is-r1-hidden' : '');
        wrap.id = 'rw-omnibox';
        wrap.innerHTML =
          '<div class="rw-omnibox-bar">' +
            '<svg class="rw-omnibox-icon" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">' +
              '<circle cx="7" cy="7" r="4.8" stroke="currentColor" stroke-width="1.5"/>' +
              '<line x1="10.7" y1="10.7" x2="14" y2="14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>' +
            '</svg>' +
            '<input type="search" id="rw-omnibox-input" class="rw-omnibox-input" placeholder="检索全站…" autocomplete="off" aria-label="检索全站 (⌘K)" aria-expanded="false" aria-controls="rw-omnibox-drop" />' +
            '<button type="button" class="rw-omnibox-clear" id="rw-omnibox-clear" aria-label="清空检索" hidden>×</button>' +
            '<kbd class="rw-omnibox-kbd" id="rw-omnibox-kbd">⌘K</kbd>' +
          '</div>' +
          dropMarkup('rw-omnibox');
        topbarRight.insertBefore(wrap, topbarRight.firstChild);

        const topHost = {
          box: wrap,
          input: document.getElementById('rw-omnibox-input'),
          clearBtn: document.getElementById('rw-omnibox-clear'),
          kbd: document.getElementById('rw-omnibox-kbd'),
          drop: document.getElementById('rw-omnibox-drop'),
          list: document.getElementById('rw-omnibox-list'),
          status: document.getElementById('rw-omnibox-status'),
        };
        bindHost(topHost);

        if (r1HostEl && typeof IntersectionObserver === 'function') {
          const io = new IntersectionObserver(function (entries) {
            const visible = Boolean(entries[0] && entries[0].isIntersecting);
            wrap.classList.toggle('is-r1-hidden', visible);
            if (visible && activeHost === topHost) closeAll(false);
            if (!visible && activeHost && activeHost.box === r1HostEl) closeAll(false);
          }, { rootMargin: '-48px 0px 0px 0px', threshold: 0.05 });
          io.observe(r1HostEl);
        }
      }
    }

    document.addEventListener('mousedown', function (ev) {
      if (!activeHost) return;
      if (!hosts.some(function (h) { return h.box.contains(ev.target); })) {
        closeAll(false);
      }
    });

    function preferredHost() {
      const topEl = document.getElementById('rw-omnibox');
      if (r1HostEl) {
        const rect = r1HostEl.getBoundingClientRect();
        if (rect.bottom > 48 && rect.top < window.innerHeight) return hosts[0];
      }
      if (topEl && !topEl.classList.contains('is-r1-hidden')) {
        return hosts.find(function (h) { return h.box === topEl; }) || hosts[0];
      }
      return hosts[0];
    }

    document.addEventListener('keydown', function (ev) {
      if ((ev.metaKey || ev.ctrlKey) && String(ev.key || '').toLowerCase() === 'k') {
        ev.preventDefault();
        const pref = preferredHost();
        if (activeHost && document.activeElement === activeHost.input) closeAll(true);
        else openHostDrop(pref, true);
        return;
      }
      if (ev.key === '/' && !ev.metaKey && !ev.ctrlKey && !ev.altKey) {
        const t = ev.target;
        const tag = t && t.tagName ? t.tagName.toUpperCase() : '';
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable)) return;
        if (document.querySelector('dialog[open]')) return;
        ev.preventDefault();
        openHostDrop(preferredHost(), true);
      }
    });

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', injectSearchHosts);
    } else {
      injectSearchHosts();
    }
    return {
      open: function () { openHostDrop(preferredHost(), true); },
      close: function () { closeAll(true); },
    };
  }

  initGlobalSearch();

  global.RWCommon = {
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
  };
})(typeof window !== 'undefined' ? window : globalThis);
