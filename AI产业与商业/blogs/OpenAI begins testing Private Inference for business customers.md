---
title: "OpenAI begins testing Private Inference for business customers"
type: blog_digest
sector: "AI产业与商业"
source: "OpenAI · X @sama"
published_at: "2026-11-25"
raw_sha256: "8959124820a2b901f7c06c63e8beb75ed7eae0cc04e9e87f936359192bf5e14b"
material_version: "digest-material-8959124820a2b901f7c06c63e8beb75ed7eae0cc04e9e87f936359192bf5e14b@1"
origin_url: "https://x.com/sama/status/2125638790593274259"
trigger_source: "OpenAI"
trigger_url: "https://x.com/sama/status/2125638790593274259"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "模型经济学与护城河"
topic_confidence: 0.9636
---

<a id="digest-8959124820a2b901"></a>
# OpenAI begins testing Private Inference for business customers

2026-11-25 · OpenAI · X @sama · 有来源缺口

[本地原件归档](../../../raw/8959124820a2b901f7c06c63e8beb75ed7eae0cc04e9e87f936359192bf5e14b) · 固定材料版本 `digest-material-8959124820a2b901f7c06c63e8beb75ed7eae0cc04e9e87f936359192bf5e14b@1` · [一手原站](https://x.com/sama/status/2125638790593274259)

## 深度拆解与复核

- 口径与利益：触发来源是 Sam Altman 2026-11-25 的 X 帖文（https://x.com/sama/status/2125638790593274259 ），工作台拿到的是帖文页完整文本（约 1077 字符，含页面互动计数）。这是 OpenAI 单方公告，没有客户名单、定价、时间表与第三方验证；卖方立场明确：私有推理是企业合同里最贵的合规条款，讲它能直接换客单价。为补一手口径，工作台另核了 OpenAI 的 Private Intelligence 产品页（https://openai.com/business/private-intelligence/ ）、Private Intelligence 意向登记页（https://openai.com/form/private-intelligence-interest/ ）、2026-08-19 的 ZDR 博客（https://openai.com/index/offering-zero-data-retention-for-frontier-models/ ）与开发者文档 Private Safety Processing 页（https://developers.openai.com/api/docs/guides/private-safety-processing ）；未能取回的是定价、支持的模型与端点、TEE 硬件供应商与可独立复现的验证方法。

### 一、业务切口与核心机制

- ==核心定义==：Private Inference 是 OpenAI Private Intelligence 企业套件里的推理侧隐私层：把提示与响应用机密计算（confidential computing）加严格、可验证的控制包起来，使模型处理期间的内容对 OpenAI 员工不可见。它与 ZDR（Zero Data Retention）分工不同——ZDR 管「处理完不留」，Private Inference 管「处理中不暴露」。

- 背景与归属：Private Intelligence 在 2026-09-29 的 DevDay 2026 上以预览形态亮相，当时被描述为「今秋到来」；产品页 2026-10-30 上线；ZDR with Private Safety Processing 从 2026-09-22 起分阶段向 API 客户推出；11-25 Altman 把状态推进到「少量客户测试」。这套叙事回应的是企业买家的具体焦虑：Palantir、Nvidia、Booz Allen Hamilton 等客户被报道要求更强的合同保证或限制模型使用，微软则把私有 AI 基础设施当卖点。OpenAI 在此有直接且巨大的商业利益。

- 核心实证与边界：机制上分三层。第一层是传输加密与实时防护；第二层是 attested confidential environment，进入环境前先验证运行其内的软件；第三层是安全审查不碰明文——被安全分类器转介或获批准抽样策略选中的交互，加密后写入客户控制的区域云存储（报道给出的例子是 AWS 与 Azure），OpenAI 只保留含操作元数据与存储引用的索引，随后异步管线在 hardware-attested 的 Safety Review Runtime 中解密并自动审查，人工访问被禁用，只有预定义、有界的安全信号以明文离开，详细结果加密后按原记录期限存回客户存储。加密是两层：内层是 OpenAI 管理的 HPKE，外层是客户自管的 EKM；撤销密钥授权可阻止解密，但记录不会被删除。ZDR 的承诺是处理完成后不保留提示与模型响应、不用于训练（除非客户明确选择加入）。边界同样明确：这套架构说明全部由 OpenAI 自己发布，没有第三方审计或攻击测试公开，帖文也没有给出任何量化指标。

### 二、核心数据核查、口径纠偏与工程边界

- ✅ 状态口径一致：Altman 帖文说 testing with a small group of customers，产品页把 Private Inference 标注为 preview 与 Alpha，两者不矛盾；工作台核查后确认，唯一可核的状态是「测试中」，不是「已可用」。

- ⚠️ 「ZDR 等于零副本」是误读。PSP 会把记录加密存进客户控制的存储并保留 30 天 TTL，以便自动安全审查；ZDR 的准确含义是 OpenAI 不留可读副本、人员不可访问，而不是系统里不存在数据。把两者混为一谈，会让企业误判自己的数据地图，这是本轮传播里口径漂移最大的一处。

- ⚠️ 互动计数存在二手口径冲突：帖文页显示 1.6M views，而 11-26 的部分中文与英文报道写「约 25 万次浏览、3200 多次点赞」。本工作台推断这是抓取时点与展示口径不同，不能拿任一数字当传播量级结论，只能确认这是一条高曝光公告。

- ⚠️ 「员工不可见」有条件：客户必须注册并验证存储、至少保留记录 30 天、维持存储与密钥访问配置，配置出问题要按通知修复。也就是说隐私承诺的兑现依赖客户侧运维，不是纯产品能力。

- ❌ 帖文没有任何量化证据：没有延迟开销、吞吐损失、支持模型清单、价格，也没有 TEE 硬件供应商。机密计算在加密内存与证明流程上通常有性能代价，「更强隐私让前沿 AI 对更多工作有用」是产品叙事，不是实测结论。

- 工作台测算：若 PSP 的安全审查走异步管线，单次交互的安全判定延迟会从同步路径移出，这对 agent 类长任务是有利的架构方向；但 30 天加密留存意味着企业的数据保留政策、跨境存储与密钥托管必须同步改造，否则合规部门不会签。这部分需要客户侧案例验证，目前没有。

### 三、赛道横向对比

放进赛道看，私有推理是把「合规」从销售阻力改成可定价 SKU 的一步：闭源前沿短期靠企业预算扩张，而企业预算的闸门往往是数据条款，谁能把条款产品化，谁就先拿到预算。它同时是一个控制点生意——客户买到的不只是加密，而是「数据只在客户控制的存储与密钥下被审查」的运营控制权，这与长期超额收益向独占工作流与控制点收敛的判断同向。更值得留意的是口径分裂：同样叫 privacy，厂商 A 的 ZDR、厂商 B 的私有部署、OpenAI 的 Private Inference 在「谁能看到、看多久、能否独立验证」三个维度上完全不同，跨厂商比较不能用同一个词。回复区的质疑也集中在这里：为什么不是默认开启、云端机密计算算不算真私密——这说明市场并未接受「私有等于绝对不可见」的叙事。

### 观点与可反驳条件

- ==观点==：Private Inference 的真实价值落在把企业采购中最难签的数据条款做成一个可报价的 SKU，隐私标签本身只是包装；OpenAI 会用小范围 Alpha 换大客户合同里的默认条款，并在 12 个月内把它推进到 GA 与企业套餐。

- ==推翻条件==：
  ① 到 2027 年上半年仍未给出 GA 状态、定价页与支持模型清单，说明它只是销售道具而非产品线。
  ② 出现独立第三方（客户 CISO、审计方或安全研究者）证明 attested 环境可被绕过，或客户侧密钥恢复失败导致数据不可用，隐私承诺即失效。
  ③ 主要企业客户在合同中仍要求完全本地化部署、拒绝任何经过 OpenAI 基础设施的路径，说明该架构没有解决核心担忧。

---

## 原文摘录与一手信源存证

> Sam Altman on X: "We’re now testing Private Inference, our latest offering as part of OpenAI Private Intelligence, with a small group of customers.
> — 原文摘录，文字段落 1；证据 `digest-material-8959124820a2b901f7c06c63e8beb75ed7eae0cc04e9e87f936359192bf5e14b-excerpt-1@1`

> Stronger privacy protections will make frontier AI useful for a lot more work, and business privacy is important for a healthy ecosystem. Reach out to @shekar4x if interested!
> — 原文摘录，文字段落 2；证据 `digest-material-8959124820a2b901f7c06c63e8beb75ed7eae0cc04e9e87f936359192bf5e14b-excerpt-2@1`

> We’re now testing Private Inference, our latest offering as part of OpenAI Private Intelligence, with a small group of customers.
> — 原文摘录，文字段落 3；证据 `digest-material-8959124820a2b901f7c06c63e8beb75ed7eae0cc04e9e87f936359192bf5e14b-excerpt-3@1`

一手材料：

- OpenAI begins testing Private Inference for business customers · OpenAI · [原站](https://x.com/sama/status/2125638790593274259) · [主体档案：OpenAI](../entities/companies/OpenAI.md) / [主体档案：Sam Altman](../entities/people/Sam%20Altman.md) · [本地原件](../../../raw/8959124820a2b901f7c06c63e8beb75ed7eae0cc04e9e87f936359192bf5e14b)
  材料版本 `digest-material-8959124820a2b901f7c06c63e8beb75ed7eae0cc04e9e87f936359192bf5e14b@1`；获取方式 `tg_approved_full_text`。
  > Sam Altman on X: "We’re now testing Private Inference, our latest offering as part of OpenAI Private Intelligence, with a small group of customers. — 原文提取
  > Stronger privacy protections will make frontier AI useful for a lot more work, and business privacy is important for a healthy ecosystem. Reach out to @shekar4x if interested! — 原文提取

归属与范围：Sam Altman 2026-11-25 在 X 宣布 OpenAI 以少量企业客户测试 Private Inference（属 OpenAI Private Intelligence），机制上是机密计算加可验证控制，并在推理期间隔离提示与响应；配套 ZDR 与 Private Safety Processing 让自动安全审查不向员工暴露明文。官方页面同期标注 Alpha/preview，定价、支持模型、TEE 供应商与独立验证方式均未公布。

来源缺口：

- `not_disclosed`：Private Inference 的定价、支持的模型与 API 端点未公布 [线索](https://openai.com/business/private-intelligence/)
- `not_disclosed`：机密计算所用 TEE 硬件供应商与延迟、吞吐开销未披露 [线索](https://openai.com/business/private-intelligence/)
- `pending_verification`：OpenAI 未提供第三方审计结论或可独立复现的 attestation 验证方法 [线索](https://openai.com/form/private-intelligence-interest/)

[返回赛道总览](../赛道总览.md#digest-8959124820a2b901) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
