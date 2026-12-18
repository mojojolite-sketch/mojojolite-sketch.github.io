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

- 观点：OpenAI 以 Private Inference（API Preview）与 ZDR with PSP（已出完整规范）将企业隐私竞争从「零训练政策承诺」推向「客户控密钥 + 硬件认证运行时」，意在夺回被公有云截流的合规直连 API 预算，但机密 GPU 芯片、延迟损耗与定价仍处黑盒。
- 定义：OpenAI Private Intelligence 面向高敏感企业推出的硬件级隐私框架，由运行期机密计算隔离（Private Inference）与客户托管加密安全复核（ZDR with PSP）构成。
- 背景与归属：综合 Sam Altman 2026-11-25 X 公告、OpenAI Private Intelligence 主页与 47,748 字符 API 文档核验；属第一方商业披露，条目已由误分类「具身智能」更正至「AI产业与商业」。

## 从政策承诺到硬件隔离：Private Inference 与 ZDR with PSP 架构

传统云端大模型虽具备默认不训练承诺、AES-256 静态加密、TLS 1.2+ 传输加密与 SOC 2 审计，但提示词进入 GPU 显存执行推理时必须解密为明文，令银行、医疗、国防与律所客户长期受阻于「数据在用（Data-in-Use）」与运维权限合规。OpenAI Private Intelligence 试图通过两项组件补齐这一缺口，并与企业 Agent 行动权限控制合流——企业可在 Agent 执行前预先锁定可访问数据源、工具集、允许动作与强制人工审批节点。

从架构分工看，Private Inference 负责堵住 GPU 推理内存的明文暴露，ZDR with PSP 负责解决零留存条件下的安全抽检审计，两者分别对应「算力运行态隔离」与「异步合规复核」两道企业准入门槛。两项组件的工程成熟度明显分层：Private Inference 仍处于小范围 API Preview 阶段（Sam Altman 引导意向企业联系 `@shekar4x` 接入），宣称依托机密计算（Confidential Computing）与密码学可验证控制（strict verifiable controls），确保推理期提示词与输出对 OpenAI 员工及底层云运维均不可见。相比之下，ZDR with Private Safety Processing（PSP）已公布完整组织管理员 Console 与 Management API 规范，直击零数据留存（ZDR）下「完全不留日志难防滥用 vs 留存日志丧失敏感文本控制权」的两难：

1. 双层加密与客户自有存储桶：当分类器或抽样策略触发安全核查时，系统异步将交互记录经双层加密——内层为 OpenAI 托管 HPKE（仅限硬件认证且禁用人工访问的 Safety Review Runtime 解密），外层为客户自有 KMS（EKM）密钥——直接写入客户自选区域的自有云存储桶，支持 AWS S3、Azure Blob、Google Cloud Storage 与 OCI Object Storage，TTL 固定 30 天，OpenAI 仅保留不含原始内容的索引元数据。
2. 隔离运行时自动复核：安全复核全程在硬件认证隔离环境中由自动审查提示词执行，仅允许受限安全判定信号与运维元数据以明文输出，隔绝人工查阅原文路径。
3. 项目级接入与密钥吊销边界：管理员须以 `OPENAI_ADMIN_KEY` 配置项目级 `psp_decryption_key_id` 与 `external_key_id`；一经在某 Project 开启即覆盖该 Project 下全部 API 流量（含无需 PSP 的模型），若需混跑普通 ZDR 与 ZDR with PSP 必须拆分独立 Project。同时文档明示，吊销 EKM 授权仅阻止后续解密，不会删除桶内已有加密文件，也不会撤销已完成的安全处置。

## 企业私有推理赛道横向对照

| 方案与主体 | 核心隔离与托管机制 | 商业渠道与成熟度 | 关键优势与待解短板 |
| --- | --- | --- | --- |
| OpenAI Private Intelligence | Private Inference 机密计算 + ZDR with PSP 双密钥客户桶 | 直连 API；PSP 规范已出，Private Inference 处 Preview | 绕开公有云抽成并打通 Agent 管控；硬件代际、TTFT 损耗与定价未公开 |
| Anthropic（Bedrock / Vertex VPC） | 依托 AWS/GCP 私有云 VPC 管道与云厂商合规边界 | 公有云托管，金融与企业工作流高留存（900% NRR） | 复用既有云采购与合规审计，但模型商直连控制弱于自有 API |
| Apple Private Cloud Compute | 自研芯片与可验证无状态推理架构 | 面向 Apple 生态闭环部署 | 端云一体密码学可验证性强，不对外开放通用企业 API |
| 第三方 TEE 代理（Tinfoil / Privatemode） | 独立可信执行环境加密代理层 | 第三方中间件形态 | 中立性高，但受制于上游闭源前沿模型直连供给与生态规模 |

## 交叉核查与口径边界

本工作台核查确认 ZDR with PSP 的四云存储适配、双密钥流转与 Project 级作用域均有 OpenAI 官方 API 文档明文支撑，而 Private Inference 的 GPU 芯片代际、首字延迟（TTFT）增幅、KV Cache 加密带宽损耗、独立第三方远程证明（Remote Attestation）报告及商业溢价率在全部一手材料中均未公开。本工作台推断，若 TEE 隔离导致长上下文或推理模型吞吐显著折损，受监管行业短期仍将优先沿用公有云 VPC 托管或开源私有化部署。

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
