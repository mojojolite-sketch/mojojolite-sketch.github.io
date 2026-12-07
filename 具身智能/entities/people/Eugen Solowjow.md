# Eugen Solowjow

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：—
- 关联账号与官方入口：—

<!-- curated-profile:begin -->
## 背景与核心定位
- 研究隶属与方向：Siemens（西门子）核心工业机器人与智能体研究科学家，长期聚焦工业装配自动化、物理仿真验证与智能体机器人系统。
- 近期代表工作：作为 Siemens 唯一署名作者与 UC Berkeley（Ken Goldberg 团队）及 NVIDIA（Linxi Fan、Yuke Zhu 等）联合发布开源基准 VABAR（arXiv:2611.06881），提出面向真实工业几何与位姿分布变化的变体自动化（Variational Automation）评测框架。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Siemens AG](../companies/Siemens.md) · 任职 / 隶属 · Researcher / VABAR Co-author（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [VABAR: A Variational Automation Benchmark for Agentic Robotics](../../blogs/VABAR_%20A%20Variational%20Automation%20Benchmark%20for%20Agentic%20Robotics.md)

2026-11-04 · 来源：UC Berkeley · Siemens · NVIDIA (arXiv:2611.06881) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/VABAR_%20A%20Variational%20Automation%20Benchmark%20for%20Agentic%20Robotics.md) · [微信原件](../../../../raw/00e65d014334737c93bf9c3e2b52fcda93f4e401273dccd91ba418993fabf9f5) · 固定版本 `digest-material-00e65d014334737c93bf9c3e2b52fcda93f4e401273dccd91ba418993fabf9f5@1`

> For robots to operate reliably in commercial and industrial applications, they must persistently perform specific tasks with known variations in object shape and pose. We call this Variational Automation (VA) to differentiate these settings from fixed automation.

> We introduce the Variational Automation Benchmark for Agentic Robotics (VABAR), an open, easily replicable, simulation-based manipulation benchmark to systematically evaluating agentic robotics systems.


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：VABAR（arXiv:2611.06881v1）全部定量基线结果均来自 Newton 与 Isaac Lab-Arena（ILA）仿真环境（N=30/条件），论文未披露 6 类任务在 Franka 与双臂 YAM 实体真机上的迁移成功率、真机力触闭环节拍与长程 MTBF，亦未对纯端到端 VLA/WAM 策略进行同台对比测试。 [线索](https://arxiv.org/abs/2611.06881)（关联：[《VABAR: A Variational Automation Benchmark for Agentic Robotics》](../../blogs/VABAR_%20A%20Variational%20Automation%20Benchmark%20for%20Agentic%20Robotics.md)）

- [《VABAR: A Variational Automation Benchmark for Agentic Robotics》](../../blogs/VABAR_%20A%20Variational%20Automation%20Benchmark%20for%20Agentic%20Robotics.md)：已抓取并归档 arXiv:2611.06881v1 HTML 全文及 UC Berkeley 官方 VABAR 项目页与 GitHub 仓库元数据，完整核验 VA 形式化六元组、33 项 MORSL 技能库、Newton/ILA 双后端及 Table I–III 全部 12 项条件量化结果；论文纯仿真未含真机迁移与端到端 VLA 对照实验，已登记 not\_disclosed 缺口。
