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

## 观点
- 观点：==TypeSafe AI的Jev放弃文本生成、专攻并行类型化概率决策，成为智能体路由与在线护栏的低延迟底座==。
- 定义：System One模型是一类对结构化程序状态并行求解原子类型问题、输出校准概率与置信度的判别式前沿模型。
- 背景与归属：LangChain产品经理Sydney Runkle与TypeSafe AI联创Sasha Sheng对谈及双方实测，二者为生态集成伙伴。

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

## 命题界定、主旨定义与操作框架
传统大语言模型（LLM及通用LLMs）在对话与代码生成上已具备极高Intelligence（智能水平），但在生产级软件自动化中仍面临结构性错配：传统模型基于RLHF或RLVR逐词自回归吐出自由字符串，代码消费前必须解析并校验格式，既存在文本幻觉与类型错误风险，又在智能体循环的每一步决策上消耗3至329秒延迟与高额输出token费。TypeSafe AI（简称TypeSafe）创始人Diogo Almeida（前OpenAI对齐方法早期参与者，曾探索以对话模型通往AGI）在潜行两年后，于2026年9月15日推出首款System One模型Jev（命名融合心理学家Daniel Kahneman的直觉快思考System 1与经济学家William Stanley Jevons的效率悖论）。

在2026年底与LangChain产品经理Sydney Runkle的对谈中，负责Jev训练数据的TypeSafe AI联合创始人Sasha Sheng给出了一套可落地的工程方法论——「Build prod, not God」（构建生产系统，不造全能神明）：
- 范式替换：Jev采用校准决策强化学习（RLCD）与硬件感知并行采样器，输入结构化程序状态（State）与一组预设类型问题（Questions），在单次前向请求中并行输出严格匹配模式的答案、概率分布与置信度→从数学机制上消除类型错误与自由文本幻觉。
- 问题原子化拆解：开发者将模糊的复合判断拆解为多个相互独立的原子问题（例如把「评估创业项目」拆为市场规模、技术可行性与差异化三项），由Jev并行判别后在业务代码中用确定性公式加权组合；业务优先级变化时只需调整代码系数，无需反复重写提示词。
- 生态文档与快速上手：TypeSafe官方API与SDK文档托管于Mintlify（开发者文档托管平台），沿Get Started路径提供Quick Start、Confidence路由及Composite Scoring模式，并借LangChain的Provider（模型供应方抽象层）无关架构，通过`TypeSafeClassifier`接入智能体Harness。

## 四类类型原语与智能体循环内嵌入架构
TypeSafe将软件所需的模糊判别抽象为四类可组合原语，同一请求中可任意混排，各问题彼此隔离并行求解，追加问题几乎不增加耗时且不会触发上下文退化：
- Choice（多选）：从预设列表（基数上限255；高基数如Wikiracing数百至数千链接采用独立打分加显式选择两阶段机制）选出最优项，返回`choice`、全量`probabilities`与`confidence`。
- Score（量表打分）：按有序量表（如低/中/高或1至5分）对状态打分，输出连续`score`、分布及置信度。
- Noul（二元断言）：判定陈述真伪，直接返回0.0至1.0浮点概率`noul`（例如客服工单紧急度输出0.999即可触发高优分派）。
- Box（空间边界框）：于2026年10月14日随`jev-1.14.0`作为实验特性上线，在图像中定位目标并返回无类型错误的`top`、`bottom`、`left`、`right`坐标及置信度。

在LangChain与LangGraph智能体运行时中，Jev作为互补组件嵌入三个高频控制面：
- 模型路由中间件：利用`ModelRouterMiddleware`与`create_agent`（对应Create智能体装配接口）评估最新用户输入，简单检索路由至低价快模型，复杂架构决策再交由高能力模型，同时把概率与置信度写入状态供下游复用。
- 工具安全门控：借助`AutoModeMiddleware`在`bash`等高危工具执行前实时拦截风险调用，把原先封闭在少数闭源编程Harness内部的危险动作分类器开放给所有智能体。
- 在线评估与实时护栏：Jev已于2026年9月21日原生接入LangSmith（LangChain推出的智能体可观测性与评估平台），面向Agent Evals（智能体自动化评测体系）充当Jev-as-a-judge（以Jev替代生成式大模型担任评分裁判的方案），单次请求可并行检测PII泄露、提示词注入、有害内容与用户挫败感，端到端70至500毫秒的延迟使其足以触发实时Webhook阻断。
- 生产与实验区隔离：`jev-1.14.0`借请求头开放多模态图像（经Assets资产字段替换，配`TypeSafe-Danger-Zone-Images`）与超长Context（`TypeSafe-Danger-Zone-Long-Context`），但官方提示二者仍有能力锯齿，生产宜坚持短密状态输入，并对1.13.0/1.14.0提供60/30天弃用预警。

