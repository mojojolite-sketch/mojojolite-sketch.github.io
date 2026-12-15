---
title: "Jev Explained: How TypeSafe's System One Model Fits into Your Agents（Jev 解析：TypeSafe 的 System One 模型如何嵌入智能体架构）"
type: blog_digest
sector: "AI应用与开发工具"
source: "LangChain × TypeSafe AI"
published_at: "not_disclosed"
raw_sha256: "fc7e6b30921b46da0c282de86d4741f3b28af96f8d89522b77ed4474e5d8b97a"
material_version: "digest-material-fc7e6b30921b46da0c282de86d4741f3b28af96f8d89522b77ed4474e5d8b97a@1"
origin_url: "https://www.youtube.com/watch?v=0vz5slHWAp8"
trigger_source: "微信公众号"
trigger_url: "https://www.youtube.com/watch?v=0vz5slHWAp8"
trigger_title: "Jev Explained: How TypeSafe's System One Model Fits into Your Agents - YouTube"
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
# Jev Explained: How TypeSafe's System One Model Fits into Your Agents（Jev 解析：TypeSafe 的 System One 模型如何嵌入智能体架构）

发布日期未知 · LangChain × TypeSafe AI · 有来源缺口

[本地原件归档](../../../raw/fc7e6b30921b46da0c282de86d4741f3b28af96f8d89522b77ed4474e5d8b97a) · 固定材料版本 `digest-material-fc7e6b30921b46da0c282de86d4741f3b28af96f8d89522b77ed4474e5d8b97a@1` · [一手原站](https://www.youtube.com/watch?v=0vz5slHWAp8)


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

## 观点

- 观点：TypeSafe AI 的 Jev 通过放弃文本生成、专攻并行化类型化概率决策，成为智能体路由、在线护栏与评估的低延迟基础设施组件。
- 定义：System One 模型是一类针对结构化程序状态并行求解原子类型化问题并输出校准概率与置信度的判别式前沿模型。
- 背景与归属：LangChain 产品经理 Sydney Runkle 与 TypeSafe AI 联合创始人 Sasha Sheng 对谈并附双方技术实测；利益披露：TypeSafe AI 与 LangChain 为生态集成伙伴，基准与案例多由双方发布。

## 范式定位：System One 模型与类型原语架构

传统大语言模型（LLM）基于人类反馈强化学习（RLHF）或可验证奖励强化学习（RLVR）自回归生成逐词字符串，代码消费前必须经历解析与格式校验，且存在文本幻觉与延迟瓶颈。TypeSafe AI 创始人 Diogo Almeida（前 OpenAI 参与者）于 2026 年 9 月 15 日发布首款 System One 模型 Jev（命名源自心理学家 Daniel Kahneman 的直觉快思考系统与经济学家 William Stanley Jevons 的效率悖论），采用校准决策强化学习（RLCD）与并行采样器，在单次请求中同时评估多个独立原子问题，消除类型错误与文本生成幻觉。

### 四类类型原语与并行求解

TypeSafe AI 文档与 langchain-typesafe（通过 TypeSafeClassifier 暴露接口）将所有决策抽象为四类可组合原语，单个请求内并行计算且互不产生上下文退化：

- Choice（多选）：从预设列表（基数上限 255；高基数采用独立打分加显式选择两阶段机制）选出最优项，返回 choice、概率分布 probabilities 与 confidence。
- Score（量表打分）：依据有序量表（如 1 至 5 分或低/中/高）评估状态，输出连续分值 score、分布及置信度。
- Noul（二元断言）：判断陈述真伪，直接返回 0.0 至 1.0 浮点概率 noul。
- Box（空间边界框）：在 jev-1.14.0（2026 年 10 月 14 日发布）作为实验特性推出，针对图像返回无类型错误的 top、bottom、left、right 坐标及置信度。

## 工程拆解：智能体循环内的路由、护栏与上下文工程

Sasha Sheng 在与 LangChain 的对话中强调「构建生产系统而非全能神明」（Build prod, not God），工程实践需将模糊复杂需求拆解为多个相互独立的原子问题，交由 Jev 并行判别后在业务代码中用确定性逻辑加权组合，而非依赖单一模型在思维链（CoT）中包揽全部推理。

### 典型运行时嵌入位置

- 节点路由与工具门控：在 LangChain / LangGraph 智能体循环内作为前置中间件（Middleware）或条件边，识别任务复杂度以选择大小模型或工具集，并在工具执行前拦截高风险操作。
- 在线评估与运行时护栏：已原生接入 LangSmith Evals（2026 年 9 月 21 日上线），单次请求可并行检测个人身份信息（PII）泄露、提示词注入、有害内容与用户挫败感等多项安全键值，低延迟使其足以触发实时 Webhook 阻断。
- 生产与实验边界分层：2026 年 10 月 14 日发布的 jev-1.14.0 引入 TypeSafe-Danger-Zone-Images 与 TypeSafe-Danger-Zone-Long-Context 请求头开关，允许开发者探索多模态图像输入与超长上下文，但官方明确提示长上下文与实验特性仍存在能力锯齿，生产环境应坚持短小高密度的状态上下文。

## 量化基准与生产落地实证

基于 TypeSafe AI 官方基准、LangChain 评测（Deep Agents 0.7.15、LangSmith 0.12.6、langchain-typesafe 0.0.1a2）及客户案例，System One 架构在吞吐、成本与一致性上呈现出显著的工程差异：

| 对比维度 | 传统 LLM / LLM-as-a-Judge 基准 | TypeSafe Jev 实测表现 | 工程与经济含义 |
|---|---|---|---|
| 推理定价与速度 | 输入 \$0.20 至 \$10 / MTok，输出约为输入 5 倍；端到端耗时 3 至 329 秒 | 输入 \$0.042 / MTok（\$42 / 十亿 token），输出免费；分类任务提速最高 200 倍、降本 400 倍 | 单次并行追加原子问题几乎不增加耗时，仅计极低输入 token 费 |
| LangSmith 评估裁判（5 组气象查询 × 100 次重复） | Claude Sonnet 4.6 总计花费 \$28.17；GPT-5.6 Terra 二元通过率匹配度略低 | 均次耗时 0.44 秒，单次调用 \$0.00035（总计 \$0.34）；质量分方差降低 92 至 913 倍，500 次重复二元判定 100% 吻合人工标注 | 兼顾全量追踪评分与回归测试低方差，但低成本亦会放大错误裁判偏差 |
| Jack & Jill 招聘撮合生产替换（150 个在招岗位） | Gemini 3.1 Flash Lite 每千名候选人评分成本 \$0.755；注册后画像初筛耗时约 3.6 秒 | 10 天内 100% 替换；成本降至 \$0.092 / 千人（降幅 88%），预计年省超 \$500K（按当前存量规模折算为 \$265K）；中位耗时减半，初筛降至约 0.2 秒 | 召回率提升 0.7 个百分点（90% 置信区间 -0.4 至 +1.8，无统计显著性），AUC 达 0.933 |

此外，TypeSafe AI 于 2026 年 10 月 9 日宣布完成 \$870M（8.7 亿美元）A 轮融资，投后估值 \$7.5B（75 亿美元），由 Andreessen Horowitz（Martin Casado 加入董事会）领投，Sequoia Capital 与 DCVC 等参投；官方披露约三分之一的财富 500 强企业已接入使用，外部生态案例亦包括 Browserbase（Kyle Jeong 用于浏览器智能体路由）、Jarrod Watts（实时交易智能体）及 Ryan Vogel（大规模邮件分拣）。

## 交叉核查与口径边界

| 核查项 | 原文口径 | 一手实证/边界 |
|---|---|---|
| 降本 88% 节省金额口径 | Jack & Jill 标题与摘要突出年省 \$500K（\$500,000） | 本工作台核查：方法学脚注披露 \$500K 系基于未来搜索量增长的 12 个月预测值，按当前实际业务量测算的年化节省额为 \$265K。 |
| 推理加速倍数适用前提 | 宣传口径称 Jev 较同类 LLM 快最高 200 倍、成本低 400 倍 | 本工作台核查：该倍数为特定分类工作流对比；在多跳交互基准中对比非推理模式模型（如仅开启最低推理档的 Astra）时加速倍数明显收窄。 |
| 低方差与模型替换边界 | 评测强调 Jev 质量分方差低 92 至 913 倍且支持零类型错误 | 本工作台推断：低方差仅代表输出可重复性高，若问题拆解不当或基准本身存在偏差，低成本与高吞吐反而会在规模化在线评估中放大系统性误判，且 Jev 无法替代需要自由文本生成的步骤。 |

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
