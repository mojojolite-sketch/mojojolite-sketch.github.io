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

- 观点：机器人缺乏免费互联网语料，数据采集本质是重线下履约生意，高现金流数据商的终局价值在于借现场客户关系转型为部署公司（Deployco）。
- 定义：物理 AI 数据供应链需通过人工采集、DAgger 纠偏与仿真闭环创造训练语料，并沿 System 2 大脑加 System 1 技能架构向产线交付演进。
- 背景与归属：Slow Ventures 合伙人 Yoni Rechtman 撰写（含风投利益披露），基于 50 位一线访谈。

<!-- primary-visual-gallery:begin -->
![触发稿配图 · 今天机器人拥有的训练数据规模仍远不及 2020 年的 GPT-3，与主流大模型相差约 8000 倍，来源：Yoni Rechtman / Science Robotics](assets/auto_web_e9d96eee_fig1.webp)
![触发稿配图 · 大模型数据与机器人数据供应链核心差异对比](assets/auto_web_e9d96eee_fig2.webp)
![触发稿配图 · 机器人“双层大脑”架构：通用大模型负责慢思考规划，小模型负责快反应技能执行，来源：Yoni Rechtman](assets/auto_web_e9d96eee_fig3.webp)
![触发稿配图 · 机器人数据公司的终局演化路径：从卖数据过渡到部署公司（Deployco）](assets/auto_web_e9d96eee_fig4.webp)
<!-- primary-visual-gallery:end -->

## 供应链起点：无现成互联网与重运营履约

大语言模型起步阶段以近零成本抓取公开网页、书籍与代码，ChatGPT 上线后又依靠数亿用户回传交互日志，直至公开语料耗尽才向企业采购现成数据库导出文件。机器人领域缺少可打包分发的 CSV 历史语料与大规模在岗机群，实验室在预训练阶段即需付费定制生产数据。

- 线下履约属性类似早期 Uber：数据商需调度全球采集网络，涵盖头戴与胸挂摄像头、工厂多机位支架、遥操作员以及自建模拟训练厂房。尽管行业在欧洲、拉美、印度、非洲与东南亚开展工资套利，机器人率先算平经济账的市场集中在高人工成本的美国，采集环境仍需匹配美国标准化工厂与仓库。
- 硬件损耗与感知盲区：头戴多机位设备、UMI 手持夹爪、触觉手套与肌电腕带长期缺货且现场易损、易丢、易被盗；现有优质硬件仍难测出力度与触感，并会漏掉人手 20% 到 50% 的细微动作。
- 商品化与多样性瓶颈：第一人称视角视频（Ego）在 2026 年初尚属稀缺品，年底已沦为拼价标品，仅因能扩展至百万小时级规模而被用于底座预训练。真正制约供给的是场景多样性——一个 10 万小时订单常要求覆盖多环境，拥有 8000 名工人的单一工厂在买家口径中仅计作一个环境，窄任务采满数千小时即饱和，导致中后期采购呈脉冲式波动。
- 价值链分层：原始视频需经清洗、任务切分、标注及姿态抓握轨迹提取；更高价值来自遥操作与现场人机纠偏（DAgger，机器即将出错时人工接管并记录修正），使具备灵活线下组织能力的供应商更具生存优势。

## 双层架构与 GPT-6 Astra 实证边界

关于机器人控制路线，Yoni Rechtman 认为行业正收敛至三层分工：顶层大脑（System 2）由前沿通用大模型负责规划与技能调用；中层肌肉记忆（System 1）由多个小而快的专有策略模型构成，对应特定技能与本体并执行毫秒级动作；底层为机械臂、灵巧手或人形本体硬件。前沿实验室在多模态推理上的巨额投入相当于为机器人提供外部红利，但具体拧旋钮、捏杯子等高频技能仍需任务数据训练。

NVIDIA Seattle Robotics Lab 于 2026 年 10 月发布的 Astranomy 实证研究（基于 DROID 机器人、15 Hz 控制、RoboLab-120 基准共 120 项多步抓取任务、每任务 5 回合），量化展示了通用大模型零样本充当原生策略的能力与代价：

| 策略形态 | 成功率 SR / 完成分 | 平均单次延迟 | 成功回合均耗 Token / 成本 | 工程定位与边界 |
|---|---|---|---|---|
| GPT-6 Astra Agentic（Codex 持久会话） | 74.8% / 83.6% | 13.37 s | 30.9M / \$36.40 | 超原榜首 Lakeside（51.0%）23.8 个百分点，成本最高 |
| GPT-6 Astra Orchestrated（审查 Cosmos3-Nano） | 66.5% / 79.1% | 11.50 / 2.74 s | 11.0M / \$17.72 | 编排 WAM 动作提案，未明显胜过直连 |
| GPT-6 Astra Direct（EEF 绝对位姿） | 66.3% / 76.7% | 18.56 s | 160k / \$1.96 | 改用关节位姿降至 50.2%，B-spline 降至 38.8% |
| Cosmos3-Nano-Policy（WAM） | 36.8% / 51.9% | 713.76 ms | N/A | 专有世界动作模型，响应快但泛化偏弱 |
| π0.5（VLA） | 28.0% / 43.4% | 46.96 ms | N/A | 专有视觉语言动作模型，延迟最低 |

