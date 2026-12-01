---
title: "Skild AI营收破1亿美元、收购自动化解决方案提供商｜CEO最新拆解数据飞轮与真实部署账"
type: blog_digest
sector: "具身智能"
source: "Deepak Pathak (Skild AI)"
published_at: "2026-11-30"
raw_sha256: "5777e8d9259315ea26d24f3226da991e3430ec706963057b93e1a599ccd301f3"
material_version: "digest-material-5777e8d9259315ea26d24f3226da991e3430ec706963057b93e1a599ccd301f3@1"
origin_url: "https://www.skild.ai/blogs/s1"
trigger_source: "SourceMind"
trigger_url: "https://mp.weixin.qq.com/s/1EcvLeYGUR6ua2nvzul5Cg"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "工业落地与商业模式"
secondary_topics: ["模型与策略架构"]
topic_confidence: 0.6382
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "vla_autoregressive", "system": "Skild Brain / S1 (100 Hz End-to-End)", "entity": "Skild AI", "mechanism": "视觉等传感器直接向关节输出 100 Hz 电机指令（末端 PD 衔至 2 kHz），经中期训练映射不同硬件至统一表征，支撑跨 15–20 种形态上下文学习。", "metric_or_tradeoff": "已见任务约 96%，未见长程（超 10 分钟）单视频等效 VLA 50–100 小时且半秒试错 50 次；真实场景单示范仅约 70%，落地仍需 3 小时微调。", "source_url": "https://www.skild.ai/blogs/s1"}, {"layer_id": "data_acquisition", "pattern_id": "sim_synthetic_rl", "system": "Skild Multi-Stage Data & Deployment Flywheel", "entity": "Skild AI", "mechanism": "仿真（力学/接触）加人类视频预训练，少量 UMI/遥操作后训练，再用现场部署回流与真机在线 RL 及足球自博弈持续优化或蒸馏。", "metric_or_tradeoff": "S1 仅用数百万小时中筛选出的 10 万小时（盲目堆量有害）；仓库抓取在线 RL 从 4 月 83% 自主升至 6 月底 100%，但高精密产线零容错。", "source_url": "https://www.skild.ai/blogs/s1"}, {"layer_id": "training_infra_deploy", "pattern_id": "raas_industrial_cell", "system": "Skild + Zebra Robotics Deployment Stack", "entity": "Skild AI", "mechanism": "用 5 万美元纯视觉夹爪硬件（回避寿命 30–40 小时灵巧手）直嵌原有工位装配 10 万美元 GPU，并收购 Zebra 机器人业务补充安全认证与部署团队。", "metric_or_tradeoff": "绕开传统自动化 10 个月定制，早期 S1 用 3 小时微调即入休斯敦工厂（1% 错因系来料螺丝不良）；代价是重人力交付与蒸馏压低 ARPU。", "source_url": "https://www.skild.ai/blogs/s1"}]
---

<a id="digest-5777e8d9259315ea"></a>
# Skild AI营收破1亿美元、收购自动化解决方案提供商｜CEO最新拆解数据飞轮与真实部署账

2026-11-30 · Deepak Pathak (Skild AI) · 有来源缺口

