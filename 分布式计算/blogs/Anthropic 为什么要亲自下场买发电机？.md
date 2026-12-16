---
title: "Anthropic \\$3.4B 承接 1.7 GW 卡特彼勒燃机槽位与北美 AI 表后供电路径对比"
type: blog_digest
sector: "分布式计算"
source: "Anthropic S-1/A · FT & Caterpillar 披露"
published_at: "2026-11-10"
raw_sha256: "4fdab661dd1758f4227196e321f8ce3ec6167b60d3ef3b859438529849cf58d6"
material_version: "digest-material-4fdab661dd1758f4227196e321f8ce3ec6167b60d3ef3b859438529849cf58d6@1"
origin_url: "https://www.sec.gov/"
trigger_source: "加村Energy这些事"
trigger_url: "https://mp.weixin.qq.com/s/5N7-UMT5veqHkJ57OQdZcg"
trigger_title: "Anthropic 为什么要亲自下场买发电机？"
user_comments: "SpaceX 旗下的 xAI 今年早些时候花 20 亿美元买了移动式燃气轮机，在斗山的H级燃机没有一个商运业绩的情况下，就下了12台380MW燃机订单，在十月更加给FTAI下了1GW的订单；Alphabet 在2025 年底收购了能源开发商 Intersect；Anthropic这次没有买整家公司，也没有只买设备，而是直接承接了一批早已排好产的订单。三种方式，同一个逻辑：把电掌握在自己手里。 -- 这些新闻我都没了解过，去补充细节+梳理一下其他店里相关收购/大额订单"
status: "processed_with_gaps"
primary_topic: "供电、燃机与并网基建"
topic_confidence: 0.8034
doc_kind: "filing"
research_lens: "company_deal"
origin_domain: "sec"
stack_claims: [{"layer_id": "power_grid_generation", "pattern_id": "btm_gas_turbine_microgrid", "system": "AI 巨头表后自备燃机与排产槽位锁电架构", "entity": "xAI / Anthropic / Alphabet", "mechanism": "绕开欧美重型燃机 2029-2030 年排产与电网排队，采取移动燃机车队并购（APR/Solaris）、退役航发 CFM56 改制 Mod-1 航改燃机（FTAI）、首台套重型燃机（斗山 380MW）及接盘卡特彼勒槽位四类表后自发电路径。", "metric_or_tradeoff": "Anthropic 以 34 亿美元锁 1.7 GW（2000 美元/kW 含 EPC，较现货省 20%-33% 并提前 2-3 年通电），但面临无证移动热源环评败诉与天然气支线管道路权卡点。", "source_url": "https://mp.weixin.qq.com/s/5N7-UMT5veqHkJ57OQdZcg"}, {"layer_id": "capex_orbital_frontier", "pattern_id": "neocloud_rpo_take_or_pay", "system": "Anthropic 8954 亿美元四级算力承诺与电源保底结构", "entity": "Anthropic", "mechanism": "在三大云厂（2762 亿美元以上）与 Fluidstack/SpaceXAI（2457 亿美元）算力承诺之外，以占总承诺 0.38% 的 34 亿美元直购发电设备槽位与 47 亿美元开发商设备担保锁定表外交付前提。", "metric_or_tradeoff": "8954 亿美元总承诺中有 2138 亿美元（23.9%）附带融资、并网或竣工终止权，中小开发商融资断链直接威胁算力兑现。", "source_url": "https://mp.weixin.qq.com/s/5N7-UMT5veqHkJ57OQdZcg"}]
---

<a id="digest-4fdab661dd1758f4"></a>
# Anthropic \$3.4B 承接 1.7 GW 卡特彼勒燃机槽位与北美 AI 表后供电路径对比

2026-11-10 · Anthropic S-1/A · FT & Caterpillar 披露 · 有来源缺口

[本地原件归档](../../../raw/4fdab661dd1758f4227196e321f8ce3ec6167b60d3ef3b859438529849cf58d6) · 固定材料版本 `digest-material-4fdab661dd1758f4227196e321f8ce3ec6167b60d3ef3b859438529849cf58d6@1` · [一手原站](https://www.sec.gov/) · [触发线索（加村Energy这些事）](https://mp.weixin.qq.com/s/5N7-UMT5veqHkJ57OQdZcg)

> [!IMPORTANT]
> 用户关注点（TG）：SpaceX 旗下的 xAI 今年早些时候花 20 亿美元买了移动式燃气轮机，在斗山的H级燃机没有一个商运业绩的情况下，就下了12台380MW燃机订单，在十月更加给FTAI下了1GW的订单；Alphabet 在2025 年底收购了能源开发商 Intersect；Anthropic这次没有买整家公司，也没有只买设备，而是直接承接了一批早已排好产的订单。三种方式，同一个逻辑：把电掌握在自己手里。 -- 这些新闻我都没了解过，去补充细节+梳理一下其他店里相关收购/大额订单

## 观点

- 观点：Anthropic 斥资 \$3.4B 承接 OnePWR 的 1.7 GW 卡特彼勒燃机排产槽位，本质是以自身 \$146.6B 强流动性替代非投资级开发商承担尾款信用，把 2029–2030 年供应链排期拉回 2026–2028 年窗口，但最终瓶颈正从设备制造转向天然气管道审批与电网成本分摊监管。
- 定义：Anthropic 直接受让开发商预锁定的重型燃气发电设备排产与 EPC 安装权（零实体并购），同 xAI 分级自采燃机、Alphabet 整平台收购 Intersect Power 并列北美 AI 表后供电（BTM）三大资本化路径。
- 背景与归属：核自 Anthropic 2026-11-02 Form S-1/A、FT、Caterpillar/OnePWR 通稿、SpaceX S-1/10-Q、FTC 通知、斗山能源、FTAI Aviation 与 Alphabet 公告；多为商业与融资披露口径。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_4fdab661_fig1.webp)
![触发稿配图](assets/auto_web_4fdab661_fig2.webp)
![触发稿配图](assets/auto_web_4fdab661_fig3.webp)
![触发稿配图](assets/auto_web_4fdab661_fig4.webp)
<!-- primary-visual-gallery:end -->

