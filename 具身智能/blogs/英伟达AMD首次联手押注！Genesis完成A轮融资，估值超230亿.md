---
title: "英伟达AMD首次联手押注！Genesis完成A轮融资，估值超230亿"
type: blog_digest
sector: "具身智能"
source: "Genesis AI"
published_at: "2026-11-18"
raw_sha256: "53bf5c55620f343d04a95520cb020d04ff6c0d754dba1923cd4dc65cd3dd2594"
material_version: "digest-material-53bf5c55620f343d04a95520cb020d04ff6c0d754dba1923cd4dc65cd3dd2594@1"
origin_url: "https://www.prnewswire.com/news-releases/genesis-ai-raises-500m-series-a-at-35b-valuation-to-master-human-level-dexterity-in-general-purpose-robots-and-deploy-at-scale-302307849.html"
trigger_source: "量子位"
trigger_url: "https://mp.weixin.qq.com/s/QM1Y6we_zmgONpXhgc0aSQ"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "工业落地与商业模式"
topic_confidence: 0.4723
stack_claims: [{"layer_id": "data_acquisition", "pattern_id": "human_egocentric_video", "system": "GENE-26.5 三源混合数据引擎", "entity": "Genesis AI", "mechanism": "采用第三视角视频、外采 Maxinsights 20 万小时第一视角人类视频与自研 1:1:1 EMF 触觉手套的三源混合数据引擎训练单一共享权重模型 GENE-26.5", "metric_or_tradeoff": "扩展至百万小时级规模，但外部采购与自有手套/仿真精确配比及真机样本效率曲线未公开", "source_url": "https://mp.weixin.qq.com/s/QM1Y6we_zmgONpXhgc0aSQ"}, {"layer_id": "sim_verification", "pattern_id": "sim2real_domain_rand", "system": "Genesis World (Nyx / Quadrants)", "entity": "Genesis AI", "mechanism": "通过自研路径追踪渲染器 Nyx、跨平台编译器 Quadrants（支持 CUDA/ROCm/Metal/Vulkan）与统一多物理引擎及自动任务奖励生成加速仿真评测", "metric_or_tradeoff": "将超 200 小时真机评测压至 30 分钟内（算力放大超 400 倍），官方对照 Pearson r=0.8996，未拆解高接触不确定性子类边界", "source_url": "https://mp.weixin.qq.com/s/QM1Y6we_zmgONpXhgc0aSQ"}, {"layer_id": "dexterity_tactile", "pattern_id": "wheeled_industrial_arm", "system": "Eno 轮式折叠双臂本体与 20 DoF 灵巧手", "entity": "Genesis AI", "mechanism": "Eno 采用非人形轮式可升降折叠躯干配双臂及 20 DoF 仿生柔性表皮灵巧手与 1:1:1 EMF 触觉映射，放弃双足换取续航与工作台高度适配", "metric_or_tradeoff": "计划 2026 年底切入制造、物流与实验室部署回流，但单机 BOM、量产良率及台阶狭窄工位物理上限待验证", "source_url": "https://mp.weixin.qq.com/s/QM1Y6we_zmgONpXhgc0aSQ"}]
---

<a id="digest-53bf5c55620f343d"></a>
# 英伟达AMD首次联手押注！Genesis完成A轮融资，估值超230亿

2026-11-18 · Genesis AI · 有来源缺口

