---
title: "Robotics Startup MicroAGI Eyes $1.1B Valuation（MicroAGI 估值冲向 11 亿美元）"
type: blog_digest
sector: "具身智能"
source: "microagi"
published_at: "2026-12-09"
raw_sha256: "70b0e860f356fa472f92064a11af3c04bb487da39ec3b211e4f5cdfe80b6ad25"
material_version: "digest-material-70b0e860f356fa472f92064a11af3c04bb487da39ec3b211e4f5cdfe80b6ad25@1"
origin_url: "https://www.microagi.ai/articles/introducing-atlas"
trigger_source: "Robot Frontline"
trigger_url: "https://mp.weixin.qq.com/s/rhpWSWi4qY_0IskVV7F71Q"
trigger_title: "成立不到两年，年化收入突破1亿美元，这家德国机器人初创公司估值冲向11亿美元"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "工业落地与商业模式"
topic_confidence: 0.7599
doc_kind: "news"
research_lens: "company_deal"
origin_domain: "other"
stack_claims: [{"layer_id": "data_acquisition", "pattern_id": "human_egocentric_video", "system": "Shift第一视角人工作业数采网络", "entity": "MicroAGI", "mechanism": "通过自研头戴或胸挂RGB相机与力传感触觉手套，在不中断产线及无遥操作条件下采集真实工作第一视角视频与力反馈轨迹", "metric_or_tradeoff": "官网称自有数据引擎超10万小时；部分消费级数据独家授权AI实验室，工业产线harness data归客户专属且绝不转售", "source_url": "https://www.microagi.ai/articles/introducing-atlas"}, {"layer_id": "sim_verification", "pattern_id": "sim2real_domain_rand", "system": "microSLAM单目重建与故障仿真环", "entity": "MicroAGI", "mechanism": "利用动态物体感知与强回环闭合将单目RGB视频重建为交互式3D RL环境，并在慕尼黑工坊重构工位刻意仿真故障边界", "metric_or_tradeoff": "无需双目或IMU即在LaMAria单目榜排第1，但10月修正评测漏洞后撤回超越多传感器Aria的宣称", "source_url": "https://www.microagi.ai/articles/microslam"}, {"layer_id": "training_infra_deploy", "pattern_id": "pb_video_data_pipeline", "system": "两跳PB级多云轨迹分发管线", "entity": "MicroAGI", "mechanism": "Hop 1写入Hugging Face Buckets基于Xet内容寻址去重暂存，Hop 2通过Cloudflare Workers与Queues无出口费并行推送至客户云桶", "metric_or_tradeoff": "122 TB在3.1小时完成暂存，端到端吞吐约40 TB/小时（Hop 2达59 TB/小时），Workers成本约500美元/PB", "source_url": "https://www.microagi.ai/articles/delivery-platform"}, {"layer_id": "training_infra_deploy", "pattern_id": "raas_industrial_cell", "system": "Atlas跨本体工业后训练与RaaS部署平台", "entity": "MicroAGI", "mechanism": "先现场评估可行性，再基于自有资产采购宇树、优必选等第三方硬件在本地微调，叠加运行时力与速度安全护栏后按效果租赁", "metric_or_tradeoff": "避免客户承担硬件CapEx与单一模型锁定；但主要面向百亿欧元级大客户推进，首批全自主工业部署排至2027年Q1", "source_url": "https://www.microagi.ai/articles/introducing-atlas"}]
---

<a id="digest-70b0e860f356fa47"></a>
# Robotics Startup MicroAGI Eyes \$1.1B Valuation（MicroAGI 估值冲向 11 亿美元）

2026-12-09 · microagi · 有来源缺口

