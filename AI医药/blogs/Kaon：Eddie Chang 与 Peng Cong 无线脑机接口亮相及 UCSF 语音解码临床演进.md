---
title: "Kaon：Eddie Chang 与 Peng Cong 无线脑机接口亮相及 UCSF 语音解码临床演进"
type: blog_digest
sector: "AI医药"
source: "Kaon · a16z · UCSF Chang Lab · NEJM / Nature / Science"
published_at: "2026-12-09"
raw_sha256: "4eca98e4a15516116ec5463127d82155353a68575834ce2191aa648dfd101dc0"
material_version: "digest-material-4eca98e4a15516116ec5463127d82155353a68575834ce2191aa648dfd101dc0@1"
origin_url: "https://kaon.bio/"
trigger_source: "有新Newin"
trigger_url: "https://mp.weixin.qq.com/s/nJUmbLU7JRhHBurc0cO6uQ"
trigger_title: "清华校友做无线脑机接口获a16z领投，累计融资2.65亿美元，让失语者重新开口"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "其他/独立议题"
topic_confidence: 0.9911
doc_kind: "paper"
research_lens: "company_deal"
origin_domain: "journal"
---

<a id="digest-4eca98e4a1551611"></a>
# Kaon：Eddie Chang 与 Peng Cong 无线脑机接口亮相及 UCSF 语音解码临床演进

2026-12-09 · Kaon · a16z · UCSF Chang Lab · NEJM / Nature / Science · 有来源缺口

[本地原件归档](../../../raw/4eca98e4a15516116ec5463127d82155353a68575834ce2191aa648dfd101dc0) · 固定材料版本 `digest-material-4eca98e4a15516116ec5463127d82155353a68575834ce2191aa648dfd101dc0@1` · [一手原站](https://kaon.bio/) · [触发线索（有新Newin）](https://mp.weixin.qq.com/s/nJUmbLU7JRhHBurc0cO6uQ)

## 观点

- ==观点==：Kaon 以==皮层表面 ECoG 无线化+长程数据飞轮==切入，2027 年先攻失语沟通，再向抑郁与疼痛神经调控延伸。
- ==定义==：Kaon 为 Eddie Chang 与 Peng Cong 创立的==全植入无线脑机接口公司==（融资 \$265M），电极贴附皮层表面，通道未披露。
- 背景与归属：据 Kaon、a16z 与 UCSF 论文；利益披露：a16z 与 UC Investments 联合领投，Chang 为 UCSF 神经外科主任。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_4eca98e4_fig1.webp)
![触发稿配图](assets/auto_web_4eca98e4_fig2.webp)
![触发稿配图](assets/auto_web_4eca98e4_fig3.webp)
<!-- primary-visual-gallery:end -->

## 融资结构、创始班底与双阶段神经模型路线

- 融资与资本背书：2026-12-09 Kaon 正式结束隐身模式，披露累计融资 \$265M，由 Andreessen Horowitz（a16z）与 UC Investments（首席投资官 Jagdeep Singh Bachher 代表出面背书）联合领投，Cerberus、Radical Ventures、Blue Owl Healthcare Opportunities 及英特尔 CEO 陈立武（Lip-Bu Tan）等参投。该轮最早由前 a16z 合伙人 Vijay Pande 牵线推进，Bio + Health 团队 Jorge Conde、Zak Doric 与 Becky Pferdehirt 主导完成投资（a16z 2026-12-09 公告）。
- 临床科学 × 植入器械双拼图：联合创始人 Eddie Chang 为 UCSF 神经外科主任兼美国国家科学院、国家医学院双院院士，每周开展清醒开颅手术并在约 15 年间积累逾千例患者高密度皮层记录；另一位联合创始人 Peng Cong 曾于清华大学取得微电子学硕士（本科山东大学物理系、博士凯斯西储大学电子工程系），曾任 Medtronic 首席工程师并主导可感知脑深部刺激系统 Percept PC 及 Summit RC+S / Active PC+S 平台，随后在 Alphabet 旗下 Verily 领导植入式神经调控系统（含 Galvani Bioelectronics 相关项目）开发逾六年。
- 从读取映射到自适应预测调控：Chang 在《Decipher the Neural Code》与 a16z 联合叙事中区分了两类大脑模型——第一类将记录到的皮层信号实时映射为语音或行动意图（read），对应 Kaon 计划于 2027 年在取得 FDA 许可后率先启动临床的失语恢复无线接口（拟纳入 ALS、脑干中风等患者）；第二类则进一步预测脑回路在刺激或药物干预下的状态演变（predict & write），面向难治性抑郁、慢性疼痛与强迫症（OCD）的自适应个体化刺激，模拟 Waymo 依托 24/7 路测数据迭代自动驾驶模型的方式构建神经基础模型飞轮。