- 模型与脚手架消融（30 任务子集）：直连模式下 GPT-6 Astra 成功率 72.7%（\$2.26/回合），显著领先 GPT-6 Sol（33.3%，\$0.77）、Claude Opus 5.5（25.3%）与 GPT-6 Luna（2.0%，\$0.03）。将推理强度从 medium 升至 xhigh 仅使成功率由 72.7% 升至 74.5%，延迟却增至 2.6 倍（44.91 s），成本升至 2.2 倍（\$4.93）。Agentic 模式下关闭工具（86.0%）与开启工具（88.0%，均调用 19.7 次）差异微弱，移除显式规划指令反而达到 90.0%，说明持久交互上下文贡献大于工具本身。
- 失效边界：RoboLab-120 仅测桌面抓取放置且推理期间暂停仿真，未覆盖强接触装配、长程移动操作或高速动态场景；执行中仍频繁出现夹爪反复微调却抓空、放错容器或物品掉落桌面后无法恢复等问题。

## 仿真破局与真实失败数据闭环

机器人当前难以规模化落地的直接障碍在于实用性不足，从而形成死循环：能力不达标导致无法进厂，无法进厂导致缺乏真实运行与纠偏数据，缺乏数据又使模型难以提升。

- 仿真与强化学习（RL）是破局出口：物理世界试错伴随时间、设备折旧与损坏成本，行业需将真实工厂高精度迁移至仿真（Real-to-Sim），在可控 RL 环境中海量训练后再无损迁回真机（Sim-to-Real）。
- 当前阶段与加速变量：现有 Real-to-Sim 视觉演示已较逼真，但摩擦力、形变与重量感等物理参数尚未校准，处于类似 AI 视频生成早期「威尔·史密斯吃意大利面」的阶段。正如代码代理在一年内将电脑操作与 SaaS 克隆 RL 环境的搭建门槛大幅压低，底层模型与编程代理的演进同样将压低复杂物理仿真环境的构建成本。
- Waymo 范式的双轮咬合：仿真无法凭空编造现实车间的极端意外，需以真实数据特别是失败案例作为锚定参照。第一人称视频构建基础模型，真实产线捕获长尾边缘故障，仿真再将单次故障放大至海量试错训练。

## 商业终局：从数据商向 Deployco 演进及看空风险

单纯销售训练数据虽能产生高现金流，却存在终局价值偏低的结构约束：具备持续大额采购能力的买家高度集中于少数前沿实验室，采购胃口随研究方向与融资周期剧烈波动，低壁垒叠加买方集中将持续压平毛利。

- 演进速度与两种部署形态：大模型数据商（如 Mercor）需先为实验室供货多年再切入企业 AI 转型，机器人数据商自第一天起即需进入客户车间布设采集设备，天然掌握企业客户关系与产线痛点。未来部署公司（Deployco）将分化为两类：一是类似汽车 4S 店或卡特彼勒区域代理的厂商绑定型，可获取低价硬件、早期模型权限与客源补贴；二是类似 Snowflake 生态的客户中立型，跨厂商集成选型、运维与融资并对产线结果负责，更进一步则可收购传统运营公司（AI Holdco / OpCo）直接赚取改造效率红利。
- 创业入局路径：干等技术成熟将错失团队与客户卡位；当下直接做部署公司容错率极低，必须精准选定抓取或码垛等窄场景并配备遥操作兜底，以数据回售补贴交付成本。对多数创业者而言，先做数据公司积累现金流、交付团队与车间关系，待仿真拐点到来时承接百亿至千亿美元级（\$10B–\$100B）部署市场更具可行性。
- 三大看空风险与对冲逻辑：第一，实验室在 Sim-to-Real 拐点前缩减数据预算，但编程代理之后，机器人与制药是少数能支撑前沿实验室下一波营收增长的领域，预训练预算窗口期较长；第二，本体厂商自建服务团队或扶植嫡系代理（类似 ERP 生态与 OpenAI 前线部署工程师），但大型工业客户通常避免将产线命门绑定于单一供应商，为中立集成商留出空间；第三，纯仿真大幅压低单小时实采视频价值，但人机混杂环境的极端故障捕获及物理进厂集成维护仍需现场部署团队承担。

## 交叉核查与口径边界

| 核查项 | 原文口径 | 一手实证/边界 |
|---|---|---|
| 编排架构优势 | 引 Astranomy 作 System 2 编排 System 1 的直接利好证据 | 本工作台核查：Astranomy 中 Orchestrated 模式（66.5%）仅与直连（66.3%）持平，低于 Agentic（74.8%），双层切分增益尚未跑通。 |
| 推理成本与延迟 | 强调 GPT-6 Astra 推理极慢且成本高 | 本工作台核查：Agentic 模式单回合 \$36.40（13.37 s），Direct 模式仅 \$1.96（18.56 s），二者成本差 18.6 倍，需区分接口口径。 |
| 评测工况边界 | 将 RoboLab-120 胜出解读为通用模型原生控机能力证明 | 本工作台核查：评测仅限桌面抓取且推理期暂停仿真，未覆盖强接触装配与实时动态场景，且每任务仅 5 回合未做显著性检验。 |
| 8000 倍数据缺口 | 附带配图称机器人数据不及 2020 年 GPT-3、落后约 8000 倍（引 Science Robotics） | 本工作台核查：该数据出于作者附带演示图表，Substack 正文未展开具体换算基线与口径说明。 |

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
- `unverified_claim`：实体关系入库跳过 (Yoni Rechtman --controls\_account--\> 99% Derisible)：谓词 'controls\_account' 不允许 to 实体类型 'product'（仅允许 \['account'\]）

[返回赛道总览](../赛道总览.md#digest-e9d96eee5cc8cfea) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
