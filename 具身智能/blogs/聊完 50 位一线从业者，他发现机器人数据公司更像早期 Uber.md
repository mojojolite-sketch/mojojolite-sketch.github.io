---
title: "There is no internet for robots（机器人没有互联网：数据生意终局是部署公司）"
type: blog_digest
sector: "具身智能"
source: "Yoni Rechtman / 99% Derisible (Slow Ventures)"
published_at: "2026-12-10"
raw_sha256: "e9d96eee5cc8cfea7f5b8022cfaa09b041940c541d0dbff1900f4aa92e96800d"
material_version: "digest-material-e9d96eee5cc8cfea7f5b8022cfaa09b041940c541d0dbff1900f4aa92e96800d@1"
origin_url: "https://99d.substack.com/p/building-the-robot-corpus"
trigger_source: "深思SenseAI"
trigger_url: "https://mp.weixin.qq.com/s/1yfjFViGSLHriyhVSFIVBg"
trigger_title: "聊完 50 位一线从业者，他发现机器人数据公司更像早期 Uber"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "工业落地与商业模式"
topic_confidence: 0.5096
doc_kind: "research"
research_lens: "sector_macro"
origin_domain: "other"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "GPT-6 Astra + Cosmos3-Nano (Astranomy)", "entity": "NVIDIA Seattle Robotics Lab", "mechanism": "通用多模态大模型充当 System 2 负责指令理解、规划与监督，专有策略模型充当 System 1 执行高频动作；在 Astranomy 中系统对比直连、Codex 代理与编排三种接口。", "metric_or_tradeoff": "RoboLab-120 成功率 Agentic 74.8%、Orchestrated 66.5%、Direct 66.3%，高于 Cosmos3-Nano 36.8%；但单次延迟 13.37–18.56 秒，单回合成本 1.96–36.40 美元。", "source_url": "https://research.nvidia.com/labs/srl/projects/astranomy/"}, {"layer_id": "data_acquisition", "pattern_id": "teleop_umi_handheld", "system": "Robotics Data Origination & DAgger Pipeline", "entity": "Slow Ventures", "mechanism": "以头戴第一人称视频构建百万小时级预训练底座，配合 UMI 手持夹爪、触觉手套与肌电腕带采集多模态轨迹，并通过人机接管纠偏（DAgger）产出高价值后训练数据。", "metric_or_tradeoff": "第一人称视频单价快速商品化；现有采集硬件缺少力觉且遗漏 20%–50% 人手细微动作，8000 人单厂仅算单一场景，多样性构成瓶颈。", "source_url": "https://99d.substack.com/p/building-the-robot-corpus"}, {"layer_id": "sim_verification", "pattern_id": "sim2real_domain_rand", "system": "Real-to-Sim-to-Real Continual Learning Loop", "entity": "Slow Ventures", "mechanism": "通过真实产线部署捕获长尾边缘故障，输入物理校准后的仿真与强化学习环境进行规模化试错训练，再将习得策略迁移回真机，打破数据与部署死循环。", "metric_or_tradeoff": "当前 Real-to-Sim 视觉逼真但摩擦与形变等物理参数尚未校准；代码代理正大幅降低仿真环境搭建门槛，但仍需真实失败样本作为锚定参照。", "source_url": "https://99d.substack.com/p/building-the-robot-corpus"}, {"layer_id": "training_infra_deploy", "pattern_id": "raas_industrial_cell", "system": "Robotics Deployco (Deployment-as-a-Service)", "entity": "Slow Ventures", "mechanism": "以数据采集切入工厂产线建立客户关系与现场遥测，待仿真与策略跨过拐点后转型为厂商绑定代理型或客户中立集成型部署公司，交付产线结果并持续回收现场数据。", "metric_or_tradeoff": "纯卖训练数据现金流高但买方集中、终局价值低；转型 Deployco 可获取运维、融资与数据复利，面临主机厂自建服务团队与实验室缩减预算风险。", "source_url": "https://99d.substack.com/p/building-the-robot-corpus"}]
---

<a id="digest-e9d96eee5cc8cfea"></a>
# There is no internet for robots（机器人没有互联网：数据生意终局是部署公司）

2026-12-10 · Yoni Rechtman / 99% Derisible (Slow Ventures) · 有来源缺口