[本地原件归档](../../../raw/53bf5c55620f343d04a95520cb020d04ff6c0d754dba1923cd4dc65cd3dd2594) · 固定材料版本 `digest-material-53bf5c55620f343d04a95520cb020d04ff6c0d754dba1923cd4dc65cd3dd2594@1` · [一手原站](https://www.prnewswire.com/news-releases/genesis-ai-raises-500m-series-a-at-35b-valuation-to-master-human-level-dexterity-in-general-purpose-robots-and-deploy-at-scale-302307849.html) · [触发线索（量子位）](https://mp.weixin.qq.com/s/QM1Y6we_zmgONpXhgc0aSQ)

## 深度拆解与复核

### 一、场景与利益披露（口径与激励标注）

- ==Genesis AI 是什么（核心定义）==：Genesis AI 是美法双总部通用具身智能平台公司（由 CMU 博士周宪与前 Mistral AI 研究员、CMU 博士 Théophile Gervet 联合创立），围绕具身基础模型 GENE-26.5、物理仿真与评估引擎 Genesis World（含路径追踪渲染器 Nyx 与基于 Taichi 分叉演进的跨平台编译器 Quadrants）、1:1:1 触觉与电磁场（EMF）数据手套以及轮式双臂通用机器人 Eno，构建跨仿真与物理硬件的通用操作底座。
- 背景与归属：场景与利益披露（口径与激励标注）——触发本文的微信稿（量子位 QbitAI）系基于 Genesis AI 2026-11-17 官宣融资与早期官网技术文档撰写的二手编译评述，行文带有显著的融资 PR 顺周期放大倾向（如强调“全栈自建”“首次联手”）。本工作台已穿透至 [PR Newswire 官方通稿](https://www.prnewswire.com/news-releases/genesis-ai-raises-500m-series-a-at-35b-valuation-to-master-human-level-dexterity-in-general-purpose-robots-and-deploy-at-scale-302307849.html)、[Genesis AI 官网 Series A 博客](https://genesis.ai/blog/genesis-raises-500m-series-a-to-fund-its-next-chapter) 与 [GitHub 开源仓](https://github.com/Genesis-Embodied-AI)，并与本库既有上游供应链实证档案交叉对账。
- 核心实证与边界：一手通稿确认公司完成 \$500M A 轮融资（投后估值 \$3.5B，折合超 230 亿元人民币），由 Premji Invest、Khosla Ventures 与 Eclipse 联合领投，NVIDIA 与 AMD Ventures 等机构参投，成立 20 个月累计公开融资达 \$605M；但交叉对账显示两处传播口径边界——第一，NVIDIA 与 AMD 此前已在 2026 年 2 月同轮入股空间智能公司 World Labs（后由 AMD 收购），因此本轮仅属双方在具身机器人本体与操作基模细分赛道的首次同台合投，超出该范围的「首次联手」表述失准；第二，GENE-26.5 使用的 200,000 小时第一视角人类视频实为向 Maxinsights（海宇数维）外采（且 MaxGlove 轻标定手套由双方联合实测），实际采取「第三视角视频 + 外采第一视角人类视频 + 1:1:1 仪器化手套」三源混合数据路线，与中文编译稿所称的封闭全自建采标叙事存在明显偏差。

### 二、核心事实核查与三处关键勘误

- ✅ 融资台账与股东全景复核（2026-11-17 一手口径）：Genesis AI 完成 \$500M A 轮融资，投后估值 \$3.5B（人民币超 230 亿元），由 Premji Invest、Khosla Ventures 与 Eclipse 联合领投，机构与产业参投方涵盖 NVIDIA、AMD Ventures、Durable Capital Partners、T. Rowe Price Associates、Bpifrance、HSG、Zoom、Samsung Next 与 Ericsson，个人股东包括 Eric Schmidt、Eric Yuan（袁征）、Jerry Yang（杨致远）、Xavier Niel 与 Zach Kirkhorn（[PR Newswire 通稿](https://www.prnewswire.com/news-releases/genesis-ai-raises-500m-series-a-at-35b-valuation-to-master-human-level-dexterity-in-general-purpose-robots-and-deploy-at-scale-302307849.html)）。叠加 2025 年 7 月由 Eclipse 与 Khosla Ventures 联合领投的 [\$105M 种子轮](https://www.prnewswire.com/news-releases/genesis-ai-emerges-from-stealth-with-105m-to-build-universal-robotics-foundation-model-and-horizontal-platform-for-general-purpose-physical-ai-302518608.html)，公司成立 20 个月累计公开融资达 \$605M。
- ❌ 标题口径核查——NVIDIA 与 AMD“首次联手”需严格限定边界（本工作台核查）：量子位声称“这是 AMD 和英伟达第一次联手投资具身智能公司”。核查一手融资历史，2026 年 2 月李飞飞创立的空间智能/世界模型公司 World Labs 完成 \$1B 融资时，NVIDIA 与 AMD 即已同轮入股（AMD 随后于 2026 年 9 月公告、11 月完成约 \$8.2B 全资收购 World Labs）。因此 Genesis AI 仅构成 NVIDIA 与 AMD Ventures 在==具身机器人本体与操作基模细分方向上的首次同台合投==，而非二者在广义物理 AI / 空间智能赛道的首次联手。
- ❌ 创始人中文名与“1:1:1 数据全自建”叙事勘误（本工作台核查）：量子位将创始人 Zhou Xian 误写为“周衔”，其正确中文名为==周宪==（CMU 机器人博士，联合创始人兼 President 为前 Mistral AI 研究员、CMU 博士 Théophile Gervet）。更重要的是，量子位把 2026 年 5 月发布的 GENE-26.5 所用“超过 20 万小时多模态数据”全部归因于 Genesis 自建 1:1:1 电磁场（EMF）触觉手套闭环采集；但对照本库已归档的 [Maxinsights 官方工程报告 (MI-RSCH-001)](Beyond%201M%20Hours_%20The%20Data%20Scaling%20Laws%20of%20Physical%20AI.md) 及 [Maxinsights 种子轮与 PitchBook 专访](%E5%8D%8E%E4%BA%BA%E7%89%A9%E7%90%86AI%E5%85%AC%E5%8F%B8%E5%AE%8C%E6%88%903000%E4%B8%87%E7%BE%8E%E5%85%83%E7%A7%8D%E5%AD%90%E8%BD%AE.md)，==GENE-26.5 的 200,000 小时第一视角人类视频实为向外部供应商 Maxinsights（海宇数维）采购==，且 MaxGlove 轻标定触觉手套正由 Genesis AI 联合实测，证明 Genesis 采取的是“第三视角视频 + 外采第一视角人类视频 + 1:1:1 仪器化手套”三源混合策略，而非封闭单线自采。
- ⚠️ 仿真相关性与量产落地量纲核查（本工作台推断）：[Genesis World](https://genesis.ai/genesis-world) 通过自研路径追踪渲染器 Nyx、基于 Taichi 分叉演进的跨平台编译器 Quadrants（支持 NVIDIA CUDA、AMD ROCm、Apple Metal 与 Vulkan）及统一多物理引擎，将单轮覆盖数百个任务、每任务重复数百次（真机需 1 名操作员配合 1 台机器人连续工作 >200 小时）的数万次评测压缩至 <30 分钟（算力放大 >400 倍），官方对照实验给出仿真与真机评测 Pearson 相关系数 r = 0.8996。但该相关性尚未按刚性精密装配、柔性物体、流体等高接触不确定性子类拆解置信边界；同时 Eno 采非人形轮式折叠底座配 20 DoF 仿生柔性灵巧手，目标 2026 年底前切入制造、物流与实验室并在现场“Get Hands Dirty”形成部署回流，其量产良率与客户付费 ROI 仍处于待验证阶段。

### 三、全栈技术架构与供应链拆解

| 层级 | 核心组件与技术参数 | 一手定位与本工作台核查口径 | 主导出处 |
| :--- | :--- | :--- | :--- |
| 资本与芯片生态 | \$105M Seed (2025-07) + \$500M Series A (2026-11-17)，投后 \$3.5B | Premji / Khosla / Eclipse 领投；AMD Ventures 入局与其支持 ROCm 的 Quadrants 编译器形成硬件生态互补 | [PR Newswire](https://www.prnewswire.com/news-releases/genesis-ai-raises-500m-series-a-at-35b-valuation-to-master-human-level-dexterity-in-general-purpose-robots-and-deploy-at-scale-302307849.html) |
| 具身基础模型 | GENE-26.5（2026-05 发布），单一共享权重执行厨房/实验室/弹琴等长程操作 | 单手磕蛋、切番茄、移液密封离心机等长程演示；跨本体策略迁移依赖三源数据底座 | [GENE-26.5 博客](https://genesis.ai/blog/gene-26-5-advancing-robotic-manipulation-to-human-level) |
| 物理与数据底座 | 第三视角 + Maxinsights 20 万小时第一视角 + 1:1:1 EMF/触觉手套（扩展至百万小时级） | 外部采购人类第一视角广度（Maxinsights）与内部 1:1:1 手套高保真触觉映射互补，非纯闭门自产 | [MI-RSCH-001](Beyond%201M%20Hours_%20The%20Data%20Scaling%20Laws%20of%20Physical%20AI.md) |
| 仿真与评估引擎 | Genesis World（Nyx 光追渲染 + Quadrants 跨平台编译器 + 自动任务/奖励生成） | >200 小时真机评测压至 <30 分钟，Sim-to-Real Pearson r = 0.8996 | [Genesis-Embodied-AI](https://github.com/Genesis-Embodied-AI/genesis-world) |
| 机器人本体硬件 | Eno：轮式可升降折叠躯干 + 双臂 + 20 DoF 柔性表皮灵巧手 | 放弃双足人形外貌以换取续航、成本与工作台高度适配；2026 年底起率先部署工业/物流/实验室 | [Genesis AI 官网](https://www.genesis.ai/) |

### 观点与可反驳条件

- ==观点==：Genesis AI 以 \$605M 累计融资和“轮式折叠本体 + 20 DoF 1:1:1 灵巧手 + Quadrants/Nyx 仿真评估闭环”成为非人形通用操作路线中资本密度最高的全栈标的；但短期（2026–2027）真正决定其能否兑现 \$3.5B 估值的并非演示视频长度，而是三件事：① 能否在外部第一视角数据供应（如 Maxinsights）之外用 1:1:1 EMF 手套低成本跑通高信噪比接触力回流，② Genesis World 的 r = 0.8996 仿真打分能否在工业客户现场长尾故障上持续预测真机提升，③ Eno 放弃双足后的轮式工位边界是否会在真实工厂/医院遭遇台阶、狭窄工位等硬物理天花板。
- ==推翻条件==：
  1. 2027 年底前若 Genesis AI 仍未披露可核验的工业/物流/实验室付费部署规模（如批量复购机队台数 >500 台或可审计经常性服务收入，且仅停留在数十台试点阶段），则证明其全栈闭环与非人形构型尚未跨过真实场景可靠性门槛。
  2. 若第三方或客户独立基准测试显示，GENE-26.5 在带接触动力学干扰的工业装配与非结构化柔性物体任务上，Sim-to-Real 评估与真机成功率相关性跌破 r < 0.70（显著低于自报的 0.8996），则“算力替代真机物理测试时间”的核心工程叙事将被证伪。
  3. 若 AMD Ventures 参投后 Quadrants 在 AMD ROCm 生态的外部采用度停滞且 GENE 系列训练/推理仍 95% 以上锁定 NVIDIA CUDA 栈，则“双芯片巨头战略对冲”仅具财务与供应链稳态意义，不构成技术栈独立护城河。

---

## 原文摘录与一手信源存证

> 刚刚，美国具身智能公司Genesis AI，完成了一笔新融资—— 5亿美金A轮，投后估值来到35亿美金。 投资方阵容也是相当豪华： NVIDIA、AMD、前谷歌CEO Eric Schmidt、Zoom创始人袁征、雅虎创始人Jerry Yang……一众大佬赫然在列。 值得一提的是，这是AMD和英伟达第一次联手投资具身智能公司。
> — 原文摘录，文字段落 1；证据 `digest-material-53bf5c55620f343d04a95520cb020d04ff6c0d754dba1923cd4dc65cd3dd2594-excerpt-1@2`

> 一次模型评估可能涉及数百个任务，每个任务重复数百次。在现实世界中，这需要一名操作员和一台机器人连续工作超过200个小时。 而在Genesis World中，同样的数万次测试，可以在不到半小时内完成，且无需任何人工或硬件介入。 当然，这一切的前提，是「可信」。 为了缩小Sim-to-Real的差距，Genesis投入巨大精力，自研了渲染引擎Nyx、跨平台编译器Quadrants和统一的物理引擎。 最终，在官方开展的对照实验中，仿真评测与真实机器人测试结果表现出较强相关性，Pearson相关系数达到0.8996。
> — 原文摘录，文字段落 2；证据 `digest-material-53bf5c55620f343d04a95520cb020d04ff6c0d754dba1923cd4dc65cd3dd2594-excerpt-2@2`

一手材料：

- Genesis AI Raises \$500M Series A at \$3.5B Valuation to Master Human-Level Dexterity in General-Purpose Robots and Deploy at Scale · Genesis AI · [原站](https://www.prnewswire.com/news-releases/genesis-ai-raises-500m-series-a-at-35b-valuation-to-master-human-level-dexterity-in-general-purpose-robots-and-deploy-at-scale-302307849.html) · [主体档案：Genesis AI](../entities/companies/Genesis%20AI.md) · [本地原件](../../../raw/f6325ddcf08fbf5a11292e64f036c615e5b9404d97ac7c97efd2854b557f6ba8)
  材料版本 `digest-material-f6325ddcf08fbf5a11292e64f036c615e5b9404d97ac7c97efd2854b557f6ba8@1`；获取方式 `web_search_verified_primary`。
  > - Company: Genesis AI, full-stack physical AI and general-purpose robotics company co-founded in March 2025 by Zhou Xian (CEO, CMU robotics PhD) and Théophile Gervet (President, former Mistral AI researcher, CMU PhD), operating out of San Carlos, California and Paris, France. — 原文提取
  > - Series A Financing (2026-11-17): \$500M Series A at a \$3.5B post-money valuation, co-led by Premji Invest, Khosla Ventures, and Eclipse. — 原文提取
- Genesis Raises \$500M Series A to Fund Its Next Chapter · Genesis AI · [原站](https://genesis.ai/blog/genesis-raises-500m-series-a-to-fund-its-next-chapter) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/d5b692e1d11227a0e420e4934fbfe20fc9be531f3a62076a688ee691e13915a8)
  材料版本 `digest-material-d5b692e1d11227a0e420e4934fbfe20fc9be531f3a62076a688ee691e13915a8@1`；获取方式 `web_search_verified_primary`。
  > - Core Thesis (Full-Stack Embodied Native): Physical AGI requires co-designing robot hardware, data capture, physics simulation/evaluation, and foundation models in a closed loop rather than optimizing any single layer in isolation. — 原文提取
  > - Robot Body (Eno): Adopts a non-humanoid wheeled base with a vertically foldable torso, dual arms, and 20-DoF bionic compliant-skin dexterous hands — trading bipedal form factor for endurance, mobility efficiency, cost, and adjustable workstation height. — 原文提取
- GENE-26.5: Advancing Robotic Manipulation to Human Level · Genesis AI · [原站](https://genesis.ai/blog/gene-26-5-advancing-robotic-manipulation-to-human-level) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/34963b1ae13b2ed5428cfe6b795b938851fc8b1ce9ba57adf1abf5571127eebb)
  材料版本 `digest-material-34963b1ae13b2ed5428cfe6b795b938851fc8b1ce9ba57adf1abf5571127eebb@1`；获取方式 `web_search_verified_primary`。
  > - Five Evaluation Axes: Spatial precision, temporal orchestration, contact richness, bimanual coordination, and tool interaction. — 原文提取
  > - Three-Source Hybrid Data Engine: Combines third-person video for breadth, egocentric human video for natural hand-object interaction, and instrumented tactile/EMF gloves for high-fidelity hand motion and force signals (over 200,000 hours of egocentric/multimodal training foundation expanding toward million-hour scale). — 原文提取
- Genesis-Embodied-AI/genesis-world · Genesis AI · [原站](https://github.com/Genesis-Embodied-AI/genesis-world) · [主体档案库](../entities/README.md) · [本地原件](../../../raw/b7cb6b25d683cf0c0ee6020d00a03bb1e1fe440602fa01ad205a4f41a53117ff)
  材料版本 `digest-material-b7cb6b25d683cf0c0ee6020d00a03bb1e1fe440602fa01ad205a4f41a53117ff@1`；获取方式 `http_full_text_snapshot`。
  > - \*\*Pull requests\*\* for new features or bug fixes. - \*\*Bug reports\*\* through GitHub Issues. - \*\*Suggestions\*\* to improve Genesis's usability. — 原文提取
  > Refer to our \[contribution guide\](https://github.com/Genesis-Embodied-AI/genesis-world/blob/main/.github/contributing/PULL\_REQUESTS.md) for more details. — 原文提取

归属与范围：主信源穿透至 Genesis AI 官方 Series A 博客与 PR Newswire 正式通稿（2026-11-17），并关联 GENE-26.5 官方技术博客与 Genesis-Embodied-AI 开源仓库；量子位（QbitAI）编译稿退居 trigger\_source。同时与本工作台既有 Maxinsights 供应链实证档案交叉核查，勘误创始人大名、合投历史口径及 20 万小时数据来源边界。

来源缺口：

- `not_disclosed`：Series A \$500M 中三大领投方（Premji Invest、Khosla Ventures、Eclipse）与 NVIDIA、AMD Ventures、Bpifrance、HSG、Durable Capital、T. Rowe Price 等各自出资比例与治理席位未公开。
- `not_disclosed`：GENE-26.5 百万小时级训练语料中，外部采购（如 Maxinsights 20 万小时第一视角人类视频）与自有 EMF 触觉手套实采、仿真合成数据的精确配比及真机样本效率曲线未公开；Genesis World 仿真与真机对照相关性 r = 0.8996 的任务覆盖明细未公开。
- `not_disclosed`：轮式通用机器人 Eno 的单机 BOM 成本、商业定价/RaaS 模式、2026 年底工业/物流/实验室首批交付台数、营收合同与长时无故障率（MTBF）均未公开。
- `unavailable`：受沙箱外网白名单限制，PR Newswire 与 Genesis AI 官网域名无法直连抓取完整 HTML，已通过多源检索交叉核验标题、日期、股东名单与技术参数并归档核验快照；GitHub 开源仓 genesis-world 已通过 GitHub 官方 API 直拉完整元数据与 README 归档。

[返回赛道总览](../赛道总览.md#digest-53bf5c55620f343d) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
