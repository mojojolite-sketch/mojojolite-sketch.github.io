# Laurent Itti

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：USC 计算机科学教授，NEI R61EY037527 / NSF 2318101 项目负责人。
- 关联账号与官方入口：
  - arXiv Author Index（Laurent Itti）：[作者索引](https://arxiv.org/search/?searchtype=author&query=Itti%2C+Laurent) · 登记对象 `digest-publisher-af734c5f12b82c90d3464e40` — USC 计算机科学教授，NEI R61EY037527 / NSF 2318101 项目负责人。

<!-- curated-profile:begin -->
## 背景与核心定位
- 机构归属：[University of Southern California](../labs/University%20of%20Southern%20California.md)（南加州大学）Viterbi 工程学院计算机科学、心理学与神经科学教授，iLab 负责人。
- 研究成果：长期深耕视觉注意机制、计算神经科学、辅助视觉导航与具身智能规划（主持 NEI R61EY037527 与 NSF 2318101 资助项目）；2026 年指导团队在 AISTATS 2026 发表 Three-Step Nav（arXiv:2604.26946v2），并与 [Yunhao Ge](../people/Yunhao%20Ge.md) 等合作推进多模态大模型零样本连续环境导航。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [University of Southern California](../labs/University%20of%20Southern%20California.md) · 任职 / 隶属 · Professor & Senior Author（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Three-Step Nav: A Hierarchical Global-Local Planner for Zero-Shot Vision-and-Language Navigation](../../blogs/Three-Step%20Nav_%20A%20Hierarchical%20Global-Local%20Planner%20for%20Zero-Shot%20Vision-and-Language%20Navigation.md)

2026-04-29 · 来源：arXiv:2604.26946v2 (AISTATS 2026) · USC & NVIDIA Research · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Three-Step%20Nav_%20A%20Hierarchical%20Global-Local%20Planner%20for%20Zero-Shot%20Vision-and-Language%20Navigation.md) · [微信原件](../../../../raw/798da790a73787a9e148c697bad59d7bf0fa737ee2e17645eb3a93ec80e44d99) · 固定版本 `digest-material-798da790a73787a9e148c697bad59d7bf0fa737ee2e17645eb3a93ec80e44d99@1`

> Abstract:Breakthrough progress in vision-based navigation through unknown environments has been achieved by using multimodal large language models (MLLMs).

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.

关联一手材料：

- Three-Step Nav: A Hierarchical Global-Local Planner for Zero-Shot Vision-and-Language Navigation (Full Paper HTML)（University of Southern California）· [原站](https://arxiv.org/html/2604.26946v2) · [本地原件](../../../../raw/5d779032d69ce8474539e2bc7ab988bee69ebbcec1681b8f4b1e3a1cf4ede79c) · 版本 `digest-material-5d779032d69ce8474539e2bc7ab988bee69ebbcec1681b8f4b1e3a1cf4ede79c@1`
  > (a) Prior LLM-core planners rely only on the current RGB-D view and textual action history, often misjudging progress and getting distracted by irrelevant objects. — 原文提取


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：实验仅在 Habitat / Matterport3D 静态仿真环境运行，且仅截取 R2R-CE val-unseen 100 回合与 RxR-CE 英文 val-unseen 随机 100 回合子集（非全量验证集），未开展任何实体机器人真机测试或动态障碍物测试；此外 R2R-CE 上 OSR（39%）显著低于基线 SmartWay（51%）与 CA-Nav（48%），RxR-CE 上 SR（22.0%）略低于 AO-Planner（22.4%）。 [线索](https://arxiv.org/html/2604.26946v2)（关联：[《Three-Step Nav: A Hierarchical Global-Local Planner for Zero-Shot Vision-and-Language Navigation》](../../blogs/Three-Step%20Nav_%20A%20Hierarchical%20Global-Local%20Planner%20for%20Zero-Shot%20Vision-and-Language%20Navigation.md)）
- `not_disclosed`：论文与开源仓库未披露 GPT-5（gpt-5-2025-08-07）单回合平均 API 耗时、Token 消耗与回溯（backtrack / look-around）触发频次分布；虽 README 列出 Ollama 本地开源模型接入（如 qwen3-vl:32b、llama3.2-vision:90b），但全文未提供任何开源/端侧小模型的定量评测成绩。 [线索](https://github.com/ZoeyZheng0/ThreeStepNav)（关联：[《Three-Step Nav: A Hierarchical Global-Local Planner for Zero-Shot Vision-and-Language Navigation》](../../blogs/Three-Step%20Nav_%20A%20Hierarchical%20Global-Local%20Planner%20for%20Zero-Shot%20Vision-and-Language%20Navigation.md)）

- [《Three-Step Nav: A Hierarchical Global-Local Planner for Zero-Shot Vision-and-Language Navigation》](../../blogs/Three-Step%20Nav_%20A%20Hierarchical%20Global-Local%20Planner%20for%20Zero-Shot%20Vision-and-Language%20Navigation.md)：已抓取 arXiv:2604.26946v2 HTML 全文（47,984 字符）及开源仓库 github.com/ZoeyZheng0/ThreeStepNav（AISTATS 2026, PMLR Vol. 300, pp. 4645–4653）。论文由南加州大学 Wanrong Zheng、Laurent Itti 与时任 NVIDIA Research 的 Yunhao Ge（现已离任任 Dream Labs 联合创始人兼 CTO）合作发表，在 Open-Nav VLN-CE 航点预测管线上构建免微调三阶段循环（Look Forward 分解指令与地标、Look Now 对齐当前全景候选项与子目标并估计距离、Look Backward 回放已访航点触发 continue/stay/backtrack/look-around 自纠）。基于 GPT-5 在 R2R-CE val-unseen（100 采样回合）取得 SR 34%、SPL 29.12%、NE 5.87m、nDTW 57.70（较强零样本基线 SmartWay 提升 5 pct SR / 6.66 pct SPL，较 Open-Nav 降 12.4% NE）；在 RxR-CE（100 回合）取得 SR 22.0%、SPL 16.1%、nDTW 45.7、NE 9.21。局限在于全为 Habitat 静态仿真 100 回合子集、依赖闭源 GPT-5 API（切 GPT-4o 降 6 pct SR）且未披露单回合延迟与 Token 成本。
