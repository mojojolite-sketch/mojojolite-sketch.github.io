---
title: "Jev Explained: How TypeSafe's System One Model Fits into Your Agents - YouTube"
type: blog_digest
sector: "AI应用与开发工具"
source: "LangChain × TypeSafe AI"
published_at: "not_disclosed"
raw_sha256: "fc7e6b30921b46da0c282de86d4741f3b28af96f8d89522b77ed4474e5d8b97a"
material_version: "digest-material-fc7e6b30921b46da0c282de86d4741f3b28af96f8d89522b77ed4474e5d8b97a@1"
origin_url: "https://www.youtube.com/watch?v=0vz5slHWAp8"
trigger_source: "微信公众号"
trigger_url: "https://www.youtube.com/watch?v=0vz5slHWAp8"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "沙盒、推理与状态基建"
secondary_topics: ["企业交付、评测与FDE治理"]
topic_confidence: 0.399
doc_kind: "dialogue"
research_lens: "tech_arch"
origin_domain: "youtube"
stack_claims: [{"layer_id": "model_inference_routing", "pattern_id": "custom_rl_low_latency", "system": "Jev (System One Model)", "entity": "TypeSafe AI", "mechanism": "以专用架构、并行采样器与 RLCD 替代自回归文本生成，对非结构化 state 并行求值 Choice/Score/Noul/Box 四类强类型概率原语", "metric_or_tradeoff": "输入 0.042 美元/MTok（输出免费），延迟 70-500ms；官方工作流快 193.6x 且 0% 类型错误，但不支持文本生成、长上下文精度下降", "source_url": "https://typesafe.ai/blog/introducing-system-one-models-and-jev"}, {"layer_id": "verification_gate", "pattern_id": "cost_weighted_gym_verifier", "system": "LangSmith Jev-as-a-Judge & AutoModeMiddleware", "entity": "LangChain", "mechanism": "通过 langchain-typesafe 在 Agent 循环部署路由与工具门控中间件，并在 LangSmith Evals 对在线轨迹并行评分告警", "metric_or_tradeoff": "5 案例×100 次均价 0.00035 美元、均时 0.44s、方差 0.0000149（低 92-913x）；样本单一、无文字理由且误判会高频放大", "source_url": "https://www.langchain.com/blog/jev-agent-evals-langsmith"}]
---

<a id="digest-fc7e6b30921b46da"></a>
# Jev Explained: How TypeSafe's System One Model Fits into Your Agents - YouTube

发布日期未知 · LangChain × TypeSafe AI · 有来源缺口

