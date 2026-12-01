# Mihail Eric

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 核心定位与说明：Stanford CS146S 主讲人、Monaco Head of AI、前 Storia AI 联合创始人及 Amazon Alexa AI 科学家，发布 coding agent 与 B2B Agent 架构思考 同步发布 Stanford CS146S 课程更新、AI 编程工具链观察与行业嘉宾交流一线动态 维护 CS146S Fall 2026 Week 1–5 官方作业与环境依赖仓库
- 关联账号与官方入口：
  - github（Mihail Eric）：[账号主页](https://github.com/mihail911) · 登记对象 `digest-publisher-3ce7852b2587aa30bdb99bcf` — 维护 CS146S Fall 2026 Week 1–5 官方作业与环境依赖仓库
  - website（Mihail Eric）：[机构／作者主页](https://www.mihaileric.com/) · 登记对象 `digest-publisher-76879b6c9d325361be070b96` — Stanford CS146S 主讲人、Monaco Head of AI、前 Storia AI 联合创始人及 Amazon Alexa AI 科学家，发布 coding agent 与 B2B Agent 架构思考
  - x（Mihail Eric）：[账号主页](https://x.com/mihail_eric) · 登记对象 `digest-publisher-40efc679f7f0992c85821634` — 同步发布 Stanford CS146S 课程更新、AI 编程工具链观察与行业嘉宾交流一线动态

<!-- curated-profile:begin -->
## 背景与核心定位
- 身份与职业履历：Mihail Eric 为人工智能工程师、创业者与斯坦福大学讲师；早年曾任 Amazon Alexa AI 早期科学家参与初代大模型研发，2024 年联合创立 YC S24 孵化项目 Storia AI（开源代码库助手 Sage），现任企业 GTM AI 平台 Monaco Head of AI。
- 教学与行业影响：创办并主讲斯坦福大学 AI 原生软件工程课程 CS146S《The Modern Software Developer》，联合 Anthropic、Vercel、Factory 等一线嘉宾讲授 Agent Harness、FastMCP 工具契约、Hooks 护栏与分层代码审查。
- 开源维护：在 GitHub（mihail911/modern-software-dev-assignments）维护 CS146S 官方课程作业模板。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Stanford CS146S](../labs/Stanford%20CS146S.md) · 任职 / 隶属 · Lead Instructor（rule_verified/verified）


## 2. 阅读笔记与原文 Highlight（Reading Highlights & Marginalia）

### 🖍️ 摘录与批注：《斯坦福 CS146S：现代软件开发者 / The Modern Softwa…》（1 条）

关联文章：[《斯坦福 CS146S：现代软件开发者 / The Modern Software Developer》](../../blogs/%E6%96%AF%E5%9D%A6%E7%A6%8F%20CS146S%EF%BC%9A%E7%8E%B0%E4%BB%A3%E8%BD%AF%E4%BB%B6%E5%BC%80%E5%8F%91%E8%80%85%20_%20The%20Modern%20Software%20Developer.md)

- 这篇很不错

> 导读核心结论：口径与利益：触发线索为 Robotics\_Notebooks 词条 与用户在 #386 后留下的追查批注「这篇很不错」。本篇已穿透核对 Stanford CS146S 官方门户、Stanford Bulletin 2274401、主讲人 Mihail Eric 官方作业仓库（GitHub）（README + Week 1–5 模板）及 Fall 2026 前 8 套 127 页公开讲义；课程由斯坦福讲师兼 Monaco AI 负责人 Mihail Eric（@mihail\_e…


## 3. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [斯坦福 CS146S：现代软件开发者 / The Modern Software Developer](../../blogs/%E6%96%AF%E5%9D%A6%E7%A6%8F%20CS146S%EF%BC%9A%E7%8E%B0%E4%BB%A3%E8%BD%AF%E4%BB%B6%E5%BC%80%E5%8F%91%E8%80%85%20_%20The%20Modern%20Software%20Developer.md)

2026-11-15 · 来源：Stanford CS146S (themodernsoftware.dev) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E6%96%AF%E5%9D%A6%E7%A6%8F%20CS146S%EF%BC%9A%E7%8E%B0%E4%BB%A3%E8%BD%AF%E4%BB%B6%E5%BC%80%E5%8F%91%E8%80%85%20_%20The%20Modern%20Software%20Developer.md) · [微信原件](../../../../raw/0853edc6ca59cac0b31296eddd40587a0b28fe39d65ab7391b6ce3fc2b205ae2) · 固定版本 `digest-material-0853edc6ca59cac0b31296eddd40587a0b28fe39d65ab7391b6ce3fc2b205ae2@1`

> ## 一句话定义 CS146S: The Modern Software Developer 是 Stanford University 的 AI 原生软件工程课程；2026 秋季版本以 coding agent、MCP、Agent Skills、规范驱动开发和软件工厂为主线，让开发者在真实仓库上练习可观察、可约束、可评估的人机协作，而不只是让模型生成代码。

> ### 五项关键判断 1. 观测与推断分开： Week 1 要基于实际 HTTP 请求和工具调用编号，把行为结论标成 \[OBSERVED\] 或 \[INFERRED\]。 2. 工具接口先于提示词： Week 2 要把参数约束写入 schema、裁剪返回值，并通过 MCP 协议测试可调用性；对不可逆写操作增加 dry\_run 或预览确认。 3. Skill 不等于脚本别名： Week 3 要包含需要判断的分支，且验证“应该触发”和“近似但不应该触发”两类输入。 4. 仓库上下文必须可执行： Week 4 的 AGENTS.md / CLAUDE.md 需要真实的目录结构、构建测试命令、约定及禁改范围，而不是通用口号。 5. 评估证据不能过度外推： Week 5 对三个不同仓库比较成熟度、八大维度和具体失败项，明确小样本的适用边界。

关联一手材料：

- mihail911/modern-software-dev-assignments (Fall 2026 Week 1–5 Official Assignments)（Mihail Eric / Stanford CS146S）· [原站](https://github.com/mihail911/modern-software-dev-assignments) · [本地原件](../../../../raw/270265b91a21a6b1f87405c77ba7b0807914269a30956974243ed4668493b9ab) · 版本 `digest-material-270265b91a21a6b1f87405c77ba7b0807914269a30956974243ed4668493b9ab@1`
  > This is the home of the assignments for CS146S: The Modern Software Developer, taught at Stanford University fall 2026. — 原文提取


## 4. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：Stanford CS146S Fall 2026 L06（10-08 Lee Robinson 嘉宾讲）Google Drive PDF 仅返回预览框架，未直采全文（已有 YouTube 课堂录像 L1OBRtfPS34 验证存在）。 [线索](https://drive.google.com/file/d/1b8WiBk_lcB3ue-jZMLijSUMLj6SDiF6Z/view?usp=drive_link)（关联：[《斯坦福 CS146S：现代软件开发者 / The Modern Software Developer》](../../blogs/%E6%96%AF%E5%9D%A6%E7%A6%8F%20CS146S%EF%BC%9A%E7%8E%B0%E4%BB%A3%E8%BD%AF%E4%BB%B6%E5%BC%80%E5%8F%91%E8%80%85%20_%20The%20Modern%20Software%20Developer.md)）
- `not_disclosed`：官方作业仓库 mihail911/modern-software-dev-assignments 仅开放 Week 1–5 说明与模板，Week 6–10（含后半程 CI/CD 流水线、SAST 安全与异步后台 Agent）作业与评分细则未公开。 [线索](https://github.com/mihail911/modern-software-dev-assignments)（关联：[《斯坦福 CS146S：现代软件开发者 / The Modern Software Developer》](../../blogs/%E6%96%AF%E5%9D%A6%E7%A6%8F%20CS146S%EF%BC%9A%E7%8E%B0%E4%BB%A3%E8%BD%AF%E4%BB%B6%E5%BC%80%E5%8F%91%E8%80%85%20_%20The%20Modern%20Software%20Developer.md)）
- `not_disclosed`：Fall 2026 共 20 讲中，L08/L10/L12/L14 嘉宾讲、L13（安全）、L15（后台 Agent）及 L16–L20 讲义与校内 Canvas 录播未提供公开全文入口。 [线索](https://themodernsoftware.dev/)（关联：[《斯坦福 CS146S：现代软件开发者 / The Modern Software Developer》](../../blogs/%E6%96%AF%E5%9D%A6%E7%A6%8F%20CS146S%EF%BC%9A%E7%8E%B0%E4%BB%A3%E8%BD%AF%E4%BB%B6%E5%BC%80%E5%8F%91%E8%80%85%20_%20The%20Modern%20Software%20Developer.md)）

- [《斯坦福 CS146S：现代软件开发者 / The Modern Software Developer》](../../blogs/%E6%96%AF%E5%9D%A6%E7%A6%8F%20CS146S%EF%BC%9A%E7%8E%B0%E4%BB%A3%E8%BD%AF%E4%BB%B6%E5%BC%80%E5%8F%91%E8%80%85%20_%20The%20Modern%20Software%20Developer.md)：由 Robotics\_Notebooks 词条触发，穿透核验 Stanford CS146S 官方门户（themodernsoftware.dev）、Stanford Bulletin 2274401、主讲人 Mihail Eric 官方主页/X 及官方 GitHub 作业仓库（README + week1–5/assignment.md），对照 Fall 2026 前 8 套 127 页公开讲义并补充第 4 个一手条目（cs146s-modern-software-developer.md）的 GitHub publisher\_accounts 及 Mihail Eric、Stanford University、Boris Cherney、Gaspar Garcia、Martin Casado 等本体关系边；同时重排正文为机制与 Week 1–5 架构先行，显式标注 Week 6–10 及未公开讲次缺口。
