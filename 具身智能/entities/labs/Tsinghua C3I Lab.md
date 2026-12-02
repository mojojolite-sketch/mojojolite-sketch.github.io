# Tsinghua C3I Lab

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏛️ 实验室、高校与机构平台 (Labs & Institutions)
- 核心定位与说明：清华大学 C3I 实验室开源组织主页
- 关联账号与官方入口：
  - GitHub（Tsinghua C3I Lab）：[账号主页](https://github.com/TsinghuaC3I) · 登记对象 `digest-publisher-4ab7e58adcadc234bba8dbd1` — 清华大学 C3I 实验室开源组织主页

<!-- curated-profile:begin -->
## 机构概况
- 基本定位：清华大学 C3I 实验室（TsinghuaC3I）依托清华大学电子工程系开展具身智能、灵巧操作仿真基准与大模型物理智能相关开源研究，并在 GitHub 组织账号 `TsinghuaC3I` 维护公开代码与基准评测协议。
- 核心项目与合作：2026 年 10 月联合北京邮电大学、北京自然意志科技有限公司（Nature Will）及北京大学发布大规模灵巧操作仿真平台与基准 HandsOn（arXiv:2610.26765），通讯作者为清华大学电子工程系助理教授、Nature Will 创始人丁宁，开源 66 项任务环境、18,000 条遥操轨迹及 `handson-eval-v1` 公开排行榜，并同步对接 Nature Will 所使用的 ROKAE AR5-08 与 Wuji 20-DoF 灵巧手硬件生态。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Tsinghua University](../labs/Tsinghua%20University.md) · 任职 / 隶属 · laboratory（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [HandsOn: A Large-Scale Simulation Benchmark for Generalizable Dexterous Manipulation](../../blogs/HandsOn_%20A%20Large-Scale%20Simulation%20Benchmark%20for%20Generalizable%20Dexterous%20Manipulation.md)

2026-10-19 · 来源：Tsinghua University · Nature Will (arXiv:2610.26765) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/HandsOn_%20A%20Large-Scale%20Simulation%20Benchmark%20for%20Generalizable%20Dexterous%20Manipulation.md) · [微信原件](../../../../raw/67cb95c703f29423d10b9a8b4e91c27b9ff3ac3f615adae5750abafbdcf1d2f2) · 固定版本 `digest-material-67cb95c703f29423d10b9a8b4e91c27b9ff3ac3f615adae5750abafbdcf1d2f2@1`

> It supports five robotic arms, six dexterous hands, and approximately 200 rigid, articulated, and deformable assets in randomized scenes.

> All experiments reported in this paper use one configuration: the ROKAE AR5-08 arms and first-generation Wuji Hands of Section 4.5 , with NVIDIA PhysX as the physics back-end.

关联一手材料：

