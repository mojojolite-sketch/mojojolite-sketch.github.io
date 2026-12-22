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
- 观点：==Skild AI S1将机器人控制推入视频上下文学习阶段==，以单条演示视频替代昂贵微调，在10万小时预训练下实现未见长程任务66%成功率。
- 定义：上下文学习器（In-Context Learner，指推理时仅靠上下文示例即可泛化新任务、无需更新权重的模型）采用类上下文学习（ICL-style，即推理期输入示范视频直接输出动作）机制，与依赖文本指令和后训练的语言提示视觉-语言-动作（VLA）模型形成代际分野。
- 背景与归属：Skild AI于2026年8月发布官方技术博客《Introducing S1: In-Context Learning for Robotics》，依托英伟达人工智能（NVIDIA AI，指英伟达提供的GPU算力、仿真与数据清洗全栈设施）基础设施，披露S1在数据清洗、规模律及分布偏移下的系统基准。

## 领域运行图景与关键约束锚点
具身智能落地长期受困于部署成本与泛化边界的剪刀差。当前主流语言提示VLA模型相当于自然语言处理早期的双向编码器表征（BERT，2018年预训练语言模型，需针对每个下游任务单独收集标注并微调参数）阶段：面对工厂或办公室内未见过的长程操作，团队往往需要采集数百至数千条遥操作轨迹并重新微调权重，周期拉长至数周，边际部署成本高企。

S1试图复刻语言模型从生成式预训练第一代（GPT-1，验证预训练加微调范式）与第二代（GPT-2，初现零样本泛化）演进至GPT-3与ChatGPT的跃迁路径，使机器人仅凭人类在现场录制的一段第一人称或第三人称示范视频，便在几分钟内接管新任务。Skild AI的内部演进轨迹清晰记录了这一爬坡过程：2025年9月发布全能运动控制基础模型（LocoFormer，基于上下文历史自适应不同地形与负载的运动策略）；2026年2月取得域内上下文学习结果（In-Domain ICL Results，验证同分布场景下视频提示的可行性）；2026年5月攻克分布外翻煎饼任务；2026年8月正式推出S1通用基础模型。

数据侧的硬约束决定了规模化上限：低质或轨迹断裂的演示在预训练中会污染动作分布，因此Skild AI在数据引擎中强制执行1:3的质检预算配比，即每投入\$1采集原始数据，配套投入\$3用于清洗、过滤与质量审核。

现场部署瓶颈与规模跃迁可归纳为三条工程因果链：
- 传统VLA依赖语言指令与下游微调 → 面对未见长程任务需380至2,000条遥操作演示 → ==部署周期拉长至数周且跨场景泛化停滞在9%==
- 多源数据引擎叠加1:3质检预算 → 三重门控将数百万小时原始数据精炼至10万小时 → ==S1未见任务成功率随规模跃升至66%（约7倍于VLA）==
- 推理期直接输入单条现场示范视频 → 跳过权重更新并在11分钟内完成办公室盆栽换盆 → ==单条视频提示效用等效约380条长程微调演示==

## 四源数据引擎与1:3质检壁垒
S1预训练底座由四类异构数据源汇聚而成：人类遥操作真机数据、通用操作接口（UMI）手持采集数据、第一人称人类操作视频，以及基于NVIDIA Isaac Lab与Newton物理引擎生成的大规模域随机化仿真轨迹。原始视频池规模达数百万小时，随后接入NVIDIA Cosmos Curator进行自动化流水线清洗。

为避免垃圾进、垃圾出，团队设立了三道刚性质量门控：第一道校验动作精度，剔除位姿漂移与执行失败片段；第二道校验时序连贯性，过滤跳帧与中断轨迹；第三道校验物理保真度，筛除仿真穿模与动力学失真样本。经过1:3高强度质检预算筛选后，最终凝练出10万小时高纯度预训练子集用于S1主干训练。这种重清洗、轻堆量的工程哲学，解释了为何同等规模下S1在长程动作稳定性上显著领先。

## 规模律实证与未见任务七倍鸿沟
Skild AI在耗时4至8分钟的多步骤长程操作基准上，采用累计分步成功率（任务拆解为连续子步骤，系统记录每一步推进比例）对S1视频上下文学习与语言提示VLA进行了1k至100k小时的四档规模对照。

![原站图表 · Fig. 4 预训练规模（1k–100k 小时）下 ICL 与语言提示 VLA 在已见/未见任务上的成功率对比](assets/skild_s1_fig4_scaling.webp)

