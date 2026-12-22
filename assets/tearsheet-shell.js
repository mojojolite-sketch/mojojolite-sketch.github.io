(() => {
  const root = document.documentElement;
  const saved = (() => {
    try { return localStorage.getItem('rw-theme') || 'pine'; } catch { return 'pine'; }
  })();
  root.dataset.theme = saved || 'pine';

  const syncThemeBtns = active => {
    document.querySelectorAll('.theme-switcher [data-set-theme]').forEach(btn => {
      const on = btn.getAttribute('data-set-theme') === active;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  };
  syncThemeBtns(root.dataset.theme);

  const THEME_ORDER = ['pine', 'cobalt', 'slate', 'leuchtturm'];
  document.addEventListener('click', ev => {
    const btn = ev.target.closest('.theme-switcher [data-set-theme]');
    if (!btn) return;
    const cur = root.dataset.theme || 'pine';
    let t = btn.getAttribute('data-set-theme') || 'pine';
    if (btn.getAttribute('aria-pressed') === 'true') {
      const idx = THEME_ORDER.indexOf(cur);
      t = THEME_ORDER[(idx + 1) % THEME_ORDER.length];
    }
    root.dataset.theme = t;
    try { localStorage.setItem('rw-theme', t); } catch {}
    syncThemeBtns(t);
  });

  if (window.self !== window.top) {
    document.body.classList.add('in-iframe');
  }

  const tocList = document.getElementById('ts-toc-list');
  const contentEl = document.querySelector('.md-render');
  const sidebarEl = document.querySelector('.reader-sidebar');
  if (tocList && contentEl) {
    const headings = Array.from(contentEl.querySelectorAll('h2'));
    tocList.innerHTML = headings.map((h, idx) => {
      if (!h.id) h.id = 'ts-sec-' + idx;
      const isH3 = h.tagName.toLowerCase() === 'h3';
      const label = (h.textContent || '').replace(/\s+/g, ' ').trim();
      return `<li><a href="#${h.id}" class="reader-toc-link ${isH3 ? 'toc-h3' : 'toc-h2'}" data-ts-toc="${h.id}">${label.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))}</a></li>`;
    }).join('');

    const syncTocMask = () => {
      const hasMore = (tocList.scrollHeight - tocList.scrollTop - tocList.clientHeight) > 4;
      tocList.classList.toggle('has-more-below', hasMore);
    };
    tocList.addEventListener('scroll', syncTocMask, { passive: true });
    window.addEventListener('resize', syncTocMask, { passive: true });

    if (sidebarEl && !sidebarEl.querySelector('.reader-toc-toggle')) {
      const toggleBtn = document.createElement('button');
      toggleBtn.type = 'button';
      toggleBtn.className = 'reader-toc-toggle';
      toggleBtn.setAttribute('aria-expanded', 'false');
      toggleBtn.innerHTML = `<span>章节目录（${headings.length} 节）</span><span class="reader-toc-caret" aria-hidden="true">▾</span>`;
      toggleBtn.addEventListener('click', () => {
        const nextOpen = !sidebarEl.classList.contains('is-mobile-open');
        sidebarEl.classList.toggle('is-mobile-open', nextOpen);
        toggleBtn.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
        if (nextOpen) requestAnimationFrame(syncTocMask);
      });
      sidebarEl.insertBefore(toggleBtn, sidebarEl.firstChild);
    }

    tocList.addEventListener('click', ev => {
      const a = ev.target.closest('[data-ts-toc]');
      if (!a) return;
      ev.preventDefault();
      if (sidebarEl && window.innerWidth <= 760) {
        sidebarEl.classList.remove('is-mobile-open');
        const tb = sidebarEl.querySelector('.reader-toc-toggle');
        if (tb) tb.setAttribute('aria-expanded', 'false');
      }
      const target = document.getElementById(a.getAttribute('data-ts-toc'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    requestAnimationFrame(syncTocMask);
  }

  if (contentEl && typeof document.createTreeWalker === 'function') {
    const LOGIC_RE = /(→|⇒|⟶|↔|⇄|⇔)|(\s)(->|=>)(\s)|(\s)(vs\.?)(?=\s)|((?:推翻条件(?:\s*\d+)?|反驳条件(?:\s*\d+)?|失效边界|边界条件|关键分水岭|分水岭|核心瓶颈|瓶颈|权衡|取舍|拐点|本工作台(?:核查|推断|测算|复核)))([：:])/gi;
    const SKIP_SELECTOR = 'code, pre, a, mark, math, script, style, button, summary, h1, h2, h3, h4, h5, h6, th, .md-logic-pill, .md-logic-tag';
    const walker = document.createTreeWalker(contentEl, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue) return NodeFilter.FILTER_REJECT;
        const p = node.parentElement;
        if (!p || p.closest(SKIP_SELECTOR)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    const textNodes = [];
    let curNode;
    while ((curNode = walker.nextNode())) {
      LOGIC_RE.lastIndex = 0;
      if (LOGIC_RE.test(curNode.nodeValue)) textNodes.push(curNode);
    }
    textNodes.forEach(node => {
      const txt = node.nodeValue;
      const frag = document.createDocumentFragment();
      let lastIdx = 0;
      LOGIC_RE.lastIndex = 0;
      let m;
      while ((m = LOGIC_RE.exec(txt)) !== null) {
        if (m.index > lastIdx) {
          frag.appendChild(document.createTextNode(txt.slice(lastIdx, m.index)));
        }
        if (m[1]) {
          const sp = document.createElement('span');
          sp.className = 'md-logic-pill';
          sp.textContent = m[1];
          frag.appendChild(sp);
        } else if (m[3]) {
          frag.appendChild(document.createTextNode(m[2]));
          const sp = document.createElement('span');
          sp.className = 'md-logic-pill';
          sp.textContent = m[3];
          frag.appendChild(sp);
          frag.appendChild(document.createTextNode(m[4]));
        } else if (m[6]) {
          frag.appendChild(document.createTextNode(m[5]));
          const sp = document.createElement('span');
          sp.className = 'md-logic-pill md-logic-vs';
          sp.textContent = m[6];
          frag.appendChild(sp);
        } else if (m[7]) {
          const sp = document.createElement('span');
          sp.className = 'md-logic-tag';
          sp.textContent = m[7];
          frag.appendChild(sp);
          frag.appendChild(document.createTextNode(m[8]));
        }
        lastIdx = LOGIC_RE.lastIndex;
      }
      if (lastIdx < txt.length) {
        frag.appendChild(document.createTextNode(txt.slice(lastIdx)));
      }
      node.parentNode.replaceChild(frag, node);
    });
  }
})();
