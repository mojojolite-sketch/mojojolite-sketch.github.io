---
title: "ALV（Action-Language-Vision）：清华、北大与银河通用倒置 VLA 范式的三阶段人形全身智能框架"
type: blog_digest
sector: "具身智能"
source: "Tsinghua University · Peking University · Galbot (arXiv:2611.37854)"
published_at: "2026-12-01"
raw_sha256: "e265cf8aa968a2a1ca2997d8f82b7863ec444b4de3f7d15b7ab74dd82d98b8a8"
material_version: "digest-material-e265cf8aa968a2a1ca2997d8f82b7863ec444b4de3f7d15b7ab74dd82d98b8a8@1"
origin_url: "https://arxiv.org/abs/2611.37854v1"
trigger_source: "SourceMind"
trigger_url: "https://mp.weixin.qq.com/s/kuPzuoctuGFo19P4i87lRg"
trigger_title: "清华、北大与银河通用提出ALV：把VLA倒过来，从动作开始构建全身智能"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.9579
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "ALV (Action-Language-Vision)", "entity": "Galbot (银河通用)", "mechanism": "先用跟踪器过滤的可执行轨迹训练 4 流 RVQ 词表（304 维 / 638 bits），再以冻结 Qwen3-VL 前 16 层配 32 层 DiT 生成动作，最后迁移至头腕视觉 VLA。", "metric_or_tradeoff": "Noitom 执行 MPJPE 12.08 mm（因果版 12.78 mm vs 参考 12.01 mm），100 N 推力跌倒率 0.0%；Vision 代码未开源。", "source_url": "https://arxiv.org/html/2611.37854v1"}, {"layer_id": "dexterity_tactile", "pattern_id": "humanoid_whole_body", "system": "ALV-L-S 滚动重规划与有界前瞻解码器", "entity": "Galbot (银河通用)", "mechanism": "每 0.56 s 重规划 3.2 s 窗口并锁定 0.96 s 已提交前缀（d=7 + l=3 <= 12），配切换链与自回放后训练实现运动中改指令。", "metric_or_tradeoff": "SwitchBench 周期/中断规则成功率 40.0%/48.8%（参考上限 88.6%）；周期首次生效耗时 1.22 s（中断 0.80 s）。", "source_url": "https://github.com/GalaxyGeneralRobotics/ALV"}]
---

<a id="digest-e265cf8aa968a2a1"></a>
# ALV（Action-Language-Vision）：清华、北大与银河通用倒置 VLA 范式的三阶段人形全身智能框架

2026-12-01 · Tsinghua University · Peking University · Galbot (arXiv:2611.37854) · 有来源缺口

