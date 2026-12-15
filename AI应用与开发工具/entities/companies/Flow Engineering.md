# Flow Engineering

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：官方产品与客户案例主页 集中记录 Systems Graph、FLOW.md Skills、Automations API、Branching 与信任护栏 集中发布《Agentic Systems Engineering Handbook》导论、Flow v3 发布与融资备忘录 官方同步产品发布与技术文章动态 官方公司资料与融资公告分发入口
- 关联账号与官方入口：
  - LinkedIn（Flow Engineering）：[账号主页](https://www.linkedin.com/company/flowengineer/) · 登记对象 `digest-publisher-787adf707215b25d35eb989a` — 官方公司资料与融资公告分发入口
  - Official Blog（Flow Engineering）：[机构／作者主页](https://www.flowengineering.com/blog) · 登记对象 `digest-publisher-e1600988c8d87643739c2b10` — 集中发布《Agentic Systems Engineering Handbook》导论、Flow v3 发布与融资备忘录
  - Official Docs（Flow Engineering）：[机构／作者主页](https://docs.flowengineering.com/) · 登记对象 `digest-publisher-033b101fe5de65eebb64dabc` — 集中记录 Systems Graph、FLOW.md Skills、Automations API、Branching 与信任护栏
  - Official Website（Flow Engineering）：[机构／作者主页](https://www.flowengineering.com/) · 登记对象 `digest-publisher-69ae78da27c077c9a8e6df7b` — 官方产品与客户案例主页
  - X（Flow Engineering）：[账号主页](https://x.com/flowenghq) · 登记对象 `digest-publisher-796d899158ba4aae6f66e531` — 官方同步产品发布与技术文章动态

<!-- curated-profile:begin -->
Flow Engineering（官网法律主体包含 TRC Space Ltd. 与 Flow Engineering, Inc.）由前 BAE Systems 与 BP 机械工程师 Pari Singh 创立，早期于 2022 年 12 月在伦敦宣布 EQT Ventures 领投的 \$8.5M 种子轮融资，随后将核心运营与总部扩展至旧金山，聚焦面向航空航天、汽车、防务、机器人与能源硬件团队的 AI 原生系统工程（Agentic Systems Engineering）平台。公司产品 Flow v3 以单一系统图谱（Systems Graph）连接需求、CAD 几何、仿真、Git 代码、测试与合规证据，通过 Organizational Skills（FLOW.md）、事件驱动 Automations（含确定性 Python Script 合并门禁）、Pyodide 沙盒计算与分支隔离人工审批护栏，自动执行跨子系统变更影响分析、预算核查与持续验证（V&V）。2025 年 10 月完成 Sequoia Capital 领投的 \$23M A 轮融资，2026 年 9 月 30 日以 \$750M 估值完成 Valor Equity Partners 与 Atreides Management 联合领投的 \$50M B 轮融资（Roelof Botha 出任董事）；公开客户包括 Rivian（7 个月扩至 1,500 名工程师）、RV Tech、Anduril、Joby Aviation、Stoke Space、General Motors PPU、Intuitive Machines 与 Astranis。
<!-- curated-profile:end -->

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Flow Engineering Agentic 系统工程技术栈：Systems Graph、Skills 与确定性分支护栏](../../blogs/%E7%A1%AC%E4%BB%B6%E7%A0%94%E5%8F%91%E4%BB%8EWaterfall%E3%80%81Iterative%E8%B5%B0%E5%90%91Agentic%EF%BC%88%E4%B8%8B%EF%BC%89%EF%BC%9A%E6%8A%80%E6%9C%AF%E5%B1%82%E9%9D%A2%E5%A6%82%E4%BD%95%E5%AE%9E%E7%8E%B0Agentic%E7%B3%BB%E7%BB%9F%E5%B7%A5%E7%A8%8B.md)

2026-12-10 · 来源：Flow Engineering 官方文档与产品架构（flowengineering.com） · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E7%A1%AC%E4%BB%B6%E7%A0%94%E5%8F%91%E4%BB%8EWaterfall%E3%80%81Iterative%E8%B5%B0%E5%90%91Agentic%EF%BC%88%E4%B8%8B%EF%BC%89%EF%BC%9A%E6%8A%80%E6%9C%AF%E5%B1%82%E9%9D%A2%E5%A6%82%E4%BD%95%E5%AE%9E%E7%8E%B0Agentic%E7%B3%BB%E7%BB%9F%E5%B7%A5%E7%A8%8B.md) · [微信原件](../../../../raw/1ccff8163f832299d353a768390f0c1f717f6ccaf6c5689e492836db787b5f18) · 固定版本 `digest-material-1ccff8163f832299d353a768390f0c1f717f6ccaf6c5689e492836db787b5f18@1`

> Skills是一个可复用的上下文库，将组织的工作方式编码成AI 可以在每一次交互中一致应用的形式。软件工程中的类比很有用：将Skills视为代码库中的函数。它们小巧、可组合且可测试。

> Harness是以系统记录（System of Record）为中心的生态系统。从架构角度看：系统记录位于中心，围绕它的是5个Agents（需求质量检查器、测试用例生成器、合规检查器、影响分析、设计到需求对齐），在这些Agents外围的是Automation（由 Git、CAD、里程碑、需求变更触发）。Skills作为任何Agents或Automation均可调用的共享库存在

关联一手材料：

- Agents — Your team, scaled by a fleet of agents（Flow Engineering）· [原站](https://www.flowengineering.com/product/agents) · [本地原件](../../../../raw/b3e3eed1931f0acd2ed8c0e407f2725e9ee8fbdfa522ee7e8f6b5cb0e8c55060) · 版本 `digest-material-b3e3eed1931f0acd2ed8c0e407f2725e9ee8fbdfa522ee7e8f6b5cb0e8c55060@1`
  > Agents monitor changes, trace impact, catch conflicts, and execute analysis continuously across your program. Your team spends its time solving engineering problems instead of maintaining engineering data. — 原文提取
- Waterfall → Iterative → Agentic: Our new handbook on Agentic Systems Engineering（Flow Engineering）· [原站](https://www.flowengineering.com/blog/ai-handbook) · [本地原件](../../../../raw/746f41dbc59f30d9d78cfd33c7445d209e90b9db41a0d1feb48b755f1a83f21f) · 版本 `digest-material-746f41dbc59f30d9d78cfd33c7445d209e90b9db41a0d1feb48b755f1a83f21f@1`
  > Every generation of hardware has broken the methodology that worked for the last one. — 原文提取

### [Flow Engineering Agentic 系统工程 5 级成熟度模型：Systems Graph、Harness 工程与客户边界](../../blogs/%E7%A1%AC%E4%BB%B6%E7%A0%94%E5%8F%91%E4%BB%8EWaterfall%E3%80%81Iterative%E8%B5%B0%E5%90%91Agentic%EF%BC%88%E4%B8%AD%EF%BC%89%EF%BC%9AAgentic%E7%B3%BB%E7%BB%9F%E5%B7%A5%E7%A8%8B5%E7%BA%A7%E6%88%90%E7%86%9F%E5%BA%A6%E6%A8%A1%E5%9E%8B.md)

2026-12-07 · 来源：Flow Engineering 官方发布（flowengineering.com） · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E7%A1%AC%E4%BB%B6%E7%A0%94%E5%8F%91%E4%BB%8EWaterfall%E3%80%81Iterative%E8%B5%B0%E5%90%91Agentic%EF%BC%88%E4%B8%AD%EF%BC%89%EF%BC%9AAgentic%E7%B3%BB%E7%BB%9F%E5%B7%A5%E7%A8%8B5%E7%BA%A7%E6%88%90%E7%86%9F%E5%BA%A6%E6%A8%A1%E5%9E%8B.md) · [微信原件](../../../../raw/31fe3786aef25500600b150e45fd859be5e92aa2ed180ec5510ff015d0bd1548) · 固定版本 `digest-material-31fe3786aef25500600b150e45fd859be5e92aa2ed180ec5510ff015d0bd1548@1`

> 随着硬件日趋走向软件定义和无人自主化，研发阶段的需求变更日益频繁和复杂，传统硬件研发模式正面临挑战。同时，当Agent越来越多的走进软件和硬件研发流程，未来工程和AI如何协同工作，也成了需要思考的问题。

> 2023年在旧金山成立的AI公司Flow Engineering，提出迭代式开发之后的下一代系统工程范式：Agentic系统工程（Agentic System Engineering，Agentic目前国内没有合适的翻译，译为智能体过于笼统，故保留英文），他们据此提供了对应的平台产品，并获得了Anduril、Rivian、Joby Aviation、RV Tech、Stoke Space等客户。

关联一手材料：

- Waterfall → Iterative → Agentic: Our new handbook on Agentic Systems Engineering（Flow Engineering）· [原站](https://www.flowengineering.com/blog/ai-handbook) · [本地原件](../../../../raw/746f41dbc59f30d9d78cfd33c7445d209e90b9db41a0d1feb48b755f1a83f21f) · 版本 `digest-material-746f41dbc59f30d9d78cfd33c7445d209e90b9db41a0d1feb48b755f1a83f21f@1`
  > Every generation of hardware has broken the methodology that worked for the last one. — 原文提取
- Agents have reached hardware（Flow Engineering）· [原站](https://www.flowengineering.com/blog/agents-have-reached-hardware) · [本地原件](../../../../raw/c7254e423ed79ed3ff0fb926733954973f3f575acf9cac3a99aed1fb5c8174a0) · 版本 `digest-material-c7254e423ed79ed3ff0fb926733954973f3f575acf9cac3a99aed1fb5c8174a0@1`
  > The era of adding more engineers to manage complexity has ended. — 原文提取
- Press Release: Flow Engineering Raises \$50M Series B at \$750M Valuation to Make Hardware Iteration as Fast as Software（Flow Engineering）· [原站](https://www.flowengineering.com/blog/series-b-press-release) · [本地原件](../../../../raw/001a0f763f044006742f30d7b99778474f131a6f7e9c5d301d1c360550675e35) · 版本 `digest-material-001a0f763f044006742f30d7b99778474f131a6f7e9c5d301d1c360550675e35@1`
  > San Francisco, CA — Sept 30, 2026 — Flow Engineering, the agentic platform for hardware development, today announced a \$50 million Series B at a \$750 million valuation. — 原文提取
- Flow Engineering raises an \$8.5m Seed Round（Flow Engineering）· [原站](https://www.flowengineering.com/blog/flow-engineering-raises-8-5-m) · [本地原件](../../../../raw/015beb61a5e3fa89da2b93f880a93a4d59142e6afb3a777a5875d105eaeaf8ac) · 版本 `digest-material-015beb61a5e3fa89da2b93f880a93a4d59142e6afb3a777a5875d105eaeaf8ac@1`
  > We've raised \$8.5m to revolutionise collaboration for 'new age' hardware teams solving humanity's greatest problems. — 原文提取


## 2. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：Flow Engineering 官网 blog/ai-handbook 页面将《The Agentic Systems Engineering Handbook》完整版 PDF 置于工作邮箱表单门禁之后，尚未公开无门禁直链；文中涉及的 5 类核心 Agent 完整枚举、测试用例约 70% 初稿可用率、12 步错误累积示例、Harness 四层抽象与七问成熟度诊断清单及三阶段实施路线尚待取回原版英文 PDF 后逐字复核。 [线索](https://www.flowengineering.com/blog/ai-handbook)（关联：[《Flow Engineering Agentic 系统工程技术栈：Systems Graph、Skills 与确定性分支护栏》](../../blogs/%E7%A1%AC%E4%BB%B6%E7%A0%94%E5%8F%91%E4%BB%8EWaterfall%E3%80%81Iterative%E8%B5%B0%E5%90%91Agentic%EF%BC%88%E4%B8%8B%EF%BC%89%EF%BC%9A%E6%8A%80%E6%9C%AF%E5%B1%82%E9%9D%A2%E5%A6%82%E4%BD%95%E5%AE%9E%E7%8E%B0Agentic%E7%B3%BB%E7%BB%9F%E5%B7%A5%E7%A8%8B.md)）
- `not_disclosed`：Flow Engineering 官方文档、产品页与 B 轮公告均未披露生产客户（Rivian、Anduril、Joby Aviation、RV Tech、Stoke Space 等）在真实产线上的 Agent 误报率、平均检测时间（MTTD）、AI 变更采纳率或对比传统 ALM/PLM 流程的端到端交付周期量化对照实验数据。 [线索](https://www.flowengineering.com/product/agents)（关联：[《Flow Engineering Agentic 系统工程技术栈：Systems Graph、Skills 与确定性分支护栏》](../../blogs/%E7%A1%AC%E4%BB%B6%E7%A0%94%E5%8F%91%E4%BB%8EWaterfall%E3%80%81Iterative%E8%B5%B0%E5%90%91Agentic%EF%BC%88%E4%B8%8B%EF%BC%89%EF%BC%9A%E6%8A%80%E6%9C%AF%E5%B1%82%E9%9D%A2%E5%A6%82%E4%BD%95%E5%AE%9E%E7%8E%B0Agentic%E7%B3%BB%E7%BB%9F%E5%B7%A5%E7%A8%8B.md)）
- `unavailable`：Flow Engineering 官网 blog/ai-handbook 页面将《The Agentic Systems Engineering Handbook》完整版 PDF 置于工作邮箱下载表单之后，未公开直接下载直链；本文涉及 5 级成熟度逐级细则（如 200 需求/1 子系统与 10,000 需求/40 子系统举例、10% 与 100% 变更覆盖率对比及 Level 5 四项度量指标）系经官网公开博文交叉核验主线后，据触发节选稿界定其原文口径边界，完整英文手册 PDF 尚待补充取回。 [线索](https://www.flowengineering.com/blog/ai-handbook)（关联：[《Flow Engineering Agentic 系统工程 5 级成熟度模型：Systems Graph、Harness 工程与客户边界》](../../blogs/%E7%A1%AC%E4%BB%B6%E7%A0%94%E5%8F%91%E4%BB%8EWaterfall%E3%80%81Iterative%E8%B5%B0%E5%90%91Agentic%EF%BC%88%E4%B8%AD%EF%BC%89%EF%BC%9AAgentic%E7%B3%BB%E7%BB%9F%E5%B7%A5%E7%A8%8B5%E7%BA%A7%E6%88%90%E7%86%9F%E5%BA%A6%E6%A8%A1%E5%9E%8B.md)）
- `unavailable`：触发稿所提及的同系列前篇（上：基本概念）与文末所附两条公众号历史链接（mid=2650460330 与 mid=2650461919）未能抓取正文；经检索工作区 AI应用与开发工具 赛道 blogs/ 目录，当前尚无该系列前篇或同作品其他导读副本。 [线索](https://mp.weixin.qq.com/s/IrKCwIEpq8V5m5rwOU8vkQ)（关联：[《Flow Engineering Agentic 系统工程 5 级成熟度模型：Systems Graph、Harness 工程与客户边界》](../../blogs/%E7%A1%AC%E4%BB%B6%E7%A0%94%E5%8F%91%E4%BB%8EWaterfall%E3%80%81Iterative%E8%B5%B0%E5%90%91Agentic%EF%BC%88%E4%B8%AD%EF%BC%89%EF%BC%9AAgentic%E7%B3%BB%E7%BB%9F%E5%B7%A5%E7%A8%8B5%E7%BA%A7%E6%88%90%E7%86%9F%E5%BA%A6%E6%A8%A1%E5%9E%8B.md)）
- `not_disclosed`：Flow Engineering 官方及标杆客户（Rivian、Anduril、Joby Aviation、RV Tech、Stoke Space）均未公开披露各客户当前实际处于 Level 2 至 Level 5 中的哪一成熟度层级，亦未披露生产环境中的真实误报率（False Positive Rate）、平均检测时间（MTTD）、上下文覆盖率、幻觉频率或对照项目交付周期缩短比例。 [线索](https://www.flowengineering.com/blog/series-b-press-release)（关联：[《Flow Engineering Agentic 系统工程 5 级成熟度模型：Systems Graph、Harness 工程与客户边界》](../../blogs/%E7%A1%AC%E4%BB%B6%E7%A0%94%E5%8F%91%E4%BB%8EWaterfall%E3%80%81Iterative%E8%B5%B0%E5%90%91Agentic%EF%BC%88%E4%B8%AD%EF%BC%89%EF%BC%9AAgentic%E7%B3%BB%E7%BB%9F%E5%B7%A5%E7%A8%8B5%E7%BA%A7%E6%88%90%E7%86%9F%E5%BA%A6%E6%A8%A1%E5%9E%8B.md)）

- [《Flow Engineering Agentic 系统工程技术栈：Systems Graph、Skills 与确定性分支护栏》](../../blogs/%E7%A1%AC%E4%BB%B6%E7%A0%94%E5%8F%91%E4%BB%8EWaterfall%E3%80%81Iterative%E8%B5%B0%E5%90%91Agentic%EF%BC%88%E4%B8%8B%EF%BC%89%EF%BC%9A%E6%8A%80%E6%9C%AF%E5%B1%82%E9%9D%A2%E5%A6%82%E4%BD%95%E5%AE%9E%E7%8E%B0Agentic%E7%B3%BB%E7%BB%9F%E5%B7%A5%E7%A8%8B.md)：已穿透至 Flow Engineering 官方产品页（flowengineering.com/product/agents）、官方文档中心（docs.flowengineering.com：ai-automations、skills、automations、ai-automations-and-trust、impact-analysis、activity、the-systems-graph）及官方博文（blog/ai-handbook、blog/series-b-memo），核实 Skills（FLOW.md / My FLOW.md）、Automations 7 类触发器与 Script 合并门禁、分支隔离审批、Pyodide 沙盒 Python 执行、Finder 只读检索子代理、Activity Log 追踪与 Findings 机制；与工作区既有前篇（中）交叉链接。完整版《The Agentic Systems Engineering Handbook》PDF 仍处于官网邮箱表单门禁后（unavailable），手册中涉及 5 类核心 Agent 枚举、70% 测试用例初稿可用率、12 步错误累积与 Harness 4 层/7 问成熟度测试及 3 阶段推进路线已在 gaps 显式登记待原件核验；生产环境误报率、平均检测时间（MTTD）与端到端周期缩短实测对照数据未公开（not\_disclosed）。
- [《Flow Engineering Agentic 系统工程 5 级成熟度模型：Systems Graph、Harness 工程与客户边界》](../../blogs/%E7%A1%AC%E4%BB%B6%E7%A0%94%E5%8F%91%E4%BB%8EWaterfall%E3%80%81Iterative%E8%B5%B0%E5%90%91Agentic%EF%BC%88%E4%B8%AD%EF%BC%89%EF%BC%9AAgentic%E7%B3%BB%E7%BB%9F%E5%B7%A5%E7%A8%8B5%E7%BA%A7%E6%88%90%E7%86%9F%E5%BA%A6%E6%A8%A1%E5%9E%8B.md)：已穿透至 Flow Engineering 官方一手发布矩阵（blog/ai-handbook、blog/agents-have-reached-hardware、blog/series-b-press-release、blog/five-levels-of-iterative-systems-engineering、blog/flow-engineering-raises-8-5-m 及 customers 页），核实三代工程范式、Systems Graph 机制、Harness 工程定位、融资金额与 Rivian/Anduril/Joby Aviation/RV Tech/Stoke Space 客户事实，并纠正触发稿关于“2023年在旧金山成立”的简化表述；《Agentic系统工程手册》完整版 PDF 因官网邮箱留资门禁未直接取回，已在 gaps 显式登记 unavailable，生产环境误报率、MTTD 与周期对比实测指标登记为 not\_disclosed；已检索工作区确定尚无同系列前篇（上/下）及同作品副本。
