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
doc_kind: "engineering"
research_lens: "tech_arch"
origin_domain: "official_blog"
---

<a id="digest-8959124820a2b901"></a>
# OpenAI begins testing Private Inference for business customers

2026-11-25 · OpenAI (Sam Altman · Private Intelligence 官方文档) · 有来源缺口

[本地原件归档](../../../raw/8959124820a2b901f7c06c63e8beb75ed7eae0cc04e9e87f936359192bf5e14b) · 固定材料版本 `digest-material-8959124820a2b901f7c06c63e8beb75ed7eae0cc04e9e87f936359192bf5e14b@1` · [一手原站](https://openai.com/business/private-intelligence/) · [触发线索（OpenAI）](https://x.com/sama/status/2125638790593274259)

## 观点

- 观点：==OpenAI 推出 Private Intelligence 与 PSP，以双层加密破解企业“使用中数据”瓶颈。==
- 定义：该体系包含面向推理隔离的 Private Inference（API 预览阶段）与面向零数据留存安全审核的 PSP（Private Safety Processing，私有安全处理机制），将明文解密与合规审查限定在客户可控密钥与硬件证明的隔离运行时内。
- 背景与归属：内容源自 Sam Altman 于 2026-11-25 转发的 X 平台帖文（原帖作者 `@shekar4x`）、OpenAI Private Intelligence 官方产品页及长达 47,748 字符的官方 API 技术文档；本条记录已从原误标的具身智能重归类至 AI 产业与商业赛道。

## 旧范式痛点与工程基线对照

在既有企业级大模型云端调用范式中，静态存储加密（AES-256）、传输层加密（TLS 1.2+）、SOC 2 合规认证以及“不用于模型训练”的合同承诺已成为行业标配。然而，上述防线仅覆盖静态与传输环节：一旦提示词（Prompt）进入云端 GPU 显存执行推理，数据必须以明文形态驻留内存，形成“使用中数据（Data-in-Use）”暴露窗口，金融、医疗与国防等高监管客户依然面临模型厂商特权运维人员接触明文的审计障碍。

另一项结构性痛点出在零数据留存（ZDR）与平台安全滥用监测的天然冲突。传统模式下，若平台开启常规滥用监测，就需要留存请求日志并允许人工审核员抽检，直接违背零留存诉求；若彻底关闭日志留存，模型提供方又难以履行防滥用与合规风控义务。

- 企业信任与风控两难：云端推理明文驻留 GPU 显存叠加强制日志抽检 → 传统 SOC 2 与合同承诺无法提供密码学与硬件级证明 → ==OpenAI 以 Private Inference 叠加 PSP 双层加密切入企业私密计算市场==

OpenAI 给出的第一层新基线是 Private Inference（目前处于 API Preview/Alpha 阶段），主张结合机密计算（Confidential Computing）与可验证控制策略保护推理全链路，并在上层叠加智能体行为护栏（Agent Action Guardrails），对智能体可读取的数据源、可调用的工具集、允许执行的操作边界及强制人工审批节点进行策略隔离。

## PSP 私有安全处理机制的工程拆解

相较仍处预览期的 Private Inference，零数据留存叠加 PSP（Private Safety Processing，私有安全处理机制）已在控制台与管理 API 文档中给出完整工程规范，围绕客户自有存储、硬件隔离审核与项目管理三个维度展开。

在数据落盘与密钥控制环节，PSP 引入了 Storage（客户自有对象存储）与 Retention（固定留存期限）的解耦设计。系统对安全审核所需的请求载荷实施双层加密：内层采用 OpenAI HPKE（混合公钥加密）算法，且对应私钥仅能由经过硬件远程证明、禁止任何人工访问的安全审核运行时（Safety Review Runtime）调用解密；外层则叠加客户自有密钥管理服务（KMS / 外部密钥管理 EKM）。加密后的密文直接写入客户掌控的云存储桶——支持 AWS S3、Azure Blob、Google Cloud Storage 与 OCI Object Storage——并设定固定的 30 天自动过期时间（TTL），OpenAI 侧仅保留用于检索的索引元数据，不持有明文载荷。

在合规审查环节，Safety（硬件背书自动化安全审核）完全在隔离的机密运行环境中自动执行。系统验证硬件证明后在隔离区内解开内层密文完成风险评估，仅向外输出受限的明文安全判定结果与基础运维元数据，阻断人工审核员直接读取客户业务提示词的路径。

- 密钥主权与项目隔离逻辑：请求载荷经 HPKE 与客户 EKM 双层加密后直写客户云存储桶（30 天 TTL） → 仅硬件证明隔离区自动解密输出安全判定 → ==客户保留随时吊销 EKM 阻断未来解密的终极开关==

在工程接入与权限边界上，管理员需通过项目级凭证 `OPENAI_ADMIN_KEY`，在管理 API 中显式绑定 `psp_decryption_key_id` 与 `external_key_id`。文档特别强调两项刚性约束：其一，PSP 配置在项目（Project）粒度生效，一旦在某项目开启，将强制覆盖该项目下的全部 API 流量，企业若需混用普通 ZDR 与 PSP，必须拆分独立项目；其二，客户随时吊销外部密钥（EKM）可立即阻止 OpenAI 隔离运行时对历史密文的任何后续解密，但该操作不会自动删除客户存储桶中的既有加密对象，也无法撤回智能体已经执行完毕的外部动作。

## 四类企业级私密大模型架构横向对照

面对高敏感企业客户的数据主权诉求，主流云厂商、模型巨头与独立初创公司正沿四条不同技术路径竞争。

| 方案与厂商 | 主要隔离与托管机制 | 密钥主权与数据落盘 | 商业化成熟度与生态特点 |
| --- | --- | --- | --- |
| OpenAI Private Intelligence + PSP | 机密计算预览 + 硬件证明自动化安全审核运行时 + 智能体动作护栏 | HPKE + 客户 EKM 双层加密直写客户 S3/Blob/GCS/OCI，固定 30 天 TTL | PSP 具备完整 API 与控制台规范，Private Inference 仍处 Preview/Alpha |
| Anthropic（AWS Bedrock / Google Vertex VPC） | 依托公有云私有网络（VPC）隔离与云商合规托管，不经模型商直连 | 复用云商 KMS 与租户数据隔离体系 | 企业落地最成熟，云托管生态驱动高客户留存（披露 NRR 曾达 900% 口径） |
| Apple Private Cloud Compute（PCC） | 自研定制芯片与无状态操作系统，公开安全镜像供外部研究者审计 | 端侧加密直连无状态节点，请求结束即销毁内存 | 紧密绑定苹果消费级终端生态，面向个人隐私优先于通用企业 API |
| Tinfoil / Privatemode 等 TEE 代理方案 | 独立可信执行环境（TEE）推理代理层，解耦模型权重与客户请求 | 端到端加密直达 GPU 机密计算 enclave，支持外部远程证明校验 | 架构中立且开源透明度高，但受限于开源模型生态与大并发吞吐规模 |

## 交叉核查与口径边界

本工作台核查确认，OpenAI 官方产品页与 47,748 字符 API 文档完整验证了 PSP 的 HPKE+EKM 双层加密、四大云存储桶支持、30 天 TTL、项目级全流量覆盖及密钥吊销边界；但文档中关于硬件底层代际（具体采用的机密计算 GPU 型号）、开启机密计算与双层加密后的首字延迟（TTFT）增量、KV Cache 加密引发的显存带宽损耗、第三方独立远程证明（Remote Attestation）审计报告以及企业版定价溢价比例均完全未披露。本工作台推断，PSP 在合规架构上已具备工程可落地性，但 Private Inference 整体仍处于早期预览阶段，在缺少实测性能损耗数据与第三方独立安全审计背书前，金融与政企客户在迁移关键生产流量时仍需与云厂商 VPC 托管方案并行评估。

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
