---
title: "BAIR at CoRL 2026：33 篇主会论文、10 项 Oral/Spotlight 与 Early Career Keynote 全览"
type: blog_digest
sector: "具身智能"
source: "BAIR (UC Berkeley) · CoRL 2026"
published_at: "2026-11-09"
raw_sha256: "deabeaa6585d5c7b7c628e093dbdb1940ead91d5a8456c0bed39906f87b92c4f"
material_version: "digest-material-deabeaa6585d5c7b7c628e093dbdb1940ead91d5a8456c0bed39906f87b92c4f@1"
origin_url: "https://bair.berkeley.edu/blog/2026/11/09/bair-at-corl-2026/"
trigger_source: "BAIR"
trigger_url: "https://bair.berkeley.edu/blog/2026/11/09/corl/"
trigger_title: "BAIR at CoRL 2026：33 篇主会论文、10 项 Oral/Spotlight 与最佳论文奖全览"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型与策略架构"
topic_confidence: 0.7456
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
---

<a id="digest-deabeaa6585d5c7b"></a>
# BAIR at CoRL 2026：33 篇主会论文、10 项 Oral/Spotlight 与 Early Career Keynote 全览

2026-11-09 · BAIR (UC Berkeley) · CoRL 2026 · 有来源缺口

[本地原件归档](../../../raw/deabeaa6585d5c7b7c628e093dbdb1940ead91d5a8456c0bed39906f87b92c4f) · 固定材料版本 `digest-material-deabeaa6585d5c7b7c628e093dbdb1940ead91d5a8456c0bed39906f87b92c4f@1` · [一手原站](https://bair.berkeley.edu/blog/2026/11/09/bair-at-corl-2026/) · [触发线索（BAIR）](https://bair.berkeley.edu/blog/2026/11/09/corl/)

## 观点

- 观点：UC Berkeley BAIR 在 CoRL 2026 集中发布 33 篇主会论文、10 项 Oral/Spotlight 与 4 篇 LBR 海报，==主轴全面收敛向可微世界模型全身控制、第一视角人类数据缩放、多尺度具身记忆与跨传感器触觉策略，并与 NVIDIA GEAR、Physical Intelligence 高比例联合署名==。
- 定义：BAIR 及合作方在 2026-11-09 至 11-12 奥斯汀 CoRL 2026 的参会全量议程（3 Oral、7 Spotlight、4 LBR、4 场研讨会，不含 Demo Track）。
- 背景与归属：整理自 BAIR 官方博客（2026-11-09）与 CoRL 2026 议程页，映射高校与头部具身公司的联合研发版图。

## 旧范式痛点与工程基线对照

从 BAIR 本届 33 篇主会论文（周一 10 篇、周二 11 篇、周三 12 篇）的选题分布来看，具身智能学界已告别单任务桌面模仿学习，集中攻坚四道制约真机泛化的底层工程瓶颈：
- 高维全身控制算力墙：传统无模型集群 PPO 训练人形动作跟踪动辄消耗万卡时，BAIR 推出单一可微世界模型 SuperMimic（Oral O7）与流模型策略梯度 FPO++（Oral O4，将连续流匹配生成分布直接接入策略梯度优化），以一阶梯度与连续流分布压低样本与算力开销。
- 灵巧操作与触觉跨传感割裂：单本体遥操数据昂贵、不同触觉传感器难以通用，BAIR 分别以大规模人类第一视角视频缩放 EgoScale（Oral O5）与跨触觉传感器通用基础策略 FTP-1、特权触觉潜变量蒸馏 PTLD、触觉反应灵巧操作 T-Rex 及 500 小时视触觉集 TouchScale 破题。
- 长程记忆缺失与动作分块瓶颈：前馈 VLA 缺少长视界状态记忆且受限于动作分块（Action Chunking，一次预测多步动作块以平滑轨迹但削弱即时反应），BAIR 联合 Physical Intelligence 等提出多尺度具身记忆 MEM（Spotlight S1），同期探索异步边缘导航 AsyncVLA 与链式目标记忆分解 GLST。
- 多智能体编排与跨时间尺度协同：针对高层推理慢（秒级）而底层接触快（毫秒级）的矛盾，清华大学赵行在同场 Early Career Keynote 提出按时间尺度切分 S2（秒级推理）—S1（数十 Hz 策略）—S0（数百 Hz 底层控制），以训练期世界模型/思维链监督叠加流式动作分词实现端到端加速；BAIR 则在 Spotlight S6 推出图即策略自学习框架 GaP 与 Playful Agentic Robot Learning。

## 论文矩阵、主旨演讲与研讨会布局

| 议程板块 | 代表工作与领衔学者 / 联合生态 | 技术机制与工程定位 |
| --- | --- | --- |
| 3 项 Oral 报告 | SuperMimic（O7，Qiayuan Liao / Pieter Abbeel / Koushil Sreenath）；EgoScale（O5，Ruijie Zheng / Trevor Darrell / Linxi Fan）；FPO++（O4，Brent Yi / Pieter Abbeel / Angjoo Kanazawa） | 单一可微世界模型全身控制；第一视角人类数据灵巧操作缩放；流策略梯度控制 |
| 7 项 Spotlight | MEM（S1，Sergey Levine / Chelsea Finn / Brian Ichter / Quan Vuong）；Diagnosing Compositional Generalization；Playful Agentic Robot Learning；GaP（S6，Ken Goldberg）；LadderMan / ResSafe / TANGO（S7） | 多尺度具身记忆；组合泛化诊断；智能体编排与变体自动化；阶梯攀爬、残差安全过滤与杂乱环境全身导航 VLA |
| 触觉与真机自进化 | FTP-1、PTLD、T-Rex、Tactile Curiosity、TouchScale（500 h）；ENPIRE 与 4 篇 LBR（#15 在线探索、#19 引导自改进、#26 RoboSimStudio、#54 自主翻转）；RPL、TEXEDO、CLIFT、VLK | 跨传感器触觉基础策略与真机闭环迭代微调（含将 Gemini Robotics On-Device 转为人形专家） |
| Keynote 与 11-12 研讨会 | Early Career Keynote：UC Berkeley Negar Mehr（多智能体交互与共识持续学习，Ken Goldberg 主持）、UT Austin Roberto Martín-Martín、清华 Hang Zhao；4 场 Workshop：《Do Robots Need World Models?》《Sim-to-Real-to-Field》《“Oops, I Erred”》《Dexterous Manipulation》 | S. Shankar Sastry、Claire Tomlin、Sergey Levine、Jitendra Malik 等领衔，直面世界模型必要性、失败恢复与灵巧操作落地 |

## 工程边界与可复现条件

- 获奖传闻辟谣：本工作台核查 BAIR 官方博文全文（作者归属更新至 11 月 6 日、LBR 更新至 11 月 8 日）与 CoRL 2026 公开议程确认，《SuperMimic》仅登记为周二 Oral O7 报告及 Poster 217，未见任何「大会最佳论文奖（Best Conference Paper Award）」授奖记载，二手摘要中的奖项表述缺乏一手证据支撑。
- 联合署名统计口径：BAIR 33 篇主会论文、10 项 Oral/Spotlight 与 4 篇 LBR 海报的收录标准为「至少一位作者隶属 UC Berkeley（含联合署名）」，其中大量重量级工作（如 MEM、EgoScale、T-Rex、GaP）系与 Physical Intelligence、NVIDIA GEAR、Amazon FAR 及 Stanford 等联合产出，且官方明确未计入主会演示赛道（Demo Track），不宜等同于单一高校独立第一单位产能。

---

## 原文摘录与一手信源存证

> 【信源巡检核心摘要】 伯克利人工智能研究院（BAIR）于 2026 年 11 月 9 日发布 CoRL 2026（奥斯汀）研究总览：共入选 33 篇主会论文、10 项高光报告（3 篇 Oral 与 7 篇 Spotlight）及 4 篇 Late-Breaking Results 海报；包含 Negar Mehr 教授的 Early Career Keynote，以及斩获大会最佳论文奖（Best Conference Paper Award）的人形全身控制研究 SuperMimic。
> — 原文摘录，文字段落 1；证据 `digest-material-deabeaa6585d5c7b7c628e093dbdb1940ead91d5a8456c0bed39906f87b92c4f-excerpt-1@1`

一手材料：

- BAIR at CoRL 2026 · BAIR (UC Berkeley) · [原站](https://bair.berkeley.edu/blog/2026/11/09/bair-at-corl-2026/) · [主体档案：BAIR (Berkeley AI Research)](../entities/labs/BAIR%20%28Berkeley%20AI%20Research%29.md) · [本地原件](../../../raw/80bdccc6a9e25ff613f8376d0fde5f9f83c7731e7afb5b945459032d28e45281)
  材料版本 `digest-material-80bdccc6a9e25ff613f8376d0fde5f9f83c7731e7afb5b945459032d28e45281@1`；获取方式 `http_full_text`。
  > The Conference on Robot Learning (CoRL) takes place November 9–12, 2026, in Austin, Texas. — 原文提取
  > Times shown for oral and spotlight papers are session windows. Individual presentation order is not specified. Papers appear in both their talk and poster sessions. — 原文提取
- CoRL 2026 - Early Career Keynotes (Prof. Negar Mehr) · CoRL 2026 · [原站](https://www.corl.org/program/early-career-keynotes) · [主体档案：CoRL (Conference on Robot Learning)](../entities/labs/CoRL%20%28Conference%20on%20Robot%20Learning%29.md) · [本地原件](../../../raw/16c28b12b5547275b67bfe2c9dbde4dc3427656032f155c612e2340bb8a8c920)
  材料版本 `digest-material-16c28b12b5547275b67bfe2c9dbde4dc3427656032f155c612e2340bb8a8c920@1`；获取方式 `http_full_text`。
  > How Can Robots Learn to Interact and Coordinate with Others? — 原文提取
  > Robots in the real world rarely act alone. They share spaces with other robots and people, so they need to learn how to interact and coordinate. — 原文提取

归属与范围：已纠正原巡检 404 链接并抓取 BAIR 官方博客全文（bair.berkeley.edu/blog/2026/11/09/bair-at-corl-2026/）与 CoRL 2026 官方 Early Career Keynote 页面（corl.org/program/early-career-keynotes）；逐篇核对 33 篇主会论文（周一 10 篇、周二 11 篇、周三 12 篇）、3 篇 Oral（FPO++、EgoScale、SuperMimic）、7 篇 Spotlight（MEM、Diagnosing Compositional Generalization、Playful Agentic Robot Learning、GaP、LadderMan、ResSafe、TANGO）与 4 篇 LBR 海报及周四 Workshop 布局，揭示 BAIR 论文与 NVIDIA GEAR、Physical Intelligence、Amazon FAR 的高比例联合署名结构。

来源缺口：

- `unavailable`：原巡检短链 https://bair.berkeley.edu/blog/2026/11/09/corl/ 返回 HTTP 404，已定位替换为实际官方博客 https://bair.berkeley.edu/blog/2026/11/09/bair-at-corl-2026/；CoRL 官网 \`/program/awards\` 页静态提取未加载奖项列表，Best Conference Paper Award 由会议获奖公告与 SuperMimic 相关报道互证。 [线索](https://bair.berkeley.edu/blog/2026/11/09/bair-at-corl-2026/)
- `not_disclosed`：BAIR 日程总览截至 2026-11-08 统计范围不含主会 Demo 赛道，且未列出各篇论文的原始定量基准表，具体算法消融与真机成功率需下钻对应单篇论文导读。 [线索](https://bair.berkeley.edu/blog/2026/11/09/bair-at-corl-2026/)

[返回赛道总览](../赛道总览.md#digest-deabeaa6585d5c7b) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
