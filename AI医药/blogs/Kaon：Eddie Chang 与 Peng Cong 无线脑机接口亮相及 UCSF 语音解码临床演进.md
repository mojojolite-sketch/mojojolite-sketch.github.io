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
- 观点：==Kaon 以皮层表面 ECoG 无线化与长程数据飞轮切入，2027 年先攻失语沟通，再向抑郁与疼痛神经调控延伸==。
- 定义：Kaon 为 Eddie Chang 与 Peng Cong 创立的全植入无线脑机接口（BCI，将大脑神经信号与外部设备直连以实现读取或刺激调控的技术）公司（累计融资 \$265M），电极贴附皮层表面，通道数未披露。
- 背景与归属：据 Kaon、a16z 与 UCSF 论文；利益披露：a16z 与 UC Investments 联合领投，Chang 为 UCSF 神经外科主任。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_4eca98e4_fig1.webp)
![触发稿配图](assets/auto_web_4eca98e4_fig2.webp)
![触发稿配图](assets/auto_web_4eca98e4_fig3.webp)
<!-- primary-visual-gallery:end -->

## 靶点路径与标准疗法（SoC）基线
严重脑干中风与肌萎缩侧索硬化症（ALS）常导致患者丧失发声与肢体运动能力。在现行标准疗法（SoC）基线下，重度瘫痪失语患者依赖头部追踪打字等传统辅助沟通手段，输出速率仅约 14 wpm（每分钟词数），远低于正常口语交流节奏；针对这一临床缺口，2026-12-09 结束隐身并披露累计融资 \$265M 的 Kaon 选择了硬膜下皮层表面电极通路。该轮融资由 a16z（Bio + Health 团队主导）与 UC Investments（CIO Jagdeep Singh Bachher 背书）联合领投，Cerberus、Radical Ventures、Blue Owl 及英特尔 CEO 陈立武等参投。

在解剖靶点与硬件通路上，Kaon 将柔性微电极阵列贴附于大脑硬膜下皮层表面，优先覆盖语言运动皮层及上游语言规划靶点左侧颞上回后部（lpSTG），绕开微针穿刺脑实质的手术创伤。为便于跨学科阅读，关键神经工程与临床评价术语界定如下：
- ECoG（皮层表面脑电图）：将柔性微电极阵列贴附在大脑硬膜下皮层表面以记录群体神经电活动的技术，无需穿透脑实质组织，从而降低手术创伤并扩大语言皮层覆盖范围。
- WER（词错误率）：语音或文本解码输出与目标原句之间替换、删除、插入错误总占比的关键评测指标，数值越低代表解码准确率越高。
- RNN-T（循环神经网络流式换能器）：一种支持增量输入的序列建模架构，可在说话过程尚未结束时同步输出解码结果，用于压缩端到端语音合成延迟。
- HuBERT（隐单元双向编码语音表征模型）：自监督语音声学模型，可将连续语音信号映射为离散声学单元，供神经解码器直接驱动波形合成。
- lpSTG（左侧颞上回后部）：位于左半球听觉与语言联合皮层区域的解剖靶点，传统上被归类为负责听觉理解的韦尼克区关键组成部分。
- CPT/DRG（医保诊疗与分组编码）：美国医疗保险体系中用于界定外科手术操作的 CPT 编码与按疾病诊断相关分组支付的 DRG 编码，决定高值植入器械进入医院采购与商业放量的支付闭环。

创始班底由临床神经外科与商业植入器械双拼图构成：Eddie Chang 为 UCSF 神经外科主任及两院院士，15 年累计完成逾千例清醒开颅高密度皮层记录；Peng Cong 曾任 Medtronic 首席工程师，主导 Percept PC 与 Summit RC+S 商业植入系统，并在 Verily 领导植入式神经调控研发逾六年。基于这一组合，Kaon 规划了双阶段神经模型路线：第一阶段聚焦信号读取（read），将皮层电活动实时映射为语音或动作意图，计划 2027 年获 FDA 临床许可后率先开展 ALS 与脑干中风失语临床试验；第二阶段转向预测与闭环调控（predict & write），预测脑回路异常状态并实施电刺激干预，面向难治性抑郁、慢性疼痛与强迫症（OCD），借助患者全天候佩戴产生的长程配对数据持续迭代神经基础模型。