[本地原件归档](../../../raw/70b0e860f356fa472f92064a11af3c04bb487da39ec3b211e4f5cdfe80b6ad25) · 固定材料版本 `digest-material-70b0e860f356fa472f92064a11af3c04bb487da39ec3b211e4f5cdfe80b6ad25@1` · [一手原站](https://www.microagi.ai/articles/introducing-atlas) · [触发线索（Robot Frontline）](https://mp.weixin.qq.com/s/rhpWSWi4qY_0IskVV7F71Q)

## 观点
- ==观点==：MicroAGI以“非遥操数采+硬件中立部署”冲刺11亿美元投前估值，但==1亿美元年化运行率未经独立审计且首批自主部署排至2027年Q1==。
- ==定义==：德国具身智能公司，用Shift采集第一视角人工作业视频变现，并用Atlas面向工厂微调、仿真及租赁第三方机器人。
- 背景与归属：MicroAGI、Telekom/T-Systems公告及Semafor、Dealroom报道（BI与TNW受阻），含利益披露。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_70b0e860_fig1.webp)
<!-- primary-visual-gallery:end -->

## 融资节奏与F1背景团队的工程定位

当地时间2026年12月9日，据Dealroom汇总及Business Insider披露（BI全文受付费墙限制待补原件），慕尼黑机器人部署与数据初创公司MicroAGI正洽谈新一轮融资，拟筹集超过1亿美元，投前估值超过11亿美元，但本轮尚未交割、条款仍存变数，MicroAGI未对置评请求作出回应。本轮融资紧邻其2027年第一季度向欧洲制造业客户启动首批全自主商业部署的时间窗口。

距此次洽谈不足五个月前，MicroAGI刚于2026年7月16日完成5500万美元种子轮融资（德国初创企业史上最大规模种子轮之一），由Hummingbird Ventures（Firat Ileri）领投，Northzone、LocalGlobe、Village Global与Redalpine参投。公司成立于2025年9月，总部位于德国慕尼黑，在瑞士苏黎世设有研究总部，并在伦敦、纽约、帕洛阿尔托和伊斯坦布尔设有办公室。创始及研发核心兼具F1工程与AI背景，包括CEO Bercan Kilic（曾任Red Bull Racing空气动力学工程师，参与RB20与RB21赛车及机器学习流体仿真）、COO Yoan Iliev（前梅赛德斯-AMG Petronas F1车队工程师）、CTO Nico Nussbaum（RWTH亚琛工程师）、Anton Poletaev（前图灵研究所研究员）与Artjem Weissbeck；2026年9月29日公司聘请Animesh Garg出任首席研究官并收购其团队孵化企业Usable Robots。

MicroAGI将市场切入点定位于“实验室演示到工厂产线”的工程落地断层。公司指出，2024年中国安装工业机器人29.5万台，而全欧仅安装8.5万台；同时德国联邦统计局预测到2036年德国约1290万劳动力（近30%经济活跃人口）将达退休年龄。基于实地调研，MicroAGI认为==当前全球在真实产线上由学习模型而非手写脚本驱动的机器人数仅在数百台量级，单一最大部署约12台==，症结集中在演示之后的长尾边缘工况与持续运行可靠性。因此，公司专注于数据采集、后训练与现场部署层（独立于机器人本体制造与通用基础模型从零预训练），主要面向年营收超过100亿欧元的欧洲大型制造与物流企业。

## Shift与Atlas：从人类视频到工厂部署的双层架构

### Shift：无遥操的第一视角数据网络

Shift承担人类操作视频与传感轨迹采集，不要求工人遥操作机器人，也不中断日常作业。2026年5月起Shift在纽约推出免费家庭清洁、在旧金山推出免费私人厨师活动并向采集员付费，录制人员佩戴自研采集硬件（从腰部支架、多摄头显、相机眼镜迭代至==可记录力反馈的触觉手套==）采集真实物理动作。据Semafor 2026年7月报道，MicroAGI已将部分Shift采集数据独家授权予前沿AI实验室，同时把相关训练积累反哺至自有工厂机器人“大脑”研发；而在面向工业客户的工作流中，MicroAGI在11月官方公告中明确，客户产线录制数据完全归客户所有、仅用于该客户自身部署且绝不对外出售。

### Atlas：跨本体后训练、安全封装与RaaS交付

