---
title: "LEAP（Lean-as-Policy）：南洋理工 S-Lab 用 Lean 4 可行动作集与区间认证实现执行前可验证机器人控制"
type: blog_digest
sector: "具身智能"
source: "MMLab@NTU（S-Lab） · arXiv:2611.36564"
published_at: "2026-11-30"
raw_sha256: "6a9f0c986eb4634c9275f45627b93ea2a6366872335b78b564f7823f8b7af658"
material_version: "digest-material-6a9f0c986eb4634c9275f45627b93ea2a6366872335b78b564f7823f8b7af658@1"
origin_url: "https://arxiv.org/abs/2611.36564"
trigger_source: "SourceMind"
trigger_url: "https://mp.weixin.qq.com/s/5MNBdycw_d3VkBheGfKmPw"
trigger_title: "Lean as Policy：面向机器人控制的执行前可验证策略｜验完黎曼猜想，Lean切入具身智能"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.9134
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "LEAP / LEAP-Harness", "entity": "MMLab@NTU（S-Lab）", "mechanism": "LLM 作为 Formalizer 将任务目标 G、共享物理定律 P 与本体约束 E 写成 Lean 4 动作族，与偏好目标 J 解耦；无模型采样器在执行前求解并校验唯一关节指令。", "metric_or_tradeoff": "LIBERO-PRO 总成功率从 Claude Opus 5.5 直出 EEF 的 48.0% 提升至 95.0%（一次重规划）；任务受限于预编译定律库且改定律需重编。", "source_url": "https://arxiv.org/abs/2611.36564"}, {"layer_id": "sim_verification", "pattern_id": "closed_loop_verifier", "system": "LEAP Verifier & Exact Interval Checker", "entity": "MMLab@NTU（S-Lab）", "mechanism": "SAM 3 与 Depth Anything 3 输出区间信念 Theta，求解器、精确区间验证器与 Lean 4.19.0 内核共用编译约束；过宽时回退至 256 样本 Wilson 区间准入。", "metric_or_tradeoff": "RoboDojo 单检 41–95 ms（LIBERO-PRO 搜索 50.8 s），实机 30 条轨迹判别 30/30（Astra 2/30）；证书仅覆盖已声明定律与检查点。", "source_url": "https://arxiv.org/abs/2611.36564"}, {"layer_id": "data_acquisition", "pattern_id": "sim_synthetic_rl", "system": "LEAP Episode-to-Target Rule Filter", "entity": "MMLab@NTU（S-Lab）", "mechanism": "免训练规则按 manifest 与本体表将 AgiBot 录制回合转为带类型 Lean 目标（拟合容器半尺寸 ?h 与最大步长 ?s），执行前筛除帧间突跳等坏日志。", "metric_or_tradeoff": "6 项 AgiBot 任务接受 66.7%–100% 未见回合（N=100 校准后 709/503 达 97.9%/98.0%），58 条拒收含 15 条坏日志；跨物体泛化降至 88.2%。", "source_url": "https://arxiv.org/abs/2611.36564"}]
---

<a id="digest-6a9f0c986eb4634c"></a>
# LEAP（Lean-as-Policy）：南洋理工 S-Lab 用 Lean 4 可行动作集与区间认证实现执行前可验证机器人控制

2026-11-30 · MMLab@NTU（S-Lab） · arXiv:2611.36564 · 有来源缺口

