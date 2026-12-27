/**
 * sources-app.js — Dual-Track 5D Source Panel:
 *   1. Narrative track (strict Tier Rank scoring & budgeted admission)
 *   2. Catalyst track (uncapped daily order/filing/macro trigger tracking)
 */
(function () {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';
  var CAL_STORAGE_KEY = 'rw-source-calibration-v2';
  var RW = window.RWCommon || {
    escHtml: function (s) {
      return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
      });
    },
    initThemeSwitcher: function () {}
  };

  var NARRATIVE_TIERS = ['S', 'S-Filter', 'A', 'B', 'C', 'D'];
  var TIER_META = {
    'S': { label: 'S · 直连核心', desc: '高信息增量 × 高信噪，配额直通优先', rank: 0 },
    'S-Filter': { label: 'S-Filter · 高赔率滤网', desc: '有爆款但噪音偏高，仅量化/未决命中放行', rank: 1 },
    'A': { label: 'A · 优质主力', desc: '稳定正增量视角源，按 Tier Rank 择优', rank: 2 },
    'B': { label: 'B · 观察候补', desc: '仅限日报待读，不占自动入库配额', rank: 3 },
    'C': { label: 'C · Tier 拦截', desc: '低密/常规转述，默认拦截', rank: 4 },
    'D': { label: 'D · 噪音剪枝', desc: '低增量或已剪除源', rank: 5 },
    'Catalyst': { label: 'Catalyst · 触发追踪', desc: '订单/公告/披露触发源，不做限额每日 Track', rank: 9 }
  };

  var TIER_HEX = {
    'S': '#22543d',
    'S-Filter': '#b35c1e',
    'A': '#234b5e',
    'Ref': '#3e5c76',
    'Catalyst': '#1d5e58',
    'B': '#8f5616',
    'C': '#6c7670',
    'D': '#9c4638'
  };

  var CAT_TYPE_ORDER = ['order_company', 'filing_statutory', 'macro_policy', 'release_trigger'];
  var CAT_TYPE_LABELS = {
    order_company: '公司订单/公告',
    filing_statutory: '法定披露/财报',
    macro_policy: '宏观/政策',
    release_trigger: '产品/发布'
  };
  var CAT_TYPE_HEX = {
    order_company: '#b35c1e',
    filing_statutory: '#234b5e',
    macro_policy: '#3e5c76',
    release_trigger: '#22543d'
  };

  var ADMISSION_META = {
    direct_priority: { text: 'S 直通', cls: 'sc-policy-uncapped' },
    keyword_filtered: { text: '滤网放行', cls: 'sc-policy-watch' },
    ranked_admit: { text: 'A 择优', cls: '' },
    watchlist_only: { text: 'B 仅待读', cls: 'sc-policy-watch' },
    tier_gated: { text: 'Tier 拦截', cls: 'sc-policy-gated' },
    uncapped_daily: { text: '每日不限额 Track', cls: 'sc-policy-uncapped' },
    watchlist: { text: '候选 Watchlist', cls: 'sc-policy-watch' },
    paused: { text: '已停用', cls: 'sc-policy-gated' }
  };

  var POLLABLE_TYPES = {
    youtube_rss: true,
    arxiv_author: true,
    rss: true,
    podcast_rss: true,
    github_release: true,
    sec_edgar: true,
    sec_edgar_search: true,
    eqs_news: true
  };

  var AXIS_LABELS = {
    stance: '立场',
    frontier: '前沿',
    catalyst: '催化',
    ground: '实测',
    taste: '品味'
  };

  function clamp(x, lo, hi) {
    return Math.max(lo, Math.min(hi, x));
  }

  function svgEl(tag, attrs, textContent) {
    var el = document.createElementNS(NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        el.setAttribute(k, String(attrs[k]));
      });
    }
    if (textContent != null) {
      el.textContent = String(textContent);
    }
    return el;
  }

  function loadLocalCalibrations() {
    try {
      var raw = localStorage.getItem(CAL_STORAGE_KEY);
      if (!raw) return {};
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (_e) {
      return {};
    }
  }

  function saveLocalCalibrations(map) {
    try {
      if (!map || !Object.keys(map).length) {
        localStorage.removeItem(CAL_STORAGE_KEY);
      } else {
        localStorage.setItem(CAL_STORAGE_KEY, JSON.stringify(map));
      }
    } catch (_e) {}
  }

  function hasAutoPollChannel(src) {
    if (src.pollable_channels && src.pollable_channels.length) return true;
    return (src.channels || []).some(function (c) {
      return c && POLLABLE_TYPES[c.type];
    });
  }

  function init() {
    RW.initThemeSwitcher();
    var dataEl = document.getElementById('sources-data');
    if (!dataEl) return;
    var payload = JSON.parse(dataEl.textContent || '{}');
    var baseConfig = payload.config || {};
    var baseTh = baseConfig.tier_thresholds || {};
    var topicMap = payload.topics || {};
    var payloadSummary = payload.summary || {};
    var tailUrl = String(payload.tail_url || '');
    var tailLoaded = !tailUrl;
    var tailLoading = false;
    var rawSources = Array.isArray(payload.sources) ? payload.sources : [];

    function ensureTailLoaded() {
      if (tailLoaded || tailLoading || !tailUrl || typeof fetch !== 'function') return;
      tailLoading = true;
      fetch(tailUrl)
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (doc) {
          tailLoaded = true;
          tailLoading = false;
          if (doc && Array.isArray(doc.sources) && doc.sources.length) {
            var seen = {};
            rawSources.forEach(function (s) { seen[s.entity_ref || s.id] = true; });
            doc.sources.forEach(function (s) {
              var k = s.entity_ref || s.id;
              if (!seen[k]) {
                seen[k] = true;
                rawSources.push(s);
              }
            });
            recomputeAll();
            renderAll();
          }
        })
        .catch(function () {
          tailLoading = false;
        });
    }

    var defaultParams = {
      secondPeakBonus: Number(baseConfig.second_peak_bonus != null ? baseConfig.second_peak_bonus : 0.08),
      sPeak: Number((baseTh.S && baseTh.S.i_peak) != null ? baseTh.S.i_peak : 0.76),
      sfPeak: Number((baseTh['S-Filter'] && baseTh['S-Filter'].i_peak) != null ? baseTh['S-Filter'].i_peak : 0.68),
      snrSplit: Number(baseConfig.snr_split != null ? baseConfig.snr_split : 0.52),
      aPeak: Number((baseTh.A && baseTh.A.i_peak) != null ? baseTh.A.i_peak : 0.60)
    };

    var state = {
      track: 'narrative',
      scope: 'active',
      role: 'all',
      tierFilter: 'all',
      catFilter: 'all',
      topic: 'all',
      sortBy: 'I_peak',
      query: '',
      showAllRows: false,
      activeTab: 'inspect',
      selectedId: '',
      calibrations: loadLocalCalibrations(),
      params: Object.assign({}, defaultParams)
    };

    var computedSources = [];
    var byKey = {};

    function sourceKey(s) {
      return s.entity_ref || s.id;
    }

    var rawByKey = {};
    rawSources.forEach(function (src) {
      rawByKey[sourceKey(src)] = src;
    });
    var prunedLocal = false;
    Object.keys(state.calibrations).forEach(function (key) {
      var src = rawByKey[key];
      var ov = state.calibrations[key];
      if (src && src.calibrated && src.calibrated_at) {
        var localTs = ov && ov.updated_at ? String(ov.updated_at) : '';
        if (!localTs || localTs <= String(src.calibrated_at)) {
          delete state.calibrations[key];
          prunedLocal = true;
        }
      }
    });
    if (prunedLocal) {
      saveLocalCalibrations(state.calibrations);
    }

    function isDefaultParams() {
      var p = state.params;
      return Math.abs(p.secondPeakBonus - defaultParams.secondPeakBonus) < 1e-4 &&
        Math.abs(p.sPeak - defaultParams.sPeak) < 1e-4 &&
        Math.abs(p.sfPeak - defaultParams.sfPeak) < 1e-4 &&
        Math.abs(p.snrSplit - defaultParams.snrSplit) < 1e-4 &&
        Math.abs(p.aPeak - defaultParams.aPeak) < 1e-4;
    }

    function assignNarrativeTier(src, iPeak, snrVal, pinTier, calibrated) {
      if (pinTier && NARRATIVE_TIERS.indexOf(pinTier) !== -1) return pinTier;
      var p = state.params;
      var hasProof = src.n_items >= 1 || calibrated;
      var eligibleS = hasProof && ((src.role !== 'clue' && src.credibility !== 'unverified') || calibrated);
      if (eligibleS && iPeak >= p.sPeak && snrVal >= p.snrSplit) return 'S';
      if (eligibleS && iPeak >= p.sfPeak && snrVal < p.snrSplit) return 'S-Filter';
      if (src.status === 'rejected' || src.status === 'pruned') return 'D';
      if (iPeak >= p.aPeak && snrVal >= 0.45) return 'A';
      if (iPeak >= 0.46) return 'B';
      if (iPeak >= 0.32) return 'C';
      return 'D';
    }

    function recomputeAll() {
      var p = state.params;
      var customParams = !isDefaultParams();

      computedSources = rawSources.map(function (src) {
        var key = sourceKey(src);
        var ov = state.calibrations[key];
        var copy = Object.assign({}, src);
        var tasteVal = src.taste;
        var snrVal = src.SNR;
        var iPeak = src.I_peak;
        var pinTier = src.pin_tier;
        var track = src.track || (src.role === 'data' ? 'catalyst' : 'narrative');
        var hSource = src.H_source;
        var note = src.human_note || '';
        var calibrated = Boolean(src.calibrated);

        if (customParams && src.items && src.items.length) {
          var qs = src.items.map(function (it) {
            var arr = [it.stance, it.frontier, it.catalyst, it.ground, it.taste].sort(function (a, b) { return b - a; });
            return clamp(arr[0] + p.secondPeakBonus * arr[1], 0, 1);
          }).sort(function (a, b) { return b - a; });
          iPeak = qs.length <= 3 ? qs[0] : (0.72 * qs[0] + 0.28 * qs[Math.min(qs.length - 1, 1)]);
        }

        if (ov && (ov.taste != null || ov.H != null)) {
          tasteVal = clamp(Number(ov.taste != null ? ov.taste : ov.H), 0, 1);
          var ax = [src.stance, src.frontier, src.catalyst, src.ground, tasteVal].sort(function (a, b) { return b - a; });
          iPeak = Math.max(iPeak, clamp(ax[0] + p.secondPeakBonus * ax[1], 0, 1));
          hSource = 'local_browser';
          calibrated = true;
        }
        if (ov && ov.snr != null) {
          snrVal = clamp(Number(ov.snr), 0, 1);
          hSource = 'local_browser';
          calibrated = true;
        }
        if (ov && (ov.track === 'narrative' || ov.track === 'catalyst')) {
          track = ov.track;
          calibrated = true;
        }
        if (ov && ov.pin_tier === 'Ref' && !ov.track) {
          track = 'catalyst';
          calibrated = true;
        } else if (ov && ov.pin_tier && NARRATIVE_TIERS.indexOf(ov.pin_tier) !== -1) {
          pinTier = ov.pin_tier;
          calibrated = true;
        } else if (ov && ov.pin_tier === '') {
          pinTier = null;
        }
        if (ov && typeof ov.note === 'string') {
          note = ov.note;
        }

        copy.taste = Number(tasteVal.toFixed(4));
        copy.SNR = Number(snrVal.toFixed(4));
        copy.I_peak = Number(iPeak.toFixed(4));
        copy.track = track;
        copy.H_source = hSource;
        copy.human_note = note;
        copy.calibrated = calibrated || Boolean(ov && (ov.taste != null || ov.snr != null || ov.pin_tier || ov.note || ov.track));

        var dims = [
          ['stance', copy.stance],
          ['frontier', copy.frontier],
          ['catalyst', copy.catalyst],
          ['ground', copy.ground],
          ['taste', copy.taste]
        ].sort(function (a, b) { return b[1] - a[1]; });
        copy.dominant_axis = dims[0][0];

        if (track === 'catalyst') {
          copy.pin_tier = null;
          copy.tier = 'Catalyst';
          copy.catalyst_type = src.catalyst_type || 'order_company';
          copy.tracking_policy = (src.status === 'rejected' || src.status === 'pruned')
            ? 'paused'
            : ((src.status === 'approved' || src.status === 'probation') ? 'uncapped_daily' : 'watchlist');
          copy.admission_policy = copy.tracking_policy;
        } else {
          copy.pin_tier = pinTier;
          copy.tier = assignNarrativeTier(src, copy.I_peak, copy.SNR, pinTier, copy.calibrated);
          copy.catalyst_type = '';
          copy.tracking_policy = 'tier_ranked';
          copy.admission_policy = {
            S: 'direct_priority',
            'S-Filter': 'keyword_filtered',
            A: 'ranked_admit',
            B: 'watchlist_only',
            C: 'tier_gated',
            D: 'tier_gated'
          }[copy.tier] || 'tier_gated';
        }
        return copy;
      });

      var narActive = computedSources.filter(function (s) {
        return s.track === 'narrative' && (s.status === 'approved' || s.status === 'probation');
      });
      narActive.sort(function (a, b) {
        var ta = (TIER_META[a.tier] || TIER_META.D).rank;
        var tb = (TIER_META[b.tier] || TIER_META.D).rank;
        return (ta - tb) || (b.I_peak - a.I_peak) || (b.SNR - a.SNR) || a.name.localeCompare(b.name);
      });
      narActive.forEach(function (s, idx) {
        s.new_rank = idx + 1;
        if (s.legacy_rank != null) s.rank_delta = s.legacy_rank - s.new_rank;
      });

      var catActive = computedSources.filter(function (s) {
        return s.track === 'catalyst' && (s.status === 'approved' || s.status === 'probation');
      });
      catActive.sort(function (a, b) {
        return (b.C - a.C) || (b.catalyst - a.catalyst) || (b.I_peak - a.I_peak) || a.name.localeCompare(b.name);
      });
      catActive.forEach(function (s, idx) {
        s.new_rank = idx + 1;
        if (s.legacy_rank != null) s.rank_delta = s.legacy_rank - s.new_rank;
      });

      byKey = {};
      computedSources.forEach(function (s) {
        byKey[sourceKey(s)] = s;
      });
    }

    function isRecommendedFrontier(s) {
      if (s.is_recommended) return true;
      var prov = s.provenance || null;
      return (s.status === 'probation' || s.status === 'candidate')
        && Number(s.trust_score || 0) >= 0.35
        && Boolean(prov && prov.causal_sentence_zh);
    }

    function matchesScope(s) {
      if (state.scope === 'active') return s.status === 'approved' || s.status === 'probation';
      if (state.scope === 'alpha') {
        return state.track === 'catalyst'
          ? (s.tracking_policy === 'uncapped_daily')
          : (s.tier === 'S' || s.tier === 'S-Filter');
      }
      if (state.scope === 'approved') return s.status === 'approved';
      if (state.scope === 'probation') return s.status === 'probation';
      if (state.scope === 'recommended') return isRecommendedFrontier(s);
      if (state.scope === 'candidate') return s.status === 'candidate';
      if (state.scope === 'calibrated') return s.calibrated;
      return true;
    }

    function getScopedBase() {
      var q = state.query.trim().toLowerCase();
      return computedSources.filter(function (s) {
        if (s.track !== state.track) return false;
        if (!matchesScope(s)) return false;
        if (state.track === 'narrative' && state.role !== 'all' && s.role !== state.role) return false;
        if (state.topic !== 'all' && (!s.topics || s.topics.indexOf(state.topic) === -1)) return false;
        if (q) {
          var catLbl = CAT_TYPE_LABELS[s.catalyst_type] || '';
          var provTxt = (s.provenance && s.provenance.causal_sentence_zh) ? s.provenance.causal_sentence_zh : '';
          var hay = (s.name + ' ' + s.entity_ref + ' ' + catLbl + ' ' + provTxt + ' ' + (AXIS_LABELS[s.dominant_axis] || '') + ' ' + (s.tags || []).join(' ')).toLowerCase();
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });
    }

    function getFilteredSorted() {
      var list = getScopedBase().filter(function (s) {
        if (state.track === 'narrative') {
          return state.tierFilter === 'all' || s.tier === state.tierFilter;
        }
        if (state.catFilter === 'all') return true;
        if (state.catFilter === 'uncapped_daily' || state.catFilter === 'watchlist') {
          return s.tracking_policy === state.catFilter;
        }
        return s.catalyst_type === state.catFilter;
      });

      list.sort(function (a, b) {
        if (state.track === 'catalyst' && state.sortBy === 'I_peak') {
          var pa = a.tracking_policy === 'uncapped_daily' ? 0 : (a.tracking_policy === 'watchlist' ? 1 : 2);
          var pb = b.tracking_policy === 'uncapped_daily' ? 0 : (b.tracking_policy === 'watchlist' ? 1 : 2);
          return (pa - pb) || (b.catalyst - a.catalyst) || (b.C - a.C) || (b.I_peak - a.I_peak) || a.name.localeCompare(b.name);
        }
        if (state.sortBy === 'trust_score') {
          return (Number(b.trust_score || 0) - Number(a.trust_score || 0)) || (b.I_peak - a.I_peak) || (b.SNR - a.SNR);
        }
        if (state.sortBy === 'SNR') return b.SNR - a.SNR || b.I_peak - a.I_peak;
        if (state.sortBy === 'stance') return b.stance - a.stance || b.I_peak - a.I_peak;
        if (state.sortBy === 'frontier') return b.frontier - a.frontier || b.I_peak - a.I_peak;
        if (state.sortBy === 'catalyst') return b.catalyst - a.catalyst || b.I_peak - a.I_peak;
        if (state.sortBy === 'ground') return b.ground - a.ground || b.I_peak - a.I_peak;
        if (state.sortBy === 'taste') return b.taste - a.taste || b.I_peak - a.I_peak;
        if (state.sortBy === 'C') return b.C - a.C || b.I_peak - a.I_peak;
        var ta = (TIER_META[a.tier] || TIER_META.D).rank;
        var tb = (TIER_META[b.tier] || TIER_META.D).rank;
        return (ta - tb) || (b.I_peak - a.I_peak) || (b.SNR - a.SNR) || a.name.localeCompare(b.name);
      });
      return list;
    }

    function updateChromeCounts() {
      var draftCount = Object.keys(state.calibrations).length;
      var totalCalCount = computedSources.filter(function (s) { return s.calibrated; }).length;
      var cntEl = document.getElementById('sc-cal-count');
      var clearBtn = document.getElementById('sc-clear-cal');
      if (cntEl) cntEl.textContent = String(totalCalCount);
      if (clearBtn) clearBtn.hidden = draftCount === 0;

      var narAll = 0, narAct = 0, catAll = 0, catAct = 0;
      var scopeCounts = { active: 0, alpha: 0, approved: 0, probation: 0, recommended: 0, candidate: 0, all: 0 };
      computedSources.forEach(function (s) {
        var isAct = s.status === 'approved' || s.status === 'probation';
        if (s.track === 'catalyst') {
          catAll += 1;
          if (isAct) catAct += 1;
        } else {
          narAll += 1;
          if (isAct) narAct += 1;
        }
        if (s.track === state.track) {
          scopeCounts.all += 1;
          if (isAct) scopeCounts.active += 1;
          if (s.status === 'approved') scopeCounts.approved += 1;
          if (s.status === 'probation') scopeCounts.probation += 1;
          if (isRecommendedFrontier(s)) scopeCounts.recommended += 1;
          if (s.status === 'candidate') scopeCounts.candidate += 1;
          if (state.track === 'catalyst' ? s.tracking_policy === 'uncapped_daily' : (s.tier === 'S' || s.tier === 'S-Filter')) {
            scopeCounts.alpha += 1;
          }
        }
      });
      if (!tailLoaded && payloadSummary.tracks_all) {
        narAll = Math.max(narAll, Number(payloadSummary.tracks_all.narrative || narAll));
        catAll = Math.max(catAll, Number(payloadSummary.tracks_all.catalyst || catAll));
      }

      var narMeta = document.getElementById('sc-track-meta-narrative');
      var catMeta = document.getElementById('sc-track-meta-catalyst');
      if (narMeta) narMeta.textContent = 'Tier Rank 严格筛选 · 活跃 ' + narAct + ' / ' + narAll;
      if (catMeta) catMeta.textContent = '不限额每日 Track · 活跃 ' + catAct + ' / ' + catAll;

      var narTab = document.getElementById('sc-track-narrative');
      var catTab = document.getElementById('sc-track-catalyst');
      if (narTab) narTab.classList.toggle('is-active', state.track === 'narrative');
      if (catTab) catTab.classList.toggle('is-active', state.track === 'catalyst');

      var roleGroup = document.getElementById('sc-role-group');
      if (roleGroup) roleGroup.hidden = state.track !== 'narrative';

      var mapBtnText = {
        'sc-scope-active': '活跃 (' + scopeCounts.active + ')',
        'sc-scope-alpha': (state.track === 'catalyst' ? '每日不限额 (' : 'S / 滤网 (') + scopeCounts.alpha + ')',
        'sc-scope-approved': '已接入 (' + scopeCounts.approved + ')',
        'sc-scope-probation': '试用 (' + scopeCounts.probation + ')',
        'sc-scope-recommended': '拓荒推荐 (' + scopeCounts.recommended + ')',
        'sc-scope-candidate': '候选 (' + scopeCounts.candidate + (tailLoaded ? ')' : '+)'),
        'sc-scope-all': '全部 (' + scopeCounts.all + (tailLoaded ? ')' : '+)')
      };
      Object.keys(mapBtnText).forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.textContent = mapBtnText[id];
      });
    }

    function renderFilterStrip(scopedBase) {
      var strip = document.getElementById('sc-tier-strip');
      if (!strip) return;
      var html = '';

      if (state.track === 'narrative') {
        var counts = { S: 0, 'S-Filter': 0, A: 0, B: 0, C: 0, D: 0 };
        scopedBase.forEach(function (s) {
          if (counts[s.tier] != null) counts[s.tier] += 1;
        });
        html += '<button type="button" class="sc-tier-chip' + (state.tierFilter === 'all' ? ' is-active' : '') +
          '" data-tier="all"><span class="sc-chip-count">' + scopedBase.length + '</span><span class="sc-chip-desc">全部 Narrative</span></button>';
        NARRATIVE_TIERS.forEach(function (t) {
          var m = TIER_META[t];
          html += '<button type="button" class="sc-tier-chip' + (state.tierFilter === t ? ' is-active' : '') +
            '" data-tier="' + t + '" title="' + RW.escHtml(m.desc) + '">' +
            '<span class="sc-tier-badge sc-tier-' + t + '">' + t + '</span>' +
            '<span class="sc-chip-count">' + counts[t] + '</span>' +
            '<span class="sc-chip-desc">' + RW.escHtml(m.label.split(' · ')[1]) + '</span>' +
            '</button>';
        });
        strip.innerHTML = html;
        strip.querySelectorAll('[data-tier]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            state.tierFilter = btn.getAttribute('data-tier') || 'all';
            state.showAllRows = false;
            renderAll();
          });
        });
      } else {
        var catCounts = {
          uncapped_daily: 0,
          watchlist: 0,
          order_company: 0,
          filing_statutory: 0,
          macro_policy: 0,
          release_trigger: 0
        };
        scopedBase.forEach(function (s) {
          if (catCounts[s.tracking_policy] != null) catCounts[s.tracking_policy] += 1;
          if (catCounts[s.catalyst_type] != null) catCounts[s.catalyst_type] += 1;
        });
        html += '<button type="button" class="sc-tier-chip' + (state.catFilter === 'all' ? ' is-active' : '') +
          '" data-cat-filter="all"><span class="sc-chip-count">' + scopedBase.length + '</span><span class="sc-chip-desc">全部触发源</span></button>';
        html += '<button type="button" class="sc-tier-chip' + (state.catFilter === 'uncapped_daily' ? ' is-active' : '') +
          '" data-cat-filter="uncapped_daily"><span class="sc-tier-badge sc-tier-Catalyst">Track</span><span class="sc-chip-count">' + catCounts.uncapped_daily + '</span><span class="sc-chip-desc">每日不限额</span></button>';
        CAT_TYPE_ORDER.forEach(function (ct) {
          html += '<button type="button" class="sc-tier-chip' + (state.catFilter === ct ? ' is-active' : '') +
            '" data-cat-filter="' + ct + '">' +
            '<span class="sc-chip-count">' + catCounts[ct] + '</span>' +
            '<span class="sc-chip-desc">' + RW.escHtml(CAT_TYPE_LABELS[ct]) + '</span>' +
            '</button>';
        });
        strip.innerHTML = html;
        strip.querySelectorAll('[data-cat-filter]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            state.catFilter = btn.getAttribute('data-cat-filter') || 'all';
            state.showAllRows = false;
            renderAll();
          });
        });
      }
    }

    function renderScatter(filtered) {
      var svg = document.getElementById('sc-scatter-svg');
      var tip = document.getElementById('sc-scatter-tooltip');
      var meta = document.getElementById('sc-scatter-meta');
      if (!svg) return;
      svg.innerHTML = '';

      var isCompact = typeof window !== 'undefined' && window.innerWidth <= 600;
      var W = 640, H = isCompact ? 360 : 326;
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      var pad = isCompact ? { l: 54, r: 18, t: 34, b: 48 } : { l: 48, r: 20, t: 28, b: 38 };
      var pw = W - pad.l - pad.r;
      var ph = H - pad.t - pad.b;

      function xOf(snr) { return pad.l + clamp(snr, 0, 1) * pw; }
      function yOf(ipk) { return pad.t + ph - clamp(ipk, 0, 1) * ph; }

      if (meta) {
        meta.textContent = filtered.length + ' Narrative 源 · X=SNR胜率 · Y=I_peak峰值信息密度';
      }

      var snrX = xOf(state.params.snrSplit);
      var sY = yOf(state.params.sPeak);
      var sfY = yOf(state.params.sfPeak);
      var aY = yOf(state.params.aPeak);

      svg.appendChild(svgEl('rect', {
        x: snrX, y: pad.t, width: Math.max(0, (W - pad.r) - snrX), height: Math.max(0, sY - pad.t),
        fill: TIER_HEX.S, 'fill-opacity': '0.055'
      }));
      svg.appendChild(svgEl('rect', {
        x: pad.l, y: pad.t, width: Math.max(0, snrX - pad.l), height: Math.max(0, sfY - pad.t),
        fill: TIER_HEX['S-Filter'], 'fill-opacity': '0.055'
      }));

      svg.appendChild(svgEl('line', {
        x1: snrX, y1: pad.t, x2: snrX, y2: H - pad.b,
        stroke: '#8f5616', 'stroke-width': '1.1', 'stroke-dasharray': '4,4', 'stroke-opacity': '0.65'
      }));
      svg.appendChild(svgEl('line', {
        x1: pad.l, y1: sY, x2: W - pad.r, y2: sY,
        stroke: TIER_HEX.S, 'stroke-width': '1.1', 'stroke-dasharray': '4,4', 'stroke-opacity': '0.65'
      }));
      svg.appendChild(svgEl('line', {
        x1: pad.l, y1: aY, x2: W - pad.r, y2: aY,
        stroke: TIER_HEX.A, 'stroke-width': '0.9', 'stroke-dasharray': '3,4', 'stroke-opacity': '0.45'
      }));

      var qFs = isCompact ? '17.5' : '10.5';
      var qFsSub = isCompact ? '16.5' : '10';
      var tickFs = isCompact ? '15.5' : '10';
      svg.appendChild(svgEl('text', {
        x: W - pad.r - 4, y: isCompact ? 21 : 16, 'text-anchor': 'end',
        'font-family': 'var(--font-mono)', 'font-size': qFs, fill: TIER_HEX.S
      }, isCompact ? 'S · 直连核心' : 'S · 直连核心 (高密度 × 高胜率)'));
      svg.appendChild(svgEl('text', {
        x: pad.l + 4, y: isCompact ? 21 : 16, 'text-anchor': 'start',
        'font-family': 'var(--font-mono)', 'font-size': qFs, fill: TIER_HEX['S-Filter']
      }, isCompact ? 'S-Filter · 滤网' : 'S-Filter · 高赔率滤网'));
      svg.appendChild(svgEl('text', {
        x: W - pad.r - 6, y: H - pad.b - 8, 'text-anchor': 'end',
        'font-family': 'var(--font-mono)', 'font-size': qFsSub, fill: TIER_HEX.A
      }, isCompact ? 'A/B · 择优' : 'A / B · 按 Tier Rank 择优与待读'));
      svg.appendChild(svgEl('text', {
        x: pad.l + 6, y: H - pad.b - 8, 'text-anchor': 'start',
        'font-family': 'var(--font-mono)', 'font-size': qFsSub, fill: TIER_HEX.C
      }, isCompact ? 'C/D · 拦截' : 'C / D · 默认拦截'));

      svg.appendChild(svgEl('line', { x1: pad.l, y1: H - pad.b, x2: W - pad.r, y2: H - pad.b, stroke: 'var(--rule-strong)' }));
      svg.appendChild(svgEl('line', { x1: pad.l, y1: pad.t, x2: pad.l, y2: H - pad.b, stroke: 'var(--rule-strong)' }));

      [0.0, 0.25, 0.5, 0.75, 1.0].forEach(function (xt) {
        var tx = xOf(xt);
        svg.appendChild(svgEl('line', { x1: tx, y1: H - pad.b, x2: tx, y2: H - pad.b + 4, stroke: 'var(--muted)' }));
        svg.appendChild(svgEl('text', {
          x: tx, y: H - pad.b + (isCompact ? 20 : 16), 'text-anchor': 'middle',
          'font-family': 'var(--font-mono)', 'font-size': tickFs, fill: 'var(--muted)'
        }, xt.toFixed(2)));
      });
      svg.appendChild(svgEl('text', {
        x: pad.l + pw / 2, y: H - (isCompact ? 6 : 5), 'text-anchor': 'middle',
        'font-family': 'var(--font-mono)', 'font-size': qFs, fill: 'var(--muted)'
      }, '信噪比 SNR (分界 ' + state.params.snrSplit.toFixed(2) + ')'));

      [0.2, 0.4, 0.6, 0.8, 1.0].forEach(function (yt) {
        var ty = yOf(yt);
        svg.appendChild(svgEl('text', {
          x: pad.l - 6, y: ty + (isCompact ? 5 : 3), 'text-anchor': 'end',
          'font-family': 'var(--font-mono)', 'font-size': tickFs, fill: 'var(--muted)'
        }, yt.toFixed(1)));
      });

      var ordered = filtered.slice().sort(function (a, b) {
        var sa = sourceKey(a) === state.selectedId ? 1 : 0;
        var sb = sourceKey(b) === state.selectedId ? 1 : 0;
        return sa - sb;
      });
      var canHoverScatter = typeof window !== 'undefined'
        && typeof window.matchMedia === 'function'
        && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
      var dotsToDraw = ordered.length > 450
        ? ordered.slice(0, 449).concat(ordered.filter(function (s) { return sourceKey(s) === state.selectedId; }))
        : ordered;

      dotsToDraw.forEach(function (s) {
        var key = sourceKey(s);
        var isSel = key === state.selectedId;
        var cx = xOf(s.SNR);
        var cy = yOf(s.I_peak);
        var color = TIER_HEX[s.tier] || '#6c7670';
        var r = isSel ? 6.4 : (s.calibrated ? 5.2 : (s.tier === 'S' || s.tier === 'S-Filter' ? 4.4 : 3.5));
        if (isSel) {
          svg.appendChild(svgEl('circle', {
            cx: cx.toFixed(1), cy: cy.toFixed(1), r: '10.5',
            fill: 'none', stroke: 'var(--ink)', 'stroke-width': '1.6'
          }));
        }
        var dotG = svgEl('g', { style: 'cursor:pointer' });
        dotG.appendChild(svgEl('circle', {
          cx: cx.toFixed(1), cy: cy.toFixed(1), r: '14',
          fill: 'transparent'
        }));
        dotG.appendChild(svgEl('circle', {
          cx: cx.toFixed(1), cy: cy.toFixed(1), r: String(r),
          fill: color,
          'fill-opacity': isSel ? '1' : (s.calibrated ? '0.95' : '0.82'),
          stroke: s.C >= 0.9 ? 'var(--ink)' : 'var(--paper)',
          'stroke-width': s.C >= 0.9 ? '1.3' : '0.8'
        }));
        if (canHoverScatter) {
          dotG.addEventListener('mouseenter', function (evt) {
            if (!tip) return;
            tip.innerHTML = '<div>' + RW.escHtml(s.name) + '</div>' +
              '<div class="sc-src-sub">Tier ' + s.tier + ' · 主原型 ' + (AXIS_LABELS[s.dominant_axis] || s.dominant_axis) + ' · C=' + s.C.toFixed(2) + '</div>' +
              '<div class="sc-src-sub">I_peak=' + s.I_peak.toFixed(2) + ' · SNR=' + s.SNR.toFixed(2) + ' · n=' + s.n_items + '</div>';
            var rect = svg.getBoundingClientRect();
            var xPos = clamp(evt.clientX - rect.left + 12, 8, Math.max(20, rect.width - 230));
            var yPos = clamp(evt.clientY - rect.top - 58, 6, Math.max(20, rect.height - 74));
            tip.style.left = xPos + 'px';
            tip.style.top = yPos + 'px';
            tip.classList.add('is-visible');
          });
          dotG.addEventListener('mouseleave', function () {
            if (tip) tip.classList.remove('is-visible');
          });
        }
        dotG.addEventListener('click', function (ev) {
          ev.stopPropagation();
          state.selectedId = key;
          state.activeTab = 'inspect';
          renderAll();
        });
        svg.appendChild(dotG);

        if (isSel) {
          var anchor = cx > W - 180 ? 'end' : 'start';
          var tx = anchor === 'end' ? cx - 12 : cx + 12;
          var ty = cy < pad.t + 26 ? cy + 18 : cy - 8;
          var shortName = s.name.length > 22 ? s.name.slice(0, 21) + '…' : s.name;
          svg.appendChild(svgEl('text', {
            x: tx.toFixed(1), y: ty.toFixed(1),
            'text-anchor': anchor, 'font-family': 'var(--font-sans)', 'font-size': '11.5',
            fill: 'var(--ink)', stroke: 'var(--paper)', 'stroke-width': '3',
            style: 'paint-order:stroke fill'
          }, shortName));
        }
      });
    }

    function renderCatalystStage(scopedBase) {
      var meta = document.getElementById('sc-catalyst-meta');
      var kpiEl = document.getElementById('sc-catalyst-kpis');
      var svg = document.getElementById('sc-catalyst-svg');
      if (!svg || !kpiEl) return;

      var uncapped = 0, autoPolled = 0, recent30 = 0, highC = 0;
      var byType = {};
      CAT_TYPE_ORDER.forEach(function (t) {
        byType[t] = { total: 0, auto: 0, fallback: 0 };
      });
      scopedBase.forEach(function (s) {
        if (s.tracking_policy === 'uncapped_daily') uncapped += 1;
        var hasAuto = hasAutoPollChannel(s);
        if (hasAuto) autoPolled += 1;
        if (s.latest_age_days != null && s.latest_age_days <= 30) recent30 += 1;
        if (s.C >= 0.99) highC += 1;
        var ct = byType[s.catalyst_type] ? s.catalyst_type : 'order_company';
        byType[ct].total += 1;
        if (hasAuto) byType[ct].auto += 1;
        else byType[ct].fallback += 1;
      });

      var total = scopedBase.length;
      if (meta) {
        meta.textContent = total + ' Catalyst 源 · 脱离 Narrative 限额独立跟踪';
      }
      var cPct = total ? Math.round((highC / total) * 100) : 0;
      kpiEl.innerHTML =
        '<div class="sc-kpi-card"><span class="sc-kpi-lbl">每日不限额 Track</span><span class="sc-kpi-val">' + uncapped + '</span></div>' +
        '<div class="sc-kpi-card"><span class="sc-kpi-lbl">已接自动通道</span><span class="sc-kpi-val">' + autoPolled + ' / ' + total + '</span></div>' +
        '<div class="sc-kpi-card"><span class="sc-kpi-lbl">近 30 天有触发</span><span class="sc-kpi-val">' + recent30 + '</span></div>' +
        '<div class="sc-kpi-card"><span class="sc-kpi-lbl">高可信 C=1.0</span><span class="sc-kpi-val">' + cPct + '%</span></div>';

      svg.innerHTML = '';
      var W = 640, H = 236;
      var pad = { l: 132, r: 108, t: 32, b: 22 };
      var maxVal = Math.max(1, CAT_TYPE_ORDER.reduce(function (m, t) {
        return Math.max(m, byType[t].total);
      }, 0));
      var barW = W - pad.l - pad.r;
      var rowH = 42;

      // Legend header
      svg.appendChild(svgEl('rect', { x: pad.l, y: 10, width: 10, height: 10, fill: '#1d5e58', rx: '1.5' }));
      svg.appendChild(svgEl('text', {
        x: pad.l + 15, y: 19, 'font-family': 'var(--font-mono)', 'font-size': '10.5', fill: 'var(--ink-body)'
      }, '已配自动通道 (SEC / RSS / Release)'));
      svg.appendChild(svgEl('rect', { x: pad.l + 245, y: 10, width: 10, height: 10, fill: '#c8bfb0', rx: '1.5' }));
      svg.appendChild(svgEl('text', {
        x: pad.l + 260, y: 19, 'font-family': 'var(--font-mono)', 'font-size': '10.5', fill: 'var(--muted)'
      }, '仅网页 Diff / 待补通道'));

      CAT_TYPE_ORDER.forEach(function (ct, i) {
        var stats = byType[ct];
        var y = pad.t + i * rowH;
        var isSel = state.catFilter === ct;
        var wAuto = (stats.auto / maxVal) * barW;
        var wFall = (stats.fallback / maxVal) * barW;

        var g = svgEl('g', { style: 'cursor:pointer' });
        g.addEventListener('click', function () {
          state.catFilter = state.catFilter === ct ? 'all' : ct;
          state.showAllRows = false;
          renderAll();
        });

        g.appendChild(svgEl('rect', {
          x: 4, y: y, width: W - 8, height: 34, rx: '3',
          fill: isSel ? 'var(--highlight)' : 'transparent',
          stroke: isSel ? 'var(--accent)' : 'none'
        }));
        g.appendChild(svgEl('text', {
          x: pad.l - 10, y: y + 21, 'text-anchor': 'end',
          'font-family': 'var(--font-sans)', 'font-size': '12.5',
          fill: isSel ? 'var(--accent)' : 'var(--ink)'
        }, CAT_TYPE_LABELS[ct]));

        g.appendChild(svgEl('rect', {
          x: pad.l, y: y + 8, width: barW, height: 18, rx: '2',
          fill: 'var(--paper)', stroke: 'var(--rule)'
        }));
        if (wAuto > 0) {
          g.appendChild(svgEl('rect', {
            x: pad.l, y: y + 8, width: Math.max(3, wAuto).toFixed(1), height: 18, rx: '2',
            fill: CAT_TYPE_HEX[ct] || '#1d5e58', 'fill-opacity': '0.88'
          }));
        }
        if (wFall > 0) {
          g.appendChild(svgEl('rect', {
            x: (pad.l + wAuto).toFixed(1), y: y + 8, width: Math.max(3, wFall).toFixed(1), height: 18, rx: '2',
            fill: '#c8bfb0', 'fill-opacity': '0.78'
          }));
        }
        g.appendChild(svgEl('text', {
          x: pad.l + barW + 10, y: y + 21, 'text-anchor': 'start',
          'font-family': 'var(--font-mono)', 'font-size': '11.5', fill: 'var(--ink-body)'
        }, stats.total + ' 源 (自动 ' + stats.auto + ')'));
        svg.appendChild(g);
      });
    }

    function buildRadarSvg(src) {
      var svg = svgEl('svg', {
        class: 'sc-radar-svg',
        viewBox: '0 0 340 245',
        role: 'img',
        'aria-label': src.name + ' 五维信息密度雷达图'
      });
      var cx = 170, cy = 128, maxR = 72;
      var dims = [
        { key: 'stance', label: '立场', val: src.stance },
        { key: 'frontier', label: '前沿', val: src.frontier },
        { key: 'catalyst', label: '催化', val: src.catalyst },
        { key: 'ground', label: '实测', val: src.ground },
        { key: 'taste', label: '品味', val: src.taste }
      ];

      function pt(idx, ratio) {
        var ang = -Math.PI / 2 + (idx * 2 * Math.PI) / 5;
        return [cx + Math.cos(ang) * maxR * ratio, cy + Math.sin(ang) * maxR * ratio];
      }

      [0.25, 0.5, 0.75, 1.0].forEach(function (lvl) {
        var pts = dims.map(function (_d, i) {
          var p = pt(i, lvl);
          return p[0].toFixed(1) + ',' + p[1].toFixed(1);
        }).join(' ');
        svg.appendChild(svgEl('polygon', {
          points: pts, fill: 'none', stroke: 'var(--rule-strong)',
          'stroke-width': lvl === 1.0 ? '1.1' : '0.7',
          'stroke-opacity': lvl === 1.0 ? '0.85' : '0.55'
        }));
      });

      dims.forEach(function (d, i) {
        var outer = pt(i, 1.0);
        svg.appendChild(svgEl('line', {
          x1: cx, y1: cy, x2: outer[0].toFixed(1), y2: outer[1].toFixed(1),
          stroke: 'var(--rule-strong)', 'stroke-width': '0.8'
        }));
        var lblPt = pt(i, 1.19);
        var anchor = Math.abs(lblPt[0] - cx) < 10 ? 'middle' : (lblPt[0] > cx ? 'start' : 'end');
        svg.appendChild(svgEl('text', {
          x: lblPt[0].toFixed(1), y: (lblPt[1] + 4).toFixed(1),
          'text-anchor': anchor, 'font-family': 'var(--font-mono)', 'font-size': '11.5',
          fill: 'var(--ink)'
        }, d.label + ' ' + d.val.toFixed(2)));
      });

      var actPts = dims.map(function (d, i) {
        var p = pt(i, d.val);
        return p[0].toFixed(1) + ',' + p[1].toFixed(1);
      }).join(' ');
      var polyColor = TIER_HEX[src.tier] || '#22543d';
      svg.appendChild(svgEl('polygon', {
        points: actPts, fill: polyColor, 'fill-opacity': '0.22',
        stroke: polyColor, 'stroke-width': '2'
      }));
      dims.forEach(function (d, i) {
        var p = pt(i, d.val);
        svg.appendChild(svgEl('circle', {
          cx: p[0].toFixed(1), cy: p[1].toFixed(1), r: '3.2',
          fill: polyColor, stroke: 'var(--paper)', 'stroke-width': '1'
        }));
      });

      return svg;
    }

    function setCalibration(key, patch) {
      var cur = Object.assign({}, state.calibrations[key] || {});
      Object.keys(patch).forEach(function (k) {
        if (patch[k] === undefined || patch[k] === null || patch[k] === '') {
          delete cur[k];
        } else {
          cur[k] = patch[k];
        }
      });
      cur.updated_at = new Date().toISOString().slice(0, 19) + 'Z';
      if (cur.taste == null && cur.snr == null && !cur.pin_tier && !cur.note && !cur.track) {
        delete state.calibrations[key];
      } else {
        state.calibrations[key] = cur;
      }
      saveLocalCalibrations(state.calibrations);
      recomputeAll();
      renderAll();
    }

    function resetCalibration(key) {
      delete state.calibrations[key];
      saveLocalCalibrations(state.calibrations);
      recomputeAll();
      renderAll();
    }

    function renderInspector() {
      var body = document.getElementById('sc-inspector-body');
      var tabInsp = document.getElementById('sc-tab-inspect');
      var tabSand = document.getElementById('sc-tab-sandbox');
      if (!body) return;
      if (tabInsp) tabInsp.classList.toggle('is-active', state.activeTab === 'inspect');
      if (tabSand) tabSand.classList.toggle('is-active', state.activeTab === 'sandbox');

      if (state.activeTab === 'sandbox') {
        var pr = state.params;
        function isSandboxDirty() {
          return Math.abs(state.params.secondPeakBonus - defaultParams.secondPeakBonus) > 1e-6
            || Math.abs(state.params.sPeak - defaultParams.sPeak) > 1e-6
            || Math.abs(state.params.sfPeak - defaultParams.sfPeak) > 1e-6
            || Math.abs(state.params.snrSplit - defaultParams.snrSplit) > 1e-6
            || Math.abs(state.params.aPeak - defaultParams.aPeak) > 1e-6;
        }
        body.innerHTML =
          '<div class="sc-cal-box">' +
          '<div class="sc-cal-head"><span>Narrative 峰值聚合与四象限阈值（Catalyst 触发源不受限）</span><button type="button" class="sc-mini-btn" id="sc-sb-reset"' + (isSandboxDirty() ? '' : ' hidden') + '>恢复默认参数</button></div>' +
          '<label class="sc-slider-row"><span>次峰加分 β</span><input type="range" id="sc-sb-bonus" min="0.00" max="0.30" step="0.02" value="' + pr.secondPeakBonus.toFixed(2) + '"><span>' + pr.secondPeakBonus.toFixed(2) + '</span></label>' +
          '<label class="sc-slider-row"><span>S 峰值门槛 I</span><input type="range" id="sc-sb-sp" min="0.55" max="0.90" step="0.02" value="' + pr.sPeak.toFixed(2) + '"><span>' + pr.sPeak.toFixed(2) + '</span></label>' +
          '<label class="sc-slider-row"><span>S-Filter 门槛</span><input type="range" id="sc-sb-sfp" min="0.50" max="0.88" step="0.02" value="' + pr.sfPeak.toFixed(2) + '"><span>' + pr.sfPeak.toFixed(2) + '</span></label>' +
          '<label class="sc-slider-row"><span>SNR 胜率分界</span><input type="range" id="sc-sb-snr" min="0.30" max="0.70" step="0.02" value="' + pr.snrSplit.toFixed(2) + '"><span>' + pr.snrSplit.toFixed(2) + '</span></label>' +
          '<label class="sc-slider-row"><span>A 峰值门槛 I</span><input type="range" id="sc-sb-ap" min="0.40" max="0.75" step="0.02" value="' + pr.aPeak.toFixed(2) + '"><span>' + pr.aPeak.toFixed(2) + '</span></label>' +
          '</div>';

        var rst = document.getElementById('sc-sb-reset');
        function bindSlider(id, key) {
          var el = document.getElementById(id);
          if (!el) return;
          el.addEventListener('input', function () {
            var v = Number(el.value);
            state.params[key] = v;
            if (el.nextElementSibling) el.nextElementSibling.textContent = v.toFixed(2);
            if (rst) rst.hidden = !isSandboxDirty();
            recomputeAll();
            renderAll(true);
          });
        }
        bindSlider('sc-sb-bonus', 'secondPeakBonus');
        bindSlider('sc-sb-sp', 'sPeak');
        bindSlider('sc-sb-sfp', 'sfPeak');
        bindSlider('sc-sb-snr', 'snrSplit');
        bindSlider('sc-sb-ap', 'aPeak');
        if (rst) {
          rst.addEventListener('click', function () {
            state.params = Object.assign({}, defaultParams);
            recomputeAll();
            renderAll();
          });
        }
        return;
      }

      var src = byKey[state.selectedId] || computedSources[0];
      if (!src) {
        body.innerHTML = '<div class="sc-panel-meta">暂无匹配信源。</div>';
        return;
      }
      var key = sourceKey(src);
      var ov = state.calibrations[key] || {};
      var deltaStr = src.rank_delta != null
        ? (src.rank_delta > 0 ? '<span class="sc-delta-up">↑' + src.rank_delta + '</span>' : (src.rank_delta < 0 ? '<span class="sc-delta-down">↓' + Math.abs(src.rank_delta) + '</span>' : '<span class="sc-delta-flat">±0</span>'))
        : '—';
      var domLbl = AXIS_LABELS[src.dominant_axis] || src.dominant_axis;
      var adm = ADMISSION_META[src.admission_policy] || { text: src.admission_policy || '', cls: '' };

      var badgesHtml = '<span class="sc-tier-badge sc-tier-' + src.tier + '">' + src.tier + '</span>' +
        '<span class="sc-policy-pill ' + adm.cls + '">' + RW.escHtml(adm.text) + '</span>';
      if (src.track === 'catalyst') {
        badgesHtml += '<span class="sc-pill">' + RW.escHtml(CAT_TYPE_LABELS[src.catalyst_type] || 'Catalyst') + '</span>';
      } else {
        badgesHtml += '<span class="sc-pill">主原型 ' + RW.escHtml(domLbl) + '</span>';
      }
      badgesHtml += '<span class="sc-pill">C=' + src.C.toFixed(2) + ' ' + RW.escHtml(src.credibility) + '</span>' +
        '<span class="sc-pill">' + RW.escHtml(src.status + ' · ' + src.role) + '</span>';
      (src.incentives || []).forEach(function (flag) {
        badgesHtml += '<span class="sc-pill sc-pill-warn">' + RW.escHtml(flag) + '</span>';
      });

      var linksHtml = (src.channels || []).slice(0, 3).map(function (c) {
        var lbl = c.label || c.type || c.platform || '入口';
        if (!c.url) return '<span class="sc-pill">' + RW.escHtml(lbl) + '</span>';
        return '<a class="sc-pill" href="' + RW.escHtml(c.url) + '" target="_blank" rel="noopener">' + RW.escHtml(lbl) + '</a>';
      }).join('');

      var trackToggleHtml =
        '<div class="sc-pin-row" style="align-items:center">' +
        '<span class="sc-panel-meta" style="margin-right:4px">轨道归属:</span>' +
        '<div class="sc-track-toggle">' +
        '<button type="button" class="sc-mini-btn' + (src.track === 'narrative' ? ' is-active' : '') + '" data-set-track="narrative">Narrative 观点源</button>' +
        '<button type="button" class="sc-mini-btn' + (src.track === 'catalyst' ? ' is-active' : '') + '" data-set-track="catalyst">Catalyst 触发源</button>' +
        '</div></div>';

      var hSourceLabel = {
        tg_feedback: 'TG 反馈',
        status_anchor: '状态锚点',
        human_calibrated: '人工已校',
        local_browser: '本地微调',
        rejected_or_pruned: '高噪/已拒',
        prior: '默认先验'
      }[src.H_source] || src.H_source;

      var itemsHtml = (src.items && src.items.length)
        ? src.items.map(function (it) {
          var modeTag = it.scored_by === 'agy_5d' ? 'AGY 5D' : 'Rule';
          var reasonHtml = it.reason ? '<div class="sc-src-sub" style="margin-top:3px">' + RW.escHtml(it.reason) + '</div>' : '';
          return '<div class="sc-item-card">' +
            '<div class="sc-item-title"><span class="sc-pill" style="margin-right:5px">' + RW.escHtml(AXIS_LABELS[it.dominant_axis] || it.dominant_axis) + '</span>' + RW.escHtml(it.title || it.item_id) + '</div>' +
            '<div class="sc-item-metrics">' +
            '<span>I=' + it.q.toFixed(2) + '</span>' +
            '<span>立场 ' + it.stance.toFixed(2) + ' · 前沿 ' + it.frontier.toFixed(2) + ' · 催化 ' + it.catalyst.toFixed(2) + ' · 实测 ' + it.ground.toFixed(2) + ' · 品味 ' + it.taste.toFixed(2) + '</span>' +
            '<span>' + modeTag + ' · ' + (it.age_days != null ? it.age_days + 'd' : '—') + '</span>' +
            '</div>' + reasonHtml + '</div>';
        }).join('')
        : '<div class="sc-panel-meta">暂无已扫描篇目。</div>';

      var credZh = { verified: '已核验', verifiable: '可核验', unverified: '未核验' }[src.credibility] || src.credibility;
      var calBoxHtml = '';
      if (src.track === 'catalyst') {
        var pollTxt = hasAutoPollChannel(src)
          ? ('已接入自动通道：' + ((src.pollable_channels && src.pollable_channels.join(', ')) || 'feed'))
          : '仅网页探测（建议补齐 SEC CIK / EQS / 官方 News RSS）';
        calBoxHtml =
          '<div class="sc-cal-box">' +
          '<div class="sc-cal-head"><span>Catalyst 触发源策略（脱离 Narrative 限额）</span></div>' +
          trackToggleHtml +
          '<div class="sc-src-sub" style="margin-bottom:8px">入库与日报策略：<b>' + RW.escHtml(adm.text) + '</b>（不占用 Narrative Tier 配额，有更新即追踪）· ' + RW.escHtml(pollTxt) + '</div>' +
          '<input type="text" class="sc-note-input" id="sc-cal-note" placeholder="可选备注（写入校准 JSON）" value="' + RW.escHtml(src.human_note || '') + '">' +
          '</div>';
      } else {
        var presets = [
          { val: 0.25, lbl: '0.25 常规' },
          { val: 0.55, lbl: '0.55 良好' },
          { val: 0.80, lbl: '0.80 高品' },
          { val: 0.95, lbl: '0.95 标杆' }
        ];
        var presetHtml = presets.map(function (p) {
          var active = ov.taste != null && Math.abs(Number(ov.taste) - p.val) < 0.03;
          return '<button type="button" class="sc-mini-btn' + (active ? ' is-active' : '') + '" data-taste-preset="' + p.val + '">' + p.lbl + '</button>';
        }).join('');
        var pins = [''].concat(NARRATIVE_TIERS);
        var curPin = src.pin_tier || '';
        var pinHtml = pins.map(function (pt) {
          return '<button type="button" class="sc-mini-btn' + (curPin === pt ? ' is-active' : '') + '" data-pin-tier="' + pt + '">' + (pt || 'Auto') + '</button>';
        }).join('');
        calBoxHtml =
          '<div class="sc-cal-box">' +
          '<div class="sc-cal-head"><span>人脑校准（轨道归属 / 品味 Taste / 胜率 SNR / Tier）</span></div>' +
          trackToggleHtml +
          '<div class="sc-preset-row">' + presetHtml + '</div>' +
          '<label class="sc-slider-row"><span>品味 Taste</span><input type="range" id="sc-taste-slider" min="0" max="1" step="0.05" value="' + src.taste.toFixed(2) + '"><span>' + src.taste.toFixed(2) + '</span></label>' +
          '<label class="sc-slider-row"><span>胜率 SNR</span><input type="range" id="sc-snr-slider" min="0" max="1" step="0.05" value="' + src.SNR.toFixed(2) + '"><span>' + src.SNR.toFixed(2) + '</span></label>' +
          '<div class="sc-pin-row"><span class="sc-panel-meta" style="align-self:center;margin-right:4px">Tier 锁定:</span>' + pinHtml + '</div>' +
          '<input type="text" class="sc-note-input" id="sc-cal-note" placeholder="可选备注（写入校准 JSON）" value="' + RW.escHtml(src.human_note || '') + '">' +
          '</div>';
      }

      var provObj = src.provenance || null;
      var inspProvHtml = (provObj && provObj.causal_sentence_zh)
        ? '<div class="sc-insp-prov" title="' + RW.escHtml(provObj.breadcrumb_text || '') + '">'
          + '<div>' + RW.escHtml(provObj.causal_sentence_zh) + '</div>'
          + (provObj.breadcrumb_text ? '<div class="sc-insp-prov-chain">' + RW.escHtml(provObj.breadcrumb_text) + '</div>' : '')
          + '</div>'
        : '';

      body.innerHTML =
        '<div class="sc-insp-header"><h3 class="sc-insp-name">' + RW.escHtml(src.name) + '</h3>' +
        (ov.taste != null || ov.snr != null || ov.pin_tier || ov.note || ov.track ? '<button type="button" class="sc-mini-btn" id="sc-reset-one">还原该源</button>' : '') +
        '</div>' +
        '<div class="sc-meta-badges">' + badgesHtml + linksHtml + '</div>' +
        inspProvHtml +
        '<div class="sc-radar-row"><div id="sc-radar-slot"></div>' +
        '<div class="sc-stat-list">' +
        '<div class="sc-stat-box"><span class="sc-stat-lbl">' + (src.track === 'catalyst' ? '催化强度 / 峰值' : '峰值密度 I_peak (Δ排名)') + '</span><span class="sc-stat-val">' + (src.track === 'catalyst' ? ('Cat ' + src.catalyst.toFixed(2) + ' · I ' + src.I_peak.toFixed(2)) : (src.I_peak.toFixed(3) + ' ' + deltaStr)) + '</span></div>' +
        '<div class="sc-stat-box"><span class="sc-stat-lbl">信噪比 SNR (采纳/忽略)</span><span class="sc-stat-val">' + src.SNR.toFixed(3) + ' (' + src.human_accepts + '/' + src.skips_30d + ')</span></div>' +
        '<div class="sc-stat-box"><span class="sc-stat-lbl">可信度 C (独立标签)</span><span class="sc-stat-val">' + src.C.toFixed(2) + ' · ' + RW.escHtml(credZh) + '</span></div>' +
        '<div class="sc-stat-box"><span class="sc-stat-lbl">篇数 · 最近触发</span><span class="sc-stat-val">n=' + src.n_items + ' · ' + (src.latest_age_days != null ? (src.latest_age_days + 'd前') : RW.escHtml(hSourceLabel)) + '</span></div>' +
        '</div></div>' +
        calBoxHtml +
        '<div class="sc-panel-head"><span class="sc-panel-meta">单篇 5D 峰值拆解（最多 8 篇 · n=' + src.n_items + '）</span></div>' +
        '<div class="sc-items-list">' + itemsHtml + '</div>';

      var radarSlot = document.getElementById('sc-radar-slot');
      if (radarSlot) radarSlot.appendChild(buildRadarSvg(src));

      body.querySelectorAll('[data-set-track]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var nextTr = btn.getAttribute('data-set-track');
          setCalibration(key, { track: nextTr, pin_tier: nextTr === 'catalyst' ? null : ov.pin_tier });
        });
      });
      body.querySelectorAll('[data-taste-preset]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          setCalibration(key, { taste: Number(btn.getAttribute('data-taste-preset')) });
        });
      });
      body.querySelectorAll('[data-pin-tier]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var pt = btn.getAttribute('data-pin-tier');
          setCalibration(key, { pin_tier: pt || null });
        });
      });
      var tasteSlider = document.getElementById('sc-taste-slider');
      if (tasteSlider) {
        tasteSlider.addEventListener('input', function () {
          if (tasteSlider.nextElementSibling) tasteSlider.nextElementSibling.textContent = Number(tasteSlider.value).toFixed(2);
        });
        tasteSlider.addEventListener('change', function () {
          setCalibration(key, { taste: Number(tasteSlider.value) });
        });
      }
      var snrSlider = document.getElementById('sc-snr-slider');
      if (snrSlider) {
        snrSlider.addEventListener('input', function () {
          if (snrSlider.nextElementSibling) snrSlider.nextElementSibling.textContent = Number(snrSlider.value).toFixed(2);
        });
        snrSlider.addEventListener('change', function () {
          setCalibration(key, { snr: Number(snrSlider.value) });
        });
      }
      var noteEl = document.getElementById('sc-cal-note');
      if (noteEl) {
        noteEl.addEventListener('change', function () {
          setCalibration(key, { note: noteEl.value.trim() || null });
        });
      }
      var rstOne = document.getElementById('sc-reset-one');
      if (rstOne) {
        rstOne.addEventListener('click', function () {
          resetCalibration(key);
        });
      }
    }

    function microBar(lbl, val, color) {
      var pct = Math.round(clamp(val, 0, 1) * 100);
      return '<div class="sc-vec-cell"><div class="sc-bar-track"><div class="sc-bar-fill" style="width:' +
        pct + '%;background:' + color + '"></div></div><span class="sc-bar-lbl">' + lbl + ' ' + val.toFixed(2) + '</span></div>';
    }

    function renderTable(filtered) {
      var thead = document.getElementById('sc-table-head');
      var tbody = document.getElementById('sc-table-body');
      var footInfo = document.getElementById('sc-table-info');
      var moreBtn = document.getElementById('sc-show-more');
      if (!tbody || !thead) return;

      if (state.track === 'catalyst') {
        thead.innerHTML = '<tr>' +
          '<th>跟踪策略</th>' +
          '<th>触发主体 (类型 · 可信度 C)</th>' +
          '<th>采集通道</th>' +
          '<th>催化强度 & 近期触发</th>' +
          '<th>最近触发</th>' +
          '<th>人脑归类</th>' +
          '</tr>';
      } else {
        thead.innerHTML = '<tr>' +
          '<th>Tier / 准入</th>' +
          '<th>信源主体 (主原型 · 可信度 C)</th>' +
          '<th>5D 信息密度 = (立场 · 前沿 · 催化 · 实测 · 品味)</th>' +
          '<th>峰值 I_peak</th>' +
          '<th>胜率 SNR</th>' +
          '<th>人脑快打</th>' +
          '</tr>';
      }

      var limit = state.showAllRows ? filtered.length : Math.min(80, filtered.length);
      var slice = filtered.slice(0, limit);
      var rowsHtml = slice.map(function (s, idx) {
        var key = sourceKey(s);
        var isSel = key === state.selectedId;
        var ov = state.calibrations[key] || {};
        var adm = ADMISSION_META[s.admission_policy] || { text: s.admission_policy || '', cls: '' };
        var topicTxt = (s.topics || []).slice(0, 2).map(function (t) { return topicMap[t] || t; }).join(' · ');

        if (state.track === 'catalyst') {
          var catLbl = CAT_TYPE_LABELS[s.catalyst_type] || '订单/公告';
          var chList = (s.channels || []).slice(0, 2).map(function (c) {
            var isAuto = c && POLLABLE_TYPES[c.type];
            return '<span class="sc-policy-pill ' + (isAuto ? 'sc-policy-uncapped' : '') + '">' + RW.escHtml(c.label || c.type || 'web') + '</span>';
          }).join(' ') || '<span class="sc-policy-pill sc-policy-watch">待补通道</span>';
          var topItTitle = s.items && s.items.length ? s.items[0].title : '';
          var ageTxt = s.latest_age_days != null ? (s.latest_age_days + 'd前') : '—';
          return '<tr class="sc-row' + (isSel ? ' is-selected' : '') + '" data-src-key="' + RW.escHtml(key) + '">' +
            '<td><span class="sc-tier-badge sc-tier-Catalyst">#' + (idx + 1) + '</span> <span class="sc-policy-pill ' + adm.cls + '">' + RW.escHtml(adm.text) + '</span></td>' +
            '<td><div class="sc-src-name"><span class="sc-tier-badge sc-tier-Catalyst sc-mob-tier">#' + (idx + 1) + '</span>' + RW.escHtml(s.name) + (s.calibrated ? ' <span class="sc-pill">已校准</span>' : '') + '</div>' +
            '<div class="sc-src-sub">' + RW.escHtml(catLbl) + ' · C=' + s.C.toFixed(2) + ' · ' + RW.escHtml(s.status) + (topicTxt ? ' · ' + RW.escHtml(topicTxt) : '') + '</div></td>' +
            '<td>' + chList + '</td>' +
            '<td><div class="sc-vec-strip">' + microBar('催化', s.catalyst, '#b35c1e') + microBar('实测', s.ground, '#4b5678') + '<span class="sc-src-sub">I=' + s.I_peak.toFixed(2) + ' · n=' + s.n_items + '</span></div>' +
            (topItTitle ? '<div class="sc-src-sub">' + RW.escHtml(topItTitle.slice(0, 62)) + (topItTitle.length > 62 ? '…' : '') + '</div>' : '') + '</td>' +
            '<td><div>' + ageTxt + '</div><div class="sc-src-sub">采' + s.human_accepts + '/跳' + s.skips_30d + '</div></td>' +
            '<td><div class="sc-quick-actions">' +
            '<button type="button" class="sc-qbtn" data-flip-track="' + RW.escHtml(key) + '" data-next-track="narrative" title="转入 Narrative 视角源评估">→ Nar</button>' +
            '</div></td></tr>';
        }

        var domLbl = AXIS_LABELS[s.dominant_axis] || s.dominant_axis;
        var prov = s.provenance || null;
        var showProv = (s.status === 'probation' || s.status === 'candidate' || s.is_recommended) && prov && prov.causal_sentence_zh;
        var provRowHtml = showProv
          ? '<div class="sc-prov-crumb" data-breadcrumb="' + RW.escHtml(prov.breadcrumb_text || '') + '" title="' + RW.escHtml(prov.breadcrumb_text || '') + '">' + RW.escHtml(prov.causal_sentence_zh) + '</div>'
          : '';
        var trustBadge = (Number(s.trust_score || 0) > 0 && (s.status === 'probation' || s.status === 'candidate' || s.is_recommended))
          ? ' · Trust ' + Number(s.trust_score).toFixed(2)
          : '';
        return '<tr class="sc-row' + (isSel ? ' is-selected' : '') + '" data-src-key="' + RW.escHtml(key) + '">' +
          '<td><span class="sc-tier-badge sc-tier-' + s.tier + '">' + s.tier + '</span> <span class="sc-policy-pill ' + adm.cls + '">' + RW.escHtml(adm.text) + '</span> <span class="sc-src-sub">#' + (idx + 1) + '</span></td>' +
          '<td><div class="sc-src-name"><span class="sc-tier-badge sc-tier-' + s.tier + ' sc-mob-tier">' + s.tier + '</span>' + RW.escHtml(s.name) + (s.calibrated ? ' <span class="sc-pill">已校准</span>' : '') + '</div>' +
          '<div class="sc-src-sub">原型 ' + RW.escHtml(domLbl) + ' · C=' + s.C.toFixed(2) + trustBadge + ' · ' + RW.escHtml(s.status + ' · ' + s.role) + (topicTxt ? ' · ' + RW.escHtml(topicTxt) : '') + '</div>' +
          provRowHtml + '</td>' +
          '<td><div class="sc-vec-strip">' +
          microBar('立场', s.stance, '#2c587c') +
          microBar('前沿', s.frontier, '#22543d') +
          microBar('催化', s.catalyst, '#b35c1e') +
          microBar('实测', s.ground, '#4b5678') +
          microBar('品味', s.taste, '#8b3a2b') +
          '</div></td>' +
          '<td><div>' + s.I_peak.toFixed(3) + '</div><div class="sc-src-sub">均值 ' + s.I_mean.toFixed(2) + ' · n=' + s.n_items + '</div></td>' +
          '<td><div>' + s.SNR.toFixed(3) + '</div><div class="sc-src-sub">采' + s.human_accepts + '/跳' + s.skips_30d + '</div></td>' +
          '<td><div class="sc-quick-actions">' +
          '<button type="button" class="sc-qbtn' + (ov.pin_tier === 'S' ? ' is-picked' : '') + '" data-quick-key="' + RW.escHtml(key) + '" data-quick-pin="S" title="锁定 S 直连">S</button>' +
          '<button type="button" class="sc-qbtn' + (ov.pin_tier === 'S-Filter' ? ' is-picked' : '') + '" data-quick-key="' + RW.escHtml(key) + '" data-quick-pin="S-Filter" title="锁定高赔率滤网">滤</button>' +
          '<button type="button" class="sc-qbtn' + (ov.pin_tier === 'A' ? ' is-picked' : '') + '" data-quick-key="' + RW.escHtml(key) + '" data-quick-pin="A" title="锁定 A 择优">A</button>' +
          '<button type="button" class="sc-qbtn' + (ov.pin_tier === 'D' ? ' is-picked' : '') + '" data-quick-key="' + RW.escHtml(key) + '" data-quick-pin="D" title="锁定噪音降权">D</button>' +
          '<button type="button" class="sc-qbtn" data-flip-track="' + RW.escHtml(key) + '" data-next-track="catalyst" title="改归为 Catalyst 触发源">→Cat</button>' +
          '</div></td></tr>';
      }).join('');

      tbody.innerHTML = rowsHtml || '<tr><td colspan="6" class="sc-panel-meta">当前筛选条件下无信源。</td></tr>';

      tbody.querySelectorAll('.sc-row').forEach(function (tr) {
        tr.addEventListener('click', function (evt) {
          if (evt.target && evt.target.closest && evt.target.closest('[data-quick-key],[data-flip-track]')) return;
          state.selectedId = tr.getAttribute('data-src-key') || '';
          state.activeTab = 'inspect';
          renderAll();
        });
      });
      tbody.querySelectorAll('[data-quick-key]').forEach(function (btn) {
        btn.addEventListener('click', function (evt) {
          evt.stopPropagation();
          var k = btn.getAttribute('data-quick-key');
          var pin = btn.getAttribute('data-quick-pin');
          state.selectedId = k;
          setCalibration(k, { pin_tier: pin });
        });
      });
      tbody.querySelectorAll('[data-flip-track]').forEach(function (btn) {
        btn.addEventListener('click', function (evt) {
          evt.stopPropagation();
          var k = btn.getAttribute('data-flip-track');
          var nextTr = btn.getAttribute('data-next-track');
          state.selectedId = k;
          setCalibration(k, { track: nextTr, pin_tier: null });
        });
      });

      if (footInfo) {
        footInfo.textContent = '显示 ' + slice.length + ' / ' + filtered.length + ' 条';
      }
      if (moreBtn) {
        moreBtn.hidden = filtered.length <= 80 || state.showAllRows;
        moreBtn.textContent = '展开全部 ' + filtered.length + ' 条';
      }
    }

    function buildExportOverrides() {
      var merged = {};
      rawSources.forEach(function (src) {
        if (!src.calibrated) return;
        var key = sourceKey(src);
        var entry = {};
        if (src.pin_tier) entry.pin_tier = src.pin_tier;
        if (src.track_override) entry.track = src.track_override;
        if (src.human_note) entry.note = src.human_note;
        if (src.calibrated_at) entry.updated_at = src.calibrated_at;
        if (Object.keys(entry).length) {
          merged[key] = entry;
        }
      });
      Object.keys(state.calibrations).forEach(function (key) {
        var ov = state.calibrations[key];
        if (ov && typeof ov === 'object') {
          merged[key] = Object.assign({}, merged[key] || {}, ov);
        }
      });
      return merged;
    }

    function renderExportBox() {
      var drawer = document.getElementById('sc-export-drawer');
      var pre = document.getElementById('sc-export-pre');
      if (!drawer || drawer.hidden || !pre) return;
      var out = {
        schema_version: 1,
        updated_at: new Date().toISOString().slice(0, 19) + 'Z',
        overrides: buildExportOverrides()
      };
      pre.textContent = JSON.stringify(out, null, 2);
    }

    function renderAll(skipInspector) {
      updateChromeCounts();
      var narStage = document.getElementById('sc-narrative-stage');
      var catStage = document.getElementById('sc-catalyst-stage');
      if (narStage) narStage.hidden = state.track !== 'narrative';
      if (catStage) catStage.hidden = state.track !== 'catalyst';

      var scopedBase = getScopedBase();
      renderFilterStrip(scopedBase);
      var filtered = getFilteredSorted();
      if (filtered.length && !byKey[state.selectedId]) {
        state.selectedId = sourceKey(filtered[0]);
      } else if (filtered.length && (!state.selectedId || byKey[state.selectedId].track !== state.track)) {
        state.selectedId = sourceKey(filtered[0]);
      }

      if (state.track === 'narrative') {
        renderScatter(filtered);
      } else {
        renderCatalystStage(scopedBase);
      }
      if (!skipInspector) renderInspector();
      renderTable(filtered);
      renderExportBox();
    }

    function switchTrack(nextTrack) {
      if (nextTrack !== 'narrative' && nextTrack !== 'catalyst') return;
      state.track = nextTrack;
      state.tierFilter = 'all';
      state.catFilter = 'all';
      state.showAllRows = false;
      state.selectedId = '';
      renderAll();
    }

    document.querySelectorAll('[data-track-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchTrack(btn.getAttribute('data-track-tab'));
      });
    });

    var topicSel = document.getElementById('sc-topic-select');
    if (topicSel) {
      topicSel.innerHTML = '<option value="all">全部话题</option>' + Object.keys(topicMap).map(function (tid) {
        return '<option value="' + RW.escHtml(tid) + '">' + RW.escHtml(topicMap[tid] || tid) + '</option>';
      }).join('');
      topicSel.addEventListener('change', function () {
        state.topic = topicSel.value || 'all';
        state.showAllRows = false;
        renderAll();
      });
    }

    document.querySelectorAll('[data-scope]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('[data-scope]').forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        state.scope = btn.getAttribute('data-scope') || 'active';
        if (state.scope === 'candidate' || state.scope === 'all' || state.scope === 'calibrated') {
          ensureTailLoaded();
        }
        if (state.scope === 'recommended') {
          state.sortBy = 'trust_score';
          var sel = document.getElementById('sc-sort-select');
          if (sel) sel.value = 'trust_score';
        }
        state.showAllRows = false;
        renderAll();
      });
    });

    document.querySelectorAll('[data-role]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('[data-role]').forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        state.role = btn.getAttribute('data-role') || 'all';
        state.showAllRows = false;
        renderAll();
      });
    });

    var sortSel = document.getElementById('sc-sort-select');
    if (sortSel) {
      sortSel.addEventListener('change', function () {
        state.sortBy = sortSel.value || 'I_peak';
        renderAll();
      });
    }

    var searchEl = document.getElementById('sc-search');
    if (searchEl) {
      searchEl.addEventListener('input', function () {
        state.query = searchEl.value || '';
        if (state.query.trim().length >= 2) {
          ensureTailLoaded();
        }
        state.showAllRows = false;
        renderAll();
      });
    }

    var tabInspect = document.getElementById('sc-tab-inspect');
    var tabSandbox = document.getElementById('sc-tab-sandbox');
    if (tabInspect) tabInspect.addEventListener('click', function () { state.activeTab = 'inspect'; renderInspector(); });
    if (tabSandbox) tabSandbox.addEventListener('click', function () { state.activeTab = 'sandbox'; renderInspector(); });

    var moreBtn = document.getElementById('sc-show-more');
    if (moreBtn) {
      moreBtn.addEventListener('click', function () {
        state.showAllRows = true;
        renderAll();
      });
    }

    var exportBtn = document.getElementById('sc-export-btn');
    var exportDrawer = document.getElementById('sc-export-drawer');
    if (exportBtn && exportDrawer) {
      exportBtn.addEventListener('click', function () {
        exportDrawer.hidden = !exportDrawer.hidden;
        renderExportBox();
      });
    }

    var copyBtn = document.getElementById('sc-copy-json');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var pre = document.getElementById('sc-export-pre');
        if (pre && navigator.clipboard) {
          navigator.clipboard.writeText(pre.textContent || '');
          copyBtn.textContent = '已复制';
          setTimeout(function () { copyBtn.textContent = '复制 JSON'; }, 1200);
        }
      });
    }

    var dlBtn = document.getElementById('sc-download-json');
    if (dlBtn) {
      dlBtn.addEventListener('click', function () {
        var out = {
          schema_version: 1,
          updated_at: new Date().toISOString().slice(0, 19) + 'Z',
          overrides: buildExportOverrides()
        };
        var blob = new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'source_human_calibration.json';
        a.click();
        URL.revokeObjectURL(a.href);
      });
    }

    var clearBtn = document.getElementById('sc-clear-cal');
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        state.calibrations = {};
        saveLocalCalibrations(state.calibrations);
        recomputeAll();
        renderAll();
      });
    }

    var filterDrawerBtn = document.getElementById('sc-filter-drawer-btn');
    var filterDrawer = document.getElementById('sc-filter-drawer');
    function syncFilterDrawerBadge() {
      if (!filterDrawerBtn) return;
      var cnt = (state.role !== 'all' ? 1 : 0) + (state.topic !== 'all' ? 1 : 0) + (state.query ? 1 : 0);
      filterDrawerBtn.classList.toggle('has-active', cnt > 0);
      var open = filterDrawer && filterDrawer.classList.contains('is-open');
      filterDrawerBtn.textContent = '筛选' + (cnt > 0 ? ' (' + cnt + ')' : '') + (open ? ' ▴' : ' ▾');
    }
    if (filterDrawerBtn && filterDrawer) {
      filterDrawerBtn.addEventListener('click', function () {
        var next = !filterDrawer.classList.contains('is-open');
        filterDrawer.classList.toggle('is-open', next);
        filterDrawerBtn.setAttribute('aria-expanded', next ? 'true' : 'false');
        syncFilterDrawerBadge();
      });
    }
    var lastCompact = typeof window !== 'undefined' && window.innerWidth <= 600;
    window.addEventListener('resize', function () {
      var nowCompact = window.innerWidth <= 600;
      if (nowCompact !== lastCompact) {
        lastCompact = nowCompact;
        if (state.track === 'narrative') renderScatter(getFilteredSorted());
      }
    }, { passive: true });
    ['click', 'change', 'input'].forEach(function (evName) {
      if (filterDrawer) filterDrawer.addEventListener(evName, syncFilterDrawerBadge, { passive: true });
    });

    recomputeAll();
    renderAll();
    syncFilterDrawerBadge();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
