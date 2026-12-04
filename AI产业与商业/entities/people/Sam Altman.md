# Sam Altman

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：发布 Private Inference 测试公告的一手账号
- 关联账号与官方入口：
  - X（Sam Altman）：[账号主页](https://x.com/sama) · 登记对象 `digest-publisher-940ec5d542c30ebd7c3d6cf1` — 发布 Private Inference 测试公告的一手账号
  - arXiv Author Index（Sam Altman）：[作者索引](https://arxiv.org/search/?searchtype=author&query=Altman%2C+Sam) · 登记对象 `digest-publisher-4faae2b00c0afc4b7408fd18`

<!-- curated-profile:begin -->
Sam Altman 是 OpenAI 联合创始人兼首席执行官，长期负责公司战略、算力获取与产品节奏，2026 年 11 月 25 日以个人 X 账号发布 Private Inference 测试公告，并把它归入 OpenAI Private Intelligence 企业方案。他的公开表态一贯把数据控制权当作前沿模型进入企业敏感工作流的前置条件；这一定位既回应企业客户对内容外泄的担忧，也服务于 OpenAI 争取企业预算的商业目标，具体条款仍以官方产品页与开发者文档为准。
<!-- curated-profile:end -->

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [OpenAI begins testing Private Inference for business customers](../../blogs/OpenAI%20begins%20testing%20Private%20Inference%20for%20business%20customers.md)

2026-11-25 · 来源：OpenAI (Sam Altman · Private Intelligence 官方文档) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/OpenAI%20begins%20testing%20Private%20Inference%20for%20business%20customers.md) · [微信原件](../../../../raw/8959124820a2b901f7c06c63e8beb75ed7eae0cc04e9e87f936359192bf5e14b) · 固定版本 `digest-material-8959124820a2b901f7c06c63e8beb75ed7eae0cc04e9e87f936359192bf5e14b@1`

> Sam Altman on X: "We’re now testing Private Inference, our latest offering as part of OpenAI Private Intelligence, with a small group of customers.

> Stronger privacy protections will make frontier AI useful for a lot more work, and business privacy is important for a healthy ecosystem. Reach out to @shekar4x if interested!

关联一手材料：

- OpenAI begins testing Private Inference for business customers（OpenAI）· [原站](https://x.com/sama/status/2125638790593274259) · [本地原件](../../../../raw/8959124820a2b901f7c06c63e8beb75ed7eae0cc04e9e87f936359192bf5e14b) · 版本 `digest-material-8959124820a2b901f7c06c63e8beb75ed7eae0cc04e9e87f936359192bf5e14b@1`
  > Sam Altman on X: "We’re now testing Private Inference, our latest offering as part of OpenAI Private Intelligence, with a small group of customers. — 原文提取


## 2. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：Private Inference 当前处于小范围企业客户 API Preview 阶段，OpenAI 官方产品页与 API 文档均未公开披露其底层所采用的硬件 TEE 具体型号（如 NVIDIA H100/B200 Confidential Computing 或 AMD SEV-SNP）、推理延迟/吞吐损耗比例、单位 Token 溢价定价及全面开放（GA）时间表。 [线索](https://openai.com/business/private-intelligence/)（关联：[《OpenAI begins testing Private Inference for business customers》](../../blogs/OpenAI%20begins%20testing%20Private%20Inference%20for%20business%20customers.md)）

- [《OpenAI begins testing Private Inference for business customers》](../../blogs/OpenAI%20begins%20testing%20Private%20Inference%20for%20business%20customers.md)：已纠正误归类赛道（从具身智能迁回 AI产业与商业），并穿透核验 OpenAI 官方企业隐私主页（openai.com/business/private-intelligence/，4,232 字符）与 API 开发者文档（platform.openai.com/docs/guides/private-safety-processing，47,748 字符）。确认 OpenAI Private Intelligence 由两部分构成：面向运行期数据保护的 Private Inference（机密计算硬件隔离 + 可验证控制，处于小范围企业 API Preview 测试）与面向事后合规审计的 ZDR with Private Safety Processing（双层加密 HPKE + 客户 EKM，安全记录写入客户 AWS/Azure/GCP/OCI 存储桶并设 30 天 TTL，在禁用人工访问的硬件认证 Safety Review Runtime 内执行自动化审查）。