Atlas面向工业客户打通数据、模型微调与现场交付流程，采用硬件与模型中立路线以规避单一供应商锁定（Semafor披露其采购适配包括中国厂商宇树科技Unitree、优必选UBTECH在内的机器人硬件）。其交付分为三阶段：
- 现场评估（Scoping study）：工程师进驻产线实测真实作业流程与边缘异常，出具技术可行性、供应商硬件成本及商业测算，直接筛除现阶段不可行工位。
- 工坊重构与自担硬件CapEx：在不干扰客户产线的前提下让工人佩戴相机录制数周正常作业（公司称该产线衍生训练数据为harness data，已于2026年11月初实现零分钟遥操完成抓箱搬运技能训练），随后在慕尼黑工坊按一比一重构工位；MicroAGI自购硬件并计入自有资产负债表（客户不承担硬件风险），专门针对故障恢复与边缘情形训练微调模型。
- 安全护栏与按效租赁：真机上线前先经长时间故障仿真，上线时在模型外围部署监控层，检测策略漂移并设置力、速度与运动范围硬上限，以按效果租赁方式交付，仅在机器人稳定干活时收费。

### microSLAM、PB级数据管线与主权算力底座

在底层技术栈上，苏黎世研发团队联合ETH Zurich计算机视觉与几何实验室于2026年9月10日发布microSLAM，通过动态物体感知与强回环闭合，将无双目、无IMU的普通单目RGB第一视角视频直接重建为交互式3D强化学习环境。在数据分发端，MicroAGI于10月23日披露了两跳PB级多云管道：Hop 1将录像写入基于Xet内容寻址分块去重技术的Hugging Face Buckets（实测239 GB含18788个文件的增量重传仅产生2.6 MB网络流量，122 TB在3.1小时内完成暂存，仅约五分之一字节实际跨网传输）；Hop 2由Cloudflare Workers与Queues无出口费并行扇出至客户自选云存储桶（单文件超100 MB自动分片、100个分片队列并发最高达2.5万在途传输，Hop 2速率达59 TB/小时，端到端约40 TB/小时，传输百万文件超1 PB的Workers计算成本约500美元）。

在算力协同上，MicroAGI于7月22日与Google Cloud及NVIDIA达成合作，在A4X Max实例（NVIDIA GB300 NVL72机架级系统）与G4虚拟机（RTX PRO 6000 Blackwell GPU）上结合Gemini Enterprise Agent Platform运行多模态处理与工厂微调，主要使用荷兰数据中心满足欧洲客户数据主权；双方工程优化使单位能耗产出翻倍。11月16日至18日，MicroAGI进一步与德国电信（Deutsche Telekom）及旗下T-Systems签约，依托慕尼黑Industrial AI Cloud（2026年2月投运、近1万张GPU规模的主权算力工厂）在仿真中训练工业机器人技能，确保德国制造工艺与生产数据留存本地并受客户控制。

## 交叉核查与口径边界

- ==1亿美元ARR的会计口径与待审计缺口==：`本工作台核查`显示，CEO Bercan Kilic于2026年10月宣称“Shift上线六个月后公司年化收入运行率达1亿美元”，该指标为自报年化运行率（未经独立审计），且公司未披露Shift前沿实验室授权合同与Atlas工业部署各自占比。按T-Systems与MicroAGI 11月公告，公司当时仍处于联合年营收超100亿欧元制造业客户推进试点阶段，未来六个月陆续上机，首批全自主工业部署排定于2027年第一季度。
- ==付费墙与反爬阻断原件边界==：`本工作台核查`确认，Business Insider（2026-12-09 Rya Jetha独家报道）受付费墙阻断、The Next Web（2026-07-16种子轮专访）受Cloudflare访问限制（403），涉及BI全文未公开细节与TNW原文中的具体采集员国别分布、试点客户数等一手原始语境仍待用户后续补齐原件，本文主线仅采信MicroAGI官网、Deutsche Telekom/T-Systems新闻稿、Semafor与Dealroom可直达核验的一手及公开记录。
- ==评测榜更正与同名实体消歧==：`本工作台核查`确认，据microSLAM官网2026年10月2日更新，因发现LaMAria基准控制点对齐评分漏洞并协助修复，MicroAGI已撤回“在长序列与移动平台超越多传感器Aria SLAM”的初始宣称，修正后维持纯单目RGB类别第1位。另本文所述Atlas为MicroAGI工业机器人部署平台，与World Labs旗下同名平台及猎头机构Atlas Venture Partners分属不同实体。

