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

    let boxEl = null;
    let inputEl = null;
    let clearEl = null;
    let kbdEl = null;
    let dropEl = null;
    let resultsEl = null;
    let statusEl = null;
    let indexPromise = null;
    let cachedItems = null;
    let scopeMode = 'all';
    let activeIdx = 0;
    let lastMatches = [];
    let isOpen = false;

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

    function syncInputControls() {
      const hasVal = Boolean(inputEl && inputEl.value);
      if (clearEl) clearEl.hidden = !hasVal;
      if (kbdEl) kbdEl.hidden = isOpen || hasVal;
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
      if (!resultsEl) return;
      const rows = resultsEl.querySelectorAll('.rw-search-item');
      rows.forEach(function (r, idx) {
        const act = idx === activeIdx;
        r.classList.toggle('is-active', act);
        if (act) r.scrollIntoView({ block: 'nearest' });
      });
    }

    function renderResults() {
      if (!resultsEl || !statusEl) return;
      const pool = cachedItems || [];
      const scoped = (scopeMode === 'sector' && curSector)
        ? pool.filter(function (it) { return String(it.s || '').split(' · ').includes(curSector); })
        : pool;
      const q = (inputEl ? inputEl.value : '').trim().toLowerCase();
      const tokens = q ? q.split(/\s+/).filter(Boolean) : [];
      let hits = [];
      if (!tokens.length) {
        hits = scoped
          .filter(function (it) { return it.k === 'b'; })
          .slice(0, 10);
        statusEl.textContent = (scopeMode === 'sector' && curSector ? curSector : '全站') + ' · 共 ' + scoped.length + ' 条（最新 10 篇）';
      } else {
        const scored = [];
        for (let i = 0; i < scoped.length; i++) {
          const it = scoped[i];
          const tLow = String(it.t || '').toLowerCase();
          const hay = (tLow + ' ' + String(it.src || '').toLowerCase() + ' ' + String(it.s || '').toLowerCase() + ' ' + String(it.sub || '').toLowerCase() + ' ' + String(it.d || '')).trim();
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
        statusEl.textContent = '命中 ' + scored.length + ' 条' + (scored.length > 24 ? '（显示前 24 条）' : '');
      }
      lastMatches = hits;
      if (activeIdx >= hits.length) activeIdx = 0;
      if (!hits.length) {
        resultsEl.innerHTML = '<div class="rw-search-empty">没有匹配结果。尝试切换「全站」或换个关键词。</div>';
        return;
      }
      resultsEl.innerHTML = hits.map(function (it, idx) {
        const isBlog = it.k === 'b';
        const kindTag = isBlog ? '导读' : (it.src || '主体');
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

    function openDrop(selectText) {
      injectOmnibox();
      if (!boxEl || !dropEl) return;
      isOpen = true;
      boxEl.classList.add('is-open');
      dropEl.hidden = false;
      if (inputEl) {
        inputEl.setAttribute('aria-expanded', 'true');
        if (document.activeElement !== inputEl) inputEl.focus();
        if (selectText && inputEl.value) inputEl.select();
      }
      syncInputControls();
      loadIndex().then(function () {
        if (isOpen) renderResults();
      });
    }

    function closeDrop(shouldBlur) {
      if (!boxEl || !dropEl) return;
      isOpen = false;
      boxEl.classList.remove('is-open');
      dropEl.hidden = true;
      if (inputEl) {
        inputEl.setAttribute('aria-expanded', 'false');
        if (shouldBlur) inputEl.blur();
      }
      syncInputControls();
    }

    function injectOmnibox() {
      const topbarRight = document.querySelector('.site-topbar .topbar-right');
      if (!topbarRight || document.getElementById('rw-omnibox')) return;
      const wrap = document.createElement('div');
      wrap.className = 'rw-omnibox';
      wrap.id = 'rw-omnibox';
      const scopeHtml = curSector
        ? '<button type="button" class="rw-scope-pill is-active" data-rw-scope="all">全站</button>' +
          '<button type="button" class="rw-scope-pill" data-rw-scope="sector">仅 ' + escHtml(curSector) + '</button>'
        : '<button type="button" class="rw-scope-pill is-active" data-rw-scope="all">全站</button>';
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
        '<div class="rw-omnibox-drop" id="rw-omnibox-drop" hidden>' +
          '<div class="rw-omnibox-drop-head">' +
            '<div class="rw-search-scopes" id="rw-search-scopes">' + scopeHtml + '</div>' +
            '<span class="rw-search-status" id="rw-omnibox-status">加载索引中…</span>' +
          '</div>' +
          '<div class="rw-search-list" id="rw-omnibox-list" role="listbox"></div>' +
        '</div>';
      topbarRight.insertBefore(wrap, topbarRight.firstChild);

      boxEl = wrap;
      inputEl = document.getElementById('rw-omnibox-input');
      clearEl = document.getElementById('rw-omnibox-clear');
      kbdEl = document.getElementById('rw-omnibox-kbd');
      dropEl = document.getElementById('rw-omnibox-drop');
      resultsEl = document.getElementById('rw-omnibox-list');
      statusEl = document.getElementById('rw-omnibox-status');

      inputEl?.addEventListener('focus', function () {
        openDrop(false);
      });
      inputEl?.addEventListener('click', function () {
        if (!isOpen) openDrop(false);
      });
      inputEl?.addEventListener('input', function () {
        activeIdx = 0;
        syncInputControls();
        if (!isOpen) openDrop(false);
        else renderResults();
      });
      inputEl?.addEventListener('keydown', function (ev) {
        if (ev.key === 'Escape') {
          ev.preventDefault();
          closeDrop(true);
        } else if (ev.key === 'ArrowDown') {
          ev.preventDefault();
          if (!isOpen) openDrop(false);
          else if (lastMatches.length) {
            activeIdx = (activeIdx + 1) % lastMatches.length;
            syncActiveRow();
          }
        } else if (ev.key === 'ArrowUp') {
          ev.preventDefault();
          if (lastMatches.length) {
            activeIdx = (activeIdx - 1 + lastMatches.length) % lastMatches.length;
            syncActiveRow();
          }
        } else if (ev.key === 'Enter') {
          if (isOpen && lastMatches[activeIdx]) {
            ev.preventDefault();
            navigateTo(lastMatches[activeIdx]);
          }
        }
      });

      clearEl?.addEventListener('click', function () {
        if (inputEl) {
          inputEl.value = '';
          inputEl.focus();
        }
        activeIdx = 0;
        syncInputControls();
        renderResults();
      });

      wrap.querySelectorAll('[data-rw-scope]').forEach(function (b) {
        b.addEventListener('click', function () {
          scopeMode = b.getAttribute('data-rw-scope') || 'all';
          wrap.querySelectorAll('[data-rw-scope]').forEach(function (x) {
            x.classList.toggle('is-active', x === b);
          });
          activeIdx = 0;
          renderResults();
          inputEl?.focus();
        });
      });

      resultsEl?.addEventListener('click', function (ev) {
        const row = ev.target.closest('[data-rw-idx]');
        if (!row) return;
        ev.preventDefault();
        const item = lastMatches[Number(row.getAttribute('data-rw-idx'))];
        if (item) navigateTo(item);
      });

      document.addEventListener('mousedown', function (ev) {
        if (isOpen && boxEl && !boxEl.contains(ev.target)) {
          closeDrop(false);
        }
      });
    }

    document.addEventListener('keydown', function (ev) {
      if ((ev.metaKey || ev.ctrlKey) && String(ev.key || '').toLowerCase() === 'k') {
        ev.preventDefault();
        if (isOpen && document.activeElement === inputEl) closeDrop(true);
        else openDrop(true);
        return;
      }
      if (ev.key === '/' && !ev.metaKey && !ev.ctrlKey && !ev.altKey) {
        const t = ev.target;
        const tag = t && t.tagName ? t.tagName.toUpperCase() : '';
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable)) return;
        if (document.querySelector('dialog[open]')) return;
        ev.preventDefault();
        openDrop(true);
      }
    });

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', injectOmnibox);
    } else {
      injectOmnibox();
    }
    return { open: function () { openDrop(true); }, close: function () { closeDrop(true); } };
  }

  initGlobalSearch();

  global.RWCommon = {
    THEME_BG: THEME_BG,
    escHtml: escHtml,
    initThemeSwitcher: initThemeSwitcher,
    initScrollSpy: initScrollSpy,
    initLivingCharts: initLivingCharts,
    initGlobalSearch: initGlobalSearch,
    renderEntityHubCardHtml: renderEntityHubCardHtml,
    renderEntityIdxItemHtml: renderEntityIdxItemHtml,
  };
})(typeof window !== 'undefined' ? window : globalThis);