[本地原件归档](../../../raw/5777e8d9259315ea26d24f3226da991e3430ec706963057b93e1a599ccd301f3) · 固定材料版本 `digest-material-5777e8d9259315ea26d24f3226da991e3430ec706963057b93e1a599ccd301f3@1` · [一手原站](https://www.skild.ai/blogs/s1) · [触发线索（SourceMind）](https://mp.weixin.qq.com/s/1EcvLeYGUR6ua2nvzul5Cg)

## 深度拆解与复核

- ==Skild AI商业化工程账是什么（核心定义）==：本篇梳理 Skild AI CEO Deepak Pathak 公开披露的商业化落地工程账，呈现这家通用机器人大脑公司如何通过收购集成交付团队、以小样本微调补足单视频上下文学习精度，并以纯视觉加普通夹爪方案平衡工业现场的单位经济效益。
- 背景与归属：区别于站内已收录的 [2026-09-10 NVIDIA 官方生态稿](./Skild%20AI%20Taps%20NVIDIA%20Physical%20AI%20to%20Teach%20Robots%20New%20Tasks%20From%20a%20Single%20Video.md) 与 [GEN-1.5 / S1 发布横评](../../AI%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%95%B0%E6%8D%AE/blogs/Generalist%20AI%20GEN-1.5%20One-Shot%20Physical%20Prompting%20%283%E2%80%9312s%20Demo%29%20%26%20Skild%20AI%20S1%20Video%20In-Context%20Learning%20%2B%20Physi.md)，本篇触发文本为公众号 SourceMind 整理的演讲中文纪要。口径与利益披露：演讲者 Deepak Pathak 为 Skild AI 联合创始人兼 CEO（兼 CMU 副教授），内容天然带有为其「跨本体单一共享大脑」路线及 1 亿美元营收里程碑背书的商业立场；其中 S1 官方基准已通过 [Skild AI S1 官网博客](https://www.skild.ai/blogs/s1) 一手核验，但原始英文演讲录像与 Zebra 并购对价未在文中披露，已列为信息缺口。本工作台交叉档案：[主体档案：Skild AI](../../AI%E8%AE%AD%E7%BB%83%E4%B8%8E%E6%95%B0%E6%8D%AE/entities/companies/Skild%20AI.md) · [主体档案：Deepak Pathak](../entities/people/Deepak%20Pathak.md) · [主体档案：NVIDIA](../entities/companies/NVIDIA.md) · [2026-09-10 NVIDIA × Skild AI 合作全栈拆解](./Skild%20AI%20Taps%20NVIDIA%20Physical%20AI%20to%20Teach%20Robots%20New%20Tasks%20From%20a%20Single%20Video.md)。
- 核心实证与边界：Pathak 明确披露了两条商业化现实约束：一是收购 Zebra Technologies 机器人自动化业务直接补齐现场安全认证与交付团队；二是 S1 单条视频上下文学习真实可用度仅约 70%，在 NVIDIA 休斯敦 Blackwell 工厂芯片组装仍需额外约 3 小时微调才将策略准确率拉升至 100%，同时硬件坚持纯视觉加夹爪（规避寿命仅三四十小时的灵巧手）并采取「云端周更 + 现场蒸馏小模型」双轨部署。边界在于 1 亿美元营收的软件授权与硬件集成占比及并购作价均未公开。

#### 一、业务切口与核心机制

1. 为什么 1957 年以来机器人反复停留在“演示循环”？
   - Pathak 借 Hans Moravec 的莫拉维克悖论指出：软件与人类认为难的事（数学奥林匹克、跑酷与后空翻，团队复现跑酷只花半小时）对机器反而容易，因为自由空间状态全可观测；而户外攀爬任意楼梯（花了几个月）、开门等需要连续感知理解的“无聊任务”才是真难点，且“越无聊，往往越好”才意味着具备商用价值。
   - 与从硬件切入的传统路线不同，Skild 主张行业缺的不是特定硬件而是跨 15–20 种现成形态（人形、四足、轮式、双臂）共享的端到端大脑：直接从图像等传感器向每个关节输出 100 Hz 电机指令，末端仅保留二战起源的 PD 控制器桥接至 2 kHz，以此绕开过去 70 年的建图—规划—控制分段文献。半秒钟即可做 50 次反馈试错，从而在两足站立机器狗或软件锁死轮子等未见硬件/故障上实现实时自适应。
2. 机器人数据三维坐标系与“S1 上下文学习”边界：
   - 机器人领域没有类似 GPT-3.5 所需的 30 万亿–100 万亿 token 互联网文本（全美全员 24 小时遥操作也需一个多世纪追赶，团队 2019 年做的 MIME 数据集仍受限于规模与多样性）；从零训练的 FACTR 2 等工作表明，若单场景仍要采 10–100 小时数据来做微调，预训练价值便无从体现。
   - Skild 提出按“规模、多样性、机器人接近程度”三维组合数据：用高规模且互补的仿真（有力与接触但缺多样性）加人类视频（极多样但缺力反馈）做预训练，按需以少量 UMI 手套与遥操作做后训练，并靠现场部署回流数据（目前“还不存在但会指数增长的数据”）建成飞轮。遇到激光雷达或红外等新传感器/新硬件时，通过中期训练（mid-training）映射回同一底层表征空间。
   - 针对 S1（十万小时精选训练，从数百万小时清洗剔除劣质数据）：仅看一段 10 分钟以上无关节标签视频即可跨厨房场景翻薄煎饼、煮咖啡或在装滑板轮子出错时自主纠偏，性能在未见任务随数据对数尺度指数上升，单视频等效传统 VLA 50–100 小时采集；并已把仿真自博弈（类似 AlphaGo/AlphaZero，用于人形足球对抗 RoboCup 级急停变向）以及数字电脑操作（如 Blender 光标控制与末端夹爪的双向迁移）纳入能力扩展。

#### 二、核心数据核查、口径纠偏与工程边界（行内直链一手源）

1. ✅ 核验 S1 口径落差：从“66%/70% 上下文基准”到“工厂 100% 容错”的真实补丁：
   - 本工作台核查：对比 [Skild AI S1 官网](https://www.skild.ai/blogs/s1) 与站内前篇 2026-09-10 博文披露的“新任务单步 66%”，Pathak 在本次问答中首次坦承：S1 靠单次视频示范在真实任务上目前大约只有 70%（已见任务约 96%），远不足以直接商用落地。实际部署必须走“大模型+小样本微调”——例如在 NVIDIA 休斯敦工厂用早期版 S1 嵌入原人工工位组装芯片（10 万美元 GPU 配 5 万美元机器人，传统自动化定制需 10 个月），额外用了 3 小时微调数据把模型本身准确率拉到 100%（现场观测到的 1% 失败源于来料螺丝螺纹不合格而非策略失误）；而在容错度更高的仓库抓取任务中，模型靠真实世界在线强化学习从 4 月约 83% 自主爬坡至 6 月底 100%。
2. ✅ 硬件做减法与部署并购：为什么不等待灵巧手、还要收购 Zebra 业务？
   - 本工作台核查：针对产业界热捧的灵巧手与触觉传感器，Pathak 给出了直白的工程成本测算：当前尚无能可靠连续工作超 30–40 小时的生产级灵巧手与触觉硬件，若每两天派工程师维修，商业经济账必然崩塌。因此 Skild 优先用“视觉+普通夹爪”（例如提前五秒规划抓取姿势以把无磁吸的 Temu 仿品 AirPods 装回盒中）完成包括精密装配、三井（Mitsui）食品包装与西雅图/西海岸住宅门口配送（美国约 80% 配送无人当面接收，机器人必须靠常识辨认门口放货位置而非依赖粗精度 GPS）在内的商业交付。
   - 本工作台核查：关于 2026 年 4 月收购 Zebra Technologies 机器人自动化业务（原 Fetch Robotics），Pathak 明确否定了“纯软件公司只需开放 API”的数字 AI 幻想——物理 AI 必须直面安全认证、任务验收与单工位 ROI 核算，收购核心目标就是接管那支有长期工业与仓储现场经验的部署团队。
3. ⚠️ “1 亿美元营收”与两条推理变现路径的财务张力（本工作台推断）：
   - 本工作台推断：演讲提出部署后存在两条算力路线——客户若对计算成本敏感，则基于现场持续微调与反复蒸馏将大模型压缩成极低算力开销的专用小模型；若不敏感，则保持大模型每周接收全网回流同步更新一次。这意味着 Skild 宣称的 1 亿美元多垂直领域营收（对比 2026-09 博客披露的 10 个月 ARR 运行率），实际上混合了云端基础模型迭代溢价与 Zebra 重人力现场交付/蒸馏工程服务收入。若多数工业客户最终倾向“一次微调+极致蒸馏成离线小模型”，Skild 后续来自单工位的持续软件 ARPU 将面临压降，护城河必须依赖跨客户部署数据飞轮的复用速度而非单一工位推理收费。

#### 三、赛道横向对比（Skild AI 前后口径与实体落地路径对照）

| 对比维度 | 2026-09 NVIDIA 生态合作稿口径 | 本次 Deepak Pathak 演讲与 Q&A 新增披露 | 本工作台核查与工程含义 |
| --- | --- | --- | --- |
| S1 上下文 vs 商业可用门槛 | 新任务单步 66%（vs 同类 9%），1 条视频省 50–100 小时 | 承认单视频示范仅约 70% 不够商用；休斯敦工厂早期版 S1 补 3 小时微调达 100%（1% 为来料螺丝不良） | ✅ 补齐了“零微调宣传”与“工业零容错交付”间的真实缺口 |
| 硬件策略与传感器取舍 | 双臂组装 Blackwell 汇流排与 16 颗螺钉；共研 Newton 接触求解器 | 明确指出现阶段灵巧手/触觉难扛 30–40 小时连续工况，主力用纯视觉+夹爪（5 万美元硬件操作 10 万美元 GPU） | ✅ 验证当前工业 ROI 约束下“硬件减法+策略补足”的务实边界 |
| 商业化与交付组织 | 披露 10 个月达 1 亿美元 ARR 运行率与 60+ 合作 | 披露收购 Zebra 机器人业务旨在拿安全认证与现场部署团队；新增三井食品包装与西海岸门口配送（80% 无人签收） | ⚠️ 重工程交付+蒸馏小模型路线可能稀释纯软件毛利预期 |
| 自我进化与数据管线 | 泛称客户协议允许下部署回流 + Cosmos 合成 | 10 万小时训练自数百万小时精选；仓库抓取在线 RL 从 4 月 83% 自主升至 6 月底 100%；仿真足球自博弈 + 电脑操作迁移 | ✅ 给出真机在线 RL 2 个月提效 17 个百分点的具体实证曲线 |

### 观点与可反驳条件

- ==观点==：Deepak Pathak 这场演讲的价值在于撕开了“具身大模型只需买算力堆视频、开放 API 就能自动赚钱”的泡沫：Skild AI 在物理世界真正跑通商业化，靠的不是 100% 零微调的科幻大脑（单视频示范实际仅 70%），而是“10 万小时精选预训练打底 + 纯视觉/夹爪规避硬件折旧 + 并购 Zebra 老兵打通安全认证与微调/蒸馏交付”。真正决定其千亿估值上限的，是这套重部署体系能否让不同仓库/工厂的回流数据实质性加速下一位新客户的冷启动，而不是退化成靠并购团队堆人力的传统系统集成商。
- ==推翻条件==：
  1. 商业模式退化推翻条件：若后续财务审计或行业调研显示，Skild AI 收购 Zebra 机器人业务后其营收结构中系统集成、AMR 硬件及定制现场工程服务占比超过 50%，且跨行业新客户的冷启动微调/交付周期在 12 个月内未能随回流数据增长而持续下降，则“跨本体数据飞轮驱动高毛利通用大脑”的商业论点将被证伪。
  2. 灵巧硬件拐点推翻条件：若 2027 年内高耐久性多指灵巧手与生产级触觉传感器突破千小时连续无故障运行阈值且成本大幅下探，使直接依赖力触觉闭环的精细装配方案在免微调成功率与节拍上显著超越“纯视觉+普通夹爪”，则 Skild 当前刻意绕开复杂末端硬件的技术押注将面临路线重估。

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
