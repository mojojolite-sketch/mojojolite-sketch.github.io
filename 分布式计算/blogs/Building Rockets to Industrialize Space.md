---
title: "Building Rockets to Industrialize Space"
type: blog_digest
sector: "分布式计算"
source: "Y Combinator (Shorts) · RATLOG 官方披露"
published_at: "2026-12-04"
raw_sha256: "2d74292bcb388d1d4c751f075b932d8dfdf21dd185b47a36498a3580a5f64b80"
material_version: "digest-material-2d74292bcb388d1d4c751f075b932d8dfdf21dd185b47a36498a3580a5f64b80@1"
origin_url: "https://www.youtube.com/shorts/FZcj_5EorEU"
trigger_source: "Y Combinator"
trigger_url: "https://www.youtube.com/shorts/FZcj_5EorEU"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "轨道算力与商业航天"
topic_confidence: 0.9881
doc_kind: "dialogue"
research_lens: "company_deal"
origin_domain: "youtube"
stack_claims: [{"layer_id": "capex_orbital_frontier", "pattern_id": "orbital_space_compute", "system": "RATLOG 无涡轮泵旋转增压重型可复用火箭架构", "entity": "RATLOG", "mechanism": "以取消传统涡轮泵的新型发动机循环替代高压涡轮机械，目标削减约 90% 发动机零件数并实现 20 吨级可复用重型运载与按公斤拼车发射。", "metric_or_tradeoff": "4 个月以不足 3 万美元完成首台点火并获 38 亿美元意向预订（仅 2 家付定金）；2030 年首飞前仍受大型旋转发动机轴承密封与全尺寸推力放大验证约束。", "source_url": "https://www.ycombinator.com/launches/Vkz-ratlog-reusable-heavy-lift-rockets-powered-by-an-engine-with-90-fewer-parts"}]
---

<a id="digest-2d74292bcb388d1d"></a>
# Building Rockets to Industrialize Space

2026-12-04 · Y Combinator (Shorts) · RATLOG 官方披露 · 有来源缺口

