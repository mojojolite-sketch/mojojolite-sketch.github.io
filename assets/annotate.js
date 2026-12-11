/* ResearchWorkbench private highlight annotations (desktop only).
 * Dual mode: Node CommonJS exports pure helpers for tests; browser attaches window.RWAnnotate and auto-mounts.
 * Activation: localStorage 'rw-annot-mode' = 'github' (needs 'rw-annot-token') | 'local'. Visitors see nothing.
 * Setup panel: Alt+Shift+A or ?annotate=setup. Storage contract: code/annotation_schema.json.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  } else {
    root.RWAnnotate = api;
    if (typeof document !== 'undefined') {
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => api.autoMount());
      else api.autoMount();
    }
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const CTX = 32;
  const DEFAULT_REPO = 'mojojolite-sketch/research-annotations';
  const LS = {
    mode: 'rw-annot-mode',
    token: 'rw-annot-token',
    repo: 'rw-annot-repo',
    hidden: 'rw-annot-hidden',
    collapsed: 'rw-annot-collapsed',
    localDoc: 'rw-annot-local:',
    ghDoc: 'rw-annot-gh:',
    pending: 'rw-annot-pending',
  };

  // ---------- Pure helpers (tested in Node) ----------

  function trimOffsets(text, start, end) {
    let s = Math.max(0, start);
    let e = Math.min(text.length, end);
    while (s < e && /\s/.test(text[s])) s += 1;
    while (e > s && /\s/.test(text[e - 1])) e -= 1;
    return e > s ? { start: s, end: e } : null;
  }

  function buildSelector(text, start, end, ctx = CTX) {
    return {
      exact: text.slice(start, end),
      prefix: text.slice(Math.max(0, start - ctx), start),
      suffix: text.slice(end, end + ctx),
    };
  }

  function commonSuffixLen(a, b) {
    let n = 0;
    while (n < a.length && n < b.length && a[a.length - 1 - n] === b[b.length - 1 - n]) n += 1;
    return n;
  }

  function commonPrefixLen(a, b) {
    let n = 0;
    while (n < a.length && n < b.length && a[n] === b[n]) n += 1;
    return n;
  }

  /** Locate a TextQuoteSelector in text; returns {start, end, score} or null when orphaned. */
  function resolveSelector(sel, text) {
    if (!sel || !sel.exact) return null;
    let best = null;
    let idx = text.indexOf(sel.exact);
    while (idx !== -1) {
      const before = text.slice(Math.max(0, idx - CTX), idx);
      const after = text.slice(idx + sel.exact.length, idx + sel.exact.length + CTX);
      const score = commonSuffixLen(sel.prefix || '', before) + commonPrefixLen(sel.suffix || '', after);
      if (!best || score > best.score) best = { start: idx, end: idx + sel.exact.length, score };
      idx = text.indexOf(sel.exact, idx + 1);
    }
    return best;
  }

  function safeDecode(s) {
    try { return decodeURIComponent(s); } catch (_e) { return s; }
  }

  /** Page key from URL path relative to site root: '' -> 'portal', 'daily/2026-12-04.html' -> 'daily/2026-12-04'. */
  function pageKeyFromPath(pathname) {
    let p = safeDecode(String(pathname || '')).replace(/^\/+/, '');
    p = p.replace(/index\.html$/, '').replace(/\.html$/, '').replace(/\/+$/, '');
    return p || 'portal';
  }

  /** Reader scope from hash (#blog= / #entity=), null if hash is not a reader route. */
  function readerScopeFromHash(pageKey, hash) {
    const m = /^#(blog|entity)=(.+)$/.exec(String(hash || ''));
    if (!m) return null;
    return `${pageKey}#${m[1]}=${safeDecode(m[2])}`;
  }

  function mergeAnnotations(a, b) {
    const byId = new Map();
    for (const x of [...(a || []), ...(b || [])]) {
      if (!x || !x.id) continue;
      const cur = byId.get(x.id);
      if (!cur || String(x.updated_at || '') > String(cur.updated_at || '')) byId.set(x.id, x);
    }
    return [...byId.values()].sort((p, q) => String(p.created_at || '').localeCompare(String(q.created_at || '')));
  }

  function hexOf(buf) {
    return [...new Uint8Array(buf)].map(x => x.toString(16).padStart(2, '0')).join('');
  }

  async function notePathForScope(scopeKey) {
    const digest = await globalThis.crypto.subtle.digest('SHA-1', new TextEncoder().encode(scopeKey));
    return `notes/${hexOf(digest).slice(0, 16)}.json`;
  }

  function newId() {
    return 'a_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  function b64EncodeUtf8(s) {
    const bytes = new TextEncoder().encode(s);
    let bin = '';
    for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(bin);
  }

  function b64DecodeUtf8(b64) {
    const bin = atob(String(b64 || '').replace(/\s+/g, ''));
    return new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0)));
  }

  // ---------- Storage adapters ----------

  function lsGet(k, fallback) {
    try { const v = localStorage.getItem(k); return v === null ? fallback : v; } catch (_e) { return fallback; }
  }
  function lsSet(k, v) {
    try { if (v === null || v === undefined) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (_e) { /* quota */ }
  }
  function lsJson(k, fallback) {
    try { return JSON.parse(lsGet(k, '')) || fallback; } catch (_e) { return fallback; }
  }

  function emptyDoc(scopeKey) {
    return { schema: 1, scopeKey, url: '', title: '', annotations: [] };
  }

  class LocalAdapter {
    constructor() { this.kind = 'local'; this.prefix = LS.localDoc; }
    cacheKey(scopeKey) { return this.prefix + scopeKey; }
    cached(scopeKey) { return lsJson(this.cacheKey(scopeKey), emptyDoc(scopeKey)); }
    async load(scopeKey) { return this.cached(scopeKey); }
    async save(scopeKey, doc) { lsSet(this.cacheKey(scopeKey), JSON.stringify(doc)); return 'synced'; }
  }

  function annotationsDigest(list) {
    const clean = [...(list || [])].filter(Boolean).sort((p, q) => String(p.id || '').localeCompare(String(q.id || '')));
    return JSON.stringify(clean);
  }

  class GitHubAdapter extends LocalAdapter {
    constructor(repo, token, fetchImpl) {
      super();
      this.kind = 'github';
      this.prefix = LS.ghDoc;
      this.repo = repo;
      this.token = token;
      this.fetch = fetchImpl || ((...args) => fetch(...args));
      this.lastError = '';
    }
    headers() {
      return { Authorization: `Bearer ${this.token}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' };
    }
    async remoteGet(path) {
      let r;
      try {
        r = await this.fetch(`https://api.github.com/repos/${this.repo}/contents/${path}?ref=main&t=${Date.now()}`, { headers: this.headers(), cache: 'no-store' });
      } catch (e) {
        this.lastError = String((e && e.message) || e || 'network');
        throw e;
      }
      if (r.status === 404) return { doc: null, sha: null };
      if (!r.ok) {
        const msg = 'GET ' + r.status;
        this.lastError = msg;
        throw new Error(msg);
      }
      const j = await r.json();
      return { doc: JSON.parse(b64DecodeUtf8(j.content)), sha: j.sha };
    }
    async load(scopeKey) {
      const path = await notePathForScope(scopeKey);
      const local = this.cached(scopeKey);
      const { doc: remote } = await this.remoteGet(path);
      const merged = {
        ...emptyDoc(scopeKey),
        ...(remote || {}),
        ...local,
        url: (local && local.url) || (remote && remote.url) || '',
        title: (local && local.title) || (remote && remote.title) || '',
        annotations: mergeAnnotations(remote && remote.annotations, local.annotations),
      };
      if (annotationsDigest(merged.annotations) !== annotationsDigest(remote && remote.annotations)) {
        await this.save(scopeKey, merged);
        return this.cached(scopeKey);
      }
      const pending = new Set(lsJson(LS.pending, []));
      if (pending.delete(scopeKey)) lsSet(LS.pending, JSON.stringify([...pending]));
      this.lastError = '';
      lsSet(this.cacheKey(scopeKey), JSON.stringify(merged));
      return merged;
    }
    async save(scopeKey, doc) {
      lsSet(this.cacheKey(scopeKey), JSON.stringify(doc));
      const pending = new Set(lsJson(LS.pending, []));
      pending.add(scopeKey);
      lsSet(LS.pending, JSON.stringify([...pending]));
      const path = await notePathForScope(scopeKey);
      for (let attempt = 0; attempt < 3; attempt += 1) {
        const { doc: remote, sha } = await this.remoteGet(path);
        const merged = { ...doc, annotations: mergeAnnotations(remote && remote.annotations, doc.annotations) };
        const body = { message: `annot: ${scopeKey}`, content: b64EncodeUtf8(JSON.stringify(merged, null, 2) + '\n'), branch: 'main' };
        if (sha) body.sha = sha;
        let r;
        try {
          r = await this.fetch(`https://api.github.com/repos/${this.repo}/contents/${path}`, { method: 'PUT', headers: { ...this.headers(), 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
        } catch (e) {
          this.lastError = String((e && e.message) || e || 'network');
          throw e;
        }
        if (r.ok) {
          this.lastError = '';
          lsSet(this.cacheKey(scopeKey), JSON.stringify(merged));
          pending.delete(scopeKey);
          lsSet(LS.pending, JSON.stringify([...pending]));
          return 'synced';
        }
        if (r.status !== 409 && r.status !== 422) {
          const msg = 'PUT ' + r.status;
          this.lastError = msg;
          throw new Error(msg);
        }
      }
      this.lastError = 'conflict';
      throw new Error('conflict');
    }
    async flushPending() {
      for (const sk of lsJson(LS.pending, [])) {
        try { await this.save(sk, this.cached(sk)); } catch (e) { this.lastError = String((e && e.message) || e || 'offline'); }
      }
    }
  }

  function makeAdapter() {
    const mode = lsGet(LS.mode, '');
    if (mode === 'local') return new LocalAdapter();
    const token = lsGet(LS.token, '');
    if (mode === 'github' && token) return new GitHubAdapter(lsGet(LS.repo, DEFAULT_REPO), token);
    return null;
  }

  // ---------- DOM layer ----------

  const UI_ATTR = 'data-rw-annot-ui';
  const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'INPUT', 'SELECT', 'BUTTON', 'svg', 'SVG', 'NOSCRIPT', 'DIALOG']);

  function textMap(container) {
    const entries = [];
    let text = '';
    const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        for (let el = node.parentNode; el && el !== container; el = el.parentNode) {
          if (el.nodeType === 1 && (SKIP_TAGS.has(el.tagName) || el.hasAttribute(UI_ATTR) || el.namespaceURI === 'http://www.w3.org/2000/svg')) return NodeFilter.FILTER_REJECT;
        }
        return node.nodeValue ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
      },
    });
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      entries.push({ node: n, start: text.length, end: text.length + n.nodeValue.length });
      text += n.nodeValue;
    }
    return { entries, text };
  }

  function rangeToOffsets(range, map) {
    let start = null;
    let end = null;
    for (const e of map.entries) {
      if (start === null) {
        if (e.node === range.startContainer) start = e.start + range.startOffset;
        else if (range.comparePoint(e.node, 0) >= 0) start = e.start;
      }
      if (e.node === range.endContainer) end = e.start + range.endOffset;
      else if (range.comparePoint(e.node, e.node.nodeValue.length) <= 0) end = e.end;
    }
    if (start === null || end === null || end <= start) return null;
    return { start, end };
  }

  const NO_WRAP_PARENTS = new Set(['TABLE', 'THEAD', 'TBODY', 'TFOOT', 'TR', 'COLGROUP', 'UL', 'OL', 'DL', 'SELECT']);

  function wrapOffsets(container, start, end, ann) {
    const map = textMap(container);
    const marks = [];
    for (const e of map.entries) {
      if (e.end <= start || e.start >= end) continue;
      let node = e.node;
      if (!node.parentNode || (node.parentNode.nodeType === 1 && NO_WRAP_PARENTS.has(node.parentNode.tagName))) continue;
      const s = Math.max(start, e.start) - e.start;
      const t = Math.min(end, e.end) - e.start;
      if (!/\S/.test(node.nodeValue.slice(s, t))) continue;
      if (t < node.nodeValue.length) node.splitText(t);
      if (s > 0) node = node.splitText(s);
      const mark = document.createElement('mark');
      mark.className = 'rw-annot-hl' + (ann.tag === 'todo' ? ' is-todo' : '') + (ann.status === 'resolved' ? ' is-resolved' : '');
      mark.setAttribute('data-annot-id', ann.id);
      node.parentNode.insertBefore(mark, node);
      mark.appendChild(node);
      marks.push(mark);
    }
    return marks;
  }

  function unwrapAll(container) {
    container.querySelectorAll('mark.rw-annot-hl').forEach(m => {
      const parent = m.parentNode;
      while (m.firstChild) parent.insertBefore(m.firstChild, m);
      parent.removeChild(m);
      parent.normalize();
    });
    container.querySelectorAll(`[${UI_ATTR}="rail"]`).forEach(r => r.remove());
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function fmtTime(iso) {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '';
    const p = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
  }

  function isDesktop() {
    return window.matchMedia('(pointer: fine)').matches && window.innerWidth >= 480;
  }

  class Annotator {
    constructor(adapter) {
      this.adapter = adapter;
      this.scopeKey = null;
      this.container = null;
      this.doc = null;
      this.applying = false;
      this.status = 'idle';
      this.lastError = '';
      this.hidden = lsGet(LS.hidden, '') === '1';
      this.collapsed = new Set(lsJson(LS.collapsed, []));
      this.focusId = null;
      this.observer = new MutationObserver(() => { if (!this.applying) this.scheduleRefresh(); });
      this.saveTimers = new Map();
      this.refreshTimer = null;
      this.buildChrome();
      document.addEventListener('mouseup', ev => setTimeout(() => this.onSelection(ev), 0));
      document.addEventListener('keydown', ev => { if (ev.key === 'Escape') this.hideBubble(); });
      window.addEventListener('resize', () => this.scheduleRefresh());
      window.addEventListener('hashchange', () => this.syncScope());
      window.addEventListener('online', () => this.adapter.flushPending && this.adapter.flushPending());
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden' && this.adapter.flushPending) this.adapter.flushPending();
      });
      window.addEventListener('pagehide', () => this.adapter.flushPending && this.adapter.flushPending());
      const dlg = document.getElementById('reader-dialog');
      if (dlg) {
        new MutationObserver(() => this.syncScope()).observe(dlg, { attributes: true, attributeFilter: ['open'] });
        dlg.addEventListener('close', () => setTimeout(() => this.syncScope(), 0));
      }
      if (this.adapter.flushPending) this.adapter.flushPending();
      this.syncScope();
    }

    host() {
      const dlg = document.getElementById('reader-dialog');
      return dlg && dlg.open ? dlg : document.body;
    }

    resolveTarget() {
      const pageKey = pageKeyFromPath(location.pathname);
      const dlg = document.getElementById('reader-dialog');
      const rd = document.getElementById('rd-content');
      if (dlg && dlg.open && rd) {
        const sk = readerScopeFromHash(pageKey, location.hash);
        if (sk) return { scopeKey: sk, container: rd };
      }
      const main = document.getElementById('main-content');
      return main ? { scopeKey: pageKey, container: main } : null;
    }

    async syncScope() {
      const tgt = this.resolveTarget();
      if (!tgt) return;
      this.mountChrome();
      if (tgt.scopeKey === this.scopeKey && tgt.container === this.container) { this.refresh(); return; }
      if (this.container) {
        this.observer.disconnect();
        this.applying = true;
        unwrapAll(this.container);
        this.applying = false;
      }
      this.scopeKey = tgt.scopeKey;
      this.container = tgt.container;
      this.observer.observe(this.container, { childList: true, subtree: true, characterData: true });
      this.doc = this.adapter.cached(this.scopeKey);
      this.refresh();
      const sk = this.scopeKey;
      this.setStatus('syncing');
      try {
        const doc = await this.adapter.load(sk);
        this.lastError = '';
        if (sk !== this.scopeKey) return;
        this.doc = doc;
        this.setStatus('synced');
        this.refresh();
      } catch (e) {
        this.lastError = String((e && e.message) || (this.adapter && this.adapter.lastError) || 'offline');
        if (sk === this.scopeKey) this.setStatus('offline');
      }
    }

    live() {
      return ((this.doc && this.doc.annotations) || []).filter(a => !a.deleted);
    }

    scheduleRefresh() {
      // Reader content is re-rendered before history.pushState updates the hash, so re-resolve scope after the debounce.
      clearTimeout(this.refreshTimer);
      this.refreshTimer = setTimeout(() => this.syncScope(), 160);
    }

    refresh() {
      if (!this.container || !this.container.isConnected) return;
      this.applying = true;
      try {
        unwrapAll(this.container);
        const anns = this.live();
        const map = textMap(this.container);
        const placed = [];
        const orphans = [];
        for (const a of anns) {
          const hit = resolveSelector(a.selector, map.text);
          if (hit) placed.push({ a, hit }); else orphans.push(a);
        }
        placed.sort((p, q) => q.hit.start - p.hit.start);
        const marksById = new Map();
        if (!this.hidden) {
          for (const { a, hit } of placed) marksById.set(a.id, wrapOffsets(this.container, hit.start, hit.end, a));
        }
        this.orphans = orphans;
        this.renderRail(placed.map(p => p.a).reverse(), marksById);
        this.updateToolbar();
      } finally {
        this.observer.takeRecords();
        this.applying = false;
      }
    }

    roomMode() {
      const grid = this.container.closest('.reader-page-grid');
      if (grid) grid.classList.toggle('rw-annot-room', !this.hidden && this.live().length > 0 && window.innerWidth >= 1200);
      const rect = this.container.getBoundingClientRect();
      const hostW = this.host() === document.body ? document.documentElement.clientWidth : this.host().clientWidth;
      return hostW - rect.right >= 268 ? 'margin' : 'inset';
    }

    renderRail(anns, marksById) {
      if (this.hidden || !anns.length) return;
      if (getComputedStyle(this.container).position === 'static') this.container.style.position = 'relative';
      const mode = this.roomMode();
      const rail = document.createElement('div');
      rail.setAttribute(UI_ATTR, 'rail');
      rail.className = 'rw-annot-rail is-' + mode;
      this.container.appendChild(rail);
      const cRect = this.container.getBoundingClientRect();
      let cursor = 0;
      for (const a of anns) {
        const marks = marksById.get(a.id) || [];
        if (!marks.length) continue;
        const top = Math.round(marks[0].getBoundingClientRect().top - cRect.top);
        const collapsed = mode === 'inset' ? !(this.focusId === a.id) : this.collapsed.has(a.id) && this.focusId !== a.id;
        const card = document.createElement('div');
        card.className = 'rw-annot-sticker' + (collapsed ? ' is-collapsed' : '') + (a.tag === 'todo' ? ' is-todo' : '') + (a.status === 'resolved' ? ' is-resolved' : '') + (this.focusId === a.id ? ' is-focus' : '');
        card.setAttribute('data-annot-id', a.id);
        const y = collapsed ? Math.max(top, cursor) : Math.max(top, cursor);
        card.style.top = y + 'px';
        card.innerHTML = collapsed
          ? `<button type="button" class="rw-annot-dot" data-act="expand" title="${esc(a.note)}">${a.tag === 'todo' ? '改' : '注'}</button>`
          : `<div class="rw-annot-sticker-head"><span class="rw-annot-tag">${a.tag === 'todo' ? '待改' : '笔记'}${a.status === 'resolved' ? ' · 已处理' : ''}</span><span class="rw-annot-time">${esc(fmtTime(a.updated_at))}</span><button type="button" data-act="collapse" title="折叠">–</button></div>
             <div class="rw-annot-note">${esc(a.note)}</div>
             ${a.response ? `<div class="rw-annot-response">agent：${esc(a.response)}</div>` : ''}
             <div class="rw-annot-actions"><button type="button" data-act="edit">编辑</button><button type="button" data-act="toggle-tag">${a.tag === 'todo' ? '改为笔记' : '标为待改'}</button><button type="button" data-act="delete">删除</button></div>`;
        rail.appendChild(card);
        cursor = y + card.offsetHeight + 8;
        marks.forEach(m => {
          m.addEventListener('click', () => this.focus(a.id));
        });
      }
      rail.addEventListener('click', ev => this.onRailClick(ev));
    }

    focus(id) {
      this.focusId = this.focusId === id ? null : id;
      if (this.focusId) this.collapsed.delete(id);
      this.refresh();
    }

    onRailClick(ev) {
      const btn = ev.target.closest('[data-act]');
      const card = ev.target.closest('.rw-annot-sticker');
      if (!card) return;
      const id = card.getAttribute('data-annot-id');
      const a = this.live().find(x => x.id === id);
      if (!a) return;
      const act = btn ? btn.getAttribute('data-act') : 'focus';
      if (act === 'expand' || act === 'focus') { this.collapsed.delete(id); this.focusId = id; }
      else if (act === 'collapse') { this.collapsed.add(id); if (this.focusId === id) this.focusId = null; }
      else if (act === 'edit') { this.openEditor({ ann: a, rect: card.getBoundingClientRect() }); return; }
      else if (act === 'toggle-tag') { this.upsert({ ...a, tag: a.tag === 'todo' ? 'note' : 'todo', status: 'open' }); return; }
      else if (act === 'delete') { if (confirm('删除这条批注？')) this.upsert({ ...a, deleted: true }); return; }
      lsSet(LS.collapsed, JSON.stringify([...this.collapsed]));
      this.refresh();
      this.container.querySelector(`mark.rw-annot-hl[data-annot-id="${id}"]`)?.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }

    // --- selection bubble & editor ---
    onSelection(ev) {
      if (!this.container || !isDesktop()) return;
      if (ev && ev.target && ev.target.closest && ev.target.closest(`[${UI_ATTR}]`)) return;
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed || !sel.rangeCount) { this.hideBubble(); return; }
      const range = sel.getRangeAt(0);
      if (!this.container.contains(range.commonAncestorContainer)) { this.hideBubble(); return; }
      const map = textMap(this.container);
      const rawOff = rangeToOffsets(range, map);
      const off = rawOff && trimOffsets(map.text, rawOff.start, rawOff.end);
      if (!off) { this.hideBubble(); return; }
      const rect = range.getBoundingClientRect();
      this.pending = { selector: { ...buildSelector(map.text, off.start, off.end), blockHint: this.blockHint(range) }, rect };
      this.showBubble(rect);
    }

    blockHint(range) {
      let el = range.startContainer.nodeType === 1 ? range.startContainer : range.startContainer.parentElement;
      const heads = [...this.container.querySelectorAll('h1,h2,h3')];
      let hint = '';
      for (const h of heads) {
        if (h.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) hint = h.textContent.trim();
      }
      return hint.slice(0, 80);
    }

    showBubble(rect) {
      const b = this.bubble;
      this.host().appendChild(b);
      b.style.display = 'block';
      const maxLeft = Math.max(12, window.innerWidth - 72);
      const maxTop = Math.max(12, window.innerHeight - 40);
      b.style.left = Math.round(Math.min(maxLeft, Math.max(12, rect.left + rect.width / 2 - 30))) + 'px';
      b.style.top = Math.round(Math.min(maxTop, Math.max(12, rect.top - 38))) + 'px';
    }

    hideBubble() { if (this.bubble) this.bubble.style.display = 'none'; }

    openEditor({ ann, rect }) {
      this.hideBubble();
      const ed = this.editor;
      this.host().appendChild(ed);
      ed.style.display = 'block';
      const maxLeft = Math.max(12, window.innerWidth - 332);
      const maxTop = Math.max(12, window.innerHeight - 230);
      ed.style.left = Math.round(Math.min(maxLeft, Math.max(12, rect.left))) + 'px';
      ed.style.top = Math.round(Math.min(maxTop, Math.max(12, rect.bottom + 8))) + 'px';
      const quote = ann ? ann.selector.exact : this.pending.selector.exact;
      ed.querySelector('.rw-annot-quote').textContent = quote.length > 120 ? quote.slice(0, 120) + '…' : quote;
      const ta = ed.querySelector('textarea');
      ta.value = ann ? ann.note : '';
      ed.dataset.tag = ann ? ann.tag : 'note';
      ed.querySelectorAll('[data-tag]').forEach(x => x.classList.toggle('is-active', x.getAttribute('data-tag') === ed.dataset.tag));
      this.editing = ann || null;
      ta.focus();
    }

    closeEditor() { this.editor.style.display = 'none'; this.editing = null; }

    commitEditor() {
      const note = this.editor.querySelector('textarea').value.trim();
      if (!note) { this.closeEditor(); return; }
      const now = new Date().toISOString();
      const tag = this.editor.dataset.tag === 'todo' ? 'todo' : 'note';
      if (this.editing) this.upsert({ ...this.editing, note, tag, status: this.editing.tag !== tag ? 'open' : this.editing.status });
      else this.upsert({ id: newId(), selector: this.pending.selector, note, tag, status: 'open', response: '', created_at: now });
      window.getSelection()?.removeAllRanges();
      this.closeEditor();
    }

    upsert(ann) {
      const now = new Date().toISOString();
      const rec = { ...ann, updated_at: now };
      const list = (this.doc.annotations || []).filter(x => x.id !== rec.id);
      list.push(rec);
      this.doc = { ...this.doc, schema: 1, scopeKey: this.scopeKey, url: location.pathname + (location.hash || ''), title: document.title, annotations: list };
      this.refresh();
      this.queueSave();
    }

    queueSave() {
      const sk = this.scopeKey;
      const doc = this.doc;
      const prevTimer = this.saveTimers.get(sk);
      if (prevTimer) clearTimeout(prevTimer);
      lsSet(this.adapter.cacheKey(sk), JSON.stringify(doc));
      if (this.adapter.kind === 'github') {
        const pending = new Set(lsJson(LS.pending, []));
        pending.add(sk);
        lsSet(LS.pending, JSON.stringify([...pending]));
      }
      this.setStatus('syncing');
      const timer = setTimeout(async () => {
        this.saveTimers.delete(sk);
        try {
          const st = await this.adapter.save(sk, doc);
          this.lastError = '';
          if (sk === this.scopeKey) this.setStatus(st);
        } catch (e) {
          this.lastError = String((e && e.message) || e || 'offline');
          if (sk === this.scopeKey) this.setStatus(this.lastError === 'conflict' ? 'conflict' : 'offline');
        }
      }, 150);
      this.saveTimers.set(sk, timer);
    }

    // --- chrome: bubble, editor, toolbar, settings ---
    buildChrome() {
      const bubble = document.createElement('button');
      bubble.type = 'button';
      bubble.setAttribute(UI_ATTR, 'bubble');
      bubble.className = 'rw-annot-bubble';
      bubble.textContent = '批注';
      bubble.addEventListener('mousedown', ev => ev.preventDefault());
      bubble.addEventListener('click', () => this.pending && this.openEditor({ ann: null, rect: this.pending.rect }));
      this.bubble = bubble;

      const ed = document.createElement('div');
      ed.setAttribute(UI_ATTR, 'editor');
      ed.className = 'rw-annot-editor';
      ed.innerHTML = `<div class="rw-annot-quote"></div>
        <textarea rows="4" placeholder="写下批注…（⌘/Ctrl+Enter 保存）"></textarea>
        <div class="rw-annot-editor-row"><span class="rw-annot-tags"><button type="button" data-tag="note">笔记</button><button type="button" data-tag="todo">待改</button></span>
        <span><button type="button" data-act="cancel">取消</button><button type="button" data-act="save" class="is-primary">保存</button></span></div>`;
      ed.addEventListener('click', ev => {
        const t = ev.target.closest('[data-tag],[data-act]');
        if (!t) return;
        if (t.hasAttribute('data-tag')) {
          ed.dataset.tag = t.getAttribute('data-tag');
          ed.querySelectorAll('[data-tag]').forEach(x => x.classList.toggle('is-active', x === t));
        } else if (t.getAttribute('data-act') === 'save') this.commitEditor();
        else this.closeEditor();
      });
      ed.addEventListener('keydown', ev => {
        if (ev.key === 'Enter' && (ev.metaKey || ev.ctrlKey)) { ev.preventDefault(); this.commitEditor(); }
        if (ev.key === 'Escape') { ev.stopPropagation(); this.closeEditor(); }
      });
      this.editor = ed;

      const tb = document.createElement('div');
      tb.setAttribute(UI_ATTR, 'toolbar');
      tb.className = 'rw-annot-toolbar';
      tb.addEventListener('click', ev => {
        const t = ev.target.closest('[data-act]');
        if (!t) return;
        const act = t.getAttribute('data-act');
        if (act === 'toggle-hide') { this.hidden = !this.hidden; lsSet(LS.hidden, this.hidden ? '1' : null); }
        else if (act === 'collapse-all') { this.live().forEach(a => this.collapsed.add(a.id)); this.focusId = null; lsSet(LS.collapsed, JSON.stringify([...this.collapsed])); }
        else if (act === 'expand-all') { this.live().forEach(a => this.collapsed.delete(a.id)); lsSet(LS.collapsed, JSON.stringify([...this.collapsed])); }
        else if (act === 'orphans') { this.showOrphans(); return; }
        else if (act === 'settings') { openSettings(); return; }
        this.refresh();
      });
      this.toolbar = tb;
    }

    mountChrome() {
      const host = this.host();
      if (this.toolbar.parentNode !== host) host.appendChild(this.toolbar);
      const n = this.live().length;
      const orphanN = (this.orphans || []).length;
      this.toolbar.style.display = (isDesktop() && (n > 0 || orphanN > 0)) ? 'flex' : 'none';
    }

    setStatus(s) { this.status = s; this.updateToolbar(); }

    updateToolbar() {
      const liveList = this.live();
      const n = liveList.length;
      const orphanN = (this.orphans || []).length;
      const baseLabel = { idle: '', syncing: '同步中', synced: this.adapter.kind === 'local' ? '本地' : '已同步', offline: '离线', conflict: '冲突' }[this.status] || '';
      const errDetail = (this.status === 'offline' || this.status === 'conflict') && this.lastError ? ` (${this.lastError})` : '';
      const label = (baseLabel + errDetail) || '批注设置 (Alt+Shift+A)';
      const anyCollapsed = liveList.some(a => this.collapsed.has(a.id));
      const foldAct = anyCollapsed ? 'expand-all' : 'collapse-all';
      const foldLabel = anyCollapsed ? '展开' : '折叠';
      this.toolbar.style.display = (isDesktop() && (n > 0 || orphanN > 0)) ? 'flex' : 'none';
      this.toolbar.innerHTML = `<button type="button" class="rw-annot-status-btn" data-act="settings" title="${esc(label)}"><span class="rw-annot-status is-${esc(this.status)}" aria-hidden="true"></span>批注 ${n}</button>
        <button type="button" data-act="${foldAct}">${foldLabel}</button>
        <button type="button" data-act="toggle-hide">${this.hidden ? '显示' : '隐藏'}</button>
        ${orphanN ? `<button type="button" data-act="orphans" class="is-warn">失锚 ${orphanN}</button>` : ''}`;
    }

    showOrphans() {
      const list = (this.orphans || []).map(a => `• 「${a.selector.exact.slice(0, 60)}」\n  ${a.note}`).join('\n\n');
      if (confirm(`以下批注的原文已在页面中找不到：\n\n${list}\n\n确定删除这些失锚批注？`)) {
        (this.orphans || []).forEach(a => this.upsert({ ...a, deleted: true }));
      }
    }
  }

  // ---------- Settings panel ----------

  function openSettings() {
    const host = (() => { const d = document.getElementById('reader-dialog'); return d && d.open ? d : document.body; })();
    let panel = document.querySelector('.rw-annot-settings');
    if (!panel) {
      panel = document.createElement('div');
      panel.setAttribute(UI_ATTR, 'settings');
      panel.className = 'rw-annot-settings';
      panel.innerHTML = `<div class="rw-annot-settings-card" role="dialog" aria-label="批注设置">
        <h3>私人批注设置</h3>
        <label><input type="radio" name="rw-annot-mode" value="github"> GitHub 私有仓库同步</label>
        <label><input type="radio" name="rw-annot-mode" value="local"> 仅本浏览器（本地模式）</label>
        <label><input type="radio" name="rw-annot-mode" value=""> 关闭</label>
        <label class="rw-annot-field">仓库<input type="text" data-k="repo" spellcheck="false"></label>
        <label class="rw-annot-field">Token（细粒度，仅该仓库 Contents 读写）<input type="password" data-k="token" autocomplete="off"></label>
        <div class="rw-annot-editor-row"><span class="rw-annot-hint">快捷键 Alt+Shift+A</span><span><button type="button" data-act="cancel">取消</button><button type="button" data-act="save" class="is-primary">保存并刷新</button></span></div>
      </div>`;
      panel.addEventListener('click', ev => {
        const t = ev.target.closest('[data-act]');
        if (ev.target === panel || (t && t.getAttribute('data-act') === 'cancel')) { panel.remove(); return; }
        if (t && t.getAttribute('data-act') === 'save') {
          const mode = (panel.querySelector('input[name="rw-annot-mode"]:checked') || {}).value || '';
          lsSet(LS.mode, mode || null);
          lsSet(LS.repo, panel.querySelector('[data-k="repo"]').value.trim() || DEFAULT_REPO);
          const tok = panel.querySelector('[data-k="token"]').value.trim();
          if (tok) lsSet(LS.token, tok);
          const url = new URL(location.href);
          url.searchParams.delete('annotate');
          location.replace(url.toString());
        }
      });
    }
    const mode = lsGet(LS.mode, '');
    panel.querySelectorAll('input[name="rw-annot-mode"]').forEach(r => { r.checked = r.value === mode; });
    panel.querySelector('[data-k="repo"]').value = lsGet(LS.repo, DEFAULT_REPO);
    panel.querySelector('[data-k="token"]').placeholder = lsGet(LS.token, '') ? '已保存（留空则不修改）' : 'github_pat_…';
    const errMsg = (instance && (instance.lastError || (instance.adapter && instance.adapter.lastError))) || '';
    const hintEl = panel.querySelector('.rw-annot-hint');
    if (hintEl) hintEl.textContent = errMsg ? `最近同步错误：${errMsg}` : '快捷键 Alt+Shift+A';
    host.appendChild(panel);
  }

  let instance = null;
  let deferredResizeBound = false;
  function autoMount() {
    document.addEventListener('keydown', ev => {
      if (ev.altKey && ev.shiftKey && ev.code === 'KeyA') { ev.preventDefault(); openSettings(); }
    });
    if (new URLSearchParams(location.search).get('annotate') === 'setup') openSettings();
    const adapter = makeAdapter();
    if (!adapter) return null;
    if (!isDesktop()) {
      if (!deferredResizeBound) {
        deferredResizeBound = true;
        const onResizeMount = () => {
          if (instance || !isDesktop()) return;
          window.removeEventListener('resize', onResizeMount);
          document.documentElement.classList.add('rw-annot-on');
          instance = new Annotator(adapter);
        };
        window.addEventListener('resize', onResizeMount);
      }
      return null;
    }
    document.documentElement.classList.add('rw-annot-on');
    instance = new Annotator(adapter);
    return instance;
  }

  return {
    trimOffsets,
    buildSelector,
    resolveSelector,
    pageKeyFromPath,
    readerScopeFromHash,
    mergeAnnotations,
    notePathForScope,
    b64EncodeUtf8,
    b64DecodeUtf8,
    annotationsDigest,
    LocalAdapter,
    GitHubAdapter,
    autoMount,
    openSettings,
    get instance() { return instance; },
  };
});