- HandsOn: A Large-Scale Simulation Benchmark for Generalizable Dexterous Manipulation (arXiv:2610.26765v1)（Tsinghua University · Nature Will (自然意志)）· [原站](https://arxiv.org/abs/2610.26765) · [本地原件](../../../../raw/226097bd9f5c5370fc86b4275289dffb2656648cfc84ea7f2859c869fbb3cf92) · 版本 `digest-material-226097bd9f5c5370fc86b4275289dffb2656648cfc84ea7f2859c869fbb3cf92@1`
  > General-purpose manipulation requires reliable behavior across embodiments, objects, and task demands. — 原文提取
- TsinghuaC3I/HandsOn Official Repository README（Tsinghua C3I Lab · Nature Will (自然意志)）· [原站](https://github.com/TsinghuaC3I/HandsOn) · [本地原件](../../../../raw/6d277e8cf0b75f86ae06a2d2d34a7ef229fdcb464ef2afedd7e3aa5c0f437bda) · 版本 `digest-material-6d277e8cf0b75f86ae06a2d2d34a7ef229fdcb464ef2afedd7e3aa5c0f437bda@1`
  > HandsOn is a simulation data platform and benchmark for dexterous manipulation, built on NVIDIA Isaac Sim 5.1 with a ROKAE–Wuji bimanual platform. — 原文提取
- HandsOn Robot Assets and Attribution (docs/robot-assets.md)（Tsinghua C3I Lab · Nature Will (自然意志)）· [原站](https://github.com/TsinghuaC3I/HandsOn/blob/main/docs/robot-assets.md) · [本地原件](../../../../raw/a0d4c8db268b1343631ef2d9feab3b551ce93b92fca6291bba641e1d116eef07) · 版本 `digest-material-a0d4c8db268b1343631ef2d9feab3b551ce93b92fca6291bba641e1d116eef07@1`
  > The catalog identifies the arm models used in the paper's overview figure and three paper hand families, plus the existing Panda and Allegro descriptions. Ten models are bundled. — 原文提取


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 💬 追问与核查：《HandsOn: A Large-Scale Simulation Benc…》

- 重点核查多灵巧手支持与实验范围：平台宣称支持 5 款机械臂与 6 款灵巧手（含 Wuji Gen-1/Gen-2 与 Sharpa），但仿真打分实验仅跑 ROKAE AR5-08 + Wuji Gen-1，真机部分（Appendix F）仅单平台定性迁移视频、无成功率打分。关联现有主体 Nature Will (自然意志)、丁宁 (Ning Ding)、Sharpa。

关联文章：[《HandsOn: A Large-Scale Simulation Benchmark for Generalizable Dexterous Manipulation》](../../blogs/HandsOn_%20A%20Large-Scale%20Simulation%20Benchmark%20for%20Generalizable%20Dexterous%20Manipulation.md)

> 追查结论摘要：HandsOn 是什么（核心定义）：HandsOn（arXiv:2610.26765，2026-10-19）是一套面向高自由度五指灵巧手的开源仿真评测基准与人类遥操数据集——将 66 项需要多指精细配合的桌面任务（50 项带示范训练测试 Core-50 + 16 项零示范泛化迁移 Transfer-16）放入统一物理仿真器（NVIDIA Isaac Sim 5.1 / PhysX），配套 18,000 条人类遥操轨迹（56 小时、3 同步视角）与分阶段失败诊断状态机，用于给 …

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：论文摘要宣称支持 6 款灵巧手，但正文 4.6 节仅点名第一代 Wuji Hand、第二代 Wuji Hand 与 Sharpa Hand（共 3 款），仓库 docs/robot-assets.md 仅列出 Wuji Hand 1、Wuji Hand 2 beta1、Sharpa Wave、Wonik Allegro V3（4 款灵巧手）及 Franka Panda 夹爪，其余手型尚未在公开文档中完整列明或启用评测适配。 [线索](https://github.com/TsinghuaC3I/HandsOn/blob/main/docs/robot-assets.md)（关联：[《HandsOn: A Large-Scale Simulation Benchmark for Generalizable Dexterous Manipulation》](../../blogs/HandsOn_%20A%20Large-Scale%20Simulation%20Benchmark%20for%20Generalizable%20Dexterous%20Manipulation.md)）
- `not_disclosed`：多机械臂与多灵巧手（含 Wuji Hand 2 与 Sharpa Wave）尚未在已发布的 handson.evaluation 评测器中跑通完整碰撞、控制器与成功率打分；论文全量 18,000 条语料与 10 基线评测均锁死 ROKAE AR5-08 + Wuji Hand 1 + PhysX，2026-11-08 追加的 10,000 条 Newton + Wuji Hand 2 原始轨迹亦未附带策略对比分数。 [线索](https://arxiv.org/html/2610.26765v1)（关联：[《HandsOn: A Large-Scale Simulation Benchmark for Generalizable Dexterous Manipulation》](../../blogs/HandsOn_%20A%20Large-Scale%20Simulation%20Benchmark%20for%20Generalizable%20Dexterous%20Manipulation.md)）
- `not_disclosed`：真机迁移部分（Appendix F）仅公开单物理平台的少数定性录像，缺少真机成功率量化表格及论文 Appendix B.5 所建议的同数据预算（sim-plus-real vs real-only）受控对照实验结果。 [线索](https://arxiv.org/html/2610.26765v1)（关联：[《HandsOn: A Large-Scale Simulation Benchmark for Generalizable Dexterous Manipulation》](../../blogs/HandsOn_%20A%20Large-Scale%20Simulation%20Benchmark%20for%20Generalizable%20Dexterous%20Manipulation.md)）
- `unverified_claim`：实体关系入库跳过 (Nature Will (自然意志) --produces--\> HandsOn)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）（关联：[《HandsOn: A Large-Scale Simulation Benchmark for Generalizable Dexterous Manipulation》](../../blogs/HandsOn_%20A%20Large-Scale%20Simulation%20Benchmark%20for%20Generalizable%20Dexterous%20Manipulation.md)）
- `unverified_claim`：实体关系入库跳过 (丁宁 (Ning Ding) --produces--\> HandsOn)：谓词 'produces' 不允许 to 实体类型 'company'（仅允许 \['product'\]）（关联：[《HandsOn: A Large-Scale Simulation Benchmark for Generalizable Dexterous Manipulation》](../../blogs/HandsOn_%20A%20Large-Scale%20Simulation%20Benchmark%20for%20Generalizable%20Dexterous%20Manipulation.md)）
- `unverified_claim`：实体关系入库跳过 (HandsOn --uses\_artifact--\> Wuji Hand 1)：谓词 'uses\_artifact' 不允许 to 实体类型 'company'（仅允许 \['product'\]）（关联：[《HandsOn: A Large-Scale Simulation Benchmark for Generalizable Dexterous Manipulation》](../../blogs/HandsOn_%20A%20Large-Scale%20Simulation%20Benchmark%20for%20Generalizable%20Dexterous%20Manipulation.md)）

- [《HandsOn: A Large-Scale Simulation Benchmark for Generalizable Dexterous Manipulation》](../../blogs/HandsOn_%20A%20Large-Scale%20Simulation%20Benchmark%20for%20Generalizable%20Dexterous%20Manipulation.md)：已完整抓取并核查 arXiv:2610.26765v1 HTML 全文（142,850 字符）及开源仓库 github.com/TsinghuaC3I/HandsOn（README.md 与 docs/robot-assets.md、docs/newton-wuji2-dataset.md）；精准核实 10 种基线在 Core-50（最佳 OpenWAM 29.1%，GPT-6 move\_eef 5.2%）与 Transfer-16（最高 0.9%，GPT-6 1.9%）的全量成绩，并依据论文 4.6 节、Appendix F 与 robot-assets.md 界定多机械臂/多灵巧手「资产收录 vs 单一配置评测」及真机定性无计分边界，关联 Nature Will (自然意志)、丁宁 (Ning Ding)、Sharpa 与清华大学实体网络。