[本地原件归档](../../../raw/6a9f0c986eb4634c9275f45627b93ea2a6366872335b78b564f7823f8b7af658) · 固定材料版本 `digest-material-6a9f0c986eb4634c9275f45627b93ea2a6366872335b78b564f7823f8b7af658@1` · [一手原站](https://arxiv.org/abs/2611.36564) · [触发线索（SourceMind）](https://mp.weixin.qq.com/s/5MNBdycw_d3VkBheGfKmPw)

## 观点

- 观点：LEAP 将机器人控制从大模型直猜单条轨迹改写为「Lean 4 编写带物理量纲的可行动作集 + 确定性区间算术认证」，在不引入微调策略权重下将 LIBERO-PRO 成功率由 48.0% 推至 95.0%，但数十秒级求解耗时与未开源源码构成当前工程边界。
- 定义：LEAP（[arXiv:2611.36564](https://arxiv.org/abs/2611.36564)）是南洋理工大学 S-Lab（MMLab@NTU）2026-11 提出的执行前可验证操作策略框架，用同一份编译约束贯通求解、验证与执行。
- 背景与归属：由 Weichen Fan、Ziwei Liu 等发表于 arXiv（CC BY 4.0），无外部商业资助披露；基准基线引自 2026-11 公开榜单，核心源码尚未开放。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1. LEAP defines all valid actions, picks one, and verifies it before execution…](assets/auto_pdf_6a9f0c98_fig1.webp)
![原论文 p.4 · Figure 2. LEAP-Harness. Five modules carry out the steps of Sec. 3; tabs name the age…](assets/auto_pdf_6a9f0c98_fig2.webp)
![原论文 p.4 · Figure 3. The robust feasible set. (a) Perception leaves a set Θ of scenes consistent…](assets/auto_pdf_6a9f0c98_fig3.webp)
![原论文 p.5 · Figure 4. Picking up a glass cup, empty and with water. (a) On the robot: three opera…](assets/auto_pdf_6a9f0c98_fig4.webp)
![原论文 p.6 · Figure 5. Trajectories to judge before execution. Columns show the end of each step.…](assets/auto_pdf_6a9f0c98_fig5.webp)
![原论文 p.7 · Figure 6. From recorded episodes to Lean targets. (a) An AgiBot episode of task 709…](assets/auto_pdf_6a9f0c98_fig6.webp)
![原论文 p.8 · Figure 7. TianJi Marvin humanoid arms. (a) One hand lifts the lid and holds it while…](assets/auto_pdf_6a9f0c98_fig7.webp)
<!-- primary-visual-gallery:end -->

## 可行动作集置顶与 LEAP-Harness 五模块流水线

传统 VLA、Agent 与 Code-as-Policies（CaP）直接输出单条轨迹或固定程序，只能在真机试错后发现违规。LEAP 将控制原语重构为「可行集 ⊇ 语义指令 ⊇ 单条轨迹」：感知不再以原始像素入模，而是转为带证据的物理量区间信念 Θ（如杯体质量 `[0.32, 0.40] kg`）；硬约束仅保留任务目标、物理定律与本体极限，在所有允许场景交集上定义鲁棒可行集，速度与路径等偏好仅作排序目标；Lean 4 在编译期拦截物理量纲混用，并将动作家族编译为无舍入误差的精确整数算术约束供求解、验证与执行三端共享。

LEAP-Harness 由五个模块闭环运行（仅形式化器调用语言模型，其余无模型参与，且禁止工具直接传关节目标）。感知模块默认用 Depth Anything 3 与 SAM 3 生成不可变传感器包，语言模型（基准用 Claude Opus 5.5，真机用 GPT-6 Astra）声明信念区间并调用共享定律库 `LeapLib` 编写 Lean 4 动作家族，按快/慢两档保真度编译。

共享定律库 `LeapLib`（Lean 4.19.0）零外部数学库依赖、零自定义公理，含 26 条物理定律、19 个源文件与 112 条定理，覆盖几何（`geom.point_in_box` 等 6 条）、运动学与时间（2 条）、接触（`contact.parallel_jaw` 等 7 条）、摩擦（`friction.coulomb_pinch` 等 4 条）、动力学（`dyn.newton_point` 等 5 条）与铰接机构（2 条）；换机器人仅需替换运动学与夹爪档案。

求解器与验证器先做全局区间估计快速证伪空可行集，再以局部搜索与正运动学回检提出候选；所有约束下界 ≥ 0 为鲁棒认证，信念过宽时经 N 次抽样与 Wilson 置信区间做概率准入；认证失败则回传冲突行与信念触发重观测或重规划（禁止改目标行）。诊断日志显示，LIBERO-PRO 单次求解涉及 97 条硬约束与 41,993 次行评估，耗时约 64.5 s；RoboDojo-Sim 单次 Lean 验证耗时 41–95 ms，关节跟踪误差 0.2–1.8 mm。

## 三大仿真基准、真机实测与数据集质检表现

零学习策略条件下，LEAP 在三套仿真基准、真机实验与离线数据转译中均跑出高分：

- LIBERO-PRO（200 置换实例，同用 Claude Opus 5.5）：直接输出末端位姿仅 48.0%（LIBERO-10 为 0.0%），微调 π0.5 的 PyRUA-Lean 为 87.0%，LEAP 开环 61.5%，1 次重规划跃至 95.0%（修正 67/77 个开环失败）。
- RoboDojo-Sim 与 RoboCasa365：RoboDojo-Sim（42 项双臂任务）零样本 73.8%（Gen. 72.5%、Prec. 78.8%、Long-Hor. 61.3%、Memory 91.7%、Open 70.0%），高于 Q0-Preview（68.87%）与 COAP（70.24%）；RoboCasa365 达 90.1%（Unseen 84.0%），领先 HexaShell（85.6%）。
- AgileX PiPER 真机与轨迹事前判别：空杯/满水杯对照中，加水后验证器自动拒收杯沿与杯柄抓法、仅放行侧抓；三项桌面球碗任务完成 13/15（GPT-6 Astra 仅 5/15）；30 条遥操作录屏事前判别达 30/30 全对（GPT-6 Astra 仅 2/30）。天机 Marvin 双臂人形亦复用同一定律库完成定性演示。
- AgiBot 数据集规则转译与质检：按规则转译 6 项任务，无需容器任务 532/543/597 未见回合通过率 99.5%–100%，需容器任务 709/503 在 100 样本校准后达 97.9%–98.0%；被拒收的 58 条中精准揪出 15 条含 20.4 cm 读数突跳的损坏记录。

| 对比维度 | VLA / Agent Harness | Code-as-Policies | LEAP（Lean-as-Policy） |
| --- | --- | --- | --- |
| 策略输出形态 | 隐式单条轨迹或逐次位姿 | 单一过程控制程序 | Lean 4 可行动作集家族 |
| 执行前规范校验 | 否（运行后发现成败） | 仅离线夹具测试 | 是（区间算术或内核证明） |
| 量纲检查与不确定性 | 隐含或点估计 | 点估计，无量纲检查 | 编译期量纲检查 + 显式区间信念 Θ |
| 大模型调用频次 | 每步或每次工具调用 | 0 至每代码单元 | 每动作家族一次（重规划才再调） |

## 交叉核查与口径边界

本工作台核查提示三项约束：其一，GitHub 仓库截至 2026-11-30 仅含 README，LeapLib、求解器与 Harness 源码未开源，暂无法审计全部 112 条定理；其二，RoboDojo-Sim 73.8% 为单种子每任务 10 回合（COAP 为三随机种子），各基线引自历史榜单未同环境重跑，且未统计全局平均求解耗时与 Token 消耗；其三，26 条定律对非刚体接触覆盖有限，证书仅担保离散检查点，64.5 s 级搜索尚难支撑高频实时伺服。

---

## 原文摘录与一手信源存证

> 南洋理工大学 S-Lab 团队提出 LEAP（Lean as Policy）\[1\]，把机器人控制的顺序反了过来，让机器人“先想清楚所有能做的，再动手”。
> — 原文摘录，文字段落 1；证据 `digest-material-6a9f0c986eb4634c9275f45627b93ea2a6366872335b78b564f7823f8b7af658-excerpt-1@1`

> 现有的 VLA 模型、Code-as-Policies 和人类遥操作都只先给出一条具体动作，执行了才知道行不行；LEAP 则先用形式化语言 Lean 4 写出任务允许的全部动作集合，再从中选出一条，在机械臂运动前完成验证。
> — 原文摘录，文字段落 2；证据 `digest-material-6a9f0c986eb4634c9275f45627b93ea2a6366872335b78b564f7823f8b7af658-excerpt-2@1`

一手材料：

- LEAP: Lean as Policy for Verifiable Robot Control (arXiv:2611.36564v1) · MMLab@NTU（S-Lab） · [原站](https://arxiv.org/abs/2611.36564) · [主体档案：MMLab@NTU（S-Lab）](../entities/labs/MMLab%40NTU%EF%BC%88S-Lab%EF%BC%89.md) / [主体档案：Weichen Fan](../entities/people/Weichen%20Fan.md) / [主体档案：Ziwei Liu](../entities/people/Ziwei%20Liu.md) · [本地原件](../../../raw/38a14e253abc4495fdf4001d0e8de25178934d0c099e50bc7aa2f03f662b20af)
  材料版本 `digest-material-38a14e253abc4495fdf4001d0e8de25178934d0c099e50bc7aa2f03f662b20af@1`；获取方式 `http_full_text`。
  > 1LEAP defines all valid actions, picks one, and verifies it before execution. (a) VLA models, Code-as-Policies (CaP) and human teleoperators each output a single trajectory q ( t ) , whose validity is found only by running it. — 原文提取
  > Abstract 1  Introduction 2  Related Work Vision-language-action models. Language-model agents for robot control. Code as policy. Constraints, planning, and formal methods. — 原文提取
- LEAP: Lean as Policy for Verifiable Robot Control — Project Page · MMLab@NTU（S-Lab） · [原站](https://lean-as-policy.github.io/) · [主体档案：MMLab@NTU（S-Lab）](../entities/labs/MMLab%40NTU%EF%BC%88S-Lab%EF%BC%89.md) · [本地原件](../../../raw/8a8926b44f041fa876ccb391627131a3dc7545c66d92e41c5ebc4002f3202ba5)
  材料版本 `digest-material-8a8926b44f041fa876ccb391627131a3dc7545c66d92e41c5ebc4002f3202ba5@1`；获取方式 `http_full_text`。
  > for Verifiable Robot Control. Define all valid actions in Lean, pick one, verify it, then run it once. — 原文提取
  > Baseball. Ball into the bowl, then the bowl onto the plate. — 原文提取
- WeichenFan/LEAP: Official Repository of LEAP · Weichen Fan / MMLab@NTU（S-Lab） · [原站](https://github.com/WeichenFan/LEAP) · [主体档案：Weichen Fan](../entities/people/Weichen%20Fan.md) · [本地原件](../../../raw/4083c3df84302d191e086c54b2505fa87e1e08f1822c792d2a6f92ee87c879b5)
  材料版本 `digest-material-4083c3df84302d191e086c54b2505fa87e1e08f1822c792d2a6f92ee87c879b5@1`；获取方式 `http_full_text`。
  > \*\*LEAP defines all valid actions, picks one, and verifies it before the robot moves.\*\* Vision-language-action models, code-as-policy agents and human teleoperators each produce a single trajectory, and whether it was right is found only by running it. — 原文提取
  > - \*\*Actions as a set, not a guess.\*\* Goal, physics and embodiment constraints describe every valid way to do the   task, such as a rim, handle or side grasp of a mug, without committing to one. — 原文提取

归属与范围：已由触发线索 SourceMind 公众号编译稿穿透至一手 arXiv 论文（2611.36564v1，2026-11-26 提交）、官方项目页 lean-as-policy.github.io 及 GitHub 仓库 WeichenFan/LEAP；核实核心源码目前处于 Code coming soon 尚未开源状态，并记录各评测集协议差异与定性演示边界。

来源缺口：

- `unavailable`：GitHub 官方仓库 WeichenFan/LEAP 当前（2026-11-30）仅包含 README 与 docs/assets，核心 Lean 4 物理定律库 LeapLib、LeapRuntime、区间求解器与 LEAP-Harness 框架源码尚标注为 Code coming soon，暂无法离线复现或审计全部 26 条执行定律与 112 条定理细节。 [线索](https://github.com/WeichenFan/LEAP)
- `not_disclosed`：论文 5.1 节空杯与装水玻璃杯对照明确标注为定性示意而非端到端认证执行（空杯抓法由操作者设定，满杯 6 cm 抬升与 3 cm Lean 检查后的夹爪开合度未经完整认证）；5.2 节 TianJi Marvin 双臂人形演示亦仅作定性展示，未披露成功率与试验次数。 [线索](https://arxiv.org/abs/2611.36564)
- `not_disclosed`：RoboDojo-Sim（73.8%）仅采用单一随机种子每任务 10 回合（共 420 回合）评测，而基线 COAP 为三随机种子均值；论文未系统披露三个公开仿真基准上的单回合平均求解墙钟耗时、LLM Formalizer Token 消耗与失败重规划次数分布。 [线索](https://arxiv.org/abs/2611.36564)

[返回赛道总览](../赛道总览.md#digest-6a9f0c986eb4634c) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
