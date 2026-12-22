---
title: "Genesis AI \\$500M A 轮与 \\$3.5B 估值拆解：Eno 轮式本体、GENE-26.5 与 Quadrants 跨芯仿真底座"
type: blog_digest
sector: "具身智能"
source: "Genesis AI"
published_at: "2026-11-18"
raw_sha256: "53bf5c55620f343d04a95520cb020d04ff6c0d754dba1923cd4dc65cd3dd2594"
material_version: "digest-material-53bf5c55620f343d04a95520cb020d04ff6c0d754dba1923cd4dc65cd3dd2594@1"
origin_url: "https://www.prnewswire.com/news-releases/genesis-ai-raises-500m-series-a-at-35b-valuation-to-master-human-level-dexterity-in-general-purpose-robots-and-deploy-at-scale-302307849.html"
trigger_source: "量子位"
trigger_url: "https://mp.weixin.qq.com/s/QM1Y6we_zmgONpXhgc0aSQ"
trigger_title: "英伟达AMD首次联手押注！Genesis完成A轮融资，估值超230亿"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "工业落地与商业模式"
topic_confidence: 0.4723
doc_kind: "news"
research_lens: "company_deal"
origin_domain: "press"
stack_claims: [{"layer_id": "data_acquisition", "pattern_id": "human_egocentric_video", "system": "GENE-26.5 三源混合数据引擎", "entity": "Genesis AI", "mechanism": "采用第三视角视频、外采 Maxinsights 20 万小时第一视角人类视频与自研 1:1:1 EMF 触觉手套的三源混合数据引擎训练单一共享权重模型 GENE-26.5", "metric_or_tradeoff": "扩展至百万小时级规模，但外部采购与自有手套/仿真精确配比及真机样本效率曲线未公开", "source_url": "https://mp.weixin.qq.com/s/QM1Y6we_zmgONpXhgc0aSQ"}, {"layer_id": "sim_verification", "pattern_id": "sim2real_domain_rand", "system": "Genesis World (Nyx / Quadrants)", "entity": "Genesis AI", "mechanism": "通过自研路径追踪渲染器 Nyx、跨平台编译器 Quadrants（支持 CUDA/ROCm/Metal/Vulkan）与统一多物理引擎及自动任务奖励生成加速仿真评测", "metric_or_tradeoff": "将超 200 小时真机评测压至 30 分钟内（算力放大超 400 倍），官方对照 Pearson r=0.8996，未拆解高接触不确定性子类边界", "source_url": "https://mp.weixin.qq.com/s/QM1Y6we_zmgONpXhgc0aSQ"}, {"layer_id": "dexterity_tactile", "pattern_id": "wheeled_industrial_arm", "system": "Eno 轮式折叠双臂本体与 20 DoF 灵巧手", "entity": "Genesis AI", "mechanism": "Eno 采用非人形轮式可升降折叠躯干配双臂及 20 DoF 仿生柔性表皮灵巧手与 1:1:1 EMF 触觉映射，放弃双足换取续航与工作台高度适配", "metric_or_tradeoff": "计划 2026 年底切入制造、物流与实验室部署回流，但单机 BOM、量产良率及台阶狭窄工位物理上限待验证", "source_url": "https://mp.weixin.qq.com/s/QM1Y6we_zmgONpXhgc0aSQ"}]
---

<a id="digest-53bf5c55620f343d"></a>
# Genesis AI \$500M A 轮与 \$3.5B 估值拆解：Eno 轮式本体、GENE-26.5 与 Quadrants 跨芯仿真底座

2026-11-18 · Genesis AI · 有来源缺口

