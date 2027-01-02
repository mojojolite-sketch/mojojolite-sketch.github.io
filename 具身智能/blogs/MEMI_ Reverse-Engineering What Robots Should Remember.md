---
title: "MEMI: Reverse-Engineering What Robots Should Remember"
type: blog_digest
sector: "具身智能"
source: "Stanford AI Lab · arXiv:2612.48606v1"
published_at: "2026-12-30"
raw_sha256: "8b5d2546a02e819e053feb03fae1cc74f65de181dc7b9f462b591a86428a85c9"
material_version: "digest-material-8b5d2546a02e819e053feb03fae1cc74f65de181dc7b9f462b591a86428a85c9@1"
origin_url: "https://arxiv.org/abs/2612.48606v1"
trigger_source: "Chelsea Finn"
trigger_url: "https://arxiv.org/abs/2612.48606v1"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.9128
doc_kind: "paper"
research_lens: "tech_arch"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "MEMI", "entity": "Stanford AI Lab", "mechanism": "字段-值显式记忆连接高层推理标注器与在线策略，离线以文本梯度联合改写双提示词，支持 Plan 与 Act 双接口。", "metric_or_tradeoff": "RoboMME Astra-Act 97.0%、Astra-Plan 99.4%；在线每步仍需调用推理模型。", "source_url": "https://arxiv.org/abs/2612.48606v1"}, {"layer_id": "sim_verification", "pattern_id": "real_world_benchmark", "system": "MEMI (Franka Panda)", "entity": "Stanford AI Lab", "mechanism": "在 RoboMME（16 任务）、MIKASA-Robo（5 任务）及 Franka Panda 实机（2 任务）验证记忆反向推断。", "metric_or_tradeoff": "实机总成功率从 Init 11/20（55%）升至 17/20（85%）；单次运行未报多种子方差。", "source_url": "https://arxiv.org/abs/2612.48606v1"}]
---

<a id="digest-8b5d2546a02e819e"></a>
# MEMI: Reverse-Engineering What Robots Should Remember

2026-12-30 · Stanford AI Lab · arXiv:2612.48606v1 · 有来源缺口

