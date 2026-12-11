---
title: "My Conversation with Dylan Patel and Stacy Rasgon（CASPA 2026半导体展望：载板与光器件瓶颈、存储涨价及NVIDIA定价权）"
type: blog_digest
sector: "分布式计算"
source: "Chipstrat · Austin Lyons (Dylan Patel & Stacy Rasgon)"
published_at: "2026-10-24"
raw_sha256: "88f5d08d5f9af0954aefd03eed328c275d3e32d33ab01b1b9c2588229ce50813"
material_version: "digest-material-88f5d08d5f9af0954aefd03eed328c275d3e32d33ab01b1b9c2588229ce50813@1"
origin_url: "https://newsletter.chipstrat.com/p/my-conversation-with-dylan-patel"
trigger_source: "观复研究"
trigger_url: ""
trigger_title: "SemiAnalysis × 伯恩斯坦深度对话：AI最缺的可能不是电力，当下该如何审视英伟达？"
user_comments: ""
status: "processed"
primary_topic: "芯片、算子与光互连"
topic_confidence: 0.6454
doc_kind: "dialogue"
research_lens: "company_deal"
origin_domain: "other"
---

<a id="digest-88f5d08d5f9af095"></a>
# My Conversation with Dylan Patel and Stacy Rasgon（CASPA 2026半导体展望：载板与光器件瓶颈、存储涨价及NVIDIA定价权）

2026-10-24 · Chipstrat · Austin Lyons (Dylan Patel & Stacy Rasgon) · 已整理

