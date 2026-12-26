/* ResearchWorkbench Mobile (<=768px): 1:1 Xiaohongshu Soft-Card Waterfall App */
(function () {
  'use strict';

  var rootEl = document.getElementById('xhs-mobile-app');
  if (!rootEl) return;

  var mq = window.matchMedia ? window.matchMedia('(max-width: 768px)') : { matches: window.innerWidth <= 768 };
  var booted = false;
  var DATA = null;
  var CONSTELLATION = null;
  var mdCache = {};

  var AVATAR_PALETTES = [
    { bg: '#fae6e9', fg: '#c22940' },
    { bg: '#e5f1ea', fg: '#236947' },
    { bg: '#e6edf9', fg: '#285296' },
    { bg: '#f7ece0', fg: '#96541c' },
    { bg: '#ece7f8', fg: '#5b3a98' },
    { bg: '#e3f1f3', fg: '#1e6873' }
  ];

  var SECTOR_SHORT = {
    '全部': '推荐',
    '具身智能': '具身智能',
    'AI应用与开发工具': 'AI应用',
    '分布式计算': '分布式计算',
    'AI训练与数据': '训练数据',
    'AI产业与商业': 'AI商业',
    '宏观与金融': '宏观金融',
    'AI医药': 'AI医药',
    'Longevity': 'Longevity',
    'BookList': '书单'
  };

  var ARM_COLORS = ['#3d8569', '#4f729e', '#be7643', '#8465a0', '#b25e64', '#558a91', '#857e4f', '#687584'];

  var state = {
    mainTab: 'discover', // discover | follow | daily | me
    meSubTab: 'comments', // comments | liked | starred | entities
    sectorFilter: '全部',
    dailyDate: 'all',
    feedLimit: 26,
    followLimit: 26,
    activeEntityKey: null,
    profileSubTab: 'notes', // notes | charts
    allEntitiesOpen: false,
    searchOpen: false,
    searchQuery: '',
    selectedBubbleKey: 'physicalintelligence',
    mapZoom: 1.15,
    mapPanX: 0,
    mapPanY: 0,
    activeCardId: null,
    carouselIdx: 0,
    composerOpen: false,
    composerCardId: null,
    syncHint: ''
  };

  var cardById = {};
  var cardByFbKey = {};
  var entityByKey = {};

  function fb() {
    return (window.RWCommon && window.RWCommon.Feedback) ? window.RWCommon.Feedback : null;
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function hashNum(str) {
    var h = 0;
    var s = String(str || '');
    for (var i = 0; i < s.length; i += 1) h = ((h << 5) - h + s.charCodeAt(i)) | 0;
    return Math.abs(h);
  }

  function avatarInfo(name) {
    var clean = String(name || '研').trim();
    var pal = AVATAR_PALETTES[hashNum(clean) % AVATAR_PALETTES.length];
    var label = clean.slice(0, 1).toUpperCase();
    if (/^[A-Za-z0-9]/.test(clean)) {
      var parts = clean.replace(/\([^)]*\)/g, ' ').split(/[^A-Za-z0-9]+/).filter(Boolean);
      label = parts.length >= 2 ? (parts[0][0] + parts[1][0]).toUpperCase() : (parts[0] || clean).slice(0, 2).toUpperCase();
    }
    return { bg: pal.bg, fg: pal.fg, label: label };
  }

  function avatarHtml(name, px) {
    var av = avatarInfo(name);
    var fs = Math.max(9.5, Math.round(px * 0.43));
    return '<span class="xhs-avatar" style="width:' + px + 'px;height:' + px + 'px;font-size:' + fs + 'px;background-color:' + av.bg + ';color:' + av.fg + ';">' + esc(av.label) + '</span>';
  }

  function heartSvg(filled, s) {
    var sz = s || 15;
    if (filled) {
      return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 24 24" fill="#ff2442" aria-hidden="true"><path d="M12 20.6c-.3 0-.6-.1-.8-.3C6.1 15.9 2.5 12.4 2.5 8.1 2.5 5 4.9 2.6 8 2.6c1.7 0 3.2.8 4 2.1.8-1.3 2.3-2.1 4-2.1 3.1 0 5.5 2.4 5.5 5.5 0 4.3-3.6 7.8-8.7 12.2-.2.2-.5.3-.8.3z"/></svg>';
    }
    return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.4 4.8a5.2 5.2 0 0 0-7.4 0L12 5.8l-1-1a5.2 5.2 0 0 0-7.4 7.4l1 1L12 20.6l7.4-7.4 1-1a5.2 5.2 0 0 0 0-7.4z"/></svg>';
  }

  function starSvg(filled, s) {
    var sz = s || 18;
    if (filled) {
      return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 24 24" fill="#f5a623" aria-hidden="true"><path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.5z"/></svg>';
    }
    return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.8l2.8 5.7 6.3.9-4.5 4.4 1.1 6.3L12 17.1l-5.7 3 1.1-6.3-4.5-4.4 6.3-.9L12 2.8z"/></svg>';
  }

  function commentSvg(s) {
    var sz = s || 18;
    return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5z"/></svg>';
  }

  function searchSvg(s) {
    var sz = s || 19;
    return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg>';
  }

  function backSvg() {
    return '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>';
  }

  function cardMetaForFeedback(card) {
    return {
      target_key: card.fbKey,
      kind: card.kind || 'blog',
      item_id: card.rawSha || '',
      sector: card.sec || '',
      blog_file: card.blogFile || '',
      title: card.t || '',
      source_name: card.src || '',
      origin_url: card.ou || card.u || ''
    };
  }

  function isLiked(card) {
    var api = fb();
    return api ? api.getVerdict(card.fbKey) === 'recommend' : false;
  }

  function isSkipped(card) {
    var api = fb();
    return api ? api.getVerdict(card.fbKey) === 'skip' : false;
  }

  function isStarred(card) {
    var api = fb();
    return (api && api.isStarred) ? api.isStarred(card.fbKey) : false;
  }

  function getCardComments(card) {
    var api = fb();
    return (api && api.getComments) ? api.getComments(card.fbKey) : [];
  }

  function getFollowMap() {
    var api = fb();
    var defs = (DATA && DATA.defaultFollowKeys) ? DATA.defaultFollowKeys : [];
    return (api && api.getMobileFollowMap) ? api.getMobileFollowMap(defs) : {};
  }

  function formatShortTime(iso) {
    var s = String(iso || '');
    if (s.length >= 16 && s.indexOf('T') === 10) {
      return s.slice(5, 10) + ' ' + s.slice(11, 16);
    }
    return s.slice(0, 16) || '刚刚';
  }

  function buildTextCoverHtml(card, tallMode) {
    var styleIdx = hashNum(card.id) % 5;
    var hlClasses = ['xhs-hl-warm', 'xhs-hl-rose', 'xhs-hl-mint', 'xhs-hl-blue', 'xhs-hl-warm'];
    var hlCls = hlClasses[styleIdx];
    var raw = (card.th || card.t || '').replace(/^观点[：:]\s*/, '').trim();
    var segs = raw.split(/[；。]/).filter(Boolean);
    var firstClause = (segs[0] || raw).trim();
    var commaParts = firstClause.split('，');
    var hookMain = firstClause.length <= 42 ? firstClause : commaParts.slice(0, 2).join('，');
    var hookRest = firstClause.length > 42 && commaParts.length > 2
      ? ('，' + commaParts.slice(2).join('，'))
      : (segs[1] ? ('；' + segs[1].trim()) : '');
    var secShort = SECTOR_SHORT[card.sec] || card.sec || '导读';
    var srcShort = (card.src || '一手信源').slice(0, 18);
    var extraStyle = tallMode ? 'padding:22px 18px;min-height:236px;' : '';
    var hookStyle = tallMode ? 'font-size:16.5px;-webkit-line-clamp:5;' : '';

    return '<div class="xhs-text-cover xhs-cover-s' + styleIdx + '" style="' + extraStyle + '">' +
      '<div class="xhs-cover-top">' +
        '<span class="xhs-cover-pill">' + esc(secShort) + '</span>' +
        '<span class="xhs-cover-date xhs-tabular">' + esc((card.d || '').slice(5)) + '</span>' +
      '</div>' +
      '<div class="xhs-cover-hook" style="' + hookStyle + '">' +
        '<span class="' + hlCls + '">' + esc(hookMain) + '</span>' +
        (hookRest ? '<span>' + esc(hookRest) + '</span>' : '') +
      '</div>' +
      '<div class="xhs-cover-foot">' +
        '<span class="xhs-trunc">@' + esc(card.en || card.sec) + '</span>' +
        '<span class="xhs-trunc">' + esc(srcShort) + '</span>' +
      '</div>' +
    '</div>';
  }

  function renderCardHtml(card) {
    var liked = isLiked(card);
    var cms = getCardComments(card);
    var frames = card.fr || [];
    var hasImg = frames.length > 0;
    var likeDisplay = liked ? '已赞' : (cms.length > 0 ? String(cms.length) : '赞');

    var mediaHtml = '';
    if (hasImg) {
      mediaHtml = '<div class="xhs-card-media">' +
        '<img src="' + esc(frames[0].s) + '" alt="' + esc(card.t) + '" loading="lazy" />' +
        (frames.length > 1
          ? '<span class="xhs-album-badge"><svg width="11" height="11" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4.5" y="4.5" width="9" height="9" rx="2"/><path d="M2.5 10.5v-7a1.5 1.5 0 0 1 1.5-1.5h7"/></svg><span class="xhs-tabular">' + frames.length + '</span></span>'
          : '') +
      '</div>';
    } else {
      mediaHtml = buildTextCoverHtml(card, false);
    }

    return '<article class="xhs-card" data-xhs-card="' + esc(card.id) + '">' +
      mediaHtml +
      '<div class="xhs-card-body">' +
        '<h3 class="xhs-card-title">' + esc(card.t) + '</h3>' +
        (cms.length > 0
          ? '<div class="xhs-card-cm-pill">💬 ' + esc(cms[0].text) + '</div>'
          : '') +
        '<div class="xhs-card-meta">' +
          '<button type="button" class="xhs-author-btn" data-xhs-ent="' + esc(card.ek) + '">' +
            avatarHtml(card.en || card.sec, 18) +
            '<span class="xhs-author-name">' + esc(card.en || card.sec) + '</span>' +
          '</button>' +
          '<button type="button" class="xhs-like-btn ' + (liked ? 'is-liked' : '') + '" data-xhs-like="' + esc(card.id) + '">' +
            heartSvg(liked, 14) +
            '<span class="xhs-tabular">' + esc(likeDisplay) + '</span>' +
          '</button>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function renderMasonryHtml(cards, limit) {
    var visible = (cards || []).filter(function (c) { return !isSkipped(c); });
    var total = visible.length;
    if (!total) {
      return '<div style="padding:56px 16px;text-align:center;font-size:12.5px;color:var(--xhs-muted);">暂无匹配笔记</div>';
    }
    var slice = limit ? visible.slice(0, limit) : visible;
    var colL = [];
    var colR = [];
    var hL = 0;
    var hR = 0;
    slice.forEach(function (c) {
      var est = ((c.fr && c.fr.length) ? 190 : 205) + (getCardComments(c).length ? 24 : 0);
      if (hL <= hR) {
        colL.push(renderCardHtml(c));
        hL += est;
      } else {
        colR.push(renderCardHtml(c));
        hR += est;
      }
    });
    var moreHtml = '';
    if (limit && total > limit) {
      moreHtml = '<div style="padding:4px 12px 22px;text-align:center;">' +
        '<button type="button" class="xhs-soft-chip" data-xhs-more="1">继续展开更多笔记（已露 ' + slice.length + ' / ' + total + ' 篇）</button>' +
      '</div>';
    }
    return '<div class="xhs-masonry">' +
      '<div class="xhs-col">' + colL.join('') + '</div>' +
      '<div class="xhs-col">' + colR.join('') + '</div>' +
    '</div>' + moreHtml;
  }

  function buildShellDom() {
    rootEl.innerHTML =
      '<div class="xhs-top-wrap">' +
        '<header class="xhs-topbar" id="xhs-topbar"></header>' +
        '<nav class="xhs-channel-bar xhs-no-sb" id="xhs-channels"></nav>' +
      '</div>' +
      '<div class="xhs-main-feed" id="xhs-main-feed"></div>' +
      '<footer class="xhs-bottombar" id="xhs-bottombar"></footer>' +
      '<section class="xhs-overlay xhs-z-profile is-hidden" id="xhs-ov-profile"></section>' +
      '<section class="xhs-overlay xhs-z-search is-hidden" id="xhs-ov-search"></section>' +
      '<section class="xhs-overlay xhs-z-detail is-hidden" id="xhs-ov-detail"></section>' +
      '<div class="xhs-overlay xhs-z-modal is-hidden" id="xhs-ov-modal"></div>';
  }

  function pushNavHistory(tag) {
    try {
      if (window.history && typeof window.history.pushState === 'function') {
        window.history.pushState({ xhsLayer: tag }, '');
      }
    } catch (_e) {}
  }

  function renderBars() {
    var topEl = document.getElementById('xhs-topbar');
    var chanEl = document.getElementById('xhs-channels');
    var botEl = document.getElementById('xhs-bottombar');
    if (!topEl || !chanEl || !botEl) return;

    if (state.mainTab === 'me') {
      topEl.innerHTML =
        '<a href="workbench/index.html" class="xhs-icon-btn" title="工作台"><svg width="17" height="17" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 10.4V8.5C2.7 8.1 2.2 5.9 3.6 4.6c.7-.7 1.6-.8 2.2-.6.5-1.3 1.3-1.8 2.2-1.8s1.7.5 2.2 1.8c.6-.2 1.5-.1 2.2.6 1.4 1.3.9 3.5-.9 3.9v1.9"/><rect x="4.5" y="10.4" width="7" height="3.2" rx="0.6"/></svg></a>' +
        '<span style="font-size:15.5px;font-weight:500;">我的投研笔记</span>' +
        '<button type="button" class="xhs-icon-btn" id="xhs-btn-search" aria-label="搜索">' + searchSvg(19) + '</button>';
      chanEl.classList.add('is-hidden');
    } else {
      topEl.innerHTML =
        '<button type="button" class="xhs-icon-btn" id="xhs-btn-star" aria-label="知识星图">' +
          '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="9" r="3"/><circle cx="11" cy="17" r="2.5"/><path d="M9.2 7.6l4.9 1M8.4 9.2l1.8 5.5M15.1 11.4l-2.6 3.5"/></svg>' +
        '</button>' +
        '<div class="xhs-top-tabs">' +
          '<button type="button" data-xhs-top="follow" class="xhs-top-tab ' + (state.mainTab === 'follow' ? 'is-active' : '') + '">关注<span class="xhs-unread-dot"></span></button>' +
          '<button type="button" data-xhs-top="discover" class="xhs-top-tab ' + (state.mainTab === 'discover' ? 'is-active' : '') + '">发现</button>' +
          '<button type="button" data-xhs-top="daily" class="xhs-top-tab ' + (state.mainTab === 'daily' ? 'is-active' : '') + '">最近更新</button>' +
        '</div>' +
        '<button type="button" class="xhs-icon-btn" id="xhs-btn-search" aria-label="搜索">' + searchSvg(19) + '</button>';

      if (state.mainTab === 'discover') {
        chanEl.classList.remove('is-hidden');
        var secs = ['全部'].concat((DATA.sectors || []).map(function (s) { return s.n; }));
        chanEl.innerHTML = secs.map(function (s) {
          return '<button type="button" data-xhs-sec="' + esc(s) + '" class="xhs-channel-btn ' + (state.sectorFilter === s ? 'is-active' : '') + '">' + esc(SECTOR_SHORT[s] || s) + '</button>';
        }).join('');
      } else if (state.mainTab === 'daily') {
        chanEl.classList.remove('is-hidden');
        var days = [{ id: 'all', lbl: '全部日报' }].concat((DATA.dailyDays || []).map(function (d) {
          return { id: d.d, lbl: d.m + ' (' + (d.cids || []).length + ')' };
        }));
        chanEl.innerHTML = days.map(function (d) {
          return '<button type="button" data-xhs-dd="' + esc(d.id) + '" class="xhs-channel-btn ' + (state.dailyDate === d.id ? 'is-active' : '') + '">' + esc(d.lbl) + '</button>';
        }).join('');
      } else {
        chanEl.classList.add('is-hidden');
      }
    }

    var allCms = (fb() && fb().getAllComments) ? fb().getAllComments().length : 0;
    botEl.innerHTML =
      '<button type="button" data-xhs-bot="discover" class="xhs-bot-tab ' + (state.mainTab === 'discover' ? 'is-active' : '') + '">首页</button>' +
      '<button type="button" data-xhs-bot="follow" class="xhs-bot-tab ' + (state.mainTab === 'follow' ? 'is-active' : '') + '">关注</button>' +
      '<button type="button" id="xhs-bot-plus" class="xhs-plus-btn" aria-label="写想法">' +
        '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>' +
      '</button>' +
      '<button type="button" data-xhs-bot="daily" class="xhs-bot-tab ' + (state.mainTab === 'daily' ? 'is-active' : '') + '">最近更新</button>' +
      '<button type="button" data-xhs-bot="me" class="xhs-bot-tab ' + (state.mainTab === 'me' ? 'is-active' : '') + '">我' +
        (allCms > 0 ? '<span class="xhs-badge-count xhs-tabular">' + allCms + '</span>' : '') +
      '</button>';

    topEl.querySelectorAll('[data-xhs-top]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.mainTab = b.getAttribute('data-xhs-top');
        window.scrollTo(0, 0);
        renderMain();
      });
    });
    var sBtn = document.getElementById('xhs-btn-search');
    if (sBtn) sBtn.addEventListener('click', function () { openSearch(); });
    var stBtn = document.getElementById('xhs-btn-star');
    if (stBtn) stBtn.addEventListener('click', function () { openSearch(); });

    chanEl.querySelectorAll('[data-xhs-sec]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.sectorFilter = b.getAttribute('data-xhs-sec');
        state.feedLimit = 26;
        window.scrollTo(0, 0);
        renderMain();
      });
    });
    chanEl.querySelectorAll('[data-xhs-dd]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.dailyDate = b.getAttribute('data-xhs-dd');
        window.scrollTo(0, 0);
        renderMain();
      });
    });
    botEl.querySelectorAll('[data-xhs-bot]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.mainTab = b.getAttribute('data-xhs-bot');
        window.scrollTo(0, 0);
        renderMain();
      });
    });
    document.getElementById('xhs-bot-plus').addEventListener('click', function () {
      var firstCard = (DATA.cards && DATA.cards[0]) ? DATA.cards[0].id : null;
      if (firstCard) openComposer(firstCard);
    });
  }

  function renderDiscoverHtml() {
    var filtered = (DATA.cards || []).filter(function (c) {
      return state.sectorFilter === '全部' || c.sec === state.sectorFilter;
    });
    return renderMasonryHtml(filtered, state.feedLimit);
  }

  function renderFollowHtml() {
    var fmap = getFollowMap();
    var allEnts = DATA.entities || [];
    var followedEnts = allEnts.filter(function (e) { return !!fmap[e.k]; });
    var storyEnts = followedEnts.slice(0, 24);

    var html = '<div class="xhs-story-strip xhs-no-sb">' +
      '<button type="button" class="xhs-story-item" id="xhs-btn-all-ents">' +
        '<span class="xhs-story-ring is-quiet"><span class="xhs-story-av" style="background-color:#eeeae1;color:#36342f;">+' + allEnts.length + '</span></span>' +
        '<span class="xhs-story-lbl">全部主体</span>' +
      '</button>' +
      storyEnts.map(function (ent, idx) {
        var av = avatarInfo(ent.n);
        return '<button type="button" class="xhs-story-item" data-xhs-ent="' + esc(ent.k) + '">' +
          '<span class="xhs-story-ring ' + (idx < 10 ? '' : 'is-quiet') + '">' +
            '<span class="xhs-story-av" style="background-color:' + av.bg + ';color:' + av.fg + ';">' + esc(av.label) + '</span>' +
          '</span>' +
          '<span class="xhs-story-lbl">' + esc(ent.n) + '</span>' +
        '</button>';
      }).join('') +
    '</div>';

    if (state.allEntitiesOpen) {
      html += '<div style="margin:6px 8px 10px;padding:12px;border-radius:16px;background-color:var(--xhs-surface);box-shadow:var(--xhs-card-shadow);">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">' +
          '<span style="font-size:13px;font-weight:500;">核心主体账号目录（默认关注 &gt;=5 篇共 ' + (DATA.defaultFollowKeys || []).length + ' 个）</span>' +
          '<button type="button" class="xhs-soft-chip" id="xhs-close-all-ents">收起</button>' +
        '</div>' +
        '<div style="display:flex;flex-direction:column;gap:8px;max-height:300px;overflow-y:auto;">' +
          allEnts.slice(0, 80).map(function (ent) {
            var isF = !!fmap[ent.k];
            return '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
              '<button type="button" class="xhs-author-btn" style="flex:1;" data-xhs-ent="' + esc(ent.k) + '">' +
                avatarHtml(ent.n, 32) +
                '<div style="text-align:left;min-width:0;">' +
                  '<div class="xhs-trunc" style="font-size:13px;font-weight:500;color:var(--xhs-ink);">' + esc(ent.n) + '</div>' +
                  '<div class="xhs-tabular" style="font-size:11px;color:var(--xhs-muted);">' + ent.cnt + ' 篇笔记 · ' + esc((ent.secs || []).slice(0, 2).join(' / ')) + '</div>' +
                '</div>' +
              '</button>' +
              '<button type="button" class="xhs-follow-pill ' + (isF ? 'is-followed' : '') + '" data-xhs-fent="' + esc(ent.k) + '">' + (isF ? '已关注' : '关注') + '</button>' +
            '</div>';
          }).join('') +
        '</div>' +
      '</div>';
    }

    var posts = (DATA.cards || []).filter(function (c) {
      if (fmap[c.ek]) return true;
      var eks = c.eks || [];
      for (var i = 0; i < eks.length; i += 1) {
        if (fmap[eks[i]]) return true;
      }
      return false;
    });

    html += '<div style="padding:4px 12px 2px;display:flex;align-items:center;justify-content:space-between;font-size:11.5px;color:var(--xhs-muted);">' +
      '<span class="xhs-tabular">已关注 ' + followedEnts.length + ' 个主体账号 · 点头像进账号主页</span>' +
      '<span class="xhs-tabular">共 ' + posts.length + ' 篇</span>' +
    '</div>';

    html += renderMasonryHtml(posts, state.followLimit);
    return html;
  }

  function renderDailyHtml() {
    var days = (DATA.dailyDays || []).filter(function (d) {
      return state.dailyDate === 'all' || d.d === state.dailyDate;
    });
    var html = '<div style="padding:6px 0 12px;">';
    days.forEach(function (day) {
      var dayCards = (day.cids || []).map(function (id) { return cardById[id]; }).filter(Boolean);
      if (!dayCards.length) return;
      html += '<section style="margin-bottom:10px;">' +
        '<div style="padding:6px 13px 2px;display:flex;align-items:center;justify-content:space-between;">' +
          '<div style="display:inline-flex;align-items:center;gap:7px;">' +
            '<span style="width:7px;height:7px;border-radius:999px;background-color:var(--xhs-red);"></span>' +
            '<span class="xhs-tabular" style="font-size:13.5px;font-weight:500;">' + esc(day.m) + ' · 当日收录</span>' +
          '</div>' +
          '<a href="daily/index.html" class="xhs-tabular" style="font-size:11.5px;color:var(--xhs-muted);">' + dayCards.length + ' 篇 · 归档 ↗</a>' +
        '</div>' +
        renderMasonryHtml(dayCards, 0) +
      '</section>';
    });
    html += '</div>';
    return html;
  }

  function renderMeHtml() {
    var api = fb();
    var fmap = getFollowMap();
    var followedEnts = (DATA.entities || []).filter(function (e) { return !!fmap[e.k]; });
    var likedCards = (DATA.cards || []).filter(function (c) { return isLiked(c); });
    var starredCards = (DATA.cards || []).filter(function (c) { return isStarred(c); });
    var allCms = (api && api.getAllComments) ? api.getAllComments() : [];
    var hasToken = Boolean(api && api.getToken && api.getToken());

    var html = '<div style="background-color:var(--xhs-surface);padding:14px 16px 16px;border-radius:0 0 20px 20px;box-shadow:var(--xhs-card-shadow);margin-bottom:8px;">' +
      '<div style="display:flex;align-items:center;gap:13px;">' +
        '<span class="xhs-avatar" style="width:56px;height:56px;font-size:20px;background-color:#fae6e9;color:#ff2442;">研</span>' +
        '<div style="flex:1;min-width:0;">' +
          '<div style="font-size:17px;font-weight:500;">我的投研笔记</div>' +
          '<div style="font-size:11.5px;color:var(--xhs-muted);margin-top:2px;">' +
            (hasToken ? '已连接 GitHub research-annotations 跨端同步' : '当前保存在本机浏览器 · 可配置 Token 开启跨端同步') +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div style="margin-top:14px;display:flex;align-items:center;gap:24px;">' +
        '<div><div class="xhs-tabular" style="font-size:15px;font-weight:500;">' + followedEnts.length + '</div><div style="font-size:11px;color:var(--xhs-muted);">关注主体</div></div>' +
        '<div><div class="xhs-tabular" style="font-size:15px;font-weight:500;">' + likedCards.length + '</div><div style="font-size:11px;color:var(--xhs-muted);">赞过推荐</div></div>' +
        '<div><div class="xhs-tabular" style="font-size:15px;font-weight:500;">' + starredCards.length + '</div><div style="font-size:11px;color:var(--xhs-muted);">收藏</div></div>' +
        '<div><div class="xhs-tabular" style="font-size:15px;font-weight:500;color:var(--xhs-red);">' + allCms.length + '</div><div style="font-size:11px;color:var(--xhs-muted);">评论想法</div></div>' +
      '</div>' +
      '<div style="margin-top:12px;display:flex;gap:6px;align-items:center;">' +
        '<input id="xhs-token-inp" type="password" placeholder="' + (hasToken ? '已配置 rw-feedback-token（输入新值可更新）' : '粘贴 GitHub Token 同步至 research-annotations') + '" style="flex:1;height:32px;border:0;border-radius:999px;background-color:var(--xhs-pill);padding:0 12px;font-size:12px;" />' +
        '<button type="button" id="xhs-token-save" class="xhs-soft-chip" style="height:32px;">' + (hasToken ? '同步' : '保存') + '</button>' +
      '</div>' +
      (state.syncHint ? '<div style="margin-top:6px;font-size:11px;color:var(--xhs-sub);">' + esc(state.syncHint) + '</div>' : '') +
      '<div style="margin-top:13px;display:flex;gap:7px;overflow-x:auto;" class="xhs-no-sb">' +
        '<button type="button" data-xhs-metab="comments" class="xhs-soft-chip ' + (state.meSubTab === 'comments' ? 'is-selected' : '') + '">评论想法 ' + allCms.length + '</button>' +
        '<button type="button" data-xhs-metab="liked" class="xhs-soft-chip ' + (state.meSubTab === 'liked' ? 'is-selected' : '') + '">赞过 ' + likedCards.length + '</button>' +
        '<button type="button" data-xhs-metab="starred" class="xhs-soft-chip ' + (state.meSubTab === 'starred' ? 'is-selected' : '') + '">收藏 ' + starredCards.length + '</button>' +
        '<button type="button" data-xhs-metab="entities" class="xhs-soft-chip ' + (state.meSubTab === 'entities' ? 'is-selected' : '') + '">关注账号 ' + followedEnts.length + '</button>' +
      '</div>' +
    '</div>';

    if (state.meSubTab === 'comments') {
      if (!allCms.length) {
        html += '<div style="padding:44px 16px;text-align:center;font-size:12.5px;color:var(--xhs-muted);">还没有写过评论，点任意笔记底部「说点什么」即可记录想法</div>';
      } else {
        html += '<div style="padding:0 9px 18px;display:flex;flex-direction:column;gap:8px;">' +
          allCms.map(function (row) {
            var c = cardByFbKey[row.target_key];
            var ttl = (c && c.t) || (row.entry && row.entry.title) || row.target_key;
            return '<div style="background-color:var(--xhs-surface);border-radius:15px;padding:12px 13px;box-shadow:var(--xhs-card-shadow);cursor:pointer;" ' + (c ? 'data-xhs-card="' + esc(c.id) + '"' : '') + '>' +
              '<div style="display:flex;align-items:center;justify-content:space-between;font-size:11px;color:var(--xhs-muted);margin-bottom:5px;">' +
                '<span class="xhs-tabular">' + esc(formatShortTime(row.comment.created_at)) + '</span>' +
                '<span style="color:var(--xhs-red);">查看笔记 →</span>' +
              '</div>' +
              '<div style="font-size:13.8px;line-height:1.55;color:var(--xhs-ink);">' + esc(row.comment.text) + '</div>' +
              '<div class="xhs-trunc" style="margin-top:7px;padding:5px 9px;border-radius:9px;background-color:var(--xhs-bg);font-size:11.5px;color:var(--xhs-sub);">关联：' + esc(ttl) + '</div>' +
            '</div>';
          }).join('') +
        '</div>';
      }
    } else if (state.meSubTab === 'liked') {
      html += renderMasonryHtml(likedCards, 0);
    } else if (state.meSubTab === 'starred') {
      html += renderMasonryHtml(starredCards, 0);
    } else {
      html += '<div style="padding:0 9px 18px;display:flex;flex-direction:column;gap:7px;">' +
        followedEnts.map(function (ent) {
          return '<div style="background-color:var(--xhs-surface);border-radius:15px;padding:10px 12px;box-shadow:var(--xhs-card-shadow);display:flex;align-items:center;justify-content:space-between;gap:10px;">' +
            '<button type="button" class="xhs-author-btn" style="flex:1;" data-xhs-ent="' + esc(ent.k) + '">' +
              avatarHtml(ent.n, 38) +
              '<div style="text-align:left;min-width:0;">' +
                '<div class="xhs-trunc" style="font-size:13.5px;font-weight:500;color:var(--xhs-ink);">' + esc(ent.n) + '</div>' +
                '<div class="xhs-tabular" style="font-size:11.5px;color:var(--xhs-muted);">' + ent.cnt + ' 篇笔记 · ' + esc((ent.secs || []).slice(0, 2).join(' / ')) + '</div>' +
              '</div>' +
            '</button>' +
            '<button type="button" class="xhs-follow-pill is-followed" data-xhs-fent="' + esc(ent.k) + '">已关注</button>' +
          '</div>';
        }).join('') +
      '</div>';
    }
    return html;
  }

  function bindDelegatedActions(scope) {
    if (!scope) return;
    scope.querySelectorAll('[data-xhs-card]').forEach(function (el) {
      el.addEventListener('click', function (ev) {
        if (ev.target.closest('[data-xhs-ent]') || ev.target.closest('[data-xhs-like]')) return;
        openDetail(el.getAttribute('data-xhs-card'));
      });
    });
    scope.querySelectorAll('[data-xhs-ent]').forEach(function (el) {
      el.addEventListener('click', function (ev) {
        ev.stopPropagation();
        var ek = el.getAttribute('data-xhs-ent');
        if (ek) openEntityProfile(ek);
      });
    });
    scope.querySelectorAll('[data-xhs-like]').forEach(function (el) {
      el.addEventListener('click', function (ev) {
        ev.stopPropagation();
        var cid = el.getAttribute('data-xhs-like');
        var card = cardById[cid];
        var api = fb();
        if (!card || !api) return;
        var next = isLiked(card) ? 'clear' : 'recommend';
        api.setVerdict(cardMetaForFeedback(card), next);
        refreshVisibleViews();
      });
    });
    scope.querySelectorAll('[data-xhs-fent]').forEach(function (el) {
      el.addEventListener('click', function (ev) {
        ev.stopPropagation();
        var ek = el.getAttribute('data-xhs-fent');
        var api = fb();
        if (!ek || !api || !api.setEntityFollowed) return;
        var fmap = getFollowMap();
        api.setEntityFollowed(ek, !fmap[ek]);
        refreshVisibleViews();
      });
    });
    scope.querySelectorAll('[data-xhs-more]').forEach(function (el) {
      el.addEventListener('click', function () {
        if (state.mainTab === 'follow') state.followLimit += 26;
        else state.feedLimit += 26;
        renderMain();
      });
    });
    scope.querySelectorAll('[data-xhs-metab]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.meSubTab = el.getAttribute('data-xhs-metab');
        renderMain();
      });
    });
    var btnAll = scope.querySelector('#xhs-btn-all-ents');
    if (btnAll) btnAll.addEventListener('click', function () {
      state.allEntitiesOpen = !state.allEntitiesOpen;
      renderMain();
    });
    var btnCloseAll = scope.querySelector('#xhs-close-all-ents');
    if (btnCloseAll) btnCloseAll.addEventListener('click', function () {
      state.allEntitiesOpen = false;
      renderMain();
    });
    var btnSaveTk = scope.querySelector('#xhs-token-save');
    if (btnSaveTk) btnSaveTk.addEventListener('click', function () {
      var inp = scope.querySelector('#xhs-token-inp');
      var api = fb();
      if (!api) return;
      var val = inp ? inp.value.trim() : '';
      if (val && api.setToken) {
        state.syncHint = '正在同步至 research-annotations…';
        renderMain();
        api.setToken(val).then(function (st) {
          state.syncHint = st === 'synced' ? '已同步至 GitHub research-annotations' : 'Token 已保存本机，待网络重试';
          renderMain();
        });
      } else if (api.getToken && api.getToken() && api.syncFromRemote) {
        state.syncHint = '正在拉取远端同步…';
        renderMain();
        api.syncFromRemote().then(function () {
          state.syncHint = '已与远端 feedback/ledger.json 合并完成';
          refreshVisibleViews();
        });
      }
    });
  }

  function renderMain() {
    renderBars();
    var feedEl = document.getElementById('xhs-main-feed');
    if (!feedEl) return;
    if (state.mainTab === 'discover') feedEl.innerHTML = renderDiscoverHtml();
    else if (state.mainTab === 'follow') feedEl.innerHTML = renderFollowHtml();
    else if (state.mainTab === 'daily') feedEl.innerHTML = renderDailyHtml();
    else feedEl.innerHTML = renderMeHtml();
    bindDelegatedActions(feedEl);
  }

  // ================= ENTITY CREATOR ACCOUNT PROFILE =================
  function findEntityRecord(ek) {
    if (entityByKey[ek]) return entityByKey[ek];
    var matching = (DATA.cards || []).filter(function (c) { return c.ek === ek; });
    var sample = matching[0];
    return {
      k: ek,
      n: sample ? sample.en : ek,
      cnt: matching.length,
      secs: sample ? [sample.sec] : ['具身智能'],
      d: sample ? sample.d : DATA.generatedAt,
      u: ''
    };
  }

  function openEntityProfile(ek) {
    state.activeEntityKey = ek;
    state.profileSubTab = 'notes';
    pushNavHistory('profile');
    renderEntityProfile();
    document.getElementById('xhs-ov-profile').classList.remove('is-hidden');
  }

  function closeEntityProfile() {
    state.activeEntityKey = null;
    document.getElementById('xhs-ov-profile').classList.add('is-hidden');
  }

  function renderEntityProfile() {
    var el = document.getElementById('xhs-ov-profile');
    if (!el || !state.activeEntityKey) return;
    var ent = findEntityRecord(state.activeEntityKey);
    var fmap = getFollowMap();
    var isF = !!fmap[ent.k];
    var av = avatarInfo(ent.n);

    var entCards = (DATA.cards || []).filter(function (c) {
      return c.ek === ent.k || (c.eks && c.eks.indexOf(ent.k) !== -1);
    });
    var chartCards = entCards.filter(function (c) { return c.fr && c.fr.length > 0; });
    var shown = state.profileSubTab === 'charts' ? chartCards : entCards;

    el.innerHTML =
      '<div class="xhs-prof-hero">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">' +
          '<button type="button" id="xhs-prof-back" style="width:32px;height:32px;border-radius:999px;background-color:rgba(255,255,255,0.12);color:#fff;border:0;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;">' + backSvg() + '</button>' +
          '<div style="display:flex;align-items:center;gap:8px;">' +
            (ent.u ? '<a href="' + esc(ent.u) + '" style="height:28px;padding:0 11px;border-radius:999px;background-color:rgba(255,255,255,0.12);color:#fff;font-size:11.5px;display:inline-flex;align-items:center;">主体档案 ↗</a>' : '') +
            '<button type="button" id="xhs-prof-srch" style="width:32px;height:32px;border-radius:999px;background-color:rgba(255,255,255,0.12);color:#fff;border:0;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;">' + searchSvg(16) + '</button>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:14px;">' +
          '<span class="xhs-avatar" style="width:66px;height:66px;font-size:21px;background-color:' + av.bg + ';color:' + av.fg + ';border:2.5px solid rgba(255,255,255,0.9);">' + esc(av.label) + '</span>' +
          '<div style="min-width:0;flex:1;">' +
            '<h2 class="xhs-trunc" style="margin:0;font-size:19px;font-weight:500;color:#fff;">' + esc(ent.n) + '</h2>' +
            '<div class="xhs-tabular" style="font-size:11.5px;color:rgba(255,255,255,0.68);margin-top:3px;">主体号：rw_' + esc(ent.k.slice(0, 18)) + ' · 更新于 ' + esc(ent.d || DATA.generatedAt) + '</div>' +
          '</div>' +
        '</div>' +
        '<p style="margin:11px 0 9px;font-size:12.5px;line-height:1.55;color:rgba(255,255,255,0.86);">ResearchWorkbench 已收录该主体 ' + entCards.length + ' 篇一手技术与商业拆解导读，覆盖 ' + esc((ent.secs || []).join('、') || '核心赛道') + '。</p>' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:13px;">' +
          (ent.secs || []).map(function (s) {
            return '<span style="padding:2px 9px;border-radius:999px;background-color:rgba(255,255,255,0.12);font-size:11px;color:rgba(255,255,255,0.9);">#' + esc(SECTOR_SHORT[s] || s) + '</span>';
          }).join('') +
        '</div>' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">' +
          '<div style="display:flex;align-items:center;gap:20px;">' +
            '<div><div class="xhs-tabular" style="font-size:15px;font-weight:500;">' + entCards.length + '</div><div style="font-size:11px;color:rgba(255,255,255,0.65);">笔记</div></div>' +
            '<div><div class="xhs-tabular" style="font-size:15px;font-weight:500;">' + ((ent.secs || []).length || 1) + '</div><div style="font-size:11px;color:rgba(255,255,255,0.65);">关联赛道</div></div>' +
            '<div><div class="xhs-tabular" style="font-size:15px;font-weight:500;">' + chartCards.length + '</div><div style="font-size:11px;color:rgba(255,255,255,0.65);">含图表</div></div>' +
          '</div>' +
          '<div style="display:flex;align-items:center;gap:8px;">' +
            '<button type="button" id="xhs-prof-follow" class="xhs-follow-pill on-dark ' + (isF ? 'is-followed' : '') + '" style="height:31px;padding:0 18px;">' + (isF ? '已关注' : '关注') + '</button>' +
            (entCards[0] ? '<button type="button" id="xhs-prof-write" style="height:31px;padding:0 12px;border-radius:999px;background-color:rgba(255,255,255,0.14);color:#fff;font-size:12px;border:0;cursor:pointer;">写想法</button>' : '') +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="xhs-prof-sheet">' +
        '<div class="xhs-prof-tabs">' +
          '<button type="button" data-xhs-ptab="notes" class="xhs-top-tab ' + (state.profileSubTab === 'notes' ? 'is-active' : '') + '" style="font-size:14px;">笔记 <span class="xhs-tabular" style="font-size:12px;">' + entCards.length + '</span></button>' +
          '<button type="button" data-xhs-ptab="charts" class="xhs-top-tab ' + (state.profileSubTab === 'charts' ? 'is-active' : '') + '" style="font-size:14px;">含图表 <span class="xhs-tabular" style="font-size:12px;">' + chartCards.length + '</span></button>' +
        '</div>' +
        '<div style="flex:1;overflow-y:auto;" class="xhs-no-sb" id="xhs-prof-list">' +
          renderMasonryHtml(shown, 60) +
        '</div>' +
      '</div>';

    document.getElementById('xhs-prof-back').addEventListener('click', closeEntityProfile);
    document.getElementById('xhs-prof-srch').addEventListener('click', function () { openSearch(ent.n); });
    document.getElementById('xhs-prof-follow').addEventListener('click', function () {
      if (fb() && fb().setEntityFollowed) {
        fb().setEntityFollowed(ent.k, !isF);
        renderEntityProfile();
        renderMain();
      }
    });
    var wBtn = document.getElementById('xhs-prof-write');
    if (wBtn && entCards[0]) wBtn.addEventListener('click', function () { openComposer(entCards[0].id); });
    el.querySelectorAll('[data-xhs-ptab]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.profileSubTab = b.getAttribute('data-xhs-ptab');
        renderEntityProfile();
      });
    });
    bindDelegatedActions(document.getElementById('xhs-prof-list'));
  }

  // ================= SEARCH + ZOOMABLE BUBBLE CONSTELLATION =================
  function buildBubbleSvg() {
    var cst = CONSTELLATION || { w: 1000, h: 640, washes: [], hubs: [], hubEdges: [] };
    var W = cst.w || 1000;
    var H = cst.h || 640;
    var z = state.mapZoom;
    var vw = W / z;
    var vh = H / z;
    var vx = (W - vw) / 2 - state.mapPanX;
    var vy = (H - vh) / 2 - state.mapPanY;
    var q = state.searchQuery.trim().toLowerCase();
    var selKey = state.selectedBubbleKey;

    var washes = (cst.washes || []).map(function (w) {
      var col = ARM_COLORS[(w.arm || 0) % ARM_COLORS.length];
      var op = w.layer === 1 ? '0.15' : '0.09';
      return '<path d="' + (w.d || '') + '" fill="' + col + '" fill-opacity="' + op + '" />';
    }).join('');

    var hubByIdx = {};
    (cst.hubs || []).forEach(function (h) { hubByIdx[h.i] = h; });

    var edges = (cst.hubEdges || []).map(function (ed) {
      var a = hubByIdx[ed.a];
      var b = hubByIdx[ed.b];
      if (!a || !b) return '';
      return '<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="#8c867a" stroke-opacity="0.24" stroke-width="1.2" />';
    }).join('');

    // Order hubs so selected hub claims label space first, then highest-count hubs, culling label collisions
    var hubList = (cst.hubs || []).map(function (h) {
      var hKey = String(h.name || '').toLowerCase().replace(/[^a-z0-9\u4e00-\u9fa5]/g, '');
      var isSel = Boolean((selKey && (hKey === selKey || hKey.indexOf(selKey) !== -1)) ||
                  (q && String(h.name || '').toLowerCase().indexOf(q) !== -1));
      return { h: h, hKey: hKey, isSel: isSel };
    });
    var placedBoxes = [];
    var labelAllowed = {};
    hubList.slice().sort(function (a, b) {
      return (b.isSel ? 1 : 0) - (a.isSel ? 1 : 0) || ((b.h.cnt || 0) - (a.h.cnt || 0));
    }).forEach(function (item) {
      var h = item.h;
      var want = item.isSel || z >= 1.45 || h.showLbl || (h.cnt || 0) >= 12;
      if (!want) return;
      var lbl = h.short || (h.name || '').slice(0, 16);
      var fs = (item.isSel ? 19 : 15) / Math.pow(z, 0.35);
      var r = Math.max(7.5, (h.r || 8) * 1.15);
      var estW = 0;
      for (var ci = 0; ci < lbl.length; ci += 1) estW += lbl.charCodeAt(ci) > 127 ? fs * 1.02 : fs * 0.58;
      var bx0 = h.x - estW * 0.5 - 4;
      var bx1 = h.x + estW * 0.5 + 4;
      var by1 = h.y - r - 4;
      var by0 = by1 - fs - 3;
      if (!item.isSel) {
        for (var bi = 0; bi < placedBoxes.length; bi += 1) {
          var pb = placedBoxes[bi];
          if (bx0 < pb.x1 && bx1 > pb.x0 && by0 < pb.y1 && by1 > pb.y0) return;
        }
      }
      placedBoxes.push({ x0: bx0, x1: bx1, y0: by0, y1: by1 });
      labelAllowed[h.i] = { lbl: lbl, fs: fs.toFixed(1), y: (h.y - r - 6).toFixed(1) };
    });

    var hubs = hubList.map(function (item) {
      var h = item.h;
      var isSel = item.isSel;
      var col = ARM_COLORS[(h.arm || 0) % ARM_COLORS.length];
      var r = Math.max(7.5, (h.r || 8) * 1.15);
      var lInfo = labelAllowed[h.i];
      return '<g style="cursor:pointer;" data-hub-name="' + esc(h.name) + '" data-hub-key="' + esc(item.hKey) + '">' +
        (isSel ? '<circle cx="' + h.x + '" cy="' + h.y + '" r="' + (r + 9).toFixed(1) + '" fill="#ff2442" fill-opacity="0.18" />' : '') +
        '<circle cx="' + h.x + '" cy="' + h.y + '" r="' + r.toFixed(1) + '" fill="' + (isSel ? '#ff2442' : col) + '" fill-opacity="' + (isSel ? '0.94' : '0.78') + '" />' +
        (lInfo
          ? '<text x="' + h.x + '" y="' + lInfo.y + '" text-anchor="middle" font-size="' + lInfo.fs + '" fill="' + (isSel ? '#1f1e1b' : '#534f46') + '" font-weight="' + (isSel ? '500' : '400') + '">' + esc(lInfo.lbl) + '</text>'
          : '') +
      '</g>';
    }).join('');

    return '<svg id="xhs-bubble-svg" viewBox="' + vx.toFixed(1) + ' ' + vy.toFixed(1) + ' ' + vw.toFixed(1) + ' ' + vh.toFixed(1) + '" style="width:100%;height:212px;display:block;border-radius:12px;background-color:#faf8f3;touch-action:none;">' +
      washes + edges + hubs +
    '</svg>';
  }

  function openSearch(prefill) {
    state.searchOpen = true;
    if (typeof prefill === 'string') state.searchQuery = prefill;
    pushNavHistory('search');
    renderSearchPage();
    document.getElementById('xhs-ov-search').classList.remove('is-hidden');
  }

  function closeSearch() {
    state.searchOpen = false;
    document.getElementById('xhs-ov-search').classList.add('is-hidden');
  }

  function renderSearchPage() {
    var el = document.getElementById('xhs-ov-search');
    if (!el || !state.searchOpen) return;

    var hotTags = (DATA.entities || []).slice(0, 6).map(function (e) { return e.n; });
    var q = state.searchQuery.trim().toLowerCase();
    var fmap = getFollowMap();

    var matchedEnt = (DATA.entities || []).find(function (e) {
      if (q) return e.n.toLowerCase().indexOf(q) !== -1 || e.k.indexOf(q) !== -1;
      return e.k === state.selectedBubbleKey || e.n.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fa5]/g, '') === state.selectedBubbleKey;
    }) || (DATA.entities && DATA.entities[0]);

    var matchedCards = (DATA.cards || []).filter(function (c) {
      if (q) {
        var hay = (c.t + ' ' + c.th + ' ' + c.en + ' ' + c.sec + ' ' + c.src).toLowerCase();
        return hay.indexOf(q) !== -1;
      }
      if (!matchedEnt) return true;
      return c.ek === matchedEnt.k || (c.eks && c.eks.indexOf(matchedEnt.k) !== -1);
    });

    el.innerHTML =
      '<div class="xhs-search-head">' +
        '<button type="button" id="xhs-srch-back" class="xhs-icon-btn">' + backSvg() + '</button>' +
        '<div class="xhs-search-pill">' +
          '<span style="color:var(--xhs-muted);display:inline-flex;">' + searchSvg(15) + '</span>' +
          '<input id="xhs-srch-inp" type="text" value="' + esc(state.searchQuery) + '" placeholder="搜全部 ' + (DATA.cards || []).length + ' 篇笔记、主体账号或观点..." />' +
          (state.searchQuery ? '<button type="button" id="xhs-srch-clr" style="width:17px;height:17px;border-radius:999px;background-color:rgba(0,0,0,0.16);color:#fff;font-size:11px;border:0;cursor:pointer;padding:0;">×</button>' : '') +
        '</div>' +
        '<button type="button" id="xhs-srch-go" style="border:0;background:transparent;color:var(--xhs-red);font-size:14px;font-weight:500;cursor:pointer;padding:0 4px;">搜索</button>' +
      '</div>' +
      '<div style="flex:1;overflow-y:auto;background-color:var(--xhs-bg);" class="xhs-no-sb" id="xhs-srch-scroll">' +
        '<div style="background-color:var(--xhs-surface);padding:6px 13px 12px;border-radius:0 0 18px 18px;">' +
          '<div style="font-size:11.5px;color:var(--xhs-muted);margin-bottom:7px;">高频主体与话题</div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:6px;">' +
            hotTags.map(function (t) {
              var act = (state.searchQuery.trim().toLowerCase() === t.toLowerCase()) || (!q && matchedEnt && matchedEnt.n === t);
              return '<button type="button" data-xhs-hot="' + esc(t) + '" class="xhs-soft-chip ' + (act ? 'is-selected' : '') + '">' + esc(t) + '</button>';
            }).join('') +
          '</div>' +
        '</div>' +

        '<div class="xhs-bubble-card">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">' +
            '<div>' +
              '<div style="font-size:13px;font-weight:500;">全站知识星图 · 点气泡筛笔记</div>' +
              '<div style="font-size:11px;color:var(--xhs-muted);">双指/按钮缩放，点任意核心枢纽联动下方笔记</div>' +
            '</div>' +
            '<div style="display:flex;align-items:center;gap:4px;">' +
              '<button type="button" id="xhs-z-out" class="xhs-soft-chip" style="padding:4px 9px;">−</button>' +
              '<span class="xhs-tabular" style="font-size:11px;color:var(--xhs-sub);padding:0 2px;">' + state.mapZoom.toFixed(1) + '×</span>' +
              '<button type="button" id="xhs-z-in" class="xhs-soft-chip" style="padding:4px 9px;">+</button>' +
              '<button type="button" id="xhs-z-rst" class="xhs-soft-chip" style="padding:4px 9px;font-size:11px;">重置</button>' +
            '</div>' +
          '</div>' +
          '<div id="xhs-bubble-wrap">' + buildBubbleSvg() + '</div>' +
        '</div>' +

        (matchedEnt
          ? '<div class="xhs-acct-hit">' +
              '<button type="button" class="xhs-author-btn" style="flex:1;" data-xhs-ent="' + esc(matchedEnt.k) + '">' +
                avatarHtml(matchedEnt.n, 40) +
                '<div style="text-align:left;min-width:0;">' +
                  '<div style="display:flex;align-items:center;gap:6px;">' +
                    '<span class="xhs-trunc" style="font-size:13.5px;font-weight:500;color:var(--xhs-ink);">' + esc(matchedEnt.n) + '</span>' +
                    '<span style="padding:1px 6px;border-radius:999px;background-color:var(--xhs-red-soft);color:var(--xhs-red);font-size:10px;flex-shrink:0;">主体账号</span>' +
                  '</div>' +
                  '<div class="xhs-tabular" style="font-size:11.5px;color:var(--xhs-muted);">' + matchedEnt.cnt + ' 篇关联笔记 · 点此进账号主页</div>' +
                '</div>' +
              '</button>' +
              '<button type="button" class="xhs-follow-pill ' + (fmap[matchedEnt.k] ? 'is-followed' : '') + '" data-xhs-fent="' + esc(matchedEnt.k) + '">' + (fmap[matchedEnt.k] ? '已关注' : '关注') + '</button>' +
            '</div>'
          : '') +

        '<div style="padding:3px 13px 1px;display:flex;align-items:center;justify-content:space-between;font-size:11.5px;color:var(--xhs-sub);">' +
          '<span>匹配笔记' + (q ? '（' + esc(state.searchQuery) + '）' : (matchedEnt ? '（' + esc(matchedEnt.n) + '）' : '')) + '</span>' +
          '<span class="xhs-tabular">' + matchedCards.length + ' 篇</span>' +
        '</div>' +
        renderMasonryHtml(matchedCards, 40) +
      '</div>';

    document.getElementById('xhs-srch-back').addEventListener('click', closeSearch);
    var inp = document.getElementById('xhs-srch-inp');
    document.getElementById('xhs-srch-go').addEventListener('click', function () {
      state.searchQuery = inp.value;
      renderSearchPage();
    });
    inp.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter') {
        state.searchQuery = inp.value;
        renderSearchPage();
      }
    });
    var clr = document.getElementById('xhs-srch-clr');
    if (clr) clr.addEventListener('click', function () {
      state.searchQuery = '';
      renderSearchPage();
    });
    el.querySelectorAll('[data-xhs-hot]').forEach(function (b) {
      b.addEventListener('click', function () {
        var t = b.getAttribute('data-xhs-hot');
        state.searchQuery = t;
        state.selectedBubbleKey = t.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fa5]/g, '');
        renderSearchPage();
      });
    });
    document.getElementById('xhs-z-in').addEventListener('click', function () {
      state.mapZoom = Math.min(2.8, +(state.mapZoom + 0.35).toFixed(2));
      renderSearchPage();
    });
    document.getElementById('xhs-z-out').addEventListener('click', function () {
      state.mapZoom = Math.max(1.0, +(state.mapZoom - 0.35).toFixed(2));
      if (state.mapZoom <= 1.02) { state.mapPanX = 0; state.mapPanY = 0; }
      renderSearchPage();
    });
    document.getElementById('xhs-z-rst').addEventListener('click', function () {
      state.mapZoom = 1.15;
      state.mapPanX = 0;
      state.mapPanY = 0;
      state.searchQuery = '';
      renderSearchPage();
    });
    el.querySelectorAll('[data-hub-name]').forEach(function (g) {
      g.addEventListener('click', function () {
        state.selectedBubbleKey = g.getAttribute('data-hub-key');
        state.searchQuery = g.getAttribute('data-hub-name');
        renderSearchPage();
      });
    });

    // Drag to pan bubble SVG when zoomed
    var svg = document.getElementById('xhs-bubble-svg');
    if (svg) {
      var dragStart = null;
      svg.addEventListener('pointerdown', function (ev) {
        if (ev.target.closest('[data-hub-name]')) return;
        dragStart = { x: ev.clientX, y: ev.clientY, px: state.mapPanX, py: state.mapPanY };
      });
      svg.addEventListener('pointermove', function (ev) {
        if (!dragStart || state.mapZoom <= 1.02) return;
        var scale = (1000 / state.mapZoom) / Math.max(240, svg.clientWidth || 340);
        state.mapPanX = Math.max(-320, Math.min(320, dragStart.px + (ev.clientX - dragStart.x) * scale));
        state.mapPanY = Math.max(-220, Math.min(220, dragStart.py + (ev.clientY - dragStart.y) * scale));
        var cst = CONSTELLATION || { w: 1000, h: 640 };
        var vw = (cst.w || 1000) / state.mapZoom;
        var vh = (cst.h || 640) / state.mapZoom;
        var vx = ((cst.w || 1000) - vw) / 2 - state.mapPanX;
        var vy = ((cst.h || 640) - vh) / 2 - state.mapPanY;
        svg.setAttribute('viewBox', vx.toFixed(1) + ' ' + vy.toFixed(1) + ' ' + vw.toFixed(1) + ' ' + vh.toFixed(1));
      });
      svg.addEventListener('pointerup', function () { dragStart = null; });
      svg.addEventListener('pointercancel', function () { dragStart = null; });
    }

    bindDelegatedActions(document.getElementById('xhs-srch-scroll'));
  }

  // ================= NOTE DETAIL + FULL MARKDOWN BODY + INLINE COMMENTS =================
  function parseCleanMdBlocks(mdRaw) {
    var txt = String(mdRaw || '')
      .replace(/^\s*---\r?\n[\s\S]*?\r?\n---\r?\n/, '')
      .replace(/<!--[\s\S]*?-->/g, '');
    var lines = txt.split(/\r?\n/);
    var blocks = [];
    var inCode = false;
    var badTokens = ['digest-material-', '本地原件归档', '固定材料版本', '用户关注点（TG）', '全站普查', '抓取回执', '有来源缺口', '无来源缺口'];

    for (var i = 0; i < lines.length; i += 1) {
      var ls = lines[i].trim();
      if (ls.indexOf('```') === 0) { inCode = !inCode; continue; }
      if (inCode || !ls) continue;
      if (ls.indexOf('# ') === 0 || ls === '---' || ls.indexOf('![') === 0 || ls.indexOf('<') === 0 || ls.indexOf('|') === 0) continue;
      if (/^\d{4}-\d{2}-\d{2}\s*·/.test(ls)) continue;
      var skip = false;
      for (var b = 0; b < badTokens.length; b += 1) {
        if (ls.indexOf(badTokens[b]) !== -1) { skip = true; break; }
      }
      if (skip) continue;

      if (ls.indexOf('## ') === 0 || ls.indexOf('### ') === 0) {
        var hTxt = ls.replace(/^#{2,3}\s+/, '').replace(/==/g, '').replace(/\*\*([^*]+)\*\*/g, '$1').trim();
        if (hTxt && hTxt !== '来源与链接') blocks.push({ kind: 'h', text: hTxt });
        continue;
      }
      ls = ls.replace(/^>\s*\[![A-Z]+\]\s*/, '')
             .replace(/^>\s*/, '')
             .replace(/^[-*•]\s+/, '')
             .replace(/\\(\$|>|_|\*)/g, '$1')
             .replace(/==/g, '')
             .replace(/\*\*([^*]+)\*\*/g, '$1')
             .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
             .replace(/`([^`]+)`/g, '$1')
             .trim();
      if (ls.length >= 10 && !/^https?:\/\/\S+$/.test(ls)) {
        blocks.push({ kind: 'p', text: ls });
      }
      if (blocks.length >= 12) break;
    }
    return blocks;
  }

  function openDetail(cardId) {
    var card = cardById[cardId];
    if (!card) return;
    state.activeCardId = cardId;
    state.carouselIdx = 0;
    pushNavHistory('detail');
    renderDetailPage();
    document.getElementById('xhs-ov-detail').classList.remove('is-hidden');

    if (card.md && !mdCache[card.id]) {
      fetch(card.md).then(function (r) {
        return r.ok ? r.text() : '';
      }).then(function (raw) {
        if (!raw) return;
        mdCache[card.id] = parseCleanMdBlocks(raw);
        if (state.activeCardId === card.id) renderDetailPage();
      }).catch(function () {});
    }
  }

  function closeDetail() {
    state.activeCardId = null;
    document.getElementById('xhs-ov-detail').classList.add('is-hidden');
  }

  function renderDetailPage() {
    var el = document.getElementById('xhs-ov-detail');
    if (!el || !state.activeCardId) return;
    var card = cardById[state.activeCardId];
    if (!card) return;

    var fmap = getFollowMap();
    var isF = !!fmap[card.ek];
    var liked = isLiked(card);
    var starred = isStarred(card);
    var cms = getCardComments(card);
    var frames = card.fr || [];

    var slides = [];
    if (frames.length > 0) {
      slides = frames.map(function (fr) {
        return '<div style="width:100%;min-height:232px;max-height:310px;display:flex;align-items:center;justify-content:center;padding:8px;background-color:#faf7f0;">' +
          '<img src="' + esc(fr.s) + '" alt="' + esc(card.t) + '" style="max-width:100%;max-height:294px;object-fit:contain;display:block;border-radius:8px;" />' +
        '</div>';
      });
    } else {
      var blocksForSlide = mdCache[card.id] || [];
      var extraPoint = (blocksForSlide[1] && blocksForSlide[1].text) ? blocksForSlide[1].text : (card.th || card.t);
      slides = [
        buildTextCoverHtml(card, true),
        '<div class="xhs-text-cover xhs-cover-s3" style="padding:22px 18px;min-height:236px;">' +
          '<span class="xhs-cover-pill">核心证据与边界</span>' +
          '<div style="margin:12px 0;font-size:14.8px;line-height:1.58;color:#22201c;">' + esc(extraPoint.slice(0, 140)) + '</div>' +
          '<div class="xhs-cover-foot"><span class="xhs-trunc">一手出处：' + esc(card.src || '原件核验') + '</span><span>2 / 2</span></div>' +
        '</div>'
      ];
    }

    var totalSlides = slides.length;
    var curIdx = Math.max(0, Math.min(totalSlides - 1, state.carouselIdx));
    var parsedBlocks = mdCache[card.id];
    var proseHtml = '';
    if (parsedBlocks && parsedBlocks.length) {
      proseHtml = parsedBlocks.map(function (b) {
        return b.kind === 'h' ? '<h4>' + esc(b.text) + '</h4>' : '<p>' + esc(b.text) + '</p>';
      }).join('');
    } else {
      proseHtml = '<p>' + esc(card.th || card.t) + '</p>';
    }

    el.innerHTML =
      '<header class="xhs-det-head">' +
        '<div style="display:flex;align-items:center;gap:6px;min-width:0;">' +
          '<button type="button" id="xhs-det-back" class="xhs-icon-btn" style="margin-left:-4px;">' + backSvg() + '</button>' +
          '<button type="button" id="xhs-det-ent" class="xhs-author-btn" style="gap:8px;">' +
            avatarHtml(card.en || card.sec, 30) +
            '<span class="xhs-trunc" style="font-size:13.5px;font-weight:500;color:var(--xhs-ink);max-width:145px;">' + esc(card.en || card.sec) + '</span>' +
          '</button>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:7px;flex-shrink:0;">' +
          '<button type="button" id="xhs-det-follow" class="xhs-follow-pill ' + (isF ? 'is-followed' : '') + '">' + (isF ? '已关注' : '关注') + '</button>' +
          '<a href="' + esc(card.u) + '" class="xhs-soft-chip" style="padding:5px 10px;font-size:11.5px;">' + (card.kind === 'tearsheet' ? '专题页 ↗' : '原页 ↗') + '</a>' +
        '</div>' +
      '</header>' +

      '<div style="flex:1;overflow-y:auto;background-color:var(--xhs-surface);" class="xhs-no-sb" id="xhs-det-scroll">' +
        '<div class="xhs-carousel" id="xhs-det-carousel">' +
          slides[curIdx] +
          (totalSlides > 1
            ? '<span class="xhs-album-badge" style="top:10px;right:12px;">' + (curIdx + 1) + '/' + totalSlides + '</span>' +
              (curIdx > 0 ? '<button type="button" id="xhs-sl-prev" class="xhs-slide-nav" style="left:10px;">‹</button>' : '') +
              (curIdx < totalSlides - 1 ? '<button type="button" id="xhs-sl-next" class="xhs-slide-nav" style="right:10px;">›</button>' : '')
            : '') +
        '</div>' +
        (totalSlides > 1
          ? '<div class="xhs-dots">' +
              slides.map(function (_, i) {
                return '<button type="button" data-xhs-dot="' + i + '" class="xhs-dot ' + (i === curIdx ? 'is-active' : '') + '" aria-label="第 ' + (i + 1) + ' 张"></button>';
              }).join('') +
            '</div>'
          : '') +

        '<div class="xhs-det-body">' +
          '<h1 class="xhs-det-title">' + esc(card.t) + '</h1>' +
          '<div class="xhs-det-prose">' + proseHtml + '</div>' +
          '<div class="xhs-det-tags">' +
            '<button type="button" class="xhs-tag-btn" data-xhs-tag="' + esc(card.sec) + '">#' + esc(SECTOR_SHORT[card.sec] || card.sec) + '</button>' +
            (card.en ? '<button type="button" class="xhs-tag-btn" data-xhs-tag="' + esc(card.en) + '">#' + esc(card.en.replace(/\s+/g, '')) + '</button>' : '') +
            (card.ou
              ? '<a href="' + esc(card.ou) + '" target="_blank" rel="noopener" class="xhs-soft-chip" style="font-size:11.5px;padding:3px 10px;">一手原站 · ' + esc((card.src || '原件').slice(0, 20)) + ' ↗</a>'
              : '<span class="xhs-soft-chip" style="font-size:11.5px;padding:3px 10px;">信源 · ' + esc((card.src || '导读').slice(0, 22)) + '</span>') +
          '</div>' +
          '<div class="xhs-tabular" style="margin-top:10px;font-size:11.5px;color:var(--xhs-muted);">收录于 ' + esc(card.ad || card.d) + (card.d && card.d !== card.ad ? ' · 原刊 ' + esc(card.d) : '') + '</div>' +
        '</div>' +

        '<div style="margin:2px 16px;height:1px;background-color:var(--xhs-hairline);"></div>' +

        '<section style="padding:13px 16px 28px;">' +
          '<div class="xhs-tabular" style="font-size:12.5px;color:var(--xhs-sub);margin-bottom:11px;">共 ' + cms.length + ' 条评论</div>' +
          '<div style="display:flex;align-items:center;gap:9px;margin-bottom:14px;">' +
            '<span class="xhs-avatar" style="width:28px;height:28px;font-size:11px;background-color:#fae6e9;color:#ff2442;">研</span>' +
            '<button type="button" id="xhs-det-inlinesay" style="flex:1;height:34px;padding:0 13px;border-radius:999px;background-color:var(--xhs-pill);border:0;text-align:left;font-size:12.5px;color:var(--xhs-muted);cursor:pointer;">爱记笔记的人，写下反驳条件或研究想法...</button>' +
          '</div>' +

          (cms.length === 0
            ? '<div style="padding:18px 0;text-align:center;font-size:12px;color:var(--xhs-muted);">暂无评论，点下方「说点什么」记录第一条想法</div>'
            : '<div style="display:flex;flex-direction:column;gap:14px;">' +
                cms.map(function (cm) {
                  return '<div style="display:flex;align-items:flex-start;gap:10px;">' +
                    '<span class="xhs-avatar" style="width:30px;height:30px;font-size:11.5px;background-color:#fae6e9;color:#ff2442;margin-top:2px;">研</span>' +
                    '<div style="flex:1;min-width:0;">' +
                      '<div style="display:flex;align-items:center;gap:6px;">' +
                        '<span style="font-size:12.5px;color:var(--xhs-sub);">' + esc(cm.author || '我的投研笔记') + '</span>' +
                        '<span style="padding:1px 6px;border-radius:999px;background-color:var(--xhs-pill);font-size:10px;color:var(--xhs-sub);">本人</span>' +
                      '</div>' +
                      '<p style="margin:3px 0 5px;font-size:13.8px;line-height:1.52;color:var(--xhs-ink);">' + esc(cm.text) + '</p>' +
                      '<div class="xhs-tabular" style="display:flex;align-items:center;gap:12px;font-size:11px;color:var(--xhs-muted);">' +
                        '<span>' + esc(formatShortTime(cm.created_at)) + '</span>' +
                        '<button type="button" data-xhs-delcm="' + esc(cm.id) + '" style="border:0;background:transparent;padding:0;color:var(--xhs-muted);cursor:pointer;font-size:11px;">删除</button>' +
                      '</div>' +
                    '</div>' +
                  '</div>';
                }).join('') +
              '</div>') +
        '</section>' +
      '</div>' +

      '<footer class="xhs-det-bot">' +
        '<button type="button" id="xhs-det-botsay" class="xhs-say-pill">' +
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>' +
          '<span>说点什么...</span>' +
        '</button>' +
        '<div style="display:flex;align-items:center;gap:8px;">' +
          '<button type="button" id="xhs-det-like" class="xhs-act-btn" style="' + (liked ? 'color:var(--xhs-red);' : '') + '">' + heartSvg(liked, 19) + '<span>' + (liked ? '已赞' : '推荐') + '</span></button>' +
          '<button type="button" id="xhs-det-star" class="xhs-act-btn">' + starSvg(starred, 19) + '<span>' + (starred ? '已藏' : '收藏') + '</span></button>' +
          '<button type="button" id="xhs-det-cm" class="xhs-act-btn">' + commentSvg(18) + '<span class="xhs-tabular">' + cms.length + '</span></button>' +
        '</div>' +
      '</footer>';

    document.getElementById('xhs-det-back').addEventListener('click', closeDetail);
    document.getElementById('xhs-det-ent').addEventListener('click', function () {
      closeDetail();
      openEntityProfile(card.ek);
    });
    document.getElementById('xhs-det-follow').addEventListener('click', function () {
      if (fb() && fb().setEntityFollowed) {
        fb().setEntityFollowed(card.ek, !isF);
        renderDetailPage();
        renderMain();
      }
    });
    var prevB = document.getElementById('xhs-sl-prev');
    if (prevB) prevB.addEventListener('click', function () { state.carouselIdx = Math.max(0, state.carouselIdx - 1); renderDetailPage(); });
    var nextB = document.getElementById('xhs-sl-next');
    if (nextB) nextB.addEventListener('click', function () { state.carouselIdx = Math.min(totalSlides - 1, state.carouselIdx + 1); renderDetailPage(); });
    el.querySelectorAll('[data-xhs-dot]').forEach(function (d) {
      d.addEventListener('click', function () { state.carouselIdx = parseInt(d.getAttribute('data-xhs-dot'), 10) || 0; renderDetailPage(); });
    });

    // Touch swipe on carousel
    var car = document.getElementById('xhs-det-carousel');
    if (car && totalSlides > 1) {
      var sx = 0;
      car.addEventListener('touchstart', function (ev) { sx = ev.touches[0].clientX; }, { passive: true });
      car.addEventListener('touchend', function (ev) {
        var dx = ev.changedTouches[0].clientX - sx;
        if (dx < -40 && state.carouselIdx < totalSlides - 1) { state.carouselIdx += 1; renderDetailPage(); }
        else if (dx > 40 && state.carouselIdx > 0) { state.carouselIdx -= 1; renderDetailPage(); }
      }, { passive: true });
    }

    el.querySelectorAll('[data-xhs-tag]').forEach(function (t) {
      t.addEventListener('click', function () {
        var q = t.getAttribute('data-xhs-tag');
        closeDetail();
        openSearch(q);
      });
    });

    document.getElementById('xhs-det-inlinesay').addEventListener('click', function () { openComposer(card.id); });
    document.getElementById('xhs-det-botsay').addEventListener('click', function () { openComposer(card.id); });
    document.getElementById('xhs-det-cm').addEventListener('click', function () { openComposer(card.id); });
    document.getElementById('xhs-det-like').addEventListener('click', function () {
      if (fb()) {
        fb().setVerdict(cardMetaForFeedback(card), liked ? 'clear' : 'recommend');
        refreshVisibleViews();
      }
    });
    document.getElementById('xhs-det-star').addEventListener('click', function () {
      if (fb() && fb().setStarred) {
        fb().setStarred(cardMetaForFeedback(card), !starred);
        refreshVisibleViews();
      }
    });
    el.querySelectorAll('[data-xhs-delcm]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (fb() && fb().deleteComment) {
          fb().deleteComment(card.fbKey, btn.getAttribute('data-xhs-delcm'));
          refreshVisibleViews();
        }
      });
    });
  }

  // ================= COMPOSER MODAL =================
  function openComposer(cardId) {
    state.composerOpen = true;
    state.composerCardId = cardId || state.activeCardId || (DATA.cards[0] && DATA.cards[0].id);
    renderComposer();
    document.getElementById('xhs-ov-modal').classList.remove('is-hidden');
    var ta = document.getElementById('xhs-cmp-ta');
    if (ta) setTimeout(function () { ta.focus(); }, 30);
  }

  function closeComposer() {
    state.composerOpen = false;
    document.getElementById('xhs-ov-modal').classList.add('is-hidden');
  }

  function renderComposer() {
    var el = document.getElementById('xhs-ov-modal');
    if (!el || !state.composerOpen) return;
    var card = cardById[state.composerCardId] || DATA.cards[0];
    if (!card) return;
    var prompts = ['反驳条件：', '待查一手数据：', '商业壁垒：', '跟踪锚点：'];
    var hasTk = Boolean(fb() && fb().getToken && fb().getToken());

    el.innerHTML =
      '<div class="xhs-cmp-sheet">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:9px;">' +
          '<div class="xhs-trunc" style="font-size:12px;color:var(--xhs-sub);flex:1;">写评论 · ' + esc(card.t) + '</div>' +
          '<button type="button" id="xhs-cmp-close" class="xhs-soft-chip" style="padding:4px 10px;">取消</button>' +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px;">' +
          prompts.map(function (p) {
            return '<button type="button" data-xhs-ins="' + esc(p) + '" class="xhs-soft-chip" style="padding:4px 10px;font-size:11.5px;">+ ' + esc(p.replace('：', '')) + '</button>';
          }).join('') +
        '</div>' +
        '<textarea id="xhs-cmp-ta" class="xhs-cmp-ta" rows="3" placeholder="记录核心矛盾、反驳测试条件或投资推演..."></textarea>' +
        '<div style="display:flex;align-items:center;justify-content:space-between;">' +
          '<span style="font-size:11px;color:var(--xhs-muted);">' + (hasTk ? '本机秒存并同步至 research-annotations' : '本机秒存（可在「我」配置跨端 Token）') + '</span>' +
          '<button type="button" id="xhs-cmp-send" class="xhs-follow-pill" style="height:32px;padding:0 18px;">发送</button>' +
        '</div>' +
      '</div>';

    el.onclick = function (ev) {
      if (ev.target === el) closeComposer();
    };
    document.getElementById('xhs-cmp-close').addEventListener('click', closeComposer);
    var ta = document.getElementById('xhs-cmp-ta');
    el.querySelectorAll('[data-xhs-ins]').forEach(function (b) {
      b.addEventListener('click', function () {
        ta.value = (ta.value ? ta.value + ' ' : '') + b.getAttribute('data-xhs-ins');
        ta.focus();
      });
    });
    document.getElementById('xhs-cmp-send').addEventListener('click', function () {
      var val = (ta.value || '').trim();
      var api = fb();
      if (!val || !api || !api.addComment) return;
      api.addComment(cardMetaForFeedback(card), val);
      closeComposer();
      if (state.activeCardId !== card.id) {
        openDetail(card.id);
      } else {
        renderDetailPage();
      }
      renderMain();
    });
  }

  function refreshVisibleViews() {
    if (!DATA) return;
    renderMain();
    if (state.activeEntityKey) renderEntityProfile();
    if (state.searchOpen) renderSearchPage();
    if (state.activeCardId) renderDetailPage();
  }

  function bootMobileApp() {
    if (booted) return;
    booted = true;

    try {
      var cEl = document.getElementById('portal-constellation-data');
      if (cEl) CONSTELLATION = JSON.parse(cEl.textContent || '{}');
    } catch (_e) {}

    buildShellDom();
    var feedEl = document.getElementById('xhs-main-feed');
    if (feedEl) {
      feedEl.innerHTML = '<div style="padding:48px 16px;text-align:center;font-size:12.5px;color:var(--xhs-muted);">正在加载笔记流…</div>';
    }

    fetch('assets/portal-mobile.json').then(function (r) {
      return r.json();
    }).then(function (payload) {
      DATA = payload || { cards: [], entities: [], dailyDays: [], sectors: [], defaultFollowKeys: [] };
      cardById = {};
      cardByFbKey = {};
      entityByKey = {};
      (DATA.cards || []).forEach(function (c) {
        cardById[c.id] = c;
        if (c.fbKey) cardByFbKey[c.fbKey] = c;
      });
      (DATA.entities || []).forEach(function (e) {
        entityByKey[e.k] = e;
      });
      renderMain();
      if (fb() && fb().syncFromRemote) {
        fb().syncFromRemote();
      }
    }).catch(function () {
      if (feedEl) {
        feedEl.innerHTML = '<div style="padding:48px 16px;text-align:center;font-size:12.5px;color:var(--xhs-muted);">加载笔记数据失败，请刷新重试</div>';
      }
    });

    window.addEventListener('rw-feedback-sync', refreshVisibleViews);

    // Infinite scroll auto-pagination on main window scroll
    window.addEventListener('scroll', function () {
      if (!DATA || state.activeCardId || state.searchOpen || state.activeEntityKey) return;
      if (state.mainTab !== 'discover' && state.mainTab !== 'follow') return;
      var remain = document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
      if (remain < 320) {
        if (state.mainTab === 'discover' && state.feedLimit < (DATA.cards || []).length) {
          state.feedLimit += 24;
          renderMain();
        } else if (state.mainTab === 'follow' && state.followLimit < (DATA.cards || []).length) {
          state.followLimit += 24;
          renderMain();
        }
      }
    }, { passive: true });

    // Hardware / iOS Safari swipe-back popstate support
    window.addEventListener('popstate', function () {
      if (state.composerOpen) { closeComposer(); return; }
      if (state.activeCardId) { closeDetail(); return; }
      if (state.searchOpen) { closeSearch(); return; }
      if (state.activeEntityKey) { closeEntityProfile(); }
    });
  }

  // Expose deterministic test hooks
  window.RWMobileXHS = {
    boot: bootMobileApp,
    getState: function () { return state; },
    openTab: function (t) { state.mainTab = t; renderMain(); },
    openEntity: openEntityProfile,
    openSearch: openSearch,
    openDetail: openDetail,
    openComposer: openComposer
  };

  if (mq.matches) {
    bootMobileApp();
  }
  if (typeof mq.addEventListener === 'function') {
    mq.addEventListener('change', function (e) {
      if (e.matches) bootMobileApp();
    });
  }
})();