## Anthropic 槽位承接与北美自建电力路径

1. 槽位信用替代机制：德州微电网开发商 OnePWR 早于 2024 年锁定卡特彼勒 2026–2027 年 1.7 GW 槽位（含 Cat G3520/CG260 往复机与 Solar Turbines Titan 130/250/350 燃机），2026Q3 因非投资级项目融资收紧无力付尾款，原购电方 Anthropic 于 9 月下旬以 \$3.4B（\$2,000/kW，约等于卡特彼勒 Q3 发电分部营收 99%）直接接手订单与 EPC 权，未并购实体。置于 S-1/A 账本中，该笔支出仅占 Anthropic \$895.4B 总承诺的 0.38%、未来 12 月 \$69.8B 现金义务的 4.87% 与 \$146.6B 流动性的 2.32%（四层承诺含三大云 ≥\$276.2B、SpaceXAI 最高 \$120.5B、Fluidstack 等 Direct ~\$125.2B + \$4.7B 电力担保，其中 \$213.8B 附融资/并网先决条件）。11 月初资本波动中大云仅跌 2%–4%，而 CoreWeave、Nebius 等重挫 10%–15%，UBS 测算约 30% 2028 年机房产能面临延期。
2. xAI 分级抢货与云厂分化：xAI/SpaceX 走「容忍首台套换时间」路线——含 \$2.8B 直接燃机承诺、逾 \$1.008B 收购 New APR Energy（>1.0–1.1 GW、30+ 台 GE TM2500）、Solaris（SEI）合资舰队、韩国斗山 12 台 × 380 MW DGT6-300H S2（4.56 GW 单循环 / >6.8 GW 联合循环，2026-10 首台发运）以及 FTAI Aviation / 杰瑞合资 J&F Power 的 1 GW Mod-1（约 40 台 × 25 MW 退役 CFM56 航改机）。Alphabet 则以 \$4.75B 整体收购 Intersect Power 内化开发团队并接手怀俄明 \$17B 园区。

| 买方主体 | 路径与规模 | 交付窗口 | 关键工程与金融约束 |
| :--- | :--- | :--- | :--- |
| Anthropic | 受让 OnePWR 卡特彼勒槽位（1.7 GW / \$3.4B） | 2026–2027 既定槽位 | 往复机与燃机配比、选址及供气协议未公开 |
| xAI / SpaceX | APR 1.1 GW + 斗山 4.56 GW + FTAI 1 GW | 移动机数周；斗山 2026–2029；FTAI 2027–2028 | 380 MW 斗山 S2 下单时 0 商运小时数（FOAK 风险） |
| Alphabet / AWS / MSFT / Meta | Intersect \$4.75B；AWS Talen 960 MW；MSFT 三里岛 835 MW；Meta 2.2 GW CCGT | 2026–2030 分期投运 | FERC 否决 AWS 表后核电扩容；重资产并网管理 |
| OpenAI / Oracle / Crusoe | SB Energy 9.2 GW；Oracle Bloom 2.45 GW；Crusoe ProEnergy 650 MW | 2027–2030 交付 | Project Jupiter 17 英里供气管道延至 2027-02 致不可抗力与 \$500M BWIC 折价 |

## 交叉核查与口径边界

- 本工作台核查：本体边误将 FTAI 供 xAI 的 1 GW 记为 \$1.46B，一手公告确认 \$1.465B 系 J&F 首批 1.5–1.8 GW 打包单（xAI 隐含 \$800M–\$975M）；斗山 380 MW S2 下单时商运为 0；Anthropic 9M26 净亏 90.7% 属可转债非现金重估。
- 本工作台推断：头部模型厂以资产负债表直连燃机厂已重塑供电博弈，但天然气管网审批与跨区电网监管成为下一道刚性瓶颈。

---

## 原文摘录与一手信源存证

