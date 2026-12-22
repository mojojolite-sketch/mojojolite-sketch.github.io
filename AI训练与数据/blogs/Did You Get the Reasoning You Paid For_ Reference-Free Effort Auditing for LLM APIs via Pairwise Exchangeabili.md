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
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "evaluation_contamination", "pattern_id": "contamination_generalization_audit", "system": "SWAP (Pairwise Exchangeability Auditing)", "entity": "BUPT", "mechanism": "将作弊设为零假设 H0，随机交替发送付费高 effort 与低控制 effort 的动态确定性探针，用赌博鞅序贯 e-process 在不依赖官方 API、token 计数和延迟的前提下认证履约。", "metric_or_tradeoff": "20/27 模型可认证（最少 14 请求、0.001 USD），误认证率 3.7%（<=5%），7 家商业中转 6 家违规；自适应旗舰模型暂不可审计。", "source_url": "https://arxiv.org/abs/2611.35912v1"}]
---

<a id="digest-51f72244cc2e6b24"></a>
# Did You Get the Reasoning You Paid For? Reference-Free Effort Auditing for LLM APIs via Pairwise Exchangeability

2026-11-26 · BUPT · arXiv:2611.35912v1 · 有来源缺口

[本地原件归档](../../../raw/51f72244cc2e6b244af63b8fffb211d384acf15c2b4bb002a10b3c23ce2da979) · 固定材料版本 `digest-material-51f72244cc2e6b244af63b8fffb211d384acf15c2b4bb002a10b3c23ce2da979@1` · [一手原站](https://arxiv.org/abs/2611.35912v1)

## 观点

- 观点：==SWAP 用成对可交换检验与赌博鞅 e-process 替代官方比对，低样本审计推理 API 降级与暗升级==。
- 定义：推理力度（reasoning effort）审计核验中转站是否如实执行档位，防范降档省成本或暗升档放大计费。
- 背景与归属：arXiv:2611.35912v1（2026-11-26），作者 Tong Zhang、Ru Zhang（通讯作者）与 Jianyi Liu 均属北京邮电大学网络空间安全学院（BUPT），与 UIUC Tong Zhang、清华 IIIS 张彤同名不同人，测 7 家中转站 A–G。

## 问题定义与 SWAP 机制

主流推理模型开放 low/medium/high/xhigh/max 多档 reasoning effort。输出 token 单价一致，高 effort 生成数倍推理 token，使其成为信用商品（credence good）。4 厂商实测改写 effort 或伪造 usage/model/推理文本均不报错，催生 Downgrade（包月/按次/固定配额降档省成本）与 Upgrade（按 token 加价暗升档放大计费）。Model Equality Testing、RUT、LLMmap、KBF、IRIS 只测模型替换；Folkbench 依赖自报 token 与跨日基线，Table 6 显示 Oct 24 至 Nov 26 同模型同探针高低 effort 准确率差 $\Delta_D$ 从 0.07 漂移至 0.26（Gemini 3 Flash 低 effort 由 0.71 升至 0.87）。

SWAP（Sequential Without-reference effort Auditing via Pairwise exchangeability）让中转站自比并设作弊为零假设 $H_0$：每轮从 $D$ 生成随机 ID 题 $x_i$，抛硬币 $b_i$ 定序发 $(x_i, e_+)$ 与 $(x_i, e_-)$，程序打分得 $X_i \in \{+1, 0, -1\}$。采用均匀赌博鞅 $E_n = \int_0^1 (1+f)^s (1-f)^{d-s} df$，由 Ville 不等式保任意停时误认证率 $\le \alpha=0.05$，$E_n \ge 20$ 即过；预算 $N_{\max} = \max(20, \lceil 3 \hat{N} \rceil)$。耗尽未过时以均分 $\bar{S}$ 对比诚实中点 $(\mu_+ + \mu_-)/2$ 判 Downgrade 或 Upgrade。

| 路线 | 代表方法 | 检测目标 | 基线依赖 | 抗漂移能力 |
| --- | --- | --- | --- | --- |
| 指纹 | LLMmap/KBF/IRIS/RUT | 模型替换 | 需指纹库 | 不测 effort |
| 长度预测 | CoIn/PALACE | 长度与计费 | 需历史分布 | 易受版本波动 |
| 跨日基线 | Folkbench | 能力波动 | 依赖自报 | 弱（0.07→0.26） |
| 序贯鞅 | SWAP | 降级与暗升级 | 认证无参考 | 强（$\le 0.05$） |

## 27 模型实测与商业中转站盲测

7 类自动评分探针（Nim winning move、Nim with intermediate value、All winning moves、Modular exponentiation、Multiple problems per request、Digit sum、Permutation counting）覆盖 11 厂商（Anthropic、OpenAI、Google、DeepSeek、Tencent、Xiaomi、Alibaba、Moonshot AI、Zhipu AI、MiniMax、StepFun）27 模型（Table 1/2）。20 模型可低成本认证：最少 6–7 对（12–14 请求，Gemini 3.5 Flash-Lite 6–7 对；Gemini 3.1 Flash-Lite/Gemini 4 Argon/Kimi K3.1 Pro/GPT-5.6 Terra/Qwen3.8 Flash 均 7 对），最低单次 \$0.001（Hy4 Flash，10 对），13 模型 $\le$ \$0.2，最高 Claude Opus 5.5（Digit sum L6，14 对，\$3.70）。7 模型不可审计（25.9%）：GPT-6 Astra、Claude Sonnet 5.5（30 对中 29 对相同）、GLM 5.3、GLM 5.3 Flash、MiniMax M3.1 Flash、Step 5 Preview，及 Claude Fable 5.2（低 effort 耗 15,680 token 答对 3,840 位 Digit sum，9 字母排列耗 11,000 vs 22,000 token，单对 \$1.3、全审计超 \$10）。

盲测（Table 3/4/5）：诚实组 100% 通过，降级组误认证 3.7%（<5%，96.3% 拦截失败），降级+延时组（Gemini 3 Flash 34.1s vs 31.6s vs 7.6s）0% 误认证。A–G 站 89 次审计：69 过、20 败（9 Downgrade、11 Upgrade）；仅 A（20/20）全过，B 15/19（4 Upgrade）、C 11/17（3 降 3 升）、D 1/2、E 12/13、F 5/9（2 降 2 升）、G 5/9（2 降 2 升）。Gemini 3.5 Flash-Lite 在 A/B 6 对过（0.94/0.06、1.00/0.11），C 0.07/0.05（1.7/1.8s）判降级，G 1.00/0.93 且低 effort 7.8s（诚实 1.3s）判暗升级；11 次升级中 10 次分差 $\le 0.07$（如禁用推理请求准确率飙升至 97% vs 诚实通道 46%），一站低 effort 扣费达正常约 5 倍。

## 交叉核查与口径边界

- 本工作台核查：三作者均属 BUPT 网络空间安全学院，与 UIUC Tong Zhang 及清华 IIIS 张彤无关；27 模型、89 次审计与 \$0.001–\$3.70 成本与 Table 1–6 一致。
- 本工作台推断：三条实战盲区：合成数学探针易被白名单旁路；GPT-6 Astra、Claude Sonnet 5.5、Claude Fable 5.2 等旗舰自适应模型不可审计；违规方向仍依赖中点 $(\mu_+ + \mu_-)/2$，按比例稀释将致样本量按 $(\theta-1/2)^2$ 倒数暴涨。

---

## 原文摘录与一手信源存证

> Abstract:Reasoning effort is a metered service term in LLM APIs. Higher effort increases reasoning token counts and charges.
> — 原文摘录，文字段落 1；证据 `digest-material-51f72244cc2e6b244af63b8fffb211d384acf15c2b4bb002a10b3c23ce2da979-excerpt-1@1`

> arXivLabs is a framework that allows collaborators to develop and share new arXiv features directly on our website.
> — 原文摘录，文字段落 2；证据 `digest-material-51f72244cc2e6b244af63b8fffb211d384acf15c2b4bb002a10b3c23ce2da979-excerpt-2@1`

> Both individuals and organizations that work with arXivLabs have embraced and accepted our values of openness, community, excellence, and user data privacy.
> — 原文摘录，文字段落 3；证据 `digest-material-51f72244cc2e6b244af63b8fffb211d384acf15c2b4bb002a10b3c23ce2da979-excerpt-3@1`

一手材料：

- Did You Get the Reasoning You Paid For? Reference-Free Effort Auditing for LLM APIs via Pairwise Exchangeability (arXiv:2611.35912v1 PDF) · Beijing University of Posts and Telecommunications (BUPT) · [原站](https://arxiv.org/pdf/2611.35912v1) · [主体档案：Jianyi Liu](../entities/people/Jianyi%20Liu.md) / [主体档案：Ru Zhang](../entities/people/Ru%20Zhang.md) / [主体档案：Tong Zhang (BUPT)](../entities/people/Tong%20Zhang%20%28BUPT%29.md) · [本地原件](../../../raw/9b6e9ed36b84ad01a50e3ddfb0a567f819c42365244259d7232fe1ca12e676dc)
  材料版本 `digest-material-9b6e9ed36b84ad01a50e3ddfb0a567f819c42365244259d7232fe1ca12e676dc@2`；获取方式 `http_pdf`。
  > Reasoning effort is a metered service term in modern LLM APIs. Higher effort increases reasoning token counts and user charges. — PDF p.1
  > Recent reasoning models expose the amount of reasoning performed before generating an answer as an optional ser- vice level, such as low, medium, high, xhigh, and max. The unit price is the same across effort for a given model. — PDF p.1

归属与范围：北京邮电大学（BUPT）网络空间安全学院 Tong Zhang、Ru Zhang 与 Jianyi Liu 提出 SWAP，首次针对第三方 LLM API 中转站静默篡改 reasoning effort 参数进行黑盒无参考审计。SWAP 将「作弊（相同对待高/低 effort）」设为零假设 H0，通过随机顺序成对发送高付费 effort 与低控制 effort 的新生成确定性探针，利用基于赌博鞅的序贯 e-process 检验响应可交换性（误认证率上界 α = 5%，阈值 1/α = 20），不依赖官方 API 参考或中转站返回的 token/延迟字段。在 11 家厂商 27 个模型中可低成本审计 20 个（最少 14 次请求、最低 0.001 USD）；受控盲测诚实服务认证率 100%、降级误认证率仅 3.7%、延时伪造 0% 通过；商业中转站实地审计 7 家有 6 家未通过（共 89 次审计中 9 次降级、11 次违背低 effort 请求暗中升级以扩大 token 计费）。

来源缺口：

- `not_disclosed`：论文将 7 家实地审计的商业 API 中转站匿名化为 A–G 且未公开开源代码库地址；27 个评测模型中有 7 个未能以低成本完成审计（GPT-6 Astra 等 6 模型高低 effort 在自动评分探针上无显著分离，Claude Fable 5.2 单次审计成本超 10 USD）。 [线索](https://arxiv.org/pdf/2611.35912v1)

[返回赛道总览](../赛道总览.md#digest-51f72244cc2e6b24) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
