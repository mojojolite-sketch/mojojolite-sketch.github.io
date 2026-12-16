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
- 观点：本工作台判断，NVIDIA SRL《Astranomy》证实通用多模态推理模型已具备零样本超越传统微调 VLA/WAM 逾 23 个百分点的机械臂拾取放置语义泛化上限（74.8% vs `Lakeside` 51.0%），但 13.37–18.56 秒级延迟（占总墙钟 97%）、单集 \$36.40 的推理账单以及持续性物理抓取失败证明「大模型直接当高频控制策略」在物理时钟与单位经济性上均不可持续。
- 续前：真正值得投入工程研发的是解决当前 `Orchestrated Policy` 仍停留在 66.5% 的「异步语义监管与低延迟底层原语交接协议」。
- 定义：由 NVIDIA Seattle Robotics Lab（SRL）在 `RoboLab-120` 仿真基准（120 项 DROID 语言条件拾取放置任务）上开展的系统性实证研究项目。
- 续前：零微调检验 OpenAI 通用多模态推理模型 `GPT-6 Astra` 在 Direct Policy（无状态 API 动作块预测）、Agentic Policy（持久化 `Codex` 会话 + 可选工具）与 Orchestrated Policy（监管并干预 `Cosmos3-Nano-Policy` 提议动作）三种推理时接口下直接充当机器人原生控制策略的能力上限、提示几何敏感度与延迟成本边界。
- 背景与归属：一手来源为 NVIDIA Seattle Robotics Lab (Astranomy · CoRL 2026 LBR)；口径、样本与利益相关方披露见正文核查。

<!-- primary-visual-gallery:begin -->
![原站图表 · RoboLab scene for ReorientJug](assets/auto_web_975fa621_fig1.webp)
![原站图表 · RoboLab scene for Stack3RubiksCube](assets/auto_web_975fa621_fig2.webp)
![原站图表 · RoboLab scene for TakeSpatulaOffShelf](assets/auto_web_975fa621_fig3.webp)
![原站图表 · RoboLab scene for FoodPackingByColor](assets/auto_web_975fa621_fig4.webp)
<!-- primary-visual-gallery:end -->

### 研究背景、发布主体与立场归属

- 背景与主体：项目《Astranomy: An Empirical Study of GPT-6 Astra as a Native Robot Policy》（2026-10-14 发布，CoRL 2026 Late-Breaking Result。
- 续前：项目主页 `https://research.nvidia.com/labs/srl/projects/astranomy/`，开源策略代码 `https://github.com/NVlabs/RoboLab/tree/main/policies/ai_native`，arXiv 预印本页面标注 `coming soon`）由 NVIDIA Seattle Robotics Lab 研究员 Jenai。
- 续前：Xuning Yang（通讯作者）、Ashna Khetan 与 Shun Zhang 撰写。
- 场景与利益披露：NVIDIA SRL 自身是 `RoboLab` 评测基准与世界动作模型 `Cosmos 3` / `Cosmos3-Nano-Policy` 的研发主体，而测试主对象 `GPT-6 Astra` 与 `Codex` 为 OpenAI 闭源托管大模型。
- 续前：该基准作为 CoRL 2026 学术研究发布，客观呈现 `GPT-6 Astra` 成功率大幅领先自家 `Cosmos3-Nano-Policy` 及第三方 VLA（`π0.5`）的事实，同时也着重解剖其十几秒单步延迟、高 token 账单与精细抓取失效模式——这既提供了跨路线对照基准，也客观服务于 NVIDIA 推动「高层推理模型与高频底层物理模型/仿真基础设施互补」的技术叙事。

### 关键实证与边界

