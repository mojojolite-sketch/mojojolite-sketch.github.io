(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.TopicBubbles = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function escHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function mountTopicBubbles(opts) {
    var cfg = opts || {};
    var tl = cfg.topicLandscape || {};
    var buckets = Array.isArray(tl.buckets) ? tl.buckets : [];
    var topicEdges = Array.isArray(tl.edges) ? tl.edges : [];
    var bubbleSvg = cfg.svgEl;
    if (!bubbleSvg || buckets.length === 0) {
      return { clear: function () {}, selectBucket: function () {}, selectEdge: function () {} };
    }

    var propStrip = cfg.propStripEl || null;
    var topicDrawer = cfg.drawerEl || null;
    var topicTip = cfg.tooltipEl || null;
    var mode = cfg.mode === 'portal' ? 'portal' : 'sector';
    var sidePanel = Boolean(cfg.sidePanel);
    var sectorUrl = String(cfg.sectorUrl || '').replace(/#.*$/, '');
    var onOpenBlog = typeof cfg.onOpenBlog === 'function' ? cfg.onOpenBlog : null;
    var onInspectChange = typeof cfg.onInspectChange === 'function' ? cfg.onInspectChange : null;
    var onSelectTopic = typeof cfg.onSelectTopic === 'function' ? cfg.onSelectTopic : null;
    var recentFeed = (cfg.recentFeed && Array.isArray(cfg.recentFeed.items) && cfg.recentFeed.items.length > 0) ? cfg.recentFeed : null;
    var showBridgeOverview = false;

    var bucketById = new Map(buckets.map(function (bk) { return [bk.id, bk]; }));
    var topicEdgeById = new Map(topicEdges.map(function (e) { return [e.id, e]; }));
    var blogMetaByFile = new Map();
    buckets.forEach(function (bk) {
      (bk.blogs || []).forEach(function (b) {
        blogMetaByFile.set(b.rawFile, Object.assign({}, b, { primaryLabel: bk.label, primaryId: bk.id }));
      });
    });

    // Build file -> targetBucket -> cited files map for precise hover ray endpoint illumination
    var citeTargetsByFile = new Map();
    function addCiteTarget(fromF, targetBid, toF) {
      if (!fromF || !targetBid || !toF) return;
      var byBk = citeTargetsByFile.get(fromF);
      if (!byBk) {
        byBk = new Map();
        citeTargetsByFile.set(fromF, byBk);
      }
      var set = byBk.get(targetBid);
      if (!set) {
        set = new Set();
        byBk.set(targetBid, set);
      }
      set.add(toF);
    }
    topicEdges.forEach(function (e) {
      (e.citePairs || []).forEach(function (cp) {
        addCiteTarget(cp.fromFile, cp.toBucketId, cp.toFile);
        addCiteTarget(cp.toFile, cp.fromBucketId, cp.fromFile);
      });
    });

    var selectedTopicId = null;
    var selectedTopicEdgeId = null;
    var selectedBucketKindFilter = '';
    var selectedBucketEngFilter = '';

    function computeFallbackMastery(bk) {
      var list = Array.isArray(bk && bk.blogs) ? bk.blogs : [];
      var nTotal = list.length;
      if (bk && typeof bk.masteryRung === 'string' && typeof bk.readCount === 'number') {
        return {
          hasData: true,
          readCount: bk.readCount,
          unreadCount: typeof bk.unreadCount === 'number' ? bk.unreadCount : Math.max(0, nTotal - bk.readCount),
          masteryRung: bk.masteryRung,
          masteryQuarters: typeof bk.masteryQuarters === 'number' ? bk.masteryQuarters : ({ V0: 0, V1: 1, V2: 2, V3: 3, V4: 4 }[bk.masteryRung] || 0),
          canExpandOutward: Boolean(bk.canExpandOutward),
          rxBanner: String(bk.rxBanner || ''),
          rxCornerstoneIds: Array.isArray(bk.rxCornerstoneIds) ? bk.rxCornerstoneIds : [],
          outwardLeads: Array.isArray(bk.outwardLeads) ? bk.outwardLeads : [],
        };
      }
      var anyExplicit = list.some(function (b) { return b && typeof b.isEngaged === 'boolean'; });
      if (!anyExplicit) {
        return {
          hasData: false,
          readCount: 0,
          unreadCount: nTotal,
          masteryRung: 'V2',
          masteryQuarters: 2,
          canExpandOutward: false,
          rxBanner: '',
          rxCornerstoneIds: [],
          outwardLeads: [],
        };
      }
      var vMap = { V1: 1, V2: 2, V3: 3, V4: 4 };
      var kEng = 0;
      var vEng = { 1: 0, 2: 0, 3: 0, 4: 0 };
      list.forEach(function (b) {
        if (b && b.isEngaged) {
          kEng += 1;
          var vg = vMap[String(b.vGrade || 'V2').toUpperCase()] || 2;
          vEng[vg] = (vEng[vg] || 0) + 1;
        }
      });
      var kGe2 = vEng[2] + vEng[3] + vEng[4];
      var kGe3 = vEng[3] + vEng[4];
      var kGe4 = vEng[4];
      var rung = 'V1';
      if (kEng === 0) rung = 'V0';
      else if (kEng >= 6 && kGe3 >= 3 && kGe4 >= 2 && (kEng / Math.max(1, nTotal) >= 0.25 || kEng >= 10)) rung = 'V4';
      else if (kEng >= 4 && kGe2 >= 3 && kGe3 >= 2 && (kEng / Math.max(1, nTotal) >= 0.20 || kEng >= 6)) rung = 'V3';
      else if (kEng >= 2 && kGe2 >= 2) rung = 'V2';
      var q = { V0: 0, V1: 1, V2: 2, V3: 3, V4: 4 }[rung] || 0;
      var canExp = rung === 'V3' || rung === 'V4';
      var rx = canExp
        ? ('库内 ' + nTotal + ' 篇 · 已掌握 ' + rung + ' (已读 ' + kEng + ' 篇) -> 可向外扩展')
        : ('库内 ' + nTotal + ' 篇 · 当前掌握 ' + rung + ' (已读 ' + kEng + ' 篇)');
      return {
        hasData: true,
        readCount: kEng,
        unreadCount: Math.max(0, nTotal - kEng),
        masteryRung: rung,
        masteryQuarters: q,
        canExpandOutward: canExp,
        rxBanner: rx,
        rxCornerstoneIds: [],
        outwardLeads: [],
      };
    }

    function ensureMasteryLegend() {
      if (typeof document === 'undefined') return;
      var host = bubbleSvg.closest ? bubbleSvg.closest('#pane-topics, .portal-landscape-stage, .landscape-stage-box') : null;
      var bar = (host && host.querySelector('#topic-legend-bar')) || document.getElementById('topic-legend-bar');
      if (!bar || bar.getAttribute('data-mastery-legend') === '1') return;
      var hasMastery = buckets.some(function (bk) { return computeFallbackMastery(bk).hasData; });
      if (!hasMastery) return;
      bar.setAttribute('data-mastery-legend', '1');
      var spanHollow = document.createElement('span');
      spanHollow.className = 'topic-legend-item';
      spanHollow.innerHTML = '<span class="topic-legend-dot is-hollow"></span>空心：库内未读';
      var spanRing = document.createElement('span');
      spanRing.className = 'topic-legend-item';
      spanRing.textContent = '外环 1-4 格：掌握级 V1-V4（迷雾 = V0/V1 盲区）';
      bar.appendChild(spanHollow);
      bar.appendChild(spanRing);
    }

    function resolveOutwardLeadHref(lead) {
      if (!lead || !lead.seedSector || !lead.seedEntityRel) return '';
      var encSec = encodeURIComponent(String(lead.seedSector));
      var encEnt = encodeURIComponent(String(lead.seedEntityRel));
      if (mode === 'portal') {
        return encSec + '/index.html#entity=' + encEnt;
      }
      return '../' + encSec + '/index.html#entity=' + encEnt;
    }

    function renderBucketMasteryHtml(bk) {
      var mf = computeFallbackMastery(bk);
      if (!mf.hasData) return '';
      var bannerCls = 'topic-rx-banner' + (mf.canExpandOutward ? ' is-ready-expand' : '');
      var html = '<div class="' + bannerCls + '">' + escHtml(mf.rxBanner) + '</div>';
      var blogs = Array.isArray(bk.blogs) ? bk.blogs : [];
      var byId = new Map();
      blogs.forEach(function (b) {
        if (b && b.id) byId.set(String(b.id), b);
        if (b && b.rawFile) byId.set(String(b.rawFile), b);
      });

      if (!mf.canExpandOutward) {
        var cards = [];
        (mf.rxCornerstoneIds || []).forEach(function (cid) {
          var b = byId.get(String(cid));
          if (!b) return;
          var vg = b.vGrade || 'V2';
          cards.push(
            '<a class="topic-rx-card" ' + articleLinkAttrs(b) + '>'
            + '<span class="topic-rx-tag">[' + escHtml(vg) + ' 基石]</span>'
            + escHtml(b.title || b.rawFile)
            + '</a>'
          );
        });
        var climbHref = (mode === 'portal' && sectorUrl)
          ? (sectorUrl + '#climb=' + encodeURIComponent(bk.id))
          : ('#climb=' + encodeURIComponent(bk.id));
        cards.push(
          '<a class="topic-rx-card" href="' + escHtml(climbHref) + '">'
          + '<span class="topic-rx-tag">[攀岩路径]</span>'
          + '按 V1→V3 阶梯补齐该主题基石 →'
          + '</a>'
        );
        if (cards.length > 0) {
          html += '<div class="topic-rx-cornerstones">' + cards.join('') + '</div>';
        }
      } else if (mf.outwardLeads && mf.outwardLeads.length > 0) {
        var leadCards = mf.outwardLeads.slice(0, 2).map(function (ld) {
          var href = resolveOutwardLeadHref(ld);
          var inner = '<span class="topic-rx-tag">[向外扩展]</span>' + escHtml(ld.causalSentenceZh || ld.targetName || '');
          if (href) {
            return '<a class="topic-outward-card" href="' + escHtml(href) + '" title="' + escHtml(ld.breadcrumbText || '') + '">' + inner + '</a>';
          }
          return '<div class="topic-outward-card" title="' + escHtml(ld.breadcrumbText || '') + '">' + inner + '</div>';
        }).join('');
        html += '<div class="topic-outward-leads">' + leadCards + '</div>';
      }

      html += '<div class="topic-eng-seg" role="group" aria-label="已读与未读筛选">'
        + '<button type="button" class="topic-eng-btn' + (selectedBucketEngFilter === '' ? ' is-active' : '') + '" data-eng-filter="">全部 (' + blogs.length + ')</button>'
        + '<button type="button" class="topic-eng-btn' + (selectedBucketEngFilter === 'unread' ? ' is-active' : '') + '" data-eng-filter="unread">未读 (' + mf.unreadCount + ')</button>'
        + '<button type="button" class="topic-eng-btn' + (selectedBucketEngFilter === 'read' ? ' is-active' : '') + '" data-eng-filter="read">已读 (' + mf.readCount + ')</button>'
        + '</div>';
      return html;
    }

    function resolveArticleHref(b) {
      var hash = (b && b.deepHash) ? String(b.deepHash) : ('#blog=' + encodeURIComponent((b && b.rawFile) || ''));
      if (mode === 'portal' && sectorUrl && hash.charAt(0) === '#') {
        return sectorUrl + hash;
      }
      return hash;
    }

    function articleLinkAttrs(b) {
      var href = escHtml(resolveArticleHref(b));
      if (mode === 'portal') {
        return 'href="' + href + '"';
      }
      return 'href="' + href + '" data-open-blog="' + escHtml(b.rawFile || '') + '"';
    }

    function wireArticleClicks(containerEl) {
      if (!containerEl || mode === 'portal' || !onOpenBlog) return;
      containerEl.querySelectorAll('[data-open-blog]').forEach(function (aEl) {
        aEl.addEventListener('click', function (ev) {
          var rf = aEl.getAttribute('data-open-blog');
          if (!rf) return;
          ev.preventDefault();
          onOpenBlog(rf);
        });
      });
    }

    function renderEpistemicStrip(blogs) {
      if (typeof window !== 'undefined' && window.RWCommon && typeof window.RWCommon.renderEpistemicMixBarHtml === 'function') {
        return window.RWCommon.renderEpistemicMixBarHtml(blogs, selectedBucketKindFilter);
      }
      return '';
    }

    function filterBucketBlogs(blogs) {
      var list = Array.isArray(blogs) ? blogs : [];
      if (selectedBucketKindFilter) {
        list = list.filter(function (b) { return b && b.docKind === selectedBucketKindFilter; });
      }
      if (selectedBucketEngFilter === 'unread') {
        var vMap = { V1: 1, V2: 2, V3: 3, V4: 4 };
        list = list.filter(function (b) { return b && !b.isEngaged; }).slice().sort(function (a, b) {
          var va = vMap[String((a && a.vGrade) || 'V2').toUpperCase()] || 2;
          var vb = vMap[String((b && b.vGrade) || 'V2').toUpperCase()] || 2;
          var da = (a && typeof a.residualDv === 'number') ? a.residualDv : (12 + 7 * va);
          var db = (b && typeof b.residualDv === 'number') ? b.residualDv : (12 + 7 * vb);
          return (va - vb) || (da - db);
        });
      } else if (selectedBucketEngFilter === 'read') {
        list = list.filter(function (b) { return b && Boolean(b.isEngaged); });
      }
      return list;
    }

    function renderPortalBucketDrawer(bk) {
      var incEdges = topicEdges
        .filter(function (e) { return e.fromId === bk.id || e.toId === bk.id; })
        .sort(function (a, b) { return b.totalLinks - a.totalLinks; });
      var incHtml = incEdges.length > 0
        ? '<div class="pnp-subhead">跨界联系</div><div class="pnp-edge-chips">'
          + incEdges.map(function (e) {
            var otherLabel = e.fromId === bk.id ? e.toLabel : e.fromLabel;
            return '<button type="button" class="pnp-edge-chip" data-open-tedge="' + escHtml(e.id) + '">'
              + '↔ ' + escHtml(otherLabel) + ' <span>(' + e.totalLinks + ')</span></button>';
          }).join('')
          + '</div>'
        : '';
      var masteryHtml = renderBucketMasteryHtml(bk);
      var epHtml = renderEpistemicStrip(bk.blogs || []);
      var shownBlogs = filterBucketBlogs(bk.blogs || []);
      var artsHtml = shownBlogs.map(function (b) {
        var secTags = (b.secondaryTopics || []).map(function (st) {
          return '<span class="topic-sec-chip">+ ' + escHtml(st) + '</span>';
        }).join('');
        var dkTag = b.docKindLabel ? '<span class="signal-kind-tag" style="margin-right:6px;">' + escHtml(b.docKindLabel) + '</span>' : '';
        var vgBadge = b.vGrade ? '<span class="topic-rx-tag">' + escHtml(b.vGrade) + (b.isEngaged ? '·已读' : '·未读') + '</span>' : '';
        return '<div class="pnp-art-row">'
          + '<div class="pnp-art-meta">' + dkTag + vgBadge + escHtml(b.date) + (b.source ? ' · ' + escHtml(b.source) : '') + '</div>'
          + '<div class="pnp-art-ttl"><a ' + articleLinkAttrs(b) + '>' + escHtml(b.title) + '</a>' + secTags + '</div>'
          + (b.summary ? '<div class="pnp-art-sum">' + escHtml(b.summary) + '</div>' : '')
          + '</div>';
      }).join('') || '<p class="pnp-det-body">暂无匹配筛选条件的文章</p>';

      var jumpHref = sectorUrl ? (sectorUrl + '#topic=' + encodeURIComponent(bk.id)) : ('#topic=' + encodeURIComponent(bk.id));
      topicDrawer.innerHTML =
        '<div class="pnp-head">'
        + '<div class="pnp-meta"><span class="pnp-id">主题归属</span><span>' + bk.count + ' 篇 · ' + bk.pct + '%</span></div>'
        + '<div class="pnp-head-actions"><a href="' + escHtml(jumpHref) + '">在赛道中查看 ↗</a>'
        + '<button type="button" class="pnp-close" id="topic-drawer-close">收起 ×</button></div>'
        + '</div>'
        + '<h3 class="pnp-title">' + escHtml(bk.label) + '</h3>'
        + masteryHtml
        + (bk.criteria ? '<p class="pnp-det-body" style="margin-bottom:8px;">' + escHtml(bk.criteria) + '</p>' : '')
        + epHtml
        + incHtml
        + '<div class="pnp-subhead">相关导读（' + shownBlogs.length + ((selectedBucketKindFilter || selectedBucketEngFilter) ? ' / ' + bk.blogs.length : '') + '）</div>'
        + '<div class="pnp-art-list">' + artsHtml + '</div>';
    }

    function renderPortalEdgeDrawer(edge) {
      var cooccurHtml = (edge.cooccurFiles || []).map(function (cf) {
        var b = blogMetaByFile.get(cf.rawFile);
        if (!b) return '';
        var fromLbl = (bucketById.get(cf.fromBucketId) || {}).label || '';
        var toLbl = (bucketById.get(cf.toBucketId) || {}).label || '';
        return '<div class="pnp-art-row">'
          + '<div class="pnp-art-meta">' + escHtml(b.date) + ' · ' + escHtml(fromLbl) + ' → +' + escHtml(toLbl) + '</div>'
          + '<div class="pnp-art-ttl"><a ' + articleLinkAttrs(b) + '>' + escHtml(b.title) + '</a></div>'
          + (b.summary ? '<div class="pnp-art-sum">' + escHtml(b.summary) + '</div>' : '')
          + '</div>';
      }).filter(Boolean).join('');

      var citeHtml = (edge.citePairs || []).map(function (cp) {
        var src = blogMetaByFile.get(cp.fromFile);
        var dst = blogMetaByFile.get(cp.toFile);
        if (!src || !dst) return '';
        return '<div class="pnp-art-row">'
          + '<div class="pnp-art-meta">' + escHtml(src.date) + ' · ' + escHtml(src.primaryLabel) + '</div>'
          + '<div class="pnp-art-ttl"><a ' + articleLinkAttrs(src) + '>' + escHtml(src.title) + '</a></div>'
          + '<div class="pnp-art-sum">→ 引用 → <a ' + articleLinkAttrs(dst) + ' style="color:var(--accent);">' + escHtml(dst.title) + '</a></div>'
          + '</div>';
      }).filter(Boolean).join('');

      var jumpHref = sectorUrl ? (sectorUrl + '#edge=' + encodeURIComponent(edge.id)) : ('#edge=' + encodeURIComponent(edge.id));
      topicDrawer.innerHTML =
        '<div class="pnp-head">'
        + '<div class="pnp-meta"><span class="pnp-id">跨界关联</span><span>' + edge.totalLinks + ' 条联系 · ' + edge.articleCount + ' 篇涉及</span></div>'
        + '<div class="pnp-head-actions"><a href="' + escHtml(jumpHref) + '">在赛道中查看 ↗</a>'
        + '<button type="button" class="pnp-close" id="topic-drawer-close">收起 ×</button></div>'
        + '</div>'
        + '<h3 class="pnp-title">' + escHtml(edge.fromLabel) + ' ↔ ' + escHtml(edge.toLabel) + '</h3>'
        + '<p class="pnp-det-body" style="margin-bottom:10px;">Decision-1 主次主题共现 ' + edge.cooccurCount + ' 篇 · 导读正文互引 ' + edge.citeCount + ' 条</p>'
        + (cooccurHtml ? '<div class="pnp-subhead">主次主题共现（' + edge.cooccurCount + ' 篇）</div><div class="pnp-art-list">' + cooccurHtml + '</div>' : '')
        + (citeHtml ? '<div class="pnp-subhead">导读正文跨桶互引（' + edge.citeCount + ' 条）</div><div class="pnp-art-list">' + citeHtml + '</div>' : '');
    }

    function wireSideDrawerControls() {
      if (!topicDrawer) return;
      topicDrawer.querySelectorAll('[data-open-tedge]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          selectTopicEdge(btn.getAttribute('data-open-tedge'));
        });
      });
      topicDrawer.querySelectorAll('[data-open-tid]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          selectTopicBucket(btn.getAttribute('data-open-tid'));
        });
      });
      topicDrawer.querySelectorAll('[data-toggle-bridges]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          showBridgeOverview = true;
          renderSidePanelOverview();
        });
      });
      topicDrawer.querySelectorAll('[data-back-feed]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          showBridgeOverview = false;
          renderSidePanelOverview();
        });
      });
      topicDrawer.querySelectorAll('[data-ep-kind]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var nextKind = btn.getAttribute('data-ep-kind') || '';
          selectedBucketKindFilter = (nextKind && selectedBucketKindFilter === nextKind) ? '' : nextKind;
          var curBk = selectedTopicId ? bucketById.get(selectedTopicId) : null;
          if (curBk) {
            renderTopicDrawer(curBk);
            notifyTopicSelection(curBk);
          }
        });
      });
      topicDrawer.querySelectorAll('[data-eng-filter]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          selectedBucketEngFilter = btn.getAttribute('data-eng-filter') || '';
          var curBk = selectedTopicId ? bucketById.get(selectedTopicId) : null;
          if (curBk) {
            renderTopicDrawer(curBk);
            notifyTopicSelection(curBk);
          }
        });
      });
      topicDrawer.querySelectorAll('[data-jump-archive-topic]').forEach(function (a) {
        a.addEventListener('click', function (ev) {
          var el = document.getElementById('sec-archive');
          if (el) {
            ev.preventDefault();
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      });
      wireArticleClicks(topicDrawer);
    }

    function renderSidePanelOverview() {
      if (!topicDrawer || !sidePanel) return;
      if (recentFeed && !showBridgeOverview) {
        var prevFeedTopic = '';
        var feedRowsHtml = recentFeed.items.map(function (it) {
          var tp = it.topic || '';
          var secLabel = '';
          if (tp && tp !== prevFeedTopic) secLabel = tp + (it.date ? ' · ' + it.date : '');
          else if (!tp && it.date) secLabel = it.date;
          prevFeedTopic = tp;
          return '<li class="feed-row">'
            + '<div class="feed-content">'
            + (secLabel ? '<span class="feed-sec">' + escHtml(secLabel) + '</span>' : '')
            + '<a class="feed-ttl" ' + articleLinkAttrs(it) + ' title="' + escHtml(it.title || '') + '">' + escHtml(it.title || '') + '</a>'
            + (it.source ? '<span class="feed-src">' + escHtml(it.source) + '</span>' : '')
            + '</div>'
            + '</li>';
        }).join('');
        topicDrawer.innerHTML =
          '<div class="rail-head">'
          + '<span class="rail-kicker">' + escHtml((recentFeed.label || '最近更新') + ' · ' + String(recentFeed.count || recentFeed.items.length) + ' 篇') + '</span>'
          + '</div>'
          + '<div class="drawer-scroll">'
          + '<ol class="feed-list">' + feedRowsHtml + '</ol>'
          + '</div>'
          + '<div class="rail-actions">'
          + '<button type="button" class="rail-switch-btn" data-toggle-bridges="1">跨主题桥梁</button>'
          + '</div>';
        topicDrawer.classList.add('open');
        wireSideDrawerControls();
        return;
      }

      var sortedEdges = topicEdges.slice().sort(function (a, b) { return b.totalLinks - a.totalLinks; });
      var sortedBuckets = buckets.slice().sort(function (a, b) {
        if (a.isFallback !== b.isFallback) return a.isFallback ? 1 : -1;
        return b.count - a.count;
      });
      var edgeRows = sortedEdges.slice(0, 8).map(function (e) {
        return '<div class="pnp-art-row">'
          + '<div class="pnp-art-ttl"><button type="button" class="pnp-row-btn" data-open-tedge="' + escHtml(e.id) + '">'
          + escHtml(e.fromLabel) + ' ↔ ' + escHtml(e.toLabel)
          + '</button></div>'
          + '<div class="pnp-art-meta">' + e.totalLinks + ' 条关联 · ' + e.cooccurCount + ' 共现 / ' + e.citeCount + ' 互引 · ' + e.articleCount + ' 篇</div>'
          + '</div>';
      }).join('');
      var bkRows = sortedBuckets.map(function (bk) {
        return '<button type="button" class="pnp-edge-chip" data-open-tid="' + escHtml(bk.id) + '">'
          + escHtml(bk.label) + ' <span>(' + bk.count + ')</span></button>';
      }).join('');

      topicDrawer.innerHTML =
        '<div class="drawer-head">'
        + '<div>'
        + '<h3 class="drawer-title">篇目与跨主题详情</h3>'
        + '<div class="drawer-sub">悬停空心点看跨主题动态连线，点击气泡或连线查看篇目</div>'
        + '</div>'
        + (recentFeed ? '<button type="button" class="btn-secondary" data-back-feed="1">← 返回最新更新</button>' : '')
        + '</div>'
        + '<div class="drawer-scroll">'
        + (bkRows ? '<div class="pnp-subhead">按主题查看（' + buckets.length + ' 类）</div><div class="pnp-edge-chips">' + bkRows + '</div>' : '')
        + (edgeRows ? '<div class="pnp-subhead">主要跨主题桥梁（' + sortedEdges.length + ' 条）</div><div class="pnp-art-list">' + edgeRows + '</div>' : '')
        + '</div>';
      topicDrawer.classList.add('open');
      wireSideDrawerControls();
    }

    function renderSideBucketDrawer(bk) {
      var incEdges = topicEdges
        .filter(function (e) { return e.fromId === bk.id || e.toId === bk.id; })
        .sort(function (a, b) { return b.totalLinks - a.totalLinks; });
      var incHtml = incEdges.length > 0
        ? '<div class="pnp-subhead">跨界联系</div><div class="pnp-edge-chips">'
          + incEdges.map(function (e) {
            var otherLabel = e.fromId === bk.id ? e.toLabel : e.fromLabel;
            return '<button type="button" class="pnp-edge-chip" data-open-tedge="' + escHtml(e.id) + '">'
              + '↔ ' + escHtml(otherLabel) + ' <span>(' + e.totalLinks + ')</span></button>';
          }).join('')
          + '</div>'
        : '';
      var masteryHtml = renderBucketMasteryHtml(bk);
      var epHtml = renderEpistemicStrip(bk.blogs || []);
      var shownBlogs = filterBucketBlogs(bk.blogs || []);
      var filteredInlineList = (selectedBucketEngFilter !== '')
        ? (function () {
            var artsHtml = shownBlogs.map(function (b) {
              var dkTag = b.docKindLabel ? '<span class="signal-kind-tag" style="margin-right:6px;">' + escHtml(b.docKindLabel) + '</span>' : '';
              var vgBadge = b.vGrade ? '<span class="topic-rx-tag">' + escHtml(b.vGrade) + (b.isEngaged ? '·已读' : '·未读') + '</span>' : '';
              return '<div class="pnp-art-row">'
                + '<div class="pnp-art-meta">' + dkTag + vgBadge + escHtml(b.date) + (b.source ? ' · ' + escHtml(b.source) : '') + '</div>'
                + '<div class="pnp-art-ttl"><a ' + articleLinkAttrs(b) + '>' + escHtml(b.title) + '</a></div>'
                + (b.summary ? '<div class="pnp-art-sum">' + escHtml(b.summary) + '</div>' : '')
                + '</div>';
            }).join('') || '<p class="pnp-det-body">暂无匹配筛选条件的文章</p>';
            return '<div class="pnp-subhead">筛选篇目（' + shownBlogs.length + ' / ' + bk.blogs.length + '）</div>'
              + '<div class="pnp-art-list">' + artsHtml + '</div>';
          })()
        : '';
      var archiveArticlesBody = onSelectTopic
        ? filteredInlineList + '<div class="pnp-art-row" style="padding:10px 0;">'
          + '<a href="#sec-archive" class="btn-secondary" style="display:inline-flex;align-items:center;gap:6px;" data-jump-archive-topic="1">'
          + '↓ 下方归档已优先置顶该主题（' + shownBlogs.length + ' 篇）'
          + '</a></div>'
        : (function () {
            var artsHtml = shownBlogs.map(function (b) {
              var dkTag = b.docKindLabel ? '<span class="signal-kind-tag" style="margin-right:6px;">' + escHtml(b.docKindLabel) + '</span>' : '';
              var vgBadge = b.vGrade ? '<span class="topic-rx-tag">' + escHtml(b.vGrade) + (b.isEngaged ? '·已读' : '·未读') + '</span>' : '';
              return '<div class="pnp-art-row">'
                + '<div class="pnp-art-meta">' + dkTag + vgBadge + escHtml(b.date) + (b.source ? ' · ' + escHtml(b.source) : '') + '</div>'
                + '<div class="pnp-art-ttl"><a ' + articleLinkAttrs(b) + '>' + escHtml(b.title) + '</a></div>'
                + (b.summary ? '<div class="pnp-art-sum">' + escHtml(b.summary) + '</div>' : '')
                + '</div>';
            }).join('') || '<p class="pnp-det-body">暂无匹配该体裁的文章</p>';
            return '<div class="pnp-subhead">相关导读（' + shownBlogs.length + ((selectedBucketKindFilter || selectedBucketEngFilter) ? ' / ' + bk.blogs.length : '') + '）</div>'
              + '<div class="pnp-art-list">' + artsHtml + '</div>';
          })();

      topicDrawer.innerHTML =
        '<div class="drawer-head">'
        + '<div>'
        + '<h3 class="drawer-title">' + escHtml(bk.label) + '（' + bk.count + ' 篇 · ' + bk.pct + '%）</h3>'
        + '</div>'
        + '<button type="button" class="btn-secondary" id="topic-drawer-close">' + (recentFeed ? '← 返回最新更新' : '← 返回概览') + '</button>'
        + '</div>'
        + '<div class="drawer-scroll">'
        + masteryHtml
        + epHtml
        + incHtml
        + archiveArticlesBody
        + '</div>';
    }

    function renderSideEdgeDrawer(edge) {
      var cooccurHtml = (edge.cooccurFiles || []).map(function (cf) {
        var b = blogMetaByFile.get(cf.rawFile);
        if (!b) return '';
        var fromLbl = (bucketById.get(cf.fromBucketId) || {}).label || '';
        var toLbl = (bucketById.get(cf.toBucketId) || {}).label || '';
        return '<div class="pnp-art-row">'
          + '<div class="pnp-art-meta">' + escHtml(b.date) + ' · ' + escHtml(fromLbl) + ' → +' + escHtml(toLbl) + '</div>'
          + '<div class="pnp-art-ttl"><a ' + articleLinkAttrs(b) + '>' + escHtml(b.title) + '</a></div>'
          + (b.summary ? '<div class="pnp-art-sum">' + escHtml(b.summary) + '</div>' : '')
          + '</div>';
      }).filter(Boolean).join('');

      var citeHtml = (edge.citePairs || []).map(function (cp) {
        var src = blogMetaByFile.get(cp.fromFile);
        var dst = blogMetaByFile.get(cp.toFile);
        if (!src || !dst) return '';
        return '<div class="pnp-art-row">'
          + '<div class="pnp-art-meta">' + escHtml(src.date) + ' · ' + escHtml(src.primaryLabel) + '</div>'
          + '<div class="pnp-art-ttl"><a ' + articleLinkAttrs(src) + '>' + escHtml(src.title) + '</a></div>'
          + '<div class="pnp-art-sum">→ 引用 → <a ' + articleLinkAttrs(dst) + ' style="color:var(--accent);">' + escHtml(dst.title) + '</a></div>'
          + '</div>';
      }).filter(Boolean).join('');

      topicDrawer.innerHTML =
        '<div class="drawer-head">'
        + '<div>'
        + '<h3 class="drawer-title">' + escHtml(edge.fromLabel) + ' ↔ ' + escHtml(edge.toLabel) + '（' + edge.totalLinks + '）</h3>'
        + '<div class="drawer-sub">主次共现 ' + edge.cooccurCount + ' 篇 · 正文互引 ' + edge.citeCount + ' 条 · ' + edge.articleCount + ' 篇涉及</div>'
        + '</div>'
        + '<button type="button" class="btn-secondary" id="topic-drawer-close">' + (recentFeed ? '← 返回最新更新' : '← 返回概览') + '</button>'
        + '</div>'
        + '<div class="drawer-scroll">'
        + (cooccurHtml ? '<div class="pnp-subhead">主次主题共现（' + edge.cooccurCount + ' 篇）</div><div class="pnp-art-list">' + cooccurHtml + '</div>' : '')
        + (citeHtml ? '<div class="pnp-subhead">导读正文跨桶互引（' + edge.citeCount + ' 条）</div><div class="pnp-art-list">' + citeHtml + '</div>' : '')
        + '</div>';
    }

    function renderTopicDrawer(bk) {
      if (!topicDrawer) {
        if (onInspectChange) onInspectChange(bk ? { kind: 'bucket', item: bk } : null);
        return;
      }
      if (!bk) {
        if (sidePanel) {
          renderSidePanelOverview();
        } else {
          topicDrawer.classList.remove('open');
          topicDrawer.innerHTML = '';
        }
        if (onInspectChange) onInspectChange(null);
        return;
      }
      if (mode === 'portal') {
        renderPortalBucketDrawer(bk);
      } else if (sidePanel) {
        renderSideBucketDrawer(bk);
      } else {
        var incEdges = topicEdges
          .filter(function (e) { return e.fromId === bk.id || e.toId === bk.id; })
          .sort(function (a, b) { return b.totalLinks - a.totalLinks; });
        var incChipsHtml = incEdges.length > 0
          ? '<div class="edge-chip-bar">'
            + '<span class="muted" style="font-size:12px;align-self:center;">跨界联系：</span>'
            + incEdges.map(function (e) {
              var otherLabel = e.fromId === bk.id ? e.toLabel : e.fromLabel;
              return '<button type="button" class="hub-pill" data-open-tedge="' + escHtml(e.id) + '">↔ ' + escHtml(otherLabel) + ' <span class="muted">(' + e.totalLinks + ' · ' + e.cooccurCount + '共现/' + e.citeCount + '互引)</span></button>';
            }).join('')
            + '</div>'
          : '';
        var rowsHtml = (bk.blogs || []).map(function (b) {
          var secTags = (b.secondaryTopics || []).map(function (st) {
            return '<span class="topic-sec-chip">+ ' + escHtml(st) + '</span>';
          }).join('');
          return '<tr>'
            + '<td class="mono-col">' + escHtml(b.date) + '</td>'
            + '<td>'
            + '<a class="row-link" ' + articleLinkAttrs(b) + '>' + escHtml(b.title) + '</a>' + secTags
            + (b.summary ? '<div class="muted" style="margin-top:2px;">' + escHtml(b.summary) + '</div>' : '')
            + '</td>'
            + '<td class="muted src-col" title="' + escHtml(b.source) + '">' + escHtml(b.source) + '</td>'
            + '</tr>';
        }).join('');
        topicDrawer.innerHTML =
          '<div class="drawer-head">'
          + '<div>'
          + '<h3 class="drawer-title">' + escHtml(bk.label) + '（' + bk.count + ' 篇 · ' + bk.pct + '%）</h3>'
          + '<div class="drawer-sub">' + escHtml(bk.criteria || '') + '</div>'
          + '</div>'
          + '<button type="button" class="btn-secondary" id="topic-drawer-close">收起列表</button>'
          + '</div>'
          + incChipsHtml
          + '<div style="overflow-x:auto;max-height:420px;overflow-y:auto;">'
          + '<table class="notebook-table"><tbody>' + (rowsHtml || '<tr><td class="muted">暂无归属文章</td></tr>') + '</tbody></table>'
          + '</div>';
      }
      topicDrawer.classList.add('open');
      if (onInspectChange) onInspectChange({ kind: 'bucket', item: bk });
      var closeBtn = topicDrawer.querySelector('#topic-drawer-close');
      if (closeBtn) closeBtn.addEventListener('click', function () { showBridgeOverview = false; selectTopicBucket(null); });
      wireSideDrawerControls();
    }

    function renderTopicEdgeDrawer(edge) {
      if (!topicDrawer) {
        if (onInspectChange) onInspectChange(edge ? { kind: 'edge', item: edge } : null);
        return;
      }
      if (!edge) {
        if (sidePanel) {
          renderSidePanelOverview();
        } else {
          topicDrawer.classList.remove('open');
          topicDrawer.innerHTML = '';
        }
        if (onInspectChange) onInspectChange(null);
        return;
      }
      if (mode === 'portal') {
        renderPortalEdgeDrawer(edge);
      } else if (sidePanel) {
        renderSideEdgeDrawer(edge);
      } else {
        var cooccurRows = (edge.cooccurFiles || []).map(function (cf) {
          var b = blogMetaByFile.get(cf.rawFile);
          if (!b) return '';
          var fromLbl = (bucketById.get(cf.fromBucketId) || {}).label || '';
          var toLbl = (bucketById.get(cf.toBucketId) || {}).label || '';
          return '<tr>'
            + '<td class="mono-col">' + escHtml(b.date) + '</td>'
            + '<td>'
            + '<a class="row-link" ' + articleLinkAttrs(b) + '>' + escHtml(b.title) + '</a>'
            + '<span class="topic-sec-chip">' + escHtml(fromLbl) + ' → +' + escHtml(toLbl) + '</span>'
            + (b.summary ? '<div class="muted" style="margin-top:2px;">' + escHtml(b.summary) + '</div>' : '')
            + '</td>'
            + '<td class="muted src-col" title="' + escHtml(b.source) + '">' + escHtml(b.source) + '</td>'
            + '</tr>';
        }).filter(Boolean).join('');

        var citeRows = (edge.citePairs || []).map(function (cp) {
          var src = blogMetaByFile.get(cp.fromFile);
          var dst = blogMetaByFile.get(cp.toFile);
          if (!src || !dst) return '';
          return '<tr>'
            + '<td class="mono-col">' + escHtml(src.date) + '</td>'
            + '<td>'
            + '<div>'
            + '<a class="row-link" ' + articleLinkAttrs(src) + '>' + escHtml(src.title) + '</a>'
            + '<span class="topic-sec-chip">' + escHtml(src.primaryLabel) + '</span>'
            + '</div>'
            + '<div class="muted" style="margin-top:3px;">'
            + '→ 引用 → '
            + '<a class="row-link" ' + articleLinkAttrs(dst) + ' style="color:var(--accent);">' + escHtml(dst.title) + '</a>'
            + '<span class="topic-sec-chip">' + escHtml(dst.primaryLabel) + '</span>'
            + '</div>'
            + '</td>'
            + '<td class="muted src-col" title="' + escHtml(src.source) + '">' + escHtml(src.source) + '</td>'
            + '</tr>';
        }).filter(Boolean).join('');

        topicDrawer.innerHTML =
          '<div class="drawer-head">'
          + '<div>'
          + '<h3 class="drawer-title">' + escHtml(edge.fromLabel) + ' ↔ ' + escHtml(edge.toLabel) + '（' + edge.totalLinks + ' 条联系 · ' + edge.articleCount + ' 篇涉及）</h3>'
          + '<div class="drawer-sub">Decision-1 主次主题共现 ' + edge.cooccurCount + ' 篇 · 导读正文互引 ' + edge.citeCount + ' 条</div>'
          + '</div>'
          + '<button type="button" class="btn-secondary" id="topic-drawer-close">收起列表</button>'
          + '</div>'
          + '<div style="overflow-x:auto;max-height:420px;overflow-y:auto;">'
          + (cooccurRows ? '<div class="edge-drawer-sec-title">主次主题共现（' + edge.cooccurCount + ' 篇）</div><table class="notebook-table"><tbody>' + cooccurRows + '</tbody></table>' : '')
          + (citeRows ? '<div class="edge-drawer-sec-title">导读正文跨桶互引（' + edge.citeCount + ' 条）</div><table class="notebook-table"><tbody>' + citeRows + '</tbody></table>' : '')
          + '</div>';
      }
      topicDrawer.classList.add('open');
      if (onInspectChange) onInspectChange({ kind: 'edge', item: edge });
      var closeBtn = topicDrawer.querySelector('#topic-drawer-close');
      if (closeBtn) closeBtn.addEventListener('click', function () { showBridgeOverview = false; selectTopicEdge(null); });
      wireSideDrawerControls();
    }

    function applyLandscapeHighlight() {
      if (propStrip) {
        propStrip.querySelectorAll('.topic-prop-pill').forEach(function (p) {
          p.classList.toggle('active', Boolean(selectedTopicId && p.getAttribute('data-tid') === selectedTopicId));
        });
      }
      var edgeObj = selectedTopicEdgeId ? topicEdgeById.get(selectedTopicEdgeId) : null;
      var nbrSet = new Set();
      if (selectedTopicId) {
        topicEdges.forEach(function (e) {
          if (e.fromId === selectedTopicId) nbrSet.add(e.toId);
          if (e.toId === selectedTopicId) nbrSet.add(e.fromId);
        });
      } else if (edgeObj) {
        nbrSet.add(edgeObj.fromId);
        nbrSet.add(edgeObj.toId);
      }

      bubbleSvg.querySelectorAll('.topic-bubble-group, .topic-wash-g').forEach(function (g) {
        var gid = g.getAttribute('data-tid');
        var isSel = Boolean(selectedTopicId && gid === selectedTopicId);
        var isNbr = Boolean((selectedTopicId || edgeObj) && nbrSet.has(gid));
        var isDim = Boolean((selectedTopicId && !isSel && !isNbr) || (edgeObj && !isNbr));
        g.classList.toggle('is-selected', isSel);
        g.classList.toggle('is-neighbor', isNbr);
        g.classList.toggle('is-dimmed', isDim);
      });
      bubbleSvg.querySelectorAll('.topic-edge-g, .topic-edge-badge-g').forEach(function (el) {
        var eid = el.getAttribute('data-eid');
        var fr = el.getAttribute('data-from');
        var to = el.getAttribute('data-to');
        var isSel = Boolean(selectedTopicEdgeId && eid === selectedTopicEdgeId);
        var isLit = Boolean(selectedTopicId && (fr === selectedTopicId || to === selectedTopicId));
        var isDim = Boolean((selectedTopicEdgeId && !isSel) || (selectedTopicId && !isLit));
        el.classList.toggle('is-selected', isSel);
        el.classList.toggle('is-lit', isLit);
        el.classList.toggle('is-dimmed', isDim);
      });

      var litFiles = new Set();
      if (edgeObj) {
        (edgeObj.cooccurFiles || []).forEach(function (x) { litFiles.add(x.rawFile); });
        (edgeObj.citePairs || []).forEach(function (x) {
          litFiles.add(x.fromFile);
          litFiles.add(x.toFile);
        });
      }
      bubbleSvg.querySelectorAll('.topic-bubble-dot').forEach(function (dot) {
        if (!edgeObj) {
          dot.classList.remove('is-edge-lit', 'is-dimmed');
          return;
        }
        var f = dot.getAttribute('data-file') || '';
        var pId = dot.getAttribute('data-bid') || '';
        var inEndpoint = pId === edgeObj.fromId || pId === edgeObj.toId;
        var isLit = inEndpoint && litFiles.has(f);
        dot.classList.toggle('is-edge-lit', isLit);
        dot.classList.toggle('is-dimmed', inEndpoint && !isLit);
      });
      syncTbBoil();
    }

    function notifyTopicSelection(bk) {
      if (!onSelectTopic) return;
      if (!bk) {
        onSelectTopic(null);
        return;
      }
      var shown = filterBucketBlogs(bk.blogs || []);
      var dkLabel = '';
      if (selectedBucketKindFilter) {
        var g = typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : {});
        var dkList = (g.RWCommon && g.RWCommon.DOC_KINDS) || [];
        for (var i = 0; i < dkList.length; i++) {
          if (dkList[i].id === selectedBucketKindFilter) {
            dkLabel = dkList[i].label || '';
            break;
          }
        }
        if (!dkLabel) {
          for (var j = 0; j < shown.length; j++) {
            if (shown[j] && shown[j].docKindLabel) {
              dkLabel = shown[j].docKindLabel;
              break;
            }
          }
        }
      }
      onSelectTopic({
        id: bk.id,
        label: bk.label,
        count: bk.count,
        shownCount: shown.length,
        docKind: selectedBucketKindFilter || '',
        docKindLabel: dkLabel || '',
      });
    }

    function selectTopicBucket(bucketId, forceOpen) {
      selectedTopicEdgeId = null;
      selectedBucketKindFilter = '';
      var nextId = (!forceOpen && selectedTopicId === bucketId) ? null : bucketId;
      selectedTopicId = nextId;
      var bk = buckets.find(function (x) { return x.id === selectedTopicId; }) || null;
      var mf = bk ? computeFallbackMastery(bk) : null;
      selectedBucketEngFilter = (mf && mf.hasData && mf.masteryQuarters <= 1 && mf.unreadCount > 0) ? 'unread' : '';
      applyLandscapeHighlight();
      renderTopicDrawer(bk);
      notifyTopicSelection(bk);
    }

    function selectTopicEdge(edgeId, forceOpen) {
      selectedTopicId = null;
      selectedBucketKindFilter = '';
      selectedTopicEdgeId = (!forceOpen && selectedTopicEdgeId === edgeId) ? null : edgeId;
      applyLandscapeHighlight();
      var edgeObj = selectedTopicEdgeId ? (topicEdgeById.get(selectedTopicEdgeId) || null) : null;
      renderTopicEdgeDrawer(edgeObj);
      if (onSelectTopic) onSelectTopic(null);
    }

    function clearSelection() {
      selectedTopicId = null;
      selectedTopicEdgeId = null;
      applyLandscapeHighlight();
      renderTopicDrawer(null);
      if (onSelectTopic) onSelectTopic(null);
    }

    var ordered = buckets.slice().sort(function (a, b) {
      if (a.isFallback !== b.isFallback) return a.isFallback ? 1 : -1;
      return b.count - a.count;
    });

    if (propStrip) {
      propStrip.innerHTML = ordered.map(function (bk) {
        return '<button type="button" class="topic-prop-pill' + (bk.isFallback ? ' is-fallback' : '') + '" data-tid="' + escHtml(bk.id) + '">'
          + '<span>' + escHtml(bk.label) + '</span>'
          + '<span class="topic-prop-cnt">' + bk.count + ' 篇 (' + bk.pct + '%)</span>'
          + '</button>';
      }).join('');
      propStrip.querySelectorAll('.topic-prop-pill').forEach(function (btn) {
        btn.addEventListener('click', function () {
          selectTopicBucket(btn.getAttribute('data-tid'));
        });
      });
    }

    var W = 960;
    var SIM_H = 600;
    function textWidthEst(s) {
      return Array.from(String(s || '')).reduce(function (acc, ch) {
        return acc + (ch.charCodeAt(0) > 127 ? 14 : 8);
      }, 0);
    }
    var maxCnt = Math.max.apply(null, [1].concat(ordered.map(function (b) { return b.count; })));
    var coreNodes = ordered.filter(function (bk) { return !bk.isFallback; });
    var fallbackNodes = ordered.filter(function (bk) { return bk.isFallback; });
    var anchorId = (coreNodes[0] || ordered[0]).id;
    var anchorAffMap = new Map();
    topicEdges.forEach(function (e) {
      if (e.fromId === anchorId) anchorAffMap.set(e.toId, e.forceAffinity || 0);
      if (e.toId === anchorId) anchorAffMap.set(e.fromId, e.forceAffinity || 0);
    });
    var ringNodes = coreNodes.slice(1).sort(function (a, b) {
      return ((anchorAffMap.get(b.id) || 0) - (anchorAffMap.get(a.id) || 0)) || (b.count - a.count);
    });

    var simNodes = [];
    ordered.forEach(function (bk) {
      var r = Math.round(Math.max(44, Math.min(112, Math.sqrt(Math.max(bk.count, 1) / maxCnt) * 94 + 22)));
      var labelW = Math.max(r * 1.4, textWidthEst(bk.label) + 18);
      var x = 480;
      var y = 270;
      if (bk.isFallback) {
        var fbIdx = fallbackNodes.findIndex(function (fn) { return fn.id === bk.id; });
        x = 810 - fbIdx * 120;
        y = 430;
      } else if (bk.id === anchorId) {
        x = 370;
        y = 235;
      } else {
        var idx = Math.max(0, ringNodes.findIndex(function (rn) { return rn.id === bk.id; }));
        var ang = -Math.PI * 0.45 + (idx / Math.max(1, ringNodes.length)) * Math.PI * 1.85;
        x = 485 + 265 * Math.cos(ang);
        y = 275 + 150 * Math.sin(ang);
      }
      simNodes.push({ id: bk.id, bk: bk, r: r, labelW: labelW, x: x, y: y });
    });
    var simById = new Map(simNodes.map(function (n) { return [n.id, n]; }));
    var maxForce = Math.max.apply(null, [0.01].concat(topicEdges.map(function (e) { return e.forceAffinity || 0; })));

    function clampSimNode(n) {
      var minX = Math.max(n.r + 18, n.labelW / 2 + 12);
      n.x = Math.max(minX, Math.min(W - minX, n.x));
      n.y = Math.max(n.r + 22, Math.min(SIM_H - n.r - 60, n.y));
    }

    function projectClearance(passes) {
      for (var p = 0; p < passes; p++) {
        for (var i = 0; i < simNodes.length; i++) {
          for (var j = i + 1; j < simNodes.length; j++) {
            var a = simNodes[i];
            var b = simNodes[j];
            var dx = b.x - a.x;
            var dy = b.y - a.y;
            var dist = Math.hypot(dx, dy) || 0.5;
            var minD = a.r + b.r + 52;
            if (dist < minD) {
              var push = (minD - dist) * 0.52 / dist;
              a.x -= dx * push;
              a.y -= dy * push;
              b.x += dx * push;
              b.y += dy * push;
            }
          }
        }
        for (var i2 = 0; i2 < simNodes.length; i2++) {
          for (var j2 = 0; j2 < simNodes.length; j2++) {
            if (i2 === j2) continue;
            var a2 = simNodes[i2];
            var b2 = simNodes[j2];
            var la = { x1: a2.x - a2.labelW / 2 - 8, x2: a2.x + a2.labelW / 2 + 8, y1: a2.y + a2.r + 2, y2: a2.y + a2.r + 56 };
            var cb = { x1: b2.x - b2.r - 18, x2: b2.x + b2.r + 18, y1: b2.y - b2.r - 18, y2: b2.y + b2.r + 18 };
            var ox = Math.min(la.x2, cb.x2) - Math.max(la.x1, cb.x1);
            var oy = Math.min(la.y2, cb.y2) - Math.max(la.y1, cb.y1);
            if (ox > 0 && oy > 0) {
              if (oy <= ox) {
                var dir = (a2.y + a2.r + 28) <= b2.y ? -1 : 1;
                a2.y += dir * oy * 0.52;
                b2.y -= dir * oy * 0.52;
              } else {
                var dirX = a2.x <= b2.x ? -1 : 1;
                a2.x += dirX * ox * 0.52;
                b2.x -= dirX * ox * 0.52;
              }
            }
            if (j2 > i2) {
              var lb = { x1: b2.x - b2.labelW / 2 - 8, x2: b2.x + b2.labelW / 2 + 8, y1: b2.y + b2.r + 2, y2: b2.y + b2.r + 56 };
              var lx = Math.min(la.x2, lb.x2) - Math.max(la.x1, lb.x1);
              var ly = Math.min(la.y2, lb.y2) - Math.max(la.y1, lb.y1);
              if (lx > 0 && ly > 0) {
                if (ly <= lx) {
                  var dirY2 = a2.y <= b2.y ? -1 : 1;
                  a2.y += dirY2 * ly * 0.52;
                  b2.y -= dirY2 * ly * 0.52;
                } else {
                  var dirX2 = a2.x <= b2.x ? -1 : 1;
                  a2.x += dirX2 * lx * 0.52;
                  b2.x -= dirX2 * lx * 0.52;
                }
              }
            }
          }
        }
        simNodes.forEach(clampSimNode);
      }
    }

    for (var step = 0; step < 220; step++) {
      topicEdges.forEach(function (e) {
        var a = simById.get(e.fromId);
        var b = simById.get(e.toId);
        if (!a || !b) return;
        var norm = Math.min(1, (e.forceAffinity || 0) / maxForce);
        var idealDist = a.r + b.r + 54 + (1 - norm) * 155;
        var dx = b.x - a.x;
        var dy = b.y - a.y;
        var dist = Math.hypot(dx, dy) || 1;
        var delta = (dist - idealDist) / dist;
        var stiff = 0.036 * (0.3 + norm);
        a.x += dx * delta * stiff;
        a.y += dy * delta * stiff;
        b.x -= dx * delta * stiff;
        b.y -= dy * delta * stiff;
      });
      simNodes.forEach(function (n) {
        if (n.bk.isFallback) {
          n.x += (815 - n.x) * 0.014;
          n.y += (425 - n.y) * 0.014;
        } else {
          n.x += (465 - n.x) * 0.008;
          n.y += (265 - n.y) * 0.008;
        }
      });
      projectClearance(2);
    }
    projectClearance(36);

    var minY = Math.min.apply(null, simNodes.map(function (n) { return n.y - n.r; }));
    var maxY = Math.max.apply(null, simNodes.map(function (n) { return n.y + n.r + 54; }));
    var shiftY = 24 - minY;
    var totalSvgH = Math.max(400, Math.ceil((maxY - minY) + 46));
    var laidOut = simNodes.map(function (n) {
      return Object.assign({}, n, {
        cx: Math.round(n.x),
        cy: Math.round(n.y + shiftY),
      });
    });
    var posById = new Map(laidOut.map(function (n) { return [n.id, n]; }));
    bubbleSvg.setAttribute('viewBox', '0 0 960 ' + totalSvgH);

    var NS = 'http://www.w3.org/2000/svg';
    var TB_WASH_PALETTE = ['#248a7a', '#2c54aa', '#da8e22', '#d44434', '#3d6b7d', '#8f5c34'];
    var TB_INK_PALETTE = ['#176b5e', '#20428d', '#b56f0e', '#b83324', '#2e5768', '#704422'];
    var reducedMotion = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var tbBoilTimer = null;
    var tbBoilFrame = 0;

    function mkSvg(tag, attrs) {
      var n = document.createElementNS(NS, tag);
      if (attrs) Object.keys(attrs).forEach(function (k) { n.setAttribute(k, String(attrs[k])); });
      return n;
    }

    bubbleSvg.innerHTML = '';
    var tbDefs = mkSvg('defs');
    var tbWf = mkSvg('filter', { id: 'tb-yuasa-wash', filterUnits: 'userSpaceOnUse', x: '-40', y: '-40', width: '1040', height: String(totalSvgH + 80) });
    tbWf.appendChild(mkSvg('feTurbulence', { type: 'fractalNoise', baseFrequency: '0.018', numOctaves: '3', seed: '6', result: 'n' }));
    tbWf.appendChild(mkSvg('feDisplacementMap', { in: 'SourceGraphic', in2: 'n', scale: '16', xChannelSelector: 'R', yChannelSelector: 'G', result: 'd' }));
    tbWf.appendChild(mkSvg('feGaussianBlur', { in: 'd', stdDeviation: '1.8' }));
    tbDefs.appendChild(tbWf);

    var tbEdgeRest = mkSvg('filter', { id: 'tb-yuasa-edge-rest', filterUnits: 'userSpaceOnUse', x: '-40', y: '-40', width: '1040', height: String(totalSvgH + 80) });
    tbEdgeRest.appendChild(mkSvg('feTurbulence', { type: 'turbulence', baseFrequency: '0.030', numOctaves: '2', seed: '7', result: 'en' }));
    tbEdgeRest.appendChild(mkSvg('feDisplacementMap', { in: 'SourceGraphic', in2: 'en', scale: '1.9', xChannelSelector: 'R', yChannelSelector: 'G' }));
    tbDefs.appendChild(tbEdgeRest);

    [2, 11, 29].forEach(function (seed, fi) {
      var bf = mkSvg('filter', { id: 'tb-yuasa-boil-' + fi, filterUnits: 'userSpaceOnUse', x: '-40', y: '-40', width: '1040', height: String(totalSvgH + 80) });
      bf.appendChild(mkSvg('feTurbulence', { type: 'turbulence', baseFrequency: '0.032', numOctaves: '2', seed: String(seed), result: 'tn' }));
      bf.appendChild(mkSvg('feDisplacementMap', { in: 'SourceGraphic', in2: 'tn', scale: '2.2', xChannelSelector: 'R', yChannelSelector: 'G' }));
      tbDefs.appendChild(bf);
    });
    var fogPat = mkSvg('pattern', { id: 'tb-fog-hatch', width: '8', height: '8', patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(38)' });
    fogPat.appendChild(mkSvg('rect', { x: '0', y: '0', width: '8', height: '8', fill: '#f8f7f2', 'fill-opacity': '0.62' }));
    fogPat.appendChild(mkSvg('line', { x1: '0', y1: '0', x2: '0', y2: '8', stroke: '#6d736f', 'stroke-width': '1.0', 'stroke-opacity': '0.18' }));
    tbDefs.appendChild(fogPat);
    bubbleSvg.appendChild(tbDefs);
    ensureMasteryLegend();

    function quarterArcPath(cx, cy, radius, qIdx) {
      var startDeg = -90 + qIdx * 90 + 4.5;
      var endDeg = -90 + (qIdx + 1) * 90 - 4.5;
      var sRad = (startDeg * Math.PI) / 180;
      var eRad = (endDeg * Math.PI) / 180;
      var x1 = cx + radius * Math.cos(sRad);
      var y1 = cy + radius * Math.sin(sRad);
      var x2 = cx + radius * Math.cos(eRad);
      var y2 = cy + radius * Math.sin(eRad);
      return 'M ' + x1.toFixed(2) + ' ' + y1.toFixed(2) + ' A ' + radius.toFixed(2) + ' ' + radius.toFixed(2) + ' 0 0 1 ' + x2.toFixed(2) + ' ' + y2.toFixed(2);
    }

    var washesLayer = mkSvg('g', { id: 'topic-washes-layer', filter: 'url(#tb-yuasa-wash)', 'pointer-events': 'none' });
    var edgesLayer = document.createElementNS(NS, 'g');
    edgesLayer.setAttribute('id', 'topic-edges-layer');
    edgesLayer.setAttribute('filter', 'url(#tb-yuasa-edge-rest)');
    var bubblesLayer = document.createElementNS(NS, 'g');
    bubblesLayer.setAttribute('id', 'topic-bubbles-layer');
    var badgesLayer = document.createElementNS(NS, 'g');
    badgesLayer.setAttribute('id', 'topic-edge-badges-layer');
    var hoverRaysLayer = document.createElementNS(NS, 'g');
    hoverRaysLayer.setAttribute('id', 'topic-hover-rays-layer');
    hoverRaysLayer.setAttribute('class', 'topic-hover-rays-layer');
    hoverRaysLayer.setAttribute('pointer-events', 'none');

    function syncTbBoil() {
      var raysActive = bubbleSvg.classList.contains('has-dot-hover');
      var edgesActive = Boolean(edgesLayer.querySelector('.topic-edge-g.is-lit, .topic-edge-g.is-selected'));
      if (reducedMotion || (!raysActive && !edgesActive)) {
        if (tbBoilTimer) { clearInterval(tbBoilTimer); tbBoilTimer = null; }
        hoverRaysLayer.removeAttribute('filter');
        edgesLayer.setAttribute('filter', 'url(#tb-yuasa-edge-rest)');
        return;
      }
      var fUrl = 'url(#tb-yuasa-boil-' + tbBoilFrame + ')';
      if (raysActive) hoverRaysLayer.setAttribute('filter', fUrl);
      else hoverRaysLayer.removeAttribute('filter');
      if (edgesActive) edgesLayer.setAttribute('filter', fUrl);
      else edgesLayer.setAttribute('filter', 'url(#tb-yuasa-edge-rest)');
      if (tbBoilTimer) return;
      tbBoilTimer = setInterval(function () {
        var rAct = bubbleSvg.classList.contains('has-dot-hover');
        var eAct = Boolean(edgesLayer.querySelector('.topic-edge-g.is-lit, .topic-edge-g.is-selected'));
        if (!rAct && !eAct) {
          clearInterval(tbBoilTimer);
          tbBoilTimer = null;
          hoverRaysLayer.removeAttribute('filter');
          edgesLayer.setAttribute('filter', 'url(#tb-yuasa-edge-rest)');
          return;
        }
        tbBoilFrame = (tbBoilFrame + 1) % 3;
        var nextUrl = 'url(#tb-yuasa-boil-' + tbBoilFrame + ')';
        if (rAct) hoverRaysLayer.setAttribute('filter', nextUrl);
        else hoverRaysLayer.removeAttribute('filter');
        if (eAct) edgesLayer.setAttribute('filter', nextUrl);
        else edgesLayer.setAttribute('filter', 'url(#tb-yuasa-edge-rest)');
      }, 165);
    }

    var bubbleGroupById = new Map();
    var washGroupById = new Map();
    var dotEntriesByFile = new Map();
    var dotEntriesByFileAndBucket = new Map();

    function clearHoverRays() {
      while (hoverRaysLayer.firstChild) hoverRaysLayer.removeChild(hoverRaysLayer.firstChild);
      bubbleSvg.classList.remove('has-dot-hover');
      bubbleSvg.querySelectorAll('.is-hover-target').forEach(function (el) { el.classList.remove('is-hover-target'); });
      bubbleSvg.querySelectorAll('.is-hover-src, .is-hover-target-dot').forEach(function (el) {
        el.classList.remove('is-hover-src', 'is-hover-target-dot');
      });
      syncTbBoil();
    }

    function showDotHoverRays(b, srcDotEl, dx, dy, srcBucketId) {
      clearHoverRays();
      var links = Array.isArray(b.linkedBuckets) ? b.linkedBuckets : [];
      if (links.length === 0) return null;

      bubbleSvg.classList.add('has-dot-hover');
      srcDotEl.classList.add('is-hover-src');
      var srcGrp = bubbleGroupById.get(srcBucketId);
      if (srcGrp) srcGrp.classList.add('is-hover-target');
      var srcWash = washGroupById.get(srcBucketId);
      if (srcWash) srcWash.classList.add('is-hover-target');

      var citedMap = citeTargetsByFile.get(b.rawFile);
      var rayIdx = 0;
      var sumUx = 0;
      var sumUy = 0;
      var rayInfos = [];

      links.forEach(function (lk) {
        var targetNode = posById.get(lk.bucketId);
        if (!targetNode) return;
        var tGrp = bubbleGroupById.get(lk.bucketId);
        if (tGrp) tGrp.classList.add('is-hover-target');
        var tWash = washGroupById.get(lk.bucketId);
        if (tWash) tWash.classList.add('is-hover-target');

        var hasCooccur = Array.isArray(lk.kinds) && lk.kinds.indexOf('cooccur') >= 0;
        var hasCite = Array.isArray(lk.kinds) && lk.kinds.indexOf('cite') >= 0;
        var kindTag = (hasCooccur && hasCite) ? '次主题+互引' : (hasCooccur ? '次主题' : '互引');
        var clsSuffix = hasCooccur ? 'is-cooccur' : 'is-cite';

        // Highlight specific cited target dot(s) if available
        var targetDotCoords = [];
        var citedSet = citedMap ? citedMap.get(lk.bucketId) : null;
        if (citedSet) {
          citedSet.forEach(function (tf) {
            var ent = dotEntriesByFileAndBucket.get(tf + '::' + lk.bucketId) || dotEntriesByFile.get(tf);
            if (ent) {
              ent.el.classList.add('is-hover-target-dot');
              targetDotCoords.push({ x: ent.x, y: ent.y });
            }
          });
        }

        // Aim toward cited dot mean if present, otherwise target bucket rim nearest to hovered dot
        var aimX = targetDotCoords.length > 0
          ? targetDotCoords.reduce(function (s, p) { return s + p.x; }, 0) / targetDotCoords.length
          : targetNode.cx;
        var aimY = targetDotCoords.length > 0
          ? targetDotCoords.reduce(function (s, p) { return s + p.y; }, 0) / targetDotCoords.length
          : targetNode.cy;

        var ddx = aimX - dx;
        var ddy = aimY - dy;
        var dist = Math.hypot(ddx, ddy) || 1;
        var ux = ddx / dist;
        var uy = ddy / dist;
        sumUx += ux;
        sumUy += uy;
        var ex = targetDotCoords.length > 0 ? aimX : (targetNode.cx - ux * (targetNode.r + 3));
        var ey = targetDotCoords.length > 0 ? aimY : (targetNode.cy - uy * (targetNode.r + 3));

        var mxR = (dx + ex) / 2;
        var myR = (dy + ey) / 2;
        var nxR = -uy;
        var nyR = ux;
        var bend = ((rayIdx % 2 === 0 ? 1 : -1) * Math.min(48, Math.max(18, dist * 0.14))) + Math.floor(rayIdx / 2) * 14;
        var qxR = Math.max(18, Math.min(942, mxR + nxR * bend));
        var qyR = Math.max(18, Math.min(totalSvgH - 18, myR + nyR * bend));
        var rayD = 'M ' + dx.toFixed(1) + ' ' + dy.toFixed(1) + ' Q ' + qxR.toFixed(1) + ' ' + qyR.toFixed(1) + ' ' + ex.toFixed(1) + ' ' + ey.toFixed(1);

        var glowPath = document.createElementNS(NS, 'path');
        glowPath.setAttribute('class', 'topic-hover-ray-glow ' + clsSuffix);
        glowPath.setAttribute('d', rayD);
        hoverRaysLayer.appendChild(glowPath);

        var rayPath = document.createElementNS(NS, 'path');
        rayPath.setAttribute('class', 'topic-hover-ray ' + clsSuffix);
        rayPath.setAttribute('d', rayD);
        hoverRaysLayer.appendChild(rayPath);

        if (hasCooccur && typeof rayPath.getTotalLength === 'function') {
          var rLen = rayPath.getTotalLength();
          rayPath.style.strokeDasharray = String(rLen);
          rayPath.style.strokeDashoffset = String(rLen);
          requestAnimationFrame(function () { rayPath.style.strokeDashoffset = '0'; });
        }

        var endDot = document.createElementNS(NS, 'circle');
        endDot.setAttribute('class', 'topic-hover-ray-end ' + clsSuffix);
        endDot.setAttribute('cx', ex.toFixed(1));
        endDot.setAttribute('cy', ey.toFixed(1));
        endDot.setAttribute('r', '4');
        hoverRaysLayer.appendChild(endDot);

        // Place inline tag near t = 0.56 along ray
        var tM = 0.56;
        var omtM = 1 - tM;
        var lx = omtM * omtM * dx + 2 * omtM * tM * qxR + tM * tM * ex;
        var ly = omtM * omtM * dy + 2 * omtM * tM * qyR + tM * tM * ey;
        var targetLabel = (bucketById.get(lk.bucketId) || {}).label || lk.bucketLabel || lk.bucketId;
        var tagTxt = '→ ' + targetLabel + ' · ' + kindTag;
        var tw = Math.max(66, textWidthEst(tagTxt) * 0.86 + 16);
        var th = 20;
        lx = Math.max(tw / 2 + 8, Math.min(952 - tw / 2, lx));
        ly = Math.max(th / 2 + 6, Math.min(totalSvgH - th / 2 - 6, ly));

        var tagG = document.createElementNS(NS, 'g');
        tagG.setAttribute('class', 'topic-hover-ray-tag ' + clsSuffix);
        var tagBg = document.createElementNS(NS, 'rect');
        tagBg.setAttribute('class', 'topic-hover-ray-pill');
        tagBg.setAttribute('x', (lx - tw / 2).toFixed(1));
        tagBg.setAttribute('y', (ly - th / 2).toFixed(1));
        tagBg.setAttribute('width', tw.toFixed(1));
        tagBg.setAttribute('height', String(th));
        tagBg.setAttribute('rx', '10');
        var tagLbl = document.createElementNS(NS, 'text');
        tagLbl.setAttribute('class', 'topic-hover-ray-lbl');
        tagLbl.setAttribute('x', lx.toFixed(1));
        tagLbl.setAttribute('y', (ly + 3.8).toFixed(1));
        tagLbl.setAttribute('text-anchor', 'middle');
        tagLbl.textContent = tagTxt;
        tagG.appendChild(tagBg);
        tagG.appendChild(tagLbl);
        hoverRaysLayer.appendChild(tagG);

        var pts = [];
        for (var sk = 0; sk <= 12; sk++) {
          var tS = sk / 12;
          var omtS = 1 - tS;
          pts.push({
            x: omtS * omtS * dx + 2 * omtS * tS * qxR + tS * tS * ex,
            y: omtS * omtS * dy + 2 * omtS * tS * qyR + tS * tS * ey,
          });
        }
        rayInfos.push({
          pts: pts,
          tagBox: { x1: lx - tw / 2, y1: ly - th / 2, x2: lx + tw / 2, y2: ly + th / 2 },
          endPt: { x: ex, y: ey },
          targetBucketId: lk.bucketId,
        });

        rayIdx++;
      });

      if (rayIdx > 0) {
        var rSize = 7.5, rb = 2.6;
        hoverRaysLayer.appendChild(mkSvg('path', {
          'class': 'topic-hover-reticle',
          d: 'M ' + (dx - rSize) + ' ' + (dy - rSize + rb) + ' V ' + (dy - rSize) + ' H ' + (dx - rSize + rb)
            + ' M ' + (dx + rSize - rb) + ' ' + (dy - rSize) + ' H ' + (dx + rSize) + ' V ' + (dy - rSize + rb)
            + ' M ' + (dx - rSize) + ' ' + (dy + rSize - rb) + ' V ' + (dy + rSize) + ' H ' + (dx - rSize + rb)
            + ' M ' + (dx + rSize - rb) + ' ' + (dy + rSize) + ' H ' + (dx + rSize) + ' V ' + (dy + rSize - rb),
        }));
        syncTbBoil();
      }
      return rayIdx > 0 ? { dx: sumUx / rayIdx, dy: sumUy / rayIdx, rays: rayInfos } : null;
    }

    var placedBadgeBoxes = [];
    var placedMidPts = [];
    var circleObsBoxes = laidOut.map(function (n) {
      return { x1: n.cx - n.r - 4, x2: n.cx + n.r + 4, y1: n.cy - n.r - 4, y2: n.cy + n.r + 4 };
    });
    var labelObsBoxes = laidOut.map(function (n) {
      return { x1: n.cx - n.labelW / 2 - 6, x2: n.cx + n.labelW / 2 + 6, y1: n.cy + n.r + 2, y2: n.cy + n.r + 54 };
    });
    function boxOverlaps(b1, b2) {
      return !(b1.x2 <= b2.x1 || b1.x1 >= b2.x2 || b1.y2 <= b2.y1 || b1.y1 >= b2.y2);
    }

    function segIntersectsBox(x1, y1, x2, y2, box) {
      var dx = x2 - x1;
      var dy = y2 - y1;
      var p = [-dx, dx, -dy, dy];
      var q = [x1 - box.x1, box.x2 - x1, y1 - box.y1, box.y2 - y1];
      var t0 = 0;
      var t1 = 1;
      for (var k = 0; k < 4; k++) {
        if (Math.abs(p[k]) < 1e-9) {
          if (q[k] < 0) return false;
        } else {
          var t = q[k] / p[k];
          if (p[k] < 0) {
            if (t > t1) return false;
            if (t > t0) t0 = t;
          } else {
            if (t < t0) return false;
            if (t < t1) t1 = t;
          }
        }
      }
      return t0 <= t1;
    }

    function boxOverlapArea(a, b) {
      var ox = Math.max(0, Math.min(a.x2, b.x2) - Math.max(a.x1, b.x1));
      var oy = Math.max(0, Math.min(a.y2, b.y2) - Math.max(a.y1, b.y1));
      return ox * oy;
    }

    function expandBox(b, pad) {
      return { x1: b.x1 - pad, y1: b.y1 - pad, x2: b.x2 + pad, y2: b.y2 + pad };
    }

    function placeTipAvoidingObstacles(anchorSvgX, anchorSvgY, rayVec, activeBucketIds) {
      if (!topicTip) return;
      topicTip.style.left = '0px';
      topicTip.style.top = '0px';
      topicTip.style.visibility = 'hidden';
      topicTip.style.display = 'block';

      var hostEl = topicTip.offsetParent || bubbleSvg.parentElement;
      var hostRect = hostEl ? hostEl.getBoundingClientRect() : bubbleSvg.getBoundingClientRect();
      var svgRect = bubbleSvg.getBoundingClientRect();
      var offX = svgRect.left - hostRect.left;
      var offY = svgRect.top - hostRect.top;
      var scaleX = (svgRect.width || 1) / 960;
      var scaleY = (svgRect.height || 1) / totalSvgH;
      var toPxX = function (sx) { return offX + sx * scaleX; };
      var toPxY = function (sy) { return offY + sy * scaleY; };

      var hostW = Math.max(200, hostRect.width || svgRect.width || 600);
      var hostH = Math.max(160, hostRect.height || svgRect.height || 400);
      var tipW = Math.min(hostW - 12, topicTip.offsetWidth || 236);
      var tipH = Math.min(hostH - 12, topicTip.offsetHeight || 64);
      var maxLeft = Math.max(6, hostW - tipW - 6);
      var maxTop = Math.max(6, hostH - tipH - 6);
      var clampX = function (v) { return Math.max(6, Math.min(maxLeft, v)); };
      var clampY = function (v) { return Math.max(6, Math.min(maxTop, v)); };

      var ax = toPxX(anchorSvgX);
      var ay = toPxY(anchorSvgY);
      var gap = 16;

      var rawCands = [
        [ax + gap, ay - tipH / 2],
        [ax - tipW - gap, ay - tipH / 2],
        [ax + gap, ay - tipH - gap],
        [ax - tipW - gap, ay - tipH - gap],
        [ax + gap, ay + gap],
        [ax - tipW - gap, ay + gap],
        [ax - tipW / 2, ay - tipH - gap],
        [ax - tipW / 2, ay + gap],
      ];
      if (rayVec && (Math.abs(rayVec.dx) > 0.05 || Math.abs(rayVec.dy) > 0.05)) {
        rawCands.push([ax - rayVec.dx * 28 - (rayVec.dx >= 0 ? tipW : 0), ay - rayVec.dy * 24 - tipH / 2]);
        rawCands.push([ax - rayVec.dx * 54 - tipW / 2, ay - rayVec.dy * 42 - tipH / 2]);
      }
      rawCands.push(
        [6, clampY(ay - tipH / 2)],
        [maxLeft, clampY(ay - tipH / 2)],
        [clampX(ax - tipW / 2), 6],
        [clampX(ax - tipW / 2), maxTop],
        [6, 6],
        [maxLeft, 6],
        [6, maxTop],
        [maxLeft, maxTop]
      );

      var raysPx = (rayVec && Array.isArray(rayVec.rays)) ? rayVec.rays.map(function (r) {
        return {
          pts: r.pts.map(function (p) { return { x: toPxX(p.x), y: toPxY(p.y) }; }),
          tagBox: r.tagBox ? {
            x1: toPxX(r.tagBox.x1),
            y1: toPxY(r.tagBox.y1),
            x2: toPxX(r.tagBox.x2),
            y2: toPxY(r.tagBox.y2),
          } : null,
          endPt: r.endPt ? { x: toPxX(r.endPt.x), y: toPxY(r.endPt.y) } : null,
        };
      }) : [];

      var activeSet = activeBucketIds || new Set();
      var bubblePx = laidOut.map(function (n) {
        var rxP = (n.r + 3) * scaleX;
        var ryP = (n.r + 3) * scaleY;
        var cxP = toPxX(n.cx);
        var cyP = toPxY(n.cy);
        return {
          isActive: activeSet.has(n.id),
          box: { x1: cxP - rxP, y1: cyP - ryP, x2: cxP + rxP, y2: cyP + ryP },
          area: Math.max(1, (2 * rxP) * (2 * ryP)),
        };
      });

      var best = { x: clampX(ax + gap), y: clampY(ay + gap), score: Infinity };
      var seenKeys = new Set();
      rawCands.forEach(function (c) {
        var x = Math.round(clampX(c[0]));
        var y = Math.round(clampY(c[1]));
        var key = x + ':' + y;
        if (seenKeys.has(key)) return;
        seenKeys.add(key);

        var rect = { x1: x, y1: y, x2: x + tipW, y2: y + tipH };
        var rectRayPad = expandBox(rect, 10);
        var rectTagPad = expandBox(rect, 8);
        var rectPtPad = expandBox(rect, 12);
        var score = 0;

        raysPx.forEach(function (r) {
          var hitSeg = false;
          for (var si = 1; si < r.pts.length; si++) {
            if (segIntersectsBox(r.pts[si - 1].x, r.pts[si - 1].y, r.pts[si].x, r.pts[si].y, rectRayPad)) {
              hitSeg = true;
              break;
            }
          }
          if (hitSeg) score += 120000;
          if (r.tagBox && boxOverlaps(rectTagPad, r.tagBox)) score += 90000;
          if (r.endPt && r.endPt.x >= rectPtPad.x1 && r.endPt.x <= rectPtPad.x2 && r.endPt.y >= rectPtPad.y1 && r.endPt.y <= rectPtPad.y2) {
            score += 60000;
          }
        });

        if (ax >= rectPtPad.x1 && ax <= rectPtPad.x2 && ay >= rectPtPad.y1 && ay <= rectPtPad.y2) {
          score += 60000;
        }

        var tipArea = Math.max(1, tipW * tipH);
        bubblePx.forEach(function (bp) {
          var oa = boxOverlapArea(rect, bp.box);
          if (oa > 0) {
            var ratio = Math.min(1, oa / Math.min(tipArea, bp.area));
            score += (bp.isActive ? 3000 : 500) * ratio;
          }
        });

        var rcx = x + tipW / 2;
        var rcy = y + tipH / 2;
        score += Math.hypot(rcx - ax, rcy - ay) * 0.35;

        if (score < best.score) {
          best = { x: x, y: y, score: score };
        }
      });

      topicTip.style.left = best.x + 'px';
      topicTip.style.top = best.y + 'px';
      topicTip.style.visibility = 'visible';
    }

    function showEdgeTip(edge, bx, by, edgeRayInfo) {
      if (!topicTip) return;
      topicTip.innerHTML = '<div class="lt-tip-title">' + escHtml(edge.fromLabel) + ' ↔ ' + escHtml(edge.toLabel) + '</div>'
        + '<div class="lt-tip-meta">' + edge.totalLinks + ' 条关联（' + edge.cooccurCount + ' 共现 · ' + edge.citeCount + ' 互引）· ' + edge.articleCount + ' 篇 · 点击看跨界</div>';
      var activeIds = new Set([edge.fromId, edge.toId]);
      placeTipAvoidingObstacles(bx, by, edgeRayInfo ? { dx: 0, dy: 0, rays: [edgeRayInfo] } : null, activeIds);
    }
    function hideTip() {
      if (topicTip) {
        topicTip.style.display = 'none';
        topicTip.style.visibility = '';
      }
    }

    var weakThreshold = Number(tl.weakLinkThreshold != null ? tl.weakLinkThreshold : 2);

    topicEdges.forEach(function (e, eIdx) {
      var a = posById.get(e.fromId);
      var b = posById.get(e.toId);
      if (!a || !b) return;
      var dx = b.cx - a.cx;
      var dy = b.cy - a.cy;
      var dist = Math.hypot(dx, dy) || 1;
      var ux = dx / dist;
      var uy = dy / dist;
      var mx = (a.cx + b.cx) / 2;
      var my = (a.cy + b.cy) / 2;
      var nx = -uy;
      var ny = ux;

      function buildTrimmedCurve(cb) {
        var cqx = mx + nx * cb;
        var cqy = my + ny * cb;
        var aqDx = cqx - a.cx;
        var aqDy = cqy - a.cy;
        var aqLen = Math.hypot(aqDx, aqDy) || 1;
        var csx = a.cx + (aqDx / aqLen) * (a.r + 4);
        var csy = a.cy + (aqDy / aqLen) * (a.r + 4);
        var qbDx = b.cx - cqx;
        var qbDy = b.cy - cqy;
        var qbLen = Math.hypot(qbDx, qbDy) || 1;
        var cex = b.cx - (qbDx / qbLen) * (b.r + 4);
        var cey = b.cy - (qbDy / qbLen) * (b.r + 4);
        return { sx: csx, sy: csy, qx: cqx, qy: cqy, ex: cex, ey: cey };
      }

      var signBias = eIdx % 2 === 0 ? 1 : -1;
      var candBends = [16 * signBias, -16 * signBias, 48 * signBias, -48 * signBias, 86 * signBias, -86 * signBias, 126 * signBias, -126 * signBias, 165 * signBias, -165 * signBias];
      var bestCurve = buildTrimmedCurve(candBends[0]);
      var bestScore = Infinity;
      var tsList = [0.1, 0.24, 0.38, 0.5, 0.62, 0.76, 0.9];
      for (var bi = 0; bi < candBends.length; bi++) {
        var cb = candBends[bi];
        var crv = buildTrimmedCurve(cb);
        var penalty = Math.abs(cb) * 0.08;
        if (crv.qx < 20 || crv.qx > 940 || crv.qy < 16 || crv.qy > totalSvgH - 16) penalty += 140;
        for (var ti = 0; ti < tsList.length; ti++) {
          var tS = tsList[ti];
          var omt = 1 - tS;
          var pxS = omt * omt * crv.sx + 2 * omt * tS * crv.qx + tS * tS * crv.ex;
          var pyS = omt * omt * crv.sy + 2 * omt * tS * crv.qy + tS * tS * crv.ey;
          if (pxS < 14 || pxS > 946 || pyS < 12 || pyS > totalSvgH - 12) penalty += 80;
          for (var ci = 0; ci < laidOut.length; ci++) {
            var c = laidOut[ci];
            if (c.id !== a.id && c.id !== b.id) {
              var cd = Math.hypot(pxS - c.cx, pyS - c.cy);
              if (cd < c.r + 14) penalty += (c.r + 14 - cd) * 4.5 + 110;
            }
            var lb = { x1: c.cx - c.labelW / 2 - 4, x2: c.cx + c.labelW / 2 + 4, y1: c.cy + c.r + 2, y2: c.cy + c.r + 54 };
            if (pxS >= lb.x1 && pxS <= lb.x2 && pyS >= lb.y1 && pyS <= lb.y2) penalty += 90;
          }
          if (tS === 0.5) {
            for (var pi = 0; pi < placedMidPts.length; pi++) {
              var pm = placedMidPts[pi];
              var md = Math.hypot(pxS - pm.x, pyS - pm.y);
              if (md < 34) penalty += (34 - md) * 1.4;
            }
          }
        }
        if (penalty < bestScore) {
          bestScore = penalty;
          bestCurve = crv;
        }
      }
      var sx = bestCurve.sx;
      var sy = bestCurve.sy;
      var qx = bestCurve.qx;
      var qy = bestCurve.qy;
      var ex = bestCurve.ex;
      var ey = bestCurve.ey;
      placedMidPts.push({ x: 0.25 * sx + 0.5 * qx + 0.25 * ex, y: 0.25 * sy + 0.5 * qy + 0.25 * ey });
      var pathD = 'M ' + sx.toFixed(1) + ' ' + sy.toFixed(1) + ' Q ' + qx.toFixed(1) + ' ' + qy.toFixed(1) + ' ' + ex.toFixed(1) + ' ' + ey.toFixed(1);

      var isWeak = weakThreshold > 0 && e.totalLinks <= weakThreshold;
      var sw = Math.max(1.1, Math.min(4.2, 1.0 + Math.sqrt(e.totalLinks) * 0.72));
      var baseOp = isWeak ? 0.18 : Math.min(0.56, 0.24 + ((e.forceAffinity || 0) / maxForce) * 0.34);

      var eg = document.createElementNS(NS, 'g');
      eg.setAttribute('class', 'topic-edge-g' + (isWeak ? ' is-weak' : ''));
      eg.setAttribute('data-eid', e.id);
      eg.setAttribute('data-from', e.fromId);
      eg.setAttribute('data-to', e.toId);

      var hit = document.createElementNS(NS, 'path');
      hit.setAttribute('class', 'topic-edge-hit');
      hit.setAttribute('d', pathD);
      var glow = document.createElementNS(NS, 'path');
      glow.setAttribute('class', 'topic-edge-glow');
      glow.setAttribute('d', pathD);
      var vis = document.createElementNS(NS, 'path');
      vis.setAttribute('class', 'topic-edge-path');
      vis.setAttribute('d', pathD);
      vis.style.strokeWidth = sw.toFixed(2) + 'px';
      vis.style.strokeOpacity = baseOp.toFixed(2);
      var endA = document.createElementNS(NS, 'circle');
      endA.setAttribute('class', 'topic-edge-end');
      endA.setAttribute('cx', sx.toFixed(1));
      endA.setAttribute('cy', sy.toFixed(1));
      endA.setAttribute('r', '3.4');
      var endB = document.createElementNS(NS, 'circle');
      endB.setAttribute('class', 'topic-edge-end');
      endB.setAttribute('cx', ex.toFixed(1));
      endB.setAttribute('cy', ey.toFixed(1));
      endB.setAttribute('r', '3.4');
      var fleck = document.createElementNS(NS, 'circle');
      fleck.setAttribute('class', 'topic-edge-fleck');
      fleck.setAttribute('cx', (ex + nx * 6 * signBias).toFixed(1));
      fleck.setAttribute('cy', (ey + ny * 6 * signBias).toFixed(1));
      fleck.setAttribute('r', '1.45');
      eg.appendChild(hit);
      eg.appendChild(glow);
      eg.appendChild(vis);
      eg.appendChild(endA);
      eg.appendChild(endB);
      eg.appendChild(fleck);

      var badgeTxt = String(e.totalLinks);
      var bw = Math.max(22, badgeTxt.length * 8 + 12);
      var bh = 18;
      var bx = 0.25 * sx + 0.5 * qx + 0.25 * ex;
      var by = 0.25 * sy + 0.5 * qy + 0.25 * ey;
      var bestBadgeScore = Infinity;
      var tCands = [0.5, 0.36, 0.64, 0.22, 0.78, 0.14, 0.86];
      for (var tci = 0; tci < tCands.length; tci++) {
        var tCand = tCands[tci];
        var omtC = 1 - tCand;
        var cxC = omtC * omtC * sx + 2 * omtC * tCand * qx + tCand * tCand * ex;
        var cyC = omtC * omtC * sy + 2 * omtC * tCand * qy + tCand * tCand * ey;
        var cBox = { x1: cxC - bw / 2 - 2, x2: cxC + bw / 2 + 2, y1: cyC - bh / 2 - 2, y2: cyC + bh / 2 + 2 };
        var bScore = Math.abs(tCand - 0.5) * 12;
        if (labelObsBoxes.some(function (ob) { return boxOverlaps(cBox, ob); })) bScore += 2000;
        if (circleObsBoxes.some(function (ob) { return boxOverlaps(cBox, ob); })) bScore += 800;
        if (!isWeak && placedBadgeBoxes.some(function (ob) { return boxOverlaps(cBox, ob); })) bScore += 400;
        if (bScore < bestBadgeScore) {
          bestBadgeScore = bScore;
          bx = cxC;
          by = cyC;
        }
        if (bScore < 10) break;
      }
      if (!isWeak) {
        placedBadgeBoxes.push({ x1: bx - bw / 2 - 2, x2: bx + bw / 2 + 2, y1: by - bh / 2 - 2, y2: by + bh / 2 + 2 });
      }

      var bgG = document.createElementNS(NS, 'g');
      bgG.setAttribute('class', 'topic-edge-badge-g' + (isWeak ? ' is-weak' : ''));
      bgG.setAttribute('data-eid', e.id);
      bgG.setAttribute('data-from', e.fromId);
      bgG.setAttribute('data-to', e.toId);
      var rect = document.createElementNS(NS, 'rect');
      rect.setAttribute('class', 'topic-edge-badge-bg');
      rect.setAttribute('x', (bx - bw / 2).toFixed(1));
      rect.setAttribute('y', (by - bh / 2).toFixed(1));
      rect.setAttribute('width', String(bw));
      rect.setAttribute('height', String(bh));
      rect.setAttribute('rx', '9');
      var txt = document.createElementNS(NS, 'text');
      txt.setAttribute('class', 'topic-edge-badge-txt');
      txt.setAttribute('x', bx.toFixed(1));
      txt.setAttribute('y', (by + 4).toFixed(1));
      txt.setAttribute('text-anchor', 'middle');
      txt.textContent = badgeTxt;
      bgG.appendChild(rect);
      bgG.appendChild(txt);

      var edgeRayPts = [];
      for (var ek = 0; ek <= 10; ek++) {
        var tE = ek / 10;
        var omtE = 1 - tE;
        edgeRayPts.push({
          x: omtE * omtE * sx + 2 * omtE * tE * qx + tE * tE * ex,
          y: omtE * omtE * sy + 2 * omtE * tE * qy + tE * tE * ey,
        });
      }
      var edgeRayInfo = {
        pts: edgeRayPts,
        tagBox: { x1: bx - bw / 2, y1: by - bh / 2, x2: bx + bw / 2, y2: by + bh / 2 },
        endPt: null,
      };

      [eg, bgG].forEach(function (el) {
        el.addEventListener('click', function (ev) {
          ev.stopPropagation();
          selectTopicEdge(e.id);
        });
        el.addEventListener('mouseenter', function () {
          showEdgeTip(e, bx, by, edgeRayInfo);
          if (!selectedTopicId && !selectedTopicEdgeId) {
            eg.classList.add('is-lit');
            bgG.classList.add('is-lit');
            syncTbBoil();
          }
        });
        el.addEventListener('mouseleave', function () {
          hideTip();
          if (!selectedTopicId && !selectedTopicEdgeId) {
            eg.classList.remove('is-lit');
            bgG.classList.remove('is-lit');
            syncTbBoil();
          }
        });
      });

      edgesLayer.appendChild(eg);
      badgesLayer.appendChild(bgG);
    });

    laidOut.forEach(function (item, bIdx) {
      var bk = item.bk;
      var r = item.r;
      var cx = item.cx;
      var cy = item.cy;
      var washColor = bk.isFallback ? '#7a827d' : TB_WASH_PALETTE[bIdx % TB_WASH_PALETTE.length];
      var inkColor = bk.isFallback ? '#5d6560' : TB_INK_PALETTE[bIdx % TB_INK_PALETTE.length];

      var mf = computeFallbackMastery(bk);

      // Organic tilted mineral watercolor wash pool underneath each topic cluster
      var wg = mkSvg('g', { 'class': 'topic-wash-g' + (bk.isFallback ? ' is-fallback' : ''), 'data-tid': bk.id });
      if (mf.hasData) {
        wg.style.opacity = mf.masteryQuarters === 0 ? '0.50' : (mf.masteryQuarters === 1 ? '0.72' : '1');
      }
      var tilt = ((bIdx % 2 === 0 ? 1 : -1) * (8 + (bIdx % 4) * 5));
      wg.appendChild(mkSvg('ellipse', {
        'class': 'topic-wash-outer',
        cx: cx.toFixed(1), cy: cy.toFixed(1),
        rx: (r * 1.18).toFixed(1), ry: (r * 0.99).toFixed(1),
        transform: 'rotate(' + tilt + ' ' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ')',
        fill: washColor,
      }));
      wg.appendChild(mkSvg('ellipse', {
        'class': 'topic-wash-inner',
        cx: (cx + (bIdx % 2 === 0 ? -4 : 4)).toFixed(1), cy: (cy + (bIdx % 3 === 0 ? 3 : -3)).toFixed(1),
        rx: (r * 0.78).toFixed(1), ry: (r * 0.68).toFixed(1),
        transform: 'rotate(' + (-tilt * 0.7) + ' ' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ')',
        fill: washColor,
      }));
      washesLayer.appendChild(wg);
      washGroupById.set(bk.id, wg);

      var rungCls = mf.hasData ? (' is-rung-' + String(mf.masteryRung || 'v0').toLowerCase()) : '';
      var g = document.createElementNS(NS, 'g');
      g.setAttribute('class', 'topic-bubble-group' + (bk.isFallback ? ' is-fallback' : '') + rungCls);
      g.setAttribute('data-tid', bk.id);
      if (mf.hasData) g.setAttribute('data-rung', mf.masteryRung);
      g.style.setProperty('--tb-ink', inkColor);
      bubbleGroupById.set(bk.id, g);

      var circle = document.createElementNS(NS, 'circle');
      circle.setAttribute('class', 'topic-bubble-circle');
      circle.setAttribute('cx', String(cx));
      circle.setAttribute('cy', String(cy));
      circle.setAttribute('r', String(r));
      g.appendChild(circle);

      if (mf.hasData && mf.masteryQuarters <= 1) {
        g.appendChild(mkSvg('circle', {
          'class': 'topic-fog-veil',
          cx: String(cx),
          cy: String(cy),
          r: String(Math.max(10, r - 2)),
          fill: 'url(#tb-fog-hatch)',
          opacity: mf.masteryQuarters === 0 ? '0.95' : '0.52',
        }));
      }

      if (mf.hasData) {
        for (var qi = 0; qi < 4; qi++) {
          var qPathD = quarterArcPath(cx, cy, r, qi);
          g.appendChild(mkSvg('path', { 'class': 'topic-ring-track', d: qPathD }));
          if (qi < mf.masteryQuarters) {
            g.appendChild(mkSvg('path', { 'class': 'topic-ring-lit', d: qPathD }));
          }
        }
      }

      g.addEventListener('click', function (ev) {
        ev.stopPropagation();
        if (ev.target && ev.target.closest('.topic-bubble-dot')) return;
        selectTopicBucket(bk.id);
      });
      g.addEventListener('mouseenter', function () {
        if (selectedTopicId || selectedTopicEdgeId) return;
        bubbleSvg.querySelectorAll('.topic-edge-g, .topic-edge-badge-g').forEach(function (el) {
          var hit = el.getAttribute('data-from') === bk.id || el.getAttribute('data-to') === bk.id;
          el.classList.toggle('is-lit', hit);
        });
        syncTbBoil();
      });
      g.addEventListener('mouseleave', function () {
        if (selectedTopicId || selectedTopicEdgeId) return;
        bubbleSvg.querySelectorAll('.topic-edge-g, .topic-edge-badge-g').forEach(function (el) {
          el.classList.remove('is-lit');
        });
        syncTbBoil();
      });

      var nDots = bk.blogs.length;
      var dotR = nDots > 40 ? 3.8 : nDots > 15 ? 4.6 : 5.6;
      var maxOrbit = Math.max(8, r - dotR - 10);
      var goldenAngle = Math.PI * (3 - Math.sqrt(5));
      var coreBlogs = [];
      var bridgeBlogs = [];
      bk.blogs.forEach(function (b) {
        if (Array.isArray(b.linkedBuckets) && b.linkedBuckets.length > 0) {
          bridgeBlogs.push(b);
        } else {
          coreBlogs.push(b);
        }
      });

      var dotPts = [];
      coreBlogs.forEach(function (b, ci) {
        var frac = coreBlogs.length <= 1 ? 0 : Math.sqrt((ci + 0.5) / coreBlogs.length);
        var rad = frac * maxOrbit * 0.72;
        var ang = ci * goldenAngle;
        dotPts.push({ b: b, dx: rad * Math.cos(ang), dy: rad * Math.sin(ang), isBridge: false });
      });

      var dirGroups = new Map();
      bridgeBlogs.forEach(function (b, bi) {
        var vx = 0;
        var vy = 0;
        var topTargetId = b.linkedBuckets[0].bucketId;
        var topWeight = -1;
        b.linkedBuckets.forEach(function (lk) {
          var targetNode = posById.get(lk.bucketId);
          if (!targetNode) return;
          var ddx = targetNode.cx - cx;
          var ddy = targetNode.cy - cy;
          var dlen = Math.hypot(ddx, ddy) || 1;
          var w = lk.kinds && lk.kinds.indexOf('cooccur') >= 0 ? 1.5 : 1.0;
          if (w > topWeight) {
            topWeight = w;
            topTargetId = lk.bucketId;
          }
          vx += (ddx / dlen) * w;
          vy += (ddy / dlen) * w;
        });
        var grp = dirGroups.get(topTargetId) || [];
        grp.push({ b: b, vx: vx, vy: vy, bi: bi });
        dirGroups.set(topTargetId, grp);
      });

      dirGroups.forEach(function (grp) {
        grp.forEach(function (it, rank) {
          var baseAng = (it.vx === 0 && it.vy === 0) ? (it.bi * goldenAngle) : Math.atan2(it.vy, it.vx);
          var angOffset = (rank - (grp.length - 1) / 2) * 0.19;
          var ang = baseAng + angOffset;
          var rad = maxOrbit * (0.64 + 0.28 * ((rank % 4) / 3));
          dotPts.push({ b: it.b, dx: rad * Math.cos(ang), dy: rad * Math.sin(ang), isBridge: true });
        });
      });

      var minDotD = dotR * 2.45;
      for (var stepD = 0; stepD < 26; stepD++) {
        for (var iD = 0; iD < dotPts.length; iD++) {
          for (var jD = iD + 1; jD < dotPts.length; jD++) {
            var p = dotPts[iD];
            var q = dotPts[jD];
            var ddx = q.dx - p.dx;
            var ddy = q.dy - p.dy;
            var dd = Math.hypot(ddx, ddy);
            if (dd < 0.01) {
              ddx = Math.cos(iD * 1.7 + jD);
              ddy = Math.sin(iD * 1.7 + jD);
              dd = 1;
            }
            if (dd < minDotD) {
              var push = (minDotD - dd) * 0.5 / dd;
              p.dx -= ddx * push;
              p.dy -= ddy * push;
              q.dx += ddx * push;
              q.dy += ddy * push;
            }
          }
        }
        dotPts.forEach(function (pt) {
          var d = Math.hypot(pt.dx, pt.dy);
          if (d > maxOrbit) {
            pt.dx = (pt.dx / d) * maxOrbit;
            pt.dy = (pt.dy / d) * maxOrbit;
          }
        });
      }

      var maxIso = '';
      bk.blogs.forEach(function (b) {
        if (b && /^\d{4}-\d{2}-\d{2}$/.test(b.date || '') && b.date > maxIso) maxIso = b.date;
      });
      var freshCutoffMs = maxIso ? (Date.parse(maxIso + 'T00:00:00Z') - 7 * 86400_000) : NaN;
      dotPts.forEach(function (dp) {
        var b = dp.b;
        var dx = cx + dp.dx;
        var dy = cy + dp.dy;
        var bMs = (b && /^\d{4}-\d{2}-\d{2}$/.test(b.date || '')) ? Date.parse(b.date + 'T00:00:00Z') : NaN;
        var isFresh = Number.isFinite(freshCutoffMs) && Number.isFinite(bMs) && bMs >= freshCutoffMs;
        var isPassiveDot = Boolean(b && b.isEngaged === false);
        var dot = document.createElementNS(NS, 'circle');
        dot.setAttribute('class', 'topic-bubble-dot' + (dp.isBridge ? ' is-bridge' : '') + (isFresh ? ' is-fresh' : '') + (isPassiveDot ? ' is-passive' : ''));
        if (b && b.docKind) dot.setAttribute('data-kind', b.docKind);
        dot.setAttribute('data-file', b.rawFile || '');
        dot.setAttribute('data-bid', bk.id);
        dot.setAttribute('cx', dx.toFixed(1));
        dot.setAttribute('cy', dy.toFixed(1));
        dot.setAttribute('r', String(dotR));
        dotEntriesByFile.set(b.rawFile, { x: dx, y: dy, bucketId: bk.id, el: dot });
        dotEntriesByFileAndBucket.set(b.rawFile + '::' + bk.id, { x: dx, y: dy, bucketId: bk.id, el: dot });
        dot.addEventListener('click', function (ev) {
          ev.stopPropagation();
          if (onOpenBlog) {
            onOpenBlog(b.rawFile, b);
          } else if (mode === 'portal') {
            var href = resolveArticleHref(b);
            var win = typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : null);
            if (href && href !== '#' && win && win.location) {
              if ((ev.metaKey || ev.ctrlKey) && typeof win.open === 'function') {
                win.open(href, '_blank', 'noopener');
              } else {
                win.location.href = href;
              }
            }
          }
        });
        if (!isPassiveDot) {
          dot.setAttribute('stroke', 'transparent');
          dot.setAttribute('stroke-width', '8');
        }
        dot.addEventListener('mouseenter', function () {
          if (typeof window !== 'undefined' && window.matchMedia && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
          var rayVec = showDotHoverRays(b, dot, dx, dy, bk.id);
          if (!topicTip) return;
          var lkLabels = (b.linkedBuckets || [])
            .map(function (lk) { return (bucketById.get(lk.bucketId) || {}).label; })
            .filter(Boolean);
          var bridgeNote = lkLabels.length > 0 ? '<div class="lt-tip-bridge">跨主题：' + escHtml(lkLabels.join('、')) + '</div>' : '';
          var rawSrc = String(b.source || '');
          var shortSrc = rawSrc.length > 28 ? (rawSrc.slice(0, 27) + '…') : rawSrc;
          var readTag = (b && typeof b.isEngaged === 'boolean')
            ? ((b.isEngaged ? '已读' : '未读') + (b.vGrade ? ' ' + b.vGrade : ''))
            : '';
          var tipMeta = [readTag, b.docKindLabel || '', b.date || '', shortSrc].filter(Boolean).join(' · ');
          topicTip.innerHTML = '<div class="lt-tip-title">' + escHtml(b.title) + '</div>' + bridgeNote
            + '<div class="lt-tip-meta">' + escHtml(tipMeta) + ' · 点击直开</div>';
          var activeIds = new Set([bk.id]);
          (b.linkedBuckets || []).forEach(function (lk) { activeIds.add(lk.bucketId); });
          placeTipAvoidingObstacles(dx, dy, rayVec, activeIds);
        });
        dot.addEventListener('mouseleave', function () {
          clearHoverRays();
          hideTip();
        });
        g.appendChild(dot);
      });

      var lbl = document.createElementNS(NS, 'text');
      lbl.setAttribute('class', 'topic-bubble-title');
      lbl.setAttribute('x', String(cx));
      lbl.setAttribute('y', String(cy + r + 20));
      lbl.setAttribute('text-anchor', 'middle');
      lbl.textContent = bk.label;
      g.appendChild(lbl);

      var meta = document.createElementNS(NS, 'text');
      meta.setAttribute('class', 'topic-bubble-meta');
      meta.setAttribute('x', String(cx));
      meta.setAttribute('y', String(cy + r + 38));
      meta.setAttribute('text-anchor', 'middle');
      meta.textContent = mf.hasData
        ? (mf.masteryQuarters === 0
          ? ('库 ' + bk.count + ' · V0 未读')
          : ('库 ' + bk.count + ' · ' + mf.masteryRung + ' (已读 ' + mf.readCount + ')'))
        : (bk.count + ' 篇 · ' + bk.pct + '%');
      g.appendChild(meta);

      bubblesLayer.appendChild(g);
    });

    bubbleSvg.appendChild(washesLayer);
    bubbleSvg.appendChild(edgesLayer);
    bubbleSvg.appendChild(bubblesLayer);
    bubbleSvg.appendChild(badgesLayer);
    bubbleSvg.appendChild(hoverRaysLayer);

    if (sidePanel && topicDrawer) {
      renderSidePanelOverview();
    }

    bubbleSvg.addEventListener('mouseleave', function () {
      clearHoverRays();
      hideTip();
    });

    bubbleSvg.addEventListener('click', function (ev) {
      if (ev.target === bubbleSvg && (selectedTopicId || selectedTopicEdgeId)) {
        clearSelection();
      }
    });

    return {
      clear: clearSelection,
      selectBucket: selectTopicBucket,
      selectEdge: selectTopicEdge,
    };
  }

  return {
    mount: mountTopicBubbles,
    escHtml: escHtml,
  };
});
