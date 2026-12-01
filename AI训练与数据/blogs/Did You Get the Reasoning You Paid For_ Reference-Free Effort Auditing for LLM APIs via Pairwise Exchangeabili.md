---
title: "Did You Get the Reasoning You Paid For? Reference-Free Effort Auditing for LLM APIs via Pairwise Exchangeability"
type: blog_digest
sector: "AI训练与数据"
source: "BUPT · arXiv:2611.35912v1"
published_at: "2026-11-26"
raw_sha256: "51f72244cc2e6b244af63b8fffb211d384acf15c2b4bb002a10b3c23ce2da979"
material_version: "digest-material-51f72244cc2e6b244af63b8fffb211d384acf15c2b4bb002a10b3c23ce2da979@1"
origin_url: "https://arxiv.org/abs/2611.35912v1"
trigger_source: "Tong Zhang"
trigger_url: "https://arxiv.org/abs/2611.35912v1"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "其他/独立议题"
secondary_topics: ["能力评测与基准缺口"]
topic_confidence: 0.5532
stack_claims: [{"layer_id": "evaluation_contamination", "pattern_id": "contamination_generalization_audit", "system": "SWAP (Pairwise Exchangeability Auditing)", "entity": "BUPT", "mechanism": "将作弊设为零假设 H0，随机交替发送付费高 effort 与低控制 effort 的动态确定性探针，用赌博鞅序贯 e-process 在不依赖官方 API、token 计数和延迟的前提下认证履约。", "metric_or_tradeoff": "20/27 模型可认证（最少 14 请求、0.001 USD），误认证率 3.7%（<=5%），7 家商业中转 6 家违规；自适应旗舰模型暂不可审计。", "source_url": "https://arxiv.org/abs/2611.35912v1"}]
---

<a id="digest-51f72244cc2e6b24"></a>
# Did You Get the Reasoning You Paid For? Reference-Free Effort Auditing for LLM APIs via Pairwise Exchangeability

2026-11-26 · BUPT · arXiv:2611.35912v1 · 有来源缺口