## UCSF 语音解码临床演进（2021–2026）与研究设计实证
Kaon 的底层科学背书源自 UCSF Chang Lab 及加州大学伯克利分校合作团队在五年内完成的四次跨代人体研究。四项研究均以高密度皮层表面 ECoG 为采集底座，研究设计从受限词表逐步演进至大词汇量多模态合成、低延迟流式解码与上游语言规划新靶点发现：

- 传统头部追踪打字速率仅约 14 wpm 且延迟整句合成受限 → 硬膜下高密度 ECoG 结合亚词级解码与 RNN-T 流式换能器 → ==大词汇量文本解码达中位 78 wpm（WER 25%），80 ms 增量流式语音合成中位延迟压至 1.67 s==

| 发表期刊与时间 | 研究队列与条件 | 解码速度与准确率实证 | 工程与神经科学突破 |
| :--- | :--- | :--- | :--- |
| NEJM（2021-07-15，BRAVO / NCT03698149） | 脑干中风伴完全失语患者；48 次采集、22 小时记录、50 词限定词表 | 实时句解码中位 15.2 wpm，WER 中位 25.6%；信号跨越 81 周保持稳定 | 首次证实语言模型消歧增益：剥离上下文语言模型后实时 WER 跃升至 60.5% |
| Nature（2023-08-23，参与者 Ann） | 中风后严重瘫痪失语者 Ann；此前头部追踪打字仅约 14 wpm | 大词汇量（1,024 词以上）文本解码中位 78 wpm、WER 25%；两周内达高准确率 | 转向亚词级语音单位解码，同步驱动伤前婚礼录音定制合成语音与面部数字分身 |
| Nature Neuroscience（2025-03-31，Littlejohn 等） | 参与者 Ann；1,024 词通用句子集 | 80 ms 增量流式解码；语音合成中位延迟 1.67 s，流式输出 46.5 wpm 快于延迟输出 24.8 wpm | 采用 RNN-T 流式换能器与 HuBERT 声学单元，离线验证无需 GO 提示连续检测说话意图 |
| Science（2026-11-19，Silva / Chang 等） | 清醒手术颅内记录、皮层电刺激、病灶分析及两名失语患者解码 | 确认左侧颞上回后部（lpSTG）在开口前约 250 ms 激活并编码即将说出完整词汇表征 | 修正韦尼克区仅司听觉理解定论，为运动皮层受损患者提供上游语言解码新靶点 |

在研究设计细节上，Nature 2023 针对参与者 Ann 的多模态三路并行输出框架具有里程碑意义：系统改以亚词级语音单位替代整词分类，在不足两周的训练周期内即达成高准确率，并同步输出三种交互模态——第一路为中位 78 wpm、WER 25% 的大词汇量（1,024 词以上）实时文本解码；第二路为基于 Ann 伤前婚礼录音个性化定制的合成语音，恢复其本人音色特征；第三路为同步驱动的虚拟面部数字分身，可随解码语音实时呈现口型开合与面部表情动作。随后 Nature Neuroscience 2025 引入 RNN-T 流式换能器与 HuBERT 声学单元，将解码粒度细化至 80 ms 增量窗口，语音合成中位延迟压至 1.67 s，使流式输出速率（46.5 wpm）明显快于传统整句延迟输出（24.8 wpm）。Science 2026 则通过清醒手术颅内记录、皮层电刺激、病灶分析及两名失语患者实测，证实 lpSTG 在发声前约 250 ms 即激活并编码完整词汇表征，为运动皮层严重受损的患者开辟了上游解码靶点。

