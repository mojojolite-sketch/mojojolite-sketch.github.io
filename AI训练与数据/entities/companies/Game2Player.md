# Game2Player

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 核心定位与说明：项目官网（关联 GitHub 代码仓库与 Hugging Face 模型集合）
- 关联账号与官方入口：
  - GitHub Pages（Game2Player）：[机构／作者主页](https://game2player.github.io/) · 登记对象 `digest-publisher-13bba3e2b8626a46b66ff745` — 项目官网（关联 GitHub 代码仓库与 Hugging Face 模型集合）

<!-- curated-profile:begin -->
## 背景与核心定位
- 主体性质与研发团队：面向视觉智能体的交互环境生成与轨迹采集研究框架，由 UIUC（Xirui Jiang、Yuxi Chen、Rui Yang、Tong Zhang、Huan Zhang）、UCSB（Feng Luo、Shiyu Chang）、Georgia Tech、Northwestern University 与 IBM 联合研发，官网位于 [game2player.github.io](https://game2player.github.io/)，论文发布于 [arXiv:2611.24154v1](https://arxiv.org/abs/2611.24154v1)（2026-11-18）。
- 核心产品与数据规模：通过 Builder 适配 7 类游戏引擎并暴露状态探针与玩家观测，联合 VLM Player 与 Python Coding Player 执行「环境—玩家协同开发」，累计建成 568 个网页游戏环境与 3,436 项任务、录制 15.7K 条轨迹（306.58 小时、1.56M 样本），并留出 50 款游戏组成 PlayerBench。微调模型 Game2Player-9B 在 PlayerBench 进度由 14.3% 升至 31.2%，代码策略边际录制成本压低至 \$0.13/小时。项目属学术联合开源研究，公开资料未披露独立商业主体或融资信息。
<!-- curated-profile:end -->

## 1. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：环境构建与数据录制依赖闭源前沿模型（GPT-6.1 Terra / GPT-6.1 Sol 作为 Builder 与主要 Player，Claude Haiku 5.5 贡献 72.53 小时 VLM 轨迹），开源仅发布 4B/9B SFT 策略权重，未验证开源模型独立承担 Builder 的可用率与稳定复现率。 [线索](https://arxiv.org/abs/2611.24154v1)（关联：[《Game2Player: Scaling Gameplay Experience for Visual Agents through Environment-Player Co-Development》](../../blogs/Game2Player_%20Scaling%20Gameplay%20Experience%20for%20Visual%20Agents%20through%20Environment-Player%20Co-Development.md)）
- `pending_verification`：VLM Player 采集与 PlayerBench / GameWorld 评测均在「每次决策暂停游戏时钟」设定下进行（100 步预算），未衡量实时无暂停下的时延退化；且微调仅在冻结视觉编码器的 Qwen3.5-4B/9B 上验证 Progress-weighted SFT，未包含基于自建 568 个环境的在线 RL 对照。 [线索](https://arxiv.org/abs/2611.24154v1)（关联：[《Game2Player: Scaling Gameplay Experience for Visual Agents through Environment-Player Co-Development》](../../blogs/Game2Player_%20Scaling%20Gameplay%20Experience%20for%20Visual%20Agents%20through%20Environment-Player%20Co-Development.md)）

- [《Game2Player: Scaling Gameplay Experience for Visual Agents through Environment-Player Co-Development》](../../blogs/Game2Player_%20Scaling%20Gameplay%20Experience%20for%20Visual%20Agents%20through%20Environment-Player%20Co-Development.md)：UIUC 与 UCSB 等机构在 arXiv:2611.24154v1 提出 Game2Player 框架：由 Builder 封装网页游戏并暴露状态探针（state probe）与玩家观测（player observation），联合 VLM Player 与实时运行 Python 策略的 Coding Player 进行「环境—玩家协同开发（Environment-Player Co-Development）」，把玩的过程同时转化为环境除错与轨迹采集。流水线共构建 568 个经验证网页游戏环境、3,436 个任务，录制 15.7K 条轨迹（306.58 小时、经分段过滤重采样得 1.56M 训练样本，其中 Coding Player 占 87.7%、VLM Player 占 12.3%），并留出 50 款游戏（287 任务）组成 PlayerBench。通过 Progress-weighted SFT（进度加权监督微调）训练 Qwen3.5-9B，Game2Player-9B 在 PlayerBench 的进度由 14.3% 提升至 31.2%（成功率 5.2% 升至 15.0%），在外部独立基准 GameWorld 上由 30.0% 提升至 53.1%（成功率 13.5% 升至 29.4%）。

## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Game2Player: Scaling Gameplay Experience for Visual Agents through Environment-Player Co-Development](../../blogs/Game2Player_%20Scaling%20Gameplay%20Experience%20for%20Visual%20Agents%20through%20Environment-Player%20Co-Development.md)

2026-11-18 · 来源：UIUC & UCSB (Tong Zhang / Huan Zhang Lab) · arXiv:2611.24154 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Game2Player_%20Scaling%20Gameplay%20Experience%20for%20Visual%20Agents%20through%20Environment-Player%20Co-Development.md) · [微信原件](../../../../raw/872cf1b4ef28f7aa17cffa10ccb1571174ade1178f693e2d515c44d136ad7c10) · 固定版本 `digest-material-872cf1b4ef28f7aa17cffa10ccb1571174ade1178f693e2d515c44d136ad7c10@1`

> Games are a rich testbed for visual agents, demanding perception, long-horizon planning, and precise control. However, collecting human gameplay is costly, and learning from gameplay videos requires inferring missing actions.

关联一手材料：

- Game2Player: Scaling Gameplay Experience for Visual Agents through Environment-Player Co-Development（Tong Zhang）· [原站](https://arxiv.org/abs/2611.24154v1) · [本地原件](../../../../raw/872cf1b4ef28f7aa17cffa10ccb1571174ade1178f693e2d515c44d136ad7c10) · 版本 `digest-material-872cf1b4ef28f7aa17cffa10ccb1571174ade1178f693e2d515c44d136ad7c10@1`
  > Games are a rich testbed for visual agents, demanding perception, long-horizon planning, and precise control. However, collecting human gameplay is costly, and learning from gameplay videos requires inferring missing actions. — 原文提取
