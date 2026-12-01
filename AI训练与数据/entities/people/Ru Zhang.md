# Ru Zhang

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：—
- 关联账号与官方入口：
  - arXiv Author Index（Ru Zhang）：[作者索引](https://arxiv.org/search/?searchtype=author&query=Zhang%2C+Ru) · 登记对象 `digest-publisher-bbdb84ac44cc83ab04a32338`

<!-- curated-profile:begin -->
## 背景与核心定位
- 任职与学术背景：Ru Zhang（张茹），北京邮电大学（BUPT）网络空间安全学院教授/研究人员，长期从事信息隐藏、多媒体内容安全、深度隐写分析及大语言模型服务安全研究。
- 研究方向与代表成果：在 IEEE Transactions on Information Forensics and Security（IEEE TIFS）与 Digital Signal Processing 等期刊及安全顶会发表多项空域卷积隐写分析、鲁棒生成式隐写与大模型推理/语义安全研究成果，担任《Did You Get the Reasoning You Paid For?》（arXiv:2611.35912v1）通讯作者，指导团队推进 LLM 黑盒推理服务审计方法。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → Beijing University of Posts and Telecommunications (BUPT) · 任职 / 隶属 · Faculty / Corresponding Author (School of Cyberspace Security)（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Did You Get the Reasoning You Paid For? Reference-Free Effort Auditing for LLM APIs via Pairwise Exchangeability](../../blogs/Did%20You%20Get%20the%20Reasoning%20You%20Paid%20For_%20Reference-Free%20Effort%20Auditing%20for%20LLM%20APIs%20via%20Pairwise%20Exchangeabili.md)

2026-11-26 · 来源：BUPT · arXiv:2611.35912v1 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Did%20You%20Get%20the%20Reasoning%20You%20Paid%20For_%20Reference-Free%20Effort%20Auditing%20for%20LLM%20APIs%20via%20Pairwise%20Exchangeabili.md) · [微信原件](../../../../raw/51f72244cc2e6b244af63b8fffb211d384acf15c2b4bb002a10b3c23ce2da979) · 固定版本 `digest-material-51f72244cc2e6b244af63b8fffb211d384acf15c2b4bb002a10b3c23ce2da979@1`

> Abstract:Reasoning effort is a metered service term in LLM APIs. Higher effort increases reasoning token counts and charges.

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.

关联一手材料：

- Did You Get the Reasoning You Paid For? Reference-Free Effort Auditing for LLM APIs via Pairwise Exchangeability (arXiv:2611.35912v1 PDF)（Beijing University of Posts and Telecommunications (BUPT)）· [原站](https://arxiv.org/pdf/2611.35912v1) · [本地原件](../../../../raw/9b6e9ed36b84ad01a50e3ddfb0a567f819c42365244259d7232fe1ca12e676dc) · 版本 `digest-material-9b6e9ed36b84ad01a50e3ddfb0a567f819c42365244259d7232fe1ca12e676dc@2`
  > Reasoning effort is a metered service term in modern LLM APIs. Higher effort increases reasoning token counts and user charges. — PDF p.1


## 3. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：论文将 7 家实地审计的商业 API 中转站匿名化为 A–G 且未公开开源代码库地址；27 个评测模型中有 7 个未能以低成本完成审计（GPT-6 Astra 等 6 模型高低 effort 在自动评分探针上无显著分离，Claude Fable 5.2 单次审计成本超 10 USD）。 [线索](https://arxiv.org/pdf/2611.35912v1)（关联：[《Did You Get the Reasoning You Paid For? Reference-Free Effort Auditing for LLM APIs via Pairwise Exchangeability》](../../blogs/Did%20You%20Get%20the%20Reasoning%20You%20Paid%20For_%20Reference-Free%20Effort%20Auditing%20for%20LLM%20APIs%20via%20Pairwise%20Exchangeabili.md)）

- [《Did You Get the Reasoning You Paid For? Reference-Free Effort Auditing for LLM APIs via Pairwise Exchangeability》](../../blogs/Did%20You%20Get%20the%20Reasoning%20You%20Paid%20For_%20Reference-Free%20Effort%20Auditing%20for%20LLM%20APIs%20via%20Pairwise%20Exchangeabili.md)：北京邮电大学（BUPT）网络空间安全学院 Tong Zhang、Ru Zhang 与 Jianyi Liu 提出 SWAP，首次针对第三方 LLM API 中转站静默篡改 reasoning effort 参数进行黑盒无参考审计。SWAP 将「作弊（相同对待高/低 effort）」设为零假设 H0，通过随机顺序成对发送高付费 effort 与低控制 effort 的新生成确定性探针，利用基于赌博鞅的序贯 e-process 检验响应可交换性（误认证率上界 α = 5%，阈值 1/α = 20），不依赖官方 API 参考或中转站返回的 token/延迟字段。在 11 家厂商 27 个模型中可低成本审计 20 个（最少 14 次请求、最低 0.001 USD）；受控盲测诚实服务认证率 100%、降级误认证率仅 3.7%、延时伪造 0% 通过；商业中转站实地审计 7 家有 6 家未通过（共 89 次审计中 9 次降级、11 次违背低 effort 请求暗中升级以扩大 token 计费）。
