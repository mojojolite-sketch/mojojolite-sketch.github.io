---
title: "物理AI涌现与具身数据采集产业链：四条数采路线、千亿规模测算与部署回流壁垒"
type: blog_digest
sector: "具身智能"
source: "中金公司研究部 · 浙商证券研究所"
published_at: "2026-12-02"
raw_sha256: "2417ca0b16b77e8bd7b044865dafeaf2fb902425945c1ff0caae35579b4e7ec9"
material_version: "digest-material-2417ca0b16b77e8bd7b044865dafeaf2fb902425945c1ff0caae35579b4e7ec9@1"
origin_url: "https://stock.finance.sina.com.cn/stock/view/paper.php?symbol=sh000001&reportid=846559139414"
trigger_source: "激光雷达老炮儿"
trigger_url: "https://mp.weixin.qq.com/s/-qx4gNNy08qwrkUZYyaLZw"
trigger_title: "最新深度研究：物理AI涌现前提，数据采集产业链梳理"
user_comments: ""
status: "needs_research"
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "other"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "LLM Native Robot Policy 与快慢双系统协同", "entity": "OpenAI / Anthropic", "mechanism": "通用多模态模型由高层语义规划（System 2）向直接产生运动目标延伸（Native Robot Policy），经后处理或底层高频控制器（System 1）衔接真实机器人动作执行。", "metric_or_tradeoff": "GPT-6 Astra 在 RoboLab-120 成功率 66.3% 但单次延迟 18.56 秒，Claude Fable 5.2 在 RoboDojo 得 64.9%（同框架 Astra 为 29.8%）。", "source_url": "https://www.sohu.com/a/1109153930_114984"}, {"layer_id": "data_acquisition", "pattern_id": "human_egocentric_video", "system": "EGO + UMI + 真机遥操作 10000:1000:100 混合配比", "entity": "Maxinsights / 浙商证券研究所 / 中金公司研究部", "mechanism": "以多目全局快门 RGB 阵列加 IMU 的 EGO 第一视角数据提供低成本通用先验，配合 UMI 手持夹爪补充可迁移操作示范，再用少量真机遥操作与仿真合成完成本体校准。", "metric_or_tradeoff": "浙商测算 2026 至 2030 年中性单价由 50/100/400/30 元降至 15/30/121/4 元/小时，UMI 部分案例可用率仅 30% 至 40%。", "source_url": "https://stock.finance.sina.com.cn/stock/view/paper.php?symbol=sh000001&reportid=846559139414"}, {"layer_id": "dexterity_tactile", "pattern_id": "tactile_force_feedback", "system": "Contact Harness 视觉-六维力-触觉柔顺闭环", "entity": "NTU MARS Lab / 福莱新材", "mechanism": "通过可复用文本技能引导冻结大模型读取腕部六维力矩与指尖触觉信号判别接触阶段，底层以阻抗控制与自适应软力限执行微步位移，补齐纯视觉缺失的滑移与切向力信息。", "metric_or_tradeoff": "支持零样本跨机械臂高精度插接装配；国内福莱新材截至 2026 年 8 月底已配合交付超 3 万只手部传感器。", "source_url": "https://arxiv.org/abs/2611.29377"}]
---

<a id="digest-2417ca0b16b77e8b"></a>
# 物理AI涌现与具身数据采集产业链：四条数采路线、千亿规模测算与部署回流壁垒

2026-12-02 · 中金公司研究部 · 浙商证券研究所 · 待补一手材料