## 量化基准、生产落地与资本进展
结合TypeSafe AI官方工作流评测、LangChain基于Deep Agents（LangChain面向长周期复杂任务的智能体框架，版本0.7.15）与LangSmith（0.12.6）开展的LLM Judge（大模型自动裁判机制）对比实验，以及招聘平台Jack & Jill的生产替换数据，Jev的吞吐与成本曲线呈现出显著代差：

| 对比维度 | 传统 LLM / LLM-as-a-Judge 基准 | TypeSafe Jev 实测表现 | 工程与经济含义 |
| :--- | :--- | :--- | :--- |
| 定价与响应延迟 | 输入 \$0.20 至 \$10 / MTok，输出约为输入 5 倍；端到端 3 至 329 秒 | 输入 \$0.042 / MTok（\$42 / 十亿 token），输出 FREE（免费不计费）；端到端 70–500 ms，分类任务最高提速 200 倍、降本 400 倍 | 单次并行追加原子问题几乎不增延迟，适合实时交互（如每秒 10 次查询玩 Doom 约 \$7/小时） |
| LangSmith 评估裁判（5 组气象查询 × 100 次重复） | Claude Sonnet 4.6 总计花费 \$28.17；GPT-5 系列（GPT-5.6 Terra）二元匹配度略低 | 均次耗时 0.44 秒，单次调用 \$0.00035（总计 \$0.34）；质量分方差降低 92 至 913 倍，500 次二元判定 100% 吻合人工标注 | 以极低成本实现全量在线追踪评分，并显著收敛回归测试波动 |
| Jack & Jill 招聘初筛生产替换（150 个在招岗位） | Gemini 3.1 Flash Lite 每千名候选人评分 \$0.755（标价 \$0.25 进 / \$1.50 出）；注册初筛 3.6 秒、岗位中位耗时 20.3 秒 | 10 天内 100% 替换；成本降至 \$0.092 / 千人（降幅 88%），预计未来 12 个月省超 \$500K（按当前量年省 \$265K）；中位耗时 10.3 秒，注册初筛降至 0.2 秒 | 召回率 94.6% 对比 93.9%（+0.7 个百分点，90% 置信区间 -0.4 至 +1.8），AUC 0.933 对比 0.924 |

Jack & Jill（服务超5,000家企业与40万职场人、累计融资\$60M的AI招聘撮合平台）每日需为每个在招岗位从6,000名候选人中初筛出前2,000人→将初筛环节从Gemini切换至Jev后，不仅把单次注册匹配成本压至\$0.10以内，还将Jev扩展至简历编辑、公司分类与市场过滤等超15条工作流。资本与生态层面，TypeSafe AI于2026年10月9日宣布完成\$870M A轮融资，投后估值\$7.5B，由Andreessen Horowitz领投（Martin Casado出任董事），Sequoia Capital与DCVC参投；官方称约三分之一财富500强企业已投入使用，社区落地案例亦包括Browserbase（Kyle Jeong驱动低成本浏览器智能体）、Jarrod Watts（实时交易智能体）与Ryan Vogel（大规模邮件分拣）。

## 交叉核查与口径边界
| 核查项 | 原文口径 | 一手实证/边界 |
| :--- | :--- | :--- |
| 年省 \$500K 金额口径 | Jack & Jill 标题突出年省 \$500K | 本工作台核查：方法学脚注披露 \$500K 系计入未来搜索量增长的 12 个月预测值，按当前实际体量年省 \$265K。 |
| 200 倍加速适用前提 | 首页宣称最高快 193.6x、省 444.6x | 本工作台核查：该倍数取自特定分类工作流；在 Wikiracing 对比未开启推理（非 reasoning ENABLED）或最低档 Astra 时，加速倍数明显收窄。 |
| 低方差与替换边界 | 强调 LLM-as-a-Judge 方差降 92 至 913 倍 | 本工作台推断：低方差仅代表可重复性高，若原子拆解有误反会在全量在线评测中放大系统偏差，且 Jev 无法替代自由文本生成。 |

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
