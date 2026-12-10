---
title: "访谈｜前 OpenAI 研究员： Anthropic 内部完全是个教派，不招华人，很多人在生小孩，因为觉得末日快来了"
type: blog_digest
sector: "AI产业与商业"
source: "Sabrina Halper Show · Will DePue (Apple Podcasts)"
published_at: "2026-12-05"
raw_sha256: "fd2f253f9ed37735ef1d5dcbb8f21dcdc7ef8913c7f79ff7e2a4c99f3b17d554"
material_version: "digest-material-fd2f253f9ed37735ef1d5dcbb8f21dcdc7ef8913c7f79ff7e2a4c99f3b17d554@1"
origin_url: "https://podcasts.apple.com/us/podcast/inside-the-intelligence-explosion-will-depue/id1627753991?i=1000804694361"
trigger_source: "前排InFront"
trigger_url: "https://mp.weixin.qq.com/s/DGlO7Fc8wOWHQ7vl3OU-AA"
user_comments: ""
status: "processed_with_gaps"
doc_kind: "dialogue"
research_lens: "framework_bio"
origin_domain: "podcast"
---

<a id="digest-fd2f253f9ed37735"></a>
# 访谈｜前 OpenAI 研究员： Anthropic 内部完全是个教派，不招华人，很多人在生小孩，因为觉得末日快来了

2026-12-05 · Sabrina Halper Show · Will DePue (Apple Podcasts) · 有来源缺口

