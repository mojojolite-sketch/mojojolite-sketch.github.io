# Nature Will (自然意志) · 深度公司研究：纯软件 50B 具身大脑、硬软解耦约束与商业化检验

- 研究时点：2026 年 12 月 1 日
- 法定与商业主体：北京自然意志科技有限公司（2026 年 1 月 8 日北京海淀成立，网站备案号 `京ICP备2026055952号-2`，双官网 `naturewill.com` / `naturewill.ai`；创始人兼 CEO [丁宁](../entities/people/%E4%B8%81%E5%AE%81%20%28Ning%20Ding%29.md)、法定代表人[王旭佩](../entities/people/%E7%8E%8B%E6%97%AD%E4%BD%A9.md)、Head of Strategy Ande Zheng；核心产品 Natura-1）
- 阅读入口：[交互式 Tearsheet (refs/index.html)](https://mojojolite-sketch.github.io/%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/nature-will/refs/index.html)｜[2026-09/10 专访与高管穿透 (refs/interviews-2026-10.md)](refs/interviews-2026-10.md)｜[Pele 逻辑图 (ontology.svg)](ontology.svg)｜[主体档案 (Nature Will (自然意志).md)](../entities/companies/Nature%20Will%20%28%E8%87%AA%E7%84%B6%E6%84%8F%E5%BF%97%29.md)｜[王旭佩档案](../entities/people/%E7%8E%8B%E6%97%AD%E4%BD%A9.md)｜[赛道总览](../赛道总览.md)｜[Natura-1 单篇导读](../blogs/%E8%A1%8C%E5%8A%A8%E7%9A%84%E6%84%8F%E5%BF%97%EF%BD%9CNatura-1%20%E7%89%A9%E7%90%86%E9%80%9A%E7%94%A8%E5%9F%BA%E7%A1%80%E6%A8%A1%E5%9E%8B.md)
- Registry 权威锚点：主体 `entity-company-naturewill-af3014@4`、产品 `entity-product-natura1-4617cf@1`、创始人 `entity-person-ningding-164159@4`、法定代表人 `entity-person-wangxupei-8a42c1@3`、策略负责人 `entity-person-andezheng-4b19d2@2`；核心证据 `evidence-nw-prnewswire-natura1@1`、`evidence-nw-ti50-gnw@1`、`evidence-nw-dingning-bio@1`、`evidence-nw-simplevla-team@1`、`evidence-nw-ic-july@1`、`evidence-nw-bund-dingning@1`、`evidence-nw-latepost-infra@1`、`evidence-nw-lightwheel-supply@1`、`evidence-nw-rokae-ar5@1`、`evidence-nw-wuji-hand2@1`、`evidence-nw-natura1-bench@1`；归属原话 `stmt-nw-bund-gpt3@1`、`stmt-nw-latepost-action@1`、`stmt-nw-42how-emergence@1`、`stmt-nw-42how-lowcost-hw@1`（全量新增 14 条量化 observation 当前核验状态均为 `verification=pending`）

---

## 0. 核心研究立场与可反驳条件（Thesis & Falsification）

自然意志的快速估值跃升（2026-01 创立 → 2026-04 天使轮媒体报 40 亿元人民币 → 2026-07 蚂蚁/宁德时代/红杉入局 → 2026-11 入选 *The Information* 2026 最具潜力 50 家初创企业亚洲第 2 名、报道估值近 10 亿美元）当前尚无已验证的商业订单支撑，资本定价主要围绕两条主线：① 卡位灵巧手终局（商业意义 What）——刻意避开已高度重运营化的二指夹爪与系统集成红海，以「不造本体 + 20-DoF 高拟人灵巧手」直切免改人类工装的通用操作终局，换取一级市场稀缺叙事与长期看涨期权；② 强工程执行能力（实现可能性 How）——将清华 NLP / OpenBMB / PRIME-RL 班底在文本合成数据对齐与强化学习基建（`UltraChat` / `PRIME` / `SimpleVLA-RL`）积累的算子与流水线能力平移至物理第一视角视频，成立 9 个月内自研分布式湖仓（周吞吐 35 万小时、20+ 过滤与 3D 重建算子）、1,200 TFLOP/s 融合 CUDA Attention 算子与 Rust 推理控制面，练出 500 亿参数 MoE 单序列模型 Natura-1，成为国内公开可查用时最短迈过 100 万小时人类视频预训练门槛的纯软件具身大脑团队（[NW-TR-2026-001](https://www.naturewill.com/blog/natura-1) · [PR Newswire](https://www.prnewswire.com/news-releases/physical-ai-lab-nature-will-unveils-natura-1-as-first-general-foundational-model-for-the-physical-world-302906608.html) · [晚点 LatePost](https://www.163.com/dy/article/L959HHLI0531M1CO.html)）。

截至 2026 年 12 月 1 日，这一「纯软件 + 20-DoF 灵巧手」定位在商业化前夜同时面对四重实质性物理与商业约束：① 模型权重、评测细则与训练集群拓扑全闭源，自建 12 维基准中对照基线 `π0.5` 与 `GPT-6-Astra` 是在跨本体 ARX AC One 夹爪上重测（未在同构灵巧手上评测）；② 即便在自建基准上，手内操作（In-hand）仅 16.7%、目标导向推理仅 35.4%，6 项数分钟灵巧演示均经过 `task-specific tuning` 任务专属微调；③ 其测试端所采用的外部 20-DoF 全直驱 Wuji Hand 处于 2.2 Beta 非触觉阶段，且同类掌内微减速器灵巧手在产线高频抓取下面临 ~30 万次疲劳寿命与散热瓶颈；④ 公开渠道尚无任何商业营收或付费工位案例（对比同赛道 Skild AI 已披露 1 亿美元营收与并购 Zebra 部署团队、Dyna-2.1 切入鼎泰丰与酒店洗衣），且战略股东蚂蚁集团全资控股具身子公司蚂蚁灵波（Robbyant），形成资源协同与路线竞争的内部张力。

可反驳条件（Falsification Criteria）：
1. 同构盲测与手内控制突破推翻：截至 2027 年 6 月 30 日，若 Nature Will 公开释放 Natura-1 权重或第三方独立实验室在相同 `ROKAE AR5 + Wuji 20-DoF`（或同级五指灵巧手）硬件平台盲测复现零样本任务平均成功率超过 60%、且手内操作（In-hand）维度从 16.7% 跃升至 45% 以上，则「早期工程原型尚未跨过灵巧微操可靠性拐点」的审慎判断将被推翻。
2. 免微调连续生产良率推翻：截至 2027 年 12 月 31 日，若 Natura-1（或其下一代模型）在完全取消 `task-specific tuning` 任务专属微调、单权重零样本状态下，在柔性包折、精密装配或连续包装工位公开披露连续 100 次以上无干预测试成功率 >=85%，则「复杂工作流仍依赖定向微调兜底」的限制将被推翻。
3. 商业化 TCO 与客户验证推翻：若 2027 年内自然意志公开披露 >=2 家标杆工业/商业客户（尤其股东宁德时代或蚂蚁生态场景）进入付费产线复购阶段、披露单工位综合 TCO（含灵巧手耗材折旧与云/边推理算力）低于人工成本，且明确其在蚂蚁生态内相对蚂蚁灵波（Robbyant）的独立商业分工，则「重科研叙事、轻现场交付组织能力与股东内部竞争不确定性」的质疑将被削弱。
4. 人类视频缩放负迁移证伪：反之，若后续外部验证或新模型揭示，即便从 100 万小时扩大至 1,000 万小时第一视角人类视频，纯视觉人手重定向（无真机 6 维力触觉与仿真本体闭环）依然卡在接触后精细装配良率天花板下，或端侧部署无法跨越硬件损耗墙而被迫转向平行夹爪与重人力现场集成（Skild/Dyna 模式），则其「纯软件 20-DoF 大脑通吃物理世界」的长期逻辑需下修。

---

## 1. 法定身份、工商股权与融资口径核查

为避免把一级市场转述、股东商业品牌联想与法定工商登记混为一谈，本节严格分列工商披露片段、媒体融资报道与跨媒体口径差异：

| 口径层级与时间节点 | 核实要素 / 资本动作 | 明确事实或媒体报道具体内容 | 证据来源与核验边界 |
| :--- | :--- | :--- | :--- |
| 法定工商主体 | 主体全称、注册与治理 | 北京自然意志科技有限公司；2026-01-08 成立；海淀区中关村大街 18 号 6 层 63391；有限责任公司（港澳台投资、非独资）；法定代表人、董事、经理兼财务负责人王旭佩；网站备案京ICP备2026055952号-2。 | 新浪财经/VCA、`naturewill.com` 页脚及工商搜索核对（缺完整企业信用报告 PDF 原件，`unavailable`） |
| 天使轮报道（2026-04-27） | 早期 VC 领投/参投 | 雷峰网经新浪 7x24 快讯称，丁宁成立「自然意志」获 IDG 资本、峰瑞资本、真格基金等天使轮投资，投后估值约 40 亿元人民币。 | [新浪 7x24](https://finance.sina.com.cn/7x24/2026-04-27/doc-inhvxtrc2342876.shtml)（媒体快讯，无审计交割公告） |
| 工商变更与战略入股（2026-07） | 注册资本变更与产业股东 | 注册资本由约 160.4 万元增至 177.72 万元（后续工商检索摘要另见约 196.64 万元更新）；工商新增股东含蚂蚁集团全资子公司上海云玚企业管理咨询有限公司、宁德时代全资子公司宁波梅山保税港区问鼎投资有限公司，及红杉中国（厦门雅恒等）。 | [新浪财经/VCA (2026-07-19)](https://finance.sina.com.cn/wm/2026-07-19/doc-iniiiwic0208054.shtml) · 东方财富/企查查摘要（持股比例细节未披露，`unavailable`） |
| 跨媒体投资方名单出入 | 后续轮财务 VC 名单 | 新浪/VCA 7 月报道列为「红杉中国、凯辉基金、五源资本、华控电科」入场及早期「IDG、真格、峰瑞、顺为资本、华方资本」；部分财经快讯另提及「腾讯投资（启善投资）、GGV 纪源资本」；The RoboRadar/Pedaily 等转述版本略有增减。 | 登记为口径差异待核验（`q-nw-cap-table-and-valuation-discrepancy`），未强行合并 |
| 海外估值传播节点（2026-11-18） | *The Information* 榜单与新估值锚 | GlobeNewswire 英文通稿公告自然意志入选 *The Information*「2026 年最具潜力 50 家初创企业」（亚洲第 2 名），援引报道估值「just under \$1 billion（接近 10 亿美元）」。 | [GlobeNewswire / Business Insider](https://markets.businessinsider.com/news/stocks/nature-will-named-to-the-information-s-50-most-promising-startups-of-2026-1036779002)（*The Information* 原榜单付费墙，`paywall`） |

本工作台核查认为，从 2026-01 成立到 2026-07 蚂蚁与宁德时代全资投资平台正式落地境内工商变更（注册资本扩至约 177.72 万–196.64 万元），且注册类型标为「港澳台投资、非独资」，反映公司可能在早期便搭建了兼容境内外融资/红筹架构与国内产学研算力落地的资本结构。但精确股权比例、融资金额美元/人民币拆分数额以及顺为/腾讯等是否完成工商穿透仍属明确缺口。

---

## 2. 创始人、学术谱系与组织画像

穿透创始人学术履历与外部招聘信息，自然意志的真实壁垒与能力来源远比「清华教授创业」更加具体：

1. 丁宁（Ning Ding）个人学术与工程谱系（清华电子系官网与个人主页核实）：
   - 学历与任职时间线：2014.09–2018.06 本科毕业于华中科技大学；2018.09–2023.06 在清华大学计算机科学与技术系获博士学位（导师郑海涛、共同导师刘知远教授）；2023.07–2025.04 在清华大学电子工程系从事博士后研究（合作导师为周伯文教授）；2025-04-29 正式入职清华大学电子工程系担任助理教授、博士生导师，归属协同交互智能研究中心（THU-C3I）。据清华电子系官网页面记录，其 Google Scholar 总引用超 10,000 次、GitHub 主导开源成果累计超 30,000 星标（高于媒体早期转述的 7,000 次与 25,000 星标，反映 2025–2026 年强推理工作放量）（[清华电子系主页](https://web.ee.tsinghua.edu.cn/dingning/zh_CN/index.htm) · [stingning.cn](https://www.stingning.cn/)）。
   - 方法论迁徙主线（从文本合成对齐 → 过程奖励 RL → 具身 RL）：博士与开源社区（OpenBMB）时期深耕参数高效微调（2023 *Nature Machine Intelligence* 封面论文）与合成对齐数据工程（UltraChat / UltraFeedback），积累了超大规模异构数据的自动化生成、打分过滤与指令遵循经验；2025 年转入强推理 RL，连续推出 PRIME（Implicit PRM 密集过程奖励）、TTRL（测试时强化学习）、RL 熵坍塌动力学（Clip-Cov / KL-Cov）与 IPhO 金牌物理模型 P1；同年 9 月发表 `SimpleVLA-RL: Scaling VLA Training via Reinforcement Learning`（arXiv:2509.09674，后被 ICLR 2026 接收），由清华 C3I 博士生李昊展（Haozhan Li）担任一作并共同署名「Tsinghua University」与「Nature Will」，周伯文与丁宁担任共同通讯作者（[ICLR 2026 原文](https://proceedings.iclr.cc/paper_files/paper/2026/file/cbfbcb4da14235bd69b134070898ae9d-Paper-Conference.pdf)）。
   - 产业关系边界注记：公开社区信息多将 OpenBMB 与面壁智能（ModelBest）并列关联，但丁宁本人全职教职一直留在清华大学，创业实体唯一确定主体为北京自然意志科技有限公司，未见其在面壁智能担任高管职务的法定文件记录。

2. 公开核心管理层与组织文化线索：
   - 法定代表人与商业操盘：[王旭佩](../entities/people/%E7%8E%8B%E6%97%AD%E4%BD%A9.md)（`entity-person-wangxupei-8a42c1@3`）担任北京自然意志科技有限公司法定代表人、董事、经理兼财务负责人，同时担任关联持股平台「北京自然意志企业管理中心（有限合伙）」执行事务合伙人。公开工商检索摘要（企查查/天眼查及媒体转述）将其列为公司第一大自然人股东（公开口径持股约 35.23%–38.98%，随 2026 年增资扩股存在稀释变动，缺官方企业信用报告 PDF 原件）；新浪/VCA 等媒体指向其统筹日常运营、资本对接与产业落地，与全职留任清华大学电子工程系助理教授的创始人兼 CEO 丁宁形成「高校学术研发 × 境内工商运营与资本对接」分工。过往教育/任职履历及自然人高比例持股是否涉及一致行动或代持安排未公开（`q-nw-wangxupei-background-and-equity`）。
   - 战略管理层与 `Ande Zheng` 背景核查：2026-11-18 GlobeNewswire 英文通稿首次具名引述 Ande Zheng（Head of Strategy at Nature Will），明确提出「必须构建不依赖特定任务微调、能在真实变化环境中交互的真正通用模型」（`stmt-nw-gnw-andezheng@1`），显示团队 2026 年底已建立面向美元资本与英文媒体的商业传播线。公开会议记录中同英文名 Pyth Network APAC 负责人（[2024–2025](https://www.neweconomy.jp/features/wbh/409024) · [Solana SuperTokyo 2025](https://cryptoevents.global/solana-supertokyo-2025/) · [Luma TOKEN2049](https://luma.com/multichaindaytoken2049)）是否同一自然人待官方简历或 LinkedIn 原页确认（`q-nw-andezheng-identity-bridge`；细项见 [refs/interviews-2026-10.md](refs/interviews-2026-10.md#62-head-of-strategy-ande-zheng-人物资料补充与同人核验边界)）。
   - 公开论坛与研发底色（[外滩大会实录](https://news.ifeng.com/c/8wPWVGbCg3T) · [晚点访谈](https://www.163.com/dy/article/L959HHLI0531M1CO.html) · [42号电波](https://www.sohu.com/a/1090358191_122178203) · [官网 Career](https://www.naturewill.com/career)）：发模前 1 个月的 2026-09-11 Inclusion·外滩大会圆桌上，丁宁判断「具身智能领域的 GPT-3 时刻已经到来，只是还没被大家看到」，直言面对海外巨量算力「非常焦虑」，并点明「高精度的数据需要更好的硬件传感器，更好的传感器需要更智能的融合技术，这个东西现在全球只能在深圳生产」（`stmt-nw-bund-gpt3@1` · `stmt-nw-bund-shenzhen@1`；注：同场「边缘情况不是长尾，而是常态」一句系逆矩阵科技创始人陈博远发言，非丁宁原话）。研发侧团队扁平、low ego，自述像「不发论文的 LLM Lab」，招聘看重数学、代码与「脏活累活」，甚至在晚点采访中直言发过什么论文或过往具身经验「在某些情况下甚至是负分」（`stmt-nw-latepost-hiring@1`）。
   - 组织透明与人才验证缺口：官网 `/career` 页面挂接的两个飞书招聘入口（`jobs.feishu.cn/970937` 与 `692771`）于 2026-12-01 探测均返回 404（可能已更换系统或暂停批量社招），且官网与中文报道均未公开大模型架构、数据工程与 Infra 负责人的具名履历（晚点与 42 号电波均仅匿名引述）。相比已收购 Zebra 现场工程团队的 Skild AI，自然意志目前公开信号仍明显偏重算法与基础设施，缺乏现场安全认证、工业集成与 FDE 交付团队的可见证据。

---

## 3. 产品架构、数据湖仓与 12 维评测边界深化

本节承接既有单篇导读（`NW-TR-2026-001`）的 12 维实测表与 44K→1M 缩放曲线，补充访谈披露的架构动机与四项隐含工程边界：

| 核心系统模块 | 官方披露与访谈增量事实 | 本工作台工程与口径复核（含边界/缺口） |
| :--- | :--- | :--- |
| 模型主干与表征 | 50B MoE Transformer；放弃「VLM 为主或视频为主」的主从架构，将语言、图像、过去帧（记忆）、未来帧（世界建模）与 20-DoF 动作平等编入单一自回归全轨迹序列（内部一度想命名为 "Model"），采用流匹配与联合去噪，同一时刻画面与手部动作视为统一物理状态的两个投影；细粒度意图描述防止退化为忽略指令的视觉惯性预测（[晚点](https://www.163.com/dy/article/L959HHLI0531M1CO.html) · [42号电波](https://www.sohu.com/a/1090358191_122178203)）。 | 架构动机自洽，但晚点专访暴露关键约束：研究员坦言「action 只要一改，是毁灭性的——基本相当于白训」（`stmt-nw-latepost-action@1`），意味着不设小脑或任务空间抽象层（对比 Dyna-2.1 URR）会使权重隐式死绑特定手部构型与相机几何；此外 50B MoE 每次前向激活参数量、专家数及 Tokenizer 细节仍为 `not_disclosed`。 |
| 1M 小时人类数据栈 | 100 万小时第一视角人类经验（61,702,471 片段 / 317,842 任务 / 14,286 场景）；实际后台吞吐达数百万小时；20+ 过滤与打标算子（GPU 提单双目 3D 手部与全身姿态使动捕基准 MPJPE 降 41%，CPU 解码转码，Agentic 层级语义标注）；K8s 数十 PB 湖仓周吞吐 35 万小时。外部数据商方面，光轮智能（Lightwheel）于 2026-10-16 公开披露经 EgoSuite 向自然意志交付数十万小时人类数据。 | 一手与供应商互证：光轮供数说明自然意志并非 100% 纯自采，而晚点访谈中「外部数据供应商裸数据往往达不到要求、必须过内部 20+ 算子重写处理且行业供给跟不上吞吐」正解释了为何仍需自建重型洗涤湖仓。然而自采与外采精确比例及真实真机后训练小时数均未披露（传感器前端、MPJPE 口径复核与行业数据基建横评详见 3.2 节）。 |
| 训推一体与控制面 | Day 1 调研 StarVLA 等开源框架认为无法支撑 50B + 百万小时规模，花 1 个月从头自研训练框架与融合 Attention CUDA Kernel（前反向均值 1,200 TFLOP/s，超调优 FlexAttention 6×，端到端训练提速 1.7×，百卡以上 MFU >50%、GPU 利用率 98%）；Rust 重写推理控制面叠加状态缓存与执行图复用，端到端推理提速 2×、控制回路 <=100 ms。 | Rust 控制面 + CUDA Kernel 是与同类学术派拉开工程身位的核心资产；技术报告第 4.2 节原文已证实推理部署在 Rust 控制面调度的远端多卡 GPU Worker 集群（并发服务多台实体机器人，非机载芯片），但具体 GPU 型号、单机并发卡数配比、50B MoE 激活参数量，以及 100 ms 是否计入腕部相机采集编码与局域网往返时延均未披露（详见下方 3.1 节；对比 NVIDIA GR00T 2 明确给出 Jetson Thor 124 ms / RTX 5090 38 ms）。 |
| 缩放与自建 12 维基准 | 44K → 1M 小时在未见人类/真机验证集上，Action MSE 分别下降 47.7%（0.032041→0.016766）与 67.7%（0.027169→0.008764）；12 维灵巧真机基准（`ROKAE AR5 + Wuji 20-DoF`）：Natura-1 Agentic 综合 59.1%（均耗 139.31 s）、Base 53.4%（63.16 s）；`π0.5` 与 `GPT-6-Astra` 在灵巧手无结果，改用 `ARX AC One` 夹爪分别得 13.5% 与 16.7%。42 号电波另披露 5 个内部涌现案例（误用贴膜微调模型倒燕麦；移除开关/按钮按压后训练数据后仍能按笔记本空格键；胶带-瓶子-夹子组合；逗柠檬绕手避障；推牌/拉篮/手势提示橘子）。 | 五项核心边界（详见 [专访穿透研究](refs/interviews-2026-10.md#4-议题穿透三42-号电波披露的-5-个涌现幕后案例信号分级)）：① 缩放曲线是在 Teacher Forcing 单步预测条件下测量；② 跨本体基准对比非同构（20-DoF 五指手 vs 平行夹爪），`π0.7` / `GEN-1.5` / `Dyna-2` / `WALL-OSS-1.0` 未在列；③ 手内操作（In-hand）仅 16.7%、目标导向推理仅 35.4%，Agentic 相比 Base 平均任务耗时翻倍以上（63.16 s → 139.31 s）；④ 6 项长程演示均经过 `task-specific tuning`；⑤ 42 号电波中「移除开关/按钮后训练数据后仍可按空格」构成强预训练迁移消融信号，其余手势/绕避案例属缺分母统计的偶发轶事。 |

### 3.1 推理部署拓扑与 50B 模型 100 ms 运行机制拆解

1. 推理芯片与部署拓扑（一手原文证据 + 物理带宽核对）：
   - 披露边界：具体 GPU 型号、单机卡数及 50B MoE 激活参数量均未公开（`not_disclosed`）。
   - 原文拓扑证据（[NW-TR-2026-001](https://www.naturewill.com/blog/natura-1) 第 4.2 节，本地归档 `work/raw/ae36973d32cfb1597e40b73b6713c69ba81ec00c7f7b11aa3a026538858b7400` L625–627）：
     - `"Our inference framework serves multiple physical robots concurrently, with observations arriving asynchronously at any time."`（同一套推理服务并发服务多台实体机器人，观测通过网络异步到达）
     - `"A dedicated Rust control plane manages connections, request validation, preprocessing, and orchestration, while GPU workers execute coordinated inference steps."`（独立 Rust 控制面管理连接、预处理与编排，后端多卡 GPU workers 协同执行推理）
     - `"Unified execution plans coordinate workers across GPUs"`（跨多张 GPU 协同执行）
   - 物理带宽与算力核对：50B MoE 仅权重在 BF16/FP16 下约 100 GB（FP8 约 50 GB），叠加长上下文视频 KV Cache 与多路视觉特征，机载边缘芯片（如 Jetson AGX Thor，128 GB 统一内存、带宽 273 GB/s，实测 2B 模型 GR00T 2 Turbo 中位延迟已达 124 ms）难以在 100 ms 内承载；同时技术报告 L635–636 披露训推共用的融合 Attention 算子平均吞吐约 1,200 TFLOP/s，超过单卡 H100 FP16 稠密峰值（约 989 TFLOP/s），硬件量级指向数据中心级 H100 FP8 或 Blackwell / B200 服务器集群。

2. 50B 模型压入 100 ms 的五层运行机制（严格区分报告披露项、硬件固件实情与未披露优化项）：
   - MoE 稀疏激活（报告明确披露，激活规模 `not_disclosed`）：50B 为总参数量，单次前向仅路由激活一部分专家，单步计算量与显存读取量远小于 50B 稠密模型。
   - GPU 常驻上下文 + 历史缓存复用 + 执行图捕获（L627 明确披露 `"GPU-resident state, reusable caches, and captured execution graphs"`）：历史轨迹上下文常驻高带宽显存（HBM），每 100 ms 仅增量计算最新观测帧与动作 token，避免整段重算；CUDA Graph 固化内核调用序列以消去 Python 与 CPU 逐算子发射开销。
   - 全链路 Rust 重写 + 控制面与视频载荷解耦（L616、L626–627 明确披露）：编排控制面与张量运行时均用 Rust 重写，轻量控制报文与大体积相机图像流走独立数据通道，异步重叠网络收发、预处理、GPU 推理与动作下发。
   - 训推同源融合 CUDA 算子（L633–642 明确披露）：将 Attention、矩阵乘、归一化与编码等热点路径融合，减少中间张量在 HBM 上的往返读写（1,200 TFLOP/s，超调优 FlexAttention 基线 6×），报告称在评测配置下带来 2× 端到端推理提速。
   - 100 ms 为 10 Hz 外层动作目标刷新，千赫兹底层电机伺服由硬件本地固件承担（硬件官方文档核实，见[专访与硬件文档穿透](refs/interviews-2026-10.md#5-议题穿透四硬件官方文档交叉对账与先用低成本硬件落地的重大伏笔)）：`ROKAE AR5` 自带 EtherCAT `1+0.1 ms` 周期与 `5 kHz` 关节力控采样，`WUJI Hand 2` 自带 `1,000 Hz × 20 轴` FOC / MIT 力位混合电机回路；50B 模型只需每 100 ms 下发目标姿态/动作块（action chunk），不直接承担 1 kHz 电机电流伺服回路。另注：Flow Matching 类模型在推理时压缩去噪步数及跳过完整 RGB 未来视频像素解码属行业常见做法，技术报告未披露 Natura-1 是否采用（`not_disclosed`）。

3. 三项商业与工程遗留问号（锚定 `q-nw-active-params-cluster-topology`）：
   - 单台机器人的 GPU 卡数配比与推理算力成本账未披露；
   - 100 ms 是否计入相机曝光压缩与局域网往返耗时、以及多机满载并发 P99 长尾抖动未披露；
   - 在工业现场断网隔离、确定性时延与机柜部署成本约束下，集中式机房 GPU 集群与未来机载边缘蒸馏方案之间存在显著部署 tradeoff。

### 3.2 传感器前端、3D 手姿重建（MPJPE 降 41%）与数据基建横评

1. 传感器前端黑箱与后端训练强耦合：
   - 前端硬件真实边界：`晚点` 专访仅一句提及自研「硬件手套」，`NW-TR-2026-001` 第 4.1 节披露 100 万小时数据涵盖单目、双目、多机位与腕部视角并外采光轮 `EgoSuite`，但自研手套的传感体制（光学/IMU/柔性触觉）、硬触发时间同步及深圳供应链具体落地进度均未披露（`not_disclosed`）；同时评测端 `WUJI Hand 2.2` 明确为非触觉样机且技术报告未接入 `ROKAE AR5` 关节扭矩输入，外滩大会提及的「深圳传感器融合」更偏向下一代技术指向。
   - 后端与训练强耦合：Natura-1 将 `Language + Image + Video + 20-DoF Action` 打包入单一自回归序列并用 Flow Matching 联合去噪，中间不设任务空间接口（URR）或独立小脑，且既未忽略语言（第 4.3 节 `"Prediction Is Not Understanding"` 与 `Language Annotation` 专门通过上下文一致的细粒度指令防止模型退化成忽略语言的视觉惯性续写），也未取消动作标注——`Motion Reconstruction`（L595）充当无编码器人类视频的自动动作打标器，`Cleaning`（L593）校验的连续性与时序一致性则决定同一时刻画面与手部动作两个投影是否对齐。

2. 「内部动捕真值 MPJPE 降 41%」上下文与三项口径盲区（`NW-TR-2026-001` 第 4.1 节，本地归档 `work/raw/ae36973d32cfb1597e40b73b6713c69ba81ec00c7f7b11aa3a026538858b7400` L594–595）：
   - 指标含义：`MPJPE`（Mean Per Joint Position Error，平均每关节位置误差，单位 mm）以实验室高精度光学动捕测得的 3D 关节坐标为标准答案（ground truth），检验视觉重建算子仅凭普通单/双目第一视角视频反推手部与全身 3D 关节的误差。开源单目手部追踪 3D 绝对误差常在 25–31 mm，指尖极易悬空或穿模，压低毫米级误差直接决定百万小时 20-DoF 伪动作标签可用性。
   - 三项口径盲区：① 仅公布相对降幅（-41%）而未报绝对毫米数（对照 Maxinsights `MaxSLAM` 直接公开动捕基准 `ATE RMSE = 4.24 mm` 及具体基线 ORB-SLAM3 14.89 mm / Basalt 80.12 mm）；② 未注明测量的是全局相机坐标系绝对 MPJPE，还是扣除手腕平移的相对形态误差（root-relative / PA-MPJPE）；③ 基准为内部自录数据集，未点名对比的具体开源基线（如 HaMeR / WiLoR）且未拆分单目与双目各自的降幅贡献。

3. 行业清洗湖仓与动作标签路线横向坐标：

| 团队 / 系统 | 数据规模与处理吞吐 | 姿态重建 / 动作标签策略 | 核心差异与对比结论 |
| :--- | :--- | :--- | :--- |
| Nature Will · Natura-1 | 后台吞吐数百万h → 筛出 100 万h；数十 PB 湖仓，周吞吐 35 万h | 后端单/双目 3D 手+身重建（内部动捕真值 MPJPE 降 41%）+ Agentic 语言标注 | 国内初创中罕见的高吞吐异构算子湖仓，用后端算力弥补前端采集差异；缺绝对 mm 基准与前端硬同步细节 |
| Maxinsights（[Beyond 1M Hours](../blogs/Beyond%201M%20Hours_%20The%20Data%20Scaling%20Laws%20of%20Physical%20AI.md)） | 实采 200 万h → 交付 150 万h；月吞吐 45 万h（约 11 万h/周） | 自研双目+IMU 硬同步 `MaxSLAM`（动捕基准 ATE RMSE 4.24 mm、完整率 99.90%）+ `MaxLoop` + `MaxGlove` | 从采集源头锁死标定同步，4 门连乘良率达 96.06%，人工质检降本 80%，会把纯软件清洗环节商品化 |
| Generalist AI（[百万小时数据 infra](../blogs/Generalist%EF%BC%9A%E7%99%BE%E4%B8%87%E5%B0%8F%E6%97%B6%E6%95%B0%E6%8D%AE%E7%9A%84infra.md)） | 逼近 100 万h（100 PB 原片 AV1 对齐压缩 10:1 至 10 PB） | 无源注塑 1-DoF UMI 夹爪，仅离线解算刚体 6-DoF 位姿 + 夹爪开合 | 300+ 槽 Mega Uploader 物理快递 + 魔改 Airflow 4（万级并发）+ 字节直读，消除人手重定向误差但牺牲五指灵巧度 |
| NVIDIA GR00T 2（[GR00T 2 拆解](../blogs/GR00T%202%20Official%20Technical%20Release_%20Scaling%20World-Action%20Models%20on%20402%2C000%20Hours%20of%20Human%20Video%20with%20X-Adapt%20%26.md)） | 40.27 万h 无标签人手视频 + 2.35 万h 遥操 + 1.02 万h UMI | 人手视频屏蔽动作损失、不做离线手姿伪标签；自研 27B `FLORA` 本地打标（成本压至 Astra 1/125） | 主动绕开海量人手重建误差与算力开销，靠真机与 UMI 锚定动作；跨新本体仍需真机遥操对齐 |
| Dyna-2.1 / Genesis AI（[Dyna-2.1 拆解](../blogs/Dyna-2.1_%20A%20Physical%20Agent%20for%20End-to-End%20Workflows.md)） | Dyna：100 万h（外采 Maxinsights）+ <=10h/任务真机；Genesis：三源混合含 20 万h 第一视角 + 触觉手套 | Dyna 仅提腕/肘/胸 `URR` 任务空间；Genesis AI `GENE-26.5` 用电子皮肤手套实测指尖力+手姿 | Dyna 规避手指重建漂移加速商用（1h 洗衣）；Genesis AI 证明高密度前端触觉可把复杂灵巧真机微调压至 <1h |

4. 护城河标尺重估：Maxinsights 五元物理状态框架下的壁垒排序：
   - 核心机制（据 Maxinsights《Beyond 1M Hours》[拆解](../blogs/Beyond%201M%20Hours_%20The%20Data%20Scaling%20Laws%20of%20Physical%20AI.md)）：Dyna-2 消融证明单堆 3D 手部伪动作（action-only）无法实现跨本体缩放，必须结合未来视频预测；而纯像素黑箱易退化为死记硬背纹理外观。物理 AI 的最小数据单元应是五元状态转移 `(S_t, a_t) -> S_{t+1}`，其中 `S_t = (H_t, B_t, O_t, C_t, E_t)`（手部位姿、身体构型、物体 6D 位姿与几何、接触力与接触面状态、三维环境几何）。真正跨本体存活的物理不变量是接触点位、物体受触响应、稳定抓握构型与铰链约束（与人手关节角本身解耦）。
   - 五项状态的成本与壁垒排序：① `H_t`（手部位姿）已被 Maxinsights 定性为已解决且趋近廉价（Dyna-2 3D 手部追踪、第三方 Perceptron 每小时 \$29 接口即可达 5.21 mm 级）；② `B_t, E_t`（身体与三维环境几何）成本适中，靠硬件同步双目与 SLAM 规模化拿下（工程第一顺位）；③ `O_t`（物体精确 6D 位姿）成本高昂，仅在特定任务族按需投入（第二顺位）；④ `C_t`（接触力与接触面状态）最难测量但每比特信息价值最高（压轴顺位——同一「拉开抽屉」任务在全关、卡阻、偏轴斜握、沉重等子状态下控制律截然不同，纯视觉位姿无法分辨）。
   - 对自然意志的壁垒重估：按此坐标排序，自然意志重注的后端纯视觉 `H_t` 重建（MPJPE 降 41%）正面临快速商品化，而高价值 `C_t` 接触力模态在 Natura-1 这一代仍为空白。

5. 为什么其他前沿基模公司少秀湖仓吞吐，以及具身训练五条行业共识：
   - 吞吐工程的真实分岔（并不简单，只是头部路线分化且清洗被视为入场标配）：① 自建派同样踩满重型工程坑——Generalist AI（[百万小时数据 infra](../blogs/Generalist%EF%BC%9A%E7%99%BE%E4%B8%87%E5%B0%8F%E6%97%B6%E6%95%B0%E6%8D%AE%E7%9A%84infra.md)）硬磕 100 PB 原片（300 槽 Mega Uploader、魔改 Airflow 4 破万级并发、AV1 字节直读、俄亥俄→悉尼专线绕开单轮 \$50 万–\$90 万出口税）；NVIDIA（[GR00T 2](../blogs/GR00T%202%20Official%20Technical%20Release_%20Scaling%20World-Action%20Models%20on%20402%2C000%20Hours%20of%20Human%20Video%20with%20X-Adapt%20%26.md)）自建 27B FLORA 把 40.27 万h 标注成本压至 Astra 的 1/125，并在算法侧屏蔽动作损失砍掉离线伪动作重建。② 外包与真机派把清洗留给上游——Dyna（100 万h）与 Genesis AI（20 万h）外采 Maxinsights（前端硬件同步 `MaxSLAM` 4.24 mm + 当日质检 `MaxLoop` 96.06% 良率、峰值月吞吐 45 万h），直接采购模型就绪语料；Physical Intelligence（1 万h+ 真机 + Web VQA）与 Skild AI（数百万h 严筛至 10 万h 精选 + 现场在线 RL）则不以裸人手原片清洗量为主战场。据 Sam Padilla 180 场访谈（[The State of Robotics Data In 2027](../blogs/The%20State%20of%20Robotics%20Data%20In%202027.md)），纯软件层清洗/质检已被买方归为入场标配（table stakes），自然意志高调展示周 35 万h 湖仓，既源于多源裸视频缺前端硬同步需要后端算子补精度，也在于暂无付费车队前以 LLM/RL Infra 执行力作背书。
   - 具身基模训练的五条行业共识：① 信息密度、任务对齐度与负迁移控制高于盲堆原始时长——衡量标尺是每单位新增物理信息成本（[Beyond 1M Hours](../blogs/Beyond%201M%20Hours_%20The%20Data%20Scaling%20Laws%20of%20Physical%20AI.md)），[Ego4WAM](../blogs/Ego4WAM%EF%BC%9A%E5%BD%93%E4%BA%BA%E7%B1%BB%E6%95%B0%E6%8D%AE%E8%BF%88%E5%90%91%E7%99%BE%E4%B8%87%E5%B0%8F%E6%97%B6%EF%BC%8C%E6%8E%A2%E7%B4%A2%E6%95%B0%E6%8D%AE%E6%97%B6%E9%95%BF%E4%B9%8B%E5%A4%96%E7%9C%9F%E6%AD%A3%E5%80%BC%E5%BE%97%20scaling%20%E7%9A%84%E5%85%B3%E9%94%AE%E7%BB%B4%E5%BA%A6.md) 实证 12 万h 野外视频替代不了 4h 任务对齐演示，盲扩 6,000 类长尾会压低精细操控精度（4,000h/500 类泛化 7.8% > 12,000h/6,000 类 7.0%）；② 用未来物理视频预测（WAM）消化人类视频因果先验，减少对高噪声离线人手伪动作的依赖（Dyna-2、GR00T 2、Ego4WAM 三方实验一致）；③ 跨本体抽象与 System 2/1/0 分层解耦（URR、可插拔 MLP + `SONIC`、Stop-Gradient）隔离硬件与外参改动爆炸半径；④ 跨越「接触后」纯视觉上限必须低成本融合接触力/触觉态 `C_t`（GENE-26.5 电子皮肤手套、MaxGlove、UVTA 去触觉归零实证）；⑤ 从 70% 推向 99%+ 商用门槛依赖同分布真机失败恢复回流与 95% 周边系统确定性工程（[Skild AI](../blogs/Skild%20AI%E8%90%A5%E6%94%B6%E7%A0%B41%E4%BA%BF%E7%BE%8E%E5%85%83%E3%80%81%E6%94%B6%E8%B4%AD%E8%87%AA%E5%8A%A8%E5%8C%96%E8%A7%A3%E5%86%B3%E6%96%B9%E6%A1%88%E6%8F%90%E4%BE%9B%E5%95%86%EF%BD%9CCEO%E6%9C%80%E6%96%B0%E6%8B%86%E8%A7%A3%E6%95%B0%E6%8D%AE%E9%A3%9E%E8%BD%AE%E4%B8%8E%E7%9C%9F%E5%AE%9E%E9%83%A8%E7%BD%B2%E8%B4%A6.md) S1 单视频约 70%、在线 RL 83%→100%；[Dyna York 访谈](../blogs/%E5%AF%B9%E8%B0%88%EF%BD%9CDyna%20%E8%81%94%E5%90%88%E5%88%9B%E5%A7%8B%E4%BA%BA%20York%EF%BC%9A%E4%B8%BA%E4%BB%80%E4%B9%88%E4%B8%80%E5%AE%9A%E8%A6%81%E9%9D%A2%E5%90%91%E9%83%A8%E7%BD%B2%E5%81%9A%E9%A2%84%E8%AE%AD%E7%BB%83.md) 每天 1 TB+ 录像追漂移；[Dream Labs 工程复盘](../blogs/%E7%A6%BB%E5%BC%80%E8%8B%B1%E4%BC%9F%E8%BE%BE%E5%88%B0Dream%20Labs%E5%BD%93API%E8%B4%9F%E8%B4%A3%E4%BA%BA%E5%90%8E%EF%BC%8C%E4%BB%96%E5%8F%91%E7%8E%B0%E5%86%B3%E5%AE%9A%E6%9C%BA%E5%99%A8%E4%BA%BA%E8%83%BD%E5%8A%9B%E7%9A%84%E8%AF%B8%E5%A4%9A%E5%9B%A0%E7%B4%A0%E4%B8%AD%EF%BC%8C%E6%A8%A1%E5%9E%8B%E5%8F%AA%E5%8D%A0%E5%BE%88%E5%B0%8F%E4%B8%80%E9%83%A8%E5%88%86.md) 动作块/异步对齐与可复现数据血缘）。

综合判断：自然意志的数十 PB 清洗湖仓（周 35 万小时）与 3D 重建算子在国内初创中形成了显著的短期工程身位，但其长期壁垒同时面对三重挤压——上游硬同步数采方案成熟带来的清洗环节商品化（Maxinsights / 光轮）、竞对算法侧绕开百万小时 20-DoF 伪动作重建（GR00T 2 掩码动作损失 / Dyna URR），以及纯视觉重建始终无法获取接触力的物理上限（对应 12 维基准手内操作仅 16.7%）。

### 3.3 语言承重（Load-Bearing Language）与 Agentic 标注一手原文核对

1. 预训练核心问题与一手原文（`NW-TR-2026-001` 第 4.3 节 `Prediction Is Not Understanding`，本地归档 `work/raw/ae36973d32cfb1597e40b73b6713c69ba81ec00c7f7b11aa3a026538858b7400` L652–653）：
   - > "A model can fit the joint distribution of video and action and still ignore the instruction: in most clips the scene alone predicts what happens next, so language is the easiest signal to discard. Natura-1's pretraining makes language load-bearing. Using the fine-grained captions from our data pipeline, it is shaped so that a difference in stated intent yields a different predicted future, in video and action alike. In parallel, the model draws more fully on visual priors to read the scene an instruction refers to."

2. 数据管线支撑这一机制的三项原文事实（第 4.1 节 L589、L597、L600；内部提示词工程与事件切分规则未披露，`not_disclosed`）：
   - 共享上下文的 Agentic 标注（L597）：标注工作流采用每条 episode 内共享上下文的 agentic 架构，保证 `task goals`（任务目标）、`intermediate steps`（中间步骤）与 `individual actions`（单步动作）三层描述一致，并捕捉人-物-环境随时间的演化交互。
   - 语义聚类与采集反馈调度（L600 + L589）：从 `semantic embeddings` 出发，结合聚类算法与 VLM 语义分析构建 `task and scene trees`（任务树与场景树），识别经验分布中的 `overrepresented` 与 `underrepresented` 区域，动态调整采样策略、供应商提案映射与采集优先级。
   - 细粒度描述驱动未来分叉（L653）：预训练调用数据管线产出的 `fine-grained captions`，令陈述意图的差异导出不同的未来视频与动作预测分布，对抗视频/动作联合训练中的视觉惯性捷径。

3. 实证生效区与能力边界（对照 12 维基准 `Base` vs `Agentic`）：
   - 显式短指令与物体/组合绑定已见效（`Base` 工具与物体泛化 100.0%、空间与场景泛化 90.9%、组合泛化 73.7%）；
   - 跨步规划与抽象目标推理仍存断层（`Base` 新动作泛化 29.4% vs `Agentic` 64.3%、规划 38.5% vs `Agentic` 55.6%，目标导向推理即便加 `Agentic` 也仅 35.4% 且均摊耗时从 63.16 s 翻倍至 139.31 s），表明细粒度预训练治住了显式短指令被视觉惯性忽略的问题，但尚未取代慢思考规划层。

---

## 4. 硬软解耦的真实供应链与物理约束（纯软件大脑的隐性成本）

自然意志选择「不造机器人本体」，在资本开支、研发聚焦与团队结构上具备显著的轻资产优势；但把算法放到物理世界里，外部硬件的机械、热力学与传感边界会直接锁死上层策略的性能上限。结合本工作台针对下游评测硬件与上游数据基础设施的一手参数核查，还原纯软件大脑面临的三道硬墙：

| 评测与生态组件 | 关联主体 | 官方核实规格与供需关系 | 对自然意志模型的物理/工程约束 |
| :--- | :--- | :--- | :--- |
| 末端灵巧手（20-DoF） | [无际科技 (Wuji Tech)](https://docs.wuji.tech/docs/zh/wuji-hand/latest/overview.md) · WUJI Hand 2 | 据 `docs.wuji.tech` 2.2 Beta 官方文档：20 主动自由度（每指 4 轴，可全对指与侧摆）、旋转直驱可反驱 + FOC 驱动、控制频率 1,000 Hz × 20 轴、RJ45 + XT30 供电（12 V / >=200 W）、裸手重 650 g（含软体软皮与线缆 800 g），标价约 \$14.6k–\$16k；官方明示「本手册对应 WUJI Hand 2.2 (Beta) 非触觉版样机，指尖软体硬度仍在调整、对外接口未来会变，暂不支持软体变形仿真」（`evidence-nw-wuji-hand2@1`）。 | ① 无标配阵列触觉：Natura-1 训练主要依靠视觉观测与关节状态，一旦进入盲孔插拔、高精密形变抓握（如 `In-hand 16.7%` 短板），缺乏指尖法向/切向微力反馈闭环；② 30 万次寿命硬墙：同类 20-DoF 掌内微型减速器直驱灵巧手在工厂高频分拣工况下（日均 ~9,600 次）寿命仅约 1 个月，且高热密度容易引发连续重载温升降额（见[宇树 Dex5-S 热力学与磨损核查](../blogs/Unitree%20Dex5-S%201_1%20Human-Scale%20Five-Finger%20Dexterous%20Hand%20Release_%2022%20Active%20DoF%2C%20620g%20Weight%20%26%20RMB%2039%2C900%20%28%246.md)）。 |
| 双臂机械臂（7-DoF） | ROKAE (珞石机器人) · 太白 AR5 | 据 `rokae.com` 官方规格表：7 自由度仿人十字腕构型、额定负载 5 kg、本体自重 10 kg、工作半径 700 mm、重复定位精度 ±0.05 mm、TCP 最高速度 >=2 m/s；标配全关节扭矩传感器（力控精度 <=0.15 N / <=0.05 N·m，采样 >=5 kHz，EtherCAT 1+0.1 ms 周期）（`evidence-nw-rokae-ar5@1`）。 | 高刚性、工业验证完备且力控采样高达 5 kHz；但这也暴露另一个问题——Natura-1 在 100 ms（10 Hz）外环视觉闭环下驱动 7-DoF 力控臂 + 20-DoF 灵巧手，42 号电波访谈虽称不拆「大脑 + 小脑」而在同一模型内直出动作，但若不接入机械臂内环阻抗与高频率力矩限制，高刚度臂高速撞击柔性/脆性物体时极易损坏昂贵的 20-DoF 末端或工装。 |
| 上游人类数据 | [光轮智能 (Lightwheel)](../entities/companies/%E5%85%89%E8%BD%AE%E6%99%BA%E8%83%BD%EF%BC%88Lightwheel%EF%BC%89.md) · EgoSuite 等 | 光轮智能 2026-10-16 官方通稿宣布通过 EgoSuite 向自然意志交付「数十万小时」人类行为数据（`evidence-nw-lightwheel-supply@1`）。 | 光轮同时向行业其他头部模型厂供电/供数，外购裸视频难以形成独家数据壁垒；自然意志的真实壁垒必须建在「自建 20+ 清洗重构算子、高质量 3D 手部重建降噪（MPJPE 降 41%）以及未来部署后的真机回流飞轮」之上。 |

本工作台推断：正如 42 号电波采访末尾团队自己所表露的谨慎判断——「自然意志保持着对灵巧手通用操作能力的长期期待，同时也判断可能首先采用成本更低的硬件进行落地」。这一句坦诚的表态实际上侧面印证了当前 20-DoF 灵巧手的成本、寿命与闭环稳定性尚不足以撑起独立大规模商用 ROI，自然意志若要抢先打通客户交付，大概率在落地期同样要向双臂夹爪、轮式移动平台或低自由度专用手妥协（正如竞争对手 Skild AI 直接弃用灵巧手改用纯视觉 + \$50k 夹爪组合）。

---

## 5. 全球与国内具身基模横向坐标（按 System 2 / 1 / 0 耦合梯度排序）

按 Notion 频率分层框架「System 2 全局规划编排（0.1–2 Hz）/ System 1 任务执行与世界建模（5–15 Hz）/ System 0 运控小脑与底层伺服（50–1,000 Hz）」从极致合一到彻底解耦排序，合并拉齐全球 7 家一线方案及战略股东内部对照（保留独立国别列）：

| 耦合梯度 · 玩家 | 国别 | System 2 / 1 / 0 分工与模型架构 | 数据配方与末端硬件策略 | 推理延迟与控制栈 | 开源与商业实证（截至 2026-12） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1. S2+S1+手部S0 合一 · Nature Will (自然意志) | 中国 | S2 规划记忆 + S1 世界建模 + 20-DoF 灵巧手动作直出全压入 50B MoE 单序列（仅留机械臂 5 kHz / 灵巧手 1 kHz 硬件固件作底层 S0） | 100 万h 第一视角人类经验（自研 + 光轮 EgoSuite）+ 未披露少量真机；不造硬件，测 ROKAE AR5 + Wuji 20-DoF 手 | 融合 Attention (1,200 TFLOP/s) + 远端多卡集群 Rust 100 ms（10 Hz）控制回路 | 全闭源；自建基准 59.1%（手内 16.7%）；0 公开营收/交付；传估值近 \$1B。 |
| 2. S1+S0 高频合一 · [Skild AI](../blogs/Skild%20AI%E8%90%A5%E6%94%B6%E7%A0%B41%E4%BA%BF%E7%BE%8E%E5%85%83%E3%80%81%E6%94%B6%E8%B4%AD%E8%87%AA%E5%8A%A8%E5%8C%96%E8%A7%A3%E5%86%B3%E6%96%B9%E6%A1%88%E6%8F%90%E4%BE%9B%E5%95%86%EF%BD%9CCEO%E6%9C%80%E6%96%B0%E6%8B%86%E8%A7%A3%E6%95%B0%E6%8D%AE%E9%A3%9E%E8%BD%AE%E4%B8%8E%E7%9C%9F%E5%AE%9E%E9%83%A8%E7%BD%B2%E8%B4%A6.md) | 美国 | 共享大脑 S1 直接 100 Hz 输出关节指令（S0 仅留 2 kHz PD 底层伺服），含单视频上下文规划，新本体走 mid-training 适配 | 百万小时中精选 10 万h（仿真接触力 + 人类视频 + UMI/在线 RL）；弃用 30-40h 寿命灵巧手，主力用纯视觉 + 夹爪（\$50k 硬件） | 100 Hz 端到端关节直控 + PD 2 kHz；现场蒸馏专用小模型降算力成本 | 公开营收破 1 亿美元、收购 Zebra 集成团队、进 NVIDIA 休斯敦工厂与三井产线（单视频 70% → 3h 微调 100%）。 |
| 3. S1 硬件同构简化 S0 · [Generalist AI](../blogs/Generalist%EF%BC%9A%E7%99%BE%E4%B8%87%E5%B0%8F%E6%97%B6%E6%95%B0%E6%8D%AE%E7%9A%84infra.md) | 美国 | GEN-0 (7B+) → GEN-1.5 物理上下文提示，以采集-真机同构（1-DoF UMI）直接消除 S1→S0 映射误差 | 逼近 100 万h（100 PB → 10 PB AV1）自采注塑 1-DoF 无源 UMI 夹爪（6-DoF 位姿 + 夹爪开合），放弃多指 | 3–12s 单次视频 One-Shot + ~1h 快速微调 | 全闭源；累计融资超 \$6.5 亿（估值 \$3B），未公开披露规模化工业营收流水。 |
| 4. S2/S1 记忆分层(云端 S1 路径 α 变体) · [Physical Intelligence](../blogs/Physical%20Intelligence%20Releases%20Pi%20API%20Beta%20%26%20%CF%800.7%20with%20Multi-Scale%20Embodied%20Memory%20%28MEM%29%20for%2010%2B%20Min%20Long-Hori.md) | 美国 | π0.7 + MEM 将 S2 长程记忆压为百 Token 文本日志 + 短期高频视频编码，S1 经 RTC（扛 >300 ms 延迟）输出 50 Hz 动作块 | 1 万h+ 跨本体真机遥操 + Web VQA（极少依赖裸人手视频）；纯软件覆盖移动双臂/灵巧手 | 边缘 50 Hz 动作块（Pi API Beta 托管云微调+高层推理） | 开源 π0/π0.5，π0.7 有 Penn PAL 独立 300+ 次野测（均值 42.3%）；上线 Pi API Beta。 |
| 5. 经典 S2 / S1 / S0 解耦(路径 β 标杆) · [NVIDIA GEAR Lab](../blogs/GR00T%202%20Official%20Technical%20Release_%20Scaling%20World-Action%20Models%20on%20402%2C000%20Hours%20of%20Human%20Video%20with%20X-Adapt%20%26.md) | 美国 | S2 外包云端 Astra + 冻结 Reason1（事件触发 + WAM API）；S1 为 2B Cosmos WAM；S0 为可插拔本体 MLP + Orin `SONIC` | 40.27 万h 无标签人类视频（屏蔽动作损失）+ 2.35 万h 遥操 + 1.02 万h UMI/DexUMI；绑定 Thor/Orin + Sharpa / G1 | 机载 Jetson Thor 124 ms 吐 80 步块（RTX 5090 为 38 ms）+ Orin 50 Hz SONIC + 1 kHz PD | 承诺 2026-12 开源权重，已开源 10 万h Human-1M 与 FLORA；渗透 Foxconn/Siemens 等生态。 |
| 6. 显式 S2 / S1 / S0(工业 Harness 派) · [自变量机器人 (X Square)](../blogs/%5B%E6%9C%AA%E5%86%B3%E9%97%AE%E9%A2%98%E6%A0%B8%E9%AA%8C%5D%20%E8%87%AA%E5%8F%98%E9%87%8F%E6%9C%BA%E5%99%A8%E4%BA%BA%20WALL-OSS-1.0%20_%20WALL-API-1.0%20%E4%B8%80%E6%89%8B%E5%8F%91%E5%B8%83%E6%A0%B8%E6%9F%A5%EF%BC%88%E5%9B%9E%E5%BA%94%E2%80%9C%E6%A0%87%E9%A2%98%E5%85%9A%EF%BC%9F%E2%80%9D%EF%BC%89.md) | 中国 | S2 外挂 XR Brain + Watcher/Monitor 校验；S1 Qwen3.5 原生底座 + MoT 动作专家（Gen 仅训练期用 WAM）；S0 RAP Runtime 对接硬件执行 | XRZero-G0 UMI + 遥操 + 智能体回退接管（总小时数未披露）；软硬协同（量子一号 Pro 等）+ 多本体 WebSocket API | XInfer 2B Nano 在 RTX 5090 跑 20.1 ms（25 台并发）+ S0 RAP | 仅开源 RoboDojo 仿真 4B Lite，旗舰闭源；ManipArena 50.67%；物流包裹微调从千小时降至 10h。 |
| 7. 彻底 S2 / S1 / URR / S0 解耦(路径 β 商用标杆) · [Dyna Robotics](../blogs/Dyna-2.1_%20A%20Physical%20Agent%20for%20End-to-End%20Workflows.md) | 美国 | S2 独立慢时钟 VLM 编排器 + 纯文本账本；S1 Dyna-2 WAM 仅输出硬件无关 `URR`；S0 为 Isaac Lab 仿真 `100 Hz 过阻尼 RL` + MCU 伺服 | 100 万h 人类视频（含 Maxinsights）+ ≤10h/任务真机；自研 Taku 轮式折叠半人形 + 双 7-DoF 行星臂（砍双足） | 本地桌服 ~110 ms（S1）+ 仿真过阻尼 100 Hz RL 全身小脑 + MCU 500–1,000 Hz 伺服 | 宣布鼎泰丰全美部署（指引 2027H1 数百台）与 1h 酒店洗衣录像，缺独立百轮通过率分母。 |
| 8. 战略股东内部对照 · 蚂蚁灵波 (Robbyant) | 中国 | LingBot-World 2.0 / Map / VLA / Touch 模块化协同，覆盖 S2 空间建图规划、S1 世界预测与触觉控制 | 空间建图、世界模型仿真与多模态触觉真机数据矩阵；软硬结合推出自研 R1/R2 人形及外部本体协同 | 涵盖空间流式重建、世界预测与触觉策略控制 | 蚂蚁全资子公司；2026 密集发表 ECCV Oral 等论文并探索药房/物流/工业上下料。 |

谱系分布结论：截至 2026-12，将 S2 规划记忆 + S1 世界建模 + 20-DoF 五指手部 S0 动作直出全压进同一颗 50B 单序列模型的团队仅见自然意志一家；已形成规模化交付的多家玩家（Dyna-2.1、GR00T 2、WALL-OSS-1.0、π0.7+MEM）均已在 System 2（文本记忆/外挂慢思考）或 System 0（URR / 仿真小脑 / 夹爪同构）做了显式解耦（Skild AI 则以 mid-training 适配层与弃用高损灵巧手换取商业化）。此前单工位期的 `Dyna-2` 仅把物理预测与任务空间动作放入同一个 S1 WAM，但演进至完整工作流 `Dyna-2.1` 时已将慢时钟 VLM（System 2）与 100 Hz 仿真控制器（System 0）彻底拆开，实质属于彻底解耦。

### 5.1 核心分歧：S2+S1+手部S0 合一的「action 锁死」vs 三层解耦的爆炸半径隔离

1. 解耦派隔离硬件改动（以 `GR00T 2` 与 `Dyna-2.1` 为锚）：`GR00T 2`（[拆解](../blogs/GR00T%202%20Official%20Technical%20Release_%20Scaling%20World-Action%20Models%20on%20402%2C000%20Hours%20of%20Human%20Video%20with%20X-Adapt%20%26.md)）把 System 2 交由冻结 `Reason1` 与上层 `Astra`（WAM API 画面引导），System 1（2B Cosmos）用 40.27 万h 纯人类视频屏蔽动作损失零噪声训物理因果，System 0 拆为可插拔本体 MLP + `SONIC` 小脑 + 遥操/`DexUMI`/物理仿真 RL（Sharpa 灵巧手折滤纸倒盐水 65%，新任务 0 遥操）；`Dyna-2.1` 将 System 0 隔离在 `URR` 之下并用仿真重训 100 Hz 过阻尼 RL 控制器，Taku 硬件改款零消耗真机重采。
2. Natura-1 三层合一的收益与 `action 一改几乎等于白训` 的四重工程含义：S2+S1+手部S0 同序联训实现跨层零接口损耗、面向 20-DoF 拟人手的零样本迁移上限高；代价是将整颗 50B 权重与动作 token 表征深度锁死。晚点专访（`stmt-nw-latepost-action@1`）所指「action 一改」对应四类高代价改动——① 改变末端形态与自由度（如从 20-DoF 灵巧手换为 2-DoF 夹爪或异构五指手）；② 改变坐标系（腕部/头部/基座参考系）、绝对或增量控制量纲及 10 Hz / 50 Hz 步长；③ 升级后端 3D 手姿重建骨架与旋转协议（破坏百万小时历史序列同分布）；④ 更换机械臂几何连杆或相机外参（无小脑隔离层时，几何偏差直接破坏 Flow Matching 联合对齐）。
3. 商业化折返张力：对照《42号电波》文末团队自己给出的「可能首先采用成本更低的硬件落地」预判（`stmt-nw-42how-lowcost-hw@1`），一旦商业首站切向平行夹爪或外部客户自有构型，缺少 `URR` 中间层或可插拔 System 0 适配器将直接抬高迁移重训成本。

---

## 6. 商业化路径、客户选择 8 维分析与战略股东张力

由于公司成立至今未披露任何付费客户合同或营收数字（`q-nw-commercial-revenue-deployments`），本节依据研究流程中 B 端客户采购 8 个核心维度分析其未来切入路径的真实阻力与优势，避免臆造订单：

1. 客户采购 8 维度结构拆解（面向工业制造、仓储物流与柔性装配潜在客户）：
   - 任务适配与工作流：若目标工序涉及使用人类日常工具、穿插线缆、包折柔性物品且无需更改现有产线工装，Natura-1 主打的「语言零样本 + 20-DoF 灵巧手」理论上最契合人类工作站原貌；但当前手内操作仅 16.7%、6 项高难度任务仍需针对性微调，难以脱离人工工程调试。
   - 全流程成本与交付确定性：纯软件大脑本身无重资产 BOM 负担，但客户最终买单看整站 TCO（机械臂 AR5 + Wuji 20-DoF 手约 15 万–25 万元级 + GPU 推理服务器 + 灵巧手高频返修折旧 + 工程师微调工时）；Skild AI 实证显示，缺乏自有安全认证与 FDE 部署团队时，纯软件模型极难跨过客户 3 天–数周验收周期。
   - 可靠性与失败代价：工业产线需要的是 99%+ 稳定良率，而复利效应意味着 79 步任务即便单步 95% 也会全盘失败（Dyna-2.1 算账基准）；当前 Natura-1 的 59.1% 基准分距离无看护商业化仍有数量级差距。
   - 控制灵活性、接入切换与采购资格：纯软件不绑定自有硬件本意是降低切换门槛、让多厂商本体都能接入，但 `action 一改几乎等于白训`（晚点访谈原话）又决定了策略权重对底层腕部相机机位、延迟和灵巧手自由度隐式强耦合，换硬件仍需后训练成本；同时缺少类似 Skild 并购 Zebra 获取的既有工业客户准入与 CE/UL 安全背书。

2. 战略股东协同 vs 内部竞合边界（蚂蚁集团 & 宁德时代）：
   - 宁德时代（宁波问鼎入股）：作为全球动力电池制造龙头，具备海量的异形极耳/蓝膜/线束插接/模组检测柔性半结构化工位痛点，且传统刚性自动化难以完全替代人工；但电池工厂极度严苛的节拍（秒级节拍）、粉尘环境与 24/7 可靠性，与当前无触觉 20-DoF 灵巧手及 59.1% 测试基准之间存在巨大的工程转化距离，尚需观察双方是否公布实质产线联合 POC。
   - 蚂蚁集团（上海云玚入股）的双线布局张力：蚂蚁集团一方面 100% 全资持股自研具身子公司蚂蚁灵波（Robbyant）（由朱兴掌舵，构建 LingBot-World/Map/VLA/Touch 与自研 R1/R2 人形，探索药房、医疗、物流落地）；另一方面在 2026 年密集参投外部初创（包括自然意志、TensorWorld 等）。对自然意志而言，蚂蚁既是顶级算力/医疗零售场景潜在助力，也是底层大脑技术路线的直接内部对照面——一旦未来双方进入医疗/商超服务或通用数据基础设施招标重叠区，协同与界限分配将成为核心考题。

3. 战略博弈定位：押注 20-DoF 灵巧手的期权逻辑与双时钟判别：
   - 刻意避开「夹爪 + 系统集成」红海：二指夹爪赛道已迅速重运营化——美国已有 100 PB 物流网的 Generalist AI、并购 Zebra 部署团队的 Skild AI 与养 30–50 人现场运维队的 Dyna；中国已有聚焦物流微调的自变量与工业本体厂。成立仅 9 个月、纯 LLM/RL 算子基因的自然意志若从平行夹爪切入工业上下料，既难敌成熟集成商的现场交付与安全认证，也无法支撑近 \$1B 一级市场估值。将靶心定在 20-DoF 五指手，核心是把竞争拉回自身最擅长的「大模型 Infra + 百万小时人手视频 Scaling」战场，换取差异化定价权。
   - 终局上限与股东时间期权：人类日常工具与工位均围绕五指人手设计；若未来 2–3 年珠三角供应链将带触觉五指手成本压至人民币 2–3 万元、寿命跨过千小时，今天围绕拟人手沉淀的千万小时经验将直接切中免改工装的最大通用市场，而宁德时代/蚂蚁/红杉/IDG 的股东结构赋予其 1–2 年不必靠卖夹爪工位换现金流的时间窗口。
   - 跑赢 vs 跑输两条时钟的判别边界：跑赢时钟需在估值溢价与融资耐心耗尽前（2027–2028 年）同时见到上游灵巧手跨过千小时寿命与触觉标配门槛、Natura-1 下一代把接触密集型手内操作从 16.7% 推过产线可用线，并证明同一基座可低损耗迁移至多家 20–22 DoF 灵巧手品牌；反之若灵巧手耐用性与成本继续卡顿或资本市场提前严查 ARR 与单工位毛利，逼迫自然意志在缺乏 URR/分层解耦底座上硬着陆低成本夹爪，50B 强耦合投入将转为沉重的架构重构包袱。

---

## 7. 审计详表与显式缺口登记

### 新增与更新核心记录清单（Registry VERSION_ID，全观测当前状态 `verification=pending`）

| 记录类型 | Registry VERSION_ID | 核心数值 / 结论归属摘要 | 核验与口径来源 |
| :--- | :--- | :--- | :--- |
| 实体 | `entity-company-naturewill-af3014@3` | 自然意志（2026-01-08 成立，海淀区，CEO 丁宁，法人王旭佩，Head of Strategy Ande Zheng） | 工商摘要 + 官网 + PR/GlobeNewswire |
| 实体 | `entity-person-ningding-164159@4` | 丁宁（2025-04-29 入职清华电子系助理教授/博导，10k+ 引用，30k+ GitHub Stars） | [清华电子系官网](https://web.ee.tsinghua.edu.cn/dingning/zh_CN/index.htm) |
| 实体 | `entity-person-wangxupei-8a42c1@3` | [王旭佩](../entities/people/%E7%8E%8B%E6%97%AD%E4%BD%A9.md)（法定代表人/董事/经理/财务负责人，持股平台执行事务合伙人，工商口径约 35.23%–38.98%） | 工商摘要 + 新浪/VCA（履历未公开） |
| 观测 | `obs-nw-reg-cap-202607@1` | 2026-07 工商变更注册资本 177.72 万元人民币（后续另有 196.64 万元摘要未直采信用报告） | [新浪财经/VCA](https://finance.sina.com.cn/wm/2026-07-19/doc-iniiiwic0208054.shtml)（`pending`） |
| 观测 | `obs-nw-angel-val-rmb@1` | 2026-04 天使轮媒体报道投后估值 40 亿元人民币 | [新浪 7x24/雷峰网](https://finance.sina.com.cn/7x24/2026-04-27/doc-inhvxtrc2342876.shtml)（`assumption` / `pending`） |
| 观测 | `obs-nw-ti50-val-usd@1` | 2026-11 *The Information* 亚洲第 2 报道估值「just under \$1B」 | [GlobeNewswire](https://markets.businessinsider.com/news/stocks/nature-will-named-to-the-information-s-50-most-promising-startups-of-2026-1036779002)（`assumption` / `pending`） |
| 观测 | `obs-nw-natura1-params-b@1` / `obs-nw-pretrain-hours@1` | Natura-1 50B MoE 参数；100 万小时第一视角人类经验（6,170 万片段 / 31.78 万任务） | [NW-TR-2026-001](https://www.naturewill.com/blog/natura-1) / PR Newswire（`pending`） |
| 观测 | `obs-nw-lakehouse-weekly-h@1` / `obs-nw-attn-kernel-tflops@1` / `obs-nw-train-mfu-pct@1` / `obs-nw-control-loop-ms@1` | 数据湖仓周吞吐 35 万小时；融合 Attention 1,200 TFLOP/s；百卡训练 MFU >50%（GPU 98%）；Rust 控制回路 <=100 ms | [NW-TR-2026-001](https://www.naturewill.com/blog/natura-1)（`pending`） |
| 观测 | `obs-nw-bench-agentic-pct@1` / `obs-nw-bench-base-pct@1` / `obs-nw-bench-inhand-pct@1` | 12 维基准综合 Agentic 59.1% (139.31s) / Base 53.4% (63.16s)；手内操作 16.7% | [NW-TR-2026-001](https://www.naturewill.com/blog/natura-1)（`pending`） |
| 观测 | `obs-nw-wuji-hand2-bare-g@1` / `obs-nw-rokae-ar5-payload-kg@1` | WUJI Hand 2.2 20-DoF 非触觉样机裸重 650g（整备 800g）；ROKAE AR5 7-DoF 额定负载 5 kg / 力控 <=0.15 N | [Wuji Docs](https://docs.wuji.tech/docs/zh/wuji-hand/latest/overview.md) · [ROKAE AR5](https://www.rokae.com/cn/product/show/582/%E4%BA%BA%E5%BD%A2%E5%8A%9B%E6%8E%A7%E8%87%82-%E5%A4%AA%E7%99%BDAR.html)（`pending`） |
| 证据 | `evidence-nw-lightwheel-supply@1` / `evidence-nw-simplevla-team@1` | 光轮智能 EgoSuite 交付数十万小时数据；ICLR 2026 SimpleVLA-RL 一作李昊展双署名清华 & Nature Will | [北京商报/搜狐](https://www.sohu.com/a/1088722145_115865) · [ICLR 2026](https://proceedings.iclr.cc/paper_files/paper/2026/file/cbfbcb4da14235bd69b134070898ae9d-Paper-Conference.pdf) |

### 显式登记缺口清单（对应 Registry `question` 记录）

- `q-nw-commercial-revenue-deployments` (`not_disclosed`)：截至 2026-12-01 无任何商业营业收入、付费客户名单或产线交付工位数据披露。
- `q-nw-active-params-cluster-topology` (`not_disclosed`)：50B MoE 激活参数量、训练集群 GPU 型号/卡时、真机后训练小时数未披露；NW-TR-2026-001 第 4.2 节已证实 100 ms 推理运行于 Rust 控制面调度的远端多卡 GPU Worker 集群（非机载芯片），但具体 GPU 型号、单机并发卡数配比及 100 ms 是否含采图编码/网络往返仍未披露。
- `q-nw-third-party-blind-eval` (`not_disclosed`)：模型权重与评测脚本未开源，缺少第三方同 20-DoF 灵巧手平台的独立盲测。
- `q-nw-longhorizon-tuning-reliability` (`not_disclosed`)：6 项 `†` 微调长程演示（包馄饨、贴膜等）未公开微调样本小时数及连续 100 次试验成功率分布与失败接管率。
- `q-nw-cap-table-and-valuation-discrepancy` (`unavailable`)：缺少官方工商信用报告持股比例原件（检索见 177.72 万与 196.64 万两版注册资本节点，且不同媒体所列顺为、腾讯、凯辉、五源、华控电科名单存在差异）。
- `q-nw-ant-catl-strategic-synergy-vs-robbyant` (`not_disclosed`)：战略股东蚂蚁集团（全资控股蚂蚁灵波）与宁德时代产线合作范围及内部边界尚无官方公开披露。
- `q-nw-theinfo-paywall-primary` (`unavailable`)：*The Information* 2026 50 强原榜单全文处于付费墙后（当前经 2026-11-18 GlobeNewswire 通稿交叉核对）。
- `q-nw-andezheng-identity-bridge` (`pending_verification`)：Nature Will Head of Strategy `Ande Zheng` 与 2024–2025 年公开活动记录中的 Pyth Network Head of APAC / Core Contributor `Ande Zheng` 是否同一自然人尚缺 LinkedIn 原页或官方简历直接桥接。
- `q-nw-wangxupei-background-and-equity` (`not_disclosed`)：截至 2026-12-01，法定代表人[王旭佩](../entities/people/%E7%8E%8B%E6%97%AD%E4%BD%A9.md)加入自然意志前的毕业院校与历史任职履历均未公开披露；工商摘要所列约 35.23%–38.98% 自然人持股缺官方企业信用报告原件及是否存在一致行动/代持安排说明。
