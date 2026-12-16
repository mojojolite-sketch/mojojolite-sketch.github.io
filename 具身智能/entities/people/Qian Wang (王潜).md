# Qian Wang (王潜)

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 定位与说明：清华大学本硕、USC 博士，自变量机器人创始人兼 CEO。
- 关联账号与官方入口：
  - Personal / arXiv Author（Qian Wang (王潜)）：[作者索引](https://arxiv.org/search/cs?searchtype=author&query=Wang%2C+Qian) · 登记对象 `digest-publisher-c8d9bf14f2954b53e1215480` — 清华大学本硕、USC 博士，自变量机器人创始人兼 CEO。

<!-- curated-profile:begin -->
## 0. 人物核心画像

- 职务与履历：清华大学本科及硕士毕业，美国南加州大学（USC）博士；2023 年 12 月在深圳创立通用具身智能公司自变量机器人（X Square Robot）并任创始人兼 CEO。
- 研究与产业动向：主导自变量具身基础模型 WALL-OSS-1.0 与通用具身操作基准 ManipArena（arXiv:2603.28545）、X2Real（arXiv:2609.27449）研发，推进大小脑分层控制与端侧 VLA 工业及服务场景落地。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [X Square Robot (自变量机器人)](../companies/X%20Square%20Robot%20%28%E8%87%AA%E5%8F%98%E9%87%8F%E6%9C%BA%E5%99%A8%E4%BA%BA%29.md) · 创立（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [自变量机器人 WALL-OSS-1.0 全栈拆解：XR Harness 三层框架、XInfer 15 ms 推理与旗舰真机缺口](../../blogs/%E5%85%B7%E8%BA%AB%E8%A1%8C%E4%B8%9A%EF%BC%8C%E7%BB%88%E4%BA%8E%E7%AD%89%E6%9D%A5%E4%BA%86%E8%87%AA%E5%B7%B1%E7%9A%84%E9%80%9A%E7%94%A8%E6%99%BA%E8%83%BD%E6%97%B6%E5%88%BB.md)

2026-11-24 · 来源：X Square Robot (自变量机器人) · WALL-OSS-1.0 Technical Blog · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E5%85%B7%E8%BA%AB%E8%A1%8C%E4%B8%9A%EF%BC%8C%E7%BB%88%E4%BA%8E%E7%AD%89%E6%9D%A5%E4%BA%86%E8%87%AA%E5%B7%B1%E7%9A%84%E9%80%9A%E7%94%A8%E6%99%BA%E8%83%BD%E6%97%B6%E5%88%BB.md) · [微信原件](../../../../raw/06b988173ab2dd4987f2458fbd9d91dd068a78e10616617e8de251163e1ed4d1) · 固定版本 `digest-material-06b988173ab2dd4987f2458fbd9d91dd068a78e10616617e8de251163e1ed4d1@1`

> 在312项开放式任务评测中，WALL-OSS-1.0实现了55.1%的零样本成功率。

> 更夸张的是，在ManipArena真机评测中，未经任务微调的WALL-OSS-1.0，表现竟比经过多任务微调的π0.5高出70.8%？？？

关联一手材料：