数据呈现出鲜明的交叉与分化规律。在已见任务上，1k小时小规模区间内语言提示VLA以53%领先ICL的43%，原因在于小数据下文本先验更易过拟合已知任务；随着预训练数据扩充至100k小时，S1 ICL反超并达到约96%，高于VLA的89%。真正的分水岭出现在未见长程任务：在1k、10k、30k、100k小时四个量级上，语言提示VLA的成功率依次为0%、2%、4%、9%，几乎陷入平台期；同期S1 ICL则从1%爬升至10%、28%，在100k小时跃升至66%，拉开约7倍的代差。

## 分布偏移鲁棒性与现场部署效率
真实工业与商用场景充满不可控扰动。团队设计了L1至L5五个递进级别的分布偏移压力测试，其中最严苛的L5级别要求将一半操作动作切换至对侧机械臂执行，彻底打乱空间对称性与运动学映射。

![原站图表 · Fig. 5 部署场景偏离训练条件（L1–L5）下 ICL 与语言提示 VLA 成功率对比](assets/skild_s1_fig5_shift_train.webp)

在部署场景偏离训练条件的测试中，从L1到L5，语言提示VLA的成功率由89%依次滑落至82%、82%、68%、33%；S1 ICL则保持在96%、91%、86%、86%、75%，在极端L5偏移下仍维持42个百分点的领先优势。

![原站图表 · Fig. 6 固定训练条件时部署场景偏离上下文视频演示（L1–L5）下的 ICL 成功率](assets/skild_s1_fig6_shift_demo.webp)

在固定训练条件、仅让部署环境偏离上下文演示视频的测试中，S1 ICL在L1至L4级别维持在96%至75%的可用区间，但在L5换臂偏移下骤降至46%。这说明视频提示对环境外观与物体位姿具备强鲁棒性，但当示范视频与真机执行在左右臂拓扑上发生剧烈背离时，仍会触及泛化边界。

![原站图表 · Fig. 7 未见长程任务下单条 ICL 视频提示（66%）对标 VLA 后训练演示数（约 380 条匹配、2,000 条达 86%）](assets/skild_s1_fig7_icl_vs_sft.webp)

样本效率对照进一步量化了商业价值。在未见长程任务中，S1仅凭单条现场演示视频即可拿下66%成功率；语言提示VLA若想追平这一分数，必须额外采集约380条长程遥操作演示（折合50至100小时真机工时）进行监督微调（SFT）。若继续投入至2,000条微调演示，VLA上限可推高至86%。现场实测案例显示，面对办公室盆栽换盆这一全新任务，S1从录制示范视频到真机完成全流程仅耗时11分钟。

| 评测维度 | 语言提示 VLA | Skild S1 视频 ICL | 关键差值或等效换算 |
| --- | --- | --- | --- |
| 已见任务（1k → 100k 小时） | 53% → 89% | 43% → ~96% | 100k 小时反超约 7 个百分点 |
| 未见长程任务（1k → 100k 小时） | 0% → 2% → 4% → 9% | 1% → 10% → 28% → 66% | 100k 小时拉开约 7 倍差距 |
| 训练分布偏移（L1 → L5） | 89% → 82% → 82% → 68% → 33% | 96% → 91% → 86% → 86% → 75% | L5 极端偏移领先 42 个百分点 |
| 演示分布偏移（L1 → L5） | 不适用 | 96%–75%（L1–L4）→ 46%（L5） | 跨臂拓扑偏移暴露泛化下限 |
| 未见任务达 66% 所需成本 | 约 380 条长程微调演示（50–100 小时） | 1 条示范视频（现场约 11 分钟） | 2,000 条微调演示可将 VLA 推至 86% |

## 交叉核查与口径边界
本工作台核查确认，上述标度曲线、L1至L5偏移得分、1:3质检配比及11分钟换盆案例均直接源自Skild AI 2026年8月官方博客披露的内部基准测试套件；需注意该套件在4至8分钟长程任务中采用含人工干预恢复机制的累计分步计分口径，与零干预端到端成功率存在统计差异。同时，官方未披露1:3质检预算中算力与人工审核的拆分比例，也未公布四类数据源在三重门控下的具体淘汰率。对于外界流传的Skild AI年化收入达\$100M及收购Fetch Robotics等市场传闻，本工作台核查未见官方公告或一手财报佐证，归入待证信息。本工作台推断，S1在商用早期最先跑通的将是高换型频次、单任务允许人工录制短视频示范的半结构化作业，而对99%以上零干预良率的产线仍需叠加以SFT为代表的后训练兜底。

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