> 虽然A家不做人，把Tony老师的号都封了，但是不妨碍Tony老师继续拿A家的新闻来水文章，混个脸熟，大家走过路过别错过，一键三连点起来，最好能够多投币打赏，多多益善。好，废话少说，且听正传。
> — 原文摘录，文字段落 1；证据 `digest-material-4fdab661dd1758f4227196e321f8ce3ec6167b60d3ef3b859438529849cf58d6-excerpt-1@1`

> 一句话结论： 在 IPO 前夕、 AI 板块因中期选举急跌的时刻， Anthropic 没有缩手，反而第一次绕过所有中间商，直接承接了卡特彼勒的发电设备订单。原因只有一个 —— 在今天的美国，钱、芯片、算力合同都能买到， 唯独能按时送到的电买不到 。
> — 原文摘录，文字段落 2；证据 `digest-material-4fdab661dd1758f4227196e321f8ce3ec6167b60d3ef3b859438529849cf58d6-excerpt-2@1`

一手材料：

- Anthropic \$3.4B / 1.7GW OnePWR-Caterpillar Slot Takeover & Form S-1/A Disclosures, xAI Three-Tier Gas Turbine Blitz (Doosan 12×380MW + FTAI 1GW + APR Energy) & Alphabet \$4.75B Intersect Power Buyout Dossier · Anthropic S-1/A · FT & Caterpillar 披露 / Doosan Enerbility / FTAI Aviation / Alphabet · [原站](https://www.sec.gov/) · [主体档案：Anthropic](../entities/companies/Anthropic.md) / [主体档案：Caterpillar](../entities/companies/Caterpillar.md) / [主体档案：Doosan Enerbility](../entities/companies/Doosan%20Enerbility.md) · [本地原件](../../../raw/bb0c3b133b4503b907e10eaff39b7d2a87ec26721a84f19ac96a05b54cf2e37e)
  材料版本 `digest-material-bb0c3b133b4503b907e10eaff39b7d2a87ec26721a84f19ac96a05b54cf2e37e@1`；获取方式 `web_search_grounded_dossier`。
  > Compiled: 2026-11-10 Target Article ID: 4fdab661dd1758f4227196e321f8ce3ec6167b60d3ef3b859438529849cf58d6 Title: 《Anthropic 为什么要亲自下场买发电机？》 Primary Sources Verified: 1. Anthropic, PBC Form S-1 & Amendment No. — 原文提取
  > ### 1.2 Anthropic, PBC Form S-1/A Financial & Compute Commitment Breakdown (Filed November 2, 2026) - \*\*9M 2026 Operating Results (Nine Months Ended September 30, 2026)\*\*:   - \*\*9M 2026 Revenue\*\*: \*\*\$33.2 billion\*\* (with Q3 2026 revenue reaching \*\*\$16.96 billion\*\*, supported by \>11,900 enterprise customers spending \>\$100,000 annually). — 原文提取

归属与范围：完成《Anthropic 为什么要亲自下场买发电机？》的一手溯源（/r）与北美 AI 算力巨头电力收购及大额燃机/电源订单全景梳理（/w）：（1）核实 Anthropic 2026-11-02 Form S-1/A 财务与 8,954 亿美元算力承诺结构，以及 2026 年 9 月下旬以 34 亿美元（\$2,000/kW）承接德州 OnePWR Solutions 两年前锁定的 1.7 GW 卡特彼勒排产槽位与安装工程；（2）完整还原 xAI 三笔燃机动作（SpaceX S-1 披露的 20 亿美元移动燃机直采 + FTC 披露的超 10 亿美元收购 APR Energy 1.1GW TM2500 车队 + Solaris 合资；韩国斗山 2+3+7=12 台 380MW DGT6-300H S2 重型燃机共 4.56 GW 订单并严格区分 270MW S1 金浦 1.5 万小时业绩与 380MW S2 零商运业绩；FTAI Power 联合杰瑞将波音/空客退役 CFM56 航空发动机改制为 25MW Mod-1 航改燃机并获 1GW 大单）；（3）还原 Alphabet 47.5 亿美元现金+承债收购 Intersect Power（2025.12 签约、2026.03 交割）的资产剥离结构，并构建北美九大算力方电力并购与设备订单对比矩阵。

来源缺口：

- `not_disclosed`：Anthropic 以 34 亿美元从 OnePWR Solutions 承接的 1.7 GW 卡特彼勒（Caterpillar）发电设备订单中，具体燃气往复式内燃机（Cat G3520/CG260）与工业燃气轮机（Solar Turbines Titan 130/250/350）的精确台数配比、最终落地的州/郡选址坐标以及配套天然气支线管道供气协议尚未在 Form S-1/A 或 FT 报道中公开披露。
- `not_disclosed`：FTAI Aviation 旗下合资公司 J&F Power Systems 签署的 14.65 亿美元 Mod-1（25MW CFM56 航改燃机）主供货协议及超 100 台在手订单中，官方公告以“头部国际云服务商/超大规模算力方”隐去客户实名；xAI 1GW（约 40 台）份额的具体批次交付排期与单台全包租赁/买断价格细则未在 SEC 10-Q 中单列披露。

[返回赛道总览](../赛道总览.md#digest-4fdab661dd1758f4) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
