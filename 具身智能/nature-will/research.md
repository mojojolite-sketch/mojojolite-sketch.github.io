# Nature Will (自然意志) · 深度公司研究：纯软件 50B 具身大脑、硬软解耦约束与商业化检验

- 研究时点：2026 年 12 月 1 日
- 法定与商业主体：北京自然意志科技有限公司（2026 年 1 月 8 日北京海淀成立，网站备案号 `京ICP备2026055952号-2`，双官网 `naturewill.com` / `naturewill.ai`；创始人兼 CEO 丁宁、法定代表人王旭佩、Head of Strategy Ande Zheng；核心产品 Natura-1）
- 阅读入口：[交互式 Tearsheet (refs/index.html)](https://mojojolite-sketch.github.io/%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/nature-will/refs/index.html)｜[2026-09/10 专访与高管穿透 (refs/interviews-2026-10.md)](refs/interviews-2026-10.md)｜[Pele 逻辑图 (ontology.svg)](ontology.svg)｜[主体档案 (Nature Will (自然意志).md)](../entities/companies/Nature%20Will%20%28%E8%87%AA%E7%84%B6%E6%84%8F%E5%BF%97%29.md)｜[赛道总览](../赛道总览.md)｜[Natura-1 单篇导读](../blogs/%E8%A1%8C%E5%8A%A8%E7%9A%84%E6%84%8F%E5%BF%97%EF%BD%9CNatura-1%20%E7%89%A9%E7%90%86%E9%80%9A%E7%94%A8%E5%9F%BA%E7%A1%80%E6%A8%A1%E5%9E%8B.md)
- Registry 权威锚点：主体 `entity-company-naturewill-af3014@4`、产品 `entity-product-natura1-4617cf@1`、创始人 `entity-person-ningding-164159@4`、策略负责人 `entity-person-andezheng-4b19d2@2`；核心证据 `evidence-nw-prnewswire-natura1@1`、`evidence-nw-ti50-gnw@1`、`evidence-nw-dingning-bio@1`、`evidence-nw-simplevla-team@1`、`evidence-nw-ic-july@1`、`evidence-nw-bund-dingning@1`、`evidence-nw-latepost-infra@1`、`evidence-nw-lightwheel-supply@1`、`evidence-nw-rokae-ar5@1`、`evidence-nw-wuji-hand2@1`、`evidence-nw-natura1-bench@1`；归属原话 `stmt-nw-bund-gpt3@1`、`stmt-nw-latepost-action@1`、`stmt-nw-42how-emergence@1`、`stmt-nw-42how-lowcost-hw@1`（全量新增 14 条量化 observation 当前核验状态均为 `verification=pending`）

---

## 0. 核心研究立场与可反驳条件（Thesis & Falsification）

自然意志的快速估值跃升（2026-01 创立 → 2026-04 天使轮媒体报 40 亿元人民币 → 2026-07 蚂蚁/宁德时代/红杉入局 → 2026-11 入选 *The Information* 2026 最具潜力 50 家初创企业亚洲第 2 名、报道估值近 10 亿美元）并非源于已验证的商业订单，而是基于两条稀缺工程判断：① 将清华 NLP / OpenBMB / PRIME-RL 班底在文本合成数据对齐与强化学习基础设施（`UltraChat` / `PRIME` / `SimpleVLA-RL`）积累的算子与流水线工程能力，平移至物理世界第一视角视频；② 在成立 9 个月内搭建自研分布式湖仓（周吞吐 35 万小时、20+ 过滤与 3D 重建算子）、1,200 TFLOP/s 融合 CUDA Attention 算子与 Rust 推理控制面，练出 500 亿参数 MoE 单序列模型 Natura-1，成为国内公开可查用时最短迈过 100 万小时人类视频预训练门槛的纯软件具身大脑团队（[NW-TR-2026-001](https://www.naturewill.com/blog/natura-1) · [PR Newswire](https://www.prnewswire.com/news-releases/physical-ai-lab-nature-will-unveils-natura-1-as-first-general-foundational-model-for-the-physical-world-302906608.html) · [晚点 LatePost](https://www.163.com/dy/article/L959HHLI0531M1CO.html)）。

与多数只做平行夹爪或绑定自研重资产整机的团队不同，自然意志选择「不造硬件 + 押注 20 自由度高拟人灵巧手」，使模型能够直接吃下围绕人手设计的百万小时日常操作经验。然而，截至 2026 年 12 月 1 日，这一架构在商业化前夜同时面对四重实质性物理与商业约束：① 模型权重、评测细则与训练集群拓扑全闭源，自建 12 维基准中对照基线 `π0.5` 与 `GPT-6-Astra` 是在跨本体 ARX AC One 夹爪上重测而非同构灵巧手；② 即便在自建基准上，手内操作（In-hand）仅 16.7%、目标导向推理仅 35.4%，6 项数分钟灵巧演示均经过 `task-specific tuning` 任务专属微调；③ 其测试端所采用的外部 20-DoF 全直驱 Wuji Hand 处于 2.2 Beta 非触觉阶段，且同类掌内微减速器灵巧手在产线高频抓取下面临 ~30 万次疲劳寿命与散热瓶颈；④ 公开渠道尚无任何商业营收或付费工位案例（对比同赛道 Skild AI 已披露 1 亿美元营收与并购 Zebra 部署团队、Dyna-2.1 切入鼎泰丰与酒店洗衣），且战略股东蚂蚁集团全资控股具身子公司蚂蚁灵波（Robbyant），形成资源协同与路线竞争的内部张力。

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
   - 法定代表人与商业操盘：王旭佩担任北京自然意志科技有限公司法定代表人、董事、经理及持股平台（北京自然意志企业管理中心）核心代表，VCA/新浪报道指向其主导公司日常运营、资本对接与产业落地。
   - 战略管理层与 `Ande Zheng` 背景核查：2026-11-18 GlobeNewswire 英文通稿首次具名引述 Ande Zheng（Head of Strategy at Nature Will），明确提出「必须构建不依赖特定任务微调、能在真实变化环境中交互的真正通用模型」（`stmt-nw-gnw-andezheng@1`），显示团队 Q4 已建立面向美元资本与英文媒体的商业传播线。交叉检索公开会议记录显示，同名 `Ande Zheng`（中文译名亦偶作郑安德）2024–2025 年间任去中心化预言机网络 Pyth Network Head of APAC 及 Pyth Data Association Core Contributor（[New Economy Japan](https://www.neweconomy.jp/features/wbh/409024) · [Solana SuperTokyo 2025](https://cryptoevents.global/solana-supertokyo-2025/) · [Luma TOKEN2049](https://luma.com/multichaindaytoken2049)）；学术库 IET/MDPI 另有同英文名视觉研究者。因截至 2026-12-01 尚缺 LinkedIn 原页或官方简历直接确认 Pyth 亚太负责人与 Nature Will 策略负责人为同一自然人，两段履历在本地档案中分层留证并登记 `q-nw-andezheng-identity-bridge@1`（`pending_verification`），完整背景详核见 [refs/interviews-2026-10.md](refs/interviews-2026-10.md#62-head-of-strategy-ande-zheng-人物资料补充与同人核验边界)。
   - 公开论坛与研发底色（[外滩大会实录](https://news.ifeng.com/c/8wPWVGbCg3T) · [晚点访谈](https://www.163.com/dy/article/L959HHLI0531M1CO.html) · [42号电波](https://www.sohu.com/a/1090358191_122178203) · [官网 Career](https://www.naturewill.com/career)）：发模前 1 个月的 2026-09-11 Inclusion·外滩大会圆桌上，丁宁判断「具身智能领域的 GPT-3 时刻已经到来，只是还没被大家看到」，直言面对海外巨量算力「非常焦虑」，并点明「高精度的数据需要更好的硬件传感器，更好的传感器需要更智能的融合技术，这个东西现在全球只能在深圳生产」（`stmt-nw-bund-gpt3@1` · `stmt-nw-bund-shenzhen@1`；注：同场「边缘情况不是长尾，而是常态」一句系逆矩阵科技创始人陈博远发言，非丁宁原话）。研发侧团队扁平、low ego，自述像「不发论文的 LLM Lab」，招聘看重数学、代码与「脏活累活」，甚至在晚点采访中直言发过什么论文或过往具身经验「在某些情况下甚至是负分」（`stmt-nw-latepost-hiring@1`）。
   - 组织透明与人才验证缺口：官网 `/career` 页面挂接的两个飞书招聘入口（`jobs.feishu.cn/970937` 与 `692771`）于 2026-12-01 探测均返回 404（可能已更换系统或收口批招），且官网与中文报道均未公开大模型架构、数据工程与 Infra 负责人的具名履历（晚点与 42 号电波均仅匿名引述）。相比已收购 Zebra 现场工程团队的 Skild AI，自然意志目前公开信号仍明显偏重算法与基础设施，缺乏现场安全认证、工业集成与 FDE 交付团队的可见证据。

---

## 3. 产品架构、数据湖仓与 12 维评测边界深化

本节承接既有单篇导读（`NW-TR-2026-001`）的 12 维实测表与 44K→1M 缩放曲线，补充访谈披露的架构动机与四项隐含工程边界：

| 核心系统模块 | 官方披露与访谈增量事实 | 本工作台工程与口径复核（含边界/缺口） |
| :--- | :--- | :--- |
| 模型主干与表征 | 50B MoE Transformer；放弃「VLM 为主或视频为主」的主从架构，将语言、图像、过去帧（记忆）、未来帧（世界建模）与 20-DoF 动作平等编入单一自回归全轨迹序列（内部一度想命名为 "Model"），采用流匹配与联合去噪，同一时刻画面与手部动作视为统一物理状态的两个投影；细粒度意图描述防止退化为忽略指令的视觉惯性预测（[晚点](https://www.163.com/dy/article/L959HHLI0531M1CO.html) · [42号电波](https://www.sohu.com/a/1090358191_122178203)）。 | 架构动机自洽，但晚点专访暴露关键约束：研究员坦言「action 只要一改，是毁灭性的——基本相当于白训」（`stmt-nw-latepost-action@1`），意味着不设小脑或任务空间抽象层（对比 Dyna-2.1 URR）会使权重隐式死绑特定手部构型与相机几何；此外 50B MoE 每次前向激活参数量、专家数及 Tokenizer 细节仍为 `not_disclosed`。 |
| 1M 小时人类数据栈 | 100 万小时第一视角人类经验（61,702,471 片段 / 317,842 任务 / 14,286 场景）；实际后台吞吐达数百万小时；20+ 过滤与打标算子（GPU 提单双目 3D 手部与全身姿态使动捕基准 MPJPE 降 41%，CPU 解码转码，Agentic 层级语义标注）；K8s 数十 PB 湖仓周吞吐 35 万小时。外部数据商方面，光轮智能（Lightwheel）于 2026-10-16 公开披露经 EgoSuite 向自然意志交付数十万小时人类数据。 | 一手与供应商互证：光轮供数说明自然意志并非 100% 纯自采，而晚点访谈中「外部数据供应商裸数据往往达不到要求、必须过内部 20+ 算子重写处理且行业供给跟不上吞吐」正解释了为何仍需自建重型洗涤湖仓。然而自采与外采精确比例及真实真机后训练小时数均未披露。 |
| 训推一体与控制面 | Day 1 调研 StarVLA 等开源框架认为无法支撑 50B + 百万小时规模，花 1 个月从头自研训练框架与融合 Attention CUDA Kernel（前反向均值 1,200 TFLOP/s，超调优 FlexAttention 6×，端到端训练提速 1.7×，百卡以上 MFU >50%、GPU 利用率 98%）；Rust 重写推理控制面叠加状态缓存与执行图复用，端到端推理提速 2×、控制回路 <=100 ms。 | Rust 控制面 + CUDA Kernel 是与同类学术派拉开工程身位的核心资产；但技术报告未披露训练 GPU 具体型号与规模，亦未标明「100 ms 控制回路」跑在桌面大卡/局域网集群还是机载边缘算力上，且未注明是否计入腕部相机采集编码与网络往返耗时（对比 NVIDIA GR00T 2 明确给出 Jetson Thor 124 ms / RTX 5090 38 ms）。 |
| 缩放与自建 12 维基准 | 44K → 1M 小时在未见人类/真机验证集上，Action MSE 分别下降 47.7%（0.032041→0.016766）与 67.7%（0.027169→0.008764）；12 维灵巧真机基准（`ROKAE AR5 + Wuji 20-DoF`）：Natura-1 Agentic 综合 59.1%（均耗 139.31 s）、Base 53.4%（63.16 s）；`π0.5` 与 `GPT-6-Astra` 在灵巧手无结果，改用 `ARX AC One` 夹爪分别得 13.5% 与 16.7%。42 号电波另披露 5 个内部涌现案例（误用贴膜微调模型倒燕麦；移除开关/按钮按压后训练数据后仍能按笔记本空格键；胶带-瓶子-夹子组合；逗柠檬绕手避障；推牌/拉篮/手势提示橘子）。 | 五项核心边界（详见 [专访穿透研究](refs/interviews-2026-10.md#4-议题穿透三42-号电波披露的-5-个涌现幕后案例信号分级)）：① 缩放曲线是在 Teacher Forcing 单步预测条件下测量；② 跨本体基准对比非同构（20-DoF 五指手 vs 平行夹爪），`π0.7` / `GEN-1.5` / `Dyna-2` / `WALL-OSS-1.0` 未在列；③ 手内操作（In-hand）仅 16.7%、目标导向推理仅 35.4%，Agentic 相比 Base 平均任务耗时翻倍以上（63.16 s → 139.31 s）；④ 6 项长程演示均经过 `task-specific tuning`；⑤ 42 号电波中「移除开关/按钮后训练数据后仍可按空格」构成强预训练迁移消融信号，其余手势/绕避案例属缺分母统计的偶发轶事。 |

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

## 5. 全球与国内具身基模横向坐标（2026 Q4 最新口径对照）

按研究规范以全球合表并保留国别列，拉齐 Nature Will 与美中主要竞对在数据载体、模型规模、硬件战略、推理控制频率与商业落地进度上的真实位置：

| 公司 / 机构 | 国别 | 核心模型与参数架构 | 预训练数据配方与规模 | 末端硬件策略 | 推理延迟 / 控制架构 | 开源可复现与商业化实证（截至 2026-12） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Nature Will (自然意志) | 中国 | Natura-1：50B MoE 单序列视频+语言+动作流匹配 | 100 万h 第一视角人类经验（自研 + 光轮 EgoSuite）+ 未披露少量真机 | 纯软件不造硬件；测试用 ROKAE AR5 + Wuji 20-DoF 灵巧手 | 融合 Attention (1200 TFLOP/s) + Rust 100 ms 闭环 | 全闭源；自建基准 59.1%（手内 16.7%）；0 公开营收/交付；传估值近 \$1B。 |
| NVIDIA GEAR Lab | 美国 | GR00T 2 / Turbo：Cosmos-2B 序列 WAM + 冻结 Reason1 + Wan2.2 VAE | 40.27 万h 无标签人类视频 + 2.35 万h 遥操 + 1.02 万h UMI | 不售整机；参考绑定 Thor/Orin + Sharpa / G1 / 夹爪 | 机载 Jetson Thor 124 ms 中位延迟（RTX 5090 为 38 ms） | 承诺 2026-12 开源权重，已开源 10 万h Human-1M 与 FLORA；渗透 Foxconn/Siemens 等生态。 |
| Physical Intelligence | 美国 | π0.7 + MEM（短期高频视频 + 长期文本记忆） | 1 万h+ 跨本体真机遥操 + Web VQA（极少依赖裸人手视频） | 纯软件定位「具身算力与 API 底座」，覆盖移动双臂/灵巧手 | 边缘 50 Hz 动作块（Pi API Beta 托管云微调+推理） | 开源 π0/π0.5，π0.7 有 Penn PAL 独立 300+ 次野测（均值 42.3%）；上线 Pi API Beta。 |
| Generalist AI | 美国 | GEN-0 (7B+) → GEN-1.5 物理上下文提示 | 逼近 100 万h（100 PB→10 PB AV1）自采注塑 1-DoF UMI 夹爪 | 主攻单自由度刚性平行夹爪（极简无源硬件+SD 卡快递） | 3–12s 单次视频 One-Shot + ~1h 快速微调 | 全闭源；累计融资超 \$6.5 亿（估值 \$3B），未公开披露规模化工业营收流水。 |
| Skild AI | 美国 | Skild Brain / S1（100 Hz 关节指令直出） | 百万小时中精选 10 万h（仿真力/接触 + 人类视频 + UMI/在线 RL） | 显式回避 30-40h 寿命灵巧手，主力用纯视觉 + 夹爪（\$50k 硬件） | 100 Hz 端到端闭环 + PD 2 kHz；现场蒸馏小模型降本 | 公开披露营收破 1 亿美元、收购 Zebra 机器人集成团队、进入 NVIDIA 休斯敦工厂与三井等产线（单视频 70%→3h 微调达 100%）。 |
| Dyna Robotics | 美国 | Dyna-2.1：VLM 记忆 + Dyna-2 WAM + URR 任务空间 | 100 万h 人类第一视角视频（含 Maxinsights）+ ≤10h/任务真机 | 自研 Taku 轮式可折叠半人形 + 7-DoF 行星臂（砍双足） | 仿真过阻尼 100 Hz RL 底层控制器 + 慢时钟文本编排 | 宣布鼎泰丰全美部署（指引 2027H1 数百台）与 1h 酒店洗衣录像，缺独立百轮通过率分母。 |
| 自变量机器人 (X Square) | 中国 | WALL-OSS-1.0（Qwen3.5 原生联合；Lite 4B / Nano 2B） | XRZero-G0 UMI + 遥操 + 智能体回退接管（总小时数未披露） | 软硬协同（量子一号 Pro 等）+ 多本体 WebSocket API | XInfer 2B RTX5090 P50 20.1 ms + XR Harness 三层兜底 | 仅开源 RoboDojo 仿真 4B Lite，旗舰闭源；ManipArena 50.67%；物流包裹微调从千小时降至 10h。 |
| 蚂蚁灵波 (Robbyant) | 中国 | LingBot-World 2.0 / LingBot-Map / VLA / Touch | 空间建图、世界模型仿真与多模态触觉真机数据矩阵 | 软硬结合，自研推出 R1/R2 人形机器人与外部本体协同 | 涵盖空间流式重建、世界预测与触觉策略闭环 | 蚂蚁全资子公司；2026 密集发表 ECCV Oral 等论文并探索药房/物流/工业上下料。 |

横向对账呈现出一个锐利结论：同样喊出「100 万小时人类数据 + 通用具身大脑」，海内外头部玩家的工程路径正在剧烈分化。Generalist AI 和 Dyna Robotics 为了规避人手-夹爪域差和硬件寿命坑，分别用「注塑 1-DoF UMI」和「URR 任务空间 + 轮式半人形 + 仿真过阻尼控制器」消解物理不确定性；Skild AI 干脆用并购系统集成商和 3 小时产线微调兑现了 1 亿美元商业营收；而自然意志把参数推到全桌最大的 50B MoE、直攻最难的 20-DoF 灵巧手，技术上限张力极大，但工程验证深度与商业落地闭环仍处于早期起步期。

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

---

## 7. 审计详表与显式缺口登记

### 新增与更新核心记录清单（Registry VERSION_ID，全观测当前状态 `verification=pending`）

| 记录类型 | Registry VERSION_ID | 核心数值 / 结论归属摘要 | 核验与口径来源 |
| :--- | :--- | :--- | :--- |
| 实体 | `entity-company-naturewill-af3014@3` | 自然意志（2026-01-08 成立，海淀区，CEO 丁宁，法人王旭佩，Head of Strategy Ande Zheng） | 工商摘要 + 官网 + PR/GlobeNewswire |
| 实体 | `entity-person-ningding-164159@3` | 丁宁（2025-04-29 入职清华电子系助理教授/博导，10k+ 引用，30k+ GitHub Stars） | [清华电子系官网](https://web.ee.tsinghua.edu.cn/dingning/zh_CN/index.htm) |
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
- `q-nw-active-params-cluster-topology` (`not_disclosed`)：50B MoE 激活参数量、训练集群 GPU 型号/卡时、真机后训练小时数，以及 100 ms 控制回路部署在机载还是远端 GPU 拓扑均未披露。
- `q-nw-third-party-blind-eval` (`not_disclosed`)：模型权重与评测脚本未开源，缺少第三方同 20-DoF 灵巧手平台的独立盲测。
- `q-nw-longhorizon-tuning-reliability` (`not_disclosed`)：6 项 `†` 微调长程演示（包馄饨、贴膜等）未公开微调样本小时数及连续 100 次试验成功率分布与失败接管率。
- `q-nw-cap-table-and-valuation-discrepancy` (`unavailable`)：缺少官方工商信用报告持股比例原件（检索见 177.72 万与 196.64 万两版注册资本节点，且不同媒体所列顺为、腾讯、凯辉、五源、华控电科名单存在差异）。
- `q-nw-ant-catl-strategic-synergy-vs-robbyant` (`not_disclosed`)：战略股东蚂蚁集团（全资控股蚂蚁灵波）与宁德时代产线合作范围及内部边界尚无官方公开披露。
- `q-nw-theinfo-paywall-primary` (`unavailable`)：*The Information* 2026 50 强原榜单全文处于付费墙后（当前经 2026-11-18 GlobeNewswire 通稿交叉核对）。
- `q-nw-andezheng-identity-bridge` (`pending_verification`)：Nature Will Head of Strategy `Ande Zheng` 与 2024–2025 年公开活动记录中的 Pyth Network Head of APAC / Core Contributor `Ande Zheng` 是否同一自然人尚缺 LinkedIn 原页或官方简历直接桥接。