[本地原件归档](../../../raw/2d74292bcb388d1d4c751f075b932d8dfdf21dd185b47a36498a3580a5f64b80) · 固定材料版本 `digest-material-2d74292bcb388d1d4c751f075b932d8dfdf21dd185b47a36498a3580a5f64b80@1` · [一手原站](https://www.youtube.com/shorts/FZcj_5EorEU)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==RATLOG 无涡轮泵可复用重型火箭架构（核心定义）==：指德国慕尼黑/德累斯顿初创团队 RATLOG（YC F26）提出的一种取消传统液体火箭发动机涡轮泵（Turbopump）、采用全新增压发动机循环以削减约 90% 发动机零件数的可复用重型运载火箭方案，设计近地轨道运力上限达 20 吨（20 tonnes），拟以“太空巴士”按公斤拼车模式缓解卫星星座与轨道基础设施的发射排期瓶颈。
- 背景与归属：本条目源链接为 Y Combinator 官方频道于 2026-12-04 发布的 YouTube Shorts（`FZcj_5EorEU`），介绍 YC F26 批次项目 RATLOG。公司 2026 年创立于德国德累斯顿（同步设旧金山据点），四位联合创始人均出身德累斯顿工业大学（TU Dresden）航天生态：CEO Charlie Weise（曾参与 ESA Argonaut 月球着陆器推进系统设计与仿真及 Fraunhofer IWS 增材制造）、CTO Paul Kunhart（曾设计 ESA Argonaut 发动机喷管并联合创立学生火箭社团 Innuendo 主导旋转爆震发动机 RDE）、Chief Avionics Officer Felix Kelm（TU Dresden 电子工程与 INSA Lyon 通信背景，负责火箭试车台电子与传感器系统）及 COO Matty Driesnack（Lio YC S23 创始团队成员）。（场景与利益披露：本 Shorts 及关联 Launch YC 帖子均属于孵化器融资路演与潜在卫星客户预订线索征集场景；由于 YouTube Shorts 及关联长视频 `i-RuldD2YHU` 完整音频逐字稿受反爬限制未能拉取，以下核心工程参数与订单状态均严格交叉锚定 RATLOG 官网 `ratlog.space`、YC 公司档案页及 Launch YC 原始发布帖。）
- 核心实证与边界：
  - 已完成硬件试车：RATLOG 在 Launch YC 发布帖（2026-10-15 创建）披露，团队从零起步在 4 个月内以不足 \$30,000 美元（\$30K）预算完成首台缩比发动机热试车（hot-fire），随后两个月将全尺寸燃烧室推上试车台，并正增材打印推力放大 200 倍的发动机拟于 11 月开展热试车（11 月试车结果尚未公布）。
  - 订单口径演进与商业边界：2026-10 Launch YC 初期披露签约预订意向额为 \$400M+（接洽 70+ 潜在客户）；至 2026-12 YC 公司页更新为 8 家客户签署若全部转化可达 \$3.8B 美元的发射预订协议，其中仅 2 家已支付定金（paid deposits），另有德国联邦颠覆性创新署（SPRIND）一项付费验证项目意向书（LOI），目标首次商业发射时间定于 2030 年。当前距 20 吨级可复用入轨火箭仍存在从亚尺度演示机向全尺寸高推力发动机、箭体复用回收及发射场资质跨越的显著工程鸿沟。

---

### 一、技术机制拆解与对标 SpaceX（T4 轨道基建发射供给瓶颈）

| 核查维度 | RATLOG 官方与 Launch YC 一手披露 | 本工作台核查与行业对标（对照 SpaceX 档案） |
| :--- | :--- | :--- |
| 行业痛点锚点 | • 称卫星运营商面临 3–4 年发射排期等待，部分发射成本最高达 \$15,000/kg<br/>• 需求端列举低轨卫星星座、空间站与轨道数据中心（orbital data centers） | ✅ 本工作台核查：与本库 [SpaceX 主体档案](../entities/companies/SpaceX.md) 锚定的轨道基建约束一致——低轨宽带与轨道算力星座扩表高度受限于入轨排期与单位干重发射报价，但 \$15,000/kg 属于欧洲或小火箭定制专车高价区间，SpaceX Falcon 9 拼车（Transporter）及主力商业报价显著低于该上限 |
| 发动机去涡轮泵架构 | • 取消传统火箭发动机最复杂且易失效的涡轮泵（eliminated the turbopump），采用全新推进剂增压与发动机循环，目标削减 90% 发动机零件<br/>• 4 个月、预算 < \$30,000 完成首台发动机热试车；正制造 200x 推力发动机 | ⚠️ 本工作台推断：传统泵压式大推力发动机（如 SpaceX Merlin/Raptor、Rocket Lab Archimedes）虽复杂度高，但能维持极高燃烧室压与结构质量比，是实现 20 吨级可复用重型运载的核心；无涡轮泵若走自增压或挤压/旋转增压路线，往往受限于贮箱承压增重、比冲上限或大推力旋转机械动密封寿命，RATLOG 尚未公开室压、推进剂组合与比冲（Isp）实测曲线，其 90% 减重/减件能否直接转化为全箭有效载荷比尚无公开验证 |
| 运力定位与交付时间表 | • 目标近地轨道运力最高 20 吨（heavy-lift），主打按公斤出售的共享拼车“太空巴士”<br/>• 团队规模 4 人（Dresden / San Francisco），目标首飞 2030 年 | ⚠️ 本工作台核查：20 吨级可复用火箭恰与 SpaceX 现役主力 Falcon 9（2015 年起实现常态化一级回收，2026 年已成熟运营十余年）处于同一运力区间，且面对 Starship 百吨级超重型可复用火箭的降维竞争；2030 年首飞意味着在 SpaceX、Rocket Lab（Neutron）及欧洲本土竞争者（如 ArianeGroup、Isar、RFA）之后至少晚一个代际进入商业交付 |
| \$3.8B 预订含金量 | • Launch YC（2026-10）：\$400M 预订协议<br/>• YC 公司页（2026-12）：8 家客户合计 \$3.8B 有条件预订（worth \$3.8B if converted），仅 2 家支付定金；另签有德国 SPRIND 付费验证 LOI | ⚠️ 本工作台核查：商业航天早期 LOI/Launch Reservation 普遍具备“非约束性或附带 2030 年准点首飞先决条件”特征，从 \$400M 两个月内跃升至 \$3.8B 但仅 2 家实付定金且定金金额未披露，只能反映欧洲主权客户与卫星厂对去 SpaceX 单一发射依赖的备选诉求，不可等同于具备法律强制兑付力的在手现金积压（Backlog） |

---

### 核心观点
- ==观点==：RATLOG（YC F26）拿到了欧洲商业航天与主权机构（SPRIND）对抗发射供给集中度的真实需求信号——4 人团队仅凭不足 \$30K 的首台点火即吸引 8 家客户给出 \$3.8B 远期有条件预订，从需求侧面印证了赛道 T4 关于“轨道星座与未来太空算力产能仍受入轨发射排期卡脖子”的判断；但工程与商业兑现均处于极早期（TRL 低位）：取消涡轮泵在 20 吨级可复用重型火箭上的比冲与结构质量代价尚未公开实测，2030 年首飞窗口也晚于现役 Falcon 9 与 Neutron 周期，仅 2 家付定金的 \$3.8B 意向单应视为早期欧洲主权备选发射期权，而非对 SpaceX 在轨成本优势的实质威胁。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 RATLOG (YC F26) is building reusable heavy-lift rockets to give satellite companies more ways to get to orbit. During the batch, they secured \$3.8B in launch reservations.
> — 原文摘录，文字段落 1；证据 `digest-material-2d74292bcb388d1d4c751f075b932d8dfdf21dd185b47a36498a3580a5f64b80-excerpt-1@1`

一手材料：

- RATLOG: Reusable heavy-lift rockets powered by an engine with 90% fewer parts · RATLOG · Y Combinator Launch YC · [原站](https://www.ycombinator.com/launches/Vkz-ratlog-reusable-heavy-lift-rockets-powered-by-an-engine-with-90-fewer-parts) · [主体档案：RATLOG](../entities/companies/RATLOG.md) / [主体档案：Y Combinator](../entities/funds/Y%20Combinator.md) · [本地原件](../../../raw/09e7ded2dd69d334fae5bb8e630f37c557409ff59985011277a07079df7078a4)
  材料版本 `digest-material-09e7ded2dd69d334fae5bb8e630f37c557409ff59985011277a07079df7078a4@1`；获取方式 `http_full_text`。
  > \{"id":122077,"title":"RATLOG: Reusable heavy-lift rockets powered by an engine with 90% fewer parts","tagline":"First engine hot-fired in 4 months for under \$30K. — 原文提取
- RATLOG: Reusable heavy-lift rockets with \$3.8B in reservations | Y Combinator · Y Combinator · RATLOG · [原站](https://www.ycombinator.com/companies/ratlog) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/b6bb95adf6399159c3a09223d7e0a07f52456f08f6ca61def79b70c624cb3882)
  材料版本 `digest-material-b6bb95adf6399159c3a09223d7e0a07f52456f08f6ca61def79b70c624cb3882@1`；获取方式 `http_full_text`。
  > RATLOG builds reusable heavy-lift rockets to make space transportation as boring as logistics. We designed a rocket engine with 90% fewer parts, which lets us launch the rocket at silicon valley speed. — 原文提取
  > We went from zero to hot-firing our first engine in four months on \$30,000, and our next full-scale combustion chamber was on the test stand two months later. — 原文提取
- RATLOG Official Website — Reusable heavy-lift · RATLOG · [原站](https://www.ratlog.space/) · [主体档案：RATLOG](../entities/companies/RATLOG.md) · [本地原件](../../../raw/0f816a27ce3d8ceef62d1efa4e7047f7e49ed1e57b521925369473d448c68623)
  材料版本 `digest-material-0f816a27ce3d8ceef62d1efa4e7047f7e49ed1e57b521925369473d448c68623@1`；获取方式 `http_full_text`。
  > Your satellite is ready. Your launch slot isn’t. Long waits, high prices and limited alternatives hold missions back. — 原文提取
  > Waits can stretch into years. Every delay pushes back the start of operations and revenue. — 原文提取

归属与范围：针对 YouTube Shorts（FZcj\_5EorEU，2026-12-04）追溯并抓取 Launch YC 原帖、YC 公司档案页（含更新的 \$3.8B 预订与 2 家付定金口径）及 RATLOG 官网 ratlog.space 完成交叉核查；YouTube Shorts 与关联长视频逐字稿受反爬阻断保留 unavailable 缺口。

来源缺口：

- `unavailable`：YouTube Shorts《Building Rockets to Industrialize Space》（FZcj\_5EorEU）及官网关联 Launch 视频（i-RuldD2YHU）完整语音逐字稿受 YouTube 反爬校验阻断未能拉取，已通过 Launch YC 原帖、YC 公司档案与官网补齐文字一手披露。 [线索](https://www.youtube.com/shorts/FZcj_5EorEU)
- `not_disclosed`：RATLOG 尚未公开取消涡轮泵的新型发动机循环具体物理参数（室压、比冲 Isp、推进剂工质与旋转密封寿命测试），亦未披露 8 家客户 \$3.8B 有条件预订中 2 家已付定金的具体现金比例及 200 倍推力发动机 11 月热试车结果。 [线索](https://www.ycombinator.com/launches/Vkz-ratlog-reusable-heavy-lift-rockets-powered-by-an-engine-with-90-fewer-parts)

[返回赛道总览](../赛道总览.md#digest-2d74292bcb388d1d) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