| 维度 | Shift（人类操作数据网络） | Atlas（工业部署平台） |
| --- | --- | --- |
| 核心角色 | 非遥操采集第一视角家居与工作视频及传感器轨迹 | 现场评估、微调模型、安全封装与按效租赁部署 |
| 收入与数据归属 | Semafor披露部分数据独家授权予前沿AI实验室 | 产线衍生harness data归客户专属，绝不对外出售 |
| 基础设施与硬件 | 头戴/胸挂RGB相机、触觉手套、HF+CF两跳分发 | 自购宇树/优必选等硬件，Google Cloud与T-Systems主权算力 |
| 已核查进展与约束 | 官网称自建数据引擎超10万小时，覆盖家居农场工厂 | 主要服务百亿欧元级客户；首批全自主商用排至2027年Q1 |

---

## 原文摘录与一手信源存证

> 今年7月，MicroAGI完成5500万美元种子轮融资，由Hummingbird Ventures领投，Northzone、LocalGlobe、Village Global和Redalpine等机构参与。按照公司当时披露的信息，这是德国初创企业历史上规模最大的种子轮融资之一。
> — 原文摘录，文字段落 1；证据 `digest-material-70b0e860f356fa472f92064a11af3c04bb487da39ec3b211e4f5cdfe80b6ad25-excerpt-1@2`

> 2026年10月，MicroAGI CEO Bercan Kilic表示，Shift上线约六个月后，公司已经达到超过1亿美元的年化收入运行率。
> — 原文摘录，文字段落 2；证据 `digest-material-70b0e860f356fa472f92064a11af3c04bb487da39ec3b211e4f5cdfe80b6ad25-excerpt-2@2`

一手材料：