- 零样本成功率大幅领先既有 VLA 与 WAM 基线：在 `RoboLab-120` 全量 120 项任务（每任务 5 个固定种子 `0–4`，共 600 回合/策略，`medium` 推理强度，三视角 `384×216` RGB + 本体状态，15 Hz 控制）上，Direct Policy（绝对末端位姿 EEF）取得 66.3% 成功率（完成分 76.7%）。
- 续前：Orchestrated Policy 取得 66.5%（79.1%），Agentic Policy 达到 74.8%（83.6%），高出此前排行榜第一名 `Lakeside`（51.0% / 65.3%）23.8 个百分点。
- 续前：并远超 `FLUX 3 Action`（42.9%）、`HiDream-O1-Embodied`（39.9%）、`Atomic-WAM`（39.6%）、`OASIS WAM`（39.0%）、`Cosmos3-Nano-Policy`（36.8% / 51.9%）与 `π0.5`（28.0% / 43.4%）。
- 推理延迟与 Token 账单构成真机部署硬制约：Direct Policy EEF 平均每次推理耗时 18.56 秒（Joint positions 20.19 秒、B-spline 21.68 秒），推理等待占估算总墙钟时长的 97.0%–97.4%；Agentic Policy 单次平均 13.37 秒（占总时长 97.8%）；
- 续前：Orchestrated Policy 中 `Astra` 单次 11.50 秒配 `Cosmos` 2.74 秒（合占 94.9%）。相比之下，专用模型在 H200 BF16 下的块推理中位耗时分别为 `π0.5` 46.96 ms（占比 4.6%）、`FLUX 3 Action` 397.74 ms（16.1%）与 `Cosmos3-Nano-Policy` 713.76 ms（25.6%）。
- 续前：Token 账单方面，Agentic Policy 平均每成功回合消耗 30.9M tokens（按定价估算 \$36.40/episode），是 Direct Policy（160k tokens、\$1.96/episode）的 18.6 倍，换取 8.5 个百分点成功率增益。
- 严格实验边界（必须读清的前提）：① 所有评测均在模型等待 API 返回期间暂停物理仿真时钟，不考核真实连续物理世界与动态变化场景的实时闭环响应；② `RoboLab-120` 仅覆盖桌面级通用拾取放置、堆叠与重排，不含插孔装配、柔顺力控等高接触富集任务；
- 续前：③ 因单次实验成本与耗时极高，每任务仅跑 5 个种子（0–4），多个消融项的微小差值未达到统计显著性（如增强版 vs 原版接口 86.0% vs 80.0%，McNemar `p = 0.108`）；④ 闭源 API 服务器端是否内置未公开辅助工具属黑盒不可观测状态。

### 动作表征与动态步长（§3.1.1，30 任务子集 150 回合/组）
- Direct Policy 对动作空间极其敏感：绝对末端位姿（Absolute EEF）录得 72.7%（完成分 82.2%），显著高于 Delta EEF（66.0%）、Relative EEF（64.7%）、绝对关节角（48.7%）与联合空间三次 B 样条轨迹（37.3%，预测 6 个 8 维控制点）。
- 续前：但进入 Agentic Policy 持久化会话后，EEF（86.0% / 90.9%）与关节位置（84.0% / 90.8%）的差距骤缩至 2.0 个百分点。
- 自适应可变长度动作块（Variable-length action chunking）：允许模型在 3–15 或 16–32 步内自主决定每次输出的动作步数。将区间由 3–15 放宽至 16–32 虽使模型调用次数减少 62% 且任务总仿真完成时间相近，但成功率下降 6 个百分点，说明过长开环块削弱了高频视觉纠偏能力。

### 机器人几何描述与上下文记忆（§3.1.2 & §3.1.3）
- 几何信息在 Direct Policy 中是决定生死的门槛：仅给最小提示词几乎无法产出有效动作；基础坐标系提示词仅达 19.3%（完成分 34.5%），单独加入夹爪法兰偏置仅升至 35.3%，单独加入相机位姿/内参/腕部倾角跃升至 62.7%，两者全配齐达到 72.7%。
- 续前：相反，Agentic Policy 去掉几何说明仅微降 2.7 个百分点（86.0% 降至 83.3%），但代价是多花 14.7% 的控制步数靠多轮交互自行反推空间映射。
- 历史上下文：Direct Policy 加入近 3 帧短观测历史（`t-14, t-7, t`）即由单帧 49.3% 跃至 72.7%，继续拉长或加密采样（`70.0%–70.7%`）并无额外收益。
- 续前：Agentic Policy 在 23 任务无缓存全史消融中，保留完整文本与视觉历史达到 100.0%（23/23），完整文本 + 近期 3 帧视觉达 95.7%（22/23），纯文本计划/动作历史 + 当前帧达 87.0%（20/23），而仅保留视觉历史剔除文本记忆跌至 56.5%（13/23）——证明连贯的「自我推理与动作文本记忆」比堆叠历史图像更关键。

### 让人意外的负结果：工具调用、显式规划与运动误差反馈几乎不增分（§3.2）
- 可选工具（`Codex` Python 沙盒、图像裁剪放大、立体三角测距、便签记忆）：开启后平均每回合执行 19.7 次工具调用（150 回合全员跑过 Python 计算、41 次看图、39 次裁切放大），甚至在堆叠方块中自己用 11 帧数据线性拟合了末端位移到像素位移的局部雅可比映射，但总成功率仅从 86.0% 微升至 88.0%（完成分 90.9% 至 91.2%），模型在无工具时往往已得出相同决策。
- 显式规划指令：要求模型先写子目标计划（86.0%）反而略低于彻底删除规划要求（90.0%），因为即使不要求写计划，模型也会在动作解释中自发追踪进度；仅当强行禁止撰写多步计划时成功率才降至 81.0%。
- 运动误差反馈：每步额外汇报关节/位姿跟踪误差与夹爪实测开度后，仅 1.14% 的单步解释直接引用该反馈，移除后成功率仅从 85.9% 变为 85.2%。
- 续前：同样，在 28 任务视频上下文学习（ICL，1 Hz 采样 36 帧成功演示）中，看演示后为 87.9% vs 不看演示 90.0%（且多耗 8.8% 控制步数）；模糊指令相比标准指令让 Direct Policy 下跌 8.7 个百分点（72.7% 降至 64.0%），而 Agentic 几乎免疫（86.0% vs 85.3%）。

