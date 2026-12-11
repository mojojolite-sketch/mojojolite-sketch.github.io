# Northwestern University

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏛️ 实验室、高校与机构平台 (Labs & Institutions)
- 核心定位与说明：共同作者所属高校主体
- 关联账号与官方入口：
  - Official Website（Northwestern University）：[机构／作者主页](https://www.northwestern.edu/) · 登记对象 `digest-publisher-441aa302ff60a0f66165c859` — 共同作者所属高校主体

<!-- curated-profile:begin -->
## 背景与核心定位
- 机构概况：美国西北大学（Northwestern University）位于伊利诺伊州埃文斯顿，其工程与计算机学院在机器人控制、触觉感知、人机协同与交互式模仿学习方向拥有深厚积累。
- 近期关联：通过教员 Ruohan Zhang 深度参与 Stanford University 主导的全身移动操作迭代交互学习项目 I3L（arXiv:2610.17748）。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- ← Ruiyao Xu · 任职 / 隶属 · First Author / PhD Student（rule_verified/verified）
- ← [Google Research](../labs/Google%20Research.md) · 合作 / 联合研发 [2026-10-09..至今]（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Harness²: Recursive Agent Harnessing for an Open World](../../blogs/Harness%C2%B2_%20Recursive%20Agent%20Harnessing%20for%20an%20Open%20World.md)

2026-10-09 · 来源：Google Research · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Harness%C2%B2_%20Recursive%20Agent%20Harnessing%20for%20an%20Open%20World.md) · [微信原件](../../../../raw/8339b1f6e7b553b5d09ee55bc7bef242fc9cda38f7e046af21417ab97f9da4b5) · 固定版本 `digest-material-8339b1f6e7b553b5d09ee55bc7bef242fc9cda38f7e046af21417ab97f9da4b5@1`

> 做 Agent 做久了，会慢慢形成一个不太愿意承认的结论：模型本身的差别，很多时候没有外面那层东西的差别大。

> 同一个模型，提示词换个写法、工具描述换个措辞、记忆策略从“全塞进去”改成“按需召回”，跑出来的结果能从“勉强能交差”变成“这真的是同一个模型吗”。

关联一手材料：

- Harness^2: Recursive Agent Harnessing for an Open World (arXiv:2610.14224)（Google Research）· [原站](https://arxiv.org/abs/2610.14224) · [本地原件](../../../../raw/269301ae28e35aacd35e0eb0e5d43e86b886cbdcea2e86fc47f28bcf8a9b0015) · 版本 `digest-material-269301ae28e35aacd35e0eb0e5d43e86b886cbdcea2e86fc47f28bcf8a9b0015@1`
  > Abstract:LLM agents' capabilities depend not only on their underlying models but also on their execution harnesses. Recursive self-improvement (RSI) offers a promising approach to automatically evolve these harnesses. — 原文提取


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：arXiv:2610.14224 仅在 Figure 6 给出 JobBench 与 WorkBuddy-Bench 的总 Token-得分帕累托对比曲线，未公开单任务平均 Token 耗用量、编辑器与执行器分阶段费用拆账及绝对美元成本；且执行器默认允许外网访问并关闭 Codex 沙盒，作者披露官方验证时 Codex 曾自行下载 JobBench 公开 RUBRICS.json。 [线索](https://arxiv.org/abs/2610.14224)（关联：[《Harness²: Recursive Agent Harnessing for an Open World》](../../blogs/Harness%C2%B2_%20Recursive%20Agent%20Harnessing%20for%20an%20Open%20World.md)）
- `not_disclosed`：公开仓库未提供按日 Star 增长历史序列，外部对「一个月内 25K+ Star」的传播表述缺少逐日快照佐证；截至 2026-12-11 GitHub API 实时查询显示仓库创建于 2026-10-06T21:48:11Z、最近推送于 2026-11-02T02:17:27Z，累计 27,985 Stars 与 2,793 Forks。 [线索](https://github.com/google-research/harness2)（关联：[《Harness²: Recursive Agent Harnessing for an Open World》](../../blogs/Harness%C2%B2_%20Recursive%20Agent%20Harnessing%20for%20an%20Open%20World.md)）

- [《Harness²: Recursive Agent Harnessing for an Open World》](../../blogs/Harness%C2%B2_%20Recursive%20Agent%20Harnessing%20for%20an%20Open%20World.md)：已穿透并核验全部三项一手信源（GitHub 仓库 google-research/harness2、arXiv:2610.14224 论文全文及项目主页 harness2.github.io），核对 GitHub API 实时仓库元数据（created\_at=2026-10-06T21:48:11Z，pushed\_at=2026-11-02T02:17:27Z，27,985 Stars，2,793 Forks，Apache 2.0 协议）及论文 Tables 1–7、Appendices B–F 完整消融与失败案例。
