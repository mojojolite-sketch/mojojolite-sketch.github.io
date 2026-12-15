---
title: "前 OpenAI 研究员 Will DePue 访谈：两大实验室文化分歧与后训练内幕"
type: blog_digest
sector: "AI产业与商业"
source: "Sabrina Halper Show · Will DePue (Apple Podcasts)"
published_at: "2026-12-05"
raw_sha256: "fd2f253f9ed37735ef1d5dcbb8f21dcdc7ef8913c7f79ff7e2a4c99f3b17d554"
material_version: "digest-material-fd2f253f9ed37735ef1d5dcbb8f21dcdc7ef8913c7f79ff7e2a4c99f3b17d554@1"
origin_url: "https://podcasts.apple.com/us/podcast/inside-the-intelligence-explosion-will-depue/id1627753991?i=1000804694361"
trigger_source: "前排InFront"
trigger_url: "https://mp.weixin.qq.com/s/DGlO7Fc8wOWHQ7vl3OU-AA"
trigger_title: "访谈｜前 OpenAI 研究员： Anthropic 内部完全是个教派，不招华人，很多人在生小孩，因为觉得末日快来了"
user_comments: ""
status: "processed_with_gaps"
doc_kind: "dialogue"
research_lens: "framework_bio"
origin_domain: "podcast"
---

<a id="digest-fd2f253f9ed37735"></a>
# 前 OpenAI 研究员 Will DePue 访谈：两大实验室文化分歧与后训练内幕

2026-12-05 · Sabrina Halper Show · Will DePue (Apple Podcasts) · 有来源缺口

