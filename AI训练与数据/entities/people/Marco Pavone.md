# Marco Pavone

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：—
- 关联账号与官方入口：—

<!-- curated-profile:begin -->
Marco Pavone 现任斯坦福大学航空航天系（Department of Aeronautics and Astronautics）教授及自主系统实验室（Autonomous Systems Laboratory）主任，并兼任英伟达（NVIDIA）自主系统与物理 AI 研究副总裁（VP of Autonomous Systems and Physical AI Research）及自动驾驶研究总监（Director of Autonomous Vehicle Research）。他于 2010 年获麻省理工学院（MIT）航空航天学博士学位，赴斯坦福任教前曾任 NASA 喷气推进实验室（JPL）机器人部门研究技术员。其核心研究聚焦物理 AI、自动驾驶决策规划、机器人控制理论及高保真闭环仿真，在 NVIDIA 主导将世界基础模型、视觉语言动作（VLA）架构与闭环安全验证融入端到端自动驾驶技术栈（包括 Cosmos、Alpamayo 等系统）。曾获美国白宫总统青年科学家与工程师奖（PECASE）、NSF CAREER 奖及 ONR 青年研究员奖等荣誉。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Stanford University](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/labs/Stanford%20University.md) · 任职 / 隶属（rule_verified/verified）
- → [NVIDIA](../companies/NVIDIA.md) · 任职 / 隶属（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Data Scaling Laws for End-to-End Autonomous Driving](../../blogs/Data%20Scaling%20Laws%20for%20End-to-End%20Autonomous%20Driving.md)

2026-11-06 · 来源：NVIDIA Research · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Data%20Scaling%20Laws%20for%20End-to-End%20Autonomous%20Driving.md) · [微信原件](../../../../raw/ef6619f9c44c5405904d9ced6513f3a7732679ac96fefad6dad06197e3a26a34) · 固定版本 `digest-material-ef6619f9c44c5405904d9ced6513f3a7732679ac96fefad6dad06197e3a26a34@1`

> In this work, we evaluate the performance of a simple end-to-end driving architecture on internal driving datasets ranging in size from 16 to 8192 hours with both open-loop metrics and closed-loop simulations.

> Specifically, we investigate how much additional training data is needed to achieve a target performance gain, eg, a 5% improvement in motion prediction accuracy.


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：研究使用的超 8,000 小时、超 400,000 公里跨国驾驶数据集属于 NVIDIA 内部专有数据，原始传感录像、采集硬件选型细节及不同 ODD 子集的信息密度分布未公开披露。（关联：[《Data Scaling Laws for End-to-End Autonomous Driving》](../../blogs/Data%20Scaling%20Laws%20for%20End-to-End%20Autonomous%20Driving.md)）
- `unavailable`：论文明确指出由于真实车辆大规模路测工程代价过高，未开展实车闭环路测（real-vehicle testing），闭环评估仅限于 NVIDIA DRIVE Sim 仿真器中的两个少交通交互高速公路场景。（关联：[《Data Scaling Laws for End-to-End Autonomous Driving》](../../blogs/Data%20Scaling%20Laws%20for%20End-to-End%20Autonomous%20Driving.md)）
- `pending_verification`：实验仅覆盖不含历史帧与 LiDAR/雷达的单轨迹极简模仿学习模型，相关标度律参数向 UniAD、PARA-Drive 或带推理能力的视觉语言动作（VLA）模型外推的有效性尚待后续实证验证。（关联：[《Data Scaling Laws for End-to-End Autonomous Driving》](../../blogs/Data%20Scaling%20Laws%20for%20End-to-End%20Autonomous%20Driving.md)）

- [《Data Scaling Laws for End-to-End Autonomous Driving》](../../blogs/Data%20Scaling%20Laws%20for%20End-to-End%20Autonomous%20Driving.md)：已穿透核查 NVIDIA Research 出版物主页及对应的 IEEE/CVF CVPR 2025 Workshop on Autonomous Driving (WAD) 与 arXiv:2504.04338 一手全文（15 页、11 图、4 表），完整补齐了 10 位作者与机构归属、研究领域分类、16–8192 小时数据构建、ResNet-18/50 骨干网与 Cross-Attention 架构、M1–M4 标度律拟合参数、外推数据需求测算及 NVIDIA DRIVE Sim 闭环 MDBF 实验细节，并核实了未覆盖主体 Marco Pavone 的学术与产业履历。
