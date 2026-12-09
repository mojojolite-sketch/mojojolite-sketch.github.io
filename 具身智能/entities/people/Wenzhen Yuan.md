# Wenzhen Yuan

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：UIUC 触觉感知与操作研究者（GelSight 核心推动者之一）
- 关联账号与官方入口：
  - arXiv（Wenzhen Yuan）：[作者索引](https://arxiv.org/search/?searchtype=author&query=Yuan%2C+W) · 登记对象 `digest-publisher-1e86aedf4de772ec0d7494d9` — UIUC 触觉感知与操作研究者（GelSight 核心推动者之一）

<!-- curated-profile:begin -->
Wenzhen Yuan（袁文真）为美国伊利诺伊大学厄巴纳-香槟分校（UIUC）Siebel 计算与数据科学学院教职研究员（RoboTouch Lab 负责人，此前曾在 CMU RI 及 MIT CSAIL 从事研究），是机器人视觉式触觉传感器 GelSight 方向的核心推动者之一。长期围绕高分辨率视触觉传感、接触力学建模、滑移检测、跨模态触觉表征及数据驱动灵巧操作开展研究，并与 Jingyi Xiang、Yixuan Wang 联合发表系统综述 arXiv:2610.30438（2026-10-21）。
<!-- curated-profile:end -->

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [两万字入门Tactile：接触力学到数据驱动操作](../../blogs/%E4%B8%A4%E4%B8%87%E5%AD%97%E5%85%A5%E9%97%A8Tactile%EF%BC%9A%E6%8E%A5%E8%A7%A6%E5%8A%9B%E5%AD%A6%E5%88%B0%E6%95%B0%E6%8D%AE%E9%A9%B1%E5%8A%A8%E6%93%8D%E4%BD%9C.md)

2026-10-23 · 来源：UIUC (arXiv:2610.30438) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E4%B8%A4%E4%B8%87%E5%AD%97%E5%85%A5%E9%97%A8Tactile%EF%BC%9A%E6%8E%A5%E8%A7%A6%E5%8A%9B%E5%AD%A6%E5%88%B0%E6%95%B0%E6%8D%AE%E9%A9%B1%E5%8A%A8%E6%93%8D%E4%BD%9C.md) · [微信原件](../../../../raw/3ced71472cbfd5b47ded80cc0f3564a396808e5549145494037d759ed3f96631) · 固定版本 `digest-material-3ced71472cbfd5b47ded80cc0f3564a396808e5549145494037d759ed3f96631@1`

> 触觉感知使机器人能够直接获取接触界面处的物理交互信息，是实现鲁棒、灵巧操作的关键感知模态。在过去几十年中，基于触觉的机器人操作研究经历了从力学驱动方法向数据驱动方法的演进。力学驱动方法通过接触力学和任务特定的推理过程，对触觉信号进行显式解释；数据驱动方法则直接从数据中学习触觉表征和操作策略。

> 首先介绍触觉感知的基础知识，然后从力学驱动的视角，综述如何将触觉信号转化为与操作相关的状态表征，并进一步利用这些表征影响机器人的动作。

关联一手材料：

- Tactile-Based Robotic Manipulation: From Mechanics-Driven to Data-Driven Perspectives（UIUC (arXiv:2610.30438)）· [原站](https://arxiv.org/abs/2610.30438) · [本地原件](../../../../raw/8dd5326325abb5bfdeb8a6484e13dca5d0a6510a035abfa0f7f60ddf865520ce) · 版本 `digest-material-8dd5326325abb5bfdeb8a6484e13dca5d0a6510a035abfa0f7f60ddf865520ce@1`
  > Author accepted manuscript. Posted with permission from the Annual Review of Control, Robotics, and Autonomous Systems, Volume 10; copyright 2027 the author(s), https://www.annualreviews.org. — PDF p.1


## 2. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：arXiv:2610.30438 为定性机制与方法论综述，全文未汇总各触觉传感器（F/T、阵列式与 GelSight/DIGIT/TacTip 视觉式）及各 VLA/世界模型（FTP-1、OmniVTA、Dream-Tac 等）的统一横向定量跑分对照表，不同论文跨任务成功率亦无法在无统一基准下直接通约。 [线索](https://arxiv.org/abs/2610.30438)（关联：[《两万字入门Tactile：接触力学到数据驱动操作》](../../blogs/%E4%B8%A4%E4%B8%87%E5%AD%97%E5%85%A5%E9%97%A8Tactile%EF%BC%9A%E6%8E%A5%E8%A7%A6%E5%8A%9B%E5%AD%A6%E5%88%B0%E6%95%B0%E6%8D%AE%E9%A9%B1%E5%8A%A8%E6%93%8D%E4%BD%9C.md)）
- `pending_verification`：综述 §5.3 明确指出触觉操作社区尚未就通用评测基准达成共识，且 §4.3.2 所引 FTP-1（21 种异构触觉传感器、约 3,000 小时数据预训练）与 Dream-Tac / OmniVTA 等最新世界模型在长程任务与跨实验室复现中的泛化上界仍待独立验证。 [线索](https://arxiv.org/abs/2610.30438)（关联：[《两万字入门Tactile：接触力学到数据驱动操作》](../../blogs/%E4%B8%A4%E4%B8%87%E5%AD%97%E5%85%A5%E9%97%A8Tactile%EF%BC%9A%E6%8E%A5%E8%A7%A6%E5%8A%9B%E5%AD%A6%E5%88%B0%E6%95%B0%E6%8D%AE%E9%A9%B1%E5%8A%A8%E6%93%8D%E4%BD%9C.md)）
- `unverified_claim`：实体关系入库跳过 (Wenzhen Yuan --affiliated\_with--\> University of Illinois Urbana-Champaign)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）（关联：[《两万字入门Tactile：接触力学到数据驱动操作》](../../blogs/%E4%B8%A4%E4%B8%87%E5%AD%97%E5%85%A5%E9%97%A8Tactile%EF%BC%9A%E6%8E%A5%E8%A7%A6%E5%8A%9B%E5%AD%A6%E5%88%B0%E6%95%B0%E6%8D%AE%E9%A9%B1%E5%8A%A8%E6%93%8D%E4%BD%9C.md)）

- [《两万字入门Tactile：接触力学到数据驱动操作》](../../blogs/%E4%B8%A4%E4%B8%87%E5%AD%97%E5%85%A5%E9%97%A8Tactile%EF%BC%9A%E6%8E%A5%E8%A7%A6%E5%8A%9B%E5%AD%A6%E5%88%B0%E6%95%B0%E6%8D%AE%E9%A9%B1%E5%8A%A8%E6%93%8D%E4%BD%9C.md)：已穿透获取 UIUC 一手综述原论文（arXiv:2610.30438，Jingyi Xiang、Yixuan Wang、Wenzhen Yuan，2026-10-21 提交，PDF 与 HTML 全文已核验），完整对齐原文结构、物理建模逻辑（Coulomb 摩擦、初始滑移、Tactile Servoing）、传感器参数（F/T、4–100 单元阵列与 GelSight Mini/DIGIT/TacTip）、数据驱动四条路线（IL / RL / VLA / Tactile Predictive Models）及主要参考文献，并与工作区已有 UVTA（arXiv:2609.34182）与 UMI-Live（arXiv:2610.39385）触觉研究进行跨文献一致性核查。