## UCSF 语音解码临床演进（2021–2026）与 250 ms 语言规划新靶点

UCSF Chang Lab 及加州大学伯克利分校（UC Berkeley）合作团队在五年内完成了从限制词表文本到流式自然语音、再到听觉皮层上游解码靶点的四次跨代验证（均以高密度皮层表面 ECoG 为采集底座）：

| 发表期刊与时间 | 研究队列与条件 | 解码速度与准确率实证 | 工程与神经科学突破 |
| :--- | :--- | :--- | :--- |
| NEJM（2021-07-15，BRAVO / NCT03698149） | 脑干中风伴完全失语（Anarthria）患者；48 次采集、22 小时记录、50 词限定词表 | 实时句解码中位 15.2 wpm，词错误率（WER）中位 25.6%；离线单词检测率 98%、分类准确率 47.1%，信号跨越 81 周保持稳定 | 首次证实语言模型对大脑信号消歧的决定性增益：剥离上下文语言模型后实时 WER 跃升至 60.5% |
| Nature（2023-08-23，参与者 Ann） | 中风后严重瘫痪失语者 Ann；此前依赖头部追踪打字仅约 14 wpm | 大词汇量（1,024 词以上）文本解码中位 78 wpm、WER 25%；两周以内训练即可达高准确率 | 从逐词分类转向亚词级语音单位解码，同步驱动伤前婚礼录音定制合成语音与面部表情数字分身（Avatar） |
| Nature Neuroscience（2025-03-31，Littlejohn 等） | 参与者 Ann；1,024 词通用句子集（1,024-word-General） | 80 ms 增量流式解码；语音合成中位延迟 1.67 s（99% CI [1.57, 1.81]），文本延迟 1.56 s；流式输出 46.5 wpm 显著快于延迟输出 24.8 wpm | 采用 RNN-T 流式换能器架构与 HuBERT 声学单元，离线实验验证无需外部 GO 提示即可连续隐式检测说话意图 |
| Science（2026-11-19，Silva / Chang 等） | 清醒手术颅内记录、皮层电刺激、病灶分析及两名失语患者解码验证 | 确认左侧颞上回后部（lpSTG）在开口前约 250 ms 激活并编码完整即将说出词汇表征 | 修正延续 150 年的韦尼克区仅司听觉理解教科书定论，为运动皮层受损患者提供不依赖初级声学或发音器官的新解码靶点 |

本工作台核查（文献口径与工程前提）：上述 2021–2025 年高准确率指标均基于外接有线高密度 ECoG 阵列与单中心极小样本（n=1 至 n=2）取得，且 2025 年流式研究仍依赖大样本无声发音对齐数据（外部报道提及超 2.3 万次尝试，原始补充材料待核）；Kaon 将其产品化为全植入无线设备时，必须在降低通道带宽损耗与压缩新用户校准训练量之间取得工程平衡。

## 技术路径、临床试验进度与竞品横向对比

对比 ClinicalTrials.gov 官方注册库（NCT03698149、NCT06429735、NCT07224256、NCT07357428）与各公司官网一手披露，2026 年 PitchBook 统计脑机植入赛道累计融资已超 \$1B，语音恢复领域已分化为三条工程路径：

