---
title: "大模型能不能吃掉具身，要先看能不能吃掉Momenta。"
type: blog_digest
sector: "具身智能"
source: "Momenta · 港交所招股章程 / NVIDIA SRL Astranomy"
published_at: "2026-11-04"
raw_sha256: "6b9138cf3ae13366f1bee01c5eabf19bdce2b27ac07abbab117885819a09b7a0"
material_version: "digest-material-6b9138cf3ae13366f1bee01c5eabf19bdce2b27ac07abbab117885819a09b7a0@1"
origin_url: "https://www.hkexnews.hk/listedco/listconews/sehk/2026/0629/2026062900057.pdf"
trigger_source: "天南具身公园"
trigger_url: ""
user_comments: ""
status: "processed_with_gaps"
primary_topic: "工业落地与商业模式"
topic_confidence: 0.801
doc_kind: "filing"
research_lens: "tech_arch"
origin_domain: "exchange"
stack_claims: [{"layer_id": "training_infra_deploy", "pattern_id": "edge_onboard_inference", "system": "Momenta Adaptor", "entity": "Momenta", "mechanism": "通过Three Pillars（Adaptor/Framework/Box）将车端传感器标定、SoC与基础软件适配预标准化，支撑先技术开发导流、后量产按台许可收毛利的双线结构。", "metric_or_tradeoff": "预标准化阶段复用80%-90%主线性能，带动整体毛利率由17.5%升至71.6%；但单车许可由2,480元降至1,900元，且具身缺少统一域控架构。", "source_url": "https://www.hkexnews.hk/listedco/listconews/sehk/2026/0629/2026062900057.pdf"}, {"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "System 2通用模型 + System 1/0端侧分层", "entity": "Momenta", "mechanism": "在System 2归通用大模型、System 0毫秒级控制归本体的分层下，结合Astranomy实证推演大模型仅能作离线教师蒸馏或低频规划，无法直管实时控制。", "metric_or_tradeoff": "GPT-6 Astra Direct平均18.56秒/次（66.3%）、Agentic 13.37秒/次（74.8%，单集36.40美元）且依赖暂停仿真时钟。", "source_url": "https://www.hkexnews.hk/listedco/listconews/sehk/2026/0629/2026062900057.pdf"}]
---

<a id="digest-6b9138cf3ae13366"></a>
# 大模型能不能吃掉具身，要先看能不能吃掉Momenta。

2026-11-04 · Momenta · 港交所招股章程 / NVIDIA SRL Astranomy · 有来源缺口

[本地原件归档](../../../raw/6b9138cf3ae13366f1bee01c5eabf19bdce2b27ac07abbab117885819a09b7a0) · 固定材料版本 `digest-material-6b9138cf3ae13366f1bee01c5eabf19bdce2b27ac07abbab117885819a09b7a0@1` · [一手原站](https://www.hkexnews.hk/listedco/listconews/sehk/2026/0629/2026062900057.pdf)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==Momenta（6880.HK）工程交付体系与 GPT-6 Astra 原生机器人策略对比框架是什么（核心定义）==：本组一手文献分别揭示了自动驾驶量产软件体系的商业工程底座与通用大模型原生控制物理机械臂的实证边界——前者为第三方驾驶自动化软件 Tier-1 供应商 [Momenta Global Limited 全球发售招股章程](https://www.hkexnews.hk/listedco/listconews/sehk/2026/0629/2026062900057.pdf) 披露的「One Flywheel, Two-leg（单飞轮双腿）」数据闭环与 Momenta Mainline 标准化工程平台，通过量产前装软件（Solutions for Mass-produced Vehicles）规模化获取真实长尾行驶数据并反哺 L4（Solutions for Robotaxi Services）；后者为 NVIDIA Seattle Robotics Lab 在 [Astranomy](https://research.nvidia.com/labs/srl/projects/astranomy/) 中针对 GPT-6 Astra 的系统实证，测量通用多模态大模型在直接预测、持久化代理脚手架与混合监督三种形态下执行物理操作的性能、延迟与 Token 成本缺口。
- 背景与归属：① [Momenta 全球发售招股章程](https://www.hkexnews.hk/listedco/listconews/sehk/2026/0629/2026062900057.pdf) 由香港交易所披露易（HKEXnews）于 2026 年 6 月 29 日公开刊发（股票代码 6880.HK，发售价 HK\$295.60/股，全球发售 19,938,300 股，按发售价计隐含市值 HK\$69,625.0 million，预期 2026 年 7 月 8 日上市）；公司采用不同投票权架构（WVR，Class A 每股 1 票、Class B 每股 10 票），创始人、董事长兼 CEO 曹旭东为控股股东及一致行动人核心，联合创始人孙环任执行董事兼高级副总裁；② [Astranomy](https://research.nvidia.com/labs/srl/projects/astranomy/) 由 NVIDIA Seattle Robotics Lab 研究人员 Jenai Xuning Yang、Ashna Khetan 与 Shun Zhang 于 2026 年 10 月 14 日发表（CoRL 2026 LBR），评估基准 RoboLab-120 与基线模型 Cosmos3-Nano-Policy 均出自 NVIDIA 研究体系。
- 核心实证与边界：① Momenta 招股章程显示，2023 年至 2025 年公司总营收分别为 RMB742.7 million、RMB1,324.7 million（+78.4%）与 RMB2,412.5 million（+82.1%），许可服务（Licensing service）收入占比由 3.1% 升至 22.1% 及 40.1%（RMB967.9 million），毛利率由 17.5% 提升至 49.0% 及 71.6%；截至 2025 年 12 月 31 日累计获得 170 款车型定点（68 款已达 SOP），装机量超 680,000 台，合作覆盖 24 家主机厂（含全球前十大 OEM 中的 8 家及中国前十大 OEM 全数，2026 年 2 月底纳入 Ford 后增至全球前十中的 9 家），按截至 2026 年 2 月 28 日止 12 个月销量计全球独立城区 NOA 市场份额为 64.5%（CIC 口径）。商业与信息边界在于：公司 2023–2025 年 IFRS 净亏损达 RMB2,570.3 million、RMB3,205.7 million 与 RMB3,457.9 million（经调整非 IFRS 净亏损为 RMB1,093.0 million、RMB959.2 million 与 RMB302.8 million），Solutions for Robotaxi Services 收入尚不重大；招股章程仅涵盖车载智能驾驶，未披露任何向非标具身机器人集成商复用 Adaptor 工具链的收入或实证，也未披露关联芯片公司新芯航途（XHEART）的持股比例、知识产权切分及单一车型阶梯降价条款。② Astranomy 在 RoboLab-120 零样本 DROID 仿真中测得，GPT-6 Astra 在 Agentic Policy 持久化 Codex 会话形态下取得 74.8% 成功率（完成度分 83.6），高出排行榜基线 Lakeside（51.0% / 65.3）23.8 个百分点，也高于 Orchestrated Policy（66.5% / 79.1）、Direct Policy EEF（66.3% / 76.7）、Cosmos3-Nano-Policy（36.8% / 51.9）与 π0.5（28.0% / 43.4）。实验边界在于：控制频率 15 Hz 但仿真在模型推理期间完全暂停，不检验动态环境实时响应；Direct Policy 平均每次推理耗时 18.56 秒，Agentic Policy 平均 13.37 秒/次（推理等待占全集总时长 97.0%–97.8%），成功单集平均消耗 30,923,298 tokens（估算费用 \$36.40/集，vs Direct Policy 约 160k tokens / \$1.96/集）；每任务仅跑 5 个固定种子回合且仅覆盖常规 pick-and-place 任务，未建立统计显著性，也不涵盖插装、装配等富接触任务。

> 口径与利益披露：Momenta 招股章程属于 IPO 募资法定披露文件，具有向二级市场论证软件 Tier-1 规模效应、R6 强化学习迭代壁垒与盈利路径的商业激励，其中模型安全倍率提升（如 8 倍、4 倍、2.5 倍）均为公司内部测试数据；Astranomy 为 NVIDIA 旗下实验室发表的实证研究，其自研世界动作模型 Cosmos3-Nano-Policy 作为被评估与编排基线之一，且全部实验均在推理暂停的仿真环境中完成。

<!-- primary-visual-gallery:begin -->
![原站图表 · RoboLab scene for ReorientJug](assets/auto_web_6b9138cf_fig1.webp)
![原站图表 · RoboLab scene for Stack3RubiksCube](assets/auto_web_6b9138cf_fig2.webp)
![原站图表 · RoboLab scene for TakeSpatulaOffShelf](assets/auto_web_6b9138cf_fig3.webp)
![原站图表 · RoboLab scene for FoodPackingByColor](assets/auto_web_6b9138cf_fig4.webp)
<!-- primary-visual-gallery:end -->

### 一、核心机制与关键数据

#### 1. Momenta 量产工程底座与商业飞轮（招股章程）

- 算法从模仿学习迁往强化学习大模型（R6 Model）：相比受限于人类驾驶员能力上限的上一代 AD Algorithm 5.0，[Momenta 招股章程](https://www.hkexnews.hk/listedco/listconews/sehk/2026/0629/2026062900057.pdf) 披露其已在量产车型（包括 SAIC-GM 旗下 Buick Electra L7 与 Chery 旗下 Fulwin T11）部署 R6 Reinforcement Learning Large Model。R6 Model 在涵盖多样模拟驾驶轨迹的世界环境中，通过安全、合规与效率多目标奖励函数强化最优轨迹并惩罚劣质行为，把 SOP 后车队产生的正负驾驶数据均转化为训练样本；截至 2025 年 12 月 31 日，超 680,000 台量产车累计贡献超 6.85 billion 公里真实行驶里程（日均回传约 630,000 个数据片段），使算法迭代周期压缩至 1–2 天。内部测试数据显示，R6 Model 在弱势道路使用者（VRU）潜在碰撞风险规避上较前代提升超 8 倍，压实线违章频率改善 4 倍，不合理变道减少约 2.5 倍，不必要城区急刹减少约 2 倍。
- 工程复用底座（Momenta Mainline & Three Pillars）：为解决多主机厂电子电气架构、传感器与域控芯片碎片化问题，公司以 Momenta Mainline 配合三大工程支柱实现一次核心算法向多车型复用，并已取得 ASPICE 与 ISO 26262 ASIL D 认证：
  1) Momenta Adaptor：将车型适配拆为两阶段，通过标准化流程与自动化工具链解耦信号、SoC 平台与基础软件，在预标准化阶段交付约 80%–90% 的主线性能（mainline performance），再由聚焦定制对齐阶段补齐剩余性能差。
  2) Momenta Framework：在软件层逐层解耦传感器配置、功能交互、产线流程与域控制器基础软件，对齐主线软件架构以同时支撑量产车方案与 Robotaxi 方案。
  3) Momenta Box：将适配理念落至硬件层的模块化即插即用工具箱，集成数据采集、真值系统、参考传感器与开发调试平台，可快速装车完成路测标定。
- 收入结构转型与算力研发开支（2023–2025）：随着 SOP 车型由 2023 年底 8 款增至 2024 年底 26 款及 2025 年底 68 款（对应装机量约 52,000 台、170,000 台及 680,000 台以上），高毛利的量产后按车收费许可服务收入由 RMB23.2 million 扩至 RMB967.9 million，驱动整体毛利率从 17.5% 升至 71.6%；前五大客户收入集中度由 86.7% 降至 62.6%（最大单客户占比 35.7%、19.3% 与 21.6%）。同期公司研发团队达 1,157 人，研发费用为 RMB1,281.1 million（2023）、RMB1,508.3 million（2024）与 RMB1,868.9 million（2025），占总营收比重由 172.5% 降至 77.5%，但其中「基础设施、训练平台与云成本」绝对值加速攀升，分别为 RMB238.1 million（占研发费用 18.6%）、RMB341.4 million（22.6%）与 RMB664.8 million（35.6%）。截至 2025 年底公司现金及现金等价物为 RMB1,306.8 million，净负债 RMB17,891.2 million（主因优先股及金融负债公允价值变动损益在 2025 年达 RMB2,842.9 million）；IPO 募资净额规划将 60.0% 投向底层基础设施与下一代技术研发，20.0% 投向 Robotaxi 商业化（苏州、上海商业化及无人驾驶运营许可，并与 Uber、Grab 合作筹备 2026 年阿布扎比与慕尼黑落地），10.0% 投向量产方案与 OTA 平台升级。

#### 2. GPT-6 Astra 原生机器人策略消融与运行时瓶颈（Astranomy）

- 三种控制架构与动作空间消融：在 [Astranomy](https://research.nvidia.com/labs/srl/projects/astranomy/) 的 30-task 消融子集上，Direct Policy（无持久上下文的 API 观察到动作映射）采用绝对末端执行器位姿（Abs. EEF）取得 72.7% 成功率（Score 82.2），优于 Delta EEF（66.0%）与 Relative EEF（64.7%），并大幅领先关节位置（48.7%）与三次 B 样条轨迹参数化（B-spline 37.3%）。切换到持久化 Codex 会话的 Agentic Policy 后，EEF（86.0% / 90.9）与关节位置（84.0% / 90.8）的差距收窄至 2.0 个百分点。在相同 Direct Policy 配置下，GPT-6 Astra（72.7%）明显领先 GPT-6 Sol（33.3%）、Claude Opus 5.5（25.3%）与 GPT-6 Luna（2.0%）；若将动态动作视界从 3–15 步放宽至 16–32 步，模型调用次数虽减少 62%，成功率却下降 6 个百分点。
- 上下文、工具与编排接管机制：Agentic Policy 的成功高度依赖持续交互记忆——保留完整文本与视觉历史在 23-task 子集取得 100% 成功率，仅保留文本历史加当前帧亦高于仅保留视觉历史；相比之下，开放外部工具（如图像检查、计算工具）在最终配置中未带来额外收益而被关闭，移除显式运动跟踪误差反馈仅使成功率从 85.9% 微降至 85.2%。在 Orchestrated Policy 中，Astra 以 15 步为审核窗口监督微调自 DROID 的世界动作模型 Cosmos3-Nano-Policy，共在 14.5% 的仿真步数中触发接管（经 Qwen3.5-35B-A3B 分类的 4,254 个连续干预块显示，64.4% 源于抓取失败，20.2% 源于错误目标或规划，11.4% 源于放置或操作失误），但最终整体成功率（66.5% / 79.1）与独立 Direct Policy EEF（66.3% / 76.7）接近，未能超越 Agentic 自主执行。
- 延迟与算力账单对物理闭环的硬约束：在 RoboLab-120 全量 120 项任务成功回合中，Direct Policy EEF 平均每次推理耗时 18.56 秒，Agentic Policy 为 13.37 秒，推理等待分别占全集总时长的 97.0% 与 97.8%（例如一段仅需约 5.2 秒物理执行的酸奶抓取任务，计入推理等待后总耗时扩至 3 分 57 秒）；Orchestrated Policy 下 Astra 单次决策平均 11.50 秒、Cosmos3 动作提案 2.74 秒，推理耗时占比仍高达 94.9%。作为参照，专业机器人策略在 H200 BF16 下的中位延迟处于毫秒级：π0.5 为 46.96 ms（占全集时长 4.6%），FLUX 3 Action 为 397.74 ms（16.1%），Cosmos3-Nano-Policy 为 713.76 ms（25.6%）。Token 经济性方面，Agentic Policy 因每步重复滚动大量历史上下文，单集成功平均消耗 30,923,298 tokens，按 2026 年 10 月 1 日 API 定价估算合 \$36.40/集（其中缓存输入 30,503,085 tokens 占 \$30.50、缓存写入 \$4.90），显著高于 Direct Policy 的均值 159,749 tokens（\$1.96/集）与 Orchestrated Policy 的 10,989,811 tokens（短上下文估算 \$17.72/集）。

### 横向对比

| 架构 / 系统 | 控制与工程机制 | 实测性能与商业指标 | 推理延迟 / 算力成本 | 核心运行边界与工程瓶颈 |
| --- | --- | --- | --- | --- |
| GPT-6 Astra Agentic Policy ([Astranomy](https://research.nvidia.com/labs/srl/projects/astranomy/)) | 持久化 Codex 会话 + 完整文本/视觉历史 + 绝对 EEF（1–5 步） | RoboLab-120 成功率 74.8%（Score 83.6），领先 Lakeside 23.8 个百分点 | 13.37 s/call（推理占总耗时 97.8%）；均值 30.92M tokens（\$36.40/集） | 仿真推理期暂停；抓取与放置收尾易停滞；长上下文费用难支撑高频实体部署 |
| GPT-6 Astra Direct Policy ([Astranomy](https://research.nvidia.com/labs/srl/projects/astranomy/)) | 无历史 API 直接预测 3–15 步绝对 EEF 动作块（保留最近 3 帧） | RoboLab-120 EEF 成功率 66.3%（Score 76.7）；JointPos 50.2%；B-spline 38.8% | 18.56 s/call（推理占总耗时 97.0%）；均值 160k tokens（\$1.96/集） | 缺少持久记忆，对提示词具体程度与相机/夹爪几何描述高度敏感 |
| GPT-6 Astra Orchestrated Policy ([Astranomy](https://research.nvidia.com/labs/srl/projects/astranomy/)) | Astra 审核 Cosmos3-Nano-Policy 的 15 步提案并在 14.5% 步数接管 | RoboLab-120 成功率 66.5%（Score 79.1） | Astra 11.50 s + Cosmos3 2.74 s（占总耗时 94.9%）；短上下文估算 \$17.72/集 | 跨模态编排介入频率与收益未明显拉开与 Direct Policy 的差距 |
| 专用 VLA / WAM 基线：π0.5 / Cosmos3-Nano-Policy / FLUX 3 Action ([Astranomy](https://research.nvidia.com/labs/srl/projects/astranomy/)) | 训练期固化动作接口的端到端视觉-语言-动作或世界动作模型 | RoboLab-120 成功率分别为 28.0%、36.8%、42.9% | 中位延迟 46.96 ms / 713.76 ms / 397.74 ms（耗时占比 4.6%–25.6%） | 具备毫秒级端侧实时控制潜力，但零样本泛化与复杂语义理解明显弱于通用大模型 |
| Momenta R6 + Momenta Mainline ([招股章程](https://www.hkexnews.hk/listedco/listconews/sehk/2026/0629/2026062900057.pdf)) | 车端量产飞轮（68 万+车回传）+ R6 强化学习 + Adaptor/Framework/Box 适配解耦 | 2025 营收 RMB2,412.5M，毛利率 71.6%，170 定点 / 68 SOP，独立城区 NOA 份额 64.5% | 2025 年研发基础设施与云成本 RMB664.8M，算法迭代周期 1–2 天 | 主线适配工具链与商业交付强绑定汽车电子电气架构；向非标具身本体迁移尚无披露实证 |

### 核心观点

- ==观点==：本工作台推断，通用多模态大模型在物理操作上的零样本语义与规划能力已经跨过可用门槛，但距离直接取代 Momenta 类具备工程适配工具链与量产数据飞轮的垂直交付体系仍存在两道硬物理鸿沟——一道是 13.37–18.56 秒的云端推理延迟与 \$36.40/集的 Token 账单难以匹配现实世界 15 Hz 及更高频的连续闭环控制，另一道是现实硬件碎片化所需的标定、安全冗余（ASIL D）与跨本体接口对齐无法由云端文本历史替代；具身智能与自动驾驶大概率沿「通用大模型负责长程语义与异常纠偏 + 轻量专用策略与标准化 Mainline 工具链承接毫秒级端侧执行与产线标定」的分层结构收敛，而 Momenta 在非车端具身场景的真实复用率仍待其上市后披露实际客户交付与交叉硬件协议予以验证。

---

## 原文摘录与一手信源存证

> 真的很难从短中长期说服彼此 buy in自己的推演逻辑，但这些 battle 讨论肯定是非常有意义的。
> — 原文摘录，PDF p.1；证据 `digest-material-6b9138cf3ae13366f1bee01c5eabf19bdce2b27ac07abbab117885819a09b7a0-excerpt-1@1`

> 这几天我们又刷到一篇外网博客，作者说跟 50 位机器人一线的朋友聊完，他们的结论是Astra 本身就是机器人的GPT- 3 时刻，说自动驾驶或许也会被大模型吃掉等等。
> — 原文摘录，PDF p.1；证据 `digest-material-6b9138cf3ae13366f1bee01c5eabf19bdce2b27ac07abbab117885819a09b7a0-excerpt-2@1`

> System 2 大概率是大模型公司的囊中之物；System 0 或许会是本体公司的附属品；那做大脑的这些公司大概率就得卷 System 1，围绕着部署和落地方面的需求来训练模型。
> — 原文摘录，PDF p.2；证据 `digest-material-6b9138cf3ae13366f1bee01c5eabf19bdce2b27ac07abbab117885819a09b7a0-excerpt-3@1`

一手材料：

- MOMENTA GLOBAL LIMITED 全球发售招股章程 · 香港交易所披露易 · [原站](https://www.hkexnews.hk/listedco/listconews/sehk/2026/0629/2026062900057.pdf) · [主体档案：Momenta](../entities/companies/Momenta.md) · [NotebookLM](https://notebook.google.com/notebook/33f0076b-fc09-42cc-9cd9-fecfb847ce1c) · [Drive](https://drive.google.com/file/d/1sKan5WwWArn_fUdxyais9rFgrpPCXIcU/view?usp=drivesdk)
  材料版本 `digest-material-f66dff96b9e2be19e09f014b2b4784a1f30209eeb6b26a6f7a1d593cd7151a1f@2`；获取方式 `http_pdf`。
  > \* The vehicle displayed is merely an illustration, instead of a real-world vehicle or a product of our Company. Our Company is principally engaged in providing OEMs with driving automation software solutions. — PDF p.1
  > If you are in any doubt about any of the contents in this prospectus, you should obtain independent professional advice. — PDF p.2
- Astranomy: An empirical study of GPT-6 Astra as a native robot policy (NVIDIA SRL / CoRL 2026 LBR) · NVIDIA Seattle Robotics Lab · [原站](https://research.nvidia.com/labs/srl/projects/astranomy/) · [主体档案：OpenAI](../entities/companies/OpenAI.md) / [主体档案：NVIDIA Seattle Robotics Lab](../entities/labs/NVIDIA%20Seattle%20Robotics%20Lab.md) · [本地原件](../../../raw/6bb218204f03bfb47814c399be514b25959a01eebba4ccb869945cc397854ab1)
  材料版本 `digest-material-6bb218204f03bfb47814c399be514b25959a01eebba4ccb869945cc397854ab1@1`；获取方式 `web_fetch_full_text`。
  > Overview 1. Introduction 2. Study Design 2.1. Policy Configurations 2.2. Inference-time ablations 3. Results 3.1. What information and action choices affect Astra's behavior? 3.1.1. — 原文提取
  > Key takeaways A general-purpose model has the capability of operating as a native robot policy for general-purpose pick-and-place. — 原文提取

归属与范围：保留归档Momenta港交所法定全球发售招股章程PDF原件（6880.HK），逐项核对2023-2025年技术开发服务与许可服务收入、营业成本平缓带来的毛利率跃升（17.5%-\>71.6%）、研发与云/训练开支（6.65亿）及Momenta Adaptor 80%-90%主线复现率；本轮新增抓取NVIDIA Seattle Robotics Lab的Astranomy项目全文，实证核对GPT-6 Astra 18.56秒延迟与36.40美元/episode成本及其“推理期间仿真暂停”实验前提；同时纠偏文章所谓“10月底Momenta发自研芯片”实为兄弟独立芯片企业新芯航途（XHEART）发布X7 Ultra协同Momenta R7 Ultra，招股书外芯片股权边界与具身Adaptor推演仍保留缺口。

来源缺口：

- `pending_verification`：文章将Momenta在汽车电子电气架构下实现的Adaptor 80%-90%主线适配自动化率外推至非标具身集成商的复用率假设，以及Momenta 2026年7月港股上市后700亿港元以上市值与10月29日XHEART X7 Ultra/R7 Ultra生态协同成效，属推演假设与上市后媒体口径，未在2026-06-29招股章程中覆盖。
- `not_disclosed`：Momenta与孵化关联芯片公司新芯航途（XHEART）之间的交叉持股比例、知识产权切分及车规级SoC量产采购条款，以及具体单一OEM车型的单车许可阶梯降价条款，未在港交所招股章程中披露。

[返回赛道总览](../赛道总览.md#digest-6b9138cf3ae13366) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
