# Yipeng Gao

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：RoboCodeVerse 共同第一作者（University of Southern California）
- 关联账号与官方入口：
  - arXiv Author Index（Yipeng Gao）：[作者索引](https://arxiv.org/search/?searchtype=author&query=Gao%2C+Yipeng) · 登记对象 `digest-publisher-3e65b9bca3c846e450288f82` — RoboCodeVerse 共同第一作者（University of Southern California）

<!-- curated-profile:begin -->
## 研究背景与核心成果
- 所属机构与角色：南加州大学（University of Southern California, USC）机器人与计算机视觉方向研究员（https://gaoypeng.github.io/）。
- 核心代表作：担任 RoboCodeVerse（arXiv:2612.10470）共同第一作者，联合推进程序化可交互关节资产生成、MuJoCo 物理验证与独立结构合理性评估体系，支持点云操作策略从 10 扩展至 10,000 资产并实现 Franka 机械臂零样本真机验证。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [University of Southern California](../labs/University%20of%20Southern%20California.md) · 任职 / 隶属 · Co-First Author (RoboCodeVerse)（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [RoboCodeVerse: Scaling Sim-Verified Articulated Assets as Code for Robot Manipulation](../../blogs/RoboCodeVerse_%20Scaling%20Sim-Verified%20Articulated%20Assets%20as%20Code%20for%20Robot%20Manipulation.md)

2026-12-07 · 来源：arXiv:2612.10470 · RoboCodeVerse · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/RoboCodeVerse_%20Scaling%20Sim-Verified%20Articulated%20Assets%20as%20Code%20for%20Robot%20Manipulation.md) · [微信原件](../../../../raw/4f543ac50801f8f7bcbcca75a19c9d78d6859356a672752800002e123a139992) · 固定版本 `digest-material-4f543ac50801f8f7bcbcca75a19c9d78d6859356a672752800002e123a139992@1`

> Abstract:Robots can learn manipulation in simulation, but articulated assets suitable for robotic interaction remain scarce. We present RoboCodeVerse, which generates simulation-ready articulated assets through 3D coding.

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.

关联一手材料：

- RoboCodeVerse: Scaling Sim-Verified Articulated Assets as Code for Robot Manipulation（Yunhao Ge）· [原站](https://arxiv.org/abs/2612.10470v1) · [本地原件](../../../../raw/4f543ac50801f8f7bcbcca75a19c9d78d6859356a672752800002e123a139992) · 版本 `digest-material-4f543ac50801f8f7bcbcca75a19c9d78d6859356a672752800002e123a139992@1`
  > Abstract:Robots can learn manipulation in simulation, but articulated assets suitable for robotic interaction remain scarce. We present RoboCodeVerse, which generates simulation-ready articulated assets through 3D coding. — 原文提取
- RoboCodeVerse: Scaling Sim-Verified Articulated Assets as Code for Robot Manipulation (Full Paper HTML)（Yale University · USC · Google DeepMind · NVIDIA · Meta Reality Labs）· [原站](https://arxiv.org/html/2612.10470v1) · [本地原件](../../../../raw/49957e24c0da5f490553358244cb05cfc40faaf4a4e44f63748bef13364d230b) · 版本 `digest-material-49957e24c0da5f490553358244cb05cfc40faaf4a4e44f63748bef13364d230b@1`
  > provides quantitative feedback for iterative refinement. — 原文提取


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：RoboCodeVerse 仿真评测限定于给定目标部件单点 prompt 开启单一转动或移动关节，且剔除解析 oracle 执行器无法完成的任务；10,000\* 长训与 π0.5 微调各仅 1 个随机种子；无臂自由浮动夹爪不检验机械臂—场景碰撞；关节摩擦/弹簧/锁扣由规划器声明而非实物测量；真机盲测仅覆盖 1 台家用微波炉。 [线索](https://arxiv.org/html/2612.10470v1)（关联：[《RoboCodeVerse: Scaling Sim-Verified Articulated Assets as Code for Robot Manipulation》](../../blogs/RoboCodeVerse_%20Scaling%20Sim-Verified%20Articulated%20Assets%20as%20Code%20for%20Robot%20Manipulation.md)）

- [《RoboCodeVerse: Scaling Sim-Verified Articulated Assets as Code for Robot Manipulation》](../../blogs/RoboCodeVerse_%20Scaling%20Sim-Verified%20Articulated%20Assets%20as%20Code%20for%20Robot%20Manipulation.md)：已抓回并核验 arXiv:2612.10470v1 完整 HTML 全文、项目主页（adonis-galaxy.github.io/RoboCodeVerse）与 GitHub 仓库（Adonis-galaxy/RoboCodeVerse）。RoboCodeVerse 通过 Planner LLM + Coding LLM（Blender/URDF）+ MuJoCo 五重测试 + 结构守卫闭环将资产验证通过率从 7.5% 提至 51.0%（Gemini 4 Argon 单件成本 \$9.49），开源 19,849 个资产，使点云策略在 399 留出任务成功率从 15.3% 升至 55.8%、π0.5 经 MimicGen 微调从 15.8% 升至 45.4%、Franka 真机微波炉盲测达 9/10；并显式标注 300 资产后增速放缓、无臂夹爪、声明式摩擦及单微波炉验证边界。
