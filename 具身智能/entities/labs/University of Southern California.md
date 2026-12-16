# University of Southern California

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏛️ 实验室、高校与机构平台 (Labs & Institutions)
- 定位与说明：USC Viterbi / iLab 团队主导该 AISTATS 2026 论文。
- 关联账号与官方入口：
  - Official University Site（University of Southern California）：[机构／作者主页](https://www.usc.edu/) · 登记对象 `digest-publisher-53cf0e0d6efd71ed2e35ff1f` — USC Viterbi / iLab 团队主导该 AISTATS 2026 论文。

<!-- curated-profile:begin -->
## 背景与核心定位
- 机构概况：南加州大学（University of Southern California, USC）Viterbi 工程学院在机器人学习、具身导航与多模态交互方向拥有活跃研究集群。
- 近期关联：通过研究成员 Yusen Luo 参与 HeadLight（arXiv:2611.33963）世界动作模型稀疏微调及跨架构评测研究。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- ← Yue Wang · 任职 / 隶属（rule_verified/verified）
- ← [Wanrong Zheng](../people/Wanrong%20Zheng.md) · 任职 / 隶属 · First Author (Three-Step Nav)（rule_verified/verified）
- ← [Laurent Itti](../people/Laurent%20Itti.md) · 任职 / 隶属 · Professor & Senior Author（rule_verified/verified）
- ← [Yipeng Gao](../people/Yipeng%20Gao.md) · 任职 / 隶属 · Co-First Author (RoboCodeVerse)（rule_verified/verified）
- ← [Zeqing Wang](../people/Zeqing%20Wang.md) · 任职 / 隶属 · Co-Author (RoboCodeVerse)（rule_verified/verified）
- ← [Xinlei Yu](../people/Xinlei%20Yu.md) · 任职 / 隶属 · Co-First Author (RoboCodeVerse)（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Targeted Adaptation of World-Action Models via Interaction and Motion Heads](../../blogs/Targeted%20Adaptation%20of%20World-Action%20Models%20via%20Interaction%20and%20Motion%20Heads.md)

2026-11-25 · 来源：UC Berkeley BAIR · U of T · USC · MIT (arXiv:2611.33963v1) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Targeted%20Adaptation%20of%20World-Action%20Models%20via%20Interaction%20and%20Motion%20Heads.md) · [微信原件](../../../../raw/ff7d622f4791bab56341b057f6df31219081ab486834151f67646ca77ba4db42) · 固定版本 `digest-material-ff7d622f4791bab56341b057f6df31219081ab486834151f67646ca77ba4db42@1`

> Abstract:World-Action Models (WAMs) are a promising new paradigm of robot manipulation policies that jointly generate future video and actions.

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.

关联一手材料：

- Targeted Adaptation of World-Action Models via Interaction and Motion Heads (arXiv PDF Full Text)（UC Berkeley BAIR · U of T · USC · MIT）· [原站](https://arxiv.org/pdf/2611.33963v1) · [本地原件](../../../../raw/73c4efcc1b2fa25bb4bbe9363d4f0a6f4d5425bc16aa18d8e19400882171e208) · 版本 `digest-material-73c4efcc1b2fa25bb4bbe9363d4f0a6f4d5425bc16aa18d8e19400882171e208@1`
  > World-Action Models (WAMs) are a promising new paradigm of robot manipulation policies that jointly generate future video and actions. — 原文提取

### [Three-Step Nav: A Hierarchical Global-Local Planner for Zero-Shot Vision-and-Language Navigation](../../blogs/Three-Step%20Nav_%20A%20Hierarchical%20Global-Local%20Planner%20for%20Zero-Shot%20Vision-and-Language%20Navigation.md)

2026-04-29 · 来源：arXiv:2604.26946v2 (AISTATS 2026) · USC & NVIDIA Research · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Three-Step%20Nav_%20A%20Hierarchical%20Global-Local%20Planner%20for%20Zero-Shot%20Vision-and-Language%20Navigation.md) · [微信原件](../../../../raw/798da790a73787a9e148c697bad59d7bf0fa737ee2e17645eb3a93ec80e44d99) · 固定版本 `digest-material-798da790a73787a9e148c697bad59d7bf0fa737ee2e17645eb3a93ec80e44d99@1`

> Abstract:Breakthrough progress in vision-based navigation through unknown environments has been achieved by using multimodal large language models (MLLMs).

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.

关联一手材料：

