/**
 * sector-markdown.js — Dual Node (CommonJS) & Browser renderer for ResearchWorkbench
 * blog/entity Markdown, LaTeX-to-MathML, visual decks, audit drawers, and weekly boards.
 */
let _CONFIG_SECTOR_NAMES = [];
function setInteractiveSectorNames(names) {
  _CONFIG_SECTOR_NAMES = Array.isArray(names) ? names.slice() : [];
}

function escHtml(s) {
  return String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function renderWeeklyBoardHtml(week, todayIso, showSector = false) {
  if (!week || !Array.isArray(week.days)) return '';
  return week.days.map(day => {
    const ents = day.entries || [];
    const isEmpty = ents.length === 0;
    const isToday = day.iso === todayIso;
    const rowCls = ['lt-wk-day', isEmpty ? 'is-empty' : '', isToday ? 'is-today' : ''].filter(Boolean).join(' ');
    const itemsHtml = isEmpty
      ? '<div class="lt-wk-entries"></div>'
      : `<div class="lt-wk-entries">${ents.map(ent => {
        const blogAttr = ent.openBlog ? ` data-open-blog="${escHtml(ent.openBlog)}"` : '';
        const secHtml = showSector && ent.sector ? `<span class="lt-wk-sec">${escHtml(ent.sector)}</span>` : '';
        const origText = ent.origDate && ent.origDate !== '未披露' ? ent.origDate : '未披露';
        const origLbl = ent.origLabel || '原刊';
        return `<div class="lt-wk-item">
          <div class="lt-wk-main">
            <span class="lt-wk-bullet" aria-hidden="true">·</span>
            ${secHtml}<a class="lt-wk-title" href="${escHtml(ent.href)}"${blogAttr} title="${escHtml(ent.title)}">${escHtml(ent.title)}</a>
          </div>
          <div class="lt-wk-aside">
            ${ent.source ? `<span class="lt-wk-src" title="${escHtml(ent.source)}">${escHtml(ent.source)}</span>` : ''}
            <span class="lt-wk-orig"><span class="lt-wk-orig-lbl">${escHtml(origLbl)}</span>${escHtml(origText)}</span>
          </div>
        </div>`;
      }).join('')}</div>`;
    return `<div class="${rowCls}">
      <div class="lt-wk-gutter">
        <span class="lt-wk-letter">${escHtml(day.letter)}</span>
        <span class="lt-wk-mmdd">${escHtml(day.mmdd)}</span>
        ${isToday ? '<span class="lt-wk-dot" title="今日"></span>' : ''}
      </div>
      ${itemsHtml}
    </div>`;
  }).join('');
}

function renderWeeklyFootHtml(weeks, idx, folioStr) {
  const hasPrev = idx > 0 && weeks[idx - 1];
  const prevBtn = hasPrev
    ? `<button type="button" class="lt-wk-jump" data-wk-idx="${idx - 1}">← 上一周（${escHtml(weeks[idx - 1].shortRange)} · ${weeks[idx - 1].count} 篇）</button>`
    : '<span></span>';
  return `${prevBtn}<span class="lt-wk-folio">${escHtml(folioStr || '')}</span>`;
}

function getSourceLabel(url) {
  const u = String(url || '').toLowerCase();
  if (u.includes('mp.weixin.qq.com')) return '微信原文件 ↗';
  if (u.includes('x.com') || u.includes('twitter.com')) return 'X / Twitter 原帖 ↗';
  if (u.includes('arxiv.org')) return 'arXiv 论文 ↗';
  if (u.includes('github.com')) return 'GitHub 仓库 ↗';
  return '查看原网页 ↗';
}

function isLikelyMathContent(inner, afterChar) {
  if (!inner || /[\r\n]/.test(inner)) return false;
  if (/^\s|\s$/.test(inner)) return false;
  if (afterChar && /[0-9$]/.test(afterChar)) return false;
  if (inner.includes(' | ')) return false;
  if (/^[0-9][0-9,.]*(?:\s*(?:M|B|K|T|mn|bn|tn|million|billion|trillion|万|亿|美分|美元|%|x|hr|hrs|hour|hours|yr|yrs|year|mo|kW|MW|GW|W|kWh|MWh|GWh|mm|nm|µm|μm|ms|s|Hz|GHz))?$/i.test(inner)) {
    return false;
  }
  if (/^\([0-9,.]+\)/.test(inner) && !/[\\_^=]/.test(inner)) return false;
  if (/^\/(?:hr|hour|yr|year|mo|kW|MW|GW|GB|TB|token|tokens)/i.test(inner)) return false;
  if (/^[0-9][0-9,.]*(?:[–\-~\/+][0-9,.]+)?[KMBT%kmbtx]?\b/.test(inner) && !/[\\_^=]/.test(inner)) return false;
  const withoutTexText = inner.replace(/\\(?:text|textrm|textbf|textit|mathrm|operatorname)\s*\{[^{}]*\}/g, '');
  if (/[\u4e00-\u9fff]/.test(withoutTexText)) return false;
  if (/\b[A-Za-z]{3,}\s+[A-Za-z]{3,}\b/.test(withoutTexText) && !/[\\_^=]/.test(inner)) return false;
  return /[\\_^=+\-*\/<>|{}\[\]()]/.test(inner) || /^[A-Za-z][A-Za-z0-9']*(?:,\s*[A-Za-z][A-Za-z0-9']*)*$/.test(inner);
}

