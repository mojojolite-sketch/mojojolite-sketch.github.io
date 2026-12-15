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

- 观点：==智能体运行虚拟机将把推理需求推高 100–1,000 倍，Baseten 以持续学习循环与 CPU/GPU 共址沙盒对冲转售风险==。
- 定义：Owned Intelligence 指企业基于开源权重结合私域数据执行推理、在线评测、RL 后训练与沙盒运行的闭环。
- 背景与归属：Sources（Alex Heath）专访 Baseten CEO Tuhin Srivastava；利益披露：节目含赞助商披露（Granola、Jira、Mercury、Framer），不计入生态实证。

## 一、智能体渗透与推理百倍扩容逻辑

- 渗透率处 1%–2% 早期：2026-12-11 Short（节选自 2026-09-15 完整访谈）中，Srivastava 指出代理正从早鸟圈外溢至实体行业——医疗 OpenEvidence/Abridge、GTM Clay、编程 Cursor、语音 Wispr Flow、法律与客服 Sierra/Decagon/Bland；消费端（Meta Muse、Instinct、Town、GrokBot、ChatGPT Work）刚起步。
- 推理终局测算：4–5 年后全球 AI 总支出若达 \$2 万亿–\$10 万亿（中枢 \$5 万亿、约 50% 毛利率） → 纯推理支出 \$1 万亿–\$5 万亿 → ==支撑 \$10 万亿–\$50 万亿市值分层，后台循环任务将使推理成为最大计算市场==。

## 二、Baseten 三层架构与 Blaxel 沙盒共址

- 底层异构算力池化：应对单客数千颗 NVIDIA B200/GB300 一卡难求 → Baseten 跨 9 区域聚合 20 家云、Neocloud 与超大规模数据中心 → ==日均处理 40–50 万亿 Token（同比 40 倍），近 12 个月营收约增 10 倍==，2026-01（\$50 亿估值）与 2026-06（\$130 亿估值）连获两轮融资。
- 中上层持续学习循环：为摆脱低毛利 GPU 转售标签，在高吞吐运行时之上构建在线评测（evals）、路由、RL 后训练（收购研究团队上线 BaseLabs，加入 NVIDIA Nemotron Coalition）及动作执行环境。
- 并购 Blaxel（Baseten Sandboxes）：智能体驱动浏览器与虚拟机消耗大量 CPU → 遵循「推理位置即执行位置」实现 CPU 沙盒与 GPU 推理节点共址调度，并对外开放 MCP Server 与 Skill 接口（内部事故频道已用代理辅助排查，生产变更仍由工程师把关）。

## 三、开源权重反转与能源阻力

- 开源接受度两年反转：2024 年底 DeepSeek V3 时逾 90% 走访企业拒绝生产部署；2026 年随 DeepSeek、GLM、Kimi 与 NVIDIA Nemotron 跨过临界点 → 混合智能架构下，==经私域后训练的开源模型承接 90% 常规任务，昂贵闭源模型留给 10% 难题==，兼顾降本与数据主权。
- 算力扩张与社会阻力：地方社区对数据中心能耗与选址的抵触（backlash）已实质拖慢算力交付；Srivastava 呼吁同步推进推理优化（降单 Token 耗电）与紧凑能源基建，并正视「10% 灭绝风险」等舆论沟通缺口。

## 交叉核查与口径边界

- 站内对账（本工作台核查）：与库内联创 Charlie O'Neill《The Michael Scott Paper Company of AI》及 Substrate 专访口径自洽，新增 Blaxel 共址动机与 40–50 万亿日均 Token 披露；赞助商 Framer（30% 折扣）等仅记归属。
- 商业风险边界（本工作台推断）：估值一年由 \$21.5 亿（2025-09）跃至 \$130 亿（2026-06）且深度绑定开源生态；若闭源实验室压低 Frontier API 价格并捆绑全托管沙盒（如 ChatGPT Work），中低阶微调毛利将受挤压，护城河取决于 RL 后训练留存黏性。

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