| 公司 / 机构 | 电极与信号路径 | 临床研究编号与最新状态（ClinicalTrials.gov 核验） | 商业/工程定位与权衡 |
| :--- | :--- | :--- | :--- |
| Kaon | 硬膜下/皮层表面 ECoG，不穿透脑实质（全植入无线传输至本地计算端） | 拟于 2027 年向 FDA 申请启动首项临床；依托 UCSF BRAVO（NCT03698149，2018-11-09 启动，PMT/Blackrock 组合器械，预计 3 人）前期证据 | Chang 公开指出多年期表面电极取出后下方皮层完整，旨在降低手术创伤并扩大皮层覆盖；代价是单位电极空间分辨率低于皮层内微针 |
| Neuralink | N1 柔性微电极线由 R1 手术机器人穿刺植入大脑皮层组织 | PRIME（NCT06429735，2024-01-09 启动，预计 15 人，Active not recruiting）；VOICE（NCT07224256，2025-10-03 启动，预计 6 人，Recruiting，面向 ALS/中风失语） | 单神经元簇高信噪比与机器人自动化植入先发优势突出；长期面临微线穿刺胶质瘢痕反应及电极线回缩等生物相容性考验 |
| Paradromics | Connexus 皮层内高密度微电极阵列 + 胸部无线收发模块 | Connect-One（NCT07357428，2026-03-31 启动，预计 2 人，Recruiting；已于密歇根大学卫生中心完成首例人体植入并实现实时语音通信） | 主打极高数据吞吐率与皮层内直连；入组规模仍小，需验证长期穿刺阵列的慢性稳定性 |
| Merge Labs | 分子工程（如声学敏感气体囊泡）+ 深层超声波读写，避免向脑组织植入电极 | 2026-01-15 官方博客发布（Tyson Aflalo、Sam Altman、Mikhail Shapiro 等发起，OpenAI 参投），定位十年期前沿研究实验室 | 力图以非组织植入方式实现全脑高带宽覆盖；尚处分子与声学基础研发期，距离 FDA 临床安全验证周期远长于电生理路径 |

## 交叉核查、口径边界与临床商业化约束

- 本工作台核查（临床进度与定价口径边界）：UCSF 在 ClinicalTrials.gov 登记的 NCT03698149 主办方实为 Karunesh Ganguly（UCSF，2018-11-09 启动、2026-05-05 更新），采用 PMT 硬膜下电极与 Blackrock NeuroPort 组合设备；而 Neuralink VOICE（NCT07224256）与 Paradromics Connect-One（NCT07357428）均已进入实质患者招募与人体植入，Kaon 的无线专用器械则刚进入与 FDA 沟通 2027 年研究阶段，临床时间线晚于前两家约 1 至 2 年。采访中提及的 \$50,000–\$100,000 设备价格仅为早期商业估算，尚未绑定医保支付编码（CPT / DRG）或商业保险覆盖路径。
- 本工作台推断（产业趋势与伦理壁垒）：Kaon 真正试图建立的壁垒在于将 Chang 团队在临床清醒手术与长程研究积累的行为-神经配对标注，与 Peng Cong 在 Medtronic Percept 及 Verily 验证的慢性感知-刺激（sense-and-stimulate）低功耗硬件工程合流；同时，宾夕法尼亚大学医学伦理学者 Anna Wexler 提示的脑数据访问权归属与公司停运后的在体植入物长期维护责任，将成为 FDA 商业化审批与商保准入必须提前预设的治理条款。

---

## 原文摘录与一手信源存证

> 三年后，参与这项研究的 UCSF 神经外科主任 Eddie Chang，把无线版本变成了一家公司的首个产品方向。2026 年 12 月 9 日，他和医疗器械工程师 Peng Cong 创办的 Kaon 正式亮相，披露累计融资 2.65 亿美元，由 a16z 和 UC Investments 领投。参投者包括 Cerberus、Radical Ventures、Blue Owl Healthcare Opportunities，以及英特尔 CEO 陈立武。
> — 原文摘录，文字段落 1；证据 `digest-material-4eca98e4a15516116ec5463127d82155353a68575834ce2191aa648dfd101dc0-excerpt-1@2`

> 按学校公布的履历，Cong 在美敦力带过面向下一代植入设备的电子平台开发，参与过后来上市的脑深部刺激系统 Percept。那类设备不仅能施加治疗用的刺激，也具备记录脑信号的能力。 离开美敦力后，他在 Alphabet 旗下 Verily 从事植入式神经调控系统开发。
> — 原文摘录，文字段落 2；证据 `digest-material-4eca98e4a15516116ec5463127d82155353a68575834ce2191aa648dfd101dc0-excerpt-2@2`

一手材料：

