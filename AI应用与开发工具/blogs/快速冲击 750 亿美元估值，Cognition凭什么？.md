---
title: "Cognition（Devin）估值冲击 750 亿美元拆解：10 亿美元 ARR、Devin Fusion 路由与企业交付实证"
type: blog_digest
sector: "AI应用与开发工具"
source: "Cognition · Devin · Cognizant · Fortune"
published_at: "2026-11-27"
raw_sha256: "169ee4638425e463dd46fbf3e5bc96c7fd08d5a2a9db5a45df0365efb94cf58d"
material_version: "digest-material-169ee4638425e463dd46fbf3e5bc96c7fd08d5a2a9db5a45df0365efb94cf58d@1"
origin_url: "https://cognition.com/blog/series-e"
trigger_source: "具身阿尔法"
trigger_url: "https://mp.weixin.qq.com/s/OvCZqKhzlbsnHwg445RwDg"
trigger_title: "快速冲击 750 亿美元估值，Cognition凭什么？"
user_comments: ""
status: "processed_with_gaps"
primary_topic: "AI编程与多Agent协作"
secondary_topics: ["企业交付、评测与FDE治理"]
topic_confidence: 0.4221
doc_kind: "engineering"
research_lens: "company_deal"
origin_domain: "official_blog"
stack_claims: [{"layer_id": "sandbox_isolation", "pattern_id": "cloud_microvm_sandbox", "system": "Devin Cloud", "entity": "Cognition", "mechanism": "独立异步云端沙盒配合 Devin Desktop 与 FDE 交付承接企业遗留系统迁移", "metric_or_tradeoff": "Wayfair 1,600+ 工程师合并 40,000+ PR；花旗技术供应商支出降 30%", "source_url": "https://cognition.com/blog/series-e"}, {"layer_id": "model_inference_routing", "pattern_id": "lead_sidekick_fusion", "system": "Devin Fusion", "entity": "Cognition", "mechanism": "前沿模型规划审查配高性价比 Sidekick 执行代码并维护双持久缓存上下文", "metric_or_tradeoff": "单任务成本约 1.35 美元，较高配前沿模型降约 60%", "source_url": "https://cognition.com/blog/devin-fusion"}]
---

<a id="digest-169ee4638425e463"></a>
# Cognition（Devin）估值冲击 750 亿美元拆解：10 亿美元 ARR、Devin Fusion 路由与企业交付实证

2026-11-27 · Cognition · Devin · Cognizant · Fortune · 有来源缺口

