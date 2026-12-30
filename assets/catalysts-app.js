/* catalysts-app.js — Combined Version D controller for /catalysts/index.html */
(function () {
  'use strict';

  const dataEl = document.getElementById('catalysts-ledger-data');
  if (!dataEl) return;

  let payload = {};
  try {
    payload = JSON.parse(dataEl.textContent || '{}');
  } catch (_e) {
    return;
  }

  let allEvents = Array.isArray(payload.events) ? payload.events.slice() : [];
  const focusList = Array.isArray(payload.focus) ? payload.focus.slice() : [];
  const focusBySym = new Map();
  focusList.forEach(function (f) {
    if (f && f.sym) focusBySym.set(f.sym, f);
  });

  const loadedQuarters = new Set(['recent']);
  const blogCache = new Map();
  let renderSeq = 0;

  let scope = 'watchlist';
  let viewMode = 'cluster';
  let activeSubtype = 'all';
  let activeSym = '';
  let showQuiet = false;
  let searchQuery = '';
  let selectedId = '';
  let selectedBlogEvId = '';

  let clusters = [];

  const ssrFallback = document.getElementById('cat-ssr-fallback');
  if (ssrFallback) ssrFallback.classList.add('is-hidden');

  const statsEl = document.getElementById('cat-filtered-count');
  const tickerBar = document.getElementById('cat-ticker-bar');
  const clusterListEl = document.getElementById('cat-cluster-list');
  const boilerSumEl = document.getElementById('cat-boiler-sum');
  const boilerListEl = document.getElementById('cat-boiler-list');
  const detailPane = document.getElementById('cat-detail-pane');
  const scopeBtns = Array.from(document.querySelectorAll('.cb-scope-btn[data-scope]'));
  const modeBtns = Array.from(document.querySelectorAll('.cb-mode-btn[data-view]'));
  const subtypeSelect = document.getElementById('cat-subtype-select');
  const quarterSelect = document.getElementById('cat-quarter-select');
  const searchInput = document.getElementById('cat-search-q');

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function highlight(text, q) {
    const safe = esc(text);
    const trimmed = String(q || '').trim();
    if (!trimmed) return safe;
    const escapedQ = trimmed.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    try {
      return safe.replace(new RegExp(escapedQ, 'gi'), function (m) {
        return '<mark>' + m + '</mark>';
      });
    } catch (_e) {
      return safe;
    }
  }

  function cleanRipple(rp) {
    const raw = String(rp || '');
    const m = raw.match(/^(.+?)\s*--\[(.+?)\]-->\s*(.+)$/);
    if (!m) return { text: raw, rel: '' };
    return { text: m[1].trim() + ' → ' + m[3].trim(), rel: m[2].trim() };
  }

  function thesisHref(thesisRef) {
    const raw = String(thesisRef || '');
    if (!raw) return '';
    const sec = raw.split(':')[0];
    return sec ? ('../' + encodeURIComponent(sec) + '/index.html') : '';
  }

  function parseIsoMs(dStr) {
    const m = String(dStr || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return 0;
    return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  }

  function isBoilerplate(ev) {
    const t = String(ev.t || '');
    const s = String(ev.sum || '').trim();
    if ((ev.dl && ev.dl.length) || ev.bu) return false;
    if (!s || s.length < 30) return true;
    if (s.includes('巨潮法定披露')) return true;
    if (/SEC Form (?:8-K|6-K) \(\d{4}-\d{2}-\d{2}\)/.test(t) && s.length < 150) return true;
    if (t.includes('— 重大合同/订单') && s.length < 160) return true;
    return false;
  }

  function authorityLabel(ev) {
    const u = String(ev.u || '');
    const src = String(ev.src || '');
    const t = String(ev.t || '');
    if (u.includes('sec.gov') || t.includes('Form 8-K') || t.includes('Form 6-K') || t.includes('6-K') || t.includes('8-K')) {
      return { lbl: '法定披露 SEC', cls: 'is-legal' };
    }
    if (u.includes('cninfo.com.cn') || src.includes('巨潮') || t.includes('募集说明书') || t.includes('可转债')) {
      return { lbl: '法定披露 巨潮', cls: 'is-legal' };
    }
    const low = (src + ' ' + u).toLowerCase();
    if (['podcast', 'libsyn', 'youtube', 'cognitive revolution', '20vc', '101'].some(function (k) { return low.includes(k); })) {
      return { lbl: '播客/访谈', cls: 'is-talk' };
    }
    return { lbl: '官方/公告', cls: 'is-news' };
  }

  function eventScore(ev) {
    const hasDl = (ev.dl && ev.dl.length) ? 1 : 0;
    const hasBu = ev.bu ? 1 : 0;
    const sumTxt = String(ev.sum || '');
    const isBoiler = (sumTxt.includes('巨潮法定披露') || (sumTxt.includes('SEC Form') && sumTxt.length < 120)) ? 1 : 0;
    return [hasDl, hasBu, isBoiler ? 0 : 1, sumTxt.length, String(ev.d || '')];
  }

  function cmpScoreDesc(a, b) {
    const sa = eventScore(a);
    const sb = eventScore(b);
    for (let i = 0; i < 4; i++) {
      if (sa[i] !== sb[i]) return sb[i] - sa[i];
    }
    return sa[4] < sb[4] ? 1 : (sa[4] > sb[4] ? -1 : 0);
  }

  function primaryKey(ev) {
    if (ev.syms && ev.syms.length) return String(ev.syms[0]).toUpperCase();
    return String(ev.src || '').replace(/\s*\(.*?\)/g, '').trim().toLowerCase().slice(0, 24);
  }

  function buildClusters(events) {
    const sorted = events.slice().sort(function (a, b) {
      if (a.d !== b.d) return (a.d || '') < (b.d || '') ? 1 : -1;
      return (Number(b.sc || 0) - Number(a.sc || 0));
    });
    const raw = [];
    const threeDaysMs = 3 * 24 * 60 * 60 * 1000;

    sorted.forEach(function (ev) {
      const keySubj = primaryKey(ev);
      const keySub = String(ev.sub || 'other');
      const evMs = parseIsoMs(ev.d);
      let placed = false;
      if (keySubj) {
        for (let i = 0; i < raw.length; i++) {
          const cl = raw[i];
          if (cl.keySubj !== keySubj || cl.keySub !== keySub) continue;
          if (evMs && cl.latestMs && Math.abs(cl.latestMs - evMs) <= threeDaysMs) {
            cl.items.push(ev);
            if (evMs > cl.latestMs) {
              cl.latestMs = evMs;
              cl.latestDate = ev.d;
            }
            placed = true;
            break;
          }
        }
      }
      if (!placed) {
        raw.push({
          keySubj: keySubj,
          keySub: keySub,
          latestMs: evMs,
          latestDate: String(ev.d || ''),
          items: [ev],
        });
      }
    });

    const out = raw.map(function (cl, idx) {
      const itemsSorted = cl.items.slice().sort(cmpScoreDesc);
      const lead = itemsSorted[0];
      const related = itemsSorted.slice(1);
      const auth = authorityLabel(lead);
      const syms = [];
      itemsSorted.forEach(function (x) {
        (x.syms || []).forEach(function (s) {
          if (!syms.includes(s)) syms.push(s);
        });
      });
      const anyDirect = itemsSorted.some(function (x) { return x.hit === 'direct'; });
      const anyRipple = itemsSorted.some(function (x) { return x.hit === 'ripple'; });
      const anyMajor = itemsSorted.some(function (x) { return Number(x.band || 4) === 3 && x.hit === 'none'; });
      const anyBlog = itemsSorted.some(function (x) { return Boolean(x.bd); });
      const dVal = cl.latestDate || String(lead.d || '');
      return {
        cid: 'cl-' + lead.id + '-' + idx,
        date: dVal,
        mmdd: dVal.slice(5, 10),
        lead: lead,
        related: related,
        auth: auth,
        allSyms: syms,
        docCount: itemsSorted.length,
        isBoilerOnly: itemsSorted.every(isBoilerplate),
        isWatchlist: anyDirect || anyRipple,
        hitKind: anyDirect ? 'direct' : (anyRipple ? 'ripple' : (anyMajor ? 'major' : 'routine')),
        hasBlog: anyBlog,
        subTypes: itemsSorted.map(function (x) { return x.sub; }),
      };
    });

    out.sort(function (a, b) {
      if (a.date !== b.date) return a.date < b.date ? 1 : -1;
      return cmpScoreDesc(a.lead, b.lead);
    });
    return out;
  }

  function buildPromoteCmd(ev) {
    const sym = (ev.syms && ev.syms[0]) || ev.src || 'Catalyst';
    const dl = (ev.dl && ev.dl[0]) ? (' ' + ev.dl[0]) : '';
    const th = (ev.th && ev.th[0]) ? (' -> ' + ev.th[0]) : '';
    return '/c ' + (ev.u || '') + ' [Catalyst: ' + sym + dl + th + ']';
  }

  function matchesCluster(cl) {
    if (activeSym && !cl.allSyms.includes(activeSym)) return false;
    if (!activeSym) {
      if (scope === 'watchlist' && !cl.isWatchlist) return false;
      if (scope === 'major' && cl.hitKind !== 'major') return false;
    }
    if (activeSubtype !== 'all' && !cl.subTypes.includes(activeSubtype)) return false;
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      const hay = [
        cl.lead.t, cl.lead.sum, cl.lead.src, cl.lead.rp,
        cl.allSyms.join(' '), (cl.lead.dl || []).join(' '), (cl.lead.th || []).join(' '),
      ].concat(cl.related.map(function (r) { return (r.t || '') + ' ' + (r.sum || ''); })).join(' ').toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  }

  function matchesEventFlat(ev) {
    if (activeSym && !(ev.syms || []).includes(activeSym)) return false;
    if (!activeSym) {
      const isWl = ev.hit === 'direct' || ev.hit === 'ripple';
      if (scope === 'watchlist' && !isWl) return false;
      if (scope === 'major' && !(Number(ev.band || 4) === 3 && ev.hit === 'none')) return false;
    }
    if (activeSubtype !== 'all' && ev.sub !== activeSubtype) return false;
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      const hay = [
        ev.t, ev.sum, ev.src, ev.rp,
        (ev.syms || []).join(' '), (ev.dl || []).join(' '), (ev.th || []).join(' '),
      ].join(' ').toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  }

  function getVisibleEntries() {
    if (viewMode === 'timeline') {
      return allEvents
        .filter(function (ev) { return !isBoilerplate(ev) && matchesEventFlat(ev); })
        .sort(function (a, b) {
          if (a.d !== b.d) return (a.d || '') < (b.d || '') ? 1 : -1;
          return (Number(b.sc || 0) - Number(a.sc || 0));
        })
        .map(function (ev) {
          return {
            cid: 'ev-' + ev.id,
            date: ev.d,
            mmdd: ev.mmdd || (ev.d || '').slice(5, 10),
            lead: ev,
            related: [],
            auth: authorityLabel(ev),
            allSyms: ev.syms || [],
            docCount: 1,
            isBoilerOnly: false,
            isWatchlist: ev.hit === 'direct' || ev.hit === 'ripple',
            hitKind: ev.hit === 'direct' ? 'direct' : (ev.hit === 'ripple' ? 'ripple' : (Number(ev.band || 4) === 3 ? 'major' : 'routine')),
            hasBlog: Boolean(ev.bd),
          };
        });
    }
    return clusters.filter(function (cl) { return !cl.isBoilerOnly && matchesCluster(cl); });
  }

  function getBoilerEntries() {
    return clusters.filter(function (cl) {
      if (!cl.isBoilerOnly) return false;
      if (activeSym && !cl.allSyms.includes(activeSym)) return false;
      if (activeSubtype !== 'all' && !cl.subTypes.includes(activeSubtype)) return false;
      const q = searchQuery.trim().toLowerCase();
      if (q) {
        const hay = (cl.lead.t + ' ' + cl.lead.sum + ' ' + cl.allSyms.join(' ')).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function updateScopeCounts() {
    const sigs = clusters.filter(function (c) { return !c.isBoilerOnly; });
    const wlCnt = sigs.filter(function (c) { return c.isWatchlist; }).length;
    const mjCnt = sigs.filter(function (c) { return c.hitKind === 'major'; }).length;
    scopeBtns.forEach(function (btn) {
      const sc = btn.getAttribute('data-scope');
      if (sc === 'watchlist') btn.textContent = '自选与关联 (' + wlCnt + ')';
      if (sc === 'major') btn.textContent = '非自选大单 (' + mjCnt + ')';
      if (sc === 'all') btn.textContent = '全部实质 (' + sigs.length + ')';
    });
  }

  function renderTickers() {
    if (!tickerBar) return;
    const enriched = focusList.map(function (f) {
      const cnt = clusters.filter(function (cl) {
        return !cl.isBoilerOnly && cl.allSyms.includes(f.sym);
      }).length;
      return Object.assign({}, f, { clusterCount: cnt });
    }).sort(function (a, b) {
      if (Boolean(a.lit) !== Boolean(b.lit)) return a.lit ? -1 : 1;
      if (b.clusterCount !== a.clusterCount) return b.clusterCount - a.clusterCount;
      return a.sym.localeCompare(b.sym);
    });

    const activeFocus = enriched.filter(function (f) { return f.lit || f.clusterCount > 0 || f.sym === activeSym; });
    const quietFocus = enriched.filter(function (f) { return !f.lit && f.clusterCount === 0 && f.sym !== activeSym; });

    const parts = ['<span class="cb-t-label">自选</span>'];
    activeFocus.forEach(function (f) {
      const cls = (f.lit ? ' is-lit' : '') + (activeSym === f.sym ? ' is-active' : '');
      const dot = f.lit ? '● ' : '';
      const label = f.name ? (f.sym + ' ' + f.name) : f.sym;
      parts.push(
        '<button type="button" class="cb-pill' + cls + '" data-sym="' + esc(f.sym) + '">' +
        dot + esc(label) + (f.clusterCount ? (' (' + f.clusterCount + ')') : '') +
        '</button>'
      );
    });

    if (showQuiet) {
      quietFocus.forEach(function (f) {
        const label = f.name ? (f.sym + ' ' + f.name) : f.sym;
        parts.push(
          '<button type="button" class="cb-pill is-quiet' + (activeSym === f.sym ? ' is-active' : '') + '" data-sym="' + esc(f.sym) + '">' +
          esc(label) + '</button>'
        );
      });
    }

    if (quietFocus.length) {
      parts.push(
        '<button type="button" class="cb-more-btn" id="cat-toggle-quiet">' +
        (showQuiet ? '收起静默标的' : ('静默 (' + quietFocus.length + ') ▾')) +
        '</button>'
      );
    }

    if (activeSym) {
      const fMeta = focusBySym.get(activeSym);
      if (fMeta && fMeta.entity_url) {
        parts.push('<a class="cb-ent-link" href="' + esc(fMeta.entity_url) + '">' + esc(activeSym) + ' 档案 ↗</a>');
      }
      parts.push('<button type="button" class="cb-pill" data-sym="">清除 (' + esc(activeSym) + ') ×</button>');
    }

    tickerBar.innerHTML = parts.join('');
    tickerBar.querySelectorAll('[data-sym]').forEach(function (b) {
      b.addEventListener('click', function () {
        const sym = b.getAttribute('data-sym') || '';
        activeSym = (!sym || activeSym === sym) ? '' : sym;
        selectedId = '';
        selectedBlogEvId = '';
        renderTickers();
        renderLeft();
        renderRight();
      });
    });
    const qBtn = document.getElementById('cat-toggle-quiet');
    if (qBtn) {
      qBtn.addEventListener('click', function () {
        showQuiet = !showQuiet;
        renderTickers();
      });
    }
  }

  function renderLeft() {
    if (!clusterListEl) return;
    const mainRows = getVisibleEntries();
    const boilerRows = getBoilerEntries();
    const allSelectable = mainRows.concat(boilerRows);
    if (!selectedId || !allSelectable.some(function (r) { return r.cid === selectedId; })) {
      selectedId = mainRows[0] ? mainRows[0].cid : (boilerRows[0] ? boilerRows[0].cid : '');
      selectedBlogEvId = '';
    }

    const multiInView = mainRows.filter(function (c) { return c.docCount > 1; }).length;
    if (statsEl) {
      const modeLbl = viewMode === 'timeline' ? '时间流 ' : '实质事件簇 ';
      const multiTxt = (viewMode === 'cluster' && multiInView > 0) ? ('（' + multiInView + ' 簇折叠多份原件）') : '';
      statsEl.textContent = modeLbl + mainRows.length + multiTxt + ' · 空壳底账 ' + boilerRows.length +
        (activeSym ? (' · 聚焦 ' + activeSym) : '');
    }

    if (!mainRows.length) {
      clusterListEl.innerHTML = '<div class="cb-empty">当前筛选条件下无实质事件。可切换范围或清除搜索词。</div>';
    } else {
      let lastDate = '';
      clusterListEl.innerHTML = mainRows.map(function (cl) {
        const lead = cl.lead;
        const sep = cl.date !== lastDate ? ('<div class="cb-date-sep">' + esc(cl.date) + '</div>') : '';
        lastDate = cl.date;
        const rp = cleanRipple(lead.rp);
        let kindBadge = '';
        if (cl.hitKind === 'direct') {
          kindBadge = '<span class="cb-kind-direct">自选 · ' + esc(cl.allSyms.slice(0, 2).join(', ')) + '</span>';
        } else if (cl.hitKind === 'ripple') {
          kindBadge = '<span class="cb-kind-ripple">上下游 · ' + esc(rp.text || cl.allSyms.join(', ')) + '</span>';
        } else {
          kindBadge = '<span>' + esc(cl.hitKind === 'major' ? '非自选大单' : '实质披露') + '</span>';
        }
        const docBadge = cl.docCount > 1 ? ('<span class="cb-doc-badge">' + cl.docCount + ' 份原件</span>') : '';
        const blogDot = cl.hasBlog ? '<span class="cb-blog-badge">导读</span>' : '';
        const dlMini = (lead.dl && lead.dl.length) ? ('<span class="cb-delta-mini">' + esc(lead.dl[0]) + '</span>') : '';

        return sep +
          '<div class="cb-item' + (cl.cid === selectedId ? ' is-selected' : '') + '" data-cid="' + esc(cl.cid) + '">' +
          '<div class="cb-item-meta">' +
          '<span class="cb-item-left-meta">' + kindBadge + '<span>' + esc(lead.subLbl) + '</span></span>' +
          '<span class="cb-item-badges">' + blogDot + docBadge + '</span>' +
          '</div>' +
          '<div class="cb-item-title">' + highlight(lead.t, searchQuery) + dlMini + '</div>' +
          '</div>';
      }).join('');

      clusterListEl.querySelectorAll('[data-cid]').forEach(function (el) {
        el.addEventListener('click', function () {
          selectedId = el.getAttribute('data-cid') || '';
          selectedBlogEvId = '';
          renderLeft();
          renderRight();
        });
      });
    }

    if (boilerSumEl && boilerListEl) {
      boilerSumEl.textContent = '展开空壳法定底账（无提炼摘要，共 ' + boilerRows.length + ' 条）▾';
      if (!boilerRows.length) {
        boilerListEl.innerHTML = '<div class="cb-boiler-empty">无空壳底账</div>';
      } else {
        boilerListEl.innerHTML = boilerRows.map(function (cl) {
          return '<div class="cb-boiler-row' + (cl.cid === selectedId ? ' is-selected' : '') + '" data-bcid="' + esc(cl.cid) + '">' +
            '<span>' + esc(cl.mmdd) + ' · ' + esc(cl.lead.t) + '</span><span>→</span></div>';
        }).join('');
        boilerListEl.querySelectorAll('[data-bcid]').forEach(function (el) {
          el.addEventListener('click', function () {
            selectedId = el.getAttribute('data-bcid') || '';
            selectedBlogEvId = '';
            renderLeft();
            renderRight();
          });
        });
      }
    }
  }

  function rewriteRelativeAssetUrls(container, bdUrl) {
    if (!container || !bdUrl) return;
    const baseMatch = String(bdUrl).match(/^(.*\/)data\/b\/[^/]+$/);
    if (!baseMatch) return;
    const sectorBase = baseMatch[1];
    container.querySelectorAll('img[src]').forEach(function (img) {
      const src = img.getAttribute('src') || '';
      if (!src || /^(https?:|data:|\/|\.\.\/)/i.test(src)) return;
      img.setAttribute('src', sectorBase + src.replace(/^\.\//, ''));
    });
    container.querySelectorAll('a[href]').forEach(function (a) {
      const href = a.getAttribute('href') || '';
      if (!href || /^(https?:|mailto:|#|\/|\.\.\/)/i.test(href)) return;
      a.setAttribute('href', sectorBase + href.replace(/^\.\//, ''));
    });
  }

  function renderInlineBlog(targetEv, seq) {
    const slot = document.getElementById('cat-inline-blog');
    if (!slot || !targetEv || !targetEv.bd) return;
    const bdUrl = targetEv.bd;

    const mountHtml = function (data) {
      if (seq !== renderSeq) return;
      const bodyEl = document.getElementById('cat-inline-blog-body');
      if (!bodyEl) return;
      const cleanBody = String((data && data.body) || '')
        .replace(/已针对你的批注（[^）]*）完成\s*/g, '本篇完成 ');
      if (!cleanBody.trim()) {
        bodyEl.innerHTML = '<div class="cb-blog-state">导读正文为空。</div>';
        return;
      }
      let html = '';
      if (typeof window.renderBlogBodyWithAuditDrawer === 'function') {
        html = window.renderBlogBodyWithAuditDrawer(cleanBody, {
          isBlog: true,
          originUrl: targetEv.u || '',
        });
      } else if (typeof window.renderMdSnippet === 'function') {
        html = window.renderMdSnippet(cleanBody, { isBlog: true });
      } else {
        html = '<pre class="cb-blog-fallback">' + esc(cleanBody) + '</pre>';
      }
      bodyEl.innerHTML = html;
      rewriteRelativeAssetUrls(bodyEl, bdUrl);
    };

    if (blogCache.has(bdUrl)) {
      mountHtml(blogCache.get(bdUrl));
      return;
    }

    fetch(bdUrl)
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then(function (data) {
        blogCache.set(bdUrl, data);
        mountHtml(data);
      })
      .catch(function (err) {
        if (seq !== renderSeq) return;
        const bodyEl = document.getElementById('cat-inline-blog-body');
        if (bodyEl) {
          bodyEl.innerHTML = '<div class="cb-blog-state">无法就地加载导读（' + esc(err && err.message || 'error') + '）' +
            (targetEv.bu ? (' · <a href="' + esc(targetEv.bu) + '">前往赛道页阅读 ↗</a>') : '') +
            '</div>';
        }
      });
  }

  function renderRight() {
    if (!detailPane) return;
    renderSeq += 1;
    const mySeq = renderSeq;

    const allPool = getVisibleEntries().concat(getBoilerEntries());
    const cl = allPool.find(function (c) { return c.cid === selectedId; });
    if (!cl) {
      detailPane.innerHTML = '<div class="cb-empty">选择左侧事件簇查看摘要、同事件关联原件与工作台因果导读。</div>';
      return;
    }

    const lead = cl.lead;
    const allItems = [lead].concat(cl.related || []);
    let targetBlogEv = null;
    if (selectedBlogEvId) {
      targetBlogEv = allItems.find(function (x) { return x.id === selectedBlogEvId && x.bd; }) || null;
    }
    if (!targetBlogEv) {
      targetBlogEv = allItems.find(function (x) { return Boolean(x.bd); }) || null;
    }

    const rp = cleanRipple(lead.rp);
    const deltasHtml = (lead.dl && lead.dl.length)
      ? ('<div class="cb-d-deltas">' + lead.dl.map(function (d) {
        return '<span class="cb-d-delta">' + highlight(d, searchQuery) + '</span>';
      }).join('') + '</div>')
      : '';

    const symLinksHtml = cl.allSyms.length
      ? cl.allSyms.map(function (s) {
        const meta = focusBySym.get(s);
        if (meta && meta.entity_url) {
          return '<a href="' + esc(meta.entity_url) + '">' + esc(s) + ' ↗</a>';
        }
        return esc(s);
      }).join(' · ')
      : '非自选池';

    const thLinksHtml = (lead.th && lead.th.length)
      ? lead.th.map(function (tr) {
        const href = thesisHref(tr);
        return href ? ('<a href="' + esc(href) + '">' + esc(tr) + '</a>') : esc(tr);
      }).join(' · ')
      : '—';

    const actions = [];
    if (lead.u) {
      actions.push('<a class="cb-btn is-primary" href="' + esc(lead.u) + '" target="_blank" rel="noopener">打开主原件 ↗</a>');
    }
    if (!targetBlogEv && lead.u) {
      actions.push(
        '<button type="button" class="cb-btn cat-promote-btn" data-promote-cmd="' +
        esc(buildPromoteCmd(lead)) + '">复制 /c 生成因果导读</button>'
      );
    }

    const compHtml = (cl.related && cl.related.length)
      ? ('<div class="cb-comp-sec">' +
        '<div class="cb-comp-head">同事件关联原件（已折叠进本簇，共 ' + cl.related.length + ' 份）</div>' +
        '<ul class="cb-comp-list">' +
        cl.related.map(function (r) {
          const rAct = r.bd
            ? (' <button type="button" class="cb-comp-blog-btn" data-blog-ev="' + esc(r.id) + '">' +
              (targetBlogEv && targetBlogEv.id === r.id ? '正在阅读' : '展开导读') + '</button>')
            : '';
          const linkTarget = r.u || r.bu || '#';
          return '<li class="cb-comp-row">' +
            '<span class="cb-comp-date">' + esc(r.mmdd) + '</span>' +
            '<a href="' + esc(linkTarget) + '" target="_blank" rel="noopener">' + highlight(r.t, searchQuery) + ' ↗</a>' +
            rAct +
            '</li>';
        }).join('') +
        '</ul></div>')
      : '';

    const inlineBlogHtml = targetBlogEv
      ? ('<section class="cb-inline-blog-sec" id="cat-inline-blog">' +
        '<div class="cb-inline-blog-head">' +
        '<span class="cb-inline-blog-label">工作台因果导读</span>' +
        (targetBlogEv.id !== lead.id ? ('<span class="cb-inline-blog-src">' + esc(targetBlogEv.t.slice(0, 48)) + '</span>') : '') +
        (targetBlogEv.bu ? ('<a class="cb-inline-blog-pop" href="' + esc(targetBlogEv.bu) + '">独立赛道页 ↗</a>') : '') +
        '</div>' +
        '<div class="cb-inline-blog-body" id="cat-inline-blog-body"><div class="cb-blog-state">正在加载因果导读…</div></div>' +
        '</section>')
      : '';

    const citeLinks = [];
    if (lead.u) citeLinks.push('<a href="' + esc(lead.u) + '" target="_blank" rel="noopener">[主原件 ↗]</a>');

    detailPane.innerHTML =
      '<div class="cb-d-meta">' +
      '<span class="cb-auth ' + cl.auth.cls + '">' + esc(cl.auth.lbl) + '</span>' +
      '<span>' + esc(cl.date) + '</span><span>·</span><span>' + esc(lead.subLbl) + '</span>' +
      '<span>·</span><span>' + esc(lead.src || '') + '</span>' +
      '</div>' +
      deltasHtml +
      '<h2 class="cb-d-title">' + highlight(lead.t, searchQuery) + '</h2>' +
      '<p class="cb-d-summary">' + highlight(lead.sum || '（暂无提炼摘要，请直接打开原件查看）', searchQuery) +
      (citeLinks.length ? (' <span class="cb-cite">' + citeLinks.join(' ') + '</span>') : '') +
      '</p>' +
      (actions.length ? ('<div class="cb-actions">' + actions.join('') + '</div>') : '') +
      '<div class="cb-kv">' +
      '<div class="cb-k">关联标的</div><div>' + symLinksHtml + '</div>' +
      (rp.text ? ('<div class="cb-k">传导关系</div><div>' + esc(rp.text) + (rp.rel ? ('（' + esc(rp.rel) + '）') : '') + '</div>') : '') +
      '<div class="cb-k">关联 Thesis</div><div>' + thLinksHtml + '</div>' +
      '</div>' +
      compHtml +
      inlineBlogHtml;

    detailPane.querySelectorAll('.cb-comp-blog-btn[data-blog-ev]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectedBlogEvId = btn.getAttribute('data-blog-ev') || '';
        renderRight();
      });
    });

    if (targetBlogEv) {
      renderInlineBlog(targetBlogEv, mySeq);
    }
  }

  function rebuildAndRender() {
    clusters = buildClusters(allEvents);
    updateScopeCounts();
    renderTickers();
    renderLeft();
    renderRight();
  }

  scopeBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      scope = btn.getAttribute('data-scope') || 'watchlist';
      if (scope === 'all') {
        activeSym = '';
      }
      selectedId = '';
      selectedBlogEvId = '';
      scopeBtns.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      renderTickers();
      renderLeft();
      renderRight();
    });
  });

  modeBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      viewMode = btn.getAttribute('data-view') || 'cluster';
      selectedId = '';
      selectedBlogEvId = '';
      modeBtns.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      renderLeft();
      renderRight();
    });
  });

  if (subtypeSelect) {
    subtypeSelect.addEventListener('change', function () {
      activeSubtype = subtypeSelect.value || 'all';
      selectedId = '';
      selectedBlogEvId = '';
      renderLeft();
      renderRight();
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      searchQuery = String(searchInput.value || '');
      renderLeft();
      renderRight();
    });
  }

  if (quarterSelect) {
    quarterSelect.addEventListener('change', function () {
      const qVal = quarterSelect.value || 'recent';
      if (loadedQuarters.has(qVal)) {
        renderLeft();
        renderRight();
        return;
      }
      fetch('data/archive-' + encodeURIComponent(qVal) + '.json')
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (qData) {
          if (qData && Array.isArray(qData.events)) {
            const existingIds = new Set(allEvents.map(function (x) { return x.id; }));
            qData.events.forEach(function (ev) {
              if (!existingIds.has(ev.id)) {
                allEvents.push(ev);
                existingIds.add(ev.id);
              }
            });
            loadedQuarters.add(qVal);
            rebuildAndRender();
          }
        })
        .catch(function () {});
    });
  }

  document.addEventListener('click', function (e) {
    const btn = e.target && e.target.closest('.cat-promote-btn');
    if (!btn) return;
    const cmd = btn.getAttribute('data-promote-cmd') || '';
    if (!cmd) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(cmd).then(function () {
        const prev = btn.textContent;
        btn.textContent = '已复制 /c 命令';
        window.setTimeout(function () { btn.textContent = prev; }, 1600);
      }).catch(function () {});
    }
  });

  document.addEventListener('keydown', function (e) {
    const tag = ((e.target && e.target.tagName) || '').toUpperCase();
    if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
    const rows = getVisibleEntries();
    if (!rows.length) return;
    const idx = rows.findIndex(function (r) { return r.cid === selectedId; });
    if (e.key === 'j' || e.key === 'J' || e.key === 'ArrowDown') {
      e.preventDefault();
      const next = rows[(idx + 1) % rows.length];
      selectedId = next.cid;
      selectedBlogEvId = '';
      renderLeft();
      renderRight();
      const activeEl = clusterListEl && clusterListEl.querySelector('.cb-item.is-selected');
      if (activeEl && activeEl.scrollIntoView) activeEl.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'k' || e.key === 'K' || e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = rows[(idx - 1 + rows.length) % rows.length];
      selectedId = prev.cid;
      selectedBlogEvId = '';
      renderLeft();
      renderRight();
      const activeEl = clusterListEl && clusterListEl.querySelector('.cb-item.is-selected');
      if (activeEl && activeEl.scrollIntoView) activeEl.scrollIntoView({ block: 'nearest' });
    }
  });

  // Honor URL hash #sym=BE (or query ?sym=BE) from Portal #focus-radar
  const hashMatch = (window.location.hash || '').match(/sym=([^&]+)/) ||
    (window.location.search || '').match(/[?&]sym=([^&]+)/);
  if (hashMatch && hashMatch[1]) {
    activeSym = decodeURIComponent(hashMatch[1]).toUpperCase();
  }

  clusters = buildClusters(allEvents);
  if (activeSym) {
    const hasMain = clusters.some(function (cl) {
      return !cl.isBoilerOnly && cl.allSyms.includes(activeSym);
    });
    if (!hasMain) {
      scope = 'all';
      scopeBtns.forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-scope') === 'all');
      });
    }
  }

  updateScopeCounts();
  renderTickers();
  renderLeft();
  renderRight();
})();