- ManipArena: Comprehensive Real-world Evaluation of Reasoning-Oriented Generalist Robot Manipulation (arXiv:2603.28545)（SYSU, MBZUAI & X Square Robot）· [原站](https://arxiv.org/abs/2603.28545) · [本地原件](../../../../raw/ee0b13c130a9324d0ade27b2aa69ee2a8b69ff505a8af429138c574d8509b376) · 版本 `digest-material-ee0b13c130a9324d0ade27b2aa69ee2a8b69ff505a8af429138c574d8509b376@1`
  > Abstract:Vision-Language-Action (VLA) models and world-action models have emerged as central paradigms for general-purpose robotic intelligence, yet their empirical progress remains constrained by the absence of evaluation protocols that are both physically realistic and diagnostically controlled. — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 💬 追问与核查：《自变量机器人 WALL-OSS-1.0 全栈拆解：XR Harness 三层…》

- 标题党？

关联文章：[《自变量机器人 WALL-OSS-1.0 全栈拆解：XR Harness 三层框架、XInfer 15 ms 推理与旗舰真机缺口》](../../blogs/%E5%85%B7%E8%BA%AB%E8%A1%8C%E4%B8%9A%EF%BC%8C%E7%BB%88%E4%BA%8E%E7%AD%89%E6%9D%A5%E4%BA%86%E8%87%AA%E5%B7%B1%E7%9A%84%E9%80%9A%E7%94%A8%E6%99%BA%E8%83%BD%E6%97%B6%E5%88%BB.md)

> 追查结论摘要：观点：X Square Robot（自变量机器人）此次发布的实质工程进展在于可复现的轻量化基础设施链路（XR Harness 三层解耦 + XInfer 将 2B Nano 单卡延迟压至 15.1–20.1 ms 与 2,231 parcels/h），但旗舰权重、训练数据量与商业定价未披露且 4B Lite 仅限仿真，将其定性为「通用智能时刻」缺乏真机一手实证。

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：自变量官方博客（x2robot.com/blog/wall-oss-1）未披露 WALL-OSS-1.0 旗舰版参数量（仅公开 Lite 为 4B、Nano 为 2B）、总预训练小时数、接管数据具体小时数及 WALL-API-1.0 商用定价方案。 [线索](https://x2robot.com/blog/wall-oss-1)（关联：[《自变量机器人 WALL-OSS-1.0 全栈拆解：XR Harness 三层框架、XInfer 15 ms 推理与旗舰真机缺口》](../../blogs/%E5%85%B7%E8%BA%AB%E8%A1%8C%E4%B8%9A%EF%BC%8C%E7%BB%88%E4%BA%8E%E7%AD%89%E6%9D%A5%E4%BA%86%E8%87%AA%E5%B7%B1%E7%9A%84%E9%80%9A%E7%94%A8%E6%99%BA%E8%83%BD%E6%97%B6%E5%88%BB.md)）
- `not_disclosed`：截至 2026-11-24，x-square-robot 在 Hugging Face 尚未放出 WALL-OSS-1.0 旗舰版、Gen 与 AR 模型权重，亦未登陆 RoboDojo-RealWorld 18 项真机官方榜单进行第三方复现检验。 [线索](https://huggingface.co/x-square-robot)（关联：[《自变量机器人 WALL-OSS-1.0 全栈拆解：XR Harness 三层框架、XInfer 15 ms 推理与旗舰真机缺口》](../../blogs/%E5%85%B7%E8%BA%AB%E8%A1%8C%E4%B8%9A%EF%BC%8C%E7%BB%88%E4%BA%8E%E7%AD%89%E6%9D%A5%E4%BA%86%E8%87%AA%E5%B7%B1%E7%9A%84%E9%80%9A%E7%94%A8%E6%99%BA%E8%83%BD%E6%97%B6%E5%88%BB.md)）

- [《自变量机器人 WALL-OSS-1.0 全栈拆解：XR Harness 三层框架、XInfer 15 ms 推理与旗舰真机缺口》](../../blogs/%E5%85%B7%E8%BA%AB%E8%A1%8C%E4%B8%9A%EF%BC%8C%E7%BB%88%E4%BA%8E%E7%AD%89%E6%9D%A5%E4%BA%86%E8%87%AA%E5%B7%B1%E7%9A%84%E9%80%9A%E7%94%A8%E6%99%BA%E8%83%BD%E6%97%B6%E5%88%BB.md)：已穿透至自变量机器人 WALL-OSS-1.0 官方博客文本与全部嵌入式交互图谱（x2robot.com/blog/wall-oss-1）、WALL-API-1.0 官方开发文档、X-Square-Robot 官方 GitHub 仓库（wall-x、xr\_harness、xinfer）、Hugging Face 全系模型卡（wall-oss-1.0-lite-robodojo 等）、ManipArena（arXiv:2603.28545）、RoboDojo（arXiv:2607.04434 及 robodojo-benchmark.com 2026-11-18 完整榜单源码）、X2Real（arXiv:2609.27449）及 XInfer（arXiv:2611.14969）；同步对照本库 Pi API Beta 与 RoboAPI 完成「标题党？」/r 全量定量审计。量子位（QbitAI）推文退居触发线索；旗舰版参数规模、总训练小时数与接管数据绝对时长因官方未披露登记为 not\_disclosed 缺口。
