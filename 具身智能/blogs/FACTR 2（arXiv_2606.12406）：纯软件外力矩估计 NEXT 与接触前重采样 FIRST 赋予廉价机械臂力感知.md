---
title: "FACTR 2（arXiv:2606.12406）：纯软件外力矩估计 NEXT 与接触前重采样 FIRST 赋予廉价机械臂力感知"
type: blog_digest
sector: "具身智能"
source: "arXiv:2606.12406v2 (CMU / FACTR 2)"
published_at: "2026-06-10"
raw_sha256: "d529a359c174ec40df593b63c99e03b8316c97bb8033d7c430f4c62b79ad9b74"
material_version: "digest-material-d529a359c174ec40df593b63c99e03b8316c97bb8033d7c430f4c62b79ad9b74@1"
origin_url: "https://arxiv.org/abs/2606.12406v2"
trigger_source: "Jason Jingzhou Liu"
trigger_url: "https://arxiv.org/abs/2606.12406v2"
trigger_title: "FACTR 2: Learning External Force Sensing for Commodity Robot Arms Improves Policy Learning"
user_comments: ""
status: "needs_research"
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
---

<a id="digest-d529a359c174ec40"></a>
# FACTR 2（arXiv:2606.12406）：纯软件外力矩估计 NEXT 与接触前重采样 FIRST 赋予廉价机械臂力感知

2026-06-10 · arXiv:2606.12406v2 (CMU / FACTR 2) · 待补一手材料

[本地原件归档](../../../raw/d529a359c174ec40df593b63c99e03b8316c97bb8033d7c430f4c62b79ad9b74) · 固定材料版本 `digest-material-d529a359c174ec40df593b63c99e03b8316c97bb8033d7c430f4c62b79ad9b74@1` · [一手原站](https://arxiv.org/abs/2606.12406v2)

## 观点

- 观点：FACTR 2 通过纯软件外力矩估计 NEXT 与预接触重采样 FIRST，==用 10 分钟空载数据赋予廉价机械臂力感知并将长程任务进度提升超 17%==。
- 定义：研究对象为 Steven Oh、Jason Jingzhou Liu、Tony Tao、Ruslan Salakhutdinov 与 Deepak Pathak 等学者发布的论文 arXiv:2606.12406v2（2026-06-10 初版，2026-08-12 修订版）。
- 背景与归属：卡内基梅隆大学（CMU）机器人研究团队学术论文，已开源视频演示与代码，面向低成本通用机械臂的接触密集型操作落地。

## 机制与实证展开

接触密集型操作（如插拔、擦拭、装配）高度依赖力反馈，但市面上绝大多数廉价消费级与轻型工业机械臂因成本限制均未配备专用关节力矩或六维力传感器。传统的无传感器动力学建模方法需要繁琐的系统辨识，且极易受电机死区、力矩脉动与摩擦滞回等非线性效应干扰。

FACTR 2 提出的第一项核心组件名为 NEXT（Neural External Torque Estimation）。其核心思路非常简洁：在无外部接触的自由空间中采集仅 10 分钟的机械臂空载运动数据，此时电机实测电流力矩即等于空载动力学力矩；团队将一段历史窗口内的关节位置、速度及期望位置误差输入轻量级 LSTM 网络，耗时仅 1 分钟完成 L2 回归训练，从而隐式吸收了摩擦记忆、滞回与控制器跟踪特性。部署时，实测电机力矩与 NEXT 预测空载力矩之差即为外部接触力矩。

跨硬件实测数据极具说服力。在售价 3 万美元以上的 Franka 机械臂上，NEXT 在接触阶段的外部力矩 L1 误差为 0.547 ± 0.348 Nm，较同类学习基线 FILIC（4.395 Nm）误差降低 87.6%，也显著优于扰动观测器（1.471 Nm）；甚至在自由空间下，NEXT 的噪声水平（0.414 Nm）低于 Franka 自带专用力矩传感器（0.449 Nm）。在售价仅 2,500 美元、无任何力传感器的 AgileX Piper 机械臂上，NEXT 的自由空间 L1 误差低至 0.018 ± 0.012 Nm，精度超过物理模型基线 10 倍以上，验证了该方法横跨 12 倍硬件价差谱系的泛化能力。

更具工程启发的是第二项组件 FIRST（Force-Informed Re-Sampling Training）。作者通过失败案例归因发现，接触密集型策略失败最集中的区间出现在接触发生前约 1 秒的预接触（pre-contact）精细对齐窗口，以及接触后的微调阶段。FIRST 在完全不改变流匹配（flow-matching）策略网络架构、也不新增任何示范数据的前提下，仅利用 NEXT 识别出的阶段标签在行为克隆训练中对预接触与接触片段进行加权过采样。在五项真实长程任务中，单独对预接触阶段进行 5 倍上采样即可取得 0.818 的平均任务进度，显著高于仅上采样接触阶段（0.670），整体较既有受力感知策略提升超过 17%。

## 产业含义与边界

论文附录中的一项消融实验（Table 9）具有极强的产业落地价值：即便在推理阶段完全不向策略网络输入实时力估计值，仅在离线训练阶段用 NEXT 为既有历史示范数据打上预接触与接触阶段标签并进行 FIRST 重采样，依然能够显著提升标准行为克隆的表现。这意味着所有已积累海量遥操作轨迹的机器人团队，无需重采数据或改造现有传感器硬件，即可直接利用这一数据筛选策略盘活存量数据集。

该方法的边界在于，NEXT 依赖机械臂在自由空间中的电机电流可观测性与重复性；当机械臂长期高负载运行导致减速器磨损、温升摩擦漂移，或末端频繁更换不同重量工具时，空载模型需要重新采集 10 分钟数据微调，其在线自适应能力仍待后续工程验证。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 Contact-rich manipulation requires force sensitivity, but many robot arms lack dedicated force sensors due to their high cost.
> — 原文摘录，文字段落 1；证据 `digest-material-d529a359c174ec40df593b63c99e03b8316c97bb8033d7c430f4c62b79ad9b74-excerpt-1@1`

归属与范围：已核实 arXiv:2606.12406v2 摘要（2026-06-10 提交、08-12 修订）及论文正文表 1/表 2/表 5/表 9 定量数据，确认 NEXT 在 Franka 与 AgileX Piper 上的 L1 误差、FIRST 5 倍接触前上采样及 17% 以上任务进度提升。

来源缺口：

- `not_disclosed`：当前验证覆盖 AgileX Piper、YAM、Nero 与 Franka 四类机械臂及五项实验室长程操作任务，尚未披露在重载工业变负载工况或长期齿轮磨损漂移后的重校准频率与鲁棒性边界。
- `unavailable`：一手获取失败：FACTR 2: Learning External Force Sensing for Commodity Robot Arms Improves Policy Learning (arXiv:2606.12406v2) (ValueError) [线索](https://arxiv.org/abs/2606.12406v2)

[返回赛道总览](../赛道总览.md#digest-d529a359c174ec40) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
