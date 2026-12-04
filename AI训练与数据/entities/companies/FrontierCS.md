# FrontierCS

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 核心定位与说明：实时更新模型 FCI、通过率与单次运行成本 托管 FrontierCS 与 FrontierCS-2 基准仓库
- 关联账号与官方入口：
  - github（FrontierCS）：[账号主页](https://github.com/FrontierCS) · 登记对象 `digest-publisher-df35b409256906a5e59d801a` — 托管 FrontierCS 与 FrontierCS-2 基准仓库
  - website（FrontierCS）：[机构／作者主页](https://frontier-cs.org/) · 登记对象 `digest-publisher-9663a77087a7859f9ed29fff` — 实时更新模型 FCI、通过率与单次运行成本

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Delete the Paper, Beat the Authors: Introducing FrontierCS 2](../../blogs/Delete%20the%20Paper%2C%20Beat%20the%20Authors_%20Introducing%20FrontierCS%202.md)

2026-12-02 · 来源：BAIR (Berkeley AI Research) · FrontierCS 2 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Delete%20the%20Paper%2C%20Beat%20the%20Authors_%20Introducing%20FrontierCS%202.md) · [微信原件](../../../../raw/a90cf97e5230c7e367b511b45f6fbb0c9cb4ab20a137a96381a8a5232d7ca860) · 固定版本 `digest-material-a90cf97e5230c7e367b511b45f6fbb0c9cb4ab20a137a96381a8a5232d7ca860@1`

> TL;DR FrontierCS 2 is a benchmark of 48 open-ended R&D tasks across 13 CS domains, from ML systems and HPC to databases, cryptography and robotics. Each task is a real paper’s repository with the contribution removed. The agent gets five hours, a judge that scores every patch on development workloads, and one shot at the hidden suite. It passes only if its final patch beats the authors’ code on every metric and every held-out workload. Across 20 models, Claude Opus 5.5 leads with 28 of 48 tasks passed (58%), with Gemini 4 Carbon and Gemini 4 Argon at 26 and Claude Sonnet 5.5 at 24.

关联一手材料：

- Delete the Paper, Beat the Authors: Introducing FrontierCS 2（BAIR (Berkeley AI Research)）· [原站](https://bair.berkeley.edu/blog/2026/12/02/fcs2/) · [本地原件](../../../../raw/a90cf97e5230c7e367b511b45f6fbb0c9cb4ab20a137a96381a8a5232d7ca860) · 版本 `digest-material-a90cf97e5230c7e367b511b45f6fbb0c9cb4ab20a137a96381a8a5232d7ca860@1`
  > TL;DR FrontierCS 2 is a benchmark of 48 open-ended R&D tasks across 13 CS domains, from ML systems and HPC to databases, cryptography and robotics. Each task is a real paper’s repository with the contribution removed. The agent gets five hours, a judge that scores every patch on development workloads, and one shot at the hidden suite. It passes only if its final patch beats the authors’ code on every metric and every held-out workload. Across 20 models, Claude Opus 5.5 leads with 28 of 48 tasks passed (58%), with Gemini 4 Carbon and Gemini 4 Argon at 26 and Claude Sonnet 5.5 at 24. — 原文提取
- FrontierCS/FrontierCS-2: A Benchmark for Computer Science R&D（FrontierCS (GitHub)）· [原站](https://github.com/FrontierCS/FrontierCS-2) · [本地原件](../../../../raw/619658687d635bcde3600ab4d4d9ece7cfae82a0f1c0b0b8346f06cf958e17bd) · 版本 `digest-material-619658687d635bcde3600ab4d4d9ece7cfae82a0f1c0b0b8346f06cf958e17bd@1`
  > Your source for the latest features, improvements, and fixes across GitHub products, all in one place. — 原文提取
- FrontierCS 2 Official Leaderboard & FCI Methodology (Updated 2026-12-03)（FrontierCS 2 Official Leaderboard）· [原站](https://frontier-cs.org/) · [本地原件](../../../../raw/225054be1c70fc6fde4ec46961c9c2dd8822a22e68f231d99476d01a37d541e6) · 版本 `digest-material-225054be1c70fc6fde4ec46961c9c2dd8822a22e68f231d99476d01a37d541e6@1`
  > FrontierCS 2 evaluates AI agents on their ability to do CS research. Each task removes the key contribution of a paper from the code released with it. — 原文提取


## 2. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：FrontierCS 2 官方保留的逾 100 项防污染私有任务集（private set）及各模型在隐藏评测集（held-out suite）上的完整逐题原始日志尚未公开（公开轨迹仅覆盖 48 项公开任务与 Hugging Face FrontierCS2/FrontierCS-2-runs 13 个早期正式模型条目）。 [线索](https://huggingface.co/datasets/FrontierCS2/FrontierCS-2-runs)（关联：[《Delete the Paper, Beat the Authors: Introducing FrontierCS 2》](../../blogs/Delete%20the%20Paper%2C%20Beat%20the%20Authors_%20Introducing%20FrontierCS%202.md)）

- [《Delete the Paper, Beat the Authors: Introducing FrontierCS 2》](../../blogs/Delete%20the%20Paper%2C%20Beat%20the%20Authors_%20Introducing%20FrontierCS%202.md)：一手来源为 BAIR 官方博客（2026-12-02，通讯作者 lihanc@berkeley.edu）、arXiv:2610.29932（2026-10-21，Qiuyang Mang 等 61 位作者）、官方榜单 frontier-cs.org（2026-12-03 更新至 26 模型）及开源仓库 github.com/FrontierCS/FrontierCS-2（CC-BY-4.0 / Pumpkin 沙盒）。所有定量得分、FCI 能力指数、单次运行成本与病例剖析均直取上述一手原文与榜单前端数据，已核验 OpenAI/Anthropic/Google/DeepSeek 等模型在 5 小时隔离沙盒下超越原作者代码的真实通过率（20 模型博客快照为 Claude Opus 5.5 领跑 28/48 = 58%；12-03 榜单更新后 GPT-6.2 Astra 达 32/48 = 66.7%、FCI 61.9），并显式记录 100+ 私有集未公开及部分模型 Harness 拒绝/超时回退边界。