- Introducing Atlas · microagi · [原站](https://www.microagi.ai/articles/introducing-atlas) · [主体档案：microagi](../entities/companies/microagi.md) · [本地原件](../../../raw/b4f0793c98044f1acb6a1fa24f9325363c17d5c0657fb1b916f1cfe33c7dd0b8)
  材料版本 `digest-material-b4f0793c98044f1acb6a1fa24f9325363c17d5c0657fb1b916f1cfe33c7dd0b8@1`；获取方式 `chromium_full_text`。
  > The number of robots doing real work in production today, the ones run by learned models rather than handwritten scripts, is somewhere in the low hundreds. Worldwide. — 原文提取
  > We know because we went looking. We've spent months on factory floors, including a long stretch in China. The demos are real and getting better every month. The factories are still mostly empty. — 原文提取
- microagi partners with Google Cloud and NVIDIA to train Europe’s robots · microagi · [原站](https://www.microagi.ai/articles/google-cloud-nvidia) · [主体档案：microagi](../entities/companies/microagi.md) · [本地原件](../../../raw/21757df9f5f6ca09d9d694e93c4f7534fa7b4dac4a85ecc26bd3b3fb7537cfd6)
  材料版本 `digest-material-21757df9f5f6ca09d9d694e93c4f7534fa7b4dac4a85ecc26bd3b3fb7537cfd6@1`；获取方式 `chromium_full_text`。
  > MUNICH, July 22, 2026. One week after announcing the largest seed round in German history, microagi is formalising a compute partnership with Google Cloud and NVIDIA. — 原文提取
  > Language models had the internet to learn from. There is no internet for robotics. The data robots learn from has to be captured in the physical world, inside live production, and turned into models through training. — 原文提取
- microSLAM: Turning plain monocular RGB videos into interactive RL environments · microagi · [原站](https://www.microagi.ai/articles/microslam) · [主体档案：microagi](../entities/companies/microagi.md) · [本地原件](../../../raw/d7b7b6cac02ecb292c41d94d5161ea6df76b2a0e93e6541e36b64a8a22f154c6)
  材料版本 `digest-material-d7b7b6cac02ecb292c41d94d5161ea6df76b2a0e93e6541e36b64a8a22f154c6@1`；获取方式 `chromium_full_text`。
  > Updated October 2, 2026: a note on the LaMAria benchmark. — 原文提取
  > The goal of microagi is to deploy billions of robots worldwide. — 原文提取
- A petabyte a day, into anyone’s cloud · microagi · [原站](https://www.microagi.ai/articles/delivery-platform) · [主体档案：microagi](../entities/companies/microagi.md) · [本地原件](../../../raw/6624623ddf1b2fe0e2a3d5a0c4441b48169dce06261270b05b4f97984162cb03)
  材料版本 `digest-material-6624623ddf1b2fe0e2a3d5a0c4441b48169dce06261270b05b4f97984162cb03@1`；获取方式 `chromium_full_text`。
  > A robot learns to fold laundry by watching people fold laundry. Thousands of hours of it, from many angles, with depth and pose for every frame. — 原文提取
  > Our customers are training those models now. As they scale, a data delivery stops being a folder of files. — 原文提取
- microagi and Deutsche Telekom to train robot skills on the Industrial AI Cloud in Munich · microagi · [原站](https://www.microagi.ai/articles/deutsche-telekom-industrial-ai-cloud) · [主体档案：microagi](../entities/companies/microagi.md) · [本地原件](../../../raw/110c78c4def2ef4b6e1bab95a78e751e29cbb5ba92d4acc60cc429cdfebdd554)
  材料版本 `digest-material-110c78c4def2ef4b6e1bab95a78e751e29cbb5ba92d4acc60cc429cdfebdd554@1`；获取方式 `chromium_full_text`。
  > Today we are announcing a partnership with Deutsche Telekom: together with its subsidiary T-Systems, we plan to train robot skills on the Industrial AI Cloud, Telekom’s AI factory in Munich. — 原文提取
  > Our co-founder and COO Yoan Iliev announced the partnership on stage at the Handelsblatt KI Summit in Munich. — 原文提取
- microagi trains robots for European industry at Telekom’s AI factory · Deutsche Telekom · [原站](https://www.telekom.com/en/newsroom/latest-updates/media-information/2026/11/microagi-trains-ai-robots-at-iaic) · [主体档案：Deutsche Telekom](../entities/companies/Deutsche%20Telekom.md) · [本地原件](../../../raw/9db396fe487c1a33939789fb8020aab3dc29ed35a60bd6e87c593215e84cfa8b)
  材料版本 `digest-material-9db396fe487c1a33939789fb8020aab3dc29ed35a60bd6e87c593215e84cfa8b@1`；获取方式 `http_full_text`。
  > Munich-based robotics AI company microagi will train robotics models for its industrial customers at Telekom’s AI factory in Munich. — 原文提取
  > Until now, robots have generally had to be remotely controlled or painstakingly programmed for each individual work cell. This takes time, staff, and money. — 原文提取
- microagi trains robots for European industry at Telekom’s AI factory · T-Systems · [原站](https://www.t-systems.com/de/en/insights/newsroom/news/microagi-trains-robots-at-industrial-ai-cloud-1247268) · [主体档案：T-Systems](../entities/companies/T-Systems.md) · [本地原件](../../../raw/0f59a50f48bbfa2a3eaa3583cf7b62af2c5c9e9a3d0405bd7ec425696fa8fc3a)
  材料版本 `digest-material-0f59a50f48bbfa2a3eaa3583cf7b62af2c5c9e9a3d0405bd7ec425696fa8fc3a@1`；获取方式 `http_full_text`。
  > Munich-based robotics AI company microagi will train robotics models for its industrial customers at Telekom/T-Systems’ AI factory in Munich. — 原文提取
  > Until now, robots have generally had to be remotely controlled or painstakingly programmed for each individual work cell. This takes time, staff, and money. — 原文提取
- Robot-data startup Microagi raises largest seed round ever in Germany · Semafor · [原站](https://www.semafor.com/article/07/16/2026/robot-data-startup-microagi-raises-largest-seed-round-ever-in-germany) · [主体档案：Semafor](../entities/labs/Semafor.md) · [本地原件](../../../raw/26ddbbd6208bf392b1b01a759ab09752c9ad65db1f04f17af6bfc0adc1699f51)
  材料版本 `digest-material-26ddbbd6208bf392b1b01a759ab09752c9ad65db1f04f17af6bfc0adc1699f51@1`；获取方式 `http_full_text`。
  > Robotics data startup Microagi closed a \$55 million seed funding round, the largest ever in Germany, the company said Thursday. — 原文提取
  > Microagi made headlines in May when it rolled out a service in New York offering free apartment cleanings, so long as customers let the company record everything. — 原文提取
- Microagi seeks \$100M+ at \$1.1B valuation months after record seed · Dealroom · [原站](https://dealroom.co/news/180431-microagi-seeks-100m-at-1-1b-valuation-months-after-record-seed/) · [主体档案：Dealroom](../entities/companies/Dealroom.md) · [本地原件](../../../raw/7cbf9de1b0470fdf41ea405ab6f7c428431c021a5c6252c42d91734a5f07f19c)
  材料版本 `digest-material-7cbf9de1b0470fdf41ea405ab6f7c428431c021a5c6252c42d91734a5f07f19c@1`；获取方式 `http_full_text`。
  > What's the deal? Microagi, a Munich-based startup that trains robots for factory work, is in talks to raise more than \$100 million at a pre-money valuation above \$1.1 billion, according to a person familiar with the deal. — 原文提取
  > Why now? The startup is raising money ahead of planned commercial deployments with European manufacturers in the first quarter of 2027. — 原文提取

归属与范围：已消除全部6项fetch\_failures并完成一手信源取证核查：1）通过fetch\_wechat\_article无头Chromium抓取并落盘5篇microagi.ai官方全文快照（introducing-atlas、google-cloud-nvidia、microslam、delivery-platform及deutsche-telekom-industrial-ai-cloud；原草稿中a-petabyte-a-day返回Article not found，已定位其线上规范链接为https://www.microagi.ai/articles/delivery-platform）；2）新增并验证4条HTTP 200公开一手及新闻报道直链（Deutsche Telekom与T-Systems 2026-11-18官方新闻稿、Semafor 2026-07-16种子轮报道、Dealroom News 2026-12-09超1亿美元/11亿美元估值洽谈报道）；3）确认Business Insider受付费墙限制（仅返回62字符摘要）、The Next Web受Cloudflare 403反爬阻断，均已从primary\_sources移至gaps（unavailable）并在正文中严格隔离。

来源缺口：

- `unavailable`：Business Insider Dec 9, 2026 exclusive by Rya Jetha is behind a paywall (HTTP 200 returns a 62-character teaser); key funding-talk facts are verified via Dealroom News (HTTP 200) and official disclosures, while full BI text remains pending manual supply. [线索](https://www.businessinsider.com/microagi-robotics-funding-talks-billion-valuation)
- `unavailable`：The Next Web July 16, 2026 article is blocked by Cloudflare 403 anti-bot challenge ('Attention Required! | Cloudflare'); full interview transcript remains unavailable pending manual supply. [线索](https://thenextweb.com/news/microagi-55m-seed-robot-training-data-shift)
- `unavailable`：Legacy URL /articles/a-petabyte-a-day on microagi.ai returns 'Article not found' (404); replaced in primary\_sources by the live canonical URL https://www.microagi.ai/articles/delivery-platform. [线索](https://www.microagi.ai/articles/a-petabyte-a-day)
- `not_disclosed`：MicroAGI has not disclosed audited financials, the revenue split of its claimed \$100M annualized run rate between Shift data licensing and Atlas deployment contracts, or the names of its industrial pilot clients.
- `not_disclosed`：The \>\$100M funding round at \>\$1.1B pre-money valuation remains in active negotiation with lead investors and final terms undisclosed.

[返回赛道总览](../赛道总览.md#digest-70b0e860f356fa47) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
