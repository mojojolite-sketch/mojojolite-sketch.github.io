/* catalysts-app.js — Client controller for /catalysts/index.html Watchlist Matrix & Uncapped Ledger */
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
  const loadedQuarters = new Set(['recent']);

  let activeSymbol = '';
  let activeScope = 'core';
  let activeSubtype = 'all';
  let searchQuery = '';

  const tbody = document.getElementById('cat-ledger-tbody');
  const countReadout = document.getElementById('cat-filtered-count');
  const cards = Array.from(document.querySelectorAll('.cat-focus-card[data-focus-sym]'));
  const scopePills = Array.from(document.querySelectorAll('.cat-filter-pill[data-scope]'));
  const subtypePills = Array.from(document.querySelectorAll('.cat-filter-pill[data-subtype]'));
  const searchInput = document.getElementById('cat-search-q');
  const quarterSelect = document.getElementById('cat-quarter-select');

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function thesisHref(thesisRef) {
    const raw = String(thesisRef || '');
    if (!raw) return '';
    const sec = raw.split(':')[0];
    return sec ? ('../' + encodeURIComponent(sec) + '/index.html') : '';
  }

  function buildPromoteCmd(ev) {
    const sym = (ev.syms && ev.syms[0]) || ev.src || 'Catalyst';
    const dl = (ev.dl && ev.dl[0]) ? (' ' + ev.dl[0]) : '';
    const th = (ev.th && ev.th[0]) ? (' -> ' + ev.th[0]) : '';
    return '/c ' + (ev.u || '') + ' [Catalyst: ' + sym + dl + th + ']';
  }

  function sortEventsBandFirst(arr) {
    arr.sort(function (a, b) {
      const ba = Number(a.band || 4);
      const bb = Number(b.band || 4);
      if (ba !== bb) return ba - bb;
      if (a.d !== b.d) return a.d < b.d ? 1 : -1;
      return (b.sc || 0) - (a.sc || 0);
    });
  }
  sortEventsBandFirst(allEvents);

  function matchesEvent(ev) {
    if (activeSymbol) {
      const syms = Array.isArray(ev.syms) ? ev.syms : [];
      if (!syms.includes(activeSymbol)) return false;
    } else {
      if (activeScope === 'core' && Number(ev.band || 4) > 3) return false;
      if (activeScope === 'direct' && ev.hit !== 'direct') return false;
      if (activeScope === 'ripple' && ev.hit !== 'ripple') return false;
      if (activeScope === 'band3' && ev.band !== 3) return false;
      if (activeScope === 'band4' && ev.band !== 4) return false;
    }

    if (activeSubtype !== 'all' && ev.sub !== activeSubtype) return false;

    if (searchQuery) {
      const hay = (
        (ev.t || '') + ' ' +
        (ev.sum || '') + ' ' +
        (ev.src || '') + ' ' +
        (ev.rp || '') + ' ' +
        (ev.syms || []).join(' ') + ' ' +
        (ev.dl || []).join(' ') + ' ' +
        (ev.th || []).join(' ')
      ).toLowerCase();
      if (!hay.includes(searchQuery)) return false;
    }
    return true;
  }

  function renderTable() {
    if (!tbody) return;
    const filtered = allEvents.filter(matchesEvent);
    if (countReadout) {
      countReadout.textContent = filtered.length + ' 条' + (activeSymbol ? (' · 聚焦 ' + activeSymbol) : '');
    }
    if (!filtered.length) {
      tbody.innerHTML = '<tr><td colspan="5" class="cat-empty-row">当前筛选条件下暂无披露记录。</td></tr>';
      return;
    }

    const rowsHtml = filtered.map(function (ev) {
      let subjHtml = '';
      if (ev.hit === 'direct') {
        subjHtml = '<div class="cat-subj-direct">● ' + esc((ev.syms || []).join(', ')) + '</div>' +
          '<div class="cat-subj-src">' + esc(ev.src) + ' · ' + esc(ev.subLbl) + '</div>';
      } else if (ev.hit === 'ripple') {
        subjHtml = '<div class="cat-subj-ripple">⇢ ' + esc(ev.rp || (ev.syms || []).join(', ')) + '</div>' +
          '<div class="cat-subj-src">' + esc(ev.subLbl) + '</div>';
      } else {
        subjHtml = '<div class="cat-subj-src">' + esc(ev.src) + '</div>' +
          '<div class="cat-subj-src">Band ' + esc(ev.band) + ' · ' + esc(ev.subLbl) + '</div>';
      }

      const sumHtml = ev.sum ? ('<div class="cat-ev-sub">' + esc(ev.sum) + '</div>') : '';
      const dlText = (ev.dl && ev.dl.length) ? esc(ev.dl.join(' · ')) : '<span class="muted">—</span>';
      const th0 = (ev.th && ev.th[0]) || '';
      const thUrl = thesisHref(th0);
      const thHtml = th0
        ? (thUrl ? ('<a class="cat-delta-th" href="' + esc(thUrl) + '">' + esc(th0) + '</a>') : ('<span class="cat-delta-th">' + esc(th0) + '</span>'))
        : '';

      const actParts = [];
      if (ev.u) {
        actParts.push('<a href="' + esc(ev.u) + '" target="_blank" rel="noopener">原件 ↗</a>');
      }
      if (ev.bu) {
        const bHref = ev.bu.startsWith('../') ? ev.bu : ('../' + ev.bu);
        actParts.push('<a href="' + esc(bHref) + '">因果导读</a>');
      } else if (ev.u) {
        actParts.push(
          '<button type="button" class="cat-promote-btn" data-promote-cmd="' +
          esc(buildPromoteCmd(ev)) + '">生成因果导读</button>'
        );
      }

      return (
        '<tr>' +
        '<td class="col-cat-date" data-label="日期">' + esc(ev.mmdd || ev.d) + '</td>' +
        '<td class="col-cat-subj" data-label="标的">' + subjHtml + '</td>' +
        '<td class="col-cat-ev" data-label="事件"><div class="cat-ev-title">' + esc(ev.t) + '</div>' + sumHtml + '</td>' +
        '<td class="col-cat-delta" data-label="量化">' + '<span class="cat-delta-val">' + dlText + '</span>' + thHtml + '</td>' +
        '<td class="col-cat-act" data-label="出处">' + actParts.join(' · ') + '</td>' +
        '</tr>'
      );
    });

    tbody.innerHTML = rowsHtml.join('');
  }

  function syncCardSelection() {
    cards.forEach(function (btn) {
      const sym = btn.getAttribute('data-focus-sym') || '';
      const sel = sym === activeSymbol;
      btn.classList.toggle('is-selected', sel);
      btn.setAttribute('aria-pressed', sel ? 'true' : 'false');
    });
  }

  cards.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      if (e.target && e.target.closest('a')) return;
      const sym = btn.getAttribute('data-focus-sym') || '';
      activeSymbol = (activeSymbol === sym) ? '' : sym;
      syncCardSelection();
      renderTable();
    });
  });

  scopePills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      activeScope = pill.getAttribute('data-scope') || 'core';
      if (activeScope === 'all' || activeScope === 'core') {
        activeSymbol = '';
        syncCardSelection();
      }
      scopePills.forEach(function (p) { p.classList.toggle('is-active', p === pill); });
      renderTable();
    });
  });

  subtypePills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      activeSubtype = pill.getAttribute('data-subtype') || 'all';
      subtypePills.forEach(function (p) { p.classList.toggle('is-active', p === pill); });
      renderTable();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      searchQuery = String(searchInput.value || '').trim().toLowerCase();
      renderTable();
    });
  }

  if (quarterSelect) {
    quarterSelect.addEventListener('change', function () {
      const qVal = quarterSelect.value || 'recent';
      if (loadedQuarters.has(qVal)) {
        renderTable();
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
            sortEventsBandFirst(allEvents);
            loadedQuarters.add(qVal);
            renderTable();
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
        btn.textContent = '已复制 /c';
        window.setTimeout(function () { btn.textContent = prev; }, 1600);
      }).catch(function () {});
    }
  });

  // Honor URL hash ?sym=BE or #sym=BE from #focus-radar "在矩阵中打开"
  const hashMatch = (window.location.hash || '').match(/sym=([^&]+)/);
  if (hashMatch && hashMatch[1]) {
    activeSymbol = decodeURIComponent(hashMatch[1]);
    syncCardSelection();
  }

  renderTable();
})();