[本地原件归档](../../../raw/2417ca0b16b77e8bd7b044865dafeaf2fb902425945c1ff0caae35579b4e7ec9) · 固定材料版本 `digest-material-2417ca0b16b77e8bd7b044865dafeaf2fb902425945c1ff0caae35579b4e7ec9@1` · [一手原站](https://stock.finance.sina.com.cn/stock/view/paper.php?symbol=sh000001&reportid=846559139414) · [触发线索（激光雷达老炮儿）](https://mp.weixin.qq.com/s/-qx4gNNy08qwrkUZYyaLZw)

## 观点

- 观点：第三方数采在整机放量前凭「合格数据小时」吃透预训练卖铲红利，但 ==长期壁垒终将转向握有真实部署失败回流与力触觉闭环的场景端==。
- 定义：综合中金公司《人机系列07》与浙商证券《数据采集产业链梳理》，评估通用模型下探、四类数采路线经济账与 2030E 市场空间。
- 背景与归属：中金公司研究部（2026-12-02）与浙商证券研究所文姬（2026-10-28）卖方研报；利益披露：覆盖多家 A 股硬件与数据标的，远期测算依赖高外采假设。

<!-- primary-visual-gallery:begin -->
![中金公司《人机系列07》图 2 · 具身模型训练数据规模跨越三个数量级（DROID 350h → GEN-0 27万h → Dyna-2 100万h+）](assets/cicc_zs_2417ca0b_fig2_scaling.webp)
![中金公司《人机系列07》图 3（引自 Playground 2026.11）· 仿真基准达标任务比例（15%→61%）提升显著快于真机基准（约31%）](assets/cicc_zs_2417ca0b_fig3_sim_vs_real.webp)
![浙商证券《数据采集产业链梳理》图 10 · 具身智能数据采集上中下游与基础设施产业链图谱](assets/cicc_zs_2417ca0b_fig10_value_chain.webp)
<!-- primary-visual-gallery:end -->

## 问题版图与演化坐标系

- 原生动作下探与真机缺口：通用模型从 System 2（慢规划）向 System 1（快动作预测）延伸，探索直出运动目标的 LLM Native Robot Policy（Zhang 等 2026.9）：
  - Playground（2026-11-23）智能指数前十中 9 款近三月发布（GPT-6.2 Astra、Claude Fable 5.2 居前二）；RoboLab-120 中 GPT-6 Astra 直出成功率 66.3%（延迟 18.56 秒），RoboDojo 中 Claude Fable 5.2 均分 64.9%（GPT-6 Astra 29.8%）。
  - Playground 五项基准（最佳策略达 80% 成功率门槛）→ 仿真达标占比由 15% 升至 61% → ==真机基准达标率仅约 31%==（失效边界：高频接触控制、安全约束与本体适配卡住泛化转化）。
- 三数量级扩容与 20 倍缺口：2024 年 DROID 约 350 小时，2025 年 Generalist GEN-0 扩至 27 万小时呈幂律降错，2026 年 NVIDIA EgoScale（2 万+小时）、GR00T 2（40 万小时）与 Dyna Robotics Dyna-2（超 100 万小时）续增；VLA 预训练达 1 万至 3 万小时，跨本体向 5 万至 10 万+小时演进。
  - 浙商统计 2026 年初全球合规真实交互数据约 50 万小时，仅占单通用模型 1,000 万小时需求的 5%（20 倍缺口）。

## 四类数采路线权衡、商业交付与产业链测算

- 四路线配比与 Fraunhofer IPT 权衡：预训练常混用 2 至 3 类数据，浙商示例 EGO : UMI : 遥操作 = 10000 : 1000 : 100 小时（动捕与手套作跨路线采集端）：

| 路线 | 数据形态与适配 | 成本与折损（浙商/中金） | 训练分工 |
| --- | --- | --- | --- |
| 真机遥操作 | 目标本体关节、视觉与力触觉；免重定向 | 含本体采购 >20 万元，驻场日成本约 300 元 | 精密装配与模仿校准 |
| UMI（通用操作接口） | Universal Manipulation Interface 手持夹爪 | 便携缺力触觉；部分案例可使用率仅 30% 至 40% | 可迁移操作技能训练 |
| EGO（第一人称采集） | 2 至 4 颗以上全局快门 RGB 超广角阵列 + IMU | 免本体最广；受人机结构差、遮挡与无力反馈限制 | 大规模基座预训练先验 |
| 仿真合成 | 物理引擎与数字孪生轨迹 | 边际成本低；摩擦形变延迟致 Sim-to-Real 鸿沟 | 长尾危险场景与强化学习 |

- 合格数据小时计价与产业链：计价从设备工时转向经验收的「合格数据小时」（比拼有效成本、多模态质检与复购）：
  - 海外样本：美国 Robotics Center（2026-09-21 至 11-11）381 条询盘中 52 条（14%）涉数采；[Maxinsights](../entities/companies/Maxinsights.md) 融 3,000 万美元种子轮，累采超 200 万小时（150 万可训练），服务 30+ 客户（8 份长约），供 Genesis AI（GENE-26.5）20 万小时并任 Dyna-2 首大供应商，预计 ARR 约 2.5 亿美元。
  - 国内与中游：已启用 70+ 训练场（在建 40+），2026H1 数据创企融资超 170 亿元（占赛道 40%），百度智能云、京东建交易平台，[觅蜂科技](../entities/companies/Maniformer%20%28%E8%A7%85%E8%9C%82%E7%A7%91%E6%8A%80%29.md)发 467 个数据集；中游含[海天瑞声](../entities/companies/%E6%B5%B7%E5%A4%A9%E7%91%9E%E5%A3%B0.md)、天奇股份、凌云光、利亚德、光轮智能、深度机智，基建含五一视界、索辰科技、凡拓数创。
  - 传感器与触觉手套（Shan 等 2026.11 Contact Harness 真机接触架构）：上游[奥比中光](../entities/companies/%E5%A5%A5%E6%AF%94%E4%B8%AD%E5%85%89%20%28Orbbec%29.md)、华依科技、岱美股份、兆威机电、东华测试布局视觉与测量；[福莱新材](../entities/companies/%E7%A6%8F%E8%8E%B1%E6%96%B0%E6%9D%90.md)联手灏存科技做手套并截至 8 月底与灵心巧手交付超 3 万只手部传感器，日盈电子联手 Loomia，安培龙做六维力，慈星股份探传感纱线。
  - 下游回流：[Agility Robotics](../entities/companies/Agility%20Robotics.md) Digit 获超 3 亿美元多年承诺订单，Humanoid 联手舍弗勒拟 2032 年前部署数千台轮式机器人，宇树科技、上纬新材及特斯拉、小鹏推进整机与车端闭环复用。
- 浙商 2026E 至 2030E 中性测算（95% 外采、5% 自采；两市场交叉不加总）：
  - 规模增速：年需求由 3,000 万小时增至 100 亿小时（27E 至 29E 为 5 亿、20 亿、50 亿）；数采服务由 21 亿增至 1,741 亿元（CAGR 约 203%，悲观 1,076 亿 / 乐观 2,296 亿）；采集设备由 27E 17 亿增至 30E 153 亿元（CAGR 约 230%，悲观 121 亿 / 乐观 235 亿）。
  - 单价与结构：小时单价 EGO/UMI/遥操作/仿真由 50/100/400/30 元降至 15/30/121/4 元 → 30E 时长占比 EGO 由 85%（83%/78%）降至 68%（1,028 亿元，占价值 59%）、UMI 由 10% 调至 9%（272 亿）、仿真由 1% 升至 20%（78 亿，占 4.5%）→ ==遥操作仅占 3% 时长（由 4% 微降）却占 363 亿元（21% 价值）==；30E 设备 EGO 566.7 万台（111.54 亿）、UMI 75 万台（24.60 亿）、遥操作 25 万台（16.40 亿）。

## 交叉核查与口径边界

- 本工作台核查（基准与力控原件）：对照 [Astranomy 实证](Astranomy_%20An%20empirical%20study%20of%20GPT-6%20Astra%20as%20a%20native%20robot%20policy.md)，RoboLab-120 的 66.3% / 18.56 秒系无状态 Direct EEF（Agentic 达 74.8% / \$36.40 单集，等待 API 时冻结物理时钟）；Contact Harness（arXiv:2611.29377）系冻结 GPT-6 Astra 借文本技能读六维力与指尖触觉配阻抗控制零样本执行。
- 本工作台推断（外采率与标的纯度）：2026 年 \$50M+ 具身融资中纯数据商仅占 0.7%，车企与头部本体厂正内化回流闭环，浙商 30E「95% 外采、1,741 亿元」面临自建分流风险；福莱新材 9M26 营收 26.36 亿元中柔性传感器仅约 467 万元，须剥离传统主业审视弹性。

---

## 原文摘录与一手信源存证

> 研究说明：本文基于中金公司研究部《物理AI涌现，机器人数据采集新范式》与浙商证券研究所《具身智能的核心“燃料”：数据采集产业链梳理》两份研究报告综合整理。文中数据、案例和图表沿用原报告口径，预测值不代表已实现规模。
> — 原文摘录，文字段落 1；证据 `digest-material-2417ca0b16b77e8bd7b044865dafeaf2fb902425945c1ff0caae35579b4e7ec9-excerpt-1@1`

> 物理AI的突破，可能首先来自通用大模型。中金公司指出，2026年下半年，通用模型的能力已经由机器人任务理解、环境感知和高层规划，向动作决策延伸。传统具身智能通常采用双系统架构：System 2（慢系统）由LLM或VLM负责语义理解、任务拆解和推理；System 1（快系统）由VLA、扩散策略、强化学习等专用策略负责高频动作预测，并与底层控制器协同。
> — 原文摘录，文字段落 2；证据 `digest-material-2417ca0b16b77e8bd7b044865dafeaf2fb902425945c1ff0caae35579b4e7ec9-excerpt-2@1`

一手材料：

- 人机系列07：物理AI涌现，机器人数据采集新范式（公开披露摘要） · 中金公司研究部 (CICC Research) · [原站](https://www.sohu.com/a/1109153930_114984) · [主体档案：中金公司研究部 (CICC Research)](../entities/labs/%E4%B8%AD%E9%87%91%E5%85%AC%E5%8F%B8%E7%A0%94%E7%A9%B6%E9%83%A8%20%28CICC%20Research%29.md) · [本地原件](../../../raw/80600660eea625ea9b85c19165210f6be9101cf475072971d4a12bc97edde2a2)
  材料版本 `digest-material-80600660eea625ea9b85c19165210f6be9101cf475072971d4a12bc97edde2a2@1`；获取方式 `http_full_text`。
  > 观点网讯：12月2日，中金公司发布题为《人机系列07：物理AI涌现，机器人数据采集新范式》的研究报告，围绕通用大模型为具身智能带来何种产业增量、机器人需要什么数据、第三方数采如何构筑商业壁垒三个问题展开分析。 — 原文提取
  > 报告引述Playground 11月底发布的机器人智能指数称，前十名模型中九个于最近三个月发布。报告认为，通用大模型推高机器人认知上限，并向System 1部分功能延伸。 — 原文提取
- Contact Harness: Enabling VLM Agents to Perform Contact-Rich Manipulation (arXiv:2611.29377) · NTU MARS Lab (Shilin Shan, Jianfei Yang et al.) · [原站](https://arxiv.org/abs/2611.29377) · [主体档案：NTU MARS Lab](../entities/labs/NTU%20MARS%20Lab.md) · [本地原件](../../../raw/643f8ad26a8574288a8ebb5b9759eddef712b62bd7b9e6d20e193bb40550cf06)
  材料版本 `digest-material-643f8ad26a8574288a8ebb5b9759eddef712b62bd7b9e6d20e193bb40550cf06@1`；获取方式 `http_full_text`。
  > Abstract:Agents built on pretrained VLMs have demonstrated zero-shot control of real robots, but vision alone is often insufficient for reliable contact-state assessment in contact-rich manipulation. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取

归属与范围：已沿微信公众号『激光雷达老炮儿』（Alan，2026-12-15）综合整理稿穿透定位至中金公司研究部《人机系列07：物理AI涌现，机器人数据采集新范式》（2026-12-02）与浙商证券研究所文姬《汽车行业专题：具身智能的核心“燃料”：数据采集产业链梳理》（2026-10-28）两份上游卖方研报公开摘要，并进一步穿透核验中金图 1（NVIDIA SRL Astranomy · RoboLab-120）、图 11（NTU MARS Lab Contact Harness · arXiv:2611.29377）、库内 Maxinsights 官方披露及福莱新材（605488.SH）、海天瑞声（688787.SH）、奥比中光（688322.SH）2026 年三季报实绩，对券商终端完整 PDF 权限限制与 2030E 外采率测算假设如实登记来源缺口。

来源缺口：

- `unavailable`：中金公司研究部《工业行业人机系列07：物理AI涌现，机器人数据采集新范式》（2026-12-02）与浙商证券研究所文姬《汽车行业专题：具身智能的核心“燃料”：数据采集产业链梳理》（2026-10-28）两份卖方研报完整机构版 PDF 需持牌券商投研终端权限获取；本次已穿透抓取新浪财经研报库官方摘要、金融界/观点网披露摘要、研报原图快照及上游学术原件（arXiv:2611.29377 Contact Harness、本库 NVIDIA SRL Astranomy 与 Maxinsights 档案）交叉核验，浙商表 3/表 4 分年设备单价拆解底稿待补原版 PDF 复核。 [线索](https://stock.finance.sina.com.cn/stock/view/paper.php?symbol=sh000001&reportid=846559139414)
- `pending_verification`：浙商证券 2030E 中性测算（年度数据总需求 100 亿小时、数采服务市场 1,741 亿元、CAGR 203%、外部采购占比 95%）高度依赖下游跨本体基模持续外采假设；若车企系与头部本体厂在规模部署后转向内部真机回流闭环，第三方独立外采份额及单价曲线存在结构性下修可能。 [线索](https://stock.finance.sina.com.cn/stock/view/paper.php?symbol=sh000001&reportid=846559139414)
- `unavailable`：一手获取失败：汽车行业专题：具身智能的核心“燃料”：数据采集产业链梳理 (ValueError) [线索](https://stock.finance.sina.com.cn/stock/view/paper.php?symbol=sh000001&reportid=846559139414)

[返回赛道总览](../赛道总览.md#digest-2417ca0b16b77e8b) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
