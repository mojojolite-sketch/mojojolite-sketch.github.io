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

### [Robo-DM: Data Management For Large Robot Datasets](../../blogs/Robo-DM_%20Data%20Management%20For%20Large%20Robot%20Datasets.md)

2025-05-21 · 来源：arXiv (UC Berkeley AUTOLab & Google DeepMind) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Robo-DM_%20Data%20Management%20For%20Large%20Robot%20Datasets.md) · [微信原件](../../../../raw/2aed2f448862ad32f2c2b75ba9949a36942c8df04cdbc883077dac72fa9a97d4) · 固定版本 `digest-material-2aed2f448862ad32f2c2b75ba9949a36942c8df04cdbc883077dac72fa9a97d4@1`

> We propose Robo-DM, an efficient open-source cloud-based data management toolkit for collecting, sharing, and learning with robot data. With Robo-DM, robot datasets are stored in a self-contained format with Extensible Binary Meta Language (EBML).

> Compared to the RLDS format used in OXE datasets, Robo-DM's compression saves space by up to 70x (lossy) and 3.5x (lossless). Robo-DM also accelerates data retrieval by load-balancing video decoding with memory-mapped decoding caches.

关联一手材料：

- GitHub - BerkeleyAutomation/robodm（UC Berkeley AUTOLab (BerkeleyAutomation)）· [原站](https://github.com/BerkeleyAutomation/robodm) · [本地原件](../../../../raw/881c6f8e528ba1a9f813453e22f3535f0ccecce8cfa5f94de30dbd2fa4edf6c4) · 版本 `digest-material-881c6f8e528ba1a9f813453e22f3535f0ccecce8cfa5f94de30dbd2fa4edf6c4@1`
  > robodm is a high-performance robotics data management framework that enables efficient collection, storage, and retrieval of multimodal robotics trajectories. — 原文提取


## 2. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：VABAR（arXiv:2611.06881v1）全部定量基线结果均来自 Newton 与 Isaac Lab-Arena（ILA）仿真环境（N=30/条件），论文未披露 6 类任务在 Franka 与双臂 YAM 实体真机上的迁移成功率、真机力触闭环节拍与长程 MTBF，亦未对纯端到端 VLA/WAM 策略进行同台对比测试。 [线索](https://arxiv.org/abs/2611.06881)（关联：[《VABAR: A Variational Automation Benchmark for Agentic Robotics》](../../blogs/VABAR_%20A%20Variational%20Automation%20Benchmark%20for%20Agentic%20Robotics.md)）
- `conflict`：论文内部存在三处数值与规格冲突：Table I 标注 Bridge 为 1 RGB (480x640) 而第 V-A 节正文写为 4 RGB + 1 depth；第 V-B 节 RT-1 由 111.06 GB 压缩至 36.50 GB 实际倍数为 3.04x 而正文写为 4.39x；Table I 中 AutoLab UR5 HDF5 相对 Robo-DM 比值为 79.24x 而表内标注 88x。 [线索](https://arxiv.org/abs/2505.15558v1)（关联：[《Robo-DM: Data Management For Large Robot Datasets》](../../blogs/Robo-DM_%20Data%20Management%20For%20Large%20Robot%20Datasets.md)）
- `conflict`：开源仓库 BerkeleyAutomation/robodm 页面侧栏显示 Apache-2.0 许可证，但同页 README 底部正文声明 BSD 3-Clause 许可证。 [线索](https://github.com/BerkeleyAutomation/robodm)（关联：[《Robo-DM: Data Management For Large Robot Datasets》](../../blogs/Robo-DM_%20Data%20Management%20For%20Large%20Robot%20Datasets.md)）
- `not_disclosed`：ICRT 真机实验仅报告了有损压缩组（77 MB）的 15/15（100%）成功率，未披露同等实验条件下未经压缩原始 HDF5 对照组的真机成功率；且未披露跨不同 CRF 阈值及 NVDEC GPU 硬件解码加速下的系统性消融数据。 [线索](https://arxiv.org/abs/2505.15558v1)（关联：[《Robo-DM: Data Management For Large Robot Datasets》](../../blogs/Robo-DM_%20Data%20Management%20For%20Large%20Robot%20Datasets.md)）

- [《VABAR: A Variational Automation Benchmark for Agentic Robotics》](../../blogs/VABAR_%20A%20Variational%20Automation%20Benchmark%20for%20Agentic%20Robotics.md)：已抓取并归档 arXiv:2611.06881v1 HTML 全文及 UC Berkeley 官方 VABAR 项目页与 GitHub 仓库元数据，完整核验 VA 形式化六元组、33 项 MORSL 技能库、Newton/ILA 双后端及 Table I–III 全部 12 项条件量化结果；论文纯仿真未含真机迁移与端到端 VLA 对照实验，已登记 not\_disclosed 缺口。
- [《Robo-DM: Data Management For Large Robot Datasets》](../../blogs/Robo-DM_%20Data%20Management%20For%20Large%20Robot%20Datasets.md)：已获取 arXiv:2505.15558v1 全文及官方开源仓库 BerkeleyAutomation/robodm 一手资料，完成系统架构、Table I 压缩与吞吐基准、Octo/ICRT 策略验证及原文内部数据口径核查；文中未披露 ICRT 无损基线对照成功率与 NVDEC 硬件解码实测。