function renderTexToMathML(tex, displayMode = false) {
  const escXml = v => String(v ?? '').replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const GREEK = {
    '\\alpha': 'α', '\\beta': 'β', '\\gamma': 'γ', '\\delta': 'δ', '\\epsilon': 'ϵ',
    '\\varepsilon': 'ε', '\\zeta': 'ζ', '\\eta': 'η', '\\theta': 'θ', '\\vartheta': 'ϑ',
    '\\iota': 'ι', '\\kappa': 'κ', '\\lambda': 'λ', '\\mu': 'μ', '\\nu': 'ν',
    '\\xi': 'ξ', '\\pi': 'π', '\\varpi': 'ϖ', '\\rho': 'ρ', '\\varrho': 'ϱ',
    '\\sigma': 'σ', '\\varsigma': 'ς', '\\tau': 'τ', '\\upsilon': 'υ', '\\phi': 'ϕ',
    '\\varphi': 'φ', '\\chi': 'χ', '\\psi': 'ψ', '\\omega': 'ω',
    '\\Gamma': 'Γ', '\\Delta': 'Δ', '\\Theta': 'Θ', '\\Lambda': 'Λ', '\\Xi': 'Ξ',
    '\\Pi': 'Π', '\\Sigma': 'Σ', '\\Upsilon': 'Υ', '\\Phi': 'Φ', '\\Psi': 'Ψ', '\\Omega': 'Ω',
    '\\ell': 'ℓ', '\\hbar': 'ℏ', '\\infty': '∞', '\\partial': '∂', '\\nabla': '∇',
    '\\emptyset': '∅', '\\varnothing': '∅',
  };
  const NORMAL_SYMS = { '\\AA': 'Å' };
  const OPS = {
    '\\times': '×', '\\cdot': '·', '\\pm': '±', '\\mp': '∓', '\\div': '÷',
    '\\le': '≤', '\\leq': '≤', '\\ge': '≥', '\\geq': '≥', '\\ne': '≠', '\\neq': '≠',
    '\\approx': '≈', '\\sim': '∼', '\\simeq': '≃', '\\cong': '≅', '\\equiv': '≡', '\\propto': '∝',
    '\\ll': '≪', '\\gg': '≫', '\\in': '∈', '\\notin': '∉', '\\ni': '∋',
    '\\subset': '⊂', '\\subseteq': '⊆', '\\supset': '⊃', '\\supseteq': '⊇',
    '\\cup': '∪', '\\cap': '∩', '\\setminus': '∖', '\\oplus': '⊕', '\\otimes': '⊗', '\\odot': '⊙',
    '\\circ': '∘', '\\bullet': '•', '\\star': '⋆', '\\ast': '∗', '\\dagger': '†',
    '\\to': '→', '\\rightarrow': '→', '\\leftarrow': '←', '\\leftrightarrow': '↔',
    '\\Rightarrow': '⇒', '\\Leftarrow': '⇐', '\\Leftrightarrow': '⇔', '\\implies': '⇒',
    '\\iff': '⇔', '\\mapsto': '↦', '\\uparrow': '↑', '\\downarrow': '↓',
    '\\forall': '∀', '\\exists': '∃', '\\neg': '¬', '\\land': '∧', '\\lor': '∨',
    '\\perp': '⊥', '\\parallel': '∥', '\\mid': '∣', '\\top': '⊤',
    '\\langle': '⟨', '\\rangle': '⟩', '\\lceil': '⌈', '\\rceil': '⌉', '\\lfloor': '⌊', '\\rfloor': '⌋',
    '\\dots': '…', '\\ldots': '…', '\\cdots': '⋯', '\\vdots': '⋮', '\\ddots': '⋱',
    '\\sum': '∑', '\\prod': '∏', '\\int': '∫', '\\oint': '∮',
    '\\%': '%', '\\$': '$', '\\_': '_', '\\{': '{', '\\}': '}', '\\|': '∥', '\\&': '&', '\\#': '#',
  };
  const BIG_OPS = new Set(['\\sum', '\\prod', '\\int', '\\oint', '\\lim', '\\max', '\\min', '\\inf', '\\sup', '\\arg']);
  const FUNCS = {
    '\\sin': 'sin', '\\cos': 'cos', '\\tan': 'tan', '\\cot': 'cot', '\\sec': 'sec', '\\csc': 'csc',
    '\\exp': 'exp', '\\log': 'log', '\\ln': 'ln', '\\lg': 'lg', '\\lim': 'lim',
    '\\max': 'max', '\\min': 'min', '\\sup': 'sup', '\\inf': 'inf', '\\arg': 'arg',
    '\\det': 'det', '\\dim': 'dim', '\\ker': 'ker', '\\deg': 'deg', '\\Pr': 'Pr',
  };
  const SPACES = {
    '\\,': '0.167em', '\\:': '0.222em', '\\;': '0.278em', '\\!': '-0.167em',
    '\\quad': '1em', '\\qquad': '2em', '\\ ': '0.25em',
  };
  const ACCENTS = {
    '\\hat': '^', '\\widehat': '^', '\\tilde': '~', '\\widetilde': '~',
    '\\bar': '¯', '\\overline': '¯', '\\vec': '→', '\\dot': '˙', '\\ddot': '¨',
  };
  const BB_MAP = { R: 'ℝ', E: '𝔼', P: 'ℙ', Z: 'ℤ', N: 'ℕ', Q: 'ℚ', C: 'ℂ', F: '𝔽', I: '𝕀', O: '𝕆' };
  const SIZE_CMDS = new Set(['\\big', '\\Big', '\\bigg', '\\Bigg', '\\bigl', '\\bigr', '\\Bigl', '\\Bigr', '\\biggl', '\\biggr', '\\Biggl', '\\Biggr', '\\bigm', '\\Bigm']);

  const src = String(tex || '').trim();
  const rawTokens = [];
  let pos = 0;
  while (pos < src.length) {
    const ch = src[pos];
    if (/\s/.test(ch)) { pos++; continue; }
    if (ch === '\\') {
      if (pos + 1 < src.length && /[A-Za-z]/.test(src[pos + 1])) {
        let end = pos + 2;
        while (end < src.length && /[A-Za-z]/.test(src[end])) end++;
        rawTokens.push({ type: 'cmd', value: src.slice(pos, end), end });
        pos = end;
      } else if (pos + 1 < src.length) {
        rawTokens.push({ type: 'cmd', value: src.slice(pos, pos + 2), end: pos + 2 });
        pos += 2;
      } else {
        pos++;
      }
    } else if (ch === '{') {
      rawTokens.push({ type: 'lbrace', value: '{', start: pos, end: pos + 1 }); pos++;
    } else if (ch === '}') {
      rawTokens.push({ type: 'rbrace', value: '}', start: pos, end: pos + 1 }); pos++;
    } else if (ch === '_') {
      rawTokens.push({ type: 'sub', value: '_', end: pos + 1 }); pos++;
    } else if (ch === '^') {
      rawTokens.push({ type: 'sup', value: '^', end: pos + 1 }); pos++;
    } else if (ch === '&') {
      rawTokens.push({ type: 'amp', value: '&', end: pos + 1 }); pos++;
    } else if (ch === "'") {
      rawTokens.push({ type: 'prime', value: "'", end: pos + 1 }); pos++;
    } else if (/[0-9]/.test(ch)) {
      let end = pos + 1;
      while (end < src.length && /[0-9.]/.test(src[end])) end++;
      rawTokens.push({ type: 'num', value: src.slice(pos, end), end });
      pos = end;
    } else if (/[+\-=<>\/\*!,.:;\(\)\[\]\|~]/.test(ch)) {
      rawTokens.push({ type: 'op', value: ch, end: pos + 1 }); pos++;
    } else {
      rawTokens.push({ type: 'id', value: ch, end: pos + 1 }); pos++;
    }
  }

  let idx = 0;
  const peek = () => rawTokens[idx] || null;
  const consume = () => rawTokens[idx++];
  const wrapMrow = node => (!node ? '<mrow></mrow>' : (/^<mrow[\s>]/.test(node) ? node : '<mrow>' + node + '</mrow>'));

  function readRawGroupText() {
    const t = peek();
    if (!t) return '';
    if (t.type !== 'lbrace') { consume(); return t.value; }
    const startIdx = t.end;
    consume();
    let depth = 1;
    let endPos = startIdx;
    while (idx < rawTokens.length && depth > 0) {
      const tok = consume();
      if (tok.type === 'lbrace') depth++;
      else if (tok.type === 'rbrace') {
        depth--;
        if (depth === 0) { endPos = tok.start; break; }
      }
      endPos = tok.end;
    }
    return src.slice(startIdx, endPos);
  }

  function readBracketOpt() {
    const t = peek();
    if (!t || t.value !== '[') return null;
    consume();
    const parts = [];
    while (idx < rawTokens.length && peek() && peek().value !== ']') {
      parts.push(parseFactor());
    }
    if (peek() && peek().value === ']') consume();
    return parts.join('');
  }

  function parseDelimiter() {
    const t = consume();
    if (!t) return '';
    if (t.value === '.') return '';
    if (OPS[t.value]) return OPS[t.value];
    return t.value;
  }

  function parseAtom() {
    const t = peek();
    if (!t) return '';
    if (t.type === 'lbrace') {
      consume();
      const body = parseSeq(tok => tok.type === 'rbrace');
      if (peek() && peek().type === 'rbrace') consume();
      return '<mrow>' + body + '</mrow>';
    }
    if (t.type === 'num') { consume(); return '<mn>' + escXml(t.value) + '</mn>'; }
    if (t.type === 'id') { consume(); return '<mi>' + escXml(t.value) + '</mi>'; }
    if (t.type === 'op') { consume(); return '<mo>' + escXml(t.value) + '</mo>'; }
    if (t.type === 'cmd') {
      consume();
      const cmd = t.value;
      if (SPACES[cmd]) return '<mspace width="' + SPACES[cmd] + '"/>';
      if (GREEK[cmd]) return '<mi>' + GREEK[cmd] + '</mi>';
      if (NORMAL_SYMS[cmd]) return '<mi mathvariant="normal">' + NORMAL_SYMS[cmd] + '</mi>';
      if (FUNCS[cmd]) return '<mi mathvariant="normal" data-big="' + (BIG_OPS.has(cmd) ? '1' : '0') + '">' + FUNCS[cmd] + '</mi>';
      if (OPS[cmd]) return '<mo' + (BIG_OPS.has(cmd) ? ' data-big="1"' : '') + '>' + escXml(OPS[cmd]) + '</mo>';
      if (SIZE_CMDS.has(cmd)) {
        const nextTok = peek();
        if (nextTok && (nextTok.value === '.' || /^[()\[\]|]$/.test(nextTok.value) || OPS[nextTok.value])) {
          const d = parseDelimiter();
          return d ? '<mo stretchy="false">' + escXml(d) + '</mo>' : '';
        }
        return '';
      }
      if (cmd === '\\frac' || cmd === '\\dfrac' || cmd === '\\tfrac') {
        const a = parseAtom();
        const b = parseAtom();
        return '<mfrac>' + wrapMrow(a) + wrapMrow(b) + '</mfrac>';
      }
      if (cmd === '\\binom') {
        const a = parseAtom();
        const b = parseAtom();
        return '<mrow><mo>(</mo><mfrac linethickness="0">' + wrapMrow(a) + wrapMrow(b) + '</mfrac><mo>)</mo></mrow>';
      }
      if (cmd === '\\sqrt') {
        const rootIdx = readBracketOpt();
        const inner = parseAtom();
        return rootIdx ? '<mroot>' + wrapMrow(inner) + wrapMrow(rootIdx) + '</mroot>' : '<msqrt>' + wrapMrow(inner) + '</msqrt>';
      }
      if (cmd === '\\text' || cmd === '\\textrm' || cmd === '\\textit') {
        return '<mtext>' + escXml(readRawGroupText().replace(/\\([%${}_&])/g, '$1')) + '</mtext>';
      }
      if (cmd === '\\textbf') {
        return '<mtext mathvariant="bold">' + escXml(readRawGroupText().replace(/\\([%${}_&])/g, '$1')) + '</mtext>';
      }
      if (cmd === '\\mathrm' || cmd === '\\operatorname') {
        return '<mi mathvariant="normal">' + escXml(readRawGroupText().trim()) + '</mi>';
      }
      if (cmd === '\\mathbf') {
        return '<mstyle mathvariant="bold">' + wrapMrow(parseAtom()) + '</mstyle>';
      }
      if (cmd === '\\mathsf') {
        return '<mstyle mathvariant="sans-serif">' + wrapMrow(parseAtom()) + '</mstyle>';
      }
      if (cmd === '\\mathtt') {
        return '<mstyle mathvariant="monospace">' + wrapMrow(parseAtom()) + '</mstyle>';
      }
      if (cmd === '\\mathcal') {
        const txt = readRawGroupText().trim();
        return '<mi mathvariant="script">' + escXml(txt || ' ') + '</mi>';
      }
      if (cmd === '\\mathbb') {
        const txt = readRawGroupText().trim();
        const mapped = txt.split('').map(ch => BB_MAP[ch] || ch).join('');
        return '<mi mathvariant="double-struck">' + escXml(mapped) + '</mi>';
      }
      if (ACCENTS[cmd]) {
        const inner = parseAtom();
        return '<mover accent="true">' + wrapMrow(inner) + '<mo>' + escXml(ACCENTS[cmd]) + '</mo></mover>';
      }
      if (cmd === '\\underline') {
        const inner = parseAtom();
        return '<munder>' + wrapMrow(inner) + '<mo>_</mo></munder>';
      }
      if (cmd === '\\underbrace') {
        const inner = parseAtom();
        let res = '<munder>' + wrapMrow(inner) + '<mo stretchy="true">⏟</mo></munder>';
        if (peek() && peek().type === 'sub') {
          consume();
          const label = parseAtom();
          res = '<munder>' + res + wrapMrow(label) + '</munder>';
        }
        return res;
      }
      if (cmd === '\\overbrace') {
        const inner = parseAtom();
        let res = '<mover>' + wrapMrow(inner) + '<mo stretchy="true">⏞</mo></mover>';
        if (peek() && peek().type === 'sup') {
          consume();
          const label = parseAtom();
          res = '<mover>' + res + wrapMrow(label) + '</mover>';
        }
        return res;
      }
      if (cmd === '\\left') {
        const ld = parseDelimiter();
        const body = parseSeq(tok => tok.type === 'cmd' && tok.value === '\\right');
        if (peek() && peek().value === '\\right') consume();
        const rd = parseDelimiter();
        return '<mrow>' + (ld ? '<mo stretchy="true">' + escXml(ld) + '</mo>' : '') + body + (rd ? '<mo stretchy="true">' + escXml(rd) + '</mo>' : '') + '</mrow>';
      }
      if (cmd === '\\right') return '';
      if (cmd === '\\begin') {
        const env = readRawGroupText().trim();
        const rows = [];
        let curRow = [];
        let curCell = [];
        while (idx < rawTokens.length) {
          const nt = peek();
          if (nt.type === 'cmd' && nt.value === '\\end') {
            consume();
            readRawGroupText();
            break;
          }
          if (nt.type === 'cmd' && nt.value === '\\\\') {
            consume();
            curRow.push('<mtd>' + curCell.join('') + '</mtd>');
            rows.push('<mtr>' + curRow.join('') + '</mtr>');
            curRow = [];
            curCell = [];
          } else if (nt.type === 'amp') {
            consume();
            curRow.push('<mtd>' + curCell.join('') + '</mtd>');
            curCell = [];
          } else {
            curCell.push(parseFactor());
          }
        }
        if (curCell.length || curRow.length) {
          curRow.push('<mtd>' + curCell.join('') + '</mtd>');
          rows.push('<mtr>' + curRow.join('') + '</mtr>');
        }
        const mtable = '<mtable>' + rows.join('') + '</mtable>';
        if (env === 'pmatrix') return '<mrow><mo>(</mo>' + mtable + '<mo>)</mo></mrow>';
        if (env === 'bmatrix') return '<mrow><mo>[</mo>' + mtable + '<mo>]</mo></mrow>';
        if (env === 'Bmatrix') return '<mrow><mo>{</mo>' + mtable + '<mo>}</mo></mrow>';
        if (env === 'vmatrix') return '<mrow><mo>|</mo>' + mtable + '<mo>|</mo></mrow>';
        if (env === 'cases') return '<mrow><mo>{</mo>' + mtable + '</mrow>';
        return mtable;
      }
      return '<mi>' + escXml(cmd.slice(1)) + '</mi>';
    }
    consume();
    return '';
  }

  function parseFactor() {
    let base = parseAtom();
    if (!base) return '';
    const isBig = displayMode && /data-big="1"/.test(base);
    base = base.replace(/ data-big="[01]"/g, '');
    let sub = null;
    let sup = null;
    let primes = '';
    while (peek() && (peek().type === 'sub' || peek().type === 'sup' || peek().type === 'prime')) {
      const nt = consume();
      if (nt.type === 'prime') {
        primes += '′';
      } else if (nt.type === 'sub') {
        sub = parseAtom();
      } else if (nt.type === 'sup') {
        sup = parseAtom();
      }
    }
    if (primes) {
      const pNode = '<mo>' + escXml(primes) + '</mo>';
      sup = sup ? '<mrow>' + pNode + sup + '</mrow>' : pNode;
    }
    const baseWrap = wrapMrow(base);
    if (sub && sup) {
      return isBig
        ? '<munderover>' + baseWrap + wrapMrow(sub) + wrapMrow(sup) + '</munderover>'
        : '<msubsup>' + baseWrap + wrapMrow(sub) + wrapMrow(sup) + '</msubsup>';
    }
    if (sub) return (isBig ? '<munder>' : '<msub>') + baseWrap + wrapMrow(sub) + (isBig ? '</munder>' : '</msub>');
    if (sup) return (isBig ? '<mover>' : '<msup>') + baseWrap + wrapMrow(sup) + (isBig ? '</mover>' : '</msup>');
    return base;
  }

  function parseSeq(stopPred) {
    const out = [];
    while (idx < rawTokens.length) {
      const t = peek();
      if (!t || (stopPred && stopPred(t))) break;
      if (t.type === 'rbrace') { consume(); continue; }
      const node = parseFactor();
      if (node) out.push(node);
    }
    return out.join('');
  }

  const mmlBody = parseSeq(null);
  return '<math xmlns="http://www.w3.org/1998/Math/MathML" display="' + (displayMode ? 'block' : 'inline') + '"><mrow>' + mmlBody + '</mrow></math>';
}

