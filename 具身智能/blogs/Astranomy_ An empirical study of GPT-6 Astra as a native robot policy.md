---
title: "Astranomy: An empirical study of GPT-6 Astra as a native robot policy"
type: blog_digest
sector: "具身智能"
source: "NVIDIA Seattle Robotics Lab (Astranomy · CoRL 2026 LBR)"
published_at: "not_disclosed"
raw_sha256: "975fa62146702379b0c069bb39a7c9e7face3177b9520f64fe19e5428d66601b"
material_version: "digest-material-975fa62146702379b0c069bb39a7c9e7face3177b9520f64fe19e5428d66601b@1"
origin_url: "https://research.nvidia.com/labs/srl/projects/astranomy/"
trigger_source: "微信公众号"
trigger_url: "https://research.nvidia.com/labs/srl/projects/astranomy/"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
secondary_topics: ["仿真与评测基准"]
topic_confidence: 0.5737
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "Astranomy Direct / Agentic / Orchestrated 三态策略", "entity": "NVIDIA Seattle Robotics Lab", "mechanism": "在 15 Hz DROID 控制器上以推理时提示几何与持久化 Codex 会话驱动 GPT-6 Astra 直接预测 EEF/关节/B样条块，或对 Cosmos3-Nano-Policy 提议做 14.5% 步数监督干预", "metric_or_tradeoff": "RoboLab-120 Agentic 达 74.8%（超 Lakeside 23.8 pp），但平均耗时 13.37–18.56 秒/次（占墙钟 97%）、每回合 30.9M tokens 约 36.40 美元且仿真等待暂停", "source_url": "https://research.nvidia.com/labs/srl/projects/astranomy/"}]
---

<a id="digest-975fa62146702379"></a>
# Astranomy: An empirical study of GPT-6 Astra as a native robot policy

发布日期未知 · NVIDIA Seattle Robotics Lab (Astranomy · CoRL 2026 LBR) · 有来源缺口

