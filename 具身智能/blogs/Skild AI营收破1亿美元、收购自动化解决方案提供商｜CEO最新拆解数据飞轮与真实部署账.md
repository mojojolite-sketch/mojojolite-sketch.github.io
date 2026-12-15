---
title: "Skild AI S1 视频上下文具身基础模型：1:3 质控数据引擎、10 万小时缩放定律与分布偏移实测"
type: blog_digest
sector: "具身智能"
source: "Deepak Pathak (Skild AI)"
published_at: "2026-11-30"
raw_sha256: "5777e8d9259315ea26d24f3226da991e3430ec706963057b93e1a599ccd301f3"
material_version: "digest-material-5777e8d9259315ea26d24f3226da991e3430ec706963057b93e1a599ccd301f3@1"
origin_url: "https://www.skild.ai/blogs/s1"
trigger_source: "SourceMind"
trigger_url: "https://mp.weixin.qq.com/s/1EcvLeYGUR6ua2nvzul5Cg"
trigger_title: "Skild AI营收破1亿美元、收购自动化解决方案提供商｜CEO最新拆解数据飞轮与真实部署账"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "工业落地与商业模式"
secondary_topics: ["模型与策略架构"]
topic_confidence: 0.6382
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "official_blog"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "vla_autoregressive", "system": "Skild Brain / S1 (100 Hz End-to-End)", "entity": "Skild AI", "mechanism": "视觉等传感器直接向关节输出 100 Hz 电机指令（末端 PD 衔至 2 kHz），经中期训练映射不同硬件至统一表征，支撑跨 15–20 种形态上下文学习。", "metric_or_tradeoff": "已见任务约 96%，未见长程（超 10 分钟）单视频等效 VLA 50–100 小时且半秒试错 50 次；真实场景单示范仅约 70%，落地仍需 3 小时微调。", "source_url": "https://www.skild.ai/blogs/s1"}, {"layer_id": "data_acquisition", "pattern_id": "sim_synthetic_rl", "system": "Skild Multi-Stage Data & Deployment Flywheel", "entity": "Skild AI", "mechanism": "仿真（力学/接触）加人类视频预训练，少量 UMI/遥操作后训练，再用现场部署回流与真机在线 RL 及足球自博弈持续优化或蒸馏。", "metric_or_tradeoff": "S1 仅用数百万小时中筛选出的 10 万小时（盲目堆量有害）；仓库抓取在线 RL 从 4 月 83% 自主升至 6 月底 100%，但高精密产线零容错。", "source_url": "https://www.skild.ai/blogs/s1"}, {"layer_id": "training_infra_deploy", "pattern_id": "raas_industrial_cell", "system": "Skild + Zebra Robotics Deployment Stack", "entity": "Skild AI", "mechanism": "用 5 万美元纯视觉夹爪硬件（回避寿命 30–40 小时灵巧手）直嵌原有工位装配 10 万美元 GPU，并收购 Zebra 机器人业务补充安全认证与部署团队。", "metric_or_tradeoff": "绕开传统自动化 10 个月定制，早期 S1 用 3 小时微调即入休斯敦工厂（1% 错因系来料螺丝不良）；代价是重人力交付与蒸馏压低 ARPU。", "source_url": "https://www.skild.ai/blogs/s1"}]
---

<a id="digest-5777e8d9259315ea"></a>
# Skild AI S1 视频上下文具身基础模型：1:3 质控数据引擎、10 万小时缩放定律与分布偏移实测

2026-11-30 · Deepak Pathak (Skild AI) · 有来源缺口