[本地原件归档](../../../raw/169ee4638425e463dd46fbf3e5bc96c7fd08d5a2a9db5a45df0365efb94cf58d) · 固定材料版本 `digest-material-169ee4638425e463dd46fbf3e5bc96c7fd08d5a2a9db5a45df0365efb94cf58d@1` · [一手原站](https://cognition.com/blog/series-e) · [触发线索（具身阿尔法）](https://mp.weixin.qq.com/s/OvCZqKhzlbsnHwg445RwDg)

## 观点

- 观点：==Cognition 半年内从 \$26B 冲向传闻 \$75B，定价锚转向混合模型路由加企业隔离网关的异步组织劳动力==；但在约 \$800M 年烧钱与不含训练的 50% 毛利下，48×–75× 未审计倍数面临上游捆绑挤压。
- 定义：成立于 2024-01 的独立 AI 软件工程实验室，以云端隔离 VM、收购 Windsurf 重构的 Devin Desktop、Devin Fusion 与 Devin Bots 构成自动化交付栈。
- 背景与归属：综合 Cognition 公告、8 家客户案例页、Cognizant 新闻稿、Fortune 专访及 MLQ.ai（MLQ 财经媒体）引述媒体整理；官方案例具推广属性，财务估算未经审计。

<!-- primary-visual-gallery:begin -->
![原站图表 · Chart of monthly Devin usage in Agent Compute Units (ACUs) from August 2025 to August 20…](assets/auto_web_169ee463_fig1.webp)
![原站图表 · An Early Preview of SWE-1.6 and Research Update](assets/auto_web_169ee463_fig2.webp)
![原站图表 · Sidekick architecture: a frontier main agent and a small sidekick agent running in paral…](assets/auto_web_169ee463_fig3.webp)
![原站图表 · Devin Review: AI to Stop Slop](assets/auto_web_169ee463_fig4.webp)
![原站图表 · How Eight Sleep Uses Devin as a Data Analyst](assets/auto_web_169ee463_fig5.webp)
<!-- primary-visual-gallery:end -->

## 触发起因与主体业务锚定

2026 年 5 月至 11 月，独立 AI 软件工程实验室 Cognition（旗舰产品为全自主软件工程代理 Devin，由 Scott Wu 等人于 2024 年 1 月创立）在半年内触发三轮罕见的高频估值跃迁：2026 年 5 月先以 \$26B 估值完成 \$1B 融资；9 月 8 日正式宣布由 a16z 与 Accel 领投，Founders Fund、General Catalyst、Avenir 等机构跟投的超 \$2B E 轮融资，估值拉升至 \$48B，并同步在美国、英国、日本、新加坡与巴西等地扩设 6 个新办公室；11 月 20 日，Bloomberg 传出公司正洽谈以 \$75B 估值再融 \$2B+。支撑这一轮资本重估的直接催化是年化运行率收入（ARR，将当前月度或阶段性经常性收入乘以年化系数折算出的年度收入口径）的陡峭爬坡：由 5 月的 \$492M 攀升至 9 月初的近 \$900M，并于 9 月 25 日突破 \$1B 大关，企业客户涵盖 NVIDIA、GE Aerospace、Citi、Mercedes-Benz、NASA 与 Goldman Sachs 等大型机构。

穿透交易实质与财务代价，48×–75× 运行率估值倍数背后存在四项硬约束与未披露口径。第一，TechCrunch 指出，Cognition 采用代理算力单元（ACU，Agent Compute Unit，用于衡量代理消耗云端算力与执行时长的按量计费单位）模式收费，但公司从未公开按用量收入折算为 ARR 的具体计算公式，亦未披露经审计 GAAP 收入、季度确认收入与非工程场景拆分，外部难以校验未审计运行率对短期峰值用量的敏感度。第二，The Information 披露，公司每年向 NVIDIA 租用算力耗资数亿美元，2026 年全年现金消耗或达 \$800M，资金周转高度依赖持续的大额股权融资。第三，收入结构存在明显集中度风险，单一未具名客户贡献约 10% 收入。第四，虽然企业侧毛利率接近 50%，但该口径未计入公司自研 SWE 系列开源底座模型的持续训练成本，若将全口径研发与训练摊销纳入核算，真实利润垫将明显收窄。

- 高频融资催化与算力成本约束 → 半年内 ARR 从 \$492M 冲破 \$1B，但伴随约 \$800M 年现金消耗与不含训练的 50% 毛利 → ==48×–75× 估值倍数高度依赖 ACU 复购与自研模型降本兑现==。

这意味着资本市场不再只按「开发者个人 IDE 席位」给 Cognition 定价，而是试图将其锚定为可直接替代部分外包与跨部门人力的异步组织劳动力平台；但这一叙事能否成立，取决于它能否克服旧范式痛点、守住双缓存路由优势并顶住基模上游的直接捆绑。

## 旧范式痛点与工程基线对照

在云端异步代理栈成型之前，企业研发团队落地 AI 编程工具主要依赖本地交互式命令行（CLI）或 IDE 补全插件。这一旧范式在真实组织协作中暴露出四重结构性瓶颈，在受强合规约束的医疗记录基础设施公司 Tavrn 的迁移记录中尤为直观：其一，本地 CLI 编码代理只能在工程师坐在键盘前时持续响应，一旦离开工位任务便陷入停滞；其二，单机会话一次只能串联处理单个任务，难以在夜间或空闲窗口并发推进数十上百个独立工单；其三，本地执行现场无法生成可直接分享的链接，团队成员难以复核上下文与中间产物；其四，本地工具无法在权限隔离与操作审计的前提下向运营、客户成功或销售等非工程团队开放，导致跨部门数据查询与轻量问题依然回流到研发队列。

即便在纯研发内部，当本地工具批量生成大段改动后，代码审查环节也迅速演变为新的拥堵点。面对动辄上千行且逻辑混杂的变更集，人类审查者极易陷入草率放行（Lazy LGTM，指人工审查面对大段 AI 生成代码时因精力不足而未经细查直接批复通过的现象），进而拉高生产故障率。与此同时，若企业直接调用昂贵的前沿大模型全天候运行长程代理，不仅单任务推理成本居高不下，还频繁遭遇云端模型服务端 5 分钟提示词缓存过期的计费惩罚。Cognition 的产品演进正是围绕「云端隔离并发执行、企业级权限审计网关、双缓存混合路由降本与自动化审查」四条主线展开重构。

## 全栈产品架构与 Devin Fusion 双缓存路由机制

为摆脱单纯作为大模型壳层的估值压制，Cognition 通过并购与自研拼出覆盖「本地中枢—云端并发—路由降本—代码审查—跨周编排」的五层全栈架构：

1. Windsurf 整合与 Devin Desktop 桌面中枢：2025-07-14 收购 AI 原生 IDE 厂商 Windsurf 并入 \$82M ARR 与 350+ 企业客户，随后在 2026-06-02 基于其底座推出 Devin Desktop。新客户端以 Agent Command Center 统一调度本地与云端代理，新增 Spaces 实现跨会话上下文共享，并原生兼容代理客户端协议（ACP，Agent Client Protocol，用于统一桌面端与不同代理后端之间交互与调度的开放通信接口）。
2. Devin Fusion 双缓存路由机制：该模块并行运行高能力前沿主代理与低成本 Sidekick 代理，两侧各自维护独立持久化缓存以绕开上游 5 分钟缓存过期限制，并精准选择在上下文压缩（context compaction，当对话与代码轨迹接近模型窗口上限时对历史信息进行摘要折叠的操作）节点切换模型，从而实现零缓存惩罚。目前开启该功能的用户中，88% 的合并 PR 由自动路由器驱动。
3. Fusion 基准表现与成本边界：在 FrontierCode 1.1 Extended 基准测试中，Devin Fusion 单任务成本 \$1.35、得分 63.1，对照 Opus 5（\$3.51 / 63.6 分）与 GPT-5.6 Sol（\$3.41 / 58.7 分），在接近前沿得分的同时实现最高 60% 的成本降幅；但当任务涉及高层架构判断并被错误委派给低成本 Sidekick 时，得分会从 54 骤降至 27，直接划定了小模型接管的清晰能力边界。
4. Manage Devins 与 Devin Review 吞吐闭环：Manage Devins（2026-03）支持主代理同时调度多台隔离虚拟机中的并发子代理集群（Devins）并行作业并实时监控 ACU 消耗；Devin Review（2026-01）则通过逻辑分块重组与三级 AI Bug Detection 机制拆解大段改动，定向缓解人工审查的 Lazy LGTM 瓶颈。
5. Devin Bots 持久项目经理：2026-11-17 整合收购的 Interaction/Poke 技术上线，使代理得以常驻 Slack 与 iMessage 跨周推进工程交付，并绑定企业权限与预算门禁；早期客户在上线两周内用量即增长至 10 倍。

- 前沿模型高单价与 5 分钟缓存过期惩罚 → Devin Fusion 在上下文压缩节点执行双缓存无惩罚路由 → ==单任务成本降至 \$1.35（降幅最高 60%），但架构委派得分 54 跌至 27==。

## 生产级客户实证与竞局对照

官方案例与合作伙伴新闻稿显示，Devin 的部署正从单点辅助向金融、零售、制造、合规医疗基础设施与数据工程等多类生产环境延伸。在大型金融与零售组织中，Citigroup 已有 14,000 名工程师采用 Devin，年度科技外包支出下降 30%；家居电商 Wayfair 超过 1,600 名工程师累计合并 40,000+ PR，回归测试周期从 2 周压缩至 1 小时，复杂度加权研发吞吐提升至 2.78×。在大型单体拆分与系统集成领域，Nubank 微调 Devin 拆分 600 万行主干单体系统，工时效率提升 8–12×、综合成本降低 20×+；IT 服务与咨询巨头 Cognizant 培训 3,000+ 名员工协助物流企业 Odyssey Logistics（文中简称 Odyssey）落地，实现 37% 净成本节约；GE Aerospace 的用户故事交付速度接近翻倍；欧洲生鲜电商集团 Rohlik Group（文中简称 Rohlik）90% 的代码由代理生成，AutoStore 仓储集成周期从 2–3 年缩短至 8 个月；Eight Sleep 接入 dbt、Snowflake 与 Looker 的模型上下文协议（MCP，Model Context Protocol，用于让 AI 代理以标准化接口连接数据库与外部业务工具的协议）后，每周数据交付量增至 3×。

在强合规与非工程外溢场景中，Tavrn 提供了最具颗粒度的组织级切片。Tavrn 于 2022 年在旧金山成立，专注构建全美病历调取 AI 基础设施，服务超过 500 家律所，累计融资 \$21.6M，团队由 8 名工程师、约 10 名运营人员与约 30 名销售人员构成。由于业务直接受美国健康保险流通与责任法案（HIPAA，对医疗隐私数据的隔离、访问控制与审计留痕施加严格合规要求的法规）约束，Tavrn 要求平台具备独立租户实例、单点登录（SSO，允许企业员工通过统一身份认证系统安全访问多个应用并集中管控权限的机制）、完整审计日志、按团队划定的访问边界、云端执行以及 Slack 调度入口。在 Devin 架构下，每个会话均运行于专属云端虚拟机中，内置 shell、编辑器、浏览器以及一套可运行的 Tavrn 平台副本。CTO Vitor Vavolizza 指出，仅两天内就有上百个异步代理在他睡眠期间持续运转，研发瓶颈也随之从写代码的速度转移到更快决定应当构建什么。上线前 6 周内，Tavrn 的代理集群跨工程、故障响应、产品、运营、客户成功与销售共运行超过 1,600 次会话：8 名工程师团队交出等效 50 人的 6× 产出，近期 93% 的合并 PR 由 Devin 完成，线上告警排查中位数缩短至 35 秒，运营、客户成功与销售部门每 5 个问题中有 4 个无需工程师介入即可解决，同时直接省去了独立 BI 层的建设维护成本。

| 公司 / 产品 | 主打切入形态 | 估值与收入口径 | 上下游与控制策略差异 |
| --- | --- | --- | --- |
| Cognition（Devin/Bots） | 隔离 VM + 桌面中枢 + 跨周 Slack 编排 | \$48B（~53× \$900M ARR）；传洽谈 \$75B（破 \$1B ARR） | 多模型路由 + 自研 SWE 模型 + FDE 驻场 |
| Anysphere（Cursor） | 本地 AI 原生 IDE 高频入口 | 2026-08 传被 SpaceX 以 \$60B 隐含股权价值收购（>\$2B ARR） | 交互式开发入口；a16z/Accel 收购后转投 Cognition |
| OpenAI Dots / Anthropic Duet | 基模实验室原生通用主动代理 | 绑定母公司模型与企业订阅 | 既是 Cognition 上游模型商又是工作流层直接对手 |

## 工程边界与可复现条件

综合架构基准与企业案例，Devin 交付杠杆的复现高度依赖三项前提条件。首先，任务路由存在明确的能力天花板：Devin Fusion 在常规实现与批量重构中可削减最高 60% 推理成本，但涉及复杂系统架构权衡时，Sidekick 委派会使基准得分腰斩（54 跌至 27），企业仍需将顶层决策与审校权保留在前沿主模型与资深工程师手中。其次，组织级提效高度依赖前置的隔离网关建设与前线部署工程师（FDE，驻场或长期嵌入客户研发流程、协助改造工作流与落地部署的工程师角色）系统化改造，包括为每个代理配置可运行的平台副本、按团队切分 SSO 与审计权限，以及建立预算门禁控制 ACU 失控风险。最后，在竞局层面，OpenAI Dots 与 Anthropic Duet 兼具底层模型定价权与企业订阅捆绑优势，一旦上游实验室将低延迟缓存与多代理编排直接纳入自有企业套餐，Cognition 独立路由层的毛利空间与客户留存将承受直接考验。

## 交叉核查与口径边界

本工作台核查确认，Cognition 融资节点、ARR 里程碑、Devin Fusion 基准得分及 Tavrn、Citigroup、Wayfair 等客户公开指标均有一手公告、案例页与新闻稿互证。本工作台推断，其估值能否站稳 \$48B–\$75B 区间，取决于 ACU 按量收入的复购稳定性及自研 SWE 模型训练摊销后的真实毛利走势。口径边界在于公司未公开经审计 GAAP 收入、完整损益表与非工程场景 ARR 拆分，Bloomberg 11-20 报道与 The Information 成本明细受付费墙限制仅经 MLQ.ai 引述，且 Fusion 基准中对照的 Fable 5（64.9 分 / \$10.53）为 2026-06-12 受限前内部版本。

---

## 原文摘录与一手信源存证

> 2026 年 11 月 20 日，彭博报道，Cognition 正洽谈以约 750 亿美元估值融资至少 20 亿美元。而仅仅两个月前，a16z、Accel 等领投的 E 轮融资超过 20 亿美元，估值 480 亿美元。
> — 原文摘录，文字段落 1；证据 `digest-material-169ee4638425e463dd46fbf3e5bc96c7fd08d5a2a9db5a45df0365efb94cf58d-excerpt-1@2`

> 公司成立于 2024 年 1 月。联合创始人兼 CEO Scott Wu 曾联合创办职业社交平台 Lunchclub 并任 CTO。联合创始人兼 CTO Steven Hao 是 Scale AI 的早期工程师，联合创始人 Walden Yan 曾在早期 Cursor 做工程开发。三人都获过国际信息学奥林匹克竞赛金牌。
> — 原文摘录，文字段落 2；证据 `digest-material-169ee4638425e463dd46fbf3e5bc96c7fd08d5a2a9db5a45df0365efb94cf58d-excerpt-2@2`

一手材料：

- Do it all with Devin: Announcing our Series E · Cognition · [原站](https://cognition.com/blog/series-e) · [主体档案：Cognition](../entities/companies/Cognition.md) · [本地原件](../../../raw/8496b2a12c36532ac0542678c6b8866283b338de321bedaf4ab09aa6d8815ea5)
  材料版本 `digest-material-8496b2a12c36532ac0542678c6b8866283b338de321bedaf4ab09aa6d8815ea5@1`；获取方式 `http_full_text`。
  > Cognition has raised over \$2B at a \$48B valuation. The round was led by new investors Andreessen Horowitz and Accel, alongside existing investors Founders Fund, General Catalyst, and Avenir. — 原文提取
  > Software shapes nearly every aspect of modern life. Yet the world’s demand for software far exceeds our capacity to build it. — 原文提取
- Cognition Crosses \$1B in Annualized Revenue Run Rate · Cognition · [原站](https://cognition.com/blog/1b-run-rate) · [主体档案：Cognition](../entities/companies/Cognition.md) · [本地原件](../../../raw/c9cc28868841cca5fc636cbede7b63d9424d7104963d61553e13481395d571b9)
  材料版本 `digest-material-c9cc28868841cca5fc636cbede7b63d9424d7104963d61553e13481395d571b9@1`；获取方式 `http_full_text`。
  > Today, Cognition crossed \$1B in annualized revenue run rate. — 原文提取
  > We started Cognition in January 2024 because the world needs far more software than it can build. — 原文提取
- Cognition’s acquisition of Windsurf · Cognition · [原站](https://cognition.com/blog/windsurf) · [主体档案：Cognition](../entities/companies/Cognition.md) · [本地原件](../../../raw/c9cdabdb5d8095218fe8bf8c16aa9a4e5218c07122fa7aff46d365bbd05c93a0)
  材料版本 `digest-material-c9cdabdb5d8095218fe8bf8c16aa9a4e5218c07122fa7aff46d365bbd05c93a0@1`；获取方式 `http_full_text`。
  > We’re excited to share that Cognition has signed a definitive agreement to acquire Windsurf, the agentic IDE. — 原文提取
  > The acquisition includes Windsurf’s IP, product, trademark and brand, and strong business. Above all, it includes Windsurf’s world-class people, some of the best talent in our industry, whom we’re privileged to welcome to our team. — 原文提取
- Introducing Devin Desktop · Cognition · [原站](https://cognition.com/blog/introducing-devin-desktop) · [主体档案：Cognition](../entities/companies/Cognition.md) · [本地原件](../../../raw/90faae522ee281d3ee2f3462a6a2b68c198f5bed48d90ff67c721711b1cc943c)
  材料版本 `digest-material-90faae522ee281d3ee2f3462a6a2b68c198f5bed48d90ff67c721711b1cc943c@1`；获取方式 `http_full_text`。
  > We’re excited to announce Devin Desktop - the next generation of Windsurf. — 原文提取
  > Earlier this year, we launched Windsurf 2.0 with the Agent Command Center and Devin inside Windsurf. Since then, one thing has become increasingly clear: the work of software engineers is shifting towards agent management. — 原文提取
- Devin Fusion: Frontier Performance at 60% Lower Cost · Cognition · [原站](https://cognition.com/blog/devin-fusion) · [主体档案：Cognition](../entities/companies/Cognition.md) · [本地原件](../../../raw/525113bcd819cc0e62b9e241761c4323eba7f0c484ee0ed9c15f050fee93ab04)
  材料版本 `digest-material-525113bcd819cc0e62b9e241761c4323eba7f0c484ee0ed9c15f050fee93ab04@1`；获取方式 `http_full_text`。
  > It's no longer sustainable to use the most expensive models on every task. But existing tools for mixing models suck. They look nice on most benchmarks but fail to write code you'd actually merge. — 原文提取
  > At Cognition, we specialize in routing across frontier models without sacrificing intelligence. — 原文提取
- Devin can now Manage Devins · Cognition · [原站](https://cognition.com/blog/devin-can-now-manage-devins) · [主体档案：Cognition](../entities/companies/Cognition.md) · [本地原件](../../../raw/224ebd53c3fc5b58bf66e82ad0acb601d4560487e0a28547e0464094c0a8f7a4)
  材料版本 `digest-material-224ebd53c3fc5b58bf66e82ad0acb601d4560487e0a28547e0464094c0a8f7a4@1`；获取方式 `http_full_text`。
  > Starting today, Devin can break down large tasks and delegate them to a team of managed Devins that work in parallel. — 原文提取
  > Each managed Devin is a full Devin, running in its own isolated virtual machine with its own terminal, browser, and development environment. — 原文提取
- Devin Review: AI to Stop Slop · Cognition · [原站](https://cognition.com/blog/devin-review) · [主体档案：Cognition](../entities/companies/Cognition.md) · [本地原件](../../../raw/cd73f1d9b95401f1e6c702723fbeab75a4e3932b71a2de275af1710dc8cd2ade)
  材料版本 `digest-material-cd73f1d9b95401f1e6c702723fbeab75a4e3932b71a2de275af1710dc8cd2ade@1`；获取方式 `http_full_text`。
  > As coding agents proliferate, the # of PRs increases, but the quality of that code can be mixed, and the size of each PR is increasing past maintainers' ability to understand. — 原文提取
  > That's why we built Devin Review, a code review tool that uses state-of-the-art AI + UX to scale human understanding of ever-more-complex code diffs —whether authored by a human, or an agent. — 原文提取
- How Eight Sleep Uses Devin as a Data Analyst · Cognition · [原站](https://cognition.com/blog/how-eight-sleep-uses-devin-as-a-data-analyst) · [主体档案：Cognition](../entities/companies/Cognition.md) · [本地原件](../../../raw/8ae8ca1808d01a47fb6549326066af6729fdc0eab87cf93752fe1944c30a52bc)
  材料版本 `digest-material-8ae8ca1808d01a47fb6549326066af6729fdc0eab87cf93752fe1944c30a52bc@1`；获取方式 `http_full_text`。
  > Building the future of sleep requires us to make data-driven product, operations, and finance decisions. But as a small team, we faced a challenge every scaling company knows well: the flood of random data asks . — 原文提取
  > "Can you pull yesterday's sales by channel? Can you check why this number looks off? Can we get a new dashboard for tomorrow's launch" Even with dbt, Looker, and Snowflake powering our analytics stack, these requests piled up. — 原文提取
- How Nubank refactors millions of lines of code to improve engineering efficiency with Devin · Cognition · [原站](https://devin.ai/customers/nubank) · [主体档案：Cognition](../entities/companies/Cognition.md) · [本地原件](../../../raw/749e274859bc430c2a5961bca07037926be65325db96fa37de95ee0580cf4bda)
  材料版本 `digest-material-749e274859bc430c2a5961bca07037926be65325db96fa37de95ee0580cf4bda@1`；获取方式 `http_full_text`。
  > Nubank is the largest financial technology bank in Latin America, serving over 110 million customers across Brazil, Mexico, and Colombia since its founding in 2013. — 原文提取
  > One of Nubank’s most critical, company-wide projects for 2023-2024 was a migration of their core ETL — an 8 year old, multi-million lines of code monolith — to sub-modules. — 原文提取
- How Wayfair's 1,600+ engineers went all in on cloud agents · Cognition · [原站](https://devin.ai/customers/wayfair) · [主体档案：Cognition](../entities/companies/Cognition.md) · [本地原件](../../../raw/53e459efc18780f54938a261c621f8c654d2d45460025961777475c9c06a60d5)
  材料版本 `digest-material-53e459efc18780f54938a261c621f8c654d2d45460025961777475c9c06a60d5@1`；获取方式 `http_full_text`。
  > Wayfair sells everything for the home to about 21 million active customers, with more than \$12 billion in annual revenue, a catalog of 40 million items, and a supply chain built to move large, bulky products quickly. — 原文提取
  > Fiona Tan, Wayfair's CTO, thinks home may be the hardest category to sell online. Wayfair is determined to make it easier, from helping shoppers discover and find products, to checkout, to delivery. — 原文提取
- How GE Aerospace uses Devin to invent the future of flight · Cognition · [原站](https://devin.ai/customers/geaerospace) · [主体档案：Cognition](../entities/companies/Cognition.md) · [本地原件](../../../raw/9dafa33021f2c564c24785aadc62d8c9560bf975d6fbe818c5d15b7c07b71494)
  材料版本 `digest-material-9dafa33021f2c564c24785aadc62d8c9560bf975d6fbe818c5d15b7c07b71494@1`；获取方式 `http_full_text`。
  > GE Aerospace designs, manufactures, and services jet engines and integrated systems for commercial and military aircraft, powering 3 out of every 4 commercial flights worldwide. — 原文提取
  > GE Aerospace has been advancing the technology of flight for more than a century. — 原文提取
- How Rohlik Group is building the agent-driven grocery company · Cognition · [原站](https://devin.ai/customers/rohlikgroup) · [主体档案：Cognition](../entities/companies/Cognition.md) · [本地原件](../../../raw/ac52ad5fb2ccdb5e923ac1206017fb4c17308cfb237b08f81fa4215d1be65bbb)
  材料版本 `digest-material-ac52ad5fb2ccdb5e923ac1206017fb4c17308cfb237b08f81fa4215d1be65bbb@1`；获取方式 `http_full_text`。
  > Rohlik Group is an online grocery company operating in five countries, founded in the Czech Republic, that delivers a full weekly shop of 17,000 products within 60 minutes or within 15-minute delivery slots. — 原文提取
  > Rohlik was one of the first unicorns founded in the Czech Republic, and after ten years on the market it remains one of the country's most loved brands. From the outside it looks like a grocery company. — 原文提取
- How Tavrn multiplies output across every function inside HIPAA constraints · Cognition · [原站](https://devin.ai/customers/tavrn) · [主体档案：Cognition](../entities/companies/Cognition.md) · [本地原件](../../../raw/c3c1ec509dbfa8a6ab8fdbb9abd2c54933deb74d1b5741617e6bcf19f000da35)
  材料版本 `digest-material-c3c1ec509dbfa8a6ab8fdbb9abd2c54933deb74d1b5741617e6bcf19f000da35@1`；获取方式 `http_full_text`。
  > Tavrn builds AI-powered infrastructure for retrieving medical records across the US, serving 500+ law firms, and has raised \$21.6M since its founding in San Francisco in 2022. — 原文提取
  > Tavrn is building the retrieval layer for medical records in the US, connecting to providers nationwide — from the largest health systems to the long tail of clinics that still rely on fax, paper, and phone calls. — 原文提取
- Cognizant and Cognition put autonomous AI engineering into production at Odyssey Logistics, with a 37 percent net cost saving · Cognizant · [原站](https://news.cognizant.com/2026-09-23-Cognizant-and-Cognition-put-autonomous-AI-engineering-into-production-at-Odyssey-Logistics,-with-a-37-percent-net-cost-saving) · [主体档案：Cognizant](../entities/companies/Cognizant.md) · [本地原件](../../../raw/300af8e4ebe04ed57a6d68024132d866eddee29dbf1d519dd9649f7407aca5a2)
  材料版本 `digest-material-300af8e4ebe04ed57a6d68024132d866eddee29dbf1d519dd9649f7407aca5a2@1`；获取方式 `http_full_text`。
  > Rebuilding Odyssey's transportation management platform from legacy forms into cloud-native software, with Odyssey reporting a 37 percent net cost saving inside a fixed budget and accelerated timeline. — 原文提取
  > Enterprises modernizing their technology estates face a persistent constraint: the work is often well understood, but engineering capacity is scarce and conventional modernization programs can run for a year or more before delivering value. — 原文提取
- Exclusive: Cognition launches Devin Bots to compete with OpenAI's Dots and Anthropic's Duet · Fortune · [原站](https://fortune.com/2026/11/17/exclusive-cognition-bets-on-devin-bots-coding-agents-in-challenge-to-anthropics-duet-and-openais-dots/) · [主体档案：Fortune](../entities/labs/Fortune.md) · [本地原件](../../../raw/5372b71760e6a480bfc1938377ebc470f73ebcf02851ea9165cebb2d4f510b37)
  材料版本 `digest-material-5372b71760e6a480bfc1938377ebc470f73ebcf02851ea9165cebb2d4f510b37@1`；获取方式 `http_full_text`。
  > Cognition’s AI coder just got promoted. The startup, currently valued at \$48 billion, helped kick off the race to build coding agents with its viral product Devin. — 原文提取
  > Devin Bots is Wu’s bet that the smarter AI models get, the more the product built around them matters. — 原文提取
- Cognition is in talks to raise at a \$75 billion valuation, two months after its \$48 billion round · MLQ.ai · [原站](https://mlq.ai/news/cognition-is-in-talks-to-raise-at-a-75-billion-valuation-two-months-after-its-48-billion-round/) · [主体档案：MLQ.ai](../entities/labs/MLQ.ai.md) · [本地原件](../../../raw/26a99c2b73a4bd18bfbabf67ca389250d1f2d82166d62c3fa797669078a2e043)
  材料版本 `digest-material-26a99c2b73a4bd18bfbabf67ca389250d1f2d82166d62c3fa797669078a2e043@1`；获取方式 `http_full_text`。
  > Cognition is in funding talks at a \$75 billion valuation and is considering raising \$2 billion or more, Bloomberg reported, citing people familiar with the matter \[1\] . — 原文提取
  > It raised more than \$2 billion at a \$48 billion valuation in September; it has raised over \$3 billion so far in 2026 \[1\] . — 原文提取
- Cognition raises more than \$2 billion at a \$48 billion valuation as AI coding competition widens · MLQ.ai · [原站](https://mlq.ai/news/cognition-raises-more-than-2-billion-at-a-48-billion-valuation-as-ai-coding-competition-widens/) · [主体档案：MLQ.ai](../entities/labs/MLQ.ai.md) · [本地原件](../../../raw/ad4ab58aa8ec7e285d09e192b377b5a08802d0a08ac38f5166eae49cb3bd20a2)
  材料版本 `digest-material-ad4ab58aa8ec7e285d09e192b377b5a08802d0a08ac38f5166eae49cb3bd20a2@1`；获取方式 `http_full_text`。
  > Cognition raised more than \$2 billion in Series E funding at a \$48 billion valuation, led by Andreessen Horowitz and Accel alongside existing investors Founders Fund, General Catalyst and Avenir. — 原文提取
  > The Information reported that Cognition leases an Nvidia server cluster costing hundreds of millions of dollars annually and could burn \$800 million in cash this year. — 原文提取

归属与范围：已沿微信公众号「具身alpha」（2026-11-27）触发线索穿透抓取 Cognition 官方博客（Series E \$48B、\$1B ARR、Windsurf 收购、Devin Desktop、Devin Fusion、Devin 嵌套管理 / Bots、Devin Review、DeepWiki、Eight Sleep）、Devin 官方客户案例（Nubank、Wayfair、GE Aerospace、Rohlik Group、Tavrn、Linktree）、Cognizant 联合 Odyssey Logistics 新闻稿（2026-09-23）、Fortune 对 Scott Wu 专访及花旗 CEO 电话会披露（2026-11-17）、以及 MLQ.ai 对彭博 11-20 报道与 The Information 口径核查摘要。核查纠正了微信稿在年初 ARR 基数、企业毛利率（不含模型训练成本）与 Devin Fusion 单位成本口径上的压缩或混淆，并新建/补全 Cognition、Devin 系列产品、Windsurf 并购及客户/竞争本体边；Bloomberg 与 The Information 付费墙原文及 Rohlik 4 月单月会话细节按未获取/待核验保留缺口。

来源缺口：

- `unavailable`：2026-11-20 Bloomberg 关于 Cognition 正洽谈以约 750 亿美元估值融资至少 20 亿美元的原始报道，以及 The Information 关于企业毛利率近 50%（剔除模型训练成本）、数亿美元 NVIDIA 集群租赁与约 8 亿美元年现金消耗、单一客户占约 10% 收入的原文受付费墙限制未能直采，当前以 Reuters/TradingView 通讯社标题与 MLQ.ai 摘要交叉核对。 [线索](https://mlq.ai/news/cognition-is-in-talks-to-raise-at-a-75-billion-valuation-two-months-after-its-48-billion-round/)
- `not_disclosed`：Cognition 未公开经审计 GAAP 收入、完整损益表、DANA 数据分析与非工程用例的独立 ARR 拆分，亦未官方披露 2026 年底超越 20 亿美元 ARR 的书面指引（The Information 对年底运行率的市场估算口径差异极大）。 [线索](https://cognition.com/blog/series-e)
- `pending_verification`：触发微信稿提及的「2026 年初披露 ARR 1 亿美元」「Rohlik 于 2026-04-24 披露前一个月 371 名员工发起 1,500 次数据分析会话」「2025 年 12 月开放 DANA」「美国劳工统计局 2025 年 5 月编程岗位约 3,000 亿美元 vs 管理商业金融岗位约 2.6 万亿美元年工资总额」未在本次抓取的 Cognition 客户页直接列示，待对照 2026-04 原始发布及 BLS OES 统计表补核。 [线索](https://devin.ai/customers/rohlikgroup)

[返回赛道总览](../赛道总览.md#digest-169ee4638425e463) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