[本地原件归档](../../../raw/975fa62146702379b0c069bb39a7c9e7face3177b9520f64fe19e5428d66601b) · 固定材料版本 `digest-material-975fa62146702379b0c069bb39a7c9e7face3177b9520f64fe19e5428d66601b@1` · [一手原站](https://research.nvidia.com/labs/srl/projects/astranomy/)

## 观点
- 观点：==GPT-6 Astra 借持久化智能体会话在 RoboLab-120 达 74.8% 成功率，较前榜首高 23.8 个百分点==；但单局成本 \$36.40 且单步延迟超 13 秒。
- 定义：NVIDIA 西雅图实验室开展的原生通用大模型机器人策略实证，对比直接控制、智能体与编排三范式。
- 背景与归属：Xuning Yang、Khetan 等 2026-10-14 发 CoRL 2026 LBR 论文，系纯学术实证无商业售卖。

<!-- primary-visual-gallery:begin -->
![原站图表 · RoboLab scene for ReorientJug](assets/auto_web_975fa621_fig1.webp)
![原站图表 · RoboLab scene for Stack3RubiksCube](assets/auto_web_975fa621_fig2.webp)
![原站图表 · RoboLab scene for TakeSpatulaOffShelf](assets/auto_web_975fa621_fig3.webp)
![原站图表 · RoboLab scene for FoodPackingByColor](assets/auto_web_975fa621_fig4.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照
通用物理操作长期面临“数据封闭与语义泛化割裂”的工程瓶颈：专用机器人策略依赖昂贵遥操作轨迹，难以覆盖开放世界的长尾物体与自然语言指令。本篇 Empirical Study（实证研究）由 NVIDIA（英伟达）西雅图 Robotics Lab（机器人实验室）团队的 Xuning Yang（Jenai Xuning Yang，本文通讯作者、机器人学习方向研究员）、Ashna Khetan（本文共同作者、具身策略评测研究员）与 Shun Zhang 于 2026 年 10 月 14 日发表于 CoRL（机器人学习顶级国际会议）2026 LBR（Late-Breaking Results，最新突破短文轨）。现有两大主流基线各有短板：

- 专用视觉-语言-动作与世界动作模型（RFM / WAM）：代表包括 π0.5、Cosmos3-Nano-Policy、FLUX 3 Action、HiDream-O1-Embodied、Atomic-WAM、OASIS WAM 及前榜首 Lakeside。
  - 这类模型本地推理极快（H200 BF16 下 π0.5 仅 46.96 ms、占总耗时 4.6%；FLUX 3 Action 397.74 ms、占 16.1%；Cosmos3-Nano 713.76 ms、占 25.6%），但在未见任务组合与长程语义纠错上天花板明显（最高 51.0% 成功率）。
- 早期通用多模态大模型直出动作：无原生三维空间对齐与高频运动先验，直接预测关节角或坐标轨迹时极易抓偏或陷入重复死循环。
- 新方案切入点与代价转换：论文评测 GPT-6（新一代通用多模态推理大模型家族）中的 GPT-6 Astra（具备原生视觉空间定位与代码执行能力的旗舰分支）直接担任原生机器人策略，通过系统性的 Design（系统设计）对比三种 Configurations（部署构型）与多种动作 Representation（表征方式）和预测 Horizon（动作时域长度），以极高推理延迟与 API 费用换取跨任务成功率跃升。

## 三种原生策略构型与 RoboLab-120 全量基准
实验依托 RoboLab-120 基准（120 项 DROID 语言条件桌面抓取放置任务，每策略 5 个随机种子 0–4 共 600 局，15 Hz 控制频率，3 路 384×216 RGB 视角，L40s GPU 运行仿真并在等待 API 返回期间暂停仿真时钟，单次生成上限 8,192 tokens），另设 30 任务（150 局）精细消融子集。三种构型表现与主流基线对照如下：

| 策略构型与对照基线 | RoboLab-120 成功率 / 综合分 | 单次调用耗时（墙钟占比） | 单局平均 Token 与费用 | 机制特征与工程代价 |
| --- | --- | --- | --- | --- |
| Agentic Policy（持久化 Codex 会话） | 74.8% / 83.6% | 13.37 s（97.8%） | 30.9M tokens / \$36.40 | 全榜第一，较 Lakeside 升 23.8 个百分点；费用为 Direct 的 18.6 倍 |
| Orchestrated Policy（Astra 督导 Cosmos3-Nano） | 66.5% / 79.1% | Astra 11.50 s + Cosmos 2.74 s（94.9%） | 11.0M tokens / \$17.72 | 分层调度降低部分 token，但成功率仅微超 Direct 0.2 个百分点 |
| Direct Policy（无状态绝对末端位姿 EEF） | 66.3% / 76.7% | 18.56 s（97.0%） | 160k tokens / \$1.96 | 性价比最高；换关节空间降为 50.2%，换 B 样条降至 38.8% |
| Lakeside（原榜单第一专有策略） | 51.0% / 65.3% | 毫秒级本地推理 | 本地算力 | 此前最优专有基线，长尾语义与恢复能力落后 |
| 其他专有基线（FLUX 3 / Cosmos3-Nano / π0.5） | 42.9% / 36.8% / 28.0% | 397.74 / 713.76 / 46.96 ms | 本地算力 | HiDream-O1-Embodied 39.9%、Atomic-WAM 39.6%、OASIS WAM 39.0% |

- 编排模式失灵机理诊断：研究团队用 Qwen3.5-35B-A3B 审计了 Orchestrated Policy 的 4,254 个动作块，发现 Astra 仅在 14.5% 的步骤中触发干预（64.4% 为抓空恢复、20.2% 为纠偏错误目标或计划、11.4% 为放置校正、3.7% 为掉落补救）。
  - 由于底层 Cosmos3-Nano-Policy 自身成功率仅 36.8%，高层频繁接管又未能形成闭环记忆，最终 66.5% 的总成功率几乎与无状态 Direct（66.3%）持平，而单局花费高出 9 倍。

- 通用大模型直出动作面临空间歧义与长程失忆 → 切换为持久化 Codex 智能体会话保存文本推理与历史轨迹 → ==RoboLab-120 成功率由 66.3% 跃升至 74.8%，大幅拉开专有模型==（失效边界：单局消耗 30.9M tokens 与 \$36.40 费用，且 97.8% 墙钟耗时卡在 API 等待）。

## 30 任务消融实验与反直觉发现
在 30 项代表性任务（150 局）中，团队拆解了动作表征、几何提示、上下文记忆、工具调用与推理算力档位，得出多项颠覆直觉的工程结论：

- 动作 Representation 敏感度：Direct 构型对动作空间高度敏感，绝对末端位姿（Absolute EEF）72.7% 显著领先增量末端（Delta EEF 66.0%）、相对位姿（Relative 64.7%）、关节空间（Joint 48.7%）与 B 样条（B-spline 37.3%）。
- 闭环抹平表征差距与 Horizon 权衡：Agentic 构型靠多轮试错几乎抹平表征差距，EEF（86.0%）与 Joint（84.0%）仅差 2.0 个百分点；将可变动作块 Horizon 由 3–15 步拉长至 16–32 步可砍掉 62% 的 API 调用次数，代价是成功率下滑 6 个百分点。
- 几何标定提示的决定性作用：Direct 构型仅给基础坐标时成功率低至 19.3%，补入夹爪偏置升至 35.3%，再补相机位姿与内参跃至 62.7%，完整几何上下文达 72.7%。反观 Agentic 构型，即便彻底拿掉几何标定提示，成功率也仅由 86.0% 微降至 83.3%（步数增加 14.7%），靠闭环视觉反馈完成在线自校准。
- 文本记忆压倒原始视觉历史：Direct 构型引入最近 3 帧（t-14、t-7、t）可将成功率从 49.3% 拉升至 72.7%。在 23 任务 Agentic 历史消融中，完整图文记忆达 100.0%（23/23），完整文本加最近视觉达 95.7%（22/23），纯文本记忆配当前帧仍有 87.0%（20/23），而纯视觉历史无文本记忆暴跌至 56.5%（13/23），说明连贯的文本推理链与动作回忆比堆叠原始图像帧重要得多。
- 反直觉负面发现（工具与规划）：开放可选 Codex 代码工具（每局均调用 19.7 次 Python 裁剪或立体几何计算）仅将成功率从 86.0% 提至 88.0%；删去显式规划提示反而让成功率从 86.0% 升至 90.0%，但明令禁止规划会跌至 81.0%。
- 反直觉负面发现（反馈、视频示范与模糊指令）：运动误差反馈仅在 1.14% 步骤被模型引用（成功率 85.9% 对比 85.2%）；视频上下文学习（28 任务、1 Hz 共 36 帧示范）反以 87.9% 略逊于零示范的 90.0% 且多花 8.8% 步数；模糊自然语言指令重创 Direct（-8.7 个百分点，72.7% 降至 64.0%），对 Agentic 几乎无影响（86.0% 降至 85.3%）。
- 模型代际与推理档位边际递减：同在 30 任务 Direct 构型下，GPT-6 Astra 达 72.7%（\$2.26/局），大幅甩开 GPT-6 Sol（33.3%，\$0.77）、Claude Opus 5.5（25.3%）与 GPT-6 Luna（2.0%，\$0.03）。
  - 将 Astra 推理强度由 medium 升至 xhigh，成功率仅从 72.7% 增至 74.5%，延迟却暴涨 2.6 倍（17.06 s 升至 44.91 s）、费用涨 2.2 倍（\$2.26 升至 \$4.93）。

- 缺失相机标定与模糊指令令无状态直出策略大幅掉点 → 改以完整文本记忆维持闭环反馈 → ==无需视频示范与显式规划即可稳守 85% 以上成功率==（失效边界：额外叠加代码工具与 xhigh 算力档位收益不足 2 个百分点，性价比急剧恶化）。

## 交叉核查与口径边界
- 本工作台核查确认，RoboLab-120 在等待云端 API 期间冻结仿真时钟，规避了 13–18 秒推理延迟在真实物理动力学下的灾难性后果；对比工作区已收录的灵巧手 HandsOn（20 自由度仅 7.73%）与无人机 jev-drone（0.118 秒实时延迟红线），本实验仅验证准静态双指夹爪桌面抓取。
- 本工作台核查显示，全量评测每任务仅跑 5 组随机种子，部分消融差异未达严格统计显著（如工具调用对照 McNemar 检验 p=0.108）。
- 本工作台推断，GPT-6 Astra 当前更适合充当离线合成高质量演示轨迹的“仿真教师”或低频异常恢复器，距离真机毫秒级实时闭环控制仍有数量级延迟与成本鸿沟。

---

## 原文摘录与一手信源存证

> Can and should a general-purpose model serve as a robot policy?
> — 原文摘录，文字段落 1；证据 `digest-material-975fa62146702379b0c069bb39a7c9e7face3177b9520f64fe19e5428d66601b-excerpt-1@1`

> We report results on the full RoboLab-120 \[1\] benchmark with focused ablations on a 30-task subset.
> — 原文摘录，文字段落 2；证据 `digest-material-975fa62146702379b0c069bb39a7c9e7face3177b9520f64fe19e5428d66601b-excerpt-2@1`

> Figure 2. Results at-a-glance on RoboLab-120. Success rate (SR) and mean completion score over 120 tasks with five episodes each, alongside inference latency per call and API cost per successful episode.
> — 原文摘录，文字段落 3；证据 `digest-material-975fa62146702379b0c069bb39a7c9e7face3177b9520f64fe19e5428d66601b-excerpt-3@1`

一手材料：

- Astranomy: An empirical study of GPT-6 Astra as a native robot policy (NVIDIA SRL / CoRL 2026 LBR) · NVIDIA Seattle Robotics Lab · [原站](https://research.nvidia.com/labs/srl/projects/astranomy/) · [主体档案：OpenAI](../entities/companies/OpenAI.md) / [主体档案：NVIDIA Seattle Robotics Lab](../entities/labs/NVIDIA%20Seattle%20Robotics%20Lab.md) · [本地原件](../../../raw/6bb218204f03bfb47814c399be514b25959a01eebba4ccb869945cc397854ab1)
  材料版本 `digest-material-6bb218204f03bfb47814c399be514b25959a01eebba4ccb869945cc397854ab1@1`；获取方式 `web_fetch_full_text`。
  > Overview 1. Introduction 2. Study Design 2.1. Policy Configurations 2.2. Inference-time ablations 3. Results 3.1. What information and action choices affect Astra's behavior? 3.1.1. — 原文提取
  > Key takeaways A general-purpose model has the capability of operating as a native robot policy for general-purpose pick-and-place. — 原文提取

归属与范围：基于 NVIDIA Seattle Robotics Lab 官方项目主页（1.2MB 完整交互研究报告，2026-10-14，179,064 字符）及 NVlabs/RoboLab 开源代码仓完成一级核查与入库，逐项核实 RoboLab-120 全量结果、30 任务全套推理时消融（动作空间/几何提示/上下文历史/工具/显式规划/运动反馈/ICL）、13.37–18.56 秒延迟构成与 36.40 美元单集账单，并与库内 HandsOn 及 VLA 双系统导读完成跨文核验。

来源缺口：

- `pending_verification`：实验在等待大模型 API 期间暂停物理仿真时钟、仅覆盖 DROID 拾取放置任务且每任务仅测 5 个固定种子（0–4），缺少动态连续物理环境、接触富集装配与真机闭环部署实测；Astranomy 正式 arXiv 预印本页面当前仍标注 coming soon。 [线索](https://research.nvidia.com/labs/srl/projects/astranomy/)
- `not_disclosed`：闭源托管模型（GPT-6 Astra / Codex）服务端内部是否启用未公开系统工具或推理加速策略未予披露，无法将底层模型原生能力与服务端脚手架完全剥离。 [线索](https://research.nvidia.com/labs/srl/projects/astranomy/)

[返回赛道总览](../赛道总览.md#digest-975fa62146702379) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
