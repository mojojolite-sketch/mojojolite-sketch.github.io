# Qiuyang Mang

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：UC Berkeley 一作作者检索
- 关联账号与官方入口：
  - arxiv（Qiuyang Mang）：[作者索引](https://arxiv.org/search/?searchtype=author&query=Mang%2C+Qiuyang) · 登记对象 `digest-publisher-aa46665b58f7a886848759b1` — UC Berkeley 一作作者检索

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Delete the Paper, Beat the Authors: Introducing FrontierCS 2](../../blogs/Delete%20the%20Paper%2C%20Beat%20the%20Authors_%20Introducing%20FrontierCS%202.md)

2026-12-02 · 来源：BAIR (Berkeley AI Research) · FrontierCS 2 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Delete%20the%20Paper%2C%20Beat%20the%20Authors_%20Introducing%20FrontierCS%202.md) · [微信原件](../../../../raw/a90cf97e5230c7e367b511b45f6fbb0c9cb4ab20a137a96381a8a5232d7ca860) · 固定版本 `digest-material-a90cf97e5230c7e367b511b45f6fbb0c9cb4ab20a137a96381a8a5232d7ca860@1`

> TL;DR FrontierCS 2 is a benchmark of 48 open-ended R&D tasks across 13 CS domains, from ML systems and HPC to databases, cryptography and robotics. Each task is a real paper’s repository with the contribution removed. The agent gets five hours, a judge that scores every patch on development workloads, and one shot at the hidden suite. It passes only if its final patch beats the authors’ code on every metric and every held-out workload. Across 20 models, Claude Opus 5.5 leads with 28 of 48 tasks passed (58%), with Gemini 4 Carbon and Gemini 4 Argon at 26 and Claude Sonnet 5.5 at 24.

关联一手材料：

- FrontierCS 2: A Benchmark for Computer Science R&D (arXiv:2610.29932)（arXiv · UC Berkeley / Princeton (Qiuyang Mang et al.)）· [原站](https://arxiv.org/abs/2610.29932) · [本地原件](../../../../raw/d75f426cf22c7828c98a4322d676862da826e621204231a9690befff80209eac) · 版本 `digest-material-d75f426cf22c7828c98a4322d676862da826e621204231a9690befff80209eac@1`
  > Can LLM agents make contributions to frontier computer science R&D? We introduce FrontierCS 2, a benchmark of 48 open-ended tasks. We take a paper and the code its authors released and delete the paper's contribution. — 原文提取


## 2. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：FrontierCS 2 官方保留的逾 100 项防污染私有任务集（private set）及各模型在隐藏评测集（held-out suite）上的完整逐题原始日志尚未公开（公开轨迹仅覆盖 48 项公开任务与 Hugging Face FrontierCS2/FrontierCS-2-runs 13 个早期正式模型条目）。 [线索](https://huggingface.co/datasets/FrontierCS2/FrontierCS-2-runs)（关联：[《Delete the Paper, Beat the Authors: Introducing FrontierCS 2》](../../blogs/Delete%20the%20Paper%2C%20Beat%20the%20Authors_%20Introducing%20FrontierCS%202.md)）

- [《Delete the Paper, Beat the Authors: Introducing FrontierCS 2》](../../blogs/Delete%20the%20Paper%2C%20Beat%20the%20Authors_%20Introducing%20FrontierCS%202.md)：一手来源为 BAIR 官方博客（2026-12-02，通讯作者 lihanc@berkeley.edu）、arXiv:2610.29932（2026-10-21，Qiuyang Mang 等 61 位作者）、官方榜单 frontier-cs.org（2026-12-03 更新至 26 模型）及开源仓库 github.com/FrontierCS/FrontierCS-2（CC-BY-4.0 / Pumpkin 沙盒）。所有定量得分、FCI 能力指数、单次运行成本与病例剖析均直取上述一手原文与榜单前端数据，已核验 OpenAI/Anthropic/Google/DeepSeek 等模型在 5 小时隔离沙盒下超越原作者代码的真实通过率（20 模型博客快照为 Claude Opus 5.5 领跑 28/48 = 58%；12-03 榜单更新后 GPT-6.2 Astra 达 32/48 = 66.7%、FCI 61.9），并显式记录 100+ 私有集未公开及部分模型 Harness 拒绝/超时回退边界。