[本地原件归档](../../../raw/5777e8d9259315ea26d24f3226da991e3430ec706963057b93e1a599ccd301f3) · 固定材料版本 `digest-material-5777e8d9259315ea26d24f3226da991e3430ec706963057b93e1a599ccd301f3@1` · [一手原站](https://www.skild.ai/blogs/s1) · [触发线索（SourceMind）](https://mp.weixin.qq.com/s/1EcvLeYGUR6ua2nvzul5Cg)

## 观点

- 观点：S1 以单条视频演示在推理期免微调驱动长达 10 分钟的未见长程操作（100k 小时下未见任务 66% 对语言 VLA 9%），但距工业高可靠节拍仍有差距且评测依赖内部套件。
- 定义：Skild AI 推出的视频上下文学习（In-Context Learning，ICL）具身基础模型，通过大规模预训练实现跨本体零微调适配，替代每逢新任务重采微调的传统 Vision-Language-Action（VLA）范式。
- 背景与归属：依据 Skild AI 2026-08 官方技术博客 [Introducing S1](https://www.skild.ai/blogs/s1) 整理，属研发方自发布技术报告，评测套件与清洗管线未开源。

## 视频上下文机制与 1:3 质控数据引擎（Data Engine）

Skild AI 将传统 VLA 类比为 NLP 的 BERT 阶段（结合 FACTR 2 结论），认为预训练的核心价值在于催生类似 GPT-1、GPT-2 到 GPT-3 及 ChatGPT 的 ICL-style 范式迁移。面对叠床单、打结、翻煎饼等长程精细动作（Action），语言指令粒度过粗；S1 在推理上下文输入单条演示视频，由冻结权重隐式完成跨视角、跨本体功能对应与进度追踪（承接 2025-09 移动模型 LocoFormer，2026-05 跑通分布外翻煎饼，2026-08 正式发布）。

Data Engine 同步扩建四类管线以平衡硬件贴近度、多样性与可扩展性：机器人遥操作（Robot teleop）、手持夹爪（UMI）、人类第一视角视频与物理仿真（Isaac Lab / Newton 及 DR 域随机化，配合 NVIDIA Cosmos Curator 自动化清洗）。为防低质轨迹污染缩放曲线，官方披露每投入 \$1 采数配套 \$3 质控，按底层精度、任务连贯性与标注保真度三道门禁，从数百万小时原始池中严筛出 10 万小时预训练子集。

## 10 万小时缩放定律、L1–L5 分布偏移与样本效率

在 1k 至 100k 小时受控对照（4–8 分钟长程任务、累积每步成功率）中：已见任务在 1k 小时时语言 VLA（53%）高于 ICL（43%），扩至 100k 小时后 S1 ICL 达约 96% 反超 VLA（89%）；未见任务在 1k、10k、30k、100k 小时上，语言 VLA 仅由 0% 缓升至 2%、4% 与 9%，S1 ICL 则跃升至 1%、10%、28% 与 66%（约 7 倍差距）。计时实录中，办公室盆栽换盆从录完一条视频演示到真机启动自主执行仅耗时 11 分钟。

![原站图表 · Fig. 4 预训练规模（1k–100k 小时）下 ICL 与语言提示 VLA 在已见/未见任务上的成功率对比](assets/skild_s1_fig4_scaling.webp)

五级分布偏移（L1 同摆位至 L5 迫使半数动作切换对侧手臂）测试显示：偏离训练条件时，L1 至 L5 成功率 VLA 为 89%/82%/82%/68%/33%，ICL 为 96%/91%/86%/86%/75%（L5 领先 +42 个百分点）；偏离演示视频时，ICL 在 L1 至 L4 保持 96%–75%，至 L5 跨臂重组降至 46%。插值测算显示，S1 单条视频提示（66%）约等价于为 VLA 采集 380 条长程遥操作（50–100 小时）做 SFT 后训练，但 2,000 条 SFT 下 VLA 可达 86%。

![原站图表 · Fig. 5 部署场景偏离训练条件（L1–L5）下 ICL 与语言提示 VLA 成功率对比](assets/skild_s1_fig5_shift_train.webp)

![原站图表 · Fig. 6 固定训练条件时部署场景偏离上下文视频演示（L1–L5）下的 ICL 成功率](assets/skild_s1_fig6_shift_demo.webp)

![原站图表 · Fig. 7 未见长程任务下单条 ICL 视频提示（66%）对标 VLA 后训练演示数（约 380 条匹配、2,000 条达 86%）](assets/skild_s1_fig7_icl_vs_sft.webp)

## 交叉核查与口径边界

本工作台核查提示：上述缩放与 L1–L5 评测均基于内部套件，且长程失败时引入人工干预恢复以统计累积步成功率；1:3 质控中算力与人工拆分及各源淘汰率未公开。此外，外部传闻的 1 亿美元营收拆分及收购原 Fetch Robotics 自动化业务的对价与并表细节均缺一手原件，不纳入实证结论。

---

## 原文摘录与一手信源存证

> 从 1957 年的主从机械臂遥操作算起，过去近 70 年，机器人行业反复上演着相似的演示，身边却依然没有机器人。Skild AI 联合创始人兼 CEO、卡内基梅隆大学副教授 Deepak Pathak\[1\] 在最新演讲中直言：机器人缺的不是硬件，而是一个跨本体、跨任务共享的大脑；而这个行业最有价值的数据，是现在还不存在的部署数据。
> — 原文摘录，文字段落 1；证据 `digest-material-5777e8d9259315ea26d24f3226da991e3430ec706963057b93e1a599ccd301f3-excerpt-1@1`

> 为什么重要：具身智能当下正卡在两道现实拷问上——烧掉几十亿美元做预训练，为什么每换一个场景仍要采几十上百小时数据？靠什么建起像大模型那样的数据飞轮？Pathak 在现场披露，Skild 来自多个垂直领域的收入已突破 1 亿美元，模型已进入 NVIDIA 休斯敦工厂和仓库产线。这场演讲少见地把技术路线、数据账和商业部署放到同一张桌上讲透，也直指行业里不少流行误区。
> — 原文摘录，文字段落 2；证据 `digest-material-5777e8d9259315ea26d24f3226da991e3430ec706963057b93e1a599ccd301f3-excerpt-2@1`

一手材料：

- Introducing S1: In-Context Learning for Robotics · Skild AI · [原站](https://www.skild.ai/blogs/s1) · [主体档案：Skild AI](../entities/companies/Skild%20AI.md) · [本地原件](../../../raw/f939f79d4ceed788cc73a7cb354fbd0125e5dc667d20b1ade7476f693920dc50)
  材料版本 `digest-material-f939f79d4ceed788cc73a7cb354fbd0125e5dc667d20b1ade7476f693920dc50@1`；获取方式 `http_full_text`。
  > The evolution of language modeling provides a blueprint for turning capable models into useful general-purpose tools. — 原文提取
  > Robotics thus far has been stuck in the BERT era. The past few years of robotics research have shown that we can learn a range of complex behaviors using deep neural networks. — 原文提取

归属与范围：经查站内已有 2026-09-10 NVIDIA 官方博客与 2026-09-15 GEN-1.5/S1 横评，本篇系 SourceMind 整理的 Deepak Pathak 最新专场演讲与 Q&A 实录，新增了收购 Zebra 机器人自动化业务（原 Fetch Robotics）部署团队逻辑、NVIDIA 休斯敦工厂 3 小时微调接入细节、仓库 4 月 83% 到 6 月底 100% 真机 RL 爬坡及三井食品包装/西海岸配送等增量账本，故单独立档并与既有档案交叉链接。已拉取参考链接 skild.ai/blogs/s1 官方全文并登记未公开演讲原始录像与并购财务拆分缺口。

来源缺口：

- `unavailable`：SourceMind 编译的 Deepak Pathak 演讲与问答实录未提供原始英文演讲视频或会议主办方一手网页链接，演讲具体举办日期、主办场合及 PPT 图表原件暂未取回。 [线索](https://deepakpathak.com/)
- `not_disclosed`：收购 Zebra Technologies 机器人自动化业务（原 Fetch Robotics）的交易对价、并表时间点以及 1 亿美元多垂直领域营收中纯模型软件与部署/集成服务占比未在演讲中拆解披露。 [线索](https://www.skild.ai/blogs/s1)

[返回赛道总览](../赛道总览.md#digest-5777e8d9259315ea) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