function classifyTableCols(parsedRows, bodyStartIdx) {
  const numCols = parsedRows[0] ? parsedRows[0].length : 0;
  const visText = s => String(s || '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/[`*_~=\\]/g, '')
    .trim();
  const colClasses = [];
  for (let ci = 0; ci < numCols; ci++) {
    const hdr = visText(parsedRows[0][ci] || '');
    const cells = [];
    for (let ri = bodyStartIdx; ri < parsedRows.length; ri++) {
      cells.push(visText((parsedRows[ri] && parsedRows[ri][ci]) || ''));
    }
    const nonEmpty = cells.filter(Boolean);
    const maxLineLen = nonEmpty.reduce((mx, c) => {
      const mSub = c.split('\n').reduce((m2, seg) => Math.max(m2, seg.trim().length), 0);
      return Math.max(mx, mSub);
    }, 0);
    const maxFullLen = nonEmpty.reduce((mx, c) => Math.max(mx, c.replace(/\n/g, ' ').length), 0);
    const avgMaxLine = nonEmpty.length
      ? nonEmpty.reduce((s, c) => s + c.split('\n').reduce((m2, seg) => Math.max(m2, seg.trim().length), 0), 0) / nonEmpty.length
      : hdr.length;
    const isIdxHdr = /^(?:序号|#|No\.?|编号)$/i.test(hdr);
    const isNowrapHdr = /(?:日期|时间|Date|状态|导读|原站|链接|年份|季度|Tier)/i.test(hdr);
    const dateOrShortRate = nonEmpty.length
      ? nonEmpty.filter(c => c.split('\n').every(seg => {
          const s = seg.trim();
          return !s || /^\d{4}[-/.]\d{1,2}(?:[-/.]\d{1,2})?$/.test(s) || s.length <= 16;
        })).length / nonEmpty.length
      : 0;
    if (isIdxHdr && maxFullLen <= 4) {
      colClasses.push('col-idx');
    } else if ((isNowrapHdr && maxLineLen <= 28) || (dateOrShortRate >= 0.8 && maxLineLen <= 14 && hdr.length <= 12)) {
      colClasses.push('col-nowrap');
    } else if (maxLineLen >= 46 || avgMaxLine >= 34 || maxFullLen >= 68) {
      colClasses.push('col-prose');
    } else {
      colClasses.push('col-label');
    }
  }
  return colClasses;
}

function compressTocLabel(rawLabel, isH3 = false) {
  const full = String(rawLabel || '').replace(/\s+/g, ' ').trim();
  let s = full
    .replace(/\s*[（(][A-Za-z0-9\s,&/·\-:.'’]+[)）]\s*$/g, '')
    .replace(/\s*[（(]点击直达[^)）]*[)）]\s*$/g, '')
    .replace(/\s*[（(]\d+\s*条[)）]\s*$/g, '')
    .trim();
  if (!s) s = full;
  if (/^(?:💬|🖍️)/.test(s) && s.includes('：') && s.length > 26) {
    const colonIdx = s.indexOf('：');
    const prefix = s.slice(0, colonIdx + 1);
    const rest = s.slice(colonIdx + 1).trim();
    const firstPart = rest.split('|')[0].replace(/\\?\[TG#\d+\\?\]\s*/g, '').trim();
    const cutFirst = firstPart.length > 16
      ? (firstPart.slice(0, 16).replace(/\s*[（(《「『][^）)》」』]*$/, '').trim() || firstPart.slice(0, 16)) + '…'
      : firstPart;
    s = prefix + cutFirst;
  }
  const limit = isH3 ? 24 : 28;
  if (s.length <= limit) return s;
  const trimmed = s.slice(0, limit).replace(/\s*[（(《「『][^）)》」』]*$/, '').trim();
  return (trimmed || s.slice(0, limit)) + '…';
}

function highlightLogicalTransitions(escapedHtml) {
  if (!escapedHtml) return '';
  return String(escapedHtml)
    .split(/(<mark\b[^>]*>[\s\S]*?<\/mark>|<[^>]+>)/g)
    .map((part, idx) => {
      if (idx % 2 === 1 || !part) return part;
      return part
        .replace(/(?:→|⇒|⟶|↔|⇄|⇔)/g, '<span class="md-logic-pill">$&</span>')
        .replace(/(\s)(-&gt;|=&gt;)(\s)/g, '$1<span class="md-logic-pill">$2</span>$3')
        .replace(/(\s)(vs\.?)(?=\s)/gi, '$1<span class="md-logic-pill md-logic-vs">$2</span>')
        .replace(
          /(推翻条件(?:\s*\d+)?|反驳条件(?:\s*\d+)?|失效边界|边界条件|关键分水岭|分水岭|核心瓶颈|瓶颈|权衡|取舍|拐点|本工作台(?:核查|推断|测算|复核))([：:])/g,
          '<span class="md-logic-tag">$1</span>$2'
        );
    })
    .join('');
}

function renderInlineMd(str, opts = {}) {
  const TOK_A = String.fromCharCode(0xE000);
  const TOK_B = String.fromCharCode(0xE001);
  const tokRegex = new RegExp(TOK_A + '(\\d+)' + TOK_B, 'g');
  const tokStore = [];
  const pushTok = v => {
    const id = tokStore.length;
    tokStore.push(v);
    return TOK_A + id + TOK_B;
  };
  function formatPlainTextStyles(s) {
    return escHtml(s)
      .replace(/&lt;br\s*\/?&gt;/gi, '<br>')
      .replace(/\\(&lt;|&gt;|[*_[\]|~{}])/g, '$1')
      .replace(/\\`/g, '`')
      .replace(/==([^=\n]+)==/g, '<mark class="md-hl">$1</mark>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>');
  }
  let s = String(str || '')
    .replace(/<a\s+id=["']digest-[^"']*["']\s*><\/a>/gi, '')
    .replace(/<a\s+id=["']digest-[^"']*$/gi, '')
    .replace(/[（(]\s*`?\s*digest-material-[^）)]*`?\s*[）)]/gi, '')
    .replace(/[；;]\s*证据\s*`[^`\n]*digest-material-[^`\n]*`/gi, '')
    .replace(/`+[^`\n]*digest-material-[^`\n]*`+/gi, '')
    .replace(/\bdigest-material-[0-9a-f]+(?:@\d+)?/gi, '')
    .replace(/[（(]\s*[）)]/g, '');
  s = s.replace(/``([^`\n]+(?:`[^`\n]+)*)``/g, (_, code) => pushTok('<code>' + escHtml(code.trim()) + '</code>'));
  s = s.replace(/`([^`\n]+)`/g, (_, code) => pushTok('<code>' + escHtml(code) + '</code>'));
  s = s.replace(/\$\$((?:\\\$|[^$\n])+?)\$\$/g, (_, tex) => {
    try {
      return pushTok('<div class="md-math-block">' + renderTexToMathML(tex, true) + '</div>');
    } catch (_) {
      return escHtml('$$' + tex + '$$');
    }
  });
  let out = '';
  let i = 0;
  while (i < s.length) {
    if (s[i] === '\\' && s[i + 1] === '$') {
      out += pushTok('$');
      i += 2;
      continue;
    }
    if (s[i] === '$' && s[i - 1] !== '$' && s[i + 1] !== '$') {
      const nextCh = s[i + 1] || '';
      if (nextCh && !/\s/.test(nextCh)) {
        let j = i + 1;
        let found = -1;
        while (j < s.length && s[j] !== '\n') {
          if (s[j] === TOK_A) break;
          if (s[j] === '\\' && j + 1 < s.length) {
            j += 2;
            continue;
          }
          if (s[j] === '$' && s[j + 1] !== '$' && !/\s/.test(s[j - 1] || '')) {
            const after = s[j + 1] || '';
            const candidate = s.slice(i + 1, j);
            if (candidate.indexOf(TOK_A) === -1 && isLikelyMathContent(candidate, after)) {
              found = j;
              break;
            }
          }
          j++;
        }
        if (found !== -1) {
          const tex = s.slice(i + 1, found);
          try {
            out += pushTok('<span class="md-math-inline">' + renderTexToMathML(tex, false) + '</span>');
            i = found + 1;
            continue;
          } catch (_) {}
        }
      }
    }
    out += s[i++];
  }
  s = out;
  s = s.replace(/!\[((?:\\.|[^\]])*)\]\(([^)]+)\)/g, (_, alt, rawSrc) => {
    const src = rawSrc.trim().replace(/^\.\//, '');
    const cleanAlt = String(alt || '').replace(/\\([\[\]])/g, '$1');
    const finalSrc = (opts.assetPrefix || opts.isBlog) && src.startsWith('assets/') ? ('blogs/' + src) : src;
    const altHtml = formatPlainTextStyles(cleanAlt).replace(tokRegex, (__, tid) => tokStore[Number(tid)] ?? '');
    return pushTok('<figure class="md-figure"><img src="' + escHtml(finalSrc) + '" alt="' + escHtml(cleanAlt) + '" referrerpolicy="no-referrer" loading="lazy">' +
      (altHtml ? '<figcaption>' + altHtml + '</figcaption>' : '') + '</figure>');
  });
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, rawHref) => {
    const href = rawHref.trim();
    const labelHtml = formatPlainTextStyles(label).replace(tokRegex, (__, tid) => tokStore[Number(tid)] ?? '');
    const hashIdx = href.indexOf('#');
    const rawPath = hashIdx >= 0 ? href.slice(0, hashIdx) : href;
    const rawHash = hashIdx >= 0 ? href.slice(hashIdx) : '';
    let decPath = rawPath;
    try { decPath = decodeURIComponent(rawPath); } catch (_) {}
    const curSector = opts.currentSector || (typeof DATA !== 'undefined' && DATA && DATA.sector) || '';
    const INTERACTIVE_SECTORS = new Set(
      Array.isArray(opts.interactiveSectors) ? opts.interactiveSectors
        : (typeof __CLIENT_SECTOR_NAMES !== 'undefined' ? __CLIENT_SECTOR_NAMES
        : (typeof INTERACTIVE_SECTOR_NAMES !== 'undefined' ? INTERACTIVE_SECTOR_NAMES
        : (_CONFIG_SECTOR_NAMES.length ? _CONFIG_SECTOR_NAMES
        : (typeof DATA !== 'undefined' && DATA && Array.isArray(DATA.interactiveSectorNames) ? DATA.interactiveSectorNames : []))))
    );
    const OTHER_VIEW_TOP_DIRS = new Set(['商业航天与物理平台', '研究工具与信源', '通信设备', 'daily']);
    const KNOWN_TEARSHEET_SLUGS = new Set([
      'xometry', 'autostore', 'akamai', 'ecolab', 'pearl-research-labs',
      'xylem', 'federal-cycle', 'japan-zombie-banks', 'airship-ai', 'zte', 'podcast-source-discovery'
    ]);
    const encSegs = p => p.split('/').map(seg => encodeURIComponent(seg)).join('/');

    if (!/^https?:\/\//.test(href)) {
      const crossMatch = decPath.match(/^(?:\.\.\/)+([^/]+)\/(.+)$/);
      if (crossMatch) {
        const topDir = crossMatch[1];
        const rest = crossMatch[2];
        if (INTERACTIVE_SECTORS.has(topDir)) {
          const sameSec = Boolean(curSector && topDir === curSector);
          const cb = rest.match(/^blogs\/([^/]+\.md)$/);
          if (cb) {
            if (cb[1] === 'README.md') {
              return sameSec
                ? pushTok('<a href="#sec-archive" data-close-modal="1">' + labelHtml + '</a>')
                : pushTok('<a href="../' + encodeURIComponent(topDir) + '/index.html#blogs">' + labelHtml + '</a>');
            }
            return sameSec
              ? pushTok('<a href="#blog=' + encodeURIComponent(cb[1]) + '" data-open-blog="' + escHtml(cb[1]) + '">' + labelHtml + '</a>')
              : pushTok('<a href="../' + encodeURIComponent(topDir) + '/index.html#blog=' + encodeURIComponent(cb[1]) + '">' + labelHtml + '</a>');
          }
          const ce = rest.match(/^entities\/(.+\.md)$/);
          if (ce) {
            if (ce[1] === 'README.md' || ce[1].endsWith('/README.md')) {
              return sameSec
                ? pushTok('<a href="#sec-archive" data-close-modal="1">' + labelHtml + '</a>')
                : pushTok('<a href="../' + encodeURIComponent(topDir) + '/index.html#entities">' + labelHtml + '</a>');
            }
            return sameSec
              ? pushTok('<a href="#entity=' + encodeURIComponent(ce[1]) + '" data-open-entity="' + escHtml(ce[1]) + '">' + labelHtml + '</a>')
              : pushTok('<a href="../' + encodeURIComponent(topDir) + '/index.html#entity=' + encodeURIComponent(ce[1]) + '">' + labelHtml + '</a>');
          }
          const ct = rest.match(/^([^/]+)\/(?:refs\/([^/]+\.html)|(?:refs\/)?research\.md)$/);
          if (ct && KNOWN_TEARSHEET_SLUGS.has(ct[1])) {
            const htmlFile = ct[2] || 'index.html';
            const prefix = sameSec ? '' : ('../' + encodeURIComponent(topDir) + '/');
            return pushTok('<a href="' + escHtml(prefix + encodeURIComponent(ct[1]) + '/refs/' + encodeURIComponent(htmlFile) + rawHash) + '">' + labelHtml + '</a>');
          }
          if (rest === '赛道总览.md' || rest === 'index.html') {
            return sameSec
              ? pushTok('<a href="#sec-focus" data-close-modal="1">' + labelHtml + '</a>')
              : pushTok('<a href="../' + encodeURIComponent(topDir) + '/index.html' + escHtml(rawHash || '#sec-focus') + '">' + labelHtml + '</a>');
          }
        } else if (OTHER_VIEW_TOP_DIRS.has(topDir)) {
          const ct = rest.match(/^([^/]+)\/(?:refs\/([^/]+\.html)|(?:refs\/)?research\.md)$/);
          if (ct && KNOWN_TEARSHEET_SLUGS.has(ct[1])) {
            return pushTok('<a href="' + escHtml('../' + encodeURIComponent(topDir) + '/' + encodeURIComponent(ct[1]) + '/refs/' + encodeURIComponent(ct[2] || 'index.html') + rawHash) + '">' + labelHtml + '</a>');
          }
          return pushTok('<a href="' + escHtml('../' + encSegs(topDir + '/' + rest) + rawHash) + '" target="_blank" rel="noopener">' + labelHtml + '</a>');
        }
      }
      const localTsMatch = decPath.match(/^(?:(?:\.\.\/)+|\.\/)?([^/]+)\/(?:refs\/([^/]+\.html)|(?:refs\/)?research\.md)$/);
      if (localTsMatch && KNOWN_TEARSHEET_SLUGS.has(localTsMatch[1])) {
        return pushTok('<a href="' + escHtml(encodeURIComponent(localTsMatch[1]) + '/refs/' + encodeURIComponent(localTsMatch[2] || 'index.html') + rawHash) + '">' + labelHtml + '</a>');
      }
    }

    if (/^(?:(?:\.\.\/)+)?entities\/README\.md(?:#[^"']*)?$/.test(href)) {
      return pushTok('<a href="#sec-archive" data-close-modal="1">' + labelHtml + '</a>');
    }
    const blogMatch = href.match(/^(?:(?:\.\.\/)+)?blogs\/([^)#"']+\.md)(?:#[^"']*)?$/)
      || (opts.isBlog ? href.match(/^(?:\.\/)?([^/#"']+\.md)(?:#[^"']*)?$/) : null);
    if (blogMatch) {
      let bf = blogMatch[1];
      try { bf = decodeURIComponent(bf); } catch (e) {}
      if (bf === 'README.md') return pushTok('<a href="#sec-archive" data-close-modal="1">' + labelHtml + '</a>');
      return pushTok('<a href="#blog=' + encodeURIComponent(bf) + '" data-open-blog="' + escHtml(bf) + '">' + labelHtml + '</a>');
    }
    const entMatch = href.match(/^(?:(?:\.\.\/)+)?entities\/([^/]+\/[^)#"']+\.md)(?:#[^"']*)?$/)
      || href.match(/^(?:\.\.\/)+((?:companies|people|tracks|systems|concepts|investors|funds|labs)\/[^)#"']+\.md)(?:#[^"']*)?$/);
    if (entMatch) {
      let ek = entMatch[1];
      try { ek = decodeURIComponent(ek); } catch (e) {}
      return pushTok('<a href="#entity=' + encodeURIComponent(ek) + '" data-open-entity="' + escHtml(ek) + '">' + labelHtml + '</a>');
    }
    const rawMatch = href.match(/^(?:(?:\.\.\/)+)?raw\/([0-9a-f]{64})(?:\.[a-z0-9]+)?$/);
    if (rawMatch) {
      const hash = rawMatch[1];
      if (opts.originUrl && /^https?:\/\//.test(opts.originUrl)) {
        return pushTok('<a href="' + escHtml(opts.originUrl) + '" target="_blank" rel="noopener" class="raw-ref-badge" title="本地原始归档 SHA256: ' + escHtml(hash) + '">📄 ' + escHtml(getSourceLabel(opts.originUrl)) + '</a>');
      }
      return pushTok('<span class="raw-ref-badge" title="本地原始归档 SHA256: ' + escHtml(hash) + '">📄 原始归档 (' + escHtml(hash.slice(0, 8)) + ')</span>');
    }
    if (/\.md(?:#[^"']*)?$/.test(href) && !/^https?:\/\//.test(href)) {
      return pushTok('<a href="#sec-focus" data-close-modal="1">' + labelHtml + '</a>');
    }
    if (/^https?:\/\//.test(href)) {
      const dispLabel = (label === '微信原文件' && !href.includes('mp.weixin.qq.com'))
        ? escHtml(getSourceLabel(href).replace(' ↗', ''))
        : labelHtml;
      return pushTok('<a href="' + escHtml(href) + '" target="_blank" rel="noopener">' + dispLabel + ' ↗</a>');
    }
    return pushTok('<a href="' + escHtml(href) + '">' + labelHtml + '</a>');
  });
  let res = formatPlainTextStyles(s);
  if (!opts.noLogicHighlight) {
    res = highlightLogicalTransitions(res);
  }
  res = res.replace(tokRegex, (_, tid) => tokStore[Number(tid)] ?? '');
  res = res.replace(tokRegex, (_, tid) => tokStore[Number(tid)] ?? '');
  return res;
}

function renderVisualDeckHtml(rawLines, opts = {}) {
  const slides = [];
  for (const ln of rawLines || []) {
    const m = String(ln || '').trim().match(/^!\[((?:\\.|[^\]])*)\]\(([^)]+)\)$/);
    if (!m) continue;
    const alt = String(m[1] || '').replace(/\\([\[\]])/g, '$1');
    const src = m[2].trim().replace(/^\.\//, '');
    const finalSrc = (opts.assetPrefix || opts.isBlog) && src.startsWith('assets/') ? ('blogs/' + src) : src;
    slides.push({ alt, src: finalSrc });
  }
  if (!slides.length) return '';
  if (slides.length === 1) {
    const s = slides[0];
    return '<section class="visual-deck visual-deck-single" data-visual-deck="1" data-total="1" data-idx="0">' +
      '<div class="vd-stage"><figure class="vd-slide is-active" data-vd-slide="0" data-cap="' + escHtml(s.alt) + '">' +
      '<img src="' + escHtml(s.src) + '" alt="' + escHtml(s.alt) + '" referrerpolicy="no-referrer" loading="lazy">' +
      '</figure></div>' +
      (s.alt ? '<figcaption class="vd-caption">' + escHtml(s.alt) + '</figcaption>' : '') +
      '</section>';
  }
  const figures = slides.map((s, i) => {
    const srcAttr = i < 2 ? 'src="' + escHtml(s.src) + '"' : 'data-src="' + escHtml(s.src) + '"';
    const cls = i === 0 ? 'vd-slide is-active' : 'vd-slide';
    return '<figure class="' + cls + '" data-vd-slide="' + i + '" data-cap="' + escHtml(s.alt) + '">' +
      '<img ' + srcAttr + ' alt="' + escHtml(s.alt) + '" referrerpolicy="no-referrer">' +
      '</figure>';
  }).join('');
  const dots = slides.map((_, i) =>
    '<button type="button" class="' + (i === 0 ? 'vd-dot is-active' : 'vd-dot') + '" data-vd-dot="' + i + '" aria-label="第 ' + (i + 1) + ' 张">' + (i + 1) + '</button>'
  ).join('');
  return '<section class="visual-deck" data-visual-deck="1" data-total="' + slides.length + '" data-idx="0">' +
    '<div class="vd-head"><span class="vd-kicker">一手原图速览</span>' +
    '<div class="vd-ctrl">' +
    '<button type="button" class="vd-btn" data-vd-step="-1" aria-label="上一张" disabled>← 上一页</button>' +
    '<span class="vd-counter">1 / ' + slides.length + '</span>' +
    '<button type="button" class="vd-btn" data-vd-step="1" aria-label="下一页">下一页 →</button>' +
    '<button type="button" class="vd-zoom-hint" data-vd-zoom="current" aria-label="放大查看原图">放大 ↗</button>' +
    '</div></div>' +
    '<div class="vd-stage">' + figures + '</div>' +
    '<figcaption class="vd-caption">' + escHtml(slides[0].alt || '') + '</figcaption>' +
    '<div class="vd-dots">' + dots + '</div>' +
    '</section>';
}

function renderMdSnippet(md, opts = {}) {
  if (!md) return '';
  const cleanedMd = String(md)
    .replace(/<a\s+id=["']digest-[^"']*["']\s*><\/a>/gi, '')
    .replace(/<a\s+id=["']digest-[^"']*$/gi, '')
    .replace(/[（(]\s*`?\s*digest-material-[^）)]*`?\s*[）)]/gi, '')
    .replace(/[；;]\s*证据\s*`[^`\n]*digest-material-[^`\n]*`/gi, '')
    .replace(/`+[^`\n]*digest-material-[^`\n]*`+/gi, '')
    .replace(/\bdigest-material-[0-9a-f]+(?:@\d+)?/gi, '')
    .replace(/[（(]\s*[）)]/g, '');
  const lines = cleanedMd.split(/\r?\n/);
  const inlineFmt = str => renderInlineMd(str, opts);
  const inlineFmtPlain = str => renderInlineMd(str, { ...opts, noLogicHighlight: true });

  let html = '';
  let inCode = false;
  let codeBuf = [];
  let codeIndent = 0;
  let codeFenceLen = 0;
  let inMathBlock = false;
  let mathBuf = [];
  let mathIndent = 0;
  let inTable = false;
  let tableRows = [];
  let quoteBuf = [];
  let quoteIndent = 0;
  let inGallery = false;
  let galleryBuf = [];
  let seenH1 = false;
  const listStack = []; // [{ tag: 'ul'|'ol', indent: number, start: number, items: [{ lead: string, blocks: string[] }] }]

  function appendOutput(chunk, indent = 0) {
    if (listStack.length > 0 && indent >= 2) {
      const top = listStack[listStack.length - 1];
      if (top.items.length > 0) {
        top.items[top.items.length - 1].blocks.push(chunk);
        return;
      }
    }
    html += chunk;
  }

  function closeLists(targetIndent = -1) {
    while (listStack.length > 0 && (targetIndent < 0 || listStack[listStack.length - 1].indent > targetIndent)) {
      const frame = listStack.pop();
      const cls = frame.tag === 'ol' ? 'md-ol' : 'md-ul';
      const inner = frame.items.map(it => {
        const extra = it.blocks.join('');
        return '<li>' + it.lead + extra + '</li>';
      }).join('');
      const startAttr = (frame.tag === 'ol' && frame.start && frame.start !== 1) ? ' start="' + frame.start + '"' : '';
      const listHtml = '<' + frame.tag + ' class="' + cls + '"' + startAttr + '>' + inner + '</' + frame.tag + '>';
      if (listStack.length > 0 && listStack[listStack.length - 1].items.length > 0) {
        const parent = listStack[listStack.length - 1];
        parent.items[parent.items.length - 1].blocks.push(listHtml);
      } else {
        html += listHtml;
      }
    }
  }

  function pushListItem(tag, indent, contentHtml, startNum = 1) {
    const olStart = tag === 'ol' ? (Number(startNum) || 1) : 1;
    if (listStack.length === 0) {
      listStack.push({ tag, indent, start: olStart, items: [] });
    } else {
      let top = listStack[listStack.length - 1];
      if (indent > top.indent) {
        listStack.push({ tag, indent, start: olStart, items: [] });
      } else {
        if (indent < top.indent) closeLists(indent);
        top = listStack[listStack.length - 1];
        if (!top || top.tag !== tag || top.indent !== indent) {
          if (top && top.indent === indent) closeLists(indent - 1);
          listStack.push({ tag, indent, start: olStart, items: [] });
        }
      }
    }
    listStack[listStack.length - 1].items.push({ lead: contentHtml, blocks: [] });
  }

  function flushTable() {
    if (!inTable) return;
    inTable = false;
    if (tableRows.length === 0) return;
    const parsedRows = tableRows.map(r => r.split('|').slice(1, -1).map(c => c.trim()));
    let alignments = [];
    let bodyStartIdx = 1;
    if (parsedRows.length >= 2 && parsedRows[1].every(c => /^:?-{2,}:?$/.test(c))) {
      alignments = parsedRows[1].map(c => {
        if (c.startsWith(':') && c.endsWith(':')) return 'center';
        if (c.endsWith(':')) return 'right';
        return 'left';
      });
      bodyStartIdx = 2;
    }
    const colClasses = classifyTableCols(parsedRows, bodyStartIdx);
    let tbl = '<div class="md-table-wrap"><table class="md-table">';
    if (parsedRows.length > 0) {
      tbl += '<thead><tr>' + parsedRows[0].map((c, ci) => {
        const cls = colClasses[ci] ? ' class="' + colClasses[ci] + '"' : '';
        const align = alignments[ci] ? ' style="text-align:' + alignments[ci] + ';"' : '';
        return '<th' + cls + align + '>' + inlineFmtPlain(c) + '</th>';
      }).join('') + '</tr></thead>';
    }
    if (parsedRows.length > bodyStartIdx) {
      tbl += '<tbody>';
      for (let ri = bodyStartIdx; ri < parsedRows.length; ri++) {
        tbl += '<tr>' + parsedRows[ri].map((c, ci) => {
          const cls = colClasses[ci] ? ' class="' + colClasses[ci] + '"' : '';
          const align = alignments[ci] ? ' style="text-align:' + alignments[ci] + ';"' : '';
          return '<td' + cls + align + '>' + inlineFmt(c) + '</td>';
        }).join('') + '</tr>';
      }
      tbl += '</tbody>';
    }
    tbl += '</table></div>';
    closeLists(-1);
    html += tbl;
    tableRows = [];
  }

  function flushQuote() {
    if (quoteBuf.length === 0) return;
    const first = quoteBuf[0];
    const calloutMatch = first.match(/^\[!(IMPORTANT|NOTE|WARNING|TIP|CAUTION)\]\s*(.*)$/i);
    if (calloutMatch) {
      const kind = calloutMatch[1].toUpperCase();
      const restFirst = calloutMatch[2].trim();
      const joinedQuote = quoteBuf.join(' ');
      if (joinedQuote.includes('用户关注点（TG）') || joinedQuote.includes('用户关注点 (TG)')) {
        quoteBuf = [];
        return;
      }
      const labels = {
        IMPORTANT: '要点',
        NOTE: '附注',
        WARNING: '注意',
        TIP: '提示',
        CAUTION: '警示',
      };
      const bodyLines = [];
      if (restFirst) bodyLines.push(inlineFmt(restFirst));
      for (let i = 1; i < quoteBuf.length; i++) {
        if (quoteBuf[i]) bodyLines.push(inlineFmt(quoteBuf[i]));
      }
      closeLists(-1);
      html += '<div class="md-callout md-callout-' + kind.toLowerCase() + '">' +
        '<div class="md-callout-head">' + (labels[kind] || kind) + '</div>' +
        '<div>' + bodyLines.join('<br>') + '</div></div>';
    } else {
      const cleanQuoteLine = l => (l.includes('$') ? l : l.replace(/\\+\*/g, '').replace(/\\([\[\]])/g, '$1'));
      const qHtml = '<blockquote>' + quoteBuf.filter(Boolean).map(l => inlineFmt(cleanQuoteLine(l))).join('<br>') + '</blockquote>';
      if (listStack.length > 0 && quoteIndent >= 2) {
        appendOutput(qHtml, quoteIndent);
      } else {
        closeLists(-1);
        html += qHtml;
      }
    }
    quoteBuf = [];
    quoteIndent = 0;
  }

  function flushCode() {
    if (!inCode) return;
    inCode = false;
    const dedented = codeBuf.map(rawLine => {
      if (codeIndent <= 0) return rawLine;
      let strip = 0;
      while (strip < codeIndent && rawLine[strip] === ' ') strip++;
      return rawLine.slice(strip);
    });
    const preHtml = '<pre class="md-pre"><code>' + escHtml(dedented.join('\n')) + '</code></pre>';
    if (listStack.length > 0 && codeIndent >= 2) {
      appendOutput(preHtml, codeIndent);
    } else {
      closeLists(-1);
      html += preHtml;
    }
    codeBuf = [];
    codeIndent = 0;
    codeFenceLen = 0;
  }

  for (let li = 0; li < lines.length; li++) {
    const line = lines[li];
    const indent = (line.match(/^\s*/) || [''])[0].length;
    const t = line.trim();
    if (inGallery) {
      if (t === '<!-- primary-visual-gallery:end -->') {
        inGallery = false;
        html += renderVisualDeckHtml(galleryBuf, opts);
        galleryBuf = [];
      } else {
        galleryBuf.push(t);
      }
      continue;
    }
    if (!inCode && t === '<!-- primary-visual-gallery:begin -->') {
      flushTable();
      flushQuote();
      closeLists(-1);
      inGallery = true;
      galleryBuf = [];
      continue;
    }
    if (!inCode) {
      const fenceOpen = t.match(/^(`{3,})([^`]*)$/);
      if (fenceOpen) {
        flushTable();
        flushQuote();
        inCode = true;
        codeBuf = [];
        codeIndent = indent;
        codeFenceLen = fenceOpen[1].length;
        continue;
      }
    } else {
      const fenceClose = t.match(/^(`{3,})\s*$/);
      if (fenceClose && fenceClose[1].length >= codeFenceLen) {
        flushCode();
        continue;
      }
      codeBuf.push(line);
      continue;
    }

    if (inMathBlock) {
      if (t === '$$') {
        inMathBlock = false;
        let mHtml = '';
        try {
          mHtml = '<div class="md-math-block">' + renderTexToMathML(mathBuf.join('\n'), true) + '</div>';
        } catch (_) {
          mHtml = '<p>$$' + escHtml(mathBuf.join(' ')) + '$$</p>';
        }
        if (listStack.length > 0 && mathIndent >= 2) appendOutput(mHtml, mathIndent);
        else { closeLists(-1); html += mHtml; }
        mathBuf = [];
      } else {
        mathBuf.push(t);
      }
      continue;
    }
    if (t === '$$') {
      flushTable();
      flushQuote();
      inMathBlock = true;
      mathBuf = [];
      mathIndent = indent;
      continue;
    }
    const singleDisplayMath = t.match(/^\$\$(.+)\$\$$/);
    if (singleDisplayMath) {
      flushTable();
      flushQuote();
      let mHtml = '';
      try {
        mHtml = '<div class="md-math-block">' + renderTexToMathML(singleDisplayMath[1], true) + '</div>';
      } catch (_) {
        mHtml = '<p>' + escHtml(t) + '</p>';
      }
      if (listStack.length > 0 && indent >= 2) appendOutput(mHtml, indent);
      else { closeLists(-1); html += mHtml; }
      continue;
    }

    if (t.startsWith('>')) {
      flushTable();
      if (quoteBuf.length === 0) quoteIndent = indent;
      quoteBuf.push(t.replace(/^>\s?/, ''));
      continue;
    } else {
      flushQuote();
    }

    if (t.startsWith('|') && t.endsWith('|')) {
      inTable = true;
      tableRows.push(t);
      continue;
    } else {
      flushTable();
    }

    if (!t) continue;
    if (t.startsWith('# ') && !seenH1) {
      seenH1 = true;
      continue;
    }
    if (opts.isBlog && (/^(?:\d{4}-\d{2}-\d{2}|not_disclosed)\s*·/.test(t) || /^\[[^\]]+\]\((?:\.\.\/)+raw\/[0-9a-f]{64}/.test(t))) {
      continue;
    }

    const ulMatch = t.match(/^[-*]\s+([\s\S]+)$/);
    const olMatch = t.match(/^(\d+)\.\s+([\s\S]+)$/);
    if (ulMatch) {
      pushListItem('ul', indent < 2 ? 0 : indent, inlineFmt(ulMatch[1]));
    } else if (olMatch) {
      pushListItem('ol', indent < 2 ? 0 : indent, inlineFmt(olMatch[2]), parseInt(olMatch[1], 10) || 1);
    } else if (listStack.length > 0 && indent >= 2 && !t.startsWith('#') && !/^!\[/.test(t) && !/^(?:-{3,}|\*{3,}|_{3,})$/.test(t)) {
      appendOutput('<p>' + inlineFmt(t) + '</p>', indent);
    } else {
      closeLists(-1);
      if (/^(?:-{3,}|\*{3,}|_{3,})$/.test(t)) {
        html += '<hr class="md-hr">';
      } else if (/^!\[((?:\\.|[^\]])*)\]\(([^)]+)\)$/.test(t)) {
        html += inlineFmt(t);
      } else if (t.startsWith('###### ')) {
        html += '<h6>' + inlineFmtPlain(t.slice(7)) + '</h6>';
      } else if (t.startsWith('##### ')) {
        html += '<h5>' + inlineFmtPlain(t.slice(6)) + '</h5>';
      } else if (t.startsWith('#### ')) {
        html += '<h4>' + inlineFmtPlain(t.slice(5)) + '</h4>';
      } else if (t.startsWith('### ')) {
        html += '<h3>' + inlineFmtPlain(t.slice(4)) + '</h3>';
      } else if (t.startsWith('## ')) {
        html += '<h2>' + inlineFmtPlain(t.slice(3)) + '</h2>';
      } else if (t.startsWith('# ')) {
        html += '<h2>' + inlineFmtPlain(t.slice(2)) + '</h2>';
      } else {
        html += '<p>' + inlineFmt(t) + '</p>';
      }
    }
  }
  flushCode();
  flushTable();
  flushQuote();
  closeLists(-1);
  return html;
}

function extractFullTextAppendix(md) {
  const src = String(md || '');
  const re = /(?:^|\r?\n)(?:---\s*(?:\r?\n)+)?(#{2,3}\s+(?:附[：:]\s*)?(?:原文全文|完整原文)[^\n]*)\r?\n+([\s\S]*?)(?=(?:\r?\n)+(?:---\s*(?:\r?\n)+)?##\s+|$)/;
  const m = src.match(re);
  if (!m) return { cleanedMd: src, fulltext: null };
  const headingRaw = m[1].replace(/^#{2,3}\s+/, '').trim();
  const bodyMd = m[2].trim();
  if (!bodyMd) return { cleanedMd: src, fulltext: null };
  const cleanedMd = (src.slice(0, m.index) + '\n' + src.slice(m.index + m[0].length))
    .replace(/\n{3,}/g, '\n\n')
    .replace(/(?:\r?\n)+---\s*$/, '')
    .trim();
  const plainLen = bodyMd.replace(/^>\s?/gm, '').replace(/\s+/g, '').length;
  return {
    cleanedMd,
    fulltext: { headingText: headingRaw, bodyMd, plainLen },
  };
}

function renderFullTextBoxHtml(ft, opts) {
  if (!ft || !ft.bodyMd) return '';
  return '<section class="blog-fulltext-box" data-fulltext-box>' +
    '<div class="blog-fulltext-head">' +
      '<h2 class="blog-fulltext-title">' + escHtml(ft.headingText) + '</h2>' +
      '<div class="blog-fulltext-controls">' +
        '<button type="button" class="blog-fulltext-toggle" data-fulltext-toggle aria-expanded="false">展开全文</button>' +
      '</div>' +
    '</div>' +
    '<div class="blog-fulltext-scroll" tabindex="0" aria-label="' + escHtml(ft.headingText + '滚动阅读窗口') + '">' +
      renderMdSnippet(ft.bodyMd, opts) +
    '</div>' +
  '</section>';
}

function decorateFirstOccurrenceL1Terms(htmlStr, termsLookup) {
  if (!htmlStr || !termsLookup || !Array.isArray(termsLookup.patterns) || !termsLookup.patterns.length) {
    return htmlStr;
  }
  const patterns = termsLookup.patterns;
  const seenTerms = new Set();
  const skipTags = new Set([
    'a', 'code', 'pre', 'math', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
    'summary', 'figcaption', 'button', 'script', 'style',
  ]);
  const skipStack = [];
  const tokens = String(htmlStr).split(/(<[^>]+>)/g);

  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i];
    if (!tok) continue;
    if (tok[0] === '<' && tok[tok.length - 1] === '>') {
      const mClose = tok.match(/^<\/\s*([a-zA-Z0-9]+)\b/);
      if (mClose) {
        const tag = mClose[1].toLowerCase();
        if (skipTags.has(tag)) {
          const idx = skipStack.lastIndexOf(tag);
          if (idx !== -1) skipStack.splice(idx, 1);
        }
      } else if (!tok.startsWith('<!') && !/\/>\s*$/.test(tok)) {
        const mOpen = tok.match(/^<\s*([a-zA-Z0-9]+)\b/);
        if (mOpen) {
          const tag = mOpen[1].toLowerCase();
          if (skipTags.has(tag)) skipStack.push(tag);
        }
      }
      continue;
    }
    if (skipStack.length > 0 || seenTerms.size >= patterns.length) continue;

    let textSeg = tok;
    const placeholders = [];
    for (let pi = 0; pi < patterns.length; pi++) {
      const pat = patterns[pi];
      if (seenTerms.has(pat.termId)) continue;
      pat.regex.lastIndex = 0;
      const m = pat.regex.exec(textSeg);
      if (!m) continue;
      const matched = m[0];
      const ph = '\x00TERM_' + placeholders.length + '\x00';
      placeholders.push(
        '<span class="rw-term-ref" tabindex="0" role="button" data-term-id="' + escHtml(pat.termId) + '">' + matched + '</span>'
      );
      seenTerms.add(pat.termId);
      textSeg = textSeg.slice(0, m.index) + ph + textSeg.slice(m.index + matched.length);
    }
    if (placeholders.length > 0) {
      tokens[i] = textSeg.replace(/\x00TERM_(\d+)\x00/g, (_, idxStr) => placeholders[Number(idxStr)] || '');
    }
  }
  return tokens.join('');
}

function renderBlogBodyWithAuditDrawer(cleanBody, opts = {}) {
  const raw = String(cleanBody || '');
  const splitRe = /(?:\r?\n)+---\s*(?:\r?\n)+## 原文摘录与一手信源存证\s*(?:\r?\n)+/;
  const splitIdx = raw.search(splitRe);
  if (splitIdx === -1) {
    const ext = extractFullTextAppendix(raw);
    const baseOut = renderMdSnippet(ext.cleanedMd, opts) + renderFullTextBoxHtml(ext.fulltext, opts);
    return (opts && opts.termsLookup) ? decorateFirstOccurrenceL1Terms(baseOut, opts.termsLookup) : baseOut;
  }
  const matchLen = raw.slice(splitIdx).match(splitRe)[0].length;
  let mainMd = raw.slice(0, splitIdx);
  let auditMd = raw.slice(splitIdx + matchLen);

  const fulltextExtracted = extractFullTextAppendix(mainMd);
  mainMd = fulltextExtracted.cleanedMd;
  const fulltextData = fulltextExtracted.fulltext;

  const cleanAuditHeading = s => String(s || '')
    .replace(/^(###\s+)(?:[一二三四五六七八九十]+、|\d+\.)\s*/, '$1')
    .replace(/^(###\s+[^\n]*?)\s*(?:（|\()\s*[✅⚠️❌⚠/\s]+(?:）|\))\s*(?=\n|$)/u, '$1');
  const extractedAuditSections = [];
  const collapseTargets = Array.isArray(opts && opts.sec2CollapseHeadings)
    ? opts.sec2CollapseHeadings.map(x => String(x || '').trim()).filter(Boolean)
    : [];
  if (collapseTargets.length > 0) {
    for (const targetHeading of collapseTargets) {
      const escHeading = targetHeading.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const targetRe = new RegExp(`(?:^|\\n)(###\\s+${escHeading}\\s*\\n[\\s\\S]*?)(?=\\n###\\s+|\\n##\\s+|\\n---\\s*\\n+###\\s+|$)`);
      const mTarget = mainMd.match(targetRe);
      if (mTarget) {
        extractedAuditSections.push(cleanAuditHeading(mTarget[1].trim()));
        mainMd = (mainMd.slice(0, mTarget.index) + '\n' + mainMd.slice(mTarget.index + mTarget[0].length))
          .replace(/\n-{3,}\s*\n+-{3,}/g, '\n---')
          .replace(/\n{3,}/g, '\n\n');
      }
    }
  } else if (opts && opts.sec2Collapse && !Array.isArray(opts.sec2CollapseHeadings)) {
    const sec2Re = /(?:^|\n)(###\s+二、[^\n]*\n[\s\S]*?)(?=\n###\s+(?:三|四|横向对比|核心观点)|(?:\n---\s*\n+###\s+(?:三|四|横向对比|核心观点))|$)/;
    const mSec2 = mainMd.match(sec2Re);
    if (mSec2) {
      extractedAuditSections.push(cleanAuditHeading(mSec2[1].trim()));
      mainMd = (mainMd.slice(0, mSec2.index) + '\n' + mainMd.slice(mSec2.index + mSec2[0].length))
        .replace(/\n-{3,}\s*\n+-{3,}/g, '\n---')
        .replace(/\n{3,}/g, '\n\n');
    }
  }
  let sec2Md = extractedAuditSections.join('\n\n');
  const isHumanRefined = Boolean(opts && opts.humanRefined);
  if (!isHumanRefined) {
    mainMd = mainMd.replace(/(?:^|\n)## (?:深度拆解与复核|针对性追查与回应|拆解与复核)\s*(?=\n|$)/g, '\n');
    const editorialDeepRe = /深度(?!(?:学习|神经|强化|相机|图|感知|估计|传感|视觉|预测|推理|求索|传感器))/g;
    const nonTechCoreRe = /(?<![A-Za-z0-9多单双四八芯片计算处理])核心(?!数|网|频率|温度)/g;
    let inCodeBlock = false;
    mainMd = mainMd.split(/\r?\n/).map(ln => {
      const tr = ln.trim();
      if (tr.startsWith('```')) {
        inCodeBlock = !inCodeBlock;
        return ln;
      }
      if (inCodeBlock) return ln;
      if (/^#{1,6}\s+/.test(tr)) {
        return ln
          .replace(/（核心定义）/g, '（定义）')
          .replace(nonTechCoreRe, '')
          .replace(editorialDeepRe, '')
          .replace(/^(#{1,6}\s+[一二三四五六七八九十]+、)\s+/, '$1')
          .replace(/^(#{1,6}\s+)(?:与|及)\s*/, '$1');
      }
      const mLbl = ln.match(/^(\s*[-*]\s+)(==)?([^：\n]{1,36}?)(==)?([：:].*)$/);
      if (mLbl) {
        let lbl = mLbl[3]
          .replace(/（核心定义）/g, '（定义）')
          .replace(nonTechCoreRe, '')
          .replace(editorialDeepRe, '')
          .replace(/^(?:与|及)\s*/, '')
          .trim() || '要点';
        return mLbl[1] + (mLbl[2] || '') + lbl + (mLbl[4] || '') + mLbl[5];
      }
      return ln;
    }).join('\n');
  }
  const thesisRe = /(?:^|\n)(#{2,3}\s+(?:[一二三四五六七八九十]+、)?(?:核心)?观点(与可反驳条件)?\s*\n[\s\S]*?)(?=\n#{2,3}\s+|\n---\s*(?:\n|$)|$)/;
  const mThesis = mainMd.match(thesisRe);
  if (mThesis) {
    const suffix = mThesis[2] || '';
    const topThesisHdr = isHumanRefined ? '## 核心观点' : '## 观点';
    const cleanedThesis = mThesis[1].trim()
      .replace(/^#{2,3}\s+[^\n]+/, topThesisHdr + suffix)
      .replace(/^(\s*[-*]\s+)==(?:核心观点|观点|核心判断|判断)==[：:]\s*/gm, '$1')
      .replace(/^(\s*[-*]\s+)==(?:核心观点|观点|核心判断|判断)[：:]\s*/gm, '$1==')
      .replace(/^(\s*[-*]\s+)(?:核心观点|观点|核心判断|判断)[：:]\s*/gm, '$1');
    const restMd = (mainMd.slice(0, mThesis.index) + '\n' + mainMd.slice(mThesis.index + mThesis[0].length))
      .replace(/\n{3,}/g, '\n\n')
      .trim();
    mainMd = cleanedThesis + (restMd ? '\n\n' + restMd : '');
  }
  mainMd = mainMd.replace(/(^|\n)(###\s+[^\n]+?)(?:（|\()\s*[✅⚠️❌⚠/\s]+(?:）|\))\s*(?=\n|$)/gu, '$1$2');
  const cnOrdinals = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
  const numberedH3Matches = [...mainMd.matchAll(/(^|\n)(###\s+)([一二三四五六七八九十])、\s*/g)];
  if (numberedH3Matches.length === 1) {
    mainMd = mainMd.replace(/(^|\n)(###\s+)[一二三四五六七八九十]、\s*/, '$1$2');
  } else if (numberedH3Matches.length >= 2) {
    let seqIdx = 0;
    mainMd = mainMd.replace(/(^|\n)(###\s+)[一二三四五六七八九十]、(\s*)/g, (_, nl, hashes, sp) => {
      const label = cnOrdinals[seqIdx] || String(seqIdx + 1);
      seqIdx += 1;
      return nl + hashes + label + '、' + sp;
    });
  }
  const arabicH3Matches = [...mainMd.matchAll(/(^|\n)(###\s+)(\d+)\.\s+/g)];
  if (arabicH3Matches.length === 1) {
    mainMd = mainMd.replace(/(^|\n)(###\s+)\d+\.\s+/, '$1$2');
  } else if (arabicH3Matches.length >= 2) {
    let aIdx = 1;
    mainMd = mainMd.replace(/(^|\n)(###\s+)\d+\.(\s+)/g, (_, nl, hashes, sp) => {
      const label = String(aIdx);
      aIdx += 1;
      return nl + hashes + label + '.' + sp;
    });
  }

  let navFooterMd = '';
  auditMd = auditMd.replace(/(?:\r?\n)+(\[返回赛道总览\][^\n]+)\s*$/, (_, nav) => {
    navFooterMd = nav.trim();
    return '';
  });

  let gapsBody = '';
  const gapMatch = auditMd.match(/(?:^|\n)来源缺口：\s*\n+([\s\S]*)$/);
  if (gapMatch) {
    gapsBody = gapMatch[1].trim();
    auditMd = auditMd.slice(0, gapMatch.index).trim();
  }

  let scopeLine = '';
  auditMd = auditMd.replace(/(?:^|\n)归属与范围：([^\n]+)/g, (_, txt) => {
    scopeLine = txt.trim();
    return '';
  }).trim();

  let primariesClean = '';
  let primaryCount = 0;
  const primMatch = auditMd.match(/(?:^|\n)一手材料：\s*\n+([\s\S]*)$/);
  if (primMatch) {
    const primRaw = primMatch[1].trim();
    primaryCount = (primRaw.match(/^-\s+/gm) || []).length;
    primariesClean = primRaw
      .split(/\r?\n/)
      .filter(ln => !/^\s*>\s+.*—\s*(?:原文提取|PDF p\.\d+)\s*$/.test(ln) && !/^\s*材料版本\s+/.test(ln))
      .join('\n')
      .trim();
    auditMd = auditMd.slice(0, primMatch.index).trim();
  }

  const triggerMd = auditMd.trim();
  const excerptCount = (triggerMd.match(/—\s*原文摘录，/g) || []).length;

  let html = renderMdSnippet(mainMd, opts);
  if (opts && opts.termsLookup) {
    html = decorateFirstOccurrenceL1Terms(html, opts.termsLookup);
  }

  if (sec2Md) {
    html += '<details class="fiveq-drawer audit-drawer sec2-audit-drawer"><summary>核查备忘与口径注记（无明显事实错误或跨文冲突，默认折叠 · 点击展开）</summary><div class="audit-drawer-body">' + renderMdSnippet(sec2Md, opts) + '</div></details>';
  }

  let drawerInner = '';
  if (primariesClean) {
    drawerInner += '<div class="audit-subhead">一手信源列表（' + primaryCount + ' 份）</div>' + renderMdSnippet(primariesClean, opts);
  }
  if (scopeLine) {
    drawerInner += '<div class="audit-subhead">归属与范围</div><p class="audit-scope-note">' + renderInlineMd(scopeLine, opts) + '</p>';
  }
  if (triggerMd) {
    drawerInner += '<div class="audit-subhead">触发原件摘录' + (excerptCount ? '（' + excerptCount + ' 段）' : '') + '</div>' + renderMdSnippet(triggerMd, opts);
  }
  if (drawerInner) {
    const summaryParts = [];
    if (primaryCount) summaryParts.push('一手材料 ' + primaryCount + ' 份');
    if (excerptCount) summaryParts.push('触发摘录 ' + excerptCount + ' 段');
    const summarySuffix = summaryParts.length ? '（' + summaryParts.join(' · ') + '）' : '';
    html += '<details class="fiveq-drawer audit-drawer"><summary>一手信源存证与原文归档' + summarySuffix + '</summary><div class="audit-drawer-body">' + drawerInner + '</div></details>';
  }
  if (gapsBody) {
    const gapCount = (gapsBody.match(/^-\s+/gm) || []).length;
    const gapSuffix = gapCount ? '（' + gapCount + ' 条）' : '';
    html += '<details class="fiveq-drawer audit-drawer blog-gaps-drawer"><summary>来源缺口与证据边界' + gapSuffix + '</summary><div class="audit-drawer-body">' + renderMdSnippet(gapsBody, opts) + '</div></details>';
  }
  if (fulltextData) {
    html += renderFullTextBoxHtml(fulltextData, opts);
  }
  return html;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    setInteractiveSectorNames,
    escHtml,
    getSourceLabel,
    isLikelyMathContent,
    renderTexToMathML,
    classifyTableCols,
    compressTocLabel,
    highlightLogicalTransitions,
    renderInlineMd,
    renderVisualDeckHtml,
    renderMdSnippet,
    decorateFirstOccurrenceL1Terms,
    renderBlogBodyWithAuditDrawer,
    renderWeeklyBoardHtml,
    renderWeeklyFootHtml,
  };
}
