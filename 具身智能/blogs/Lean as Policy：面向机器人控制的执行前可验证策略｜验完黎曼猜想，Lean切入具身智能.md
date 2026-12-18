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
- 观点：LEAP 将机器人控制从大模型直猜单条轨迹改写为「Lean 4 编写带物理量纲的可行动作集 + 确定性区间算术认证」，在不微调策略权重下将 LIBERO-PRO 成功率由 48.0% 推至 95.0%，但数十秒级求解耗时与未开源源码构成当前工程边界。
- 定义：LEAP（arXiv:2611.36564）是南洋理工大学 S-Lab（MMLab@NTU）2026-11 提出的执行前可验证操作策略框架，用同一份编译约束贯通求解、验证与执行。
- 背景与归属：由 Weichen Fan、Ziwei Liu 等发表于 arXiv（CC BY 4.0），无外部商业资助披露；对比基线引自 2026-11 公开榜单，核心源码尚未开放。

<!-- primary-visual-gallery:begin -->
![原论文 p.1 · Figure 1. LEAP defines all valid actions, picks one, and verifies it before execution…](assets/auto_pdf_6a9f0c98_fig1.webp)
![原论文 p.4 · Figure 2. LEAP-Harness. Five modules carry out the steps of Sec. 3; tabs name the age…](assets/auto_pdf_6a9f0c98_fig2.webp)
![原论文 p.4 · Figure 3. The robust feasible set. (a) Perception leaves a set Θ of scenes consistent…](assets/auto_pdf_6a9f0c98_fig3.webp)
![原论文 p.5 · Figure 4. Picking up a glass cup, empty and with water. (a) On the robot: three opera…](assets/auto_pdf_6a9f0c98_fig4.webp)
![原论文 p.6 · Figure 5. Trajectories to judge before execution. Columns show the end of each step.…](assets/auto_pdf_6a9f0c98_fig5.webp)
![原论文 p.7 · Figure 6. From recorded episodes to Lean targets. (a) An AgiBot episode of task 709…](assets/auto_pdf_6a9f0c98_fig6.webp)
![原论文 p.8 · Figure 7. TianJi Marvin humanoid arms. (a) One hand lifts the lid and holds it while…](assets/auto_pdf_6a9f0c98_fig7.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照
物理世界中的机器人操作天然具有解的多样性。以最基础的拿起水杯为例，任务本身不存在唯一正确的动作：机械臂可以抓取杯柄、杯沿或杯身，并沿无数条无碰撞路径抬起，不同方案之间的差异仅体现在路径长度或安全余量等用户偏好上。从物理本质看，一个操作任务对应的是同时满足任务目标、接触物理规律与本体运动极限的轨迹集合。

现有主流控制范式却普遍过早坍缩到单一解，形成两类结构性痛点：
- 端到端 VLA 的 System 1 局限：传统 VLA 仅从演示数据中拟合「曾经出现过哪些轨迹」，缺乏对「动作因何成功」的物理因果建模；一旦部署现场出现场景排布、物体参数或机械臂本体偏移，策略成功率便迅速退化。
- 语言规划器与 Code-as-Policies（CaP）的事后试错局限：这类方法同样在执行前直接承诺单一动作序列或单一参数化控制程序，缺少执行前机械核验机制，物理违规只能在真机运行撞击或滑落后才能暴露。

LEAP 借鉴形式化数学证明器的分工逻辑重构了控制链路：在形式化数学中，语言模型虽然容易生成看似合理却包含漏洞的证明草稿，但 Lean 会机械核验每一步推导，确保所有通过编译的证明必然正确。将这一范式迁移至具身操作，LEAP 把「哪些动作在物理上可接受（由形式化系统机械核验）」与「在合法动作中挑选哪一个（由用户偏好目标函数优化）」彻底解耦。

## 可行动作集置顶与 LEAP-Harness 流水线
LEAP 将控制原语的抽象层级改写为「可行集 ⊇ 语义指令 ⊇ 单条轨迹」，把连续可行动作集置于决策顶端。以杯柄抓取为例，杯柄 1–2 cm 连续区间内的任意抓点均被显式表征为合法候选，使上层规划无需硬编码单一脆弱坐标。

在数学与工程实现上，LEAP 建立三项底层机制：
- 区间信念表征：感知输出被转化为带观测证据的物理量区间信念 Θ（例如杯体质量表征为 `[0.32, 0.40] kg`），显式承载传感器与物性不确定性。
- 硬约束与偏好分离：硬约束仅保留任务目标、物理定律与本体极限，并在所有允许场景的交集上定义鲁棒可行集；速度、路径长度等软偏好仅作为排序目标。
- 单一编译真源：Lean 4 在编译期直接拦截物理量纲混用错误，并将动作家族编译为无浮点舍入误差的精确整数算术约束，使求解、验证与执行三端共享同一份规范。

整套系统通过 LEAP-Harness 五模块闭环运行，其中仅形式化器调用语言模型，且架构硬性禁止工具直接下发关节目标：
1. 感知封装：默认组合 Depth Anything 3 与 SAM 3 生成不可变传感器包，作为后续物理推理的固定输入。
2. 形式化建模：语言模型（仿真基准用 Claude Opus 5.5，真机用 GPT-6 Astra）声明区间信念 Θ 并调用 `LeapLib` 编写 Lean 4 动作家族，按快/慢两档保真度完成编译。
3. 物理定律库 `LeapLib`：基于 Lean 4.19.0 构建，零外部数学库依赖、零自定义公理，包含 26 条物理定律、19 个源文件与 112 条定理（几何 6、运动学与时间 2、接触 7、摩擦 4、动力学 5、铰接机构 2）；跨本体迁移仅需替换运动学与夹爪档案。
4. 求解与双模认证：先以全局区间估计快速证伪空可行集，再通过局部搜索与正运动学回检提出候选动作；当全部硬约束下界 ≥ 0 时授予鲁棒认证，若信念区间过宽则通过 N 次抽样结合 Wilson 置信区间执行概率准入。
5. 冲突回传重规划：一旦校验失败，验证器向语言模型精确回传冲突约束行与对应信念区间，触发重新观测或重规划，同时禁止模型篡改任务目标行。

实测计算开销方面，LIBERO-PRO 单次求解涉及 97 条硬约束与 41,993 次行评估，耗时约 64.5 s；在 RoboDojo-Sim 中，单次 Lean 验证耗时 41–95 ms，真机级关节跟踪误差控制在 0.2–1.8 mm。

## 仿真、真机实测与架构横向对比
在三大仿真基准、真机操作与数据集质检场景中，LEAP 均展示了显著的执行前纠错与零样本泛化增益：
- LIBERO-PRO（200 个置换实例，Claude Opus 5.5）：直接输出末端位姿成功率为 48.0%（LIBERO-10 为 0.0%），微调 π0.5 的 PyRUA-Lean 达 87.0%；LEAP 开环即达 61.5%，引入 1 次重规划后跃升至 95.0%，成功修正 77 个开环失败中的 67 个。
- RoboDojo-Sim 与 RoboCasa365：在 RoboDojo-Sim（42 项双臂任务）上实现 73.8% 零样本成功率（Gen. 72.5%、Prec. 78.8%、Long-Hor. 61.3%、Memory 91.7%、Open 70.0%），高于 Q0-Preview（68.87%）与 COAP（70.24%）；在 RoboCasa365 达 90.1%（Unseen 84.0%），领先 HexaShell（85.6%）。
- AgileX PiPER 真机与轨迹事前判别：空杯与满水杯对照中，加水后验证器自动拒收杯沿与杯柄抓法、仅放行侧抓；三项桌面球碗任务完成 13/15（GPT-6 Astra 为 5/15）；30 条遥操作录屏执行前成败判别 30/30 全对（GPT-6 Astra 仅 2/30）。天机 Marvin 双臂人形复用同一套定律库完成定性演示。
- AgiBot 数据集规则转译与质检：按规则转译 6 项任务后，无需容器的任务 532/543/597 未见回合通过率达 99.5%–100%，需容器的任务 709/503 经 100 样本校准后达 97.9%–98.0%；在被拒收的 58 条轨迹中，系统精准揪出 15 条含 20.4 cm 读数突跳的损坏记录。

| 对比维度 | VLA / Agent Harness | Code-as-Policies | LEAP（Lean-as-Policy） |
| --- | --- | --- | --- |
| 策略输出形态 | 隐式单条轨迹或逐次位姿 | 单一过程控制程序 | Lean 4 可行动作集家族 |
| 执行前规范校验 | 否（运行后发现成败） | 仅离线夹具测试 | 是（区间算术或内核证明） |
| 量纲检查与不确定性 | 隐含或点估计 | 点估计，无量纲检查 | 编译期量纲检查 + 显式区间信念 Θ |
| 大模型调用频次 | 每步或每次工具调用 | 0 至每代码单元 | 每动作家族一次（重规划才再调） |

## 工程边界与可复现条件
尽管形式化认证显著抬升了操作成功率与安全性，LEAP 走向规模化部署仍面临三项明确工程约束：
1. 求解时延与实时伺服落差：虽然单次 Lean 校验可压缩至 41–95 ms，但复杂任务 97 条硬约束、41,993 次行评估带来的 64.5 s 级搜索耗时，目前仍适用于准静态规划与事前门禁，尚难直接支撑高频实时闭环伺服。
2. 物理定律覆盖面与离散担保：现有 26 条定律主要覆盖刚体几何、接触、摩擦、动力学与铰接机构，对柔性体、流体等非刚体接触覆盖有限；且证书当前仅对轨迹离散检查点提供数学担保。
3. 开源复现与标定门槛：在核心定律库与求解器开源前，外部团队无法复现 112 条定理与跨本体迁移流程；此外，容器类任务仍需 100 条样本校准方可达到约 98% 的通过率。

## 交叉核查与口径边界
本工作台核查：截至 2026-11-30，项目 GitHub 仓库仅含 README，LeapLib、求解器与 Harness 源码均未开源，暂无法审计全部 112 条定理；RoboDojo-Sim 的 73.8% 为单随机种子每任务 10 回合（COAP 为三随机种子），各对比基线均引自历史公开榜单未在同环境重跑，且论文未披露全局平均求解耗时与 Token 消耗。

本工作台推断：LEAP 短期最具确定性的工程落点在于离线大规模数据集质检（如剔除 20.4 cm 读数突跳）以及高价值真机任务的执行前安全护栏；在搜索耗时降至秒级并补齐非刚体定律前，它更适合与 VLA 策略协同构成「快直觉 + 慢认证」双系统架构。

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
