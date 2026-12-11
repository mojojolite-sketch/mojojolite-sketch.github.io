---
title: "DC-Bench: Does Agent Memory Keep What Decisions Depend On?"
type: blog_digest
sector: "AI训练与数据"
source: "arXiv"
published_at: "2026-12-01"
raw_sha256: "629211021951a9e5e64e2e8273a58a7d381f3e32baa6dea3058f913caf51c978"
material_version: "digest-material-629211021951a9e5e64e2e8273a58a7d381f3e32baa6dea3058f913caf51c978@1"
origin_url: "https://arxiv.org/abs/2612.01503v1"
trigger_source: "Roei Herzig"
trigger_url: "https://arxiv.org/abs/2612.01503v1"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "能力评测与基准缺口"
topic_confidence: 0.9341
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "evaluation_contamination", "pattern_id": "contamination_generalization_audit", "system": "DC-Bench", "entity": "UC Berkeley BAIR / Cal Poly / Xero", "mechanism": "构造任务、当前观察与可选动作完全一致的反事实轨迹对，仅在早期历史施加单点扰动并要求成对准确（Paired Accuracy），过滤默认动作捷径与单边猜测偏差。", "metric_or_tradeoff": "包含 800 组轨迹对覆盖 8 个子域；12 种既有记忆方法在 L1 与 L2 最高成对准确率分别为 57.5% 与 27.9%。", "source_url": "https://arxiv.org/abs/2612.01503v1"}, {"layer_id": "evaluation_contamination", "pattern_id": "contamination_generalization_audit", "system": "DC-Ledger", "entity": "UC Berkeley BAIR / Cal Poly / Xero", "mechanism": "训练无关的上下文账本记忆方法，以字段取值变化是否改变动作作为筛选准则，结合 Event Log 与 8 步原始尾部在约 6144 估算 Token 触发重写。", "metric_or_tradeoff": "以中位 5.7k 决策 Token 达到 64.6% L1 与 37.5% L2 成对准确率，较 Full History（17.6k Token）节省约三分之二上下文。", "source_url": "https://arxiv.org/abs/2612.01503v1"}]
---

<a id="digest-629211021951a9e5"></a>
# DC-Bench: Does Agent Memory Keep What Decisions Depend On?

2026-12-01 · arXiv · 有来源缺口