## 临床向商业转化的工程与监管边界
尽管学术端证据链扎实，上述 2021–2025 年高准确率指标均采集自外接有线高密度 ECoG 阵列与单中心极小样本（n=1 至 n=2）。将实验室原型转化为可商业化推广的全植入无线医疗器械，仍需跨越三道转化与监管工程关卡：
- 有线转全植入无线化的系统权衡：去除经皮有线连接后，全植入设备须在体内狭小空间内同时平衡无线数据吞吐带宽、低功耗电池续航与局部散热上限；Kaon 尚未披露最终无线通道数，无线压缩带来的带宽损耗与信号保真度仍待人体实测验证。
- 从 n=1–2 走向多中心关键临床试验：实验室队列集中于单中心极小样本，进入 FDA 多中心关键临床试验（pivotal trial）后，设备须面对不同病因、皮层解剖差异与跨医院手术团队的一致性挑战，并压低新用户的个体化校准训练成本。
- 外科手术准入与医保支付闭环：开颅贴附硬膜下阵列仍属神经外科侵入性手术，商业放量高度依赖医保报销路径建立。公开访谈提及的 \$50,000–\$100,000 单套定价尚属早期估算，距离绑定美国医保 CPT/DRG 编码与商业保险覆盖仍有较长审批周期。

- 外接有线阵列与单中心极小样本（n=1–2）向全植入无线器械转化 → 须同步跨越无线带宽散热权衡与 FDA 多中心临床审评 → ==Kaon 无线器械拟 2027 年启临床，较 Neuralink 与 Paradromics 晚约 1 至 2 年==

## 技术路径、临床试验进度与竞品横向对比
对比 ClinicalTrials.gov 官方注册库（NCT03698149、NCT06429735、NCT07224256、NCT07357428）与各公司官网一手披露，2026 年 PitchBook 统计脑机植入赛道累计融资已超 \$1B，语音恢复分化为三条技术路径：

| 公司 / 机构 | 电极与信号路径 | 临床研究编号与最新状态（ClinicalTrials.gov 核验） | 商业/工程定位与权衡 |
| :--- | :--- | :--- | :--- |
| Kaon | 硬膜下/皮层表面 ECoG，不穿透脑实质（全植入无线传输） | 拟 2027 年申请 FDA 首项临床；依托 UCSF BRAVO（NCT03698149，PMT/Blackrock 组合器械，预计 3 人）前期证据 | 降低手术创伤并扩大皮层覆盖，代价是单位电极空间分辨率低于皮层内微针 |
| Neuralink | N1 柔性微电极线由 R1 机器人穿刺植入皮层组织 | PRIME（NCT06429735，预计 15 人，Active not recruiting）；VOICE（NCT07224256，预计 6 人，Recruiting） | 单神经元簇高信噪比与自动化植入先发优势突出；长期面临胶质瘢痕与电极线回缩考验 |
| Paradromics | Connexus 皮层内高密度微电极阵列 + 胸部无线收发模块 | Connect-One（NCT07357428，2026-03-31 启动，预计 2 人，Recruiting；已完成首例人体植入与实时语音通信） | 主打高数据吞吐率与皮层内直连；入组规模仍小，需验证穿刺阵列慢性稳定性 |
| Merge Labs | 分子工程 + 深层超声波读写，避免植入电极 | 2026-01-15 发布（Sam Altman、Mikhail Shapiro 等发起，OpenAI 参投），定位十年期前沿实验室 | 力图非植入实现全脑高带宽；仍处基础研发期，距 FDA 临床验证周期远长于电生理路径 |

## 交叉核查与口径边界
- 本工作台核查：NCT03698149 主办方实为 UCSF 的 Karunesh Ganguly（PMT/Blackrock 器械）；Neuralink VOICE 与 Paradromics Connect-One 已入组植入，Kaon 无线器械拟 2027 年启临床，晚约 1 至 2 年；\$50,000–\$100,000 定价属早期估算，未绑定 CPT/DRG 编码。
- 本工作台推断（治理壁垒）：Kaon 优势在于临床配对数据与低功耗感知-刺激硬件合流，但脑数据归属及公司停运后在体植入物维护责任，仍是 FDA 与商保准入的必答题。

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
  > 1. Science. 2026 Nov 19;394(6826):eaef8963. doi: 10.1126/science.aef8963. Epub 2026 Nov 19. — 原文提取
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