[本地原件归档](../../../raw/e9d96eee5cc8cfea7f5b8022cfaa09b041940c541d0dbff1900f4aa92e96800d) · 固定材料版本 `digest-material-e9d96eee5cc8cfea7f5b8022cfaa09b041940c541d0dbff1900f4aa92e96800d@1` · [一手原站](https://99d.substack.com/p/building-the-robot-corpus) · [触发线索（深思SenseAI）](https://mp.weixin.qq.com/s/1yfjFViGSLHriyhVSFIVBg)

## 观点

- 观点：==机器人缺乏免费互联网语料，数据采集本质是重线下履约生意，高现金流数据商的终局价值在于借现场关系转型为部署公司（Deployco）==；仿真物理校准仍是关键卡点。
- 定义：物理 AI 数据供应链需经人工采集、DAgger 纠偏与仿真闭环创造训练语料，并沿 System 2 大脑加 System 1 技能架构向产线交付演进。
- 背景与归属：Slow Ventures 合伙人 Yoni Rechtman 基于 50 位一线访谈撰写（2026-12-10），结合 NVIDIA Astranomy 实证；存在风投立场。

<!-- primary-visual-gallery:begin -->
![触发稿配图 · 今天机器人拥有的训练数据规模仍远不及 2020 年的 GPT-3，与主流大模型相差约 8000 倍，来源：Yoni Rechtman / Science Robotics](assets/auto_web_e9d96eee_fig1.webp)
![触发稿配图 · 大模型数据与机器人数据供应链核心差异对比](assets/auto_web_e9d96eee_fig2.webp)
![触发稿配图 · 机器人“双层大脑”架构：通用大模型负责慢思考规划，小模型负责快反应技能执行，来源：Yoni Rechtman](assets/auto_web_e9d96eee_fig3.webp)
![触发稿配图 · 机器人数据公司的终局演化路径：从卖数据过渡到部署公司（Deployco）](assets/auto_web_e9d96eee_fig4.webp)
<!-- primary-visual-gallery:end -->

## 领域运行图景与关键约束锚点

大语言模型起步时以近零成本抓取公开网页与书籍，ChatGPT 上线后又靠数亿用户免费回传交互日志，直至语料见底才采购企业现成导出库。物理世界机器人却没有现成互联网，也不存在打包分发的 CSV 历史语料，导致实验室自预训练第一天起便须付费定制生产数据。

- 重线下履约属性与地域错配：数据商必须像早期 Uber 一样调度全球网络，布设头戴与胸挂相机、工厂多机位支架、遥操作员与训练厂房。行业虽在欧、拉美、印、非与东南亚做工资套利，但机器人率先算平经济账的高人工市场在美国，采集场景仍需贴合美国标准车间与仓库。
- 硬件损耗与感知盲区：多机位头戴、UMI 手持夹爪、触觉手套与肌电腕带长期缺货，现场易损、易丢、易被盗；现有高端硬件仍难捕捉握力与触感，且会漏掉人手 20%–50% 的细微动作。
- 标品塌价与多样性上限：第一人称视角视频（Ego）在 2026 年底已沦为拼价标品，仅凭可扩展至百万小时级继续用于底座预训练。真正卡脖子的约束在于环境多样性——拥有 8,000 名工人的单一工厂在买家口径里仅算一个环境，中后期窄任务采满数千小时即饱和，采购呈脉冲波动。
- 价值链分层与 DAgger 纠偏：原始视频经清洗、切分、标注及位姿抓握提取后，更高溢价落在遥操作与现场人机纠偏（DAgger，机器濒临出错时人工接管并记录修正轨迹），倒逼供应商拼运营机动性。

## 双层架构收敛与 GPT-6 Astra 实证边界

行业控制路线正收敛至三层分工：顶层大脑（System 2）由前沿通用大模型负责规划与技能调用；中层肌肉记忆（System 1）由小而快的专有策略执行毫秒级本体动作；底层为机械臂、灵巧手或人形硬件。Yoni Rechtman 看好缩放定律与苦涩的教训，认为通用大脑持续外溢推理红利，但具体操作技能仍须靠任务数据习得。

NVIDIA Seattle Robotics Lab 于 2026 年 10 月发布的 Astranomy 实证（基于 DROID 机械臂、15 Hz 控制、RoboLab-120 共 120 项桌面多步抓取任务、每任务 5 回合），首次量化了前沿大模型零样本充当原生策略的精度与延迟代价：

| 策略形态 | 成功率 SR / 完成分 | 平均单次延迟 | 成功回合均耗 Token / 成本 | 工程定位与边界 |
| --- | --- | --- | --- | --- |
| GPT-6 Astra Agentic（Codex 持久会话） | 74.8% / 83.6% | 13.37 s | 30.9M / \$36.40 | 超原榜首 Lakeside（51.0%）23.8 个百分点，成本最高 |
| GPT-6 Astra Orchestrated（审查 Cosmos3-Nano） | 66.5% / 79.1% | 11.50 / 2.74 s | 11.0M / \$17.72 | 编排 WAM 动作提案，未明显胜过直连 |
| GPT-6 Astra Direct（EEF 绝对位姿） | 66.3% / 76.7% | 18.56 s | 160k / \$1.96 | 改用关节位姿降至 50.2%，B-spline 降至 38.8% |
| Cosmos3-Nano-Policy（WAM） | 36.8% / 51.9% | 713.76 ms | N/A | 专有世界动作模型，响应快但泛化偏弱 |
| π0.5（VLA） | 28.0% / 43.4% | 46.96 ms | N/A | 专有视觉语言动作模型，延迟最低 |

- 关键消融与几何敏感度：30 任务子集上，直连模式补全夹爪与相机几何标定后，成功率由基础提示的 19.3% 跃升至 72.7%（\$2.26/回合），显著领先 GPT-6 Sol（33.3%，\$0.77）、Claude Opus 5.5（25.3%）与 GPT-6 Luna（2.0%，\$0.03）；推理强度由 medium 升至 xhigh 仅提至 74.5%，延迟却翻 2.6 倍至 44.91 s、成本升至 \$4.93。
- 持久上下文与评测边界：Agentic 关闭工具（86.0%）与开启工具（88.0%）差距微弱，移除显式规划反而升至 90.0%，表明持久观测-动作上下文贡献大于工具调用；但实测推理期暂停仿真（YogurtInBowl 仅 5.2 秒动作却配 232.6 秒推理），尚未覆盖强接触装配与高速动态场景。

## 仿真破局循环与 Deployco 商业终局

当前机器人商用陷于死循环：实用性不足导致无法进厂，无法进厂导致缺乏真实运行与纠偏数据，缺乏数据又使模型停滞。

- 仿真与失败数据因果流：物理试错折旧成本高，现有 Real-to-Sim 仅视觉逼真未校准摩擦与重量 → 编程代理压低 RL 仿真门槛，仿 Waymo 用真实车间长尾失败锚定校准仿真器 → ==以仿真放大真实故障训练，打破「不进厂就无数据」死循环==（失效边界：Sim-to-Real 迁真与基准未收敛）。
- 数据商向部署公司演进因果流：纯卖数据买方集中、毛利承压 → 数据商首日即驻厂布设设备、握有车间关系，待仿真拐点承接 \$10B–\$100B 级部署 → ==终局分化为厂商绑定型与客户中立型部署公司（Deployco）==（失效边界：当下直接纯部署容错极低，仅限窄场景配遥操作兜底）。
- 两种部署形态对照：厂商绑定型类似 Caterpillar 区域排他代理，享硬件与模型红利；客户中立型面向如 Snowflake（多强竞逐、无区域壁垒的通用数据平台生态）般分散市场，替客户跨厂商集成运维并兜底结果，乃至演进为 AI Holdco/OpCo。
- Bear Case（看空逻辑，即可能瓦解「先数据后部署」黄金路径的三重下行风险）与对冲：
  - 实验室预算收缩：交付大额 POs（采购订单，实验室向数据商下达的阶段性批量采集合同）虽繁杂易损，但机器人与制药是编程代理之后少数能撬动前沿实验室下一波增长的大赛道，预训练买单窗口仍较长。
  - OEMs（原始设备制造商，即机器人本体整机厂）自建部署团队：整机厂必然通过嫡系或自营团队做交付，但大型工业客户天然回避单供应商锁定，仍需中立集成商承担跨厂选型、车队融资与运维。
  - 纯仿真压低实采单价：即便纯仿真大幅稀释每小时实采视频价值，人机混杂车间的极端故障捕获以及物理进厂集成维护，仍离不开现场部署团队长期承接。

## 交叉核查与口径边界

| 核查项 | 原文口径 | 一手实证/边界 |
| --- | --- | --- |
| 编排增益与成本 | 认为双层编排是收敛方向 | 本工作台核查 Astranomy 中 Orchestrated（66.5%）仅平直连（66.3%）、低于 Agentic（74.8%），且 Agentic 单回合 \$36.40 较 Direct \$1.96 贵 18.6 倍。 |
| 基准与配图边界 | 引用 120 项抓取任务与 8000 倍数据差 | 本工作台核查 RoboLab-120 推理期暂停仿真且每任务仅 5 回合缺显著性检验；配图称数据落后 GPT-3 约 8000 倍但正文未展开换算基线。 |

---

## 原文摘录与一手信源存证

> 机器人没有免费语料，所有训练数据都得靠人在现实世界一小时一小时硬造出来。
> — 原文摘录，文字段落 1；证据 `digest-material-e9d96eee5cc8cfea7f5b8022cfaa09b041940c541d0dbff1900f4aa92e96800d-excerpt-1@3`

> 单纯卖训练数据，现金流可以很漂亮，但终局价值很低。
> — 原文摘录，文字段落 2；证据 `digest-material-e9d96eee5cc8cfea7f5b8022cfaa09b041940c541d0dbff1900f4aa92e96800d-excerpt-2@3`

一手材料：

- There is no internet for robots (99% Derisible) · Yoni Rechtman / 99% Derisible (Slow Ventures) · [原站](https://99d.substack.com/p/building-the-robot-corpus) · [主体档案：Slow Ventures](../entities/funds/Slow%20Ventures.md) / [主体档案：99% Derisible (Yoni Rechtman)](../entities/people/99%25%20Derisible%20%28Yoni%20Rechtman%29.md) · [本地原件](../../../raw/af67cd2e0156747dbd1b3b57ab89260ee62a5a28e499f20673e6a7ab6e3bfe05)
  材料版本 `digest-material-af67cd2e0156747dbd1b3b57ab89260ee62a5a28e499f20673e6a7ab6e3bfe05@1`；获取方式 `curl_full_text`。
  > Over the last month I've met ≈50 people across the robotics data supply chain: data vendors, hardware makers, annotators, sim shops, labs, and deploy cos. — 原文提取
  > This is a follow-up to Data to deployment. Everything happening in LLM data is coming for robotics data, a few years behind and with one critical difference: there's no internet for robots. — 原文提取
- Astranomy: An empirical study of GPT-6 Astra as a native robot policy (NVIDIA SRL / CoRL 2026 LBR) · NVIDIA Seattle Robotics Lab · [原站](https://research.nvidia.com/labs/srl/projects/astranomy/) · [主体档案：OpenAI](../entities/companies/OpenAI.md) / [主体档案：NVIDIA Seattle Robotics Lab](../entities/labs/NVIDIA%20Seattle%20Robotics%20Lab.md) · [本地原件](../../../raw/6bb218204f03bfb47814c399be514b25959a01eebba4ccb869945cc397854ab1)
  材料版本 `digest-material-6bb218204f03bfb47814c399be514b25959a01eebba4ccb869945cc397854ab1@1`；获取方式 `web_fetch_full_text`。
  > Overview 1. Introduction 2. Study Design 2.1. Policy Configurations 2.2. Inference-time ablations 3. Results 3.1. What information and action choices affect Astra's behavior? 3.1.1. — 原文提取
  > Key takeaways A general-purpose model has the capability of operating as a native robot policy for general-purpose pick-and-place. — 原文提取

归属与范围：已穿透至两份上游一手原件：1) Slow Ventures 合伙人 Yoni Rechtman 于 2026-12-10 在 Substack 专栏 99% Derisible 发布的原文；2) NVIDIA Seattle Robotics Lab 于 2026-10-14 发布的 CoRL 2026 LBR 研究 Astranomy（评测 GPT-6 Astra 在 RoboLab-120 上的表现）。已完成两份一手材料的数据对齐、成本与失效边界核查。

来源缺口：

- `unavailable`：Yoni Rechtman 原文附带的 Slide Deck 未在归档正文中展开，其中引用 Science Robotics 对比 GPT-3 约 8000 倍数据规模差距的具体换算口径未能直接核验。
- `not_disclosed`：Astranomy 评测在模型推理期间暂停 RoboLab-120 仿真，且未披露 GPT-6 Astra 服务端内部推理架构或隐藏工具细节，强接触装配与动态产线实时响应表现尚未验证。 [线索](https://research.nvidia.com/labs/srl/projects/astranomy/)
- `pending_verification`：实体关系入库跳过 (Yoni Rechtman --controls\_account--\> 99% Derisible)：谓词 'controls\_account' 不允许 to 实体类型 'product'（仅允许 \['account'\]）

[返回赛道总览](../赛道总览.md#digest-e9d96eee5cc8cfea) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
