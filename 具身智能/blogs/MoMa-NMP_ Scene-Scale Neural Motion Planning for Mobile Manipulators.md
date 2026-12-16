---
title: "MoMa-NMP: Scene-Scale Neural Motion Planning for Mobile Manipulators"
type: blog_digest
sector: "具身智能"
source: "arXiv:2611.29913 · CMU (MoMa-NMP)"
published_at: "2026-11-23"
raw_sha256: "56516ec8569ee622c507dca60b5d09bc272b990c1ad7b12e6dda94a096788cc4"
material_version: "digest-material-56516ec8569ee622c507dca60b5d09bc272b990c1ad7b12e6dda94a096788cc4@1"
origin_url: "https://arxiv.org/abs/2611.29913v1"
trigger_source: "Deepak Pathak"
trigger_url: "https://arxiv.org/abs/2611.29913v1"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.6552
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "data_acquisition", "pattern_id": "sim_synthetic_rl", "system": "MoMa-DemoSmith", "entity": "Carnegie Mellon University (CMU)", "mechanism": "分两阶段合成房间级轨迹：先将 cuRobo 碰撞边距放宽至 4 mm 与 6 倍底盘速度上限做 40 Hz 全局寻路，再以 Geometric Fabrics 按 60 Hz 追踪未来 5 个全身关节路点生成高间隙动作块。", "metric_or_tradeoff": "累计生成 6,658,695 条全局轨迹（465.4 条/GPU-h 生成、36k/GPU-h 标注），使 BC 成功率从 47.0% 升至 64.8%", "source_url": "https://arxiv.org/abs/2611.29913v1"}, {"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "MoMa-NMP", "entity": "Carnegie Mellon University (CMU)", "mechanism": "8.70M 参数 PointNet++（12,288 点采样至 256 token）接 10 层编码/6 层解码 Transformer，输入左右乘 SE(3) 相对末端位姿差预测 5 步 10-DoF 增量，经 BC 与 16k 并行环境 Fabrics 特权蒸馏。", "metric_or_tradeoff": "仿真 9,937 题达 87.0%（BC-only 64.8%），真机 12 Hz 重规划 80 试达 77.5%；全遮挡矮障与未见椅子仍易碰撞", "source_url": "https://arxiv.org/abs/2611.29913v1"}]
---

<a id="digest-56516ec8569ee622"></a>
# MoMa-NMP: Scene-Scale Neural Motion Planning for Mobile Manipulators

2026-11-23 · arXiv:2611.29913 · CMU (MoMa-NMP) · 有来源缺口

[本地原件归档](../../../raw/56516ec8569ee622c507dca60b5d09bc272b990c1ad7b12e6dda94a096788cc4) · 固定材料版本 `digest-material-56516ec8569ee622c507dca60b5d09bc272b990c1ad7b12e6dda94a096788cc4@1` · [一手原站](https://arxiv.org/abs/2611.29913v1)

## 观点

- 观点：CMU 提出的 MoMa-NMP 首次在部分观测房间尺度移动操作中以 12 Hz 在线神经运动规划大幅反超传统规划器（未见真机 77.5% vs cuRobo 28.8%、RRTConnect 21.3%），关键在于 DemoSmith 666 万条高间隙轨迹合成与 16,384 并行环境特权蒸馏，但锁定手部姿态与缺自碰撞评测使其尚停留在无接触导航避障阶段。
- 定义：基于 PointNet++ 与 8.70M 参数 Transformer 的 10-DoF 全身（3 维全向底盘 + 7 轴机械臂）神经运动规划器，由两段式管线 MoMa-DemoSmith 生成 6,658,695 条轨迹并经 Geometric Fabrics 特权教师在策略蒸馏而成。
- 背景与归属：CMU Adam Kan、Deepak Pathak 于 2026-11-23 发布（arXiv:2611.29913）；属学术预印本，无商业硬件绑定，代码与 6.66M 数据集尚未开源。

<!-- primary-visual-gallery:begin -->
![原论文 p.2 · Fig. 1. MoMa-DemoSmith demonstration generation. (1) We generate diverse scenes with…](assets/auto_pdf_56516ec8_fig1.webp)
![原论文 p.4 · Fig. 2. MoMa-NMP combines point-cloud representations with the current robot state an…](assets/auto_pdf_56516ec8_fig2.webp)
![原论文 p.6 · Fig. 3. MoMa-NMP plans collision-free trajectories between compartments in large scen…](assets/auto_pdf_56516ec8_fig3.webp)
<!-- primary-visual-gallery:end -->

## MoMa-DemoSmith 数据管线与两阶段特权蒸馏

房间尺度移动操作需协调全向底盘与 7 轴臂穿越窄道、立柱并进出抽屉、微波炉与货架等受限腔室（compartments）。MoMa-DemoSmith 在 1–7 张桌面（单桌 0.8–1.0 m × 1.2–1.7 m，线形/圆形布局，0.33 概率增设高 0.15–1.5 m 立柱）内以 0.95/0.75 概率在内缩 8 cm 的封闭腔室采样起止位姿，并采用「宽松全局寻路 + 局部高间隙精修」两阶段合成：

全局路径与 Fabrics 60 Hz 重采样方面，在 120 场景 3,840 题基准（12 s 超时，RTX 4090）中，cuRobo（8 进程）虽单题求解率（28.4%）低于 OMPL RRTConnect（48.9%），但有效产出吞吐达 3.056 条/s（RRTConnect 1.642 条/s 的 1.86×）。管线将 cuRobo 碰撞缓冲收至 4 mm、底盘速度放宽 6×（1.5 m/s）以 40 Hz 寻路，再以 16 自由度 Geometric Fabrics 控制器按未来 5 路点 60 Hz 推演导出高间隙 5 步动作块；在 4 卡 RTX A5000 上全局吞吐 465.4 条/GPU-h、Fabrics 标注约 36,000 条/GPU-h，最终建成 6,658,695 条语料。
相对 SE(3) 架构与特权蒸馏方面，在 TidyBot++ 底盘、Franka Panda 臂与固定 LEAP Hand 上，将深度相机与 LiDAR 遮挡点云及本体点合并为 12,288 点，经 PointNet++ 压为 256 个 128 维 token，输入 8,696,082 参数 IMPACT 架构（10 层编码器 + 6 层解码器），并引入左右乘相对 SE(3) 差值 `Delta_base` 与 `Delta_eef` 预测未来 5 步 10-DoF 相对偏移。阶段一行为克隆（BC）经 360,301 步训练（起止 20 步 2× 过采样）；阶段二在 8 卡 RTX A6000（16,384 并行 60 Hz 环境）中由真值几何 Geometric Fabrics 教师纠偏 23 轮（13,800 更新）蒸馏至纯局部点云学生策略。

## 仿真、真机表现与关键消融

| 评测基准与方法 | 观测与先验条件 | 总体成功率 (%) | 腔室 / 复杂场景 (%) | 碰撞率与耗时备注 |
| --- | --- | --- | --- | --- |
| 仿真 9,937 题：MoMa-NMP (BC / 完整) | 局部深度 + LiDAR 渲染点云 | 64.8 / 87.0 | 腔室 56.6 / 84.4 | 碰撞由 34.1% 降至 12.3% |
| 仿真 9,937 题：cuRobo / RRTConnect | 真值几何 + 8 预计算目标 | 46.9 (3 s) / 85.3 (60 s) | 腔室 45.6 / 83.9 | RRT 平均 12.5 s/题；换单帧点云分别骤降至 6.5% / 8.6% |
| M2Diffuser 891 题：MoMa-NMP vs 官方 | 零样本局部点云 vs 真值完整点云 | 76.0 vs 23.2 | 无视碰撞 87.3 vs 27.8 | 评测容差 4 cm / 20° |
| 真机 80 试（10 未见场景 20 任务） | 12 Hz 在线局部 vs 单帧 60 s 离线 | 77.5 vs 28.8 / 21.3 | 16/20 胜 cuRobo，17/20 胜 RRT | 18 次失败全为碰撞（椅子与双盲区） |

消融证实四项关键因子：直接模仿原始 cuRobo 动作使 BC 成功率由 64.8% 跌至 47.0%；剔除相对 SE(3) 差值 `Delta_base`/`Delta_eef` 使 BC 暴跌至 27.5%；语料由 1.88M 扩至 6.66M 推动 BC 由 48.5% 升至 64.8%；真机 44 试消融显示训练期渲染遮挡将真机成功率由 54.5%（完整点云）提至 79.5%。

对比同门工作 Pixel-UMI（arXiv:2611.03647）依托人类可穿戴示范与在线 DAgger 解决带夹爪接触操作的路径，MoMa-NMP 证明纯程序化仿真场景生成叠加反应式 Geometric Fabrics 特权教师蒸馏，已足以在无接触长程全身导航与腔室避障任务中实现 12 Hz 实时闭环，显著压低对真实世界遥操作采集的依赖，也为后续把导航基础模型与精细灵巧手策略拼装为统一移动操作栈打下工程底座。

## 交叉核查与口径边界

本工作台核查确认仿真主表中 RRTConnect 85.3% 依赖现实不可得的真值几何、8 预设目标与 60 s 预算，换成单帧 5 cm 体素点云即暴跌至 8.6%；但 9,937 题仿真不计连杆自碰撞，真机 80 试全程锁定 LEAP Hand 未测抓握负载与接触式开门。本工作台推断，MoMa-NMP 验证了无接触全身避障的纯仿真蒸馏上限，但接触操作与开源复现仍待补齐。

---

## 原文摘录与一手信源存证

> Mobile manipulators operating in homes and other complex environments must coordinate their base and arm over long horizons, navigating around obstacles, through narrow passages, and between constrained workspaces.
> — 原文摘录，文字段落 1；证据 `digest-material-56516ec8569ee622c507dca60b5d09bc272b990c1ad7b12e6dda94a096788cc4-excerpt-1@2`

> We train MoMa-NMP on these demonstrations through behavior cloning (BC) followed by privileged on-policy distillation, achieving 87.0% success on our simulation benchmark and 77.5% across 80 trials in unseen real-world scenes.
> — 原文摘录，文字段落 2；证据 `digest-material-56516ec8569ee622c507dca60b5d09bc272b990c1ad7b12e6dda94a096788cc4-excerpt-2@2`

一手材料：

- MoMa-NMP: Scene-Scale Neural Motion Planning for Mobile Manipulators (arXiv:2611.29913v1) · Carnegie Mellon University (CMU) · [原站](https://arxiv.org/abs/2611.29913v1) · [主体档案：Carnegie Mellon University (CMU)](../entities/labs/Carnegie%20Mellon%20University%20%28CMU%29.md) / [主体档案：Adam Kan](../entities/people/Adam%20Kan.md) / [主体档案：Deepak Pathak](../entities/people/Deepak%20Pathak.md) · [本地原件](../../../raw/28315bc7f340c8d898612da0475cd4444396bdbd1a3fd2fb235b21e243025e3c)
  材料版本 `digest-material-28315bc7f340c8d898612da0475cd4444396bdbd1a3fd2fb235b21e243025e3c@1`；获取方式 `http_pdf`。
  > Abstract— Mobile manipulators operating in homes and other complex environments must coordinate their base and arm over long horizons, navigating around obstacles, through narrow passages, and between constrained workspaces. — PDF p.1
  > pipeline for room-scale mobile manipulation. DemoSmith first procedurally constructs multi-workspace environments with dense obstacles and constrained start and goal regions. — PDF p.1
- MoMa-NMP Project Page (Real-World Videos & Overview) · Adam Kan · [原站](https://adamhkan.com/moma-nmp/) · [主体档案：Adam Kan](../entities/people/Adam%20Kan.md) · [本地原件](../../../raw/58b6b11fba01a26da216b38e7fb347bcf480ca2f413a162b62548121c2ebea5e)
  材料版本 `digest-material-58b6b11fba01a26da216b38e7fb347bcf480ca2f413a162b62548121c2ebea5e@1`；获取方式 `http_full_text`。
  > Closed-loop whole-body motion planning from partial depth and LiDAR observations. — 原文提取
  > Mobile manipulators operating in homes and other complex environments must coordinate their base and arm over long horizons, navigating around obstacles, through narrow passages, and between constrained workspaces. — 原文提取

归属与范围：已获取并核验 arXiv:2611.29913v1 官方 17 页完整论文 PDF（含正文、Tables I-XVIII 及 Appendix A-E）与官方项目主页 adamhkan.com/moma-nmp/。完整拆解 MoMa-DemoSmith 两阶段数据管线（cuRobo 宽松全局路径发现 + Geometric Fabrics 60 Hz 五步动作块局部避障标注，共 6,658,695 条轨迹）、MoMa-NMP 8.70M 参数 PointNet++ 与 Transformer 架构（SE(3) 左右乘相对目标表征 + BC + 16,384 并行环境特权在策略蒸馏）、9,937 题仿真评测（87.0% vs RRTConnect 85.3% / cuRobo 46.9% / M2Diffuser 23.2%）及 10 个未见真机场景 80 次试验（77.5% vs cuRobo 28.8% / RRTConnect 21.3%）；显式登记开源代码与数据集尚未公开及基准不计自碰撞等来源边界。

来源缺口：

- `unavailable`：截至 2026-11-23 论文 v1 及项目主页 adamhkan.com/moma-nmp/ 均未公布 GitHub 训练/推理代码仓及 6.66M MoMa-DemoSmith 轨迹数据集下载链接，第三方独立复现条件尚未具备。 [线索](https://adamhkan.com/moma-nmp/)
- `not_disclosed`：9,937 题仿真主基准明确不计机器人连杆自碰撞（robot link-link self-collision is not scored），且真机 80 次试验仅覆盖 LEAP Hand 固定姿态下的 10-DoF 底盘+机械臂到达任务，未包含接触式抓放与动态障碍物。 [线索](https://arxiv.org/abs/2611.29913v1)

[返回赛道总览](../赛道总览.md#digest-56516ec8569ee622) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