- Three-Step Nav: A Hierarchical Global-Local Planner for Zero-Shot Vision-and-Language Navigation (Full Paper HTML)（University of Southern California）· [原站](https://arxiv.org/html/2604.26946v2) · [本地原件](../../../../raw/5d779032d69ce8474539e2bc7ab988bee69ebbcec1681b8f4b1e3a1cf4ede79c) · 版本 `digest-material-5d779032d69ce8474539e2bc7ab988bee69ebbcec1681b8f4b1e3a1cf4ede79c@1`
  > (a) Prior LLM-core planners rely only on the current RGB-D view and textual action history, often misjudging progress and getting distracted by irrelevant objects. — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：初始筛选 Next-Interaction Heads 需依赖标注了下一交互目标的数据集，而 Motion Heads 的光流相似度评分依赖当前帧指向前一帧的显式跨帧注意力矩阵，在无显式跨帧像素预测的新型 WAM 架构上的适用性尚未验证；此外真机测试仅限单臂 Franka 桌面短程重组，尚未覆盖移动操作与多手接触。 [线索](https://arxiv.org/pdf/2611.33963v1)（关联：[《Targeted Adaptation of World-Action Models via Interaction and Motion Heads》](../../blogs/Targeted%20Adaptation%20of%20World-Action%20Models%20via%20Interaction%20and%20Motion%20Heads.md)）
- `pending_verification`：实体关系入库跳过 (Ken Jiankun Zheng --affiliated\_with--\> BAIR (Berkeley AI Research))：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）（关联：[《Targeted Adaptation of World-Action Models via Interaction and Motion Heads》](../../blogs/Targeted%20Adaptation%20of%20World-Action%20Models%20via%20Interaction%20and%20Motion%20Heads.md)）
- `pending_verification`：实体关系入库跳过 (Jacky Li --affiliated\_with--\> University of Toronto)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）（关联：[《Targeted Adaptation of World-Action Models via Interaction and Motion Heads》](../../blogs/Targeted%20Adaptation%20of%20World-Action%20Models%20via%20Interaction%20and%20Motion%20Heads.md)）
- `pending_verification`：实体关系入库跳过 (Yusen Luo --affiliated\_with--\> University of Southern California)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）（关联：[《Targeted Adaptation of World-Action Models via Interaction and Motion Heads》](../../blogs/Targeted%20Adaptation%20of%20World-Action%20Models%20via%20Interaction%20and%20Motion%20Heads.md)）
- `pending_verification`：实体关系入库跳过 (Chancharik Mitra --affiliated\_with--\> MIT CSAIL)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）（关联：[《Targeted Adaptation of World-Action Models via Interaction and Motion Heads》](../../blogs/Targeted%20Adaptation%20of%20World-Action%20Models%20via%20Interaction%20and%20Motion%20Heads.md)）
- `not_disclosed`：实验仅在 Habitat / Matterport3D 静态仿真环境运行，且仅截取 R2R-CE val-unseen 100 回合与 RxR-CE 英文 val-unseen 随机 100 回合子集（非全量验证集），未开展任何实体机器人真机测试或动态障碍物测试；此外 R2R-CE 上 OSR（39%）显著低于基线 SmartWay（51%）与 CA-Nav（48%），RxR-CE 上 SR（22.0%）略低于 AO-Planner（22.4%）。 [线索](https://arxiv.org/html/2604.26946v2)（关联：[《Three-Step Nav: A Hierarchical Global-Local Planner for Zero-Shot Vision-and-Language Navigation》](../../blogs/Three-Step%20Nav_%20A%20Hierarchical%20Global-Local%20Planner%20for%20Zero-Shot%20Vision-and-Language%20Navigation.md)）
- `not_disclosed`：论文与开源仓库未披露 GPT-5（gpt-5-2025-08-07）单回合平均 API 耗时、Token 消耗与回溯（backtrack / look-around）触发频次分布；虽 README 列出 Ollama 本地开源模型接入（如 qwen3-vl:32b、llama3.2-vision:90b），但全文未提供任何开源/端侧小模型的定量评测成绩。 [线索](https://github.com/ZoeyZheng0/ThreeStepNav)（关联：[《Three-Step Nav: A Hierarchical Global-Local Planner for Zero-Shot Vision-and-Language Navigation》](../../blogs/Three-Step%20Nav_%20A%20Hierarchical%20Global-Local%20Planner%20for%20Zero-Shot%20Vision-and-Language%20Navigation.md)）

- [《Targeted Adaptation of World-Action Models via Interaction and Motion Heads》](../../blogs/Targeted%20Adaptation%20of%20World-Action%20Models%20via%20Interaction%20and%20Motion%20Heads.md)：已抓全 arXiv:2611.33963v1 HTML 全文（83,207 字符），核对 Next-Interaction Heads（K\_N=24）与 Motion Heads（K\_M=48）因果发现协议、推理消融（57.89% 暴跌至 0.94%/40.61%）、Zero-WAM/LingBot-VA RoboTwin（Table 1/2）及 7-DoF Franka 真机（Table 7/8，ZED 2i+ZED Mini）全部数据，并补齐全部 7 位作者及机构实体背景。
- [《Three-Step Nav: A Hierarchical Global-Local Planner for Zero-Shot Vision-and-Language Navigation》](../../blogs/Three-Step%20Nav_%20A%20Hierarchical%20Global-Local%20Planner%20for%20Zero-Shot%20Vision-and-Language%20Navigation.md)：已抓取 arXiv:2604.26946v2 HTML 全文（47,984 字符）及开源仓库 github.com/ZoeyZheng0/ThreeStepNav（AISTATS 2026, PMLR Vol. 300, pp. 4645–4653）。论文由南加州大学 Wanrong Zheng、Laurent Itti 与时任 NVIDIA Research 的 Yunhao Ge（现已离任任 Dream Labs 联合创始人兼 CTO）合作发表，在 Open-Nav VLN-CE 航点预测管线上构建免微调三阶段循环（Look Forward 分解指令与地标、Look Now 对齐当前全景候选项与子目标并估计距离、Look Backward 回放已访航点触发 continue/stay/backtrack/look-around 自纠）。基于 GPT-5 在 R2R-CE val-unseen（100 采样回合）取得 SR 34%、SPL 29.12%、NE 5.87m、nDTW 57.70（较强零样本基线 SmartWay 提升 5 pct SR / 6.66 pct SPL，较 Open-Nav 降 12.4% NE）；在 RxR-CE（100 回合）取得 SR 22.0%、SPL 16.1%、nDTW 45.7、NE 9.21。局限在于全为 Habitat 静态仿真 100 回合子集、依赖闭源 GPT-5 API（切 GPT-4o 降 6 pct SR）且未披露单回合延迟与 Token 成本。