[本地原件归档](../../../raw/fc7e6b30921b46da0c282de86d4741f3b28af96f8d89522b77ed4474e5d8b97a) · 固定材料版本 `digest-material-fc7e6b30921b46da0c282de86d4741f3b28af96f8d89522b77ed4474e5d8b97a@1` · [一手原站](https://www.youtube.com/watch?v=0vz5slHWAp8)

## 深度拆解与复核


<!-- primary-visual-gallery:begin -->
![原站原图](assets/auto_web_fc7e6b30_fig1.webp)
![原站原图](assets/auto_web_fc7e6b30_fig2.webp)
![原站原图](assets/auto_web_fc7e6b30_fig3.webp)
![原站原图](assets/auto_web_fc7e6b30_fig4.webp)
![原站图表 · How an autoregressive LLM and a System One Model (Jev) answer the same question.](assets/auto_web_fc7e6b30_fig5.webp)
![原站图表 · How an LLM Judge generates structured results for an eval.](assets/auto_web_fc7e6b30_fig6.webp)
![原站原图](assets/auto_web_fc7e6b30_fig7.webp)
![原站原图](assets/auto_web_fc7e6b30_fig8.webp)
![原站原图](assets/auto_web_fc7e6b30_fig9.webp)
<!-- primary-visual-gallery:end -->

### 一、业务切口与核心机制

立场与利益相关标注：本访谈发布于 @LangChain 官方频道，主持人 Sydney Runkle（LangChain 开源产品经理）代表 Agent 框架与 LangSmith Evals 平台方，有推动多模型集成与 LangSmith 在线评测流量的生态激励；受访人 Sasha Sheng（TypeSafe AI 联合创始人兼 COO）代表模型与数据研发方，在刚完成 A 轮融资阶段具备展示 Jev 速度、成本与零类型错误优势的商业诉求。双方存在联合推广 langchain-typesafe 与 LangSmith 商业生态的共同利益。

本工作台判断：TypeSafe AI 推出的 Jev（System One Model Fits 体系代表模型）将 Agent 控制流中占高频比重的是非判断、路由分发、评分打标与危险操作门控从昂贵的自回归文本生成中剥离，重塑为直接返回校准概率与置信度的软件原生函数调用。

根据视频章节脉络（Meet Sasha Sheng、Why TypeSafe built Jev、Build prod, not God、How Jev returns typed answers with confidence、How to set confidence thresholds、When to use Jev vs an LLM、How to break a problem down for Jev、Context engineering for Jev、Using Jev inside the agent loop、Jev as a judge for online evals、Self-consistency and upgrading Jev、Multimodal input and bounding boxes）与一手技术文档，核心工程机制如下：
- 放弃文本生成与自回归解码：传统 LLM（经 RLHF 或 RLVR 训练）面向人类对话优化，即便开启 JSON 模式也需逐 token 顺序采样并依赖外部解析，且易出现模式坍缩与过度自信；Jev 通过专用模型架构、并行采样器与 RLCD（Reinforcement Learning for Calibrated Decisions）训练，接收非结构化 state 与强类型问题后一次性并行求值，从数学结构上消除格式错误与文本幻觉，参见 [TypeSafe AI 首发技术博客](https://typesafe.ai/blog/introducing-system-one-models-and-jev) ✅。
- 四类原子原语与 Context 隔离组合：据 [TypeSafe 官方文档](https://docs.typesafe.ai/)，Jev 暴露 Choice（多选分类及概率分布、最高支持 255 个选项）、Score（有序量表打分与期望值）、Noul（0-1 布尔概率判断）及 Jev 1.14.0 新增的 Box（Multimodal 图像目标边界框定位）。同一请求内的多个问题对同一份 Context 彼此隔离并行求值，追加条件几乎不增加推理延迟，工程上要求将复杂复合问题拆分为原子直觉判断并在代码中加权组合，并配合置信度阈值与 Self-consistency 自洽校验决定自动执行或人工升级 ✅。
- 嵌入 Agent Harness 的三层位置：结合 LangChain 同期「Building Agent Harnesses / How We Tested Jev / Inside LangChain」系列及 [Building a Harness with Jev](https://www.langchain.com/blog/building-a-harness-with-jev)，Jev 作为 Agent Eval Judge 与运行期门控嵌入执行主干外围：① 前置模型路由（ModelRouterMiddleware），在廉价快模型与强推理模型间动态分流；② 运行时 Guardrails 工具门控（AutoModeMiddleware），在执行高危工具前百毫秒级拦截越权或注入动作；③ LangSmith Evals 在线轨迹评分，对生产追踪做 PII 泄漏与质量评估 ✅。

### 二、核心数据核查、口径纠偏与合规/工程边界

1. 价格与端到端延迟口径（TypeSafe AI 官方披露 vs 生产案例）：
- 定价机制：TypeSafe AI 官方公布 Jev 输入价格为每十亿 token 42 美元（合 \$0.042/MTok），输出完全免费，对比 Claude Fable 5.1 输入价格低 238 倍；官方博客主动承认目前无法证明该价格不含前期补贴，长期单位经济性有待规模验证 ⚠️（来源：[Introducing System One Models & Jev](https://typesafe.ai/blog/introducing-system-one-models-and-jev)）。
- 首页 193.6x 加速与 444.6x 降本的受控边界：TypeSafe AI 首页展示单样例开销 \$0.000081、耗时 0.114 秒对比基准 LLM 的 \$0.013880、耗时 8.566 秒；公告 Nuance 章节披露该对比取自美西本地测试的 4 个内部工作流上限，参照基准为 GPT-6 Astra 与 Fable 5.1 均值，且对照组通过 System One LLM 包装器强制输出概率分布，属于对传统 LLM 最不利的基准设定 ⚠️（来源：[Introducing System One Models & Jev](https://typesafe.ai/blog/introducing-system-one-models-and-jev)）。
- 第三方生产案例交叉印证：AI 招聘代理平台 Jack & Jill 于 2026-10-07 披露在 10 天内用 Jev 全面替换候选人初筛链路中的 Gemini 3.1 Flash Lite（官网挂牌价输入 \$0.25/MTok、输出 \$1.50/MTok），在 150 个真实岗位回放测试中，每千名候选人初筛成本由 \$0.755 降至 \$0.092（降幅 88%），中位耗时由 20.3 秒降至 10.3 秒（提速约 2 倍），入围召回率从 93.9% 微升至 94.6%（90% 置信区间 -0.4 至 +1.8 个百分点，差异不具统计显著性），排序 AUC 由 0.924 升至 0.933，按当前量级年省 26.5 万美元、计入增长预期未来 12 个月省 50 万美元 ✅（来源：[Jack & Jill 生产案例](https://typesafe.ai/blog/jack-jill-jev-case-study)）。本工作台核查：在真实生产环境替代轻量模型时，Jev 经济性接近 8x-9x 降本与 2x 提速，显著低于官网极限宣称的数百倍。

2. LangSmith 在线评测器独立实测与方差边界：
- LangChain 作者 Daniel Shea 与 Seán Roche 在 Deep Agents（0.7.15）天气查询代理的 5 条固定轨迹上各重放 100 次（共计 500 次二分类判决）对比 Jev（langchain-typesafe 0.0.1a2）、GPT-5.6 Luna、GPT-5.6 Terra 与 Claude Sonnet 4.6：Jev 在二分类通过率上与人工标注 100% 一致（Terra 99.8%、Luna 96.4%、Claude Sonnet 4.6 80.0%）；在连续质量评分上，Jev 单例均值方差为 0.0000149，比 Claude Sonnet 4.6 低 92 倍、比 Luna 低 433 倍、比 Terra 低 913 倍 ✅（来源：[Can Jev Be a Better Agent Evaluator?](https://www.langchain.com/blog/jev-agent-evals-langsmith)）。
- 成本与实验局限：实验中 Jev 平均每次评测耗时 0.44 秒（LLM 裁判组区间为 2.16-2.83 秒）、单次成本 \$0.00035，全套总花费 \$0.34，对比 GPT-5.6 Luna（\$0.39）、GPT-5.6 Terra（\$2.90）与 Claude Sonnet 4.6（\$28.17）。该报告同时提示三项边界：① 仅测试单一轻量天气代理的 5 个样例；② 未固定对照 LLM 的 temperature、top-p 与 seed 参数；③ 低成本不等于免人工校验，若评测规则本身校准偏差，低价高频裁判会放大错误反馈 ⚠️。

3. Jev 1.14.0 实验边界与资本背景：
- 2026-10-14 发布的 Jev 1.14.0 将 Multimodal 图像输入、Box 边界框类型与长上下文置于 Danger Zone 请求头之后；官方明确承认多模态与超长上下文下准确率均明显低于纯文本短输入，生产环境默认限制上下文长度 ❌（来源：[Jev 1.14.0 更新公告](https://typesafe.ai/blog/jev-1-14)）。
- 资本与管理层背景：TypeSafe AI 创始人 Diogo Almeida（前 OpenAI RLHF 研究员）与 Sasha Sheng、Erik Gafni 在 2026-09-15 以 DCVC 领投的 4,000 万美元种子轮亮相，随后于 2026-10-09 宣布由 Andreessen Horowitz（a16z）领投、Sequoia Capital 与 DCVC 跟投的 8.7 亿美元 A 轮融资（估值 75 亿美元，Martin Casado 进入董事会），宣称已有三分之一财富 500 强企业接入测试 ✅（来源：[Series AI 融资公告](https://typesafe.ai/blog/series-ai)）。

### 三、赛道横向对比

本工作台推断：在当前 Agent Harness 演进讨论中（如 Harrison Chase 探讨 Build Your Own Agent Harness、UC Berkeley 关于 Ontologies as Guardrails for Agents、Anthropic 内部工程实践以及 Armin Ronacher 对 Agentic Insanity 的反思），Jev 切入规则引擎与通用生成式 LLM 裁判之间的中间层基础设施，其直接竞争对手是低价轻量小模型（Gemini 3.1 Flash Lite、GPT-5.6 Luna）与本地微调分类器（DeBERTa / ModernBERT）：
- 对比传统代码规则与 Ontologies 约束：代码规则与本体约束零延迟且确定性 100%，但难以直接判别开放语义意图与复杂参数风险；Jev 以 70ms-500ms 延迟与校准置信度补齐语义泛化。
- 对比轻量级 LLM（Structured Outputs）：以 Jack & Jill 场景为例，Gemini 3.1 Flash Lite 虽然已属极低价生成模型，但在高频筛选流中仍需为输出推理 token 付费且存在序列解码延迟与方差；Jev 凭借免费输出与并行打分具备成本优势，但当下游需要书面审计理由或复杂长程代码生成时，仍需主干 LLM 兜底。
- 对比自训判别式小模型：企业自训 BERT 类分类器部署成本更低且数据不出域，但每次新增业务维度均需重新标注训练；Jev 通过统一原语降低冷启动门槛，但闭源托管与补贴后毛利可持续性仍待验证。

### 核心观点
- ==观点==：==System One 决策模型的核心价值在于把 Agent 循环内高频、低自由度的路由、Guardrails 门控与在线评测从自回归文本生成解耦为可校准概率原语，但其真实替代对象是轻量级小模型与规则系统（生产实测约 8x 降本与 2x 提速），而非旗舰推理模型，且强依赖问题原子化拆解与短上下文约束。==

---

## 原文摘录与一手信源存证

> Sign in to confirm that you're not a bot Sydney Runkle, product manager for open source at LangChain, talks with Sasha Sheng, co-founder of TypeSafe AI, whose team builds the training data behind Jev.
> — 原文摘录，文字段落 1；证据 `digest-material-fc7e6b30921b46da0c282de86d4741f3b28af96f8d89522b77ed4474e5d8b97a-excerpt-1@1`

一手材料：

- Jev Explained: How TypeSafe's System One Model Fits into Your Agents · LangChain · [原站](https://www.youtube.com/watch?v=0vz5slHWAp8) · [主体档案：LangChain](../entities/companies/LangChain.md) / [主体档案：TypeSafe AI](../entities/companies/TypeSafe%20AI.md) · [本地原件](../../../raw/346fa32605d995616d020fe4a45cea2f3348eff1039700f9b45810384bcba9a2)
  材料版本 `digest-material-346fa32605d995616d020fe4a45cea2f3348eff1039700f9b45810384bcba9a2@1`；获取方式 `http_full_text`。
  > Summary from video description: Sydney Runkle, product manager for open source at LangChain, talks with Sasha Sheng, co-founder of TypeSafe AI, whose team builds the training data behind Jev. — 原文提取
- Introducing System One Models & Jev · TypeSafe AI · [原站](https://typesafe.ai/blog/introducing-system-one-models-and-jev) · [主体档案：TypeSafe AI](../entities/companies/TypeSafe%20AI.md) · [本地原件](../../../raw/09b1bf45ca5ad95edd9411fd5e42f13f21c9e75336ab102a13666a7d28f09b57)
  材料版本 `digest-material-09b1bf45ca5ad95edd9411fd5e42f13f21c9e75336ab102a13666a7d28f09b57@1`；获取方式 `http_full_text`。
  > Models have been superhuman at chat for years, so where is all the automation? — 原文提取
  > This has been my driving question for the last four years. At OpenAI, I helped build the methods that made language models useful at following instructions and talking with people. — 原文提取
- Building a Harness with Jev · LangChain · [原站](https://www.langchain.com/blog/building-a-harness-with-jev) · [主体档案：LangChain](../entities/companies/LangChain.md) · [本地原件](../../../raw/18b61664afebe5196d2eadd880eebecb6f98ba7e4fe51eef8f671fef3cfb40c2)
  材料版本 `digest-material-18b61664afebe5196d2eadd880eebecb6f98ba7e4fe51eef8f671fef3cfb40c2@1`；获取方式 `http_full_text`。
  > Agents run in a loop: an LLM decides what to do, a tool executes, a model evaluates the results, and then continues in that loop until the task is complete. — 原文提取
  > let models make structured requests and receive structured results. — 原文提取
- Can Jev Be a Better Agent Evaluator? (Jev-as-a-Judge for Agent Evals) · LangChain · [原站](https://www.langchain.com/blog/jev-agent-evals-langsmith) · [主体档案：LangChain](../entities/companies/LangChain.md) · [本地原件](../../../raw/091e5b9f2cb52af71639409a817242bbac66273bcdae430eb9bb00b7e9958c3d)
  材料版本 `digest-material-091e5b9f2cb52af71639409a817242bbac66273bcdae430eb9bb00b7e9958c3d@1`；获取方式 `http_full_text`。
  > Would you notice if your agent got worse in production? Tell us in our annual survey for the chance to win LangChain swag. — 原文提取
  > Jev is a fundamentally different kind of evaluator. — 原文提取
- Jev is now available in LangSmith Evals · LangChain · [原站](https://www.langchain.com/blog/jev-is-now-available-in-langsmith-evals) · [主体档案：LangChain](../entities/companies/LangChain.md) · [本地原件](../../../raw/c900fa509c8bad55c696f4fe071dfdd4033f08d7f03b68e56148ff422116a120)
  材料版本 `digest-material-c900fa509c8bad55c696f4fe071dfdd4033f08d7f03b68e56148ff422116a120@1`；获取方式 `http_full_text`。
  > Would you notice if your agent got worse in production? Tell us in our annual survey for the chance to win LangChain swag. — 原文提取
  > Jev is now available as a judge for evaluations in LangSmith. Jev gives teams a fast, low-cost way to evaluate open-ended agent behavior and turn the results into structured feedback they can track in LangSmith. — 原文提取
- Jev: For the builders AND dreamers (Jev 1.14.0) · TypeSafe AI · [原站](https://typesafe.ai/blog/jev-1-14) · [主体档案：TypeSafe AI](../entities/companies/TypeSafe%20AI.md) · [本地原件](../../../raw/a86359a1dbd775f4d821b3bf4c64671ca031fdf4510cf86964fc803f6a57beb7)
  材料版本 `digest-material-a86359a1dbd775f4d821b3bf4c64671ca031fdf4510cf86964fc803f6a57beb7@1`；获取方式 `http_full_text`。
  > A huge debate we’ve been having is on the balance between reliability and creativity. — 原文提取
  > To really care about the prod builders, we should be shipping models that meet our quality bar for intelligence and have been battle-tested to the limits of what we can do internally. — 原文提取
- How Jack & Jill Cut Candidate Screening Costs By 88% With Jev · TypeSafe AI · [原站](https://typesafe.ai/blog/jack-jill-jev-case-study) · [主体档案：TypeSafe AI](../entities/companies/TypeSafe%20AI.md) · [本地原件](../../../raw/0f04f5b86e883b1bab0beec3045d94518ff44b64a23c060c3f002c04892a89cf)
  材料版本 `digest-material-0f04f5b86e883b1bab0beec3045d94518ff44b64a23c060c3f002c04892a89cf@1`；获取方式 `http_full_text`。
  > We saved ~half a million dollars last week with Jev. — 原文提取
  > And our products got much better at the same time. — 原文提取
- TypeSafe A raises Series AI · TypeSafe AI · [原站](https://typesafe.ai/blog/series-ai) · [主体档案：TypeSafe AI](../entities/companies/TypeSafe%20AI.md) · [本地原件](../../../raw/0c52e831350b7a155443ebdb7d5fa40baefa36d1134cc0cbe2f50fda58c1603c)
  材料版本 `digest-material-0c52e831350b7a155443ebdb7d5fa40baefa36d1134cc0cbe2f50fda58c1603c@1`；获取方式 `http_full_text`。
  > , with participation from Sequoia Capital, existing investor DCVC, and the tech illuminati (aka a bunch of the best angel investors). — 原文提取
  > For everyone: We care so much about making AI that actually works, and we’re so excited to be interacting with all of you. We’ve changed the path of AI, and we intend to keep cooking. — 原文提取
- Introduction - TypeSafe Documentation · TypeSafe AI · [原站](https://docs.typesafe.ai/) · [主体档案：TypeSafe AI](../entities/companies/TypeSafe%20AI.md) · [本地原件](../../../raw/62c8290a24b5b029ced1f5c2c5c1da0ede27d99826830cdd7ba1bfd7118b3734)
  材料版本 `digest-material-62c8290a24b5b029ced1f5c2c5c1da0ede27d99826830cdd7ba1bfd7118b3734@1`；获取方式 `http_full_text`。
  > Use this file to discover all available pages before exploring further. — 原文提取
  > Jev is TypeSafe’s flagship model and the first System One model. Send state and typed questions; get structured answers your code can use directly. — 原文提取

归属与范围：已注册 YouTube 原访谈页面元数据与 14 个章节索引，并穿透抓取 TypeSafe AI 与 LangChain 官方技术博客、产品文档、融资公告及生产案例共 8 份一手快照完成核验。因 YouTube 视频完整字幕逐字稿触发反机器人登录验证（Sign in to confirm you're not a bot），未执行绕过，已显式记入 unavailable 缺口。

来源缺口：

- `unavailable`：YouTube 视频完整字幕逐字稿与精确发布日期因平台触发反机器人验证（Sign in to confirm you're not a bot）无法自动抓回；访谈技术机制与定量主张已用视频 14 个章节索引及 TypeSafe AI、LangChain 同期官方一手博文交叉补齐，部分口述工程细节（如 Self-consistency 与未来路线图口述片段）仍待人工复听补录。 [线索](https://www.youtube.com/watch?v=0vz5slHWAp8)
- `not_disclosed`：TypeSafe AI 未公开 Jev 模型参数量、并行采样器硬件架构与 RLCD 具体奖励函数，且官方博客声明目前无法证明 42 美元/十亿 输入 token 定价是否包含前期补贴。 [线索](https://typesafe.ai/blog/introducing-system-one-models-and-jev)
- `pending_verification`：LangChain 发布的 Jev-as-a-judge 独立对比实验仅基于单个 Deep Agents 天气查询代理的 5 个回放样例（每样 100 次），且未固定对照模型（GPT-5.6 Luna/Terra、Claude Sonnet 4.6）的 temperature 与 seed 参数，跨行业复杂多跳长轨迹上的外部泛化能力仍待独立复现。 [线索](https://www.langchain.com/blog/jev-agent-evals-langsmith)

[返回赛道总览](../赛道总览.md#digest-fc7e6b30921b46da) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