[本地原件归档](../../../raw/8b5d2546a02e819e053feb03fae1cc74f65de181dc7b9f462b591a86428a85c9) · 固定材料版本 `digest-material-8b5d2546a02e819e053feb03fae1cc74f65de181dc7b9f462b591a86428a85c9@1` · [一手原站](https://arxiv.org/abs/2612.48606v1)

## 观点
- 观点：人工预设摘要易漏隐性状态，==从示范动作反向推断记忆并联合改写双提示词==，明显高于固定监督。
- 定义：MEMI 将机器人显式记忆建为逆问题，用充分性、可预测性、必要性约束字段-值记忆并离线迭代。
- 背景与归属：Ryu、Dai、Du、Chelsea Finn、Yuejiang Liu 于 2026-12-30 提交 arXiv（SNU、Michigan、Harvard、Stanford）。

## 预设记忆漏掉隐性状态，逆问题联合改写比只调策略多拿 7.1 个百分点

![原论文 p.1 · Figure 1: Overview of MEMI. Expert demonstrations show how a robot should act, but do…](assets/auto_pdf_8b5d2546_fig1.webp)

![原论文 p.11 · Figure 6: Memory refinement in StopCube and VideoPlaceButton. (a) Init counts the cr…](assets/auto_pdf_8b5d2546_fig6.webp)

长程操作依赖当前画面之外的历史事件（如遮挡前物体位置或动作计数）。示范轨迹给出动作却未给出动作背后的记忆，人工或模型预先写死的摘要往往成为策略瓶颈。MEMI 把记忆表示为类似槽位-值（slot-value）的字段-值集合，同时兼容文本计数（如 `passage_count = 2`）与视觉关键帧索引（如 `keyframes = [0, 16, 32]`）。

框架用多模态推理模型承担两个互补角色，全程离线在记录好的示范上运行（不更新模型权重、不需人工标注记忆）：
- 标注器（annotator）事后查看完整轨迹与未来动作，推断每一步应记住的字段与数值。
- 策略（policy）仅依据当前观测与上一时刻记忆，预测记忆更新、动作及本次实际用到的字段列表；部署时丢弃标注器，策略维护自有记忆。

三项信息瓶颈式原则共同约束该欠定逆问题：
- 充分性（sufficiency）：比较预测动作与示范动作偏差，防止记忆缺失决策所需信息。
- 可预测性（predictability）：在教师强制（teacher forcing）下要求策略从当前观测与上一标注记忆重构当步标注记忆，堵死标注器偷看未来并把下一步动作抄进记忆的捷径。
- 必要性（necessity）：惩罚在全部步骤使用率低于 5% 或从未被报告使用的冗余字段，压缩上下文负担。

误差反向传播走类似 TextGrad 的文本梯度流程：前向标注与评估小批量回合，反向把动作错配、记忆错配与低频字段诊断归因至标注器提示词或策略提示词，再由优化器结合历史反馈同步改写两份提示词。

## GPT-6 Astra 在 RoboMME 刷到 97.0% 与 99.4%，实机两任务升至 17/20

![原论文 p.8 · Figure 3: Simulation results. We show that MEMI consistently outperforms Init across…](assets/auto_pdf_8b5d2546_fig3.webp)

![原论文 p.9 · Figure 4: Effect of refining memory supervision. We show that jointly optimizing the…](assets/auto_pdf_8b5d2546_fig4.webp)

![MEMI: Reverse-Engineering What…：FullHist对比](assets/auto_8b5d2546_bar.svg)

仿真评测覆盖 RoboMME（16 项任务，每任务 50 个测试回合）与 MIKASA-Robo（5 项任务，每任务 100 个测试回合），初始化与每轮迭代各采 5 条示范，共迭代 5 轮。对比基线含零样本塞入全历史的 FullHist 与固定初始提示词的 Init。

| 评测设置 | FullHist | Init | Policy-only | MEMI |
| --- | --- | --- | --- | --- |
| RoboMME Luna-Plan（GPT-6 Luna） | 62.9% | 66.6% | 75.5% | ==85.4%== |
| RoboMME Haiku-Plan（Claude Haiku 5.5） | 58.0% | 73.9% | 86.9% | ==90.8%== |
| RoboMME Fable-Plan（Claude Fable 5.1） | 85.9% | 88.6% | — | ==97.1%== |
| RoboMME Astra-Plan（GPT-6 Astra） | 91.3% | 92.4% | — | ==99.4%== |
| RoboMME Astra-Act（端到端位姿） | 85.3% | 88.3% | 89.9% | ==97.0%== |
| MIKASA-Robo Astra-Act（端到端位姿） | 35.4% | 71.4% | — | ==74.6%== |

这组数字印证两个增量来源。同为 5 轮优化，只改策略提示词（Policy-only）在 Astra-Act 上停在 89.9%，联合改写标注器提示词后升至 97.0%（净增 7.1 个百分点，p = 2.43e-10）。把全部遇见的 23–28 条去重示范一次性喂给 Init-all-data 后固定不变，Luna-Plan（77.9%）与 Haiku-Plan（85.0%）仍显著落后于迭代的 MEMI（85.4% 与 90.8%，均 p < 0.001）。成本较低的 Claude Haiku 5.5 经 5 轮迭代即达到 RoboMME 人类问答基准水平。

7 自由度 Franka Emika Panda 实机测试使用 Opus 5.5 做策略、Fable 5.2 做标注与优化，每任务 10 条训练轨迹与 10 次未见序列实机测试。总成功率从 FullHist 的 2/20（10%）和 Init 的 11/20（55%）抬升至 MEMI 的 ==17/20（85%）==：
- TrackCube（4 杯 5 次互换追踪红块）：FullHist 2/10 → Init 4/10 → MEMI 7/10。当交换跨越两个 2 秒观测窗时，MEMI 新增 `swap_from_slot` 记录源位置避免跟丢。
- DrawPattern（3×3 网格复现 6 节点路径）：FullHist 0/10 → Init 7/10 → MEMI 10/10。MEMI 把规则收紧为连续帧确认停顿后才记为访问，消除路过误记。

## 充分性与可预测性缺一掉点，必要性主要压缩字段而不拉高成功率

![原论文 p.10 · Figure 5: Ablation of memory principles. On RoboMME, withholding sufficiency (w/o S)…](assets/auto_pdf_8b5d2546_fig5.webp)

逐项屏蔽三原则反馈（Table 4 与 Table 5）显示各原则分工明确：
- 去掉充分性（w/o S）：Luna-Plan 降至 79.8%（StopCube 从 94% 暴跌至 36%），Haiku-Plan 降至 87.8%。
- 去掉可预测性（w/o P）：Luna-Plan 降至 81.6%（RouteStick 从 84% 跌至 18%），Haiku-Plan 降至 88.1%。
- 去掉必要性（w/o N）：Luna-Plan（87.6%）与 Haiku-Plan（92.5%）均值略高于完整版（p 均 > 0.1，无统计显著差异），必要性主要把 Haiku-Plan 的 16 任务总字段数从 42 个压减至 36 个。

在 StopCube 中，MEMI 自动新增 `motion_history` 记录带时间戳位置以预判第 n 次穿越（成功率 34% → 94%）；在 VideoPlaceButton 中，MEMI 重定义既有 `pre_press_target` 字段使其按指令选择按键前或按键后目标（成功率 28% → 84%）。

## 推理成本与示范依赖划出部署边界，下一步看蒸馏与更长程泛化

作者披露三项边界条件：
- 依赖专家示范纠错：若要从自身失败尝试中自进化，策略需额外区分失败源自记忆遗漏还是动作执行偏差。
- 在线推理昂贵：虽然提示词优化全程离线完成，部署时每步仍须调用大模型推理更新记忆与预测动作，后续可将记忆更新与动作蒸馏进更小模型。
- 长程外推未测：TrackCube 仅在 5 次互换内训练与测试，更长交换序列及 MIKASA-Robo 拦截任务 InterceptMedium（Init 与 MEMI 均 0% 成功）上的动态预测外推仍待验证。

---

## 原文摘录与一手信源存证

> Abstract:Long-horizon robotic tasks often require memory, yet identifying what information should be remembered remains a fundamental challenge.
> — 原文摘录，文字段落 1；证据 `digest-material-8b5d2546a02e819e053feb03fae1cc74f65de181dc7b9f462b591a86428a85c9-excerpt-1@1`

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.
> — 原文摘录，文字段落 2；证据 `digest-material-8b5d2546a02e819e053feb03fae1cc74f65de181dc7b9f462b591a86428a85c9-excerpt-2@1`

> Both individuals and organizations that work with arXivLabs have embraced and accepted our values of openness, community, excellence, and user data privacy.
> — 原文摘录，文字段落 3；证据 `digest-material-8b5d2546a02e819e053feb03fae1cc74f65de181dc7b9f462b591a86428a85c9-excerpt-3@1`

一手材料：

- MEMI: Reverse-Engineering What Robots Should Remember · Chelsea Finn · [原站](https://arxiv.org/abs/2612.48606v1) · [主体档案：Stanford AI Lab](../entities/labs/Stanford%20AI%20Lab.md) / [主体档案：Chelsea Finn](../entities/people/Chelsea%20Finn.md) · [本地原件](../../../raw/8b5d2546a02e819e053feb03fae1cc74f65de181dc7b9f462b591a86428a85c9)
  材料版本 `digest-material-8b5d2546a02e819e053feb03fae1cc74f65de181dc7b9f462b591a86428a85c9@1`；获取方式 `tg_approved_full_text`。
  > Abstract:Long-horizon robotic tasks often require memory, yet identifying what information should be remembered remains a fundamental challenge. — 原文提取
  > arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website. — 原文提取
- MEMI: Reverse-Engineering What Robots Should Remember (HTML Full Text) · Stanford AI Lab · Chelsea Finn 组 · [原站](https://arxiv.org/html/2612.48606v1) · [主体档案：Stanford AI Lab](../entities/labs/Stanford%20AI%20Lab.md) · [本地原件](../../../raw/34a181ac9ef6c47d2566aa9693b79416e5718b7b83d4873058384fe62f1837a5)
  材料版本 `digest-material-34a181ac9ef6c47d2566aa9693b79416e5718b7b83d4873058384fe62f1837a5@1`；获取方式 `http_full_text`。
  > Expert demonstrations show how a robot should act, but do not directly reveal what it should remember. MEMI addresses this problem using multimodal reasoning models in two roles. — 原文提取
  > Abstract: Long-horizon robotic tasks often require memory, yet identifying what information should be remembered remains a fundamental challenge. — 原文提取

归属与范围：已穿透抓取 arXiv:2612.48606v1 HTML 全文（72,543 字符），补齐双角色文本梯度优化、三原则消融、16 项 RoboMME 与 5 项 MIKASA-Robo 仿真结果及 Franka Emika Panda 实机对比数据。

来源缺口：

- `not_disclosed`：每组配置仅执行单次提示词优化运行，Table 5 的精确双侧 McNemar 检验仅刻画测试回合方差（未报告跨随机种子方差）。
- `unavailable`：项目页实机视频及分步记忆记录未纳入当前文本抓取范围。

[返回赛道总览](../赛道总览.md#digest-8b5d2546a02e819e) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