[本地原件归档](../../../raw/e265cf8aa968a2a1ca2997d8f82b7863ec444b4de3f7d15b7ab74dd82d98b8a8) · 固定材料版本 `digest-material-e265cf8aa968a2a1ca2997d8f82b7863ec444b4de3f7d15b7ab74dd82d98b8a8@1` · [一手原站](https://arxiv.org/abs/2611.37854v1) · [触发线索（SourceMind）](https://mp.weixin.qq.com/s/kuPzuoctuGFo19P4i87lRg)

## 观点
- 观点：==ALV 将全身跟踪器物理可执行性前移为四流 RVQ 动作潜空间的构造约束，按 Action、Language、Vision 倒序预训练显==著压低跌倒率并抬升少样本 VLA 迁移上限，但视觉后训练代码与数据尚未开源。
- 定义：ALV（arXiv:2611.37854）是面向人形机器人的自底向上全身智能框架，先学可执行动作词表，再学语言条件流式重规划策略，最后迁移至视觉条件全身控制。
- 背景与归属：清华大学、北京大学与商业具身企业银河通用（Galbot）2026-11-27 联合发布（通讯作者 He Wang、Li Yi），开源了 Action 分词器与 Language 阶段代码（Apache 2.0）。

<!-- primary-visual-gallery:begin -->
![原论文 p.2 · Figure 1 Whole-body intelligence from the body up. ALV progressively learns Action, L…](assets/auto_pdf_e265cf8a_fig1.webp)
![原论文 p.3 · Figure 2 ALV builds whole-body intelligence from the body up. (1) Action: tracker-ver…](assets/auto_pdf_e265cf8a_fig2.webp)
![原论文 p.4 · Figure 3 Interactive whole-body control through rolling motion plans. Real-robot fram…](assets/auto_pdf_e265cf8a_fig3.webp)
![原论文 p.8 · Figure 4 Grounding instructions in real scenes. After vision post-training on teleope…](assets/auto_pdf_e265cf8a_fig4.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照
主流视觉-语言-动作模型（VLA）与世界动作模型通常先继承视觉语言大模型的语义先验，再依靠稀缺的机器人遥操作示教同步学习感知与双足全身平衡。论文引言指出，固定底座机械臂在执行中往往可以停顿、犹豫或中途修正轨迹而不失稳，但执行动态动作的人形机器人没有这种容错空间：平衡、足底接触或躯干运动的微小误差都会累积为失稳与跌倒，许多运动学上看似合理的动作序列在物理上根本无法可靠执行。

对人形机器人而言，动作的物理可执行质量是行为成功的前置前提。在旧范式下，稀缺的带视觉遥操作数据被迫同时承担视觉对齐与双足平衡学习，微小预测偏差即会触发跌倒；而既有动作分词器又受制于高延迟（如 SONIC tokens 与 MotionBricks 延迟达 1,000–2,133 ms）或高死码率（同码率 FSQ 死码率达 35%），直接预测原始 71 维状态则会显著放大动作跃度与足底滑移。

ALV 按自底向上的数据可得性梯度重构预训练次序：纯人体动作数据最为充裕，带文本标注的动作-语言数据次之，带视觉观测的机器人遥操作数据最为稀缺。通过将物理可执行性前移为底层动作潜空间的构造约束，ALV 实现了稳定运动控制与高层语义、视觉对齐的逐级解耦。

## 三阶段倒置范式与四流可执行 RVQ 词表
遵循数据可得性梯度，ALV 按 Action、Language、Vision 倒序推进三阶段训练：
- Action 阶段（怎么动）：将 2,530 小时自采人体动捕数据重定向至 Unitree G1（50 Hz），在 MuJoCo 中交由冻结全身跟踪器 Humanoid-GPT 实际执行，仅保留稳定达标的真实执行轨迹训练四流 RVQ 动作词表，把物理可执行性固化进潜空间。
- Language 阶段（做什么）：在 1,175 小时文本标注动作数据（自采数据加 OMG、MotionMillion 子集）上训练语言条件流匹配扩散策略，习得全身语义动作生成与在线指令切换。
- Vision 阶段（去哪做）：迁移 Language 阶段生成式主干，以预训练 Qwen3-VL 主干提供头部与腕部相机的视觉上下文，通过门控交叉注意力（gated cross-attention）注入迁移后的生成式主干，并适配输出原生机器人动作，使视觉对齐直接建立在既有运动先验之上，在少量遥操作数据上微调即可落地。

Action 词表将全身状态拆分为根节点（64 维）、下肢（96 维）、上肢（128 维）与足底接触（16 维）四条码本流，拼为每 80 ms 一行的 304 维潜向量（65 个离散码、638 bits）；为满足在线控制延迟要求，团队将 7 行上下文解码器（560 ms 前瞻）蒸馏为 3 行因果解码器 ALV RVQ-L3（240 ms 前瞻）。在 TK-test（15.5 小时）上，ALV RVQ 关节 MAE 仅 2.53×10⁻³ rad、接触 F1 达 0.9993、死码率 0%，通过 46/47 项门禁（同码率 FSQ 死码率 35%）。在仅给初始根锚点的编解码-跟踪闭环中，ALV RVQ 在 Noitom、LAFAN1-G1 与 OmniRetarget 上执行 MPJPE 分别为 12.08 / 71.55 / 37.38 mm，贴近真值直接跟踪（12.01 / 72.84 / 33.08 mm），明显优于高延迟的 SONIC tokens 与 MotionBricks；直接预测原始 71 维状态的跃度为 ALV 隐空间的 53–87 倍、足底滑移为 11–21 倍。

## 流式重规划、跨跟踪器鲁棒性与视觉迁移实测
Language 阶段采用冻结 Qwen3-VL-2B-Instruct 前 16 层语言层配 32 层 DiT 流匹配动作头（32 步 Euler 积分）。在 Noitom test 上达 FID 0.088、R@3 90.4%；在 100 N 水平随机推力下，5 倍时长开环与闭环最低成功率分别为 98.8% 与 98.6%，最大跌倒率 0.0%（基线 ARDY-G1、Kimodo、OMG 跌倒率为 2.2%–63.2%）。同一策略切换至 Humanoid-GPT、SONIC 与 ScaleBFM 三套底层跟踪器，5 倍时长成功率稳定在 98.4%–100.0%；推力增至 300 N 强干扰时仍维持 95.6%–99.9%。部署端每 0.56 s 重规划一个 3.2 s 窗口并保留前 0.96 s 已提交前缀（RTX 4090 全链路延迟约 494.5 ms）；经 3 万步切换链与自预测 roll-in 后训练（零增参）得到的 ALV-L-S，在 SwitchBench 周期/中断切换规则成功率由 26.6%/35.8% 升至 40.0%/48.8%。

Vision 阶段迁移 ALV-L 权重并经门控交叉注意力接入视觉上下文后：在 HumanoidArena（7 任务 × 60 回合）总成功率由随机初始化的 62.4% 升至 79.0%（+16.7 pp，跌倒率 5.5% 降至 3.8%），领先 HuGe-GR00T（66.7%）与 π0.5（51.2%），仅次于 WB-WAM（81.9%）；在 SIMPLE（360 回合）完成 239/360（66.4%，随机初始化 165/360）；在物理 Unitree G1 11.1 小时遥操作数据的 4 项家务单任务测试（各 5 次）中完成 15/20 次（同数据 GR00T N1.7 动作头为 10/20 次），全部 40 次真机运行零跌倒。

| 阶段/基准 | ALV 表现 | 主要对照基线 | 关键差距与边界 |
| --- | --- | --- | --- |
| Action 闭环 (Noitom) | Exec. MPJPE 12.08 mm（因果 L3 12.78 mm） | MotionBricks 22.29 mm / SONIC 43.70 mm | 仅给初始根锚点，240–560 ms 延迟显著更低 |
| Language 100 N 推力 5× | 开/闭环 98.8%/98.6%，跌倒率 0.0% | ARDY-G1/Kimodo/OMG 跌倒 2.2%–63.2% | 跨三套跟踪器 5× 成功率 98.4%–100.0% |
| SwitchBench 指令切换 | ALV-L-S 周期 40.0% / 中断 48.8% | ALV-L 26.6% / 35.8% | 切换响应间隔仅在仿真测得，真机未测 |
| Vision（HumanoidArena / G1） | 79.0% / 真机 15/20 次 | 随机初始化 62.4% / GR00T N1.7 10/20 次 | 真机为单任务独立微调、每项仅 5 次 |

## 工程边界与可复现条件
ALV 在 Apache 2.0 协议下开源了 Action 分词器与 Language 阶段代码，外部团队可基于公开动作集（如 OMG、MotionMillion 子集）或自有动捕数据复现四流 RVQ 词表与跨跟踪器流匹配策略。但完整端到端复现存在三项明显门槛：其一，2,530 小时自采动捕数据、11.1 小时真机遥操作数据及 Vision 后训练管线尚未开源；其二，SwitchBench 切换响应延迟（1.22 s / 0.80 s）仅在仿真时钟下测得，真机切换延迟尚未实测；其三，物理 G1 家务评测采用单任务独立微调且每项仅 5 次测试，尚缺统一多任务视觉策略与未见物体泛化证据。

## 交叉核查与口径边界
本工作台核查显示三项开放与实证边界：其一，GitHub 仅开源 Action 与 Language 阶段代码，Vision 后训练管线、2,530 小时自采动捕与 11.1 小时真机遥操作数据未开放；其二，SwitchBench 切换延迟（1.22 s / 0.80 s）仅在仿真时钟下测得，论文附录明确注明物理 G1 未实测；其三，物理 G1 家务为单任务独立微调、每项仅 5 次窄样本测试，缺跨任务统一策略与未见物体泛化证据。本工作台推断，ALV 已验证先构造物理可执行潜空间再接入语义与视觉对压低跌倒率的结构性收益，但端到端视觉泛化上限仍高度受制于未开源的真机遥操作数据与统一多任务微调方案。

---

## 原文摘录与一手信源存证

> 清华大学、北京大学与银河通用提出的 ALV，把人形机器人的学习顺序倒了过来：先学会稳定地运动，再根据文字指令做动作，最后结合相机完成眼前的任务。动作、语言、视觉，正好对应 ALV 的三个阶段。
> — 原文摘录，文字段落 1；证据 `digest-material-e265cf8aa968a2a1ca2997d8f82b7863ec444b4de3f7d15b7ab74dd82d98b8a8-excerpt-1@1`

> 为什么重要：要采集一段人形机器人能用的示范，既要让双臂、双腿和躯干配合起来，也要保证平衡和接触稳定。这样的数据很难大量获得。ALV 先利用更丰富的人体动作学会运动，再用稀缺的视觉示范教机器人做具体任务，让已有的全身运动能力成为后续 VLA 学习的基础。
> — 原文摘录，文字段落 2；证据 `digest-material-e265cf8aa968a2a1ca2997d8f82b7863ec444b4de3f7d15b7ab74dd82d98b8a8-excerpt-2@1`

一手材料：

- ALV: Advancing Whole-Body Intelligence in Reverse, from Action to Language to Vision (arXiv:2611.37854) · Tsinghua University · Peking University · Galbot · [原站](https://arxiv.org/html/2611.37854v1) · [主体档案：Galbot (银河通用)](../entities/companies/Galbot%20%28%E9%93%B6%E6%B2%B3%E9%80%9A%E7%94%A8%29.md) / [主体档案：Peking University](../entities/labs/Peking%20University.md) / [主体档案：Tsinghua University](../entities/labs/Tsinghua%20University.md) · [本地原件](../../../raw/26824771b76648e4fd9d976d7b6f3602e004be7929f1ba2ed0fb37f9c89b7462)
  材料版本 `digest-material-26824771b76648e4fd9d976d7b6f3602e004be7929f1ba2ed0fb37f9c89b7462@2`；获取方式 `http_full_text`。
  > Vision-language-action and world-action models have advanced robotic manipulation by learning from large-scale demonstrations. — 原文提取
  > ALV progressively learns Action, Language, and Vision: how to move, what to do, and where to act. — 原文提取
- ALV Project Page: Advancing Whole-Body Intelligence in Reverse · Tsinghua University · Peking University · Galbot · [原站](https://galaxygeneralrobotics.github.io/alv/) · [主体档案：Galbot (银河通用)](../entities/companies/Galbot%20%28%E9%93%B6%E6%B2%B3%E9%80%9A%E7%94%A8%29.md) · [本地原件](../../../raw/b1724b666f328b314ea48fc38a25927bac2d4c3ca3fe3a7f713dc06d39a8c460)
  材料版本 `digest-material-b1724b666f328b314ea48fc38a25927bac2d4c3ca3fe3a7f713dc06d39a8c460@2`；获取方式 `http_full_text`。
  > A flow-matching diffusion transformer learns to generate motion in this space from 1,175 h of captioned motion, acquiring a broad repertoire of whole-body behaviors without visual demonstrations. — 原文提取
- GalaxyGeneralRobotics/ALV Official GitHub Repository · Tsinghua University · Peking University · Galbot · [原站](https://github.com/GalaxyGeneralRobotics/ALV) · [主体档案：Galbot (银河通用)](../entities/companies/Galbot%20%28%E9%93%B6%E6%B2%B3%E9%80%9A%E7%94%A8%29.md) · [本地原件](../../../raw/9f0f5f60d9199281d49ebc5bcf0f734f2b88a8185b1a714af77a7274b15f340b)
  材料版本 `digest-material-9f0f5f60d9199281d49ebc5bcf0f734f2b88a8185b1a714af77a7274b15f340b@3`；获取方式 `http_full_text`。
  > realized trajectories: an action space grounded in what the robot can actually perform. — 原文提取
  > and post-trained on scarce teleoperated demonstrations, so visual grounding builds on an established motion prior. — 原文提取

归属与范围：已穿透核验 arXiv:2611.37854v1（含正文及 Appendix A–C / Table S1–S11 全文）、官方项目页及 GitHub 仓库 GalaxyGeneralRobotics/ALV。核实全部实验数值（12.08 mm / 12.78 mm MPJPE、Noitom R@3 90.4、SwitchBench 40.0%/48.8%、HumanoidArena 79.0%、SIMPLE 239/360、物理 G1 四任务 4/5、4/5、5/5、2/5），同时确认 GitHub 暂未释放 Vision 阶段代码与私有数据集，物理 G1 切换延迟未量化，SIMPLE 核心五任务 L0–L2 仍落后 Holo-M / λ0 / Ψ0 等同业方法。

来源缺口：

- `not_disclosed`：GitHub 官方仓库 GalaxyGeneralRobotics/ALV 明确声明仅开源 Action 分词器与 Language 阶段（ALV-L / ALV-L-S）代码，Vision 阶段后训练代码（HumanoidArena / SIMPLE / 真机家务 VLA 管线）未包含在本次开源发布中，且自采 2,530 小时人体动捕数据与 11.1 小时物理 G1 遥操作数据未公开下载。 [线索](https://github.com/GalaxyGeneralRobotics/ALV)
- `not_disclosed`：SwitchBench 在线指令切换耗时（周期 1.22 秒、中断 0.80 秒）仅在仿真 Humanoid-GPT 时钟下测得，论文 Appendix C.5 明确披露物理 Unitree G1 真机的指令切换起始响应延迟（onset latency）未在该基准中实测；同时真机四项家务（Table S11）仅做单任务微调各 5 次测试，未报告跨任务统一策略、未见物体泛化或多随机种子方差。 [线索](https://arxiv.org/html/2611.37854v1)

[返回赛道总览](../赛道总览.md#digest-e265cf8aa968a2a1) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
