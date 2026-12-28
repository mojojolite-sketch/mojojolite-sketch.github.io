---
title: "Litchi World：将 Coding Agent 下沉至物理求解器的多尺度仿真平台"
type: blog_digest
sector: "具身智能"
source: "Litchi AI 白皮书"
published_at: "2026-12-24"
raw_sha256: "a73e51d5b55f5e80c026ba1d1e74f045f785dc5a8efdad263804445fffa9fee3"
material_version: "digest-material-a73e51d5b55f5e80c026ba1d1e74f045f785dc5a8efdad263804445fffa9fee3@1"
origin_url: "https://www.litchibot.com/blogs/litchiworld.pdf"
trigger_source: "具身智能之心"
trigger_url: "https://mp.weixin.qq.com/s/GxfHc2q23EMU1t3AXxwJbA"
trigger_title: "物理仿真最近大火！Agent 开始自己改写物理求解器后，这件事儿终于有了“复利”"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "仿真与评测基准"
topic_confidence: 0.9446
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "other"
---

<a id="digest-a73e51d5b55f5e80"></a>
# Litchi World：将 Coding Agent 下沉至物理求解器的多尺度仿真平台

2026-12-24 · Litchi AI 白皮书 · 有来源缺口

[本地原件归档](../../../raw/a73e51d5b55f5e80c026ba1d1e74f045f785dc5a8efdad263804445fffa9fee3) · 固定材料版本 `digest-material-a73e51d5b55f5e80c026ba1d1e74f045f785dc5a8efdad263804445fffa9fee3@1` · [一手原站](https://www.litchibot.com/blogs/litchiworld.pdf) · [触发线索（具身智能之心）](https://mp.weixin.qq.com/s/GxfHc2q23EMU1t3AXxwJbA)

## 观点

- 观点：==Litchi 将 Coding Agent 下沉至物理求解器代码层==，以人类感官反馈补充本构模型，初步验证跨任务机制复用。
- 定义：面向 Physical AI 的多尺度 Agentic 仿真平台，在 ==LitchiCore== 上运行 Pangea、Agora 与 Forge 三层模拟器。
- 背景与归属：Litchi AI（厘清智能）2026 年 12 月发布首版白皮书，定位为开源多尺度仿真底座。

<!-- primary-visual-gallery:begin -->
![原论文 p.2 · Figure 1. One map for three simulators. A schematic on log‐ arithmic axes. Each regio…](assets/auto_pdf_a73e51d5_fig1.webp)
![原论文 p.3 · Figure 2. Four generations of simulation for embodied AI. Each era changed what a sim…](assets/auto_pdf_a73e51d5_fig2.webp)
![原论文 p.4 · Figure 3. Human feedback and real‐world tests grow what the agent has mastered. Left…](assets/auto_pdf_a73e51d5_fig3.webp)
![原论文 p.5 · Figure 4. The Litchi architecture. Left: three simulators share one contract (Eq. (1)…](assets/auto_pdf_a73e51d5_fig4.webp)
![原论文 p.7 · Figure 5. Litchi starts from real tasks. Ten tasks from our capture pipeline, each sh…](assets/auto_pdf_a73e51d5_fig5.webp)
![原论文 p.8 · Figure 6. From real‐world tasks to reusable physical mechanisms. Top. For each task…](assets/auto_pdf_a73e51d5_fig6.webp)
![原论文 p.9 · Figure 7. Dexterous manipulation in Litchi‐Forge. Twenty‐four dexterous tasks simulat…](assets/auto_pdf_a73e51d5_fig7.webp)
![原论文 p.10 · Figure 8. Mobile manipulation in Litchi‐Agora. (a) Storyboard frames show 15 tasks a…](assets/auto_pdf_a73e51d5_fig8.webp)
![原论文 p.11 · Figure 9. Litchi‐Pangea: city‐scale worlds. (a) One continuous route through lower M…](assets/auto_pdf_a73e51d5_fig9.webp)
![原论文 p.12 · Figure 10. Scaling Litchi together. Center: the goal (The Litchi Run), expanding acr…](assets/auto_pdf_a73e51d5_fig10.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照

具身仿真经历四代演进，分界线在于仿真器角色与构建主体。过往方案在固定引擎上改奖励或编场景，面对非标接触与跨尺度任务仍受限于出厂算子。

| 代际 | 代表平台 | 构建者 | 算力与迁移载体 | 开放瓶颈 |
| --- | --- | --- | --- | --- |
| Gen I（2000–2016） | ODE、Gazebo、MuJoCo、PyBullet、DART、Drake | 专家手写 | 在线优化；降阶模型 | 场景小、难缩放 |
| Gen II（2017–2023） | Isaac Gym、Isaac Lab、Habitat、AI2-THOR、BEHAVIOR-1K、SAPIEN | 工程师与扫描资产 | 并行 RL；域随机化策略 | 物理固定，难兼顾大场景与精接触 |
| Gen III（2022–2025） | Infinigen、RialTo、RoboGen、Holodeck、Cosmos、ASAP | 实测重建与生成 | 离线 RL 加真机修正 | 画面逼真，物理少可验证 |
| Gen IV（2026 起） | Eureka、ENPIRE、SimEX、Cléo、Newton 1.0、Litchi | Coding Agent 加实测 | 开发期推理摊销；策略与求解器 | 求解器封顶与单尺度局限 |

现有 Agentic 方案多停留在内容外围（如 DrEureka 写奖励、RFW-A 将铰接资产成本压至约 \$0.05/件并生成逾 40 万件），底层仍面临两道约束：

- 物理求解器封顶 → 代码与像素推不出各向异性撕裂、滑移摩擦或应变率硬化 → ==缺失机制依赖人在回路的触觉与观测反馈==。
- 尺度与精度割裂 → 有限算力难以同时解析城市范围与亚毫米接触 → ==单一分辨率无法兼顾宏观漫游与精细操作==。

## LitchiCore 可复用机制、多尺度与实测边界

### 底座 LitchiCore 与人在回路校准

LitchiCore 基于 NVIDIA Warp 构建并兼容 Linux Foundation 开源项目 Newton，含三部分：

- LitchiSim：按 Eulerian 场（力、热、压强、磁、光）与 Lagrangian 物质（软固体、刚体、颗粒、薄膜、杆纤维、流体）组织矩阵；剥荔枝与拆信封共用薄壳撕裂，拉面与冰淇淋共用软固体屈服。
- LitchiMimic：向量化训练环境，与真机共用统一任务契约与观测/指令接口，支持无模型与基于模型 RL。
- LitchiHarness：版本化记录建景、对齐、训练、评测与导出，并将人类反馈绑定至对应代码修订。

中环校准采用物理版 RLHF：专家经评分标准、口头纠偏与示教指出缺失机制，Agent 撰写新本构代码并用加权最小二乘对齐实测读数。

- 防作弊锁定：既往 123 轮实验显示 Agent 可优化评测器误差 → Litchi 锁定人类反馈、实测残差与留出真机测试三项只读基准。
- 双层验收：决策级人工验收（确认接触与撕裂符合示教）→ 控制级真机测试（检验力控、滑移阈值与时序）。==全部组件已过人工验收，真机测试尚覆盖首批任务。==

### 三层多尺度模拟器与统一本体

按交互尺度、时间步长与控制频率（对标 System 2/1/0 分层），三层模拟器在重叠区交接物体：

| 层级 | 空间/时间尺度 | 频率与类比 | 物理分配与任务 |
| --- | --- | --- | --- |
| Litchi-Pangea | 米–千米；分–时 | 数 Hz（S2 慢推理） | Blender 组装轻物理（碰撞、门梯）；8 城（含曼哈顿 169.5 m 路线） |
| Litchi-Agora | 厘米–数十米；秒–分 | 120–200 Hz（S1 视动） | 商场/医院/机场等 15 项移动操作；远景、碰撞体、精细资产三层建模 |
| Litchi-Forge | 亚毫米–臂展；亚毫秒 | 约 1 kHz（S0 力控） | 24 项灵巧任务分 6 接触族（形变、夹挤、撬扣、按压、拧转、滑动） |

统一任务契约解耦本体，已接入 Wuji、Sharpa、Tianji、AgiBot G2/A3、RoboParty RP1 Pro 与 Unitree G1/H2；对比 Genesis 等静态通用引擎，Litchi 走 Agent 扩写机制库加逐步开源路线。

### 复利曲线、真机初测与未解边界

- 跨任务复用：75 项任务（约半数研究员提出、半数 Agent 取自网络视频）中 44 项完全复用旧库，31 项新增求解器。三批各 25 项的新增占比从 ==68%（17/25）降至 32%（8/25），再降至 24%（6/25）==。
- 高频组件与提速：内聚损伤（8 项）、Hagen–Poiseuille 管流（6 项）、纤维网络力（5 项），热扩散/薄膜阻力/膜模型/Timoshenko 梁各 3 项；有库辅助下 7 项相关任务提速 5.2%。
- 首批零样本 Sim2Real：留出真机试验中，手内旋柠檬 30 秒 30/30，削黄瓜皮 19/20，药盒条码扫描 8/10。
- 开源与边界：计划依次开源 Core、Forge、Agora 与 Pangea，共建共享真机测试床。==白皮书未披露开源时间表、端到端跨尺度连续任务成功率、校准工时及算力成本==。

---

## 原文摘录与一手信源存证

> 这几天，Physical AI 圈里关于“先仿真、后真机”的讨论明显升温，Real2Sim2Real 成了技术群里绕不开的词。
> — 原文摘录，文字段落 1；证据 `digest-material-a73e51d5b55f5e80c026ba1d1e74f045f785dc5a8efdad263804445fffa9fee3-excerpt-1@1`

> OpenAI 的 GPT-Ada 练钢琴时，每两遍真实演奏之间，会先退回仿真里试不同的手部动作，不到 20 分钟就把漏弹的 12 个音符全部补对。
> — 原文摘录，文字段落 2；证据 `digest-material-a73e51d5b55f5e80c026ba1d1e74f045f785dc5a8efdad263804445fffa9fee3-excerpt-2@1`

一手材料：

- Litchi: A Multiscale Agentic Simulator for Physical AI (White Paper v1) · Litchi AI · [原站](https://www.litchibot.com/blogs/litchiworld.pdf) · [主体档案：Litchi AI（厘清智能）](../entities/companies/Litchi%20AI%EF%BC%88%E5%8E%98%E6%B8%85%E6%99%BA%E8%83%BD%EF%BC%89.md) · [本地原件](../../../raw/fbb9e307fa8f5ba6b7815d04d96638f1ee8ca07ff9f6a81a8714821891e198a6)
  材料版本 `digest-material-fbb9e307fa8f5ba6b7815d04d96638f1ee8ca07ff9f6a81a8714821891e198a6@1`；获取方式 `http_pdf`。
  > Abstract Simulation is to physical AI what a coding environment is to software agents: the place where ideas are run, checked, and improved. — PDF p.1
  > In 2026, with the development of foundation models such as GPT-6 Astra, simulation builders also started to change. — PDF p.1

归属与范围：已下载并通读 Litchi AI 白皮书全文（14 页，约 7.4 万字符），同步核验官网 https://www.litchibot.com/ 与官方 X/LinkedIn 入口；白皮书未披露开源时间表、端到端连续跨尺度任务量化指标及大规模真机测试样本。

来源缺口：

- `not_disclosed`：开源时间表与仓库地址：白皮书仅披露按 Core、Forge、Agora、Pangea 顺序分批开源的规划，未给出具体发布日期或公开代码仓库链接。
- `unavailable`：大规模控制级真机测试与成本：首批零样本 Sim2Real 测试仅覆盖 3 项接触密集型任务（样本量 30/20/10 次），未公布跨场景连续任务成功率及算力、人工校准耗时账本。

[返回赛道总览](../赛道总览.md#digest-a73e51d5b55f5e80) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
