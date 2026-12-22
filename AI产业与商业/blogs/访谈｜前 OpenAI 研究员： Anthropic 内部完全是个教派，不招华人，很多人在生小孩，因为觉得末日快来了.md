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
- 观点：==OpenAI 凭自下而上小团队领跑突破但正被大厂化稀释，Anthropic 以强纪律重注递归自我改进（RSI）==，竞速正压缩安全冗余。
- 定义：前 OpenAI 研究员 Will DePue 复盘后训练内幕、数据外包飞轮与独立科研资助。
- 背景与归属：Sabrina Halper Show（2026-11-29）专访与 The Business Engineer 核查；micro1 赞助。

## 命题界定、主旨定义与操作框架
2026 年 11 月 29 日，播客主理人 Sabrina Halper（简称 Halper）专访 23 岁前 OpenAI Researcher（前沿模型研究员）Will DePue（简称 DePue；其个人短信通讯订阅口令为 DEPUE）。DePue 20 岁经 Alexey Guzey 推荐通过 Residency 入职，直接参与 Sora 1/2 及 GPT-4o、o3、o4-mini、GPT-5 后训练，后与 Eric、Troy Luhman 建预训练样本效率组，2026 年 4 月离职发起 Macrogrants 与 Unemployment Labs。

对话围绕一线真问题展开：前沿实验室如何运转，商业竞速又怎样重塑组织文化与数据链。DePue 给出鲜明对照：
- OpenAI 的风投基因与大厂化：早期呈自下而上特色，Sora 1 仅由约 5 人小队在角落启动，在 GPT-4、Q* 与强化学习上屡出突破；但扩招并大量引入 Meta 工程师后节奏趋于分散，专注度被拉低。
- Anthropic 的执行纪律：擅长把已验证路线反复做实并全力押注 RSI，高度一致的使命感令外界感到接近“教派式”凝聚力（DePue 称 2023 年 7 月初进 OpenAI 时也有类似体感）。两家研究员社交圈与跨厂流动高度重叠。

商业发布节奏压过慢变量隔离 → 关键后训练冲刺常缩至约 30 人小队赶工 → ==各家模型实质安全落差有限，Claude 高频拒答偏表层策略==（失效边界：属前员工主观观感，缺第三方红队量化审计）。

细节上，两家研发动向常经内部 Slack、Twitter 与 NeurIPS 外泄，OpenAI 曾让入职 6 个月的本科实习生接触高敏资产；GPT-4o/o3/GPT-5 的降谄媚与性格调优工艺粗糙，性格实为人为设定；Sora 1 沿用近乎一致的 Transformer，以 2% 文字加 98% 图视涌现局部物理填补。

## 数据飞轮、蒸馏上限与独立科研
- 数据供应链与 RSI：资本催熟专家数据采买（Mercor 营收由 \$2B 冲向 \$3B，与 micro1、Surge 分享预算），DePue 认为数据公司是临近超级智能前最后存活的商业，但高纯度 RSI 将取代千次人工示范。
- 蒸馏天花板与开源工程：借公开模型（如 Fable、Astra）词元蒸馏虽高效，但冲向 GPT-7/8 泛化仍须 2008 年论坛等高噪声原始语料；他肯定 Chinese（中国）AI 生态（DeepSeek、Kimi K3 等）的系统工程能力，并尝试从开源权重反推训练 GPU。
- Macrogrants 与慢区：资助“随算力或飞行时长线性产发现”的极客项目（如维苏威卷轴 Luke Farritor、激光雷达航测遗迹 Mehran Jalali、NASA 数据寻小行星及 Minecraft 智能体）；预测 Suno 等超强刺激将催生反技术“慢区”。

| 维度 | OpenAI（受访者亲历） | Anthropic（访谈与市场） | 独立科研与数据链 |
| --- | --- | --- | --- |
| 组织与人才 | 风投小队起步，大厂化后分散 | 强纪律、高凝聚、重注 RSI | Macrogrants 极客网络 |
| 研发与资本 | 约 30 人冲刺后训练与 Sora | 2026-11-18 上市定价 \$83，次日破 \$1T；算力占收比 56.6% | Kimi K3（2.8T MoE / 1M）追赶 |
| 效率与数据 | 依赖 Mercor、micro1 外包 | METR 实测加速 1.9x–2x；工时乘数 19x 对 8.0x | Mercor \$3B 属 Gross ARR |

## 交叉核查与口径边界
- 涉华招聘核查：本工作台核查 The Business Engineer（简称 Business Engineer，其核查栏标注 Checked）针对 X 上 Fireside Alpha 8.5 万浏览 CLIP（播客片段）的审计：DePue 称 Anthropic“不愿招华人”缺国籍统计支撑；官网 634 个开放 JOB（招聘岗位）100% 声明支持签证担保，仅 4 个公共部门岗（0.6%）限 US person。
- 政策与营收口径：Anthropic 2025 年 9 月禁令针对中资持股超 50% 客户，15 CFR 734.13 视同出口适用全美企；Mercor \$3B 为 Gross ARR（60%–70% 付专家，D 轮 \$750M/估值 \$20B），毛利低于纯 SaaS。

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
