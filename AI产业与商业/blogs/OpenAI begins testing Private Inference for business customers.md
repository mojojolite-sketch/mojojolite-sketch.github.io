---
title: "OpenAI begins testing Private Inference for business customers"
type: blog_digest
sector: "AI产业与商业"
source: "OpenAI (Sam Altman · Private Intelligence 官方文档)"
published_at: "2026-11-25"
raw_sha256: "8959124820a2b901f7c06c63e8beb75ed7eae0cc04e9e87f936359192bf5e14b"
material_version: "digest-material-8959124820a2b901f7c06c63e8beb75ed7eae0cc04e9e87f936359192bf5e14b@1"
origin_url: "https://openai.com/business/private-intelligence/"
trigger_source: "OpenAI"
trigger_url: "https://x.com/sama/status/2125638790593274259"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型经济学与护城河"
topic_confidence: 0.9636
---

<a id="digest-8959124820a2b901"></a>
# OpenAI begins testing Private Inference for business customers

2026-11-25 · OpenAI (Sam Altman · Private Intelligence 官方文档) · 有来源缺口

[本地原件归档](../../../raw/8959124820a2b901f7c06c63e8beb75ed7eae0cc04e9e87f936359192bf5e14b) · 固定材料版本 `digest-material-8959124820a2b901f7c06c63e8beb75ed7eae0cc04e9e87f936359192bf5e14b@1` · [一手原站](https://openai.com/business/private-intelligence/) · [触发线索（OpenAI）](https://x.com/sama/status/2125638790593274259)

## 深度拆解与复核

### 核心定义、背景归属与实证边界

- ==核心定义==：OpenAI Private Intelligence 是 OpenAI 面向高敏感企业工作流推出的硬件级隐私保护框架，核心由「Private Inference（基于机密计算的运行期推理隔离，确保提示词与输出在 GPU 计算阶段对 OpenAI 员工与底层云基础设施均不可见）」与「ZDR with Private Safety Processing（零数据留存下的客户托管自动化安全审查）」两项机制组成，解决云端大模型「传输与存储加密、但推理内存明文暴露」的数据在用（Data-in-Use）信任缺口。
- 口径与利益（背景与归属）：本导读依据 [Sam Altman 2026-11-25 X 官方测试公告](https://x.com/sama/status/2125638790593274259)、[OpenAI Private Intelligence 产品主页](https://openai.com/business/private-intelligence/) 与 [OpenAI API 官方文档《ZDR with Private Safety Processing》](https://platform.openai.com/docs/guides/private-safety-processing) 一手材料撰写，三者均属 OpenAI 第一方官方披露，具备商业推广与企业合规获客诉求；此前条目因自动分类误归「具身智能」，本次已纠正归属至「AI产业与商业」。
- 核心实证与边界：API 文档已给出 ZDR with PSP 的完整可落地工程规范——支持 AWS S3、Azure Blob、Google Cloud Storage 与 OCI Object Storage，采用 OpenAI HPKE 内层加密 + 客户自有 KMS（EKM）外层加密并设定 30 天固定 TTL，所有触发安全抽检的记录仅在禁用人工访问的硬件认证 Safety Review Runtime 中解密；相比之下，Private Inference 目前仍处小范围 API Preview 阶段，具体机密计算 GPU 芯片代际、吞吐与延迟开销及商业溢价率均未公开披露。

### 一、业务切口与核心机制：从「政策承诺」升级为「硬件可验证隔离」

1. 破解企业 AI 上云的最后一层明文暴露（Data-in-Use）：OpenAI 在既有企业隐私条款中已承诺默认不拿客户数据训练模型、提供 AES-256 静态加密与 TLS 1.2+ 传输加密及 SOC 2 审计，但在传统 GPU 推理模式下，提示词进入显存计算时必须解密为明文，银行、医疗、国防与律所客户仍面临「云厂商与模型方运维权限」合规障碍。Private Inference 将推理链路迁入机密计算隔离环境（Confidential Computing）并附带密码学可验证控制（strict verifiable controls），使推理态数据对 OpenAI 内部人员维持不可见。
2. ZDR with Private Safety Processing 的双密钥与 30 天客户自管架构：传统 Zero Data Retention（零数据留存）常面临一个两难——完全不留存日志则难以防范恶意滥用，留存安全抽检日志又让客户失去对敏感文本的控制权。OpenAI 在 API 文档中披露了一套解耦方案：当分类器或抽样策略触发安全核查时，系统异步将交互记录经双层加密（内层 OpenAI 托管 HPKE 仅限 Safety Review Runtime 解密，外层客户 EKM 密钥由客户自主授权或随时吊销）直接写入客户选定区域的自有云存储桶（TTL 固定 30 天），OpenAI 仅保留不含原始内容的索引元数据；安全复核全程在硬件认证的隔离运行时中由自动审查提示词完成，仅允许受限安全判定信号与运维元数据以明文输出。
3. 与 Agent 行动权限控制合流：OpenAI Private Intelligence 官网架构图将 Private Inference 与企业 Agent 管控并列——企业可在 Agent 执行前预先锁定可访问数据源、可用工具集、允许动作及强制人工审批节点，为后续企业内部高权限自主 Agent 调用前沿模型铺平合规前提。

### 二、核心数据核查、口径纠偏与工程边界

- 本工作台核查：对照 Sam Altman 原帖与两份 OpenAI 官方文档完成 3 项技术与口径校准：
  1. 两项组件成熟度分层 ✅ 核查：ZDR with PSP 已拥有完整面向组织管理员的 API Console 与 Management API 接入规范（需使用 `OPENAI_ADMIN_KEY` 配置项目级 `psp_decryption_key_id` 与 `external_key_id`，一旦在某 Project 开启即覆盖该 Project 下全部 API 流量，即便调用无需 PSP 的模型亦受同一策略约束）；而 Private Inference 明确标注为 API Preview，Sam Altman 仅引导意向企业联系 `@shekar4x` 接入小范围测试。
  2. EKM 吊销与异步存储限制 ⚠️ 边界：文档明确提示，关闭客户 EKM 密钥授权仅阻止后续对已留存安全记录的解密，并不会删除客户桶内已有加密文件或撤销已完成的安全处置；此外，若项目需要同时运行普通 ZDR 与 ZDR with PSP，企业必须在 OpenAI 组织下拆分独立 Project 隔离流量。
  3. 硬件与性能黑盒 ⚠️ 缺口：无论是产品主页还是 47,748 字符的 PSP 文档，均未公布 Private Inference 所用硬件 Enclave 方案的实测首字延迟（TTFT）增幅、KV Cache 显存加密带宽损耗或企业级定价台阶。

### 三、赛道横向对比与实体映射

- 跨主体与同业对照：在企业级私有 AI 部署市场中，[OpenAI 档案](../entities/companies/OpenAI.md) 正面对两股竞品的夹击——一侧是 [Anthropic 档案](../entities/companies/Anthropic.md) 借助 AWS Bedrock / Google Vertex AI 私有云 VPC 管道拿下的金融与企业工作流高留存（900% NRR）；另一侧则是 Apple Private Cloud Compute（自研硬件可验证无状态推理）及专做 TEE 加密代理的第三方方案（如 Tinfoil、Privatemode）。OpenAI 通过推出自建的 Private Intelligence 堆栈，试图在直接面向企业的直连 API 通道（绕开公有云托管抽成）上补齐「可审计机密计算」短板。
- 本工作台推断：决定 Private Inference 商业放量速度的核心瓶颈在于机密计算硬件的可用产能与推理成本溢价。若 TEE 隔离导致长上下文或推理模型（Reasoning Models）的单位算力吞吐显著折损、或客户无法获得独立第三方密码学远程证明（Remote Attestation）报告，对数据主权要求极高的受监管行业仍可能优先选择公有云本地托管（AWS/Azure VPC）或开源模型私有化部署。

### 观点与可反驳条件

- ==观点==：OpenAI 推出 Private Inference 与 ZDR with PSP 把大模型企业隐私竞争从「法务条款零训练承诺」推进到「客户控密钥 + 硬件认证运行时」的工程验证阶段，核心战略意图是夺回被公有云托管平台（AWS/Azure）截流的高合规企业直连 API 预算，但短期商业化上限受制于机密 GPU 算力供给与推理延迟溢价。
- ==推翻条件==：
  ① 截至 2027-06-30，若 OpenAI 正式发布 Private Inference 全面商用（GA）规格书与独立第三方基准测试，显示其首字延迟（TTFT）与单 Token 价格相比标准企业 API 增幅不超过 10% 且支持主流推理旗舰模型全量特性，同时披露多家受监管大型金融/医疗客户由 Bedrock/Vertex 迁回 OpenAI 直连 API，则「TEE 性能与产能瓶颈制约直连 API 抢单」的保守判断将被推翻。
  ② 若至 2027-12-31，Private Inference 仍未脱离小范围邀请测试状态或 OpenAI 主要增量企业 API 收入依然高度依赖 Microsoft Azure / AWS 等外部云托管渠道（占企业 API 新增合约过半以上），则「自建硬件机密推理层足以重塑企业直连分发格局」的乐观预期将被证伪。

---

## 原文摘录与一手信源存证

> Sam Altman on X: "We’re now testing Private Inference, our latest offering as part of OpenAI Private Intelligence, with a small group of customers.
> — 原文摘录，文字段落 1；证据 `digest-material-8959124820a2b901f7c06c63e8beb75ed7eae0cc04e9e87f936359192bf5e14b-excerpt-1@1`

> Stronger privacy protections will make frontier AI useful for a lot more work, and business privacy is important for a healthy ecosystem. Reach out to @shekar4x if interested!
> — 原文摘录，文字段落 2；证据 `digest-material-8959124820a2b901f7c06c63e8beb75ed7eae0cc04e9e87f936359192bf5e14b-excerpt-2@1`

一手材料：

- OpenAI begins testing Private Inference for business customers · OpenAI · [原站](https://x.com/sama/status/2125638790593274259) · [主体档案：OpenAI](../entities/companies/OpenAI.md) / [主体档案：Sam Altman](../entities/people/Sam%20Altman.md) · [本地原件](../../../raw/8959124820a2b901f7c06c63e8beb75ed7eae0cc04e9e87f936359192bf5e14b)
  材料版本 `digest-material-8959124820a2b901f7c06c63e8beb75ed7eae0cc04e9e87f936359192bf5e14b@1`；获取方式 `tg_approved_full_text`。
  > Sam Altman on X: "We’re now testing Private Inference, our latest offering as part of OpenAI Private Intelligence, with a small group of customers. — 原文提取
  > Stronger privacy protections will make frontier AI useful for a lot more work, and business privacy is important for a healthy ecosystem. Reach out to @shekar4x if interested! — 原文提取
- OpenAI Private Intelligence | Frontier intelligence. Private by design. · OpenAI · [原站](https://openai.com/business/private-intelligence/) · [主体档案：OpenAI](../entities/companies/OpenAI.md) · [本地原件](../../../raw/39473812b4668012c08b3835e16a82db08f06aae157479318ccd385c395677a5)
  材料版本 `digest-material-39473812b4668012c08b3835e16a82db08f06aae157479318ccd385c395677a5@1`；获取方式 `http_full_text`。
  > Product updates, practical guides, upcoming events, and more. — 原文提取
  > Zero Data Retention, available for eligible API workflows, means we don’t retain your prompts or model responses after processing. — 原文提取
- ZDR with Private Safety Processing | OpenAI API Documentation · OpenAI · [原站](https://platform.openai.com/docs/guides/private-safety-processing) · [主体档案：OpenAI](../entities/companies/OpenAI.md) · [本地原件](../../../raw/2f953fd6ad6cc1a4bf69b7e6f5aa04d93596b446e16a70ab07b2553c413bb892)
  材料版本 `digest-material-2f953fd6ad6cc1a4bf69b7e6f5aa04d93596b446e16a70ab07b2553c413bb892@1`；获取方式 `http_full_text`。
  > Zero Data Retention with Private Safety Processing (ZDR with PSP) enables offline, automated safety review without OpenAI retaining customer prompts or responses. — 原文提取
  > Private Safety Processing overview (1 min 31 sec). — 原文提取

归属与范围：已纠正误归类赛道（从具身智能迁回 AI产业与商业），并穿透核验 OpenAI 官方企业隐私主页（openai.com/business/private-intelligence/，4,232 字符）与 API 开发者文档（platform.openai.com/docs/guides/private-safety-processing，47,748 字符）。确认 OpenAI Private Intelligence 由两部分构成：面向运行期数据保护的 Private Inference（机密计算硬件隔离 + 可验证控制，处于小范围企业 API Preview 测试）与面向事后合规审计的 ZDR with Private Safety Processing（双层加密 HPKE + 客户 EKM，安全记录写入客户 AWS/Azure/GCP/OCI 存储桶并设 30 天 TTL，在禁用人工访问的硬件认证 Safety Review Runtime 内执行自动化审查）。

来源缺口：

- `not_disclosed`：Private Inference 当前处于小范围企业客户 API Preview 阶段，OpenAI 官方产品页与 API 文档均未公开披露其底层所采用的硬件 TEE 具体型号（如 NVIDIA H100/B200 Confidential Computing 或 AMD SEV-SNP）、推理延迟/吞吐损耗比例、单位 Token 溢价定价及全面开放（GA）时间表。 [线索](https://openai.com/business/private-intelligence/)

[返回赛道总览](../赛道总览.md#digest-8959124820a2b901) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
