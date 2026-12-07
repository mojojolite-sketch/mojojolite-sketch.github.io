# InternRobotics

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 核心定位与说明：—
- 关联账号与官方入口：
  - huggingface（InternRobotics）：[账号主页](https://huggingface.co/InternRobotics) · 登记对象 `digest-publisher-80a1c720f9be5e2276cc2240`

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [SageVLA-A2：统一多模态自回归推理，探索真机零样本指令跟随](../../blogs/SageVLA-A2%EF%BC%9A%E7%BB%9F%E4%B8%80%E5%A4%9A%E6%A8%A1%E6%80%81%E8%87%AA%E5%9B%9E%E5%BD%92%E6%8E%A8%E7%90%86%EF%BC%8C%E6%8E%A2%E7%B4%A2%E7%9C%9F%E6%9C%BA%E9%9B%B6%E6%A0%B7%E6%9C%AC%E6%8C%87%E4%BB%A4%E8%B7%9F%E9%9A%8F.md)

2026-12-07 · 来源：Shanghai AI Laboratory (Physical Intelligence Team) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/SageVLA-A2%EF%BC%9A%E7%BB%9F%E4%B8%80%E5%A4%9A%E6%A8%A1%E6%80%81%E8%87%AA%E5%9B%9E%E5%BD%92%E6%8E%A8%E7%90%86%EF%BC%8C%E6%8E%A2%E7%B4%A2%E7%9C%9F%E6%9C%BA%E9%9B%B6%E6%A0%B7%E6%9C%AC%E6%8C%87%E4%BB%A4%E8%B7%9F%E9%9A%8F.md) · [微信原件](../../../../raw/6887097a8b261fde1566f152c2e970d41b2c407fb93972bcb2831f67fc88e0c8) · 固定版本 `digest-material-6887097a8b261fde1566f152c2e970d41b2c407fb93972bcb2831f67fc88e0c8@1`

> SageVLA-A2 是由上海人工智能实验室物理智能中心开源的新一代具身操作基座模型。该模型以统一多模态自回归推理为核心，在单一视觉语言主干内对长程视觉历史、结构化文本推理、未来图像预测与离散动作进行联合建模，并辅以轻量级流匹配动作专家输出连续控制。

> 在四项定量真机零样本评测中，SageVLA-A2 综合均分达到 80.7%，较对齐训练后的 π0.5 的 40.9% 提升近一倍，亦显著优于 OpenWAM 的 16.1%。

关联一手材料：

- SageVLA-A2 - InternRobotics Collection（InternRobotics）· [原站](https://huggingface.co/collections/InternRobotics/sagevla-a2) · [本地原件](../../../../raw/f75c4edb1a1bc2cb0369cd05843704bcaa2d3d6dec71941b71f73049356f3174) · 版本 `digest-material-f75c4edb1a1bc2cb0369cd05843704bcaa2d3d6dec71941b71f73049356f3174@1`
  > InternRobotics 's Collections Collection actions RoboAtom SageVLA-A2 SageVLA-D0 EgoExplorer ІnternW0 InternW0-Δ InternVLA-A1.5 EBench World Model Humanoid Navigation Manipulation SageVLA-A2 updated 3 days — 原文提取


## 2. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：论文与开源仓库未披露 260,000 步（全局批次 1,600）预训练所使用的具体 GPU 卡数、集群总训练小时数及算力 FLOPs 消耗。（关联：[《SageVLA-A2：统一多模态自回归推理，探索真机零样本指令跟随》](../../blogs/SageVLA-A2%EF%BC%9A%E7%BB%9F%E4%B8%80%E5%A4%9A%E6%A8%A1%E6%80%81%E8%87%AA%E5%9B%9E%E5%BD%92%E6%8E%A8%E7%90%86%EF%BC%8C%E6%8E%A2%E7%B4%A2%E7%9C%9F%E6%9C%BA%E9%9B%B6%E6%A0%B7%E6%9C%AC%E6%8C%87%E4%BB%A4%E8%B7%9F%E9%9A%8F.md)）
- `not_disclosed`：对预训练未见本体 Galbot G1 仅在项目主页展示了零样本 IDM 未来帧预测的交互式推演，未披露闭环真机操作定量成功率测试结果。（关联：[《SageVLA-A2：统一多模态自回归推理，探索真机零样本指令跟随》](../../blogs/SageVLA-A2%EF%BC%9A%E7%BB%9F%E4%B8%80%E5%A4%9A%E6%A8%A1%E6%80%81%E8%87%AA%E5%9B%9E%E5%BD%92%E6%8E%A8%E7%90%86%EF%BC%8C%E6%8E%A2%E7%B4%A2%E7%9C%9F%E6%9C%BA%E9%9B%B6%E6%A0%B7%E6%9C%AC%E6%8C%87%E4%BB%A4%E8%B7%9F%E9%9A%8F.md)）
- `unavailable`：截至收录核查时，GitHub 仓库中的 RoboDojo、X2Real 与 WET-OP Bench 专项微调脚本及评测入口在 README TODO 列表中仍标注为即将发布（coming soon）。 [线索](https://github.com/Sage-PhysicalAI/SageVLA-A-series)（关联：[《SageVLA-A2：统一多模态自回归推理，探索真机零样本指令跟随》](../../blogs/SageVLA-A2%EF%BC%9A%E7%BB%9F%E4%B8%80%E5%A4%9A%E6%A8%A1%E6%80%81%E8%87%AA%E5%9B%9E%E5%BD%92%E6%8E%A8%E7%90%86%EF%BC%8C%E6%8E%A2%E7%B4%A2%E7%9C%9F%E6%9C%BA%E9%9B%B6%E6%A0%B7%E6%9C%AC%E6%8C%87%E4%BB%A4%E8%B7%9F%E9%9A%8F.md)）

- [《SageVLA-A2：统一多模态自回归推理，探索真机零样本指令跟随》](../../blogs/SageVLA-A2%EF%BC%9A%E7%BB%9F%E4%B8%80%E5%A4%9A%E6%A8%A1%E6%80%81%E8%87%AA%E5%9B%9E%E5%BD%92%E6%8E%A8%E7%90%86%EF%BC%8C%E6%8E%A2%E7%B4%A2%E7%9C%9F%E6%9C%BA%E9%9B%B6%E6%A0%B7%E6%9C%AC%E6%8C%87%E4%BB%A4%E8%B7%9F%E9%9A%8F.md)：已定位并穿透读取上游一手文献与开源仓库：arXiv 论文 2612.06090v1（2026-12-03 提交）、官方项目主页 sage-physicalai.github.io/sagevla-a2/、GitHub 代码仓 Sage-PhysicalAI/SageVLA-A-series 及 Hugging Face 模型集合 InternRobotics/SageVLA-A2-base 等，核实了网络架构、训练超参、数据配比、真机零样本前提条件及仿真基准数据。
