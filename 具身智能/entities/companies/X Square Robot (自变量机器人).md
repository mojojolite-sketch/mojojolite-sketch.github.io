# X Square Robot (自变量机器人)

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：提供量子一号 Pro SDK、仿真与 WALL-API-1.0 接入规范 开源 XInfer 高性能 VLA 推理服务引擎 发布 WALL-OSS-0.5、wall-oss-1.0-lite-robodojo 与 wall-wm-2.0-robodojo 等权重
- 关联账号与官方入口：
  - GitHub（X-Square-Robot）：[账号主页](https://github.com/X-Square-Robot) · 登记对象 `digest-publisher-f40ff195170f77c1f60e28af` — 开源 XInfer 高性能 VLA 推理服务引擎
  - Hugging Face（x-square-robot）：[账号主页](https://huggingface.co/x-square-robot) · 登记对象 `digest-publisher-23c96e4a42f4cfe8c19c1bcc` — 发布 WALL-OSS-0.5、wall-oss-1.0-lite-robodojo 与 wall-wm-2.0-robodojo 等权重
  - Official Website（X Square Robot (自变量机器人)）：[机构／作者主页](https://x2robot.com/) · 登记对象 `digest-publisher-e706f6307c27883187aa8201` — 提供量子一号 Pro SDK、仿真与 WALL-API-1.0 接入规范

<!-- curated-profile:begin -->
## 0. 公司核心画像

- 基本信息：2023 年 12 月由王潜（CEO）与王昊（CTO）创立，总部位于中国深圳，获阿里云、字节跳动、美团、红杉中国与小米等机构投资。
- 主营业务：专注通用具身智能大模型与轮式双臂机器人本体（量子一号 Pro / Quanta X1 Pro）研发。
- 关键进展：2026 年 11 月发布基于 Qwen3.5 联合预训练的具身基础模型 WALL-OSS-1.0、WALL-API-1.0 接口与高性能并发推理引擎 XInfer，并提出 System 2/1/0 三层 XR Harness 监督架构。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- ← 王潜 (Qian Wang) · 创立 · 创始人兼 CEO / Project Lead（decision1_verified/verified）
- ← [Qian Wang (王潜)](../people/Qian%20Wang%20%28%E7%8E%8B%E6%BD%9C%29.md) · 创立（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [自变量机器人 WALL-OSS-1.0 全栈拆解：XR Harness 三层框架、XInfer 15 ms 推理与旗舰真机缺口](../../blogs/%E5%85%B7%E8%BA%AB%E8%A1%8C%E4%B8%9A%EF%BC%8C%E7%BB%88%E4%BA%8E%E7%AD%89%E6%9D%A5%E4%BA%86%E8%87%AA%E5%B7%B1%E7%9A%84%E9%80%9A%E7%94%A8%E6%99%BA%E8%83%BD%E6%97%B6%E5%88%BB.md)

2026-11-24 · 来源：X Square Robot (自变量机器人) · WALL-OSS-1.0 Technical Blog · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E5%85%B7%E8%BA%AB%E8%A1%8C%E4%B8%9A%EF%BC%8C%E7%BB%88%E4%BA%8E%E7%AD%89%E6%9D%A5%E4%BA%86%E8%87%AA%E5%B7%B1%E7%9A%84%E9%80%9A%E7%94%A8%E6%99%BA%E8%83%BD%E6%97%B6%E5%88%BB.md) · [微信原件](../../../../raw/06b988173ab2dd4987f2458fbd9d91dd068a78e10616617e8de251163e1ed4d1) · 固定版本 `digest-material-06b988173ab2dd4987f2458fbd9d91dd068a78e10616617e8de251163e1ed4d1@1`

> 在312项开放式任务评测中，WALL-OSS-1.0实现了55.1%的零样本成功率。

> 更夸张的是，在ManipArena真机评测中，未经任务微调的WALL-OSS-1.0，表现竟比经过多任务微调的π0.5高出70.8%？？？

关联一手材料：

- WALL-X API 接口使用说明 — 量子一号Pro 1.0 (X Square Robot Developer Docs)（X Square Robot (自变量机器人)）· [原站](https://x2robot.com/docs/quantax1pro/v1/model-development/wallx-api/api-usage-instruction) · [本地原件](../../../../raw/88da69fab5787b9ed63adfc8a1fdeaed4baaa6138d41d80c37f57669a0ef82c0) · 版本 `digest-material-88da69fab5787b9ed63adfc8a1fdeaed4baaa6138d41d80c37f57669a0ef82c0@1`
  > quanta\_x1\_pro 与 quanta\_x1\_pro/gripper-g 相同。夹爪后缀和实机一致。用 normalization: "provided"，三路相机都要。不传 dof\_mask、normalizer、robot\_id。 — 原文提取
- x-square-robot/wall-oss-1.0-lite-robodojo Official Model Card（x-square-robot (Hugging Face)）· [原站](https://huggingface.co/x-square-robot/wall-oss-1.0-lite-robodojo) · [本地原件](../../../../raw/d7ed4c9dc936614059f4f218f49aa804231165228a958a932bcc7db93590c707) · 版本 `digest-material-d7ed4c9dc936614059f4f218f49aa804231165228a958a932bcc7db93590c707@1`
  > A Qwen3.5-based vision-language-action (VLA) policy from the WALL-OSS family, fine-tuned on RoboDojo demonstrations and released for evaluation on the RoboDojo benchmark through XPolicyLab. — 原文提取
- X-Square-Robot/xr-harness: An Open-Source Agent Harness for Robotics（X-Square-Robot）· [原站](https://github.com/X-Square-Robot/xr-harness) · [本地原件](../../../../raw/f88c928409389367669ccc776527d999712157dd456bf4d32121e84e20ee0754) · 版本 `digest-material-f88c928409389367669ccc776527d999712157dd456bf4d32121e84e20ee0754@2`
  > XR Harness is an open-source agent harness for robotics. It provides model integration, task context, robot tools, and execution feedback to connect reasoning and planning with action execution. — 原文提取
- X-Square-Robot/xinfer & Scaling VLA Serving Under Robotic Execution Constraints (arXiv:2611.14969)（X-Square-Robot (GitHub)）· [原站](https://github.com/X-Square-Robot/xinfer) · [本地原件](../../../../raw/b7c45d2abdf91e416da61ecd3219582c462a5ba4204243e42b86eca41c483197) · 版本 `digest-material-b7c45d2abdf91e416da61ecd3219582c462a5ba4204243e42b86eca41c483197@1`
  > XInfer is an inference and serving framework for vision-language-action (VLA) models. — 原文提取
- ManipArena: Comprehensive Real-world Evaluation of Reasoning-Oriented Generalist Robot Manipulation (arXiv:2603.28545)（SYSU, MBZUAI & X Square Robot）· [原站](https://arxiv.org/abs/2603.28545) · [本地原件](../../../../raw/ee0b13c130a9324d0ade27b2aa69ee2a8b69ff505a8af429138c574d8509b376) · 版本 `digest-material-ee0b13c130a9324d0ade27b2aa69ee2a8b69ff505a8af429138c574d8509b376@1`
  > Abstract:Vision-Language-Action (VLA) models and world-action models have emerged as central paradigms for general-purpose robotic intelligence, yet their empirical progress remains constrained by the absence of evaluation protocols that are both physically realistic and diagnostically controlled. — 原文提取

### [\[未决问题核验\] 自变量机器人 WALL-OSS-1.0 / WALL-API-1.0 一手发布核查（回应“标题党？”）](../../blogs/%5B%E6%9C%AA%E5%86%B3%E9%97%AE%E9%A2%98%E6%A0%B8%E9%AA%8C%5D%20%E8%87%AA%E5%8F%98%E9%87%8F%E6%9C%BA%E5%99%A8%E4%BA%BA%20WALL-OSS-1.0%20_%20WALL-API-1.0%20%E4%B8%80%E6%89%8B%E5%8F%91%E5%B8%83%E6%A0%B8%E6%9F%A5%EF%BC%88%E5%9B%9E%E5%BA%94%E2%80%9C%E6%A0%87%E9%A2%98%E5%85%9A%EF%BC%9F%E2%80%9D%EF%BC%89.md)

2026-11-23 · 来源：X Square Robot (自变量机器人) · WALL-OSS-1.0 / WALL-API-1.0 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%5B%E6%9C%AA%E5%86%B3%E9%97%AE%E9%A2%98%E6%A0%B8%E9%AA%8C%5D%20%E8%87%AA%E5%8F%98%E9%87%8F%E6%9C%BA%E5%99%A8%E4%BA%BA%20WALL-OSS-1.0%20_%20WALL-API-1.0%20%E4%B8%80%E6%89%8B%E5%8F%91%E5%B8%83%E6%A0%B8%E6%9F%A5%EF%BC%88%E5%9B%9E%E5%BA%94%E2%80%9C%E6%A0%87%E9%A2%98%E5%85%9A%EF%BC%9F%E2%80%9D%EF%BC%89.md) · [微信原件](../../../../raw/19b2c53e3576aef87c59e54c4e5c73c35763caa93fd543f930a561ad0094e84e) · 固定版本 `digest-material-19b2c53e3576aef87c59e54c4e5c73c35763caa93fd543f930a561ad0094e84e@1`

> 【信源巡检核心摘要】 一手核验结论（半标题党）：量子位2026-11-24推文《具身行业，终于等来了自己的通用智能时刻》对应自变量机器人2026-11-23 GlobeNewswire一手公告——发布基于Qwen3.5原生联合预训练的VLA模型WALL-OSS-1.0、XR Harness智能体框架及WALL-API-1.0。

关联一手材料：

- WALL-OSS-1.0: Understand More, Act Better — A Native Foundation for the Physical World（X Square Robot (自变量机器人)）· [原站](https://x2robot.com/en/blog/wall-oss-1) · [本地原件](../../../../raw/f2005381f8ef083d0eb5e2be33c0f02573141c04761a3c33fca1bbe7c585c1a7) · 版本 `digest-material-f2005381f8ef083d0eb5e2be33c0f02573141c04761a3c33fca1bbe7c585c1a7@1`
  > = Official Blog Tail (Chinese Edition x2robot.com/blog/wall-oss-1: Parcel Sorting, XR Harness, Roadmap & References) = 从基准评测走向真实世界应用 迈向更强 VLA 的可扩展路径 引用本文 迈向通用具身智能 我们正在见证具身智能指数增长曲线的起点。 — 原文提取
- WALL-X API 接口使用说明 — 量子一号Pro 1.0 (X Square Robot Developer Docs)（X Square Robot (自变量机器人)）· [原站](https://x2robot.com/docs/quantax1pro/v1/model-development/wallx-api/api-usage-instruction) · [本地原件](../../../../raw/88da69fab5787b9ed63adfc8a1fdeaed4baaa6138d41d80c37f57669a0ef82c0) · 版本 `digest-material-88da69fab5787b9ed63adfc8a1fdeaed4baaa6138d41d80c37f57669a0ef82c0@1`
  > quanta\_x1\_pro 与 quanta\_x1\_pro/gripper-g 相同。夹爪后缀和实机一致。用 normalization: "provided"，三路相机都要。不传 dof\_mask、normalizer、robot\_id。 — 原文提取
- X-Square-Robot/xr-harness: An Open-Source Agent Harness for Robotics（X-Square-Robot）· [原站](https://github.com/X-Square-Robot/xr-harness) · [本地原件](../../../../raw/f88c928409389367669ccc776527d999712157dd456bf4d32121e84e20ee0754) · 版本 `digest-material-f88c928409389367669ccc776527d999712157dd456bf4d32121e84e20ee0754@2`
  > XR Harness is an open-source agent harness for robotics. It provides model integration, task context, robot tools, and execution feedback to connect reasoning and planning with action execution. — 原文提取
- X-Square-Robot/xinfer & Scaling VLA Serving Under Robotic Execution Constraints (arXiv:2611.14969)（X-Square-Robot (GitHub)）· [原站](https://github.com/X-Square-Robot/xinfer) · [本地原件](../../../../raw/b7c45d2abdf91e416da61ecd3219582c462a5ba4204243e42b86eca41c483197) · 版本 `digest-material-b7c45d2abdf91e416da61ecd3219582c462a5ba4204243e42b86eca41c483197@1`
  > XInfer is an inference and serving framework for vision-language-action (VLA) models. — 原文提取
- x-square-robot/wall-oss-1.0-lite-robodojo Official Model Card（x-square-robot (Hugging Face)）· [原站](https://huggingface.co/x-square-robot/wall-oss-1.0-lite-robodojo) · [本地原件](../../../../raw/d7ed4c9dc936614059f4f218f49aa804231165228a958a932bcc7db93590c707) · 版本 `digest-material-d7ed4c9dc936614059f4f218f49aa804231165228a958a932bcc7db93590c707@1`
  > A Qwen3.5-based vision-language-action (VLA) policy from the WALL-OSS family, fine-tuned on RoboDojo demonstrations and released for evaluation on the RoboDojo benchmark through XPolicyLab. — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 💬 追问与核查：《自变量机器人 WALL-OSS-1.0 全栈拆解：XR Harness 三层…》

- 标题党？

关联文章：[《自变量机器人 WALL-OSS-1.0 全栈拆解：XR Harness 三层框架、XInfer 15 ms 推理与旗舰真机缺口》](../../blogs/%E5%85%B7%E8%BA%AB%E8%A1%8C%E4%B8%9A%EF%BC%8C%E7%BB%88%E4%BA%8E%E7%AD%89%E6%9D%A5%E4%BA%86%E8%87%AA%E5%B7%B1%E7%9A%84%E9%80%9A%E7%94%A8%E6%99%BA%E8%83%BD%E6%97%B6%E5%88%BB.md)

> 追查结论摘要：观点：X Square Robot（自变量机器人）此次发布的实质工程进展在于可复现的轻量化基础设施链路（XR Harness 三层解耦 + XInfer 将 2B Nano 单卡延迟压至 15.1–20.1 ms 与 2,231 parcels/h），但旗舰权重、训练数据量与商业定价未披露且 4B Lite 仅限仿真，将其定性为「通用智能时刻」缺乏真机一手实证。

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：自变量官方博客（x2robot.com/blog/wall-oss-1）未披露 WALL-OSS-1.0 旗舰版参数量（仅公开 Lite 为 4B、Nano 为 2B）、总预训练小时数、接管数据具体小时数及 WALL-API-1.0 商用定价方案。 [线索](https://x2robot.com/blog/wall-oss-1)（关联：[《自变量机器人 WALL-OSS-1.0 全栈拆解：XR Harness 三层框架、XInfer 15 ms 推理与旗舰真机缺口》](../../blogs/%E5%85%B7%E8%BA%AB%E8%A1%8C%E4%B8%9A%EF%BC%8C%E7%BB%88%E4%BA%8E%E7%AD%89%E6%9D%A5%E4%BA%86%E8%87%AA%E5%B7%B1%E7%9A%84%E9%80%9A%E7%94%A8%E6%99%BA%E8%83%BD%E6%97%B6%E5%88%BB.md)）
- `not_disclosed`：截至 2026-11-24，x-square-robot 在 Hugging Face 尚未放出 WALL-OSS-1.0 旗舰版、Gen 与 AR 模型权重，亦未登陆 RoboDojo-RealWorld 18 项真机官方榜单进行第三方复现检验。 [线索](https://huggingface.co/x-square-robot)（关联：[《自变量机器人 WALL-OSS-1.0 全栈拆解：XR Harness 三层框架、XInfer 15 ms 推理与旗舰真机缺口》](../../blogs/%E5%85%B7%E8%BA%AB%E8%A1%8C%E4%B8%9A%EF%BC%8C%E7%BB%88%E4%BA%8E%E7%AD%89%E6%9D%A5%E4%BA%86%E8%87%AA%E5%B7%B1%E7%9A%84%E9%80%9A%E7%94%A8%E6%99%BA%E8%83%BD%E6%97%B6%E5%88%BB.md)）
- `unavailable`：原卡片链接 StreetInsider 与规范新闻稿来源 GlobeNewswire（2026-11-23）均触发 Cloudflare 403 反机器人验证未能直抓 HTML 原文；已穿透至自变量官方技术博客 x2robot.com/en/blog/wall-oss-1 与 /blog/wall-oss-1 全量原文、第三方新闻摘要 robotico.market 及全部官方 GitHub/Hugging Face/API 文档完成交叉补齐。 [线索](https://www.globenewswire.com/news-release/2026/11/23/3408046/0/en/x-square-robot-introduces-wall-oss-1-0-understand-more-act-better-a-native-foundation-model-for-the-physical-world.html)（关联：[《\[未决问题核验\] 自变量机器人 WALL-OSS-1.0 / WALL-API-1.0 一手发布核查（回应“标题党？”）》](../../blogs/%5B%E6%9C%AA%E5%86%B3%E9%97%AE%E9%A2%98%E6%A0%B8%E9%AA%8C%5D%20%E8%87%AA%E5%8F%98%E9%87%8F%E6%9C%BA%E5%99%A8%E4%BA%BA%20WALL-OSS-1.0%20_%20WALL-API-1.0%20%E4%B8%80%E6%89%8B%E5%8F%91%E5%B8%83%E6%A0%B8%E6%9F%A5%EF%BC%88%E5%9B%9E%E5%BA%94%E2%80%9C%E6%A0%87%E9%A2%98%E5%85%9A%EF%BC%9F%E2%80%9D%EF%BC%89.md)）
- `not_disclosed`：官方博客与新闻通稿均未披露 WALL-OSS-1.0 旗舰模型的具体参数量（仅公开 Lite 为 4B、Nano 为 2B、WM-2.0 为 9B+Wan2.2）、总预训练与接管数据绝对小时数、WALL-API-1.0 商业化定价/配额 SLA，且截至 2026-11-26 旗舰、2B Nano、Gen 与 AR 模型权重尚未在 Hugging Face 或 wall-x 主分支开源释放。 [线索](https://huggingface.co/x-square-robot)（关联：[《\[未决问题核验\] 自变量机器人 WALL-OSS-1.0 / WALL-API-1.0 一手发布核查（回应“标题党？”）》](../../blogs/%5B%E6%9C%AA%E5%86%B3%E9%97%AE%E9%A2%98%E6%A0%B8%E9%AA%8C%5D%20%E8%87%AA%E5%8F%98%E9%87%8F%E6%9C%BA%E5%99%A8%E4%BA%BA%20WALL-OSS-1.0%20_%20WALL-API-1.0%20%E4%B8%80%E6%89%8B%E5%8F%91%E5%B8%83%E6%A0%B8%E6%9F%A5%EF%BC%88%E5%9B%9E%E5%BA%94%E2%80%9C%E6%A0%87%E9%A2%98%E5%85%9A%EF%BC%9F%E2%80%9D%EF%BC%89.md)）

- [《自变量机器人 WALL-OSS-1.0 全栈拆解：XR Harness 三层框架、XInfer 15 ms 推理与旗舰真机缺口》](../../blogs/%E5%85%B7%E8%BA%AB%E8%A1%8C%E4%B8%9A%EF%BC%8C%E7%BB%88%E4%BA%8E%E7%AD%89%E6%9D%A5%E4%BA%86%E8%87%AA%E5%B7%B1%E7%9A%84%E9%80%9A%E7%94%A8%E6%99%BA%E8%83%BD%E6%97%B6%E5%88%BB.md)：已穿透至自变量机器人 WALL-OSS-1.0 官方博客文本与全部嵌入式交互图谱（x2robot.com/blog/wall-oss-1）、WALL-API-1.0 官方开发文档、X-Square-Robot 官方 GitHub 仓库（wall-x、xr\_harness、xinfer）、Hugging Face 全系模型卡（wall-oss-1.0-lite-robodojo 等）、ManipArena（arXiv:2603.28545）、RoboDojo（arXiv:2607.04434 及 robodojo-benchmark.com 2026-11-18 完整榜单源码）、X2Real（arXiv:2609.27449）及 XInfer（arXiv:2611.14969）；同步对照本库 Pi API Beta 与 RoboAPI 完成「标题党？」/r 全量定量审计。量子位（QbitAI）推文退居触发线索；旗舰版参数规模、总训练小时数与接管数据绝对时长因官方未披露登记为 not\_disclosed 缺口。
- [《\[未决问题核验\] 自变量机器人 WALL-OSS-1.0 / WALL-API-1.0 一手发布核查（回应“标题党？”）》](../../blogs/%5B%E6%9C%AA%E5%86%B3%E9%97%AE%E9%A2%98%E6%A0%B8%E9%AA%8C%5D%20%E8%87%AA%E5%8F%98%E9%87%8F%E6%9C%BA%E5%99%A8%E4%BA%BA%20WALL-OSS-1.0%20_%20WALL-API-1.0%20%E4%B8%80%E6%89%8B%E5%8F%91%E5%B8%83%E6%A0%B8%E6%9F%A5%EF%BC%88%E5%9B%9E%E5%BA%94%E2%80%9C%E6%A0%87%E9%A2%98%E5%85%9A%EF%BC%9F%E2%80%9D%EF%BC%89.md)：已穿透 GlobeNewswire 2026-11-23 发布摘要（StreetInsider 与 GlobeNewswire 原链均遇 Cloudflare 403 反爬拦截，经 syndicated 新闻摘要 robotico.market 交叉验证）、自变量官方技术博客中英文全量正文与全部核心贡献者/参考文献（x2robot.com/en/blog/wall-oss-1 与 /blog/wall-oss-1）、WALL-API-1.0 开发者文档（wss://maas-api.x2robot.com/v1/vla/wallx）、GitHub 全部关联仓（wall-x、xr-harness、xinfer、x2real、policy-space）以及 Hugging Face 模型卡与 config.json 权重结构（wall-oss-1.0-lite-robodojo、wall-oss-1.0-lite-robodojo-base、wall-wm-2.0-robodojo），截至 2026-11-26 完成对「标题党？」的实时一手复核。
