# BerkeleyAutomation

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏛️ 实验室、高校与机构平台 (Labs & Institutions)
- 核心定位与说明：—
- 关联账号与官方入口：
  - GitHub（BerkeleyAutomation）：[账号主页](https://github.com/BerkeleyAutomation) · 登记对象 `digest-publisher-3cec84e8250b099ab5bc66d4`

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [VABAR: A Variational Automation Benchmark for Agentic Robotics](../../blogs/VABAR_%20A%20Variational%20Automation%20Benchmark%20for%20Agentic%20Robotics.md)

2026-11-04 · 来源：UC Berkeley · Siemens · NVIDIA (arXiv:2611.06881) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/VABAR_%20A%20Variational%20Automation%20Benchmark%20for%20Agentic%20Robotics.md) · [微信原件](../../../../raw/00e65d014334737c93bf9c3e2b52fcda93f4e401273dccd91ba418993fabf9f5) · 固定版本 `digest-material-00e65d014334737c93bf9c3e2b52fcda93f4e401273dccd91ba418993fabf9f5@1`

> For robots to operate reliably in commercial and industrial applications, they must persistently perform specific tasks with known variations in object shape and pose. We call this Variational Automation (VA) to differentiate these settings from fixed automation.

> We introduce the Variational Automation Benchmark for Agentic Robotics (VABAR), an open, easily replicable, simulation-based manipulation benchmark to systematically evaluating agentic robotics systems.

关联一手材料：

- VABAR Project Website & Open-Source Benchmark Portal (BerkeleyAutomation/VABAR)（UC Berkeley AUTOLab）· [原站](https://berkeleyautomation.github.io/vabar-website/) · [本地原件](../../../../raw/5cd93aa3e29327d7492c1ce38f4391216afcd8cc385be4f3e67c618f29c17110) · 版本 `digest-material-5cd93aa3e29327d7492c1ce38f4391216afcd8cc385be4f3e67c618f29c17110@1`
  > is a class of tasks where a robot persistently performs varying instances of a specific task, with known variation in object shape and pose: sorting tools into bins, hanging them on a pegboard, routing cables in a data centre. — 原文提取


## 2. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：VABAR（arXiv:2611.06881v1）全部定量基线结果均来自 Newton 与 Isaac Lab-Arena（ILA）仿真环境（N=30/条件），论文未披露 6 类任务在 Franka 与双臂 YAM 实体真机上的迁移成功率、真机力触闭环节拍与长程 MTBF，亦未对纯端到端 VLA/WAM 策略进行同台对比测试。 [线索](https://arxiv.org/abs/2611.06881)（关联：[《VABAR: A Variational Automation Benchmark for Agentic Robotics》](../../blogs/VABAR_%20A%20Variational%20Automation%20Benchmark%20for%20Agentic%20Robotics.md)）

- [《VABAR: A Variational Automation Benchmark for Agentic Robotics》](../../blogs/VABAR_%20A%20Variational%20Automation%20Benchmark%20for%20Agentic%20Robotics.md)：已抓取并归档 arXiv:2611.06881v1 HTML 全文及 UC Berkeley 官方 VABAR 项目页与 GitHub 仓库元数据，完整核验 VA 形式化六元组、33 项 MORSL 技能库、Newton/ILA 双后端及 Table I–III 全部 12 项条件量化结果；论文纯仿真未含真机迁移与端到端 VLA 对照实验，已登记 not\_disclosed 缺口。