[本地原件归档](../../../raw/fd2f253f9ed37735ef1d5dcbb8f21dcdc7ef8913c7f79ff7e2a4c99f3b17d554) · 固定材料版本 `digest-material-fd2f253f9ed37735ef1d5dcbb8f21dcdc7ef8913c7f79ff7e2a4c99f3b17d554@1` · [一手原站](https://podcasts.apple.com/us/podcast/inside-the-intelligence-explosion-will-depue/id1627753991?i=1000804694361) · [触发线索（前排InFront）](https://mp.weixin.qq.com/s/DGlO7Fc8wOWHQ7vl3OU-AA)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==核心定义==：本篇归档面向前沿模型竞争格局与实验室组织分化的长对话实录（Sabrina Halper Show 第 2026-11-29 期《Inside the intelligence explosion — Will DePue》），重点拆解 OpenAI 与 Anthropic 在研究突破与工程执行、递归自我改进（RSI）押注、后训练对齐及算力/数据供给链上的核心机制分歧，并记录前沿研究员离职后向独立科研资助（Macrogrants）迁移的样本路径。
- 背景与归属：原节目由科技投资人兼主持人 Sabrina Halper（[Apple Podcasts 单页](https://podcasts.apple.com/us/podcast/inside-the-intelligence-explosion-will-depue/id1627753991?i=1000804694361)，时长 1h 11m，含 24 段时间戳；赞助商为专家数据公司 micro1）对话 23 岁前 OpenAI 研究员 Will DePue（2023 年 7 月通过 OpenAI Residency 加入，参与 Sora 1 / Sora 2、GPT-4o / o3 / o4-mini / GPT-5 后训练，2026 年 4 月离职；详见 [Will DePue 官网履历](https://willdepue.net/about)）。本库所收中文文本由公众号「前排InFront」于 2026-12-05 整理发布（其中英文原音视频逐字稿未能直接抓取，完整 18 个章节中文对话均来源于该文字记录，而人员履历、Anthropic 招聘条款、上市定价与外部模型进度均已对照一手网站与监管材料独立核验）。
- 核心实证与边界：受访者处于「已离开 OpenAI 约八个月、正筹集资金推进 Macrogrants 与 Minecraft 智能体项目」的独立研究者立场，其关于「OpenAI 像注意力缺陷多动障碍型突破文化 vs Anthropic 强执行力」属于一线经历归纳；其关于「Anthropic 不太愿意招华人」「实验室一半人在跨公司恋爱」「Anthropic 员工因末日论集中生育」等说法均为个人口头观感，缺乏公开人事统计支撑，与客观组织事实存在明确边界。

> 口径与利益披露：本对话中对 OpenAI、Anthropic、SpaceX、Mercor、Kimi K3 及 AI 意识的多数判断属于受访者离职八个月后的个人口头证言，未经过两家实验室官方背书；节目由数据基础设施商 micro1 赞助，受访者在谈及训练数据市场时亦存在节目赞助商互动语境；本工作台将个人观点与经独立核查的客观披露分栏列示。

### 一、核心机制与关键观点拆解

- ==研发组织分化：突破驱动型（OpenAI）与执行驱动型（Anthropic）==：Will DePue 将 OpenAI 形容为具有风投实验室色彩的自下而上组织（如早期仅约 5 人在角落独立启动 Sora 1，团队由 Aditya、Tim 与 Bill 牵头），擅长在 GPT-4 早期扩展、Q* 与强化学习上做出改变范式的突破，但在规模扩张并从 Meta 大量引入大厂人员后，执行专注度有所稀释；相对而言，Anthropic（参见 [Anthropic 主体档案](../entities/companies/Anthropic.md)）执行纪律极强，擅长把已验证路线反复做扎实并全力压注递归自我改进（RSI），虽然原创重大研究突破较少但执行稳定性高，内部「末日感与使命感」也比大厂化后的 OpenAI 更浓。
- ==安全与后训练现实：商业竞争压缩安全冗余==：访谈指出 OpenAI、Anthropic 及 xAI 在实际模型输出层面的安全本质差距并不大（Claude 的高频拒答更多体现为表层策略）。两家实验室核心秘密在内部通过 Slack 流动、在 Twitter 公开讨论及 NeurIPS 会议上持续外泄，且 OpenAI 曾允许仅入职六个月的本科实习生接触高敏感模型资产；受制于激烈竞争与 CEO 节奏，实验室难以部署会拖慢迭代的严格安全措施。在模型性格与「降谄媚（Sycophancy）」后训练上，Will DePue 直言前线实验室的后训练团队往往只有约 30 人在赶上线截止日期，工艺相对粗糙，模型性格属于公司人为设定。
- ==多模态与训练数据：Sora 物理涌现、Mercor 放量与蒸馏上限==：Sora 1 的训练配比约 2% 为文字、98% 为图片与视频（沿用与 ChatGPT 近乎相同的 Transformer 架构），在未做专门物理建模下快速展现出对现实世界与人类面部的局部填补能力（Will DePue 自述曾在食堂自拍制作初代视频扩散深度伪造）。在训练数据端，Will DePue 认为资本主义预算已经跑通数据采买飞轮（提及 Mercor 营收由 20 亿美元迅速冲向 30 亿美元、与 micro1 及 Surge 共同承接实验室外包预算），并判断「数据公司是临近超级智能前最后存活的商业环节」，但一旦实现无需人类样本的 RSI，千次级的动作示范需求将被样本效率更高的算法取代。对于外部竞争与蒸馏，其认为借助公开前沿模型（如 Fable、Astra）词元进行蒸馏可以做出效率极高的系统（并指出竞争对手在系统与性能工程上表现突出），但若目标是推进到 GPT-7、GPT-8 等下一代泛化，仍必须回到高噪声互联网原始语料（如 2008 年论坛文本）上训练，仅靠蒸馏会遇到泛化天花板。
- ==独立科研与社会图景：Macrogrants、芯片溯源与「慢区」设想==：2026 年 4 月离职后，Will DePue（23 岁）围绕开源权重提取随机种子以反向推断训练 GPU 型号，同时与 Luke Farritor（维苏威挑战赛获胜者）、Mehran Jalali（利用 Waymo 同款激光雷达航测伯利兹与墨西哥丛林遗迹）、Riley Walz（Jmail）等年轻线上极客群体合作，依托 NASA 公开数据与云模型额度搜寻小行星与第九行星，并发起 Macrogrants 把高净值资金匹配给「随算力、Token 或飞行时长线性增加发现产出」的探索项目。对于社交媒体（Friendster、Facebook、Instagram、TikTok、Snapchat）与 AI 生成娱乐内容（如 Suno 音乐，其外推未来 AI 音乐将超越人类 99% 作品）引发的超强刺激成瘾，其预测未来可能出现类似「慢区（Slow Zone）」的反技术社区，作为部分家庭规避过强算法刺激的退出选择；同时批评硅谷因「十年末日论」推迟或盲目抢生子女的极端心态，认为在不确定的技术周期中，基础家庭生活与实际行动依然具备独立价值。

### 二、事实纠偏与跨信源交叉核查

1. ❌ 本工作台核查（Anthropic 招聘倾向言论缺乏数据支撑，与公开招聘条款及出口法律边界不符）：Will DePue 在访谈中称「OpenAI 华人多得多，因为我觉得 Anthropic 不太愿意招华人（I think ... It’s true）」，未提供任何比例数据或内部招聘指令。核查 [FourWeekMBA 事实核查报告（2026-11-29）](https://fourweekmba.com/ai-an-ex-openai-researchers-anthropic-hiring-claim-checked/) 对 Anthropic 官网全部 634 个在招职位的逐条审计显示，634/634（100%）的职位均明确声明提供工作签证担保（sponsor visas），仅有 4 个公共部门（Public Sector）岗位（占 0.6%）要求候选人为美国身份（US person）。Anthropic 公开披露的涉华限制针对的是「中资持股超 50% 的客户实体」（2025-09 客户服务条款更新）及支持芯片出口管制（Dario Amodei 2025-01 公开文章）；而美国出口管制条例 15 CFR 734.13 的「视同出口（deemed export）」合规约束适用于全部美国前沿实验室，Anthropic 与 OpenAI 均未发布任何按国籍或族裔统计的在职人员比例报告。
2. ⚠️ 本工作台核查（Anthropic 上市时点与 Will DePue 离职/回归履历精准口径）：播客中主持人称「Anthropic 这周上市了」，Will DePue 称「四月离职、已离开约八个月」。对照工作区 [Anthropic SEC Form S-1/A-3 档案](Anthropic%2C%20PBC%20%C2%B7%20SEC%20Form%20S-1_A%20%282026-11-17%29.md) 及公开挂牌记录，Anthropic（NASDAQ: ANT）于 2026-11-18 以 \$83.00/股完成 IPO 定价（高于此前 S-1/A-3 的 \$70.00–\$78.00 区间），2026-11-19 正式挂牌首日开盘价 \$111.50、市值突破 1 万亿美元，距 2026-11-29 播客上线间隔约 10 天。另对照 [Will DePue 官网履历](https://willdepue.net/about) 与公开报道，其在 2025 年 10 月曾短暂离休后重返 OpenAI，与 Eric Luhman、Troy Luhman 共同牵头专注样本效率的预训练探索团队，随后于 2026 年 4 月再度离职，整体在 OpenAI 累计跨越约三年，并在 2026 年 7 月发表过《A Stargate for Data》。
3. ⚠️ 本工作台核查（Mercor 20 亿至 30 亿美元营收的 Gross ARR 口径偏差）：Will DePue 估算 Mercor 营收刚由 20 亿美元迈向 30 亿美元。核查 2026 年 6 月至 11 月公开融资披露，Mercor 确于 2026 年 6 月突破 20 亿美元、11 月披露达到 30 亿美元并完成 7.5 亿美元 D 轮融资（估值 200 亿美元），但该 30 亿美元指标为「总计费年化运行率（Gross Annualized Revenue Run Rate）」，其中约 60%–70% 需按日支付给平台专家承包商（且超过 90% 来自少数头部实验室），其商业含金量显著区别于传统纯软件净经常性收入。
4. ✅ 本工作台核查（OpenAI vs Anthropic 研发节奏与 Kimi K3 架构边界的站内互证）：Will DePue 关于「Anthropic 全力压注 RSI、OpenAI 跟进且文化分化」的内部观察，与工作区已归档的 [METR 对 Anthropic 11 周审计与 Leopold Letter 5 拆解](Leopold%E4%B8%89%E5%AD%A3%E5%BA%A6%E6%8A%95%E8%B5%84%E8%80%85%E4%BF%A1.md) 高度互证（METR 实测 2025-10 以来 Anthropic 研发加速 1.9x–2x，Letter 5 测算 Anthropic 研究员智能体工时乘数达 19x 对比 OpenAI 研究组织 8.0x）。同时其提及「Kimi K3、K4 接近内部模型架构（普通 Transformer）」一点，经核实 Moonshot AI 已于 2026 年 7 月开源 2.8 万亿参数 MoE 架构的 Kimi K3（采用混合线性注意力 KDA 与 Attention Residuals、原生 1M 上下文）并于 2026 年 10 月发布 Kimi K3.1 Pro，Kimi K4 截至 2026 年 12 月初尚处于基础设施筹备传闻阶段、未商业发布。

### 三、OpenAI vs Anthropic 组织路径与产业要素横向对照

![机制横向对比：OpenAI vs Anthropic vs 访谈延伸对照：独立科研与数据供应链](assets/auto_fd2f253f_matrix.svg)

| 对比维度 | OpenAI（[OpenAI.md](../entities/companies/OpenAI.md)） | Anthropic（[Anthropic.md](../entities/companies/Anthropic.md)） | 访谈延伸对照：独立科研与数据供应链 |
| :--- | :--- | :--- | :--- | :--- |
| 组织文化与人才流向 | 早期具风投实验室与自下而上特色（如 5 人起步 Sora），随后引入大量 Meta 人才呈科技大厂化；内部存在一定研究分散度（Will DePue 称类似 ADHD 文化） | 强使命驱动与系统化执行纪律，早期「教派感/安全信念」保留更完整；两家核心研究员跨厂流动与社交网络高度重叠 | Alexey Guzey 推荐非常规背景研究员（Will DePue 20 岁退学入行）；离职后形成以 Macrogrants、Luke Farritor、Mehran Jalali 为代表的线上极客独立科研网络 |
| 技术路线与 RSI 押注 | 多次产出范式突破（GPT-4 扩展、Q*、推理、Sora 1 的 2% 文字 + 98% 图像视频多模态）；内部后来亦宣布「自动化研究实习生」RSI 目标 | 重点压注可重复工程执行与递归自我改进（RSI），S-1/A-3 披露算力支出占营收比压降至 56.6%，并于 2026-11 完成 NASDAQ: ANT 上市 | 开源社区通过 Kimi K3（2.8T MoE + 1M 上下文）与系统性能工程追赶，通过公开权重随机种子溯源 GPU 硬件 |
| 安全实践与数据依赖 | 与各家在模型输出安全上实质差距有限；曾允许短期实习生接触敏感资产；依赖 Mercor、micro1 等外部专家数据管线 | Claude 拒绝策略更显性但商业节奏同步提速；官网 634 个岗位全部声明支持签证担保，仅 4 个涉政岗限美国身份 | 外部数据商（Mercor 30 亿美元 Gross ARR）作为算力与实验室之间的缓冲层享受高增速，但面临高纯度 RSI 样本效率突破后的长期需求重估 |

→ 本工作台推断：前沿模型竞赛已从早期「靠少数天才点子单点突破」转向「资本强度、执行纪律、后训练工程与自动化研发飞轮（RSI）」的复合比拼。OpenAI 虽仍保留自下而上的创新基因，但在大厂化过程中面临专注度稀释；Anthropic 凭借强执行力与 IPO 后的巨额现金储备在工程迭代上建立优势，而两者共同面对的隐患在于激烈竞赛下安全冗余与信息隔离被系统性压缩。

### 核心观点

- ==观点==：本工作台推断，Will DePue 的离职访谈为观察 OpenAI 与 Anthropic 的内部组织分化提供了有价值的微观一线视角（印证 Anthropic 执行力与 RSI 决心占优、OpenAI 胜在范式突破但日趋大厂化），但其关于 Anthropic 排斥特定族裔招聘等爆炸性断言属于无数据支撑的个人口头观感（与 Anthropic 公开 634 个岗位 100% 声明签证担保的招聘事实不符）；投资与行业研判应采信其经 S-1/A-3 与 METR 审计互证的组织与工程斜率信号，同时剥离播客语境下的情绪化归因与未经审计的数据商毛收入估算。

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
- `unverified_claim`：实体关系入库跳过 (Will DePue --affiliated\_with--\> OpenAI)：谓词 'affiliated\_with' 不允许 from 实体类型 'company'（仅允许 \['person', 'organization'\]）
- `unverified_claim`：实体关系入库跳过 (Will DePue --founded--\> Macrogrants)：谓词 'founded' 不允许 from 实体类型 'company'（仅允许 \['person'\]）

[返回赛道总览](../赛道总览.md#digest-fd2f253f9ed37735) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