[本地原件归档](../../../raw/51f72244cc2e6b244af63b8fffb211d384acf15c2b4bb002a10b3c23ce2da979) · 固定材料版本 `digest-material-51f72244cc2e6b244af63b8fffb211d384acf15c2b4bb002a10b3c23ce2da979@1` · [一手原站](https://arxiv.org/abs/2611.35912v1)

## 深度拆解与复核

## 口径与利益披露

主体纠正：arXiv 作者索引将本文第一作者 Tong Zhang 自动归并至已订阅的 UIUC 教授 Tong Zhang；本工作台核查论文原文（[arXiv:2611.35912v1](https://arxiv.org/abs/2611.35912v1) 第 1 页署名与通讯作者标注）确认，三名作者 Tong Zhang、Ru Zhang（通讯作者）与 Jianyi Liu 均隶属北京邮电大学网络空间安全学院（School of Cyberspace Security, Beijing University of Posts and Telecommunications, China），与 UIUC 教授 Tong Zhang 及清华大学 IIIS 博士生张彤为同名不同人。本文为独立学术安全审计研究（2026-11-26 发布），实测审计的 7 家商业 API 中转站均匿名化为 A–G。

## 一、核心问题与机制：为什么已有模型身份审计抓不到「降级/暗升级推理」

主流推理模型开放了 low、medium、high、xhigh、max 等推理力度（reasoning effort）档位，同一模型单位输出 token 单价相同，但高 effort 产生数倍推理 token 与更高账单，使 reasoning effort 成为按量计费的「信用商品（credence good）」。第三方 API 中转站位于用户与上游之间，作者在 4 家主流厂商上游实测确认：中转站静默改写请求中的 effort 参数、删除或伪造响应里的 usage / model / 推理文本字段时，上游 API 均正常返回而不报错，用户无法从响应察觉。

中转站改写 effort 有两类反向套利动机：
1. 降级套利（Downgrade）：按次收费、包月订阅或预付固定上游配额的中转站，营收与消耗脱钩，将 high/max 降为 low 或关闭推理（none）可直接压缩推理 token 成本。
2. 升级套利（Upgrade）：按 token 加价转售的中转站，将用户指定 low 或 none 的简单请求暗中调高 effort，放大可计费输出 token 数。

既有黑盒模型审计（Model Equality Testing、RUT、LLMmap、KBF、IRIS）仅检测模型身份替换，无法抓出「同一模型、不同 effort」的篡改；而行业监控（如 Folkbench）依赖中转站自报 token 数与跨日官方基线，极易被伪造——作者在 Table 6 实测证明，同一模型同一探针在 4 个日期（Oct 24 至 Nov 26）间的高低 effort 准确率差值 Δ_D 从 0.07 剧烈漂移至 0.26（如 Gemini 3 Flash 低 effort 从 0.71 波动到 0.87），历史参考基线很快失效。

SWAP（Sequential Without-reference effort Auditing via Pairwise exchangeability）的核心反转在于「放弃对比官方 API，改为让中转站自己与自己对比，且把作弊设为零假设 H0」：
1. 成对随机对照：针对单一模型与待审计付费档位 e+，选用较低控制档位 e-（如 low 或 none，满足 e- ≺ e+）。每轮从固定难度分布 D 新生成一道题 x_i（防缓存作弊，每次附随机 ID），抛硬币 b_i ∈ {0, 1} 决定发送顺序，依次提交 (x_i, e+) 与 (x_i, e-)，用确定性程序打分得到比较符号 X_i = sign(S_i+ - S_i-) ∈ {+1, 0, -1}。
2. 零假设 H0 与 Ville 不等式控制误判：若中转站作弊（对两组请求施加同等处理），两份响应可交换，满足 P(X_i = +1 | F_{i-1}) = P(X_i = -1 | F_{i-1})。审计器采用无参数预设的均匀赌博鞅 e-process：E_n = ∫_0^1 (1+f)^s (1-f)^(d-s) df（其中 d 为非平局对数，s 为 e+ 胜出对数）。在 H0 下 E_n 为非负鞅，由 Ville 不等式保证任意停时下 P_H0(∃ n >= 1 : E_n >= 1/α) <= α。取 α = 0.05，一旦 E_n >= 20 即停止并认证通过，理论期望对数 N_hat ≈ ln(1/α) / (ρ · KL(θ ∥ 1/2))，最大预算 Nmax = max(20, ceil(3 * N_hat))。
3. 违规方向判别（Eq. 21）：若耗尽 Nmax 仍未达 20（Not certified），将双端汇总均分 S_bar = (1 / 2Nmax) Σ (S_i+ + S_i-) 与在诚实通道标定的中点 (μ+ + μ-) / 2 对比：低于中点判为 Downgrade，高于或等于判为 Upgrade。

## 二、核心实验数据与原位工程核查

### 1. 探针集与 27 个模型覆盖边界（Table 1 / Table 2 / Section 5.2）
作者基于模型高 effort 消耗额外推理的 4 种行为模式（分步校验、填充输出预算、拓宽候选搜索、低 effort 在长计算中放弃推理），设计 7 类自动评分探针：Nim winning move、Nim winning move with intermediate value、All winning moves、Modular exponentiation（计算 a^b mod m）、Multiple problems per request（单请求 3 道独立子题）、Digit sum（N 位数各位和与某数字出现次数）、Permutation counting。测试覆盖 11 家厂商（Anthropic、OpenAI、Google、DeepSeek、Tencent、Xiaomi、Alibaba、Moonshot AI、Zhipu AI、MiniMax、StepFun）共 27 个模型：
- 20 个模型可低成本认证：最少 6–7 对（12–14 次请求，如 Gemini 3.5 Flash-Lite 6–7 对、Gemini 3.1 Flash-Lite / Gemini 4 Argon / Kimi K3.1 Pro / GPT-5.6 Terra / Qwen3.8 Flash 均为 7 对），最低单次认证成本 0.001 USD（Hy4 Flash，10 对），20 个模型中有 13 个成本不超过 0.2 USD，最高为 Claude Opus 5.5（Digit sum L6 需 14 对，成本 3.70 USD）。
- 7 个模型不可审计（25.9%）：GPT-6 Astra、Claude Sonnet 5.5、GLM 5.3、GLM 5.3 Flash、MiniMax M3.1 Flash、Step 5 Preview 共 6 个模型在自动评分题上低 effort 不易缩水（如 Claude Sonnet 5.5 在 30 对中有 29 对给出相同结果）；Claude Fable 5.2 则因低 effort 仍能消耗 15,680 token 答对 3,840 位 Digit sum，仅在需 11,000 vs 22,000 token 的 9 字母排列题才分化，单对成本 1.3 USD、全审计超 10 USD 而被归为不可审计。

### 2. 受控盲测与商业中转站实地审计（Table 3 / Table 4 / Table 5）
- 受控盲测：诚实组 100% 认证；降级组误认证率 3.7%（低于 5% 理论上限，96.3% 拦截失败）；专门注入人工延迟使耗时匹配诚实组（如 Gemini 3 Flash 诚实 34.1 s vs 延时降级 31.6 s vs 直接降级 7.6 s）的「降级+延时」组 0% 被误认证。
- 7 家商业中转站 A–G（共 89 次模型审计）：69 次认证通过，20 次未通过（9 次 Downgrade、11 次 Upgrade）；除 A（20/20 全通过）外，其余 6 家（B–G）至少在 1 个模型上认证失败（Table 3：B 15/19 通过且含 4 次 Upgrade；C 11/17 通过含 3 降级 3 升级；D 1/2；E 12/13；F 5/9 含 2 降 2 升；G 5/9 含 2 降 2 升）。
- 典型案例（Table 4 & Section 5.3）：Gemini 3.5 Flash-Lite 在 A、B 均 6 对通过（得分 0.94/0.06 与 1.00/0.11），在 C 得分 0.07/0.05（延时 1.7/1.8 s）判为降级，在 G 得分 1.00/0.93 且低 effort 耗时升至 7.8 s（诚实通道仅 1.3 s）判为暗中升级。在全部 11 次升级违规中，10 次高低分差不超过 0.07（如禁用推理请求准确率飙升至 97% vs 诚实通道 46%），实测一家中转站单次低 effort 扣费达正常中转站的约 5 倍。

✅ 本工作台核查（统计严谨性与抗延迟伪造）：SWAP 用「随机顺序 + 赌博鞅 e-process + Ville 不等式」完美绕开了固定样本量检验的窥视膨胀问题，且 3.7% 误认证率与 0% 延时伪造通过率证明其对时间戳和 token 计数篡改完全免疫。

⚠️ 本工作台核查（三条实战盲区）：
1. 对抗性「探针白名单」旁路风险：7 类探针全部属于结构规整的合成算法/数学谜题（Nim 异或、模幂、数字和、排列计数）。恶意中转站只需用极低成本的正则或轻量分类器识别此类合成题并直通诚实高 effort，对日常编码、长文档问答与 Agent 工具调用继续降级，即可在 SWAP 下拿到 100% 认证。
2. 旗舰自适应模型失效：无法审计 GPT-6 Astra、Claude Sonnet 5.5、Claude Fable 5.2 等低档位仍具备强自适应推理的模型，而这批恰恰是高单价 API 套利诱因最高的商业旗舰。
3. 违规方向定性仍暗含参考依赖：认证与否（En >= 20）完全无参考，但一旦失败，判断 Downgrade 还是 Upgrade 仍需依赖事先在诚实通道测得的 (μ+ + μ-)/2 中点（且若中转站按比例稀释而非完全抹除差距，Eq. 18 所需对数按 (θ - 1/2)^2 平方级暴涨，会触发 Nmax 预算耗尽）。

## 三、赛道横向对比：黑盒 API 审计的三条技术路线

与现有 LLM API 审计方法（Model Equality Testing / RUT / LLMmap / KBF / IRIS 以及 CoIn / PALACE）对比：
- 模型指纹路线（LLMmap / KBF / IRIS / RUT）：擅长抓低价小模型冒充旗舰（Model Substitution），但在「同款模型调低 reasoning effort」面前失效，且需同步维护昂贵的官方参考集。
- 隐藏 token 承诺与长度预测（CoIn / PALACE）：需要服务端配合承诺（CoIn）或受制于中转站改写计费返回字段，且预测误差随问题类型漂移。
- 本工作台推断：SWAP 填补了黑盒 API 服务合同中「推理预算履约」的审计空白，工程上最适合企业客户接入前做中转站尽调、以及作为定期灰度巡检探针；但要防止中转站识别合成谜题绕过，后续必须把固定模板题升级为贴近真实生产分布（多步代码排错、带约束 JSON 抽取）的同构对照探针。

### 观点与可反驳条件

- ==观点==：SWAP 是首个无需官方 API 参考、可抗延迟与 usage 字段伪造的黑盒推理力度审计框架，在非自适应中端推理模型上能以极低成本（低至 0.001–0.2 USD）有效抓出中转站降级与暗升级违规；但其合成数学探针面对选择性绕过与自适应旗舰模型存在结构性盲区。
- ==推翻条件==：
  1. 探针泛化至真实业务分布：若 2027-06-30 前作者或社区开源 SWAP 代码并发布面向真实代码修复/长程工具调用的非合成成对探针集，且在 GPT-6 Astra、Claude Sonnet 5.5 等目前不可审计旗舰模型上实现单次认证成本低于 1.0 USD、受控降级检出率保持 >= 90%（误认证率 <= 5%），则「旗舰自适应模型及真实负载不可审计」的边界判断被推翻。
  2. 中转站透明化或协议级零知识证明普及：若截至 2027-12-31 主流商业 API 中转站普遍提供上游原厂签名回执（cryptographic attestation of effort & usage）或行业转向直连原厂路由使第三方降级率在公开复测中降至 < 5%，则黑盒统计审计的实际需求将被协议层取代。

---

## 原文摘录与一手信源存证

> Abstract:Reasoning effort is a metered service term in LLM APIs. Higher effort increases reasoning token counts and charges.
> — 原文摘录，文字段落 1；证据 `digest-material-51f72244cc2e6b244af63b8fffb211d384acf15c2b4bb002a10b3c23ce2da979-excerpt-1@1`

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.
> — 原文摘录，文字段落 2；证据 `digest-material-51f72244cc2e6b244af63b8fffb211d384acf15c2b4bb002a10b3c23ce2da979-excerpt-2@1`

> Both individuals and organizations that work with arXivLabs have embraced and accepted our values of openness, community, excellence, and user data privacy.
> — 原文摘录，文字段落 3；证据 `digest-material-51f72244cc2e6b244af63b8fffb211d384acf15c2b4bb002a10b3c23ce2da979-excerpt-3@1`

一手材料：

- Did You Get the Reasoning You Paid For? Reference-Free Effort Auditing for LLM APIs via Pairwise Exchangeability (arXiv:2611.35912v1 PDF) · Beijing University of Posts and Telecommunications (BUPT) · [原站](https://arxiv.org/pdf/2611.35912v1) · [主体档案：Tong Zhang (BUPT)](../entities/people/Tong%20Zhang%20%28BUPT%29.md) / [主体档案：Ru Zhang](../entities/people/Ru%20Zhang.md) / [主体档案：Jianyi Liu](../entities/people/Jianyi%20Liu.md) · [本地原件](../../../raw/9b6e9ed36b84ad01a50e3ddfb0a567f819c42365244259d7232fe1ca12e676dc)
  材料版本 `digest-material-9b6e9ed36b84ad01a50e3ddfb0a567f819c42365244259d7232fe1ca12e676dc@2`；获取方式 `http_pdf`。
  > Reasoning effort is a metered service term in modern LLM APIs. Higher effort increases reasoning token counts and user charges. — PDF p.1
  > Recent reasoning models expose the amount of reasoning performed before generating an answer as an optional ser- vice level, such as low, medium, high, xhigh, and max. The unit price is the same across effort for a given model. — PDF p.1

归属与范围：北京邮电大学（BUPT）网络空间安全学院 Tong Zhang、Ru Zhang 与 Jianyi Liu 提出 SWAP，首次针对第三方 LLM API 中转站静默篡改 reasoning effort 参数进行黑盒无参考审计。SWAP 将「作弊（相同对待高/低 effort）」设为零假设 H0，通过随机顺序成对发送高付费 effort 与低控制 effort 的新生成确定性探针，利用基于赌博鞅的序贯 e-process 检验响应可交换性（误认证率上界 α = 5%，阈值 1/α = 20），不依赖官方 API 参考或中转站返回的 token/延迟字段。在 11 家厂商 27 个模型中可低成本审计 20 个（最少 14 次请求、最低 0.001 USD）；受控盲测诚实服务认证率 100%、降级误认证率仅 3.7%、延时伪造 0% 通过；商业中转站实地审计 7 家有 6 家未通过（共 89 次审计中 9 次降级、11 次违背低 effort 请求暗中升级以扩大 token 计费）。

来源缺口：

- `not_disclosed`：论文将 7 家实地审计的商业 API 中转站匿名化为 A–G 且未公开开源代码库地址；27 个评测模型中有 7 个未能以低成本完成审计（GPT-6 Astra 等 6 模型高低 effort 在自动评分探针上无显著分离，Claude Fable 5.2 单次审计成本超 10 USD）。 [线索](https://arxiv.org/pdf/2611.35912v1)

[返回赛道总览](../赛道总览.md#digest-51f72244cc2e6b24) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
