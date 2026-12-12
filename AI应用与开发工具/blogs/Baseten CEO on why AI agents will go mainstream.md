---
title: "Baseten CEO on why AI agents will go mainstream"
type: blog_digest
sector: "AI应用与开发工具"
source: "Sources (Alex Heath)"
published_at: "2026-12-11"
raw_sha256: "9f5971a02eb46600d975bf9f92b28b2f64e8f3eb47eb326b8097c9b4936fec6f"
material_version: "digest-material-9f5971a02eb46600d975bf9f92b28b2f64e8f3eb47eb326b8097c9b4936fec6f@1"
origin_url: "https://sources.news/p/basetens-ceo-every-company-own-ai"
trigger_source: "Sources (Alex Heath)"
trigger_url: "https://www.youtube.com/shorts/OqkdcoOfSJg"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "沙盒、推理与状态基建"
topic_confidence: 0.7328
doc_kind: "dialogue"
research_lens: "sector_macro"
origin_domain: "press"
stack_claims: [{"layer_id": "sandbox_isolation", "pattern_id": "cloud_microvm_sandbox", "system": "Baseten + Blaxel Co-located Agent Runtime", "entity": "Baseten", "mechanism": "通过收购 Blaxel 将面向智能体的 CPU 沙盒与浏览器执行环境接入 Baseten GPU 推理层，底层聚合 20 家云与算力商（跨 9 个区域）实现模型推理与工具执行共址调度。", "metric_or_tradeoff": "日均推理达 40 至 50 万亿 Token（年增 40 倍）；边界在于多云异构调度与 CPU/GPU 共址在超大规模数据中心电力约束下仍面临供给爬坡压力。", "source_url": "https://sources.news/p/basetens-ceo-every-company-own-ai"}, {"layer_id": "model_inference_routing", "pattern_id": "custom_rl_low_latency", "system": "Baseten Owned Intelligence Continual Loop", "entity": "Baseten", "mechanism": "把开源权重推理、线上评测（evals）、基于强化学习（RL）环境的后训练（post-training）与代码沙盒连接为企业私域持续学习循环。", "metric_or_tradeoff": "用 2 至 3 个月前水平的开源微调模型低成本替代约 90% 常规任务；未公开企业自建 RL 奖励设计与私域微调工程维护成本。", "source_url": "https://sources.news/p/basetens-ceo-every-company-own-ai"}]
---

<a id="digest-9f5971a02eb46600"></a>
# Baseten CEO on why AI agents will go mainstream

2026-12-11 · Sources (Alex Heath) · 有来源缺口

