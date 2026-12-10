# ZoeyZheng0

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：对应学者实体 Wanrong Zheng。
- 关联账号与官方入口：
  - GitHub（ZoeyZheng0 (GitHub)）：[账号主页](https://github.com/ZoeyZheng0) · 登记对象 `digest-publisher-cfdfeee8882dabe5f6ed6dd1` — 对应学者实体 Wanrong Zheng。

<!-- curated-profile:begin -->
## 背景与核心定位
- 身份与入口：南加州大学博士研究员 [Wanrong Zheng](../people/Wanrong%20Zheng.md) 的官方 GitHub 代码发布账号（github.com/ZoeyZheng0）。
- 开源维护：托管 AISTATS 2026 论文 Three-Step Nav 的官方 MIT 开源仓库（ZoeyZheng0/ThreeStepNav，兼容 Open-Nav VLN-CE 航点预测管线与 OpenAI GPT-5/4o 及 Ollama 本地多模态推理接口）。
<!-- curated-profile:end -->

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Three-Step Nav: A Hierarchical Global-Local Planner for Zero-Shot Vision-and-Language Navigation](../../blogs/Three-Step%20Nav_%20A%20Hierarchical%20Global-Local%20Planner%20for%20Zero-Shot%20Vision-and-Language%20Navigation.md)

2026-04-29 · 来源：arXiv:2604.26946v2 (AISTATS 2026) · USC & NVIDIA Research · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Three-Step%20Nav_%20A%20Hierarchical%20Global-Local%20Planner%20for%20Zero-Shot%20Vision-and-Language%20Navigation.md) · [微信原件](../../../../raw/798da790a73787a9e148c697bad59d7bf0fa737ee2e17645eb3a93ec80e44d99) · 固定版本 `digest-material-798da790a73787a9e148c697bad59d7bf0fa737ee2e17645eb3a93ec80e44d99@1`

> Abstract:Breakthrough progress in vision-based navigation through unknown environments has been achieved by using multimodal large language models (MLLMs).

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.

关联一手材料：

- ZoeyZheng0/ThreeStepNav Official GitHub Repository（ZoeyZheng0）· [原站](https://github.com/ZoeyZheng0/ThreeStepNav) · [本地原件](../../../../raw/a45ff8f0ad08106334162cab7520ef163f8268bedabf9f3f8ddefb2b8bcc31e2) · 版本 `digest-material-a45ff8f0ad08106334162cab7520ef163f8268bedabf9f3f8ddefb2b8bcc31e2@1`
  > Zero-shot Vision-and-Language Navigation (VLN) agents powered by multimodal large language models still tend to drift off course, halt prematurely, and achieve low overall success rates. — 原文提取


## 2. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：实验仅在 Habitat / Matterport3D 静态仿真环境运行，且仅截取 R2R-CE val-unseen 100 回合与 RxR-CE 英文 val-unseen 随机 100 回合子集（非全量验证集），未开展任何实体机器人真机测试或动态障碍物测试；此外 R2R-CE 上 OSR（39%）显著低于基线 SmartWay（51%）与 CA-Nav（48%），RxR-CE 上 SR（22.0%）略低于 AO-Planner（22.4%）。 [线索](https://arxiv.org/html/2604.26946v2)（关联：[《Three-Step Nav: A Hierarchical Global-Local Planner for Zero-Shot Vision-and-Language Navigation》](../../blogs/Three-Step%20Nav_%20A%20Hierarchical%20Global-Local%20Planner%20for%20Zero-Shot%20Vision-and-Language%20Navigation.md)）
- `not_disclosed`：论文与开源仓库未披露 GPT-5（gpt-5-2025-08-07）单回合平均 API 耗时、Token 消耗与回溯（backtrack / look-around）触发频次分布；虽 README 列出 Ollama 本地开源模型接入（如 qwen3-vl:32b、llama3.2-vision:90b），但全文未提供任何开源/端侧小模型的定量评测成绩。 [线索](https://github.com/ZoeyZheng0/ThreeStepNav)（关联：[《Three-Step Nav: A Hierarchical Global-Local Planner for Zero-Shot Vision-and-Language Navigation》](../../blogs/Three-Step%20Nav_%20A%20Hierarchical%20Global-Local%20Planner%20for%20Zero-Shot%20Vision-and-Language%20Navigation.md)）

- [《Three-Step Nav: A Hierarchical Global-Local Planner for Zero-Shot Vision-and-Language Navigation》](../../blogs/Three-Step%20Nav_%20A%20Hierarchical%20Global-Local%20Planner%20for%20Zero-Shot%20Vision-and-Language%20Navigation.md)：已抓取 arXiv:2604.26946v2 HTML 全文（47,984 字符）及开源仓库 github.com/ZoeyZheng0/ThreeStepNav（AISTATS 2026, PMLR Vol. 300, pp. 4645–4653）。论文由南加州大学 Wanrong Zheng、Laurent Itti 与时任 NVIDIA Research 的 Yunhao Ge（现已离任任 Dream Labs 联合创始人兼 CTO）合作发表，在 Open-Nav VLN-CE 航点预测管线上构建免微调三阶段循环（Look Forward 分解指令与地标、Look Now 对齐当前全景候选项与子目标并估计距离、Look Backward 回放已访航点触发 continue/stay/backtrack/look-around 自纠）。基于 GPT-5 在 R2R-CE val-unseen（100 采样回合）取得 SR 34%、SPL 29.12%、NE 5.87m、nDTW 57.70（较强零样本基线 SmartWay 提升 5 pct SR / 6.66 pct SPL，较 Open-Nav 降 12.4% NE）；在 RxR-CE（100 回合）取得 SR 22.0%、SPL 16.1%、nDTW 45.7、NE 9.21。局限在于全为 Habitat 静态仿真 100 回合子集、依赖闭源 GPT-5 API（切 GPT-4o 降 6 pct SR）且未披露单回合延迟与 Token 成本。