[本地原件归档](../../../raw/fd2f253f9ed37735ef1d5dcbb8f21dcdc7ef8913c7f79ff7e2a4c99f3b17d554) · 固定材料版本 `digest-material-fd2f253f9ed37735ef1d5dcbb8f21dcdc7ef8913c7f79ff7e2a4c99f3b17d554@1` · [一手原站](https://podcasts.apple.com/us/podcast/inside-the-intelligence-explosion-will-depue/id1627753991?i=1000804694361) · [触发线索（前排InFront）](https://mp.weixin.qq.com/s/DGlO7Fc8wOWHQ7vl3OU-AA)

## 观点
- 观点：==OpenAI 靠自下而上的风投式突破领跑范式跃迁但正被大厂化稀释，Anthropic 以强执行与高凝聚力重注递归自我改进（RSI）==，而商业竞赛正同步压缩两家的安全冗余。
- 定义：前 OpenAI 研究员 Will DePue 复盘 Sora 1/2 及 GPT-4o/o3/o4-mini/GPT-5 后训练实况，并延伸至数据供应链、蒸馏天花板与独立科研资助 Macrogrants。
- 背景与归属：Sabrina Halper Show（2026-11-29）专访 23 岁的 Will DePue（2023-07 入职、2026-04 离职）；节目由数据商 micro1 赞助，对 Anthropic 文化的评价属前员工主观观感。

## 组织文化分化：突破驱动与执行驱动
- OpenAI 的风投实验室基因：早期具自下而上特色，Sora 1 最初由 Aditya、Tim 与 Bill 牵头的仅约 5 人小团队在角落自发启动，在 GPT-4 早期扩展、Q* 与强化学习上屡次产出范式突破。
- 大厂化对专注度的稀释：随着人员迅速膨胀并从 Meta 大量引入大厂工程师，OpenAI 内部呈现分散度较高的文化（DePue 形容类似注意力缺陷多动障碍型节奏），执行专注度被拉低。
- Anthropic 的纪律与使命感：[Anthropic](../entities/companies/Anthropic.md) 执行纪律极强，擅长把已验证路线反复做扎实并全力押注递归自我改进（RSI）；其高度一致的使命与末日危机感令外部观察者感到接近「教派式」凝聚力。
- 跨厂流动与人才重叠：DePue 称两家实验室研究员社交圈与跨厂流动高度重叠，非常规背景人才（如 Alexey Guzey 推荐 20 岁退学的 DePue 经 Residency 入行）仍是前沿团队重要变量。

## 安全现实与后训练冲刺内幕
- 商业节奏压缩安全冗余：DePue 指出 OpenAI、Anthropic 与 xAI 在模型输出安全上实质落差有限，Claude 的高频拒答更多体现为表层策略；在激烈竞速与 CEO 节奏下，实验室难以落地会拖慢迭代的严格安全隔离。
- 内部信息外泄与权限边界：两家实验室研发动向常经内部 Slack 流动、在 Twitter 公开讨论及 NeurIPS 会议持续外泄，OpenAI 甚至曾允许仅入职 6 个月的本科实习生接触高敏感模型资产。
- 极限人效下的后训练工艺：在 GPT-4o、o3、o4-mini 与 GPT-5 关键发布窗口期，负责后训练冲刺与降谄媚（Sycophancy）调优的团队往往仅约 30 人在赶上线节点，工艺偏粗糙且模型性格属人为设定。

## 多模态扩展、数据供应链与蒸馏上限
- Sora 1 的物理涌现：沿用与 ChatGPT 近乎一致的 Transformer 架构，训练配比约 2% 文字 + 98% 图片与视频；未做专门物理建模即展现出面部与现实局部填补能力（DePue 曾用食堂自拍做出初代深度伪造）。
- 数据外包飞轮与终局判断：资本预算跑通专家数据采买（Mercor 营收由 \$2B 冲向 \$3B，与 micro1、Surge 同享外包预算）；DePue 判断「数据公司是临近超级智能前最后存活的商业」，但高纯度 RSI 将取代千次级人工示范。
- 蒸馏天花板与原始语料：借公开前沿模型（如 Fable、Astra）词元蒸馏可做出高效率系统，但冲向 GPT-7、GPT-8 泛化仍须回到 2008 年论坛等高噪声互联网原始语料，单靠蒸馏会撞上泛化上限。
- 开源追赶与硬件溯源：DePue 提及竞争对手（含 DeepSeek、Kimi K3 等）在系统与性能工程上表现突出，离职后他本人也尝试从开源权重提取随机种子以反向推断训练 GPU 型号。

## 独立科研网络、慢区构想与社会观察
- Macrogrants 资助实验：2026-04 离职后 DePue 发起 Macrogrants，将高净值资金匹配给「随算力、Token 或飞行时长线性增加发现产出」的探索项目，并推进 Minecraft 智能体研究。
- 线上极客科研协作：访谈列举维苏威卷轴挑战赛胜者 Luke Farritor、用 Waymo 同款激光雷达航测伯利兹与墨西哥丛林遗迹的 Mehran Jalali、Jmail 作者 Riley Walz，以及依托 NASA 公开数据与云额度搜寻小行星与第九行星的实践。
- 慢区（Slow Zone）与生育观反思：面对社交媒体与 AI 娱乐（如 Suno，外推未来超越人类 99% 音乐）引发的超强刺激成瘾，他预测将出现反技术「慢区」社区，并批评硅谷因「十年末日论」抢生或拒生的极端心态。

## 横向对比
| 维度 | OpenAI（受访者亲历） | Anthropic（受访者视角 + 市场对照） | 独立科研与数据供应链 |
| --- | --- | --- | --- |
| 组织与人才 | 风投式小团队起步，大厂化后分散度上升 | 强执行、高凝聚、全力押注 RSI | Macrogrants 与线上极客探索网络 |
| 研发与算力 | 后训练约 30 人冲刺多代 GPT/o 与 Sora | 2026-11-18 NASDAQ: ANT 定价 \$83，次日 \$111.50 破 \$1T；算力占收比 56.6% | Kimi K3（2.8T MoE / 1M 上下文）追赶 |
| 效率与数据 | 依赖 Mercor、micro1 等外包数据管线 | METR 实测研发加速 1.9x–2x；智能体工时乘数 19x vs OpenAI 8.0x | Mercor \$3B 属 Gross ARR，远期受 RSI 样本效率重估 |

## 交叉核查与口径边界
- 本工作台核查（招聘条款）：原访谈称 Anthropic 不愿招华人缺乏统计支撑；FourWeekMBA 审计其官网 634/634（100%）岗位均声明支持签证担保，仅 4 个公共部门岗（0.6%）限 US person，涉华限制针对中资持股超 50% 的客户实体，15 CFR 734.13 视同出口约束适用于全部美厂。
- 本工作台核查（履历与营收口径）：DePue 曾于 2025-10 短暂离休后与 Eric、Troy Luhman 回归带预训练样本效率组，2026-04 再离职并于 2026-07 发表《A Stargate for Data》；Mercor \$3B 为 Gross ARR（60%–70% 付给专家），D 轮融资 \$750M、估值 \$20B，毛利显著低于纯软件 SaaS。

---

## 原文摘录与一手信源存证

> OpenAI 的研究文化有点像有注意力缺陷多动障碍，能做出惊人的突破，但不太擅长集中精力，也不太擅长把事情做扎实。我觉得 Anthropic 执行力很强，擅长一遍又一遍把该做的事做好。显然，它的研究突破没那么多。
> — 原文摘录，文字段落 1；证据 `digest-material-fd2f253f9ed37735ef1d5dcbb8f21dcdc7ef8913c7f79ff7e2a4c99f3b17d554-excerpt-1@2`

> 所以谁赢得这场竞赛，归根结底取决于你觉得还需要一次大的突破，还是靠一次又一次把事做对。如果靠的是执行力，我觉得 Anthropic 显然会赢。如果胜负取决于有个人冒出一个天才点子、一夜之间改变整个领域，谁先想到谁就赢，那显然 OpenAI 实际上已经做过不止一次了。
> — 原文摘录，文字段落 2；证据 `digest-material-fd2f253f9ed37735ef1d5dcbb8f21dcdc7ef8913c7f79ff7e2a4c99f3b17d554-excerpt-2@2`

一手材料：

- Inside the intelligence explosion — Will DePue (Sabrina Halper Show) · Sabrina Halper Show · [原站](https://podcasts.apple.com/us/podcast/inside-the-intelligence-explosion-will-depue/id1627753991?i=1000804694361) · [主体档案：Sabrina Halper](../entities/people/Sabrina%20Halper.md) / [主体档案：Will DePue](../entities/people/Will%20DePue.md) · [本地原件](../../../raw/667b3978e6ecde1b7b8ef609fcf196c84ac46223eb8b7f0db95af8dfc36bcee9)
  材料版本 `digest-material-667b3978e6ecde1b7b8ef609fcf196c84ac46223eb8b7f0db95af8dfc36bcee9@1`；获取方式 `http_full_text`。
  > At 23, Will DePue is one of the most brilliant and interesting people on the internet. He joined OpenAI at 20, was a core contributor to Sora, and left the lab earlier this year. — 原文提取
  > I caught Will in his unemployment era, though he’s busier than most people and hardly sleeping. — 原文提取
- About — Will DePue · Will DePue · [原站](https://willdepue.net/about) · [主体档案：Will DePue](../entities/people/Will%20DePue.md) · [本地原件](../../../raw/75a6f6f4a33fb0e0346c9307f27216cb764e3692a111c627a98981afe3d32be0)
  材料版本 `digest-material-75a6f6f4a33fb0e0346c9307f27216cb764e3692a111c627a98981afe3d32be0@1`；获取方式 `http_full_text`。
  > I was born in 2003 in Seattle, Washington, where I lived until moving to Buenos Aires, Argentina as a child. I lived in BA for 5 years, having moved there with my family as part of a radical Christian intentional community. — 原文提取
  > Later, my family moved to Los Angeles, where I went to middle and high school. Both of my parents are from the south, Georgia and Alabama respectively, which I have great appreciation for. — 原文提取
- An Ex-OpenAI Researcher's Anthropic Hiring Claim, Checked · FourWeekMBA · [原站](https://fourweekmba.com/ai-an-ex-openai-researchers-anthropic-hiring-claim-checked/) · [主体档案：FourWeekMBA](../entities/companies/FourWeekMBA.md) · [本地原件](../../../raw/80cbfdc8b4bd4cd74ca6345584b8e13045b812764f464d5a57f5e4ed1517132e)
  材料版本 `digest-material-80cbfdc8b4bd4cd74ca6345584b8e13045b812764f464d5a57f5e4ed1517132e@1`；获取方式 `http_full_text`。
  > A clip posted on X by Fireside Alpha had about 85,000 views when we read it. — 原文提取
  > We checked the claim against what is on record about Anthropic, whose shares we track on our Anthropic stock page. — 原文提取

归属与范围：已穿透定位原始一手播客出处为 Sabrina Halper Show《Inside the intelligence explosion — Will DePue》（Apple Podcasts，2026-11-29 16:05 UTC 发布，时长 1h 11m），并抓获受访者个人官网履历 willdepue.net/about 与 FourWeekMBA 2026-11-29 独立招聘事实核查（含 Anthropic 官网 634 个在招岗位统计）；公众号「前排InFront」（2026-12-05）中文稿件退居 trigger\_source。正文严格区分受访者主观访谈证言与已核实的组织/财务/招聘事实，未独立验证的内部传闻已登记为规范来源缺口。

来源缺口：

- `unavailable`：Sabrina Halper Show《Inside the intelligence explosion — Will DePue》（2026-11-29，时长 1h 11m）受流媒体平台防爬策略与苹果播客无内嵌逐字稿限制，未能直接抓获原版英文音视频逐字稿全文；已抓获 Apple Podcasts 节目单页与 24 段时间戳、Will DePue 官网履历及 FourWeekMBA 事实核查全文，部分中文长对话细节仅依前排InFront 中文文字整理版保留边界标注。 [线索](https://podcasts.apple.com/us/podcast/inside-the-intelligence-explosion-will-depue/id1627753991?i=1000804694361)
- `not_disclosed`：Will DePue 在访谈中关于「Anthropic 不太愿意招华人、OpenAI 华人更多」、两家实验室员工交叉恋爱比例、早期 RL 模型思维链出现特定族裔身份自述、OpenAI 自动化研究实习生内部路线宣布时间、以及非公开芯片随机种子溯源技术细节，均属个人口头访谈证言，OpenAI 与 Anthropic 官方均未公布员工国籍统计或内部模型细节。 [线索](https://fourweekmba.com/ai-an-ex-openai-researchers-anthropic-hiring-claim-checked/)
- `not_disclosed`：访谈提及的 Sora 1 训练数据「约 2% 文字、98% 图片与视频」比例、AI 音乐超过人类 99% 作品的外推判断，以及数据标注商 Mercor / micro1 的客户结构、净毛利拆解与 Macrogrants 单笔资助明细，均未在对应公司或机构的经审计财务报告中完整披露。 [线索](https://willdepue.net/about)
- `pending_verification`：实体关系入库跳过 (Will DePue --affiliated\_with--\> OpenAI)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）
- `pending_verification`：实体关系入库跳过 (Will DePue --founded--\> Macrogrants)：谓词 'founded' 不允许 from 实体类型 'company'（仅允许 \['person'\]）

[返回赛道总览](../赛道总览.md#digest-fd2f253f9ed37735) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