### 模型谱系、推理档位与协同监管解剖（§3.1.5 & §3.3）
- 在 30 任务 Direct Policy 同条件对比中，`GPT-6 Astra` 72.7%（30 任务均值消融账单 \$2.26）大幅领先 `GPT-6 Sol`（33.3%，\$0.77）、`Claude Opus 5.5`（25.3%）与 `GPT-6 Luna`（2.0%，\$0.03）。
- 续前：将 `Astra` 推理强度从 `medium` 提至 `xhigh` 仅把成功率从 72.7% 推至 74.5%，代价是延迟暴涨 2.6 倍、token 成本翻 2.2 倍。
- 在 Orchestrated Policy 中，用 `Qwen3.5-35B-A3B` 对 4,254 个连续干预块审计发现：`Astra` 在全部仿真步中仅干预 14.5%，其中 64.4% 用于纠正 `Cosmos3-Nano-Policy` 的抓取失败、20.2% 纠正错误目标或规划、11.4% 纠正放置失误、3.7% 纠正搬运掉落；
- 续前：然而整体成功率（66.5%）并未显著优于直接让 `Astra` 自己控制（66.3%），说明「何时下放、何时接管」的双层监管协议仍远未成熟。

### RoboLab-120 与 30 任务关键对比账本

| 策略配置 / 模型基线 | RoboLab-120 SR / Score (%) | 30 任务消融 SR / Score (%) | 单次推理延迟 | 墙钟推理占比 | 单成功回合 Token / 估算费用 |
| :--- | ---: | ---: | ---: | ---: | :--- |
| GPT-6 Astra · Agentic Policy (EEF) | 74.8 / 83.6 | 86.0 / 90.9（扩增接口） | 13.37 s/call | 97.8% | 30.9M tokens / \$36.40 |
| GPT-6 Astra · Orchestrated (+Cosmos3) | 66.5 / 79.1 | – | 11.50 s + 2.74 s | 94.9% | 干预 14.5% 步数（64.4% 为救抓取） |
| GPT-6 Astra · Direct Policy (Absolute EEF) | 66.3 / 76.7 | 72.7 / 82.2 | 18.56 s/call | 97.0% | 160k tokens / \$1.96 |
| GPT-6 Astra · Direct (Joint / B-spline) | 50.2 / 63.7 及 38.8 / 53.7 | 48.7 / 60.7 及 37.3 / 49.8 | 20.19 s / 21.68 s | 97.4% / 97.0% | – |
| Lakeside（原榜单最高基线） | 51.0 / 65.3 | – | – | – | 落后 Agentic 23.8 个百分点 |
| FLUX 3 Action (WAM) | 42.9 / – | – | 397.74 ms (H200) | 16.1% | – |
| Cosmos3-Nano-Policy (WAM) | 36.8 / 51.9 | 30.0 / 46.1 | 713.76 ms (H200) | 25.6% | 专精 DROID 微调基线 |
| π0.5 (VLA) | 28.0 / 43.4 | 23.0 / 35.3 | 46.96 ms (H200) | 4.6% | 专精 DROID 微调基线 |

本工作台核查库内已有五指灵巧手零样本评测 [HandsOn: GPT-6.2 Astra](HandsOn_%20GPT-6.2%20Astra%20Zero-Shot%20Benchmark%20Results%20and%20Leaderboard%20Update.md) 与中间层决策实证 [VLA 之外真有空位](VLA%20%E4%B9%8B%E5%A4%96%E7%9C%9F%E6%9C%89%E7%A9%BA%E4%BD%8D%EF%BC%81%E5%8F%AA%E5%81%9A%E5%88%A4%E6%96%AD%E7%9A%84Jev%EF%BC%8C%E8%A1%A5%E4%B8%8A%E4%BA%86%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%9D%A5%E4%B8%8D%E5%8F%8A%E6%8E%A8%E7%90%86%E7%9A%84%E7%BC%BA%E5%8F%A3.md)，形成清晰的物理控制边界对照：当从 DROID 二指夹爪末端位姿控制（`Astranomy` Direct EEF 66.3% / Agentic 74.8%）切换至 20-DoF 五指灵巧手关节直接控制（`HandsOn` 100 步预算下 `GPT-6.2 Astra` 仅 7.73%，42.4% 局耗尽调用预算），且两类实验都依赖「等待 API 时冻结物理时钟」；而在连续动态物理环境（如 `jev-drone` 9 m/s 隧道追车）中，哪怕单次延迟 0.118 秒也已紧贴机体横移物理反应极限，这解释了为何十几秒级的 `GPT-6 Astra` 原生策略只证明了「语义与空间操作常识上限已突破传统 VLA」，而距离工业真机实时控制仍须下沉为异步慢脑或把连续接触原语彻底交给高频底层策略。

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