- Kaon Official Site — Deciphering the Neural Code · Kaon · [原站](https://kaon.bio/) · [主体档案：Kaon](../entities/companies/Kaon.md) · [本地原件](../../../raw/77153002b9b02d84c3ffa189ec6e2155aa684f1bfeaec40e147a86e014fcac3d)
  材料版本 `digest-material-77153002b9b02d84c3ffa189ec6e2155aa684f1bfeaec40e147a86e014fcac3d@1`；获取方式 `http_full_text`。
  > Inside every brain, 86 billion neurons play in patterns — a symphony of electrical activity performed in 8 billion heads, yet understood by no one. — 原文提取
  > Kaon is the brain technology company deciphering the neural code — in service of human health and a future of firsts. — 原文提取
- Investing in Kaon · Andreessen Horowitz (a16z) · [原站](https://a16z.com/announcement/investing-in-kaon/) · [主体档案：a16z](../entities/funds/a16z.md) · [本地原件](../../../raw/9e1282befc0ea94b28c8157e05de678a74a2e2b149b428bb32f5aaa977f5ac7f)
  材料版本 `digest-material-9e1282befc0ea94b28c8157e05de678a74a2e2b149b428bb32f5aaa977f5ac7f@1`；获取方式 `http_full_text`。
  > To understand the human brain is to understand ourselves. — 原文提取
  > But the brain remains shrouded in mystery. It is notoriously difficult to study, in part because it is encased inside a bony fortress, and guarded by the ever-vigilant blood-brain barrier. — 原文提取
- Neuroprosthesis for Decoding Speech in a Paralyzed Person with Anarthria (NEJM 2021) · The New England Journal of Medicine · UCSF Chang Lab · [原站](https://pmc.ncbi.nlm.nih.gov/articles/PMC8972947/) · [主体档案：The New England Journal of Medicine](../entities/labs/The%20New%20England%20Journal%20of%20Medicine.md) / [主体档案：UCSF](../entities/labs/UCSF.md) · [本地原件](../../../raw/55858c2477489411f69212ee3eabe77d0431a1bfea70b5ca1fd76bcddb3094c4)
  材料版本 `digest-material-55858c2477489411f69212ee3eabe77d0431a1bfea70b5ca1fd76bcddb3094c4@1`；获取方式 `http_full_text`。
  > 1. N Engl J Med. 2021 Jul 15;385(3):217-227. doi: 10.1056/NEJMoa2027540. — 原文提取
  > Neuroprosthesis for Decoding Speech in a Paralyzed Person with Anarthria. — 原文提取
- A high-performance neuroprosthesis for speech decoding and avatar control (Nature 2023) · Nature · UCSF Chang Lab · [原站](https://www.nature.com/articles/s41586-023-06443-4) · [主体档案：Nature](../entities/companies/Nature.md) / [主体档案：UCSF](../entities/labs/UCSF.md) · [本地原件](../../../raw/10d58afa46fe63ea625352b9d80d836de31b3c7e071eb5962b32cca00bd4436e)
  材料版本 `digest-material-10d58afa46fe63ea625352b9d80d836de31b3c7e071eb5962b32cca00bd4436e@1`；获取方式 `http_full_text`。
  > Speech neuroprostheses have the potential to restore communication to people living with paralysis, but naturalistic speed and expressivity are elusive1. — 原文提取
  > : Multimodal speech decoding in a participant with vocal-tract paralysis. — 原文提取
- A streaming brain-to-voice neuroprosthesis to restore naturalistic communication (Nature Neuroscience 2025) · Nature Neuroscience · UCSF & UC Berkeley · [原站](https://www.nature.com/articles/s41593-025-01905-6) · [主体档案：Nature](../entities/companies/Nature.md) / [主体档案：UCSF](../entities/labs/UCSF.md) · [本地原件](../../../raw/dc23653b8a832c357c4085bec6e15c927e7ea4ef3b2ef00cb459831ad9044801)
  材料版本 `digest-material-dc23653b8a832c357c4085bec6e15c927e7ea4ef3b2ef00cb459831ad9044801@1`；获取方式 `http_full_text`。
  > Natural spoken communication happens instantaneously. Speech delays longer than a few seconds can disrupt the natural flow of conversation. — 原文提取
  > : Overview of a naturalistic streaming silent-speech neuroprosthesis. — 原文提取
- A neural code for generative speech production in human Wernicke's area (Science 2026) · Science · UCSF Chang Lab · [原站](https://pubmed.ncbi.nlm.nih.gov/43056455/) · [主体档案：Science](../entities/labs/Science.md) / [主体档案：UCSF](../entities/labs/UCSF.md) · [本地原件](../../../raw/a323ae219cbb00dfd1df41485d48428af14483f4df4c8350ae40fa869a19b11e)
  材料版本 `digest-material-a323ae219cbb00dfd1df41485d48428af14483f4df4c8350ae40fa869a19b11e@1`；获取方式 `http_full_text`。
  > 1. Science. 2026 Nov 19;394(6826):eaef8963. doi: 10.1126/science.aef8963. Epub 2026  Nov 19. — 原文提取
  > A neural code for generative speech production in human Wernicke's area. — 原文提取
- ClinicalTrials.gov NCT03698149 — ECoG BMI for Motor and Speech Control (BRAVO) · ClinicalTrials.gov · UCSF · [原站](https://clinicaltrials.gov/study/NCT03698149) · [主体档案：UCSF](../entities/labs/UCSF.md) · [本地原件](../../../raw/62ae681a29c5fc9d1a478ed0afb7e0fe1d1f4cadb926b1ecffda4726744af384)
  材料版本 `digest-material-62ae681a29c5fc9d1a478ed0afb7e0fe1d1f4cadb926b1ecffda4726744af384@1`；获取方式 `http_full_text`。
  > NCT Number,Study Title,Study URL,Acronym,Study Status,Brief Summary,Study Results,Conditions,Interventions,Primary Outcome Measures,Secondary Outcome Measures,Other Outcome — 原文提取
  > by neurological disorders.,NO,ALS|SCI - Spinal Cord Injury|Stroke|Multiple Sclerosis|Muscular Dystrophies,DEVICE: PMT/Blackrock Combination Device,"Incidence of Treatment-Emergent Adverse Events \[Safety and Tolerability\], The — 原文提取
- Clinical Trials (PRIME & VOICE) — Neuralink · Neuralink · [原站](https://neuralink.com/trials/) · [主体档案：Neuralink](../entities/companies/Neuralink.md) · [本地原件](../../../raw/7abbdfd6727b98d40c87ae660a4e590c2cfc610a3a9b65727bf3152179b78d08)
  材料版本 `digest-material-7abbdfd6727b98d40c87ae660a4e590c2cfc610a3a9b65727bf3152179b78d08@1`；获取方式 `http_full_text`。
  > Advance investigational brain-computer interfaces through rigorous, evidence-based research, with the aim of increasing independence and broadening access to this technology. — 原文提取
  > Through Neuralink, I found work. Just writing that sentence almost brought me to tears. — 原文提取
- ClinicalTrials.gov NCT07224256 — Neuralink VOICE Early Feasibility Study · ClinicalTrials.gov · Neuralink · [原站](https://clinicaltrials.gov/study/NCT07224256) · [主体档案：Neuralink](../entities/companies/Neuralink.md) · [本地原件](../../../raw/d2f6de67e6aba5a6f454771c09532cdd18bbd565ffd545a7cf300e64020ba9cc)
  材料版本 `digest-material-d2f6de67e6aba5a6f454771c09532cdd18bbd565ffd545a7cf300e64020ba9cc@1`；获取方式 `http_full_text`。
  > NCT Number,Study Title,Study URL,Acronym,Study Status,Brief Summary,Study Results,Conditions,Interventions,Primary Outcome Measures,Secondary Outcome Measures,Other Outcome — 原文提取
  > conditions of the central speech pathways who have impaired upper limb function. The N1 Implant is a skull-mounted, wireless, rechargeable implant connected to electrode threads that are implanted in the brain by the R1 Robot, a — 原文提取
- Connexus BCI & Connect-One Clinical Study — Paradromics · Paradromics · [原站](https://paradromics.com/) · [主体档案：Paradromics](../entities/companies/Paradromics.md) · [本地原件](../../../raw/53d608411b9753b97da986ef6f45d2e5d550389ded6e5c891fe9dc424e9371d7)
  材料版本 `digest-material-53d608411b9753b97da986ef6f45d2e5d550389ded6e5c891fe9dc424e9371d7@1`；获取方式 `http_full_text`。
  > Paradromics sees a future where human intent defines our interaction with technology, extending human intelligence through AI and advanced computing. — 原文提取
  > We are building a high-performance, high-data-rate BCI platform that restores lost capabilities today while advancing human possibility tomorrow. — 原文提取
- ClinicalTrials.gov NCT07357428 — Paradromics Connect-One Early Feasibility Study · ClinicalTrials.gov · Paradromics · [原站](https://clinicaltrials.gov/study/NCT07357428) · [主体档案：Paradromics](../entities/companies/Paradromics.md) · [本地原件](../../../raw/baa17d8a7d931dbf9b0ff142b613e9c7a71968508e9dc245dfdbe04b1fe5b58c)
  材料版本 `digest-material-baa17d8a7d931dbf9b0ff142b613e9c7a71968508e9dc245dfdbe04b1fe5b58c@1`；获取方式 `http_full_text`。
  > NCT07357428,Connect-One: Early Feasibility Study of Connexus® Brain-Computer Interface (BCI),https://clinicaltrials.gov/study/NCT07357428,CONNECT-ONE,RECRUITING,The Connect-One Study is an early feasibility study to obtain preliminary device safety information for the Connexus Brain-Computer Interface (BCI). — 原文提取
- Introducing Merge Labs · Merge Labs · [原站](https://merge.io/blog) · [主体档案：Merge Labs](../entities/companies/Merge%20Labs.md) · [本地原件](../../../raw/61c03009180c1572068a114d7c1608dc188a0fc79103af586a0a58c4a3fced0d)
  材料版本 `digest-material-61c03009180c1572068a114d7c1608dc188a0fc79103af586a0a58c4a3fced0d@1`；获取方式 `http_full_text`。
  > Meet Merge Labs – a research lab with the long-term mission of bridging biological and artificial intelligence to maximize human ability, agency, and experience. — 原文提取
  > We’re pursuing this goal by developing fundamentally new approaches to brain-computer interfaces that interact with the brain at high bandwidth, integrate with advanced AI, and are ultimately safe and accessible for anyone to use. — 原文提取

归属与范围：已穿透并归档 12 份直接一手来源：(1) Kaon 官网（kaon.bio）与领投方 a16z 官方公告（2026-12-09，确认 \$265M 累计融资及 a16z / UC Investments 领投、Cerberus / Radical Ventures / Blue Owl / 陈立武参投）；(2) UCSF Chang Lab 四篇里程碑临床与神经科学论文官方档案（NEJM 2021 PMC8972947、Nature 2023 s41586-023-06443-4、Nature Neuroscience 2025 s41593-025-01905-6、Science 2026 PMID 43056455）；(3) ClinicalTrials.gov 官方临床试验注册（UCSF BRAVO NCT03698149、Neuralink VOICE NCT07224256、Paradromics Connect-One NCT07357428）及 Neuralink、Paradromics、Merge Labs 官网一手信息。Eddie Chang Substack 创始长文与 BusinessWire 新闻稿因反爬/超时暂列 unavailable 缺口。

来源缺口：

- `unavailable`：Eddie Chang 创始长文（Decipher the Neural Code）与 UCSF Peng Cong 履历页返回 HTTP 403，BusinessWire 新闻稿读取超时，The Information 报道受付费墙阻断；相关融资明细与履历已交叉核验至 a16z 官网公告及公开检索结果，长文原话细节仍待补全。 [线索](https://eddiechangmd.substack.com/p/decipher-the-neural-code)
- `not_disclosed`：Kaon 尚未披露首款无线皮层表面设备的具体电极通道数、采样频率、芯片/封装规格与 2027 年 FDA 临床拟入组规模；采访中提及的 \$50,000–\$100,000 仅为早期估算，非正式商业定价或医保报销方案。 [线索](https://kaon.bio/)
- `pending_verification`：2025 年 Nature Neuroscience 流式研究中累计无声发音尝试次数（外部报道称超 2.3 万次）及 Kaon 降低新用户校准训练量的跨患者泛化指标，尚待完整补充材料或后续临床论文核验。 [线索](https://www.nature.com/articles/s41593-025-01905-6)

[返回赛道总览](../赛道总览.md#digest-4eca98e4a1551611) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