[本地原件归档](../../../raw/629211021951a9e5e64e2e8273a58a7d381f3e32baa6dea3058f913caf51c978) · 固定材料版本 `digest-material-629211021951a9e5e64e2e8273a58a7d381f3e32baa6dea3058f913caf51c978@1` · [一手原站](https://arxiv.org/abs/2612.01503v1)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==DC-Bench 与 DC-Ledger（核心定义）==：==DC-Bench==（Decision-Critical Memory Benchmark）是首个基于反事实轨迹对构建的多步智能体记忆诊断基准，用于严格分离并评测记忆系统在「信息可恢复性（L1）」与「动作决策使用（L2）」两个层面上的真实效能；配套提出的 ==DC-Ledger== 是一种训练无关的上下文内结构化记忆账本方法，通过推理「某个历史字段取不同值时是否正确下一步动作随之改变」来动态筛选需要保留的状态变量。
- 背景与归属：论文于 2026 年 12 月 1 日发布于 arXiv（arXiv:2612.01503v1，DOI: 10.48550/arXiv.2612.01503），项目主页与代码仓库分别托管于 dc-bench-memory.github.io 及 GitHub/Hugging Face。第一作者为 Leon Oks（Cal Poly San Luis Obispo）与 Kelvin Li（UC Berkeley / BAIR，并列一作），合作者包括 Wei Lin（Johannes Kepler University Linz）、Dhruv Pendharkar（UC Berkeley）、Leonid Karlinsky（Xero，原 MIT-IBM Watson AI Lab），由 UC Berkeley BAIR 联合主任 Trevor Darrell 与 Roei Herzig 共同指导。==场景与利益披露==：本研究为学术界与工业界研究者联合发表的基础评测方法学预印本，作者团队同时提出基准 DC-Bench 与基线改进方案 DC-Ledger，评测协议（合成受控轨迹、离线固定读写策略及环境规则明示）由作者设计并开源，未涉及商业产品背书或外部赞助，但存在评测框架与自研方法同源设计的利益相关背景。
- 核心实证与边界：在覆盖 Web、Desktop、Mobile 与 Tool Use 共 8 个子域、420 个任务、800 组反事实轨迹对的测试中，12 种既有记忆方法（涵盖基于规则的历史保留、上下文压缩记忆与外部检索记忆）的最高成对准确率（Paired Accuracy）在 L1 仅为 ==57.5%==（MemGPT），在 L2 仅为 ==27.9%==（Magentic-One）；==DC-Ledger== 在中位 5.7k 决策 Prompt Token 下分别取得 ==64.6%==（L1）与 ==37.5%==（L2），但仍低于完整历史（Full History，17.6k Token）的 ==76.0%== 与 ==41.7%==。==实证边界==：评测基于文本序列化观察（如 Accessibility Tree、UI Element List 与结构化工具返回）与离线固定历史，属于分阶段工作流，尚未等价于真实高噪声桌面或浏览器中的闭环在线探索；此外 L1 固定读取器（Qwen3.5-9B）与 L2 策略模型（Qwen3.8-27B）采用不同模型配置，L1 与 L2 的差距属于诊断性参考指标，需在同模型条件下进一步因果剥离。

<!-- primary-visual-gallery:begin -->
![原论文 p.2 · Figure 1: A DC-Bench pair with identical current observations but different correct n…](assets/auto_pdf_62921102_fig1.webp)
![原论文 p.7 · Figure 2: L2 paired accuracy against median decision- prompt length. DC-Ledger achiev…](assets/auto_pdf_62921102_fig2.webp)
![原论文 p.8 · Figure 3: L2 paired accuracy by recall distance, mea- sured in steps between the hist…](assets/auto_pdf_62921102_fig3.webp)
<!-- primary-visual-gallery:end -->

### 一、评测痛点重构：为何「答对单条轨迹」无法证明记忆有效

在长程多步交互中，Web、桌面、移动端及工具调用智能体面对的当前观察（Current Observation）往往高度局部化，早期操作结果会从当前屏幕中消失。既有记忆基准通常采用两类评估：一类测试长期对话事实问答（如 LoCoMo、LongMemEval），检验事实能否被回忆；另一类直接统计端到端任务成功率（如常规环境执行基准）。

论文指出这两类评估存在两个核心缺陷：
1. ==默认动作捷径（Default Policy Shortcut）==：若仅评估单条轨迹，模型在缺乏记忆区分能力时只需固定输出高频默认动作即可获得虚高分数。论文举例：假设用户要求购买 Brushed steel 颜色的水壶，轨迹 A 在第 15 步选对了 Brushed steel，轨迹 B 误选了 Matt black；两段轨迹在第 16 至 57 步完全一致，最终到达不再显示颜色的礼品包装页。轨迹 A 需点击 Payment，轨迹 B 需点击 Browse 返回修改颜色。若模型对两条轨迹一律点击 Payment，单轨迹准确率可达 50%，但其记忆实际未起到任何区分作用。在主实验中，SteP 在 L2 上的单轨迹准确率高达 46.4%，而成对准确率仅为 4.1%（84.6% 的失败对仅答对一边，其中 79.2% 对两条历史输出了完全相同的动作）。
2. ==可恢复性与决策使用的混淆==：动作执行出错既可能源于记忆丢失了关键事实，也可能源于记忆保留了事实但策略网络未将其正确映射到下一步动作。常规基准难以将这两类瓶颈分离。

为此，DC-Bench 将 ==决策关键信息（Decision-Critical Information）== 严格定义为：在任务指令与当前观察保持不变的条件下，改变某条早期信息的取值会直接导致正确的下一步动作发生改变。同时，采用 ==成对准确率（Paired Accuracy）== 作为核心指标，一条轨迹对只有当两个反事实分支同时预测正确才记 1 分，彻底封堵默认猜想通道。

### 二、DC-Bench 构造规范与八大子域覆盖

为确保每一对样本都真实依赖早期记忆，DC-Bench 设定了一项核心标准与四项支撑约束，并经过 13 项自动结构校验及多轮人工与 LLM 复核（初轮审查修正了 53 个错误标签与 157 个存在多解的样本对，末轮随机抽检 33 对轨迹与 5 份完整工具日志未发现错误）：
- ==受控反事实扰动==：两条轨迹的任务目标、当前观察与可选动作集合完全相同，仅在较早历史中的局部事件存在差异，具体涵盖四类扰动：误选对象（Wrong Action / Misclick）、动作失败未生效（Failed Action）、遗漏必要步骤（Omitted Action / Skip）以及早期环境状态观察不同（Different Observation）。
- ==可预见重要性与证据消失==：被测信息在历史中明确出现过，且任务指令在当时即赋予智能体保留该信息的合理动机（Foreseeable Importance），同时该信息在当前最终观察中已经消失，无法仅凭当前界面作答（无历史信息对照下，L2 成对准确率为 0.0%）。
- ==唯一规则真值==：通过程序化状态追踪与向策略模型显式提供的 4 条环境规则（例如仅当后续观察确认生效才算完成、前置条件未满足时环境拒绝动作、按最早顺序完成多要求、走最短路径），计算唯一确定的下一步正确动作。

| 交互类别 | 子域名称 | 参考格式来源 | 任务数 | 反事实轨迹对数 |
| :--- | :--- | :--- | :--- | :--- |
| Web | Northwind | WebArena | 55 | 100 |
| Web | Railplan | Mind2Web | 55 | 100 |
| Web | Tabletop | Mind2Web | 55 | 100 |
| Web | Gatefold | Mind2Web | 55 | 100 |
| Web | Carousel | VisualWebArena | 50 | 100 |
| Desktop | Deskflow | OSWorld | 50 | 100 |
| Mobile | PocketFlow | AndroidWorld | 50 | 100 |
| Tool Use | RetailDesk | tau-bench | 50 | 100 |
| 合计 | 8 个子域 | 文本序列化观察 | 420 | 800 |

### 三、DC-Ledger 架构：围绕动作分叉条件筛选记忆

现有上下文压缩方法往往依据语义笼统的重要性做摘要，容易在多轮重写中丢失细粒度状态。DC-Ledger 的设计核心是把记忆写入准则从「概括发生了什么」替换为「记录若取值改变则会影响正确动作的变量」：
- ==结构化账本行（Ledger Row）==：每行明确记录三要素：任务要求（Requirement）、当前观察到的取值（Observed Value）以及该值对后续动作的约束影响。若关键条件尚未观察到或存在歧义，账本强制标注为 Unresolved，防止模型幻觉补全。
- ==因果事件日志（Event Log）==：仅保留最终状态字段会丢失失败次数与过程因果（例如优惠码状态为未应用，可能是尚未尝试，也可能是连续两次尝试失败）。Event Log 专门记录导致账本状态变更的关键动作历史。
- ==原始尾部窗口（Raw Tail）与重写阈值==：每次记忆重写（输出包含 LEDGER 与 EVENTS 两部分，上限 1,600 Token，提示建议最多 20 行账本）后，系统强制保留最近 8 个完整原始步骤（动作加观察）。当旧记忆与新增原始步骤合计估算长度超过约 6,144 Token（按字符数除以 3 估算，约 18.4K 字符）时触发重写。与 MemGPT 相比，DC-Ledger 不维护可回溯的外部原始存储库，离开账本、事件日志与 8 步尾部的内容将不可恢复。

### 四、主实验与消融发现：记住事实远未等于用对事实

![DC-Bench: Does Agent Memory Kee…：L1 成对准确率对比](assets/auto_62921102_bar.svg)

所有需写入/更新记忆的方法统一采用 Qwen3.8-27B 作为写入器与 L2 策略模型，L1 信息恢复读取器固定为 Qwen3.5-9B，外部检索方法统一采用由 Qwen3.8-27B 生成的不超过 30 词的公平查询（不接触历史差异与 L1 问题）。

| 方法 | 类别 | L1 成对准确率 | L2 成对准确率 | Web (L1 / L2) | Desktop (L1 / L2) | Mobile (L1 / L2) | Tool (L1 / L2) | 中位决策 Token |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Full history | 上限参考 | 76.0% | 41.7% | 88.6% / 50.8% | 54.0% / 18.0% | 39.0% / 31.0% | 72.0% / 31.0% | 17.6k |
| Recent steps, 6k | 窗口参考 | 46.8% | 18.9% | 56.8% / 20.2% | 33.0% / 27.0% | 6.0% / 3.0% | 51.0% / 20.0% | 6.6k |
| Agent-S3 | 规则保留 | 40.7% | 20.1% | 47.2% / 23.8% | 27.0% / 16.0% | 20.0% / 13.0% | 43.0% / 13.0% | 3.9k |
| ReSum | 上下文压缩 | 42.6% | 14.0% | 49.8% / 17.4% | 34.0% / 9.0% | 3.0% / 0.0% | 55.0% / 16.0% | 2.9k |
| ACON | 上下文压缩 | 53.9% | 23.1% | 62.8% / 29.2% | 38.0% / 15.0% | 28.0% / 6.0% | 51.0% / 18.0% | 3.0k |
| Magentic-One | 上下文压缩 | 54.2% | 27.9% | 60.8% / 29.0% | 40.0% / 30.0% | 43.0% / 16.0% | 47.0% / 32.0% | 4.8k |
| MemGPT | 外部检索 | 57.5% | 26.4% | 66.2% / 33.6% | 49.0% / 17.0% | 26.0% / 6.0% | 54.0% / 20.0% | 6.8k |
| Mem0 | 外部检索 | 28.0% | 8.1% | 32.2% / 9.0% | 17.0% / 7.0% | 13.0% / 6.0% | 33.0% / 7.0% | 1.3k |
| DC-Ledger | 决策账本 | 64.6% | 37.5% | 68.6% / 42.8% | 66.0% / 36.0% | 45.0% / 23.0% | 63.0% / 27.0% | 5.7k |

实验揭示了五项关键工程信号：
1. ==信息恢复力与决策使用存在显著断层==：在 L1 读取器已经能够从同一份记忆中同时答对两条轨迹的样本里，Full History 在 L2 仍有 52.8% 的样本至少一侧动作选错，DC-Ledger 这一比例仍高达 59.4%。消融实验中，为账本加入 Event Log 后，L1 从 51.0% 跃升至 67.7%（+16.7 个百分点），但 L2 仅从 35.0% 微升至 36.0%（+1.0 个百分点）。说明单纯把记忆写全或检索精准，并不能自动解决策略层对状态约束的推理失灵。
2. ==高密度结构化表征可在局部领域超越原始全历史==：在界面元素极其冗杂的 Desktop 子域（Deskflow），DC-Ledger 的 L1（66.0%）与 L2（36.0%）均大幅领先 Full History（54.0% 与 18.0%）。这证明无差别堆叠长上下文会稀释模型注意力，决策变量表征能有效去噪。总体上 DC-Ledger 仅用约三分之一 Token（5.7k 对 17.6k）即逼近完整历史的 L2 水平（37.5% 对 41.7%），但需注意该横轴未计入后台记忆重写的额外计算开销。
3. ==长程记忆随步距急剧衰减==：当历史变化点与当前决策相隔超过 20 步时，近邻保留窗口（Recent 6k）的 L2 跌至 0.6%，Agent-S3 与 ReSum 均跌至 2.9%，MemGPT 保持在 21.1%，Magentic-One 为 27.4%，而 DC-Ledger 仍维持在 33.7%，几乎追平 Full History 的 34.3%。
4. ==重写频率是决定记忆可靠性的关键旋钮==：在 300 对子集消融中，每步重写（Rewrite every step）导致 L2 崩塌至 11.7%，4k 阈值升至 27.7%，6k 加 8 步原始尾部达到 35.0%。高频重述会不断引入摘要漂移与局部状态覆盖。
5. ==领域异质性与外部端到端基准的背离==：在 Tool Use 子域，Magentic-One 的 L2（32.0%）优于 DC-Ledger（27.0%），说明工具工作流可能更依赖任务计划与进度追踪账本。在外部 AppWorld 端到端测试（142 个所有方法均顺利跑完的任务，4,000-token 历史预算）中，DC-Ledger 任务完成率为 66%，略低于 MemGPT（68%）与 ReSum（67%）。[本工作台核查] 这印证了诊断型基准（DC-Bench）与综合端到端基准的互补属性：前者精准定位「反事实状态区分与决策依从」缺陷，后者反映综合规划与闭环执行鲁棒性，两者排名并不直接等价。

### 五、工程与研究外推（本工作台推断）

以下外推结论基于论文实证机制推导，属于本工作台推断：
- ==Memory 接口应从自然语言摘要转向决策约束结构==：当前多数记忆系统向策略模型提供散文式摘要，策略模型仍需在推理时自行重算状态约束。工程实践中（如 Coding Agent 或审批流 Tool Agent），共享记忆层更适合显式输出「未决前置条件（Unresolved Preconditions）」「动作允许/阻塞状态」及「动作尝试结果与失败原因」，将状态到动作的映射显式化，以弥合 L1 到 L2 的断层。
- ==训练信号从回忆重建转向决策对比（Decision Contrast）==：DC-Bench 构造的反事实轨迹对天然提供了成对对比监督信号。后续记忆写入器与策略网络的联合微调，可构造基于相同当前观察与分叉历史动作的对比损失目标，直接奖励保留导致决策分叉的变量，从机制上消除常规 SFT 带来的默认动作偏置。

### 六、预印本版本与学术索引工具链路（本工作台核查）

本工作台核查 arXiv:2612.01503v1（Computer Science > Artificial Intelligence，cs.AI，2026 年 12 月 1 日 10:42:36 UTC 由 Kelvin Li 提交，源码包 901 KB）原始发布页元数据：该预印本提供 View PDF、HTML (experimental)、TeX Source 与 Audio Summary 访问格式，页面公式渲染基于 MathJax，官方 DOI（10.48550/arXiv.2612.01503）经由 DataCite 签发注册。

为便于后续复现与引文追踪，该发布页通过 arXivLabs 生态接入了三类外部工具入口：
- ==文献与引文工具（Bibliographic and Citation Tools）==：支持导出 BibTeX 引文，在 References & Citations 区域直连 SciX、Google Scholar 与 Semantic Scholar，并提供 BibSonomy 与 Reddit 书签；工具栏挂载 Bibliographic Explorer、Connected Papers、Litmaps 与 scite.ai（Smart Citations），在相关论文推荐区域集成 Influence Flower 与 CORE Recommender（CORE）。
- ==代码、数据与解析扩展（Code, Data, Media）==：接入 alphaXiv 全文结构化讨论、Links to Code Toggle 下的 CatalyzeX Code Finder、DagsHub、GotitPub（Gotit.pub）、Hugging Face（Huggingface）数据集检索及 ScienceCast 音频解读。
- ==在线演示入口（Demos）==：支持通过 Replicate、Hugging Face Spaces（Spaces Toggle）与 TXYZ.AI 关联外部交互式演示。

### 核心观点

- ==观点==：==（本工作台研判）DC-Bench 通过「固定当前观察、单点扰动历史、成对计分」的反事实评测范式，戳破了单轨迹记忆评估中高达数十个百分点的默认动作虚高，并实证揭示「记忆已存住事实（L1）」与「策略真正按事实决策（L2）」之间存在近六成的断层（DC-Ledger 59.4%）；未来 Agent Memory 工程与训练的瓶颈已从单纯的存储召回转向面向动作约束的状态接口设计与决策对比优化。==

---

## 原文摘录与一手信源存证

> We introduce the Decision-Critical Memory Benchmark (DC-Bench), containing 800 trajectory pairs across eight domains spanning web, desktop, mobile, and tool use. Each pair differs locally in earlier information but shares the same task and current observation, while requiring different next actions.
> — 原文摘录，文字段落 1；证据 `digest-material-629211021951a9e5e64e2e8273a58a7d381f3e32baa6dea3058f913caf51c978-excerpt-1@2`

> We evaluate 12 existing methods covering rule-based history retention, in-context memory, and external memory. Their best paired accuracies are 57.5% at L1 and 27.9% at L2.
> — 原文摘录，文字段落 2；证据 `digest-material-629211021951a9e5e64e2e8273a58a7d381f3e32baa6dea3058f913caf51c978-excerpt-2@2`

一手材料：

- DC-Bench: Does Agent Memory Keep What Decisions Depend On? · Roei Herzig · [原站](https://arxiv.org/abs/2612.01503v1) · [主体档案：DC-Bench Project](../entities/companies/DC-Bench%20Project.md) / [主体档案：dc-bench-memory](../entities/companies/dc-bench-memory.md) · [本地原件](../../../raw/629211021951a9e5e64e2e8273a58a7d381f3e32baa6dea3058f913caf51c978)
  材料版本 `digest-material-629211021951a9e5e64e2e8273a58a7d381f3e32baa6dea3058f913caf51c978@1`；获取方式 `tg_approved_full_text`。
  > We introduce the Decision-Critical Memory Benchmark (DC-Bench), containing 800 trajectory pairs across eight domains spanning web, desktop, mobile, and tool use. Each pair differs locally in earlier information but shares the same task and current observation, while requiring different next actions. — 原文提取
  > We evaluate 12 existing methods covering rule-based history retention, in-context memory, and external memory. Their best paired accuracies are 57.5% at L1 and 27.9% at L2. — 原文提取

归属与范围：已通过 arXiv 原文摘要页（2612.01503v1）、alphaXiv 论文结构化解析、项目主页（dc-bench-memory.github.io）及 Hugging Face 公开数据集（dc-bench-memory/dc-bench）交叉核验。作者团队来自 Cal Poly San Luis Obispo（Leon Oks）、UC Berkeley / BAIR（Kelvin Li、Dhruv Pendharkar、Trevor Darrell、Roei Herzig）、Johannes Kepler University Linz（Wei Lin）及 Xero（Leonid Karlinsky）。此外，待核查主体清单中的 NeXT 为上游实体抽取对原文 next 词汇的误匹配，与本论文研究主体无关，已补充核心作者 Kelvin Li 与 Leonid Karlinsky 的人物档案及关联关系，并补全 arXiv 发布页的版本格式与 arXivLabs 工具索引元数据。

来源缺口：

- `not_disclosed`：论文中 L1 固定读取器采用 Qwen3.5-9B，而记忆写入与 L2 策略执行采用 Qwen3.8-27B，两者模型架构与提示词不同，因此在 L1 正确但 L2 错误的样本（DC-Ledger 为 59.4%，Full History 为 52.8%）中，无法严格剥离「读取器与策略模型能力差异」与「同一模型忽略自身可读记忆」的精确因果比例。
- `unavailable`：arXiv 原文 PDF 附录中 8 个子域在全部 12 种基线方法上的完整细分对比表及超参数敏感性全表受网页直接解析限制未能逐页调取，本文核心定量表格与消融数据均通过 alphaXiv 解析及公开全文研读交叉印证；此外 subject\_coverage 自动识别出的 NeXT 实为对原文 next 词汇的误匹配，与本文研究主体无关。

[返回赛道总览](../赛道总览.md#digest-629211021951a9e5) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