[本地原件归档](../../../raw/9f5971a02eb46600d975bf9f92b28b2f64e8f3eb47eb326b8097c9b4936fec6f) · 固定材料版本 `digest-material-9f5971a02eb46600d975bf9f92b28b2f64e8f3eb47eb326b8097c9b4936fec6f@1` · [一手原站](https://sources.news/p/basetens-ceo-every-company-own-ai) · [触发线索（Sources (Alex Heath)）](https://www.youtube.com/shorts/OqkdcoOfSJg)

## 观点

- ==观点==：==智能体运行虚拟机将把推理需求推高 100 至 1000 倍，Baseten 以持续学习循环与沙盒对冲转售风险==。
- ==定义==：==Owned Intelligence== 指企业基于开源权重结合私域数据执行推理、评测、RL 后训练与沙盒运行的循环。
- 背景与归属：场景与利益：Sources（Alex Heath）专访 Baseten CEO Tuhin Srivastava，含赞助商披露。

## 为什么智能体与虚拟机推动推理再扩 100 至 1000 倍

- 渗透率仍处 1% 至 2% 早期：在 2026-12-11 发布的 YouTube Short（剪辑自 2026-09-15 完整访谈第 36 分钟起段落）中，Tuhin Srivastava 指出过去数年聊天机器人虽多次尝试替人订座、报税或订票，但真正实现「代人干活」是从硅谷早鸟圈层向实体行业外溢——包括医疗临床决策支持 OpenEvidence、医疗问诊记录 Abridge、GTM 编排 Clay、编程 Cursor、语音输入 Wispr Flow，以及法律与客服代理 Sierra、Decagon、Bland。消费端依托虚拟机与浏览器的代理产品（Meta Muse、Instinct、Town、GrokBot、ChatGPT Work）只是将企业端已跑通的生产力推向普通用户的首批样本，当前市场渗透率仅约 1% 至 2%，远未见顶。
- 规模与测算锚点：Srivastava 测算 4 至 5 年后全球 AI 总支出若落在 2 万亿至 10 万亿美元区间（以 5 万亿美元中枢与约 50% 毛利率计，对应 1 万亿至 5 万亿美元纯推理支出），足以支撑 10 万亿至 50 万亿美元体量的市值分层；即便进入 AGI 时代，模型持续在后台循环执行任务亦会令推理成为最后且最大的计算市场。

## Baseten 三层架构与 Blaxel 沙盒共址逻辑

- 底层异构算力池化：面对单家客户动辄需要数千颗 NVIDIA B200 或 GB300 芯片却在公开市场一卡难求的约束，Baseten 跨 9 个区域聚合 20 家云、Neocloud 与超大规模数据中心算力，向应用层屏蔽芯片采购与区域调度复杂度；当前平台日均处理 40 至 50 万亿 Token（同比暴涨 40 倍），近 12 个月营收约增长 10 倍，并分别于 2026 年 1 月（50 亿美元估值）与 6 月（130 亿美元估值）完成两轮融资。
- 中层高可靠运行时与上层持续学习循环：为反驳「推理云只是低毛利 GPU 转售商」的质疑，Baseten 在高吞吐低延迟运行时之上构建推理相邻原语——覆盖在线评测（evals）、路由、基于强化学习（RL）环境的后训练（去年底收购研究团队并上线开放实验室 BaseLabs，同时加入 NVIDIA 主导的 Nemotron Coalition），以及代码与动作执行环境。
- 并购 Blaxel 打通 CPU/GPU 共址：智能体在浏览器与虚拟机中执行任务消耗大量 CPU 资源；Baseten 收购 Blaxel（Baseten Sandboxes）的底层逻辑在于「模型推理所在位置即应是智能体执行环境所在位置」，将 CPU 沙盒与 GPU 推理节点共址调度，并为外部编码代理提供 MCP Server 与 Skill 接口（内部事故频道亦已部署具备全量代码库与架构上下文的代理自动辅助排查，不过生产变更权限仍由工程师把关）。

## 开源权重反转与数据中心能源瓶颈

- 开源接受度两年反转：18 个月前（2024 年圣诞 DeepSeek V3 发布时），Srivastava 走访 10 家企业客户时逾 90% 明确拒绝在生产环境部署；到 2026 年，伴随 DeepSeek、GLM、Kimi 与 NVIDIA Nemotron 等模型性能跨过临界点，企业顾虑从地缘与来源怀疑迅速转向实用主义。混合智能架构下，企业可把两三个月前水平但经私域数据后训练的开源模型用于 90% 常规任务，把最昂贵的闭源前沿模型留给 10% 顶尖难题，从而在降本同时守住数据主权与模型长期可用性（避免闭源接口突然下线或涨价）。
- 算力扩张与社会阻力：Srivastava 坦言地方社区对数据中心能耗与选址的抵触（backlash）已实质拖慢算力交付节奏，产业在应对 X 平台关于「10% 人类灭绝风险」等安全恐慌叙事时缺乏面向公众的有效沟通；另一方面，推理优化（降低单 Token 算力消耗）与新型紧凑能源基建需同步推进。

## 交叉核查与口径边界

- 本工作台核查：对比本库已归档的 Baseten 联创 Charlie O'Neill《The Michael Scott Paper Company of AI》及 Substrate 专访，Tuhin Srivastava 本次口径在「80% 质量开源微调可覆盖 90% 常规工作」与「数据飞轮保护企业利润率」上高度自洽，但补充了此前文章未披露的 Blaxel CPU/GPU 共址动机与 40 至 50 万亿日均 Token 量级；另核查节目赞助商信息（Granola、Atlassian Jira、Mercury、Framer，其中 Framer 广告含 30% 折扣），相关品牌在导读中仅作商业归属记录，不计入 Baseten 生态实证。
- 本工作台推断：Baseten 过去一年估值由 21.5 亿美元（2025-09）、50 亿美元（2026-01）跃升至 130 亿美元（2026-06）且押注「开源生态持续壮大」——Srivastava 本人亦坦承 Baseten 与开源权重生态「绑在同一条船上」。若美国本土顶尖闭源实验室继续大幅下压 Frontier API 推理单价或捆绑提供全托管后训练与虚拟机沙盒（如 ChatGPT Work 与 Claude 生态），第三方独立推理平台在中低阶微调工作流上的毛利空间将面临双向挤压；其能否在 12 至 24 个月内成为实验室之外最大算力消耗方并守住软件溢价，取决于客户 RL 后训练工作流的留存黏性（相对单纯的 GPU 采购规模更为关键）。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 Thanks to the show's premier sponsors: Granola, Atlassian, and Mercury.
> — 原文摘录，文字段落 1；证据 `digest-material-9f5971a02eb46600d975bf9f92b28b2f64e8f3eb47eb326b8097c9b4936fec6f-excerpt-1@1`

一手材料：

- Baseten’s CEO on why every company will want to own its AI · Sources (Alex Heath) · [原站](https://sources.news/p/basetens-ceo-every-company-own-ai) · [主体档案：Alex Heath](../entities/people/Alex%20Heath.md) · [本地原件](../../../raw/2fe073eae91daf9a5bf872339e774b3bbd369a790c4d0a3e597e5feb9f71162d)
  材料版本 `digest-material-2fe073eae91daf9a5bf872339e774b3bbd369a790c4d0a3e597e5feb9f71162d@1`；获取方式 `substack_official_transcript`。
  > === Article & Episode Highlights === Lately, I’ve been spending a lot of time thinking about the AI inference market and how big it could get. — 原文提取
  > === Full Podcast Transcript (48m16s) === \[00:00\] Alex Heath: Tuan, for people who don't know what AI inference is beyond it's how you serve the models, I'm really curious to hear you explain it because it feels like the most exciting, frenetic part of the AI stack right now. — 原文提取
- Baseten CEO on why AI agents will go mainstream · Sources (Alex Heath) · [原站](https://www.youtube.com/shorts/OqkdcoOfSJg) · [主体档案：Alex Heath](../entities/people/Alex%20Heath.md) · [本地原件](../../../raw/02196ecc5368503e96c1e9d908416ba2c1c2713658ecbf23006ca7d338821713)
  材料版本 `digest-material-02196ecc5368503e96c1e9d908416ba2c1c2713658ecbf23006ca7d338821713@1`；获取方式 `youtube_short_transcript`。
  > \*\*Speaker 1 (man in glasses):\*\* \[00:00\] Do you think that billions of people are eventually using agents with virtual machines? — 原文提取
  > \*\*Speaker 2 (man in blue LA cap):\*\* \[00:06\] You know, we've been—we've been trying to solve this "do work for me" problem for so many years. — 原文提取

归属与范围：已针对 YouTube Short 切片 OqkdcoOfSJg（2026-12-11）完成上游穿透：核实其剪辑自 Alex Heath《Sources》第 3 期 48m16s 完整专访（2026-09-15，sources.news/p/basetens-ceo-every-company-own-ai），并补齐官方完整逐字稿与切片原声文本；拆解 Baseten 三层技术栈（20 云/9 区域异构算力、高可靠推理运行时、RL 后训练与 Blaxel 沙盒）、40 倍年增 Token 量（日均 40–50 万亿 Token）与 10 倍年增营收口径。

来源缺口：

- `not_disclosed`：Tuhin Srivastava 披露 Baseten 日均处理 40 至 50 万亿 Token（同比 40 倍）、营收同比约 10 倍，且以 2026 年 1 月 50 亿美元与 6 月 130 亿美元估值完成融资，但未公开具体 ARR 绝对值、推理单位毛利率、Blaxel 并购对价以及各行业客户留存明细。 [线索](https://sources.news/p/basetens-ceo-every-company-own-ai)

[返回赛道总览](../赛道总览.md#digest-9f5971a02eb46600) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