[本地原件归档](../../../raw/88f5d08d5f9af0954aefd03eed328c275d3e32d33ab01b1b9c2588229ce50813) · 固定材料版本 `digest-material-88f5d08d5f9af0954aefd03eed328c275d3e32d33ab01b1b9c2588229ce50813@1` · [一手原站](https://newsletter.chipstrat.com/p/my-conversation-with-dylan-patel)

## 核心观点
- ==观点==：AI算力瓶颈正从电力转向载板、存储与光器件，NVIDIA高毛利则取决于每代能否压缩单位Token成本。
- ==核心定义==：CASPA 2026半导体展望圆桌从融资约束、晶圆供给与每美元算力回报重估2027—2029年算力格局。
- 背景与归属：场景与利益归属Austin Lyons主持、SemiAnalysis Dylan Patel与Bernstein Stacy Rasgon圆桌；利益披露各方均为产业研究机构。

## 融资约束重塑与供应链瓶颈重排序

### 新兴云融资收紧与芯片商信用兜底
- Bernstein分析师Stacy Rasgon指出巨额资本开支正持续消耗大型云厂商自由现金流，新兴云融资成本抬升，以CoreWeave（CRWV）为例，其部分无担保债券二级市场收益率一度触及约15%。
- SemiAnalysis CEO Dylan Patel认为缺少超大规模云厂或头部实验室长单承诺的项目已难获融资，客观上限制了投机性扩产并延缓产能过剩；但NVIDIA通过保底算力租赁与收入分成、Broadcom（AVGO）通过芯片分期或租赁结构协助下游融资，使部分需求与运营风险向上游半导体厂商转移。

### 封装载板、PCB材料与光互连成为新卡点
- Patel在圆桌中判断，除存储之外，日本供应商高度集中且扩产保守的Substrate（封装载板）及PCB材料是核心短板；若云厂商如期在2028年前后大规模部署CPO或NPO光学互连，现有激光器与光纤耦合产能亦难以匹配。Rasgon补充，Lam Research（LRCX）等设备厂商同样面临控制芯片、阀门与质量流量控制器等基础零部件短缺。
- 电力方面，SemiAnalysis研究预测2027年全球（不含中国）新增数据中心容量将超过50 GW，且现场燃气轮机、往复式发动机与燃料电池正部分绕开电网审批限制，但场地扩容预测与机架实际通电之间仍存在配套交付时差。

## 存储涨价周期与晶圆设备扩张节奏

### HBM 挤占产能与 ASP 驱动型收入高增
- Gartner预测2026年全球半导体市场收入约1.56万亿美元，其中存储达8373亿美元、占比54%，并贡献全行业收入增量的约83%。Rasgon指出这轮接近翻倍的收入扩张高度依赖存储ASP提价，单位容量HBM消耗普通DDR5 DRAM约3至4倍晶圆资源，持续挤压传统存储供给。
- 10月21日Lam Research初步预计2026年全球WFE支出约1550亿美元、2027年将超2000亿美元；但受制于现有洁净室空间逼近极限，新建晶圆厂产能在2028—2029年才能集中释放，届时高度依赖涨价形成的盈利水平将面临周期检验。
- 单位基建投入同步抬升：Patel估算1 GW计算基础设施综合成本从2024年约400亿美元升至部分新一代配置超600亿美元，涵盖芯片、土地、电力与土建，因跨代性能跃升而不能直接折算为同性能成本上涨50%。

## 芯片定价权、自研 XPU 与本工作台核查

### NVIDIA 经济性门槛与 Broadcom 协同壁垒
- Rasgon提出评估NVDA定价权的核心标尺在于每代算力增益是否显著高于售价涨幅：从Ampere、Hopper到Blackwell与Rubin性能增速大幅超越ASP涨幅，若未来Feynman等架构相对前代仅改善约20%，客户投资回报率见顶将直接动摇其高毛利；CUDA之外，NVIDIA的护城河还涵盖装机基础、系统集成、逐年迭代节奏与资产负债表融资能力。
- 面对Google TPU、Amazon Trainium等自研XPU分流HBM与CoWoS产能，Patel以OpenAI第一代推理芯片Jalapeño为例（8月SemiAnalysis InferenceX测试显示其在特定开源负载下优于Blackwell，且AI辅助工具显著缩短软件栈适配时间），指出该芯片实际由OpenAI与AVGO联合开发：客户掌握模型与架构定义后，工程实现、高速互连与量产交付仍高度依赖Broadcom，短期反而增厚AVGO定制ASIC收入。企业需求端，Rasgon举例研究员借助Claude在80分钟内完成原本需数天的十年财务模型，Patel则判断多数企业将直接采购Token对接内部数据。

### 本工作台核查与追踪指标
- 本工作台核查：Austin Lyons于10月24日在Chipstrat刊发本场10月23日圆桌纪要；Gartner 54%占比与83%增量测算、LRCX 2027年WFE预期及6月24日OpenAI-Broadcom公告均有一手出处对应，而50 GW新增容量与400亿/600亿美元每GW造价属于机构模型估算。
- 本工作台推断：存储高盈利能否跨越2028年洁净室产能释放期、以及芯片商信用兜底会否在财报中累积或有负债，比单一讨论CUDA替代更具先行指标意义；后续应重点跟踪日本载板与光学激光器交期、CRWV类高收益债利差变化及Rubin平台实测单位Token TCO。

---

## 原文摘录与一手信源存证

> 10月23日，在CASPA 2026 CEO Summit上，SemiAnalysis创始人兼CEO Dylan Patel与Bernstein（伯恩斯坦）资深半导体分析师Stacy Rasgon展开了一场产业展望圆桌讨论，由Chipstrat分析师Austin Lyons主持。
> — 原文摘录，PDF p.1；证据 `digest-material-88f5d08d5f9af0954aefd03eed328c275d3e32d33ab01b1b9c2588229ce50813-excerpt-1@1`

> 两位分析师围绕2027—2029年的AI基础设施建设、融资、半导体供需和GPU竞争提出了多个值得关注的判断：AI算力最大的瓶颈可能不是电力，而是先进封装载板、PCB材料和存储，甚至包括激光器、光纤耦合等光学器件；融资收紧可能延缓产能过剩；半导体收入创纪录的增长高度依赖存储涨价；与此同时，AI辅助芯片开发可能降低自研XPU门槛，而英伟达能否守住高毛利，最终取决于每一代产品能否持续为客户创造超过价格涨幅的计算价值。
> — 原文摘录，PDF p.1；证据 `digest-material-88f5d08d5f9af0954aefd03eed328c275d3e32d33ab01b1b9c2588229ce50813-excerpt-2@1`

> Rasgon指出，巨额资本开支正在持续消耗大型云厂商的自由现金流，而融资成本上升开始影响AI基础设施建设。以CoreWeave（CRWV）为例，其部分无担保债券二级市场收益率一度达到约15%，反映出新兴云厂商较高的潜在再融资成本，但并不意味着现有全部债务都承担这一利率。
> — 原文摘录，PDF p.1；证据 `digest-material-88f5d08d5f9af0954aefd03eed328c275d3e32d33ab01b1b9c2588229ce50813-excerpt-3@1`

一手材料：

- My Conversation with Dylan Patel and Stacy Rasgon · Austin Lyons · [原站](https://newsletter.chipstrat.com/p/my-conversation-with-dylan-patel) · [主体档案：Austin Lyons (Chipstrat)](../entities/people/Austin%20Lyons%20%28Chipstrat%29.md) · [NotebookLM](https://notebook.google.com/notebook/aebbbb1d-f497-4850-ab5d-f6b2f53c5e05) · [Drive](https://drive.google.com/file/d/1m1myjntIhHvcgJdjBv1WZl7NiW8qC026/view?usp=drivesdk)
  材料版本 `digest-material-043fd7a2c7d8969e0f9ff134532ae5f649e26cf9f1e4b362d6a64b24cb76162c@5`；获取方式 `notebooklm_indexed_text`。
  > Financing, bottlenecks, pricing power, Nvidia, GPUs vs XPUs, enterprise AI. — 原文提取
  > A quick personal note first. I went independent on October 1. — 原文提取

[返回赛道总览](../赛道总览.md#digest-88f5d08d5f9af095) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
