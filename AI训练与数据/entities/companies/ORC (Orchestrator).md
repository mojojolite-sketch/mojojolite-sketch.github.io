# ORC (Orchestrator)

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 核心定位与说明：G2i 孵化的企业级 Rust 多 Agent 编排平台
- 关联账号与官方入口：
  - Website（ORC (Orchestrator)）：[机构／作者主页](https://orc.ai/) · 登记对象 `digest-publisher-82f36c33ba5228bee40b4353` — G2i 孵化的企业级 Rust 多 Agent 编排平台

<!-- curated-profile:begin -->
## 公司/主体概况

- 主体归属与定位：ORC（Orchestrator，[orc.ai](https://orc.ai/)）由技术人才与强化学习训练数据公司 [G2i](G2i.md)（创始人 Gabe Greenberg）孵化研发，定位为面向企业级生产代码的多智能体（Multi-Agent）编排与对抗治理平台。
- 技术架构与场景双轮复用：平台采用 Rust 编写并附带 SDK，支持任意环境私有化托管，主打多智能体协作、对抗治理（Adversarial Governance）与上下文自动蒸馏。在 G2i 内部训练数据交付业务中，ORC 承担约 70% RL 环境脚手架自动生成（人类 Staff 级工程师负责剩余 30% 精调）；对外则面向政企与开发团队商业化输出。
- 公开自测对比与透明边界：据 [ORC 官网](https://orc.ai/)披露，其在 SWE-bench Pro 上相对 GPT 5.4 High 取得 +8.6% 增益（对比 Symphony +2%、Intent +0.4%、Conductor 0%、Amp Code -12.5%），复杂任务对比 Claude Code 规格匹配率 92% vs 22%、端到端耗时 31 分钟 vs 66 分钟；但评测样本量、运行方差及独立 ARR 与客户数在公开资料未披露（母体 G2i 自称无 VC 自举盈利，2025 年营收 \$15M、2026 年预计约 \$100M，均属未审计口径）。
<!-- curated-profile:end -->

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Inside the AI Training Data Market — Gabe Greenberg, G2i](../../blogs/Inside%20the%20AI%20Training%20Data%20Market%20%E2%80%94%20Gabe%20Greenberg%2C%20G2i.md)

2026-11-27 · 来源：Latent Space · G2i · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Inside%20the%20AI%20Training%20Data%20Market%20%E2%80%94%20Gabe%20Greenberg%2C%20G2i.md) · [微信原件](../../../../raw/d26083b8ad32bca23500b7aa6efadfd57ef6a03f616bc36f9efcab1ea51d26b2) · 固定版本 `digest-material-d26083b8ad32bca23500b7aa6efadfd57ef6a03f616bc36f9efcab1ea51d26b2@1`

> A frontier lab can pay more for training data it gets to keep exclusive, or take a discount on data another lab can buy too.

> We also get into what the labs are buying. A good training task should sit just ahead of what a model can do today.

关联一手材料：

- ORC AI (Orchestrator) — Multi-Agent Coding Platform（ORC (G2i)）· [原站](https://orc.ai/) · [本地原件](../../../../raw/d55860f76fb0c5581875fe353c16cfd3a8a2d0cc720fcbe3d650b37b95856f4c) · 版本 `digest-material-d55860f76fb0c5581875fe353c16cfd3a8a2d0cc720fcbe3d650b37b95856f4c@1`
  > ORC AI Menu Features Use Cases Benchmarks About Join waitlist O Stop vibing. Start shipping. The multi-agent coding platform for production quality code. — 原文提取


## 2. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：G2i 创始人自报 2025 年营收 USD 15M、2026 年预计约 USD 100M 且无 VC 融资并保持盈利，但未披露毛利率、工程师分成比例、前 5–6 家实验室客户的收入集中度及已签合同在手余额（Backlog），属未经独立审计的单方面口径。 [线索](https://lspace.beehiiv.com/podcast/s/latent_space_the_ai_engineer_podcast/inside_the_ai_training_data_market_gabe_greenberg_g2i)（关联：[《Inside the AI Training Data Market — Gabe Greenberg, G2i》](../../blogs/Inside%20the%20AI%20Training%20Data%20Market%20%E2%80%94%20Gabe%20Greenberg%2C%20G2i.md)）
- `not_disclosed`：ORC 官网披露 SWE-bench Pro（GPT 5.4 High）实现 +8.6% 增益，以及复杂任务对比 Claude Code 的 92% vs 22% 规格匹配率与 31 分钟 vs 66 分钟耗时，但未公开具体题集切片、运行方差与独立第三方复现日志；且 G2i 同时为 AI Engineer CODE 2026 联合主办方与本集赞助商。 [线索](https://orc.ai/)（关联：[《Inside the AI Training Data Market — Gabe Greenberg, G2i》](../../blogs/Inside%20the%20AI%20Training%20Data%20Market%20%E2%80%94%20Gabe%20Greenberg%2C%20G2i.md)）
- `unavailable`：YouTube 原网页（lCtMq8jegvo）因反爬校验未直接返回字幕，本工作台已通过 Latent Space 官方 Beehiiv 页取回全部 32:22 逐字稿；视频 23:50 画面演示及 Show notes 中的两段 LinkedIn 演示视频未在本批次逐帧提取。 [线索](https://www.youtube.com/watch?v=lCtMq8jegvo)（关联：[《Inside the AI Training Data Market — Gabe Greenberg, G2i》](../../blogs/Inside%20the%20AI%20Training%20Data%20Market%20%E2%80%94%20Gabe%20Greenberg%2C%20G2i.md)）
- `unverified_claim`：实体关系入库跳过 (Gabe Greenberg --founded--\> G2i)：谓词 'founded' 不允许 from 实体类型 'company'（仅允许 \['person'\]）（关联：[《Inside the AI Training Data Market — Gabe Greenberg, G2i》](../../blogs/Inside%20the%20AI%20Training%20Data%20Market%20%E2%80%94%20Gabe%20Greenberg%2C%20G2i.md)）

- [《Inside the AI Training Data Market — Gabe Greenberg, G2i》](../../blogs/Inside%20the%20AI%20Training%20Data%20Market%20%E2%80%94%20Gabe%20Greenberg%2C%20G2i.md)：已从 Latent Space 官方 Beehiiv 页面取回 32:22 完整文字逐字稿（2026-11-27），并交叉核验 G2i 官网（g2i.ai）、SkillsBench 样本研究报告（ai-skills-augmentation）及 ORC 官网（orc.ai）；同时保留自报营收未经审计与基准未开源明细的缺口记录。