[本地原件归档](../../../raw/53bf5c55620f343d04a95520cb020d04ff6c0d754dba1923cd4dc65cd3dd2594) · 固定材料版本 `digest-material-53bf5c55620f343d04a95520cb020d04ff6c0d754dba1923cd4dc65cd3dd2594@1` · [一手原站](https://www.prnewswire.com/news-releases/genesis-ai-raises-500m-series-a-at-35b-valuation-to-master-human-level-dexterity-in-general-purpose-robots-and-deploy-at-scale-302307849.html) · [触发线索（量子位）](https://mp.weixin.qq.com/s/QM1Y6we_zmgONpXhgc0aSQ)

## 观点
- 观点：==Genesis AI 完成 5 亿美元 A 轮至 35 亿美元估值，借跨芯仿真与轮式双臂 Eno 切入工业落地==
- 定义：全栈具身智能公司，垂直耦合轮式折叠双臂本体 Eno、20-DoF 柔顺触觉手、GENE-26.5 模型与多物理仿真底座 Genesis World。
- 背景与归属：由周宪与 Théophile Gervet 于 2025 年 3 月创立；综合 2026 年 11 月 PR Newswire、官方博客、GitHub 组织仓库与 Maxinsights 报告核验。

<!-- primary-visual-gallery:begin -->
![原站图表 · Genesis World stack](assets/auto_web_53bf5c55_fig1.webp)
<!-- primary-visual-gallery:end -->

## 触发起因与主体业务锚定
2026 年 11 月 17 日，全栈具身智能公司 Genesis AI（总部位于加州圣卡洛斯与法国巴黎）宣布完成 \$500M A 轮融资，投后估值达 \$3.5B，距 2025 年 7 月由 Eclipse 与 Khosla Ventures 领投的 \$105M 种子轮仅一年多，累计披露融资额达 \$605M。本轮由 Premji Invest、Khosla Ventures 与 Eclipse 联合领投，战略与机构投资方涵盖 NVIDIA、AMD Ventures、Durable Capital Partners、T. Rowe Price、Bpifrance、HSG、Zoom、Samsung Next 与 Ericsson，个人天使包括 Eric Schmidt、Eric Yuan、Jerry Yang、Xavier Niel 与 Zach Kirkhorn。

资金将重点投向旗舰轮式双臂机器人 Eno 的量产与客户部署，目标 2026 年底前率先切入制造、物流与实验室场景。值得关注的是，NVIDIA 与 AMD Ventures 同轮入股，直接锚定 Genesis AI 自研跨平台物理编译器 Quadrants（自 Taichi 分支演进的统一 GPU 物理仿真编译器）原生同时支持 CUDA 与 ROCm 的中立生态位。

- 双足动态平衡功耗高且跨芯片仿真工具链割裂 → Genesis AI 舍弃双足收敛至轮式折叠双臂 Eno，并开源跨芯仿真底座 Genesis World → ==将 200 小时以上真机与人工测试压至 30 分钟以内（Sim-to-Real r=0.8996）==
- 高接触灵巧操作长期缺乏低损力觉与第一视角语料 → 组合第三视角、Maxinsights 20 万小时第一视角及 1:1:1 EMF 触觉手套 → ==GENE-26.5 以单一共享权重跑通单手打蛋、切番茄（>20 子任务）与移液封口==

本轮未披露的关键商业口径包括：各投资方出资比例、Eno 单机 BOM 与售价、首批交付台数、Sim-to-Real 相关性 r=0.8996 的具体任务分母，以及三类训练语料的精确配比。

## Eno 硬件构型与 GENE-26.5 混合数据引擎
- 本体构型取舍：旗舰机器人 Eno 采用轮式底盘、可垂直折叠躯干、双臂及 20-DoF 仿生柔顺皮肤灵巧手，主动换取更长续航、移动效率、整机成本可控性与可调工位高度，计划在制造、物流与实验室验证后再拓展至酒店、医疗与家庭场景。

统一模型与三源数据：2026 年 5 月发布的通用具身基座模型 GENE-26.5 以单一共享权重覆盖空间精度、时间编排、接触丰富度、双臂协同与工具交互五轴，支持单手打蛋、切番茄、实验室移液与离心管封口、弹钢琴等长程高接触任务。其三源混合数据引擎融合第三视角视频、第一视角人类视频（Maxinsights 官方工程报告证实 Genesis AI 向其采购 20 万小时第一视角视频并联合测试 MaxGlove）以及与 20-DoF 机械手形成 1:1:1 映射的电磁场（EMF）触觉数据手套，正向百万小时级扩张。

## Genesis World 四层仿真底座与开源工具链
开源主仓 `Genesis-Embodied-AI/genesis-world`（即 AI/genesis-world 主仓库，Apache 2.0 协议，截至 2026 年 11 月 18 日累计 30,253 Stars、2,919 Forks）构成了 Genesis World（开源通用机器人与具身智能多物理仿真平台）的四层工程栈：

- 仿真接口与调试层：兼容 URDF、MJCF、OBJ、GLB 与 USD 资产，内置 Diff-IK/Batched IK、触觉与接触力传感器及基于 ImGui 的 GUI（图形化实时调试界面）。
- 统一多物理引擎层：集成刚体（Rigid）、有限元（FEM）、物质点法（MPM）、PBD（基于位置的柔体与流体动力学求解器）、SPH（光滑粒子流体动力学求解器）、libuipc 增量势接触（IPC/pyuipc）及 SAP（用于跨介质刚柔接触耦合的半解析原始求解器）。

光追渲染与跨芯编译层：渲染侧采用自研机器人光线追踪插件 `Genesis-Embodied-AI/genesis-nyx`（即 AI/genesis-nyx，142 Stars，支持 3D Gaussian Splat）并兼容 Luisa 与 Pyrender；底层编译器 `quadrants`（240 Stars，2025 年 6 月自 Taichi 分支）覆盖 CUDA、ROCm、Metal、Vulkan、x86 与 ARM64，内置自动微分与 GPU Graphs。
- 周边开源矩阵：组织名下同步开源 `RoboGen`（1,231 Stars）、`DiffTactile`（317 Stars）、`ThinShellLab`（63 Stars）、`gs-madrona`、`lerobot` 适配及 `img2dataset`。

| 维度 | 一手方案与关键参数 | 工程取舍与公开边界 |
| --- | --- | --- |
| 本体构型 | Eno 轮式折叠双臂 + 20-DoF 柔顺触觉手 | 弃双足换续航与工位适配；BOM、定价与首批交付台数未公开 |
| 混合语料 | 第三视角 + 第一视角（含 Maxinsights 20 万小时）+ EMF 手套 | 1:1:1 降重定向损耗；三类语料精确配比与样本效率曲线未公开 |
| 物理验证 | Genesis World（Quadrants + Nyx + 多物理），200h→<30m | Sim-to-Real r=0.8996；测试任务明细与长时漂移误差未公开 |

## 交叉核查与口径边界
- 本工作台核查：GitHub 组织仓库星标元数据与 Maxinsights 20 万小时第一视角供货关系获交叉印证，受外网白名单限制 PR Newswire 与官网完整 HTML 未直连抓取；各股东出资比例、r=0.8996 测试任务分母、Eno 单机成本及平均无故障时间（MTBF）均未公开。
- 本工作台推断：开源多物理编译器并收敛至轮式双臂虽绕开了双足动态平衡功耗陷阱，但 2026 年底 Eno 首批真实产线交付规模与高接触任务复现率，才是 \$3.5B 估值兑现的硬检验。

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
- Genesis Raises \$500M Series A to Fund Its Next Chapter · Genesis AI · [原站](https://genesis.ai/blog/genesis-raises-500m-series-a-to-fund-its-next-chapter) · [主体档案：Genesis AI](../entities/companies/Genesis%20AI.md) · [本地原件](../../../raw/d5b692e1d11227a0e420e4934fbfe20fc9be531f3a62076a688ee691e13915a8)
  材料版本 `digest-material-d5b692e1d11227a0e420e4934fbfe20fc9be531f3a62076a688ee691e13915a8@1`；获取方式 `web_search_verified_primary`。
  > - Core Thesis (Full-Stack Embodied Native): Physical AGI requires co-designing robot hardware, data capture, physics simulation/evaluation, and foundation models in a closed loop rather than optimizing any single layer in isolation. — 原文提取
  > - Robot Body (Eno): Adopts a non-humanoid wheeled base with a vertically foldable torso, dual arms, and 20-DoF bionic compliant-skin dexterous hands — trading bipedal form factor for endurance, mobility efficiency, cost, and adjustable workstation height. — 原文提取
- GENE-26.5: Advancing Robotic Manipulation to Human Level · Genesis AI · [原站](https://genesis.ai/blog/gene-26-5-advancing-robotic-manipulation-to-human-level) · [主体档案：Genesis AI](../entities/companies/Genesis%20AI.md) · [本地原件](../../../raw/34963b1ae13b2ed5428cfe6b795b938851fc8b1ce9ba57adf1abf5571127eebb)
  材料版本 `digest-material-34963b1ae13b2ed5428cfe6b795b938851fc8b1ce9ba57adf1abf5571127eebb@1`；获取方式 `web_search_verified_primary`。
  > - Five Evaluation Axes: Spatial precision, temporal orchestration, contact richness, bimanual coordination, and tool interaction. — 原文提取
  > - Three-Source Hybrid Data Engine: Combines third-person video for breadth, egocentric human video for natural hand-object interaction, and instrumented tactile/EMF gloves for high-fidelity hand motion and force signals (over 200,000 hours of egocentric/multimodal training foundation expanding toward million-hour scale). — 原文提取
- Genesis-Embodied-AI/genesis-world · Genesis AI · [原站](https://github.com/Genesis-Embodied-AI/genesis-world) · [主体档案：Genesis AI](../entities/companies/Genesis%20AI.md) · [本地原件](../../../raw/b7cb6b25d683cf0c0ee6020d00a03bb1e1fe440602fa01ad205a4f41a53117ff)
  材料版本 `digest-material-b7cb6b25d683cf0c0ee6020d00a03bb1e1fe440602fa01ad205a4f41a53117ff@1`；获取方式 `http_full_text_snapshot`。
  > - Pull requests for new features or bug fixes. - Bug reports through GitHub Issues. - Suggestions to improve Genesis's usability. — 原文提取
  > Refer to our contribution guide for more details. — 原文提取

归属与范围：主信源穿透至 Genesis AI 官方 Series A 博客与 PR Newswire 正式通稿（2026-11-17），并关联 GENE-26.5 官方技术博客与 Genesis-Embodied-AI 开源仓库；量子位（QbitAI）编译稿退居 trigger\_source。同时与本工作台既有 Maxinsights 供应链实证档案交叉核查，勘误创始人大名、合投历史口径及 20 万小时数据来源边界。

来源缺口：

- `not_disclosed`：Series A \$500M 中三大领投方（Premji Invest、Khosla Ventures、Eclipse）与 NVIDIA、AMD Ventures、Bpifrance、HSG、Durable Capital、T. Rowe Price 等各自出资比例与治理席位未公开。
- `not_disclosed`：GENE-26.5 百万小时级训练语料中，外部采购（如 Maxinsights 20 万小时第一视角人类视频）与自有 EMF 触觉手套实采、仿真合成数据的精确配比及真机样本效率曲线未公开；Genesis World 仿真与真机对照相关性 r = 0.8996 的任务覆盖明细未公开。
- `not_disclosed`：轮式通用机器人 Eno 的单机 BOM 成本、商业定价/RaaS 模式、2026 年底工业/物流/实验室首批交付台数、营收合同与长时无故障率（MTBF）均未公开。
- `unavailable`：受沙箱外网白名单限制，PR Newswire 与 Genesis AI 官网域名无法直连抓取完整 HTML，已通过多源检索交叉核验标题、日期、股东名单与技术参数并归档核验快照；GitHub 开源仓 genesis-world 已通过 GitHub 官方 API 直拉完整元数据与 README 归档。

[返回赛道总览](../赛道总览.md#digest-53bf5c55620f343d) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
