# Dave Rensin

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 定位与说明：发表 EGM 原型理念文章并署名仓库系统架构文档
- 关联账号与官方入口：
  - Medium（Dave Rensin）：[账号主页](https://medium.com/@drensin) · 登记对象 `digest-publisher-117e68342d0427fee256cb06` — 发表 EGM 原型理念文章并署名仓库系统架构文档

<!-- curated-profile:begin -->
## 背景与核心定位
- 人物履历：Google Distinguished Engineer（杰出工程师），长期从事大规模软件工程可靠性与 AI 辅助工程方法论研究。
- 核心贡献：2026 年在 Medium 发表《Elephants, Goldfish, and the New Golden Age of Software Engineering》，提出「大象（深上下文起草）+ 金鱼（零上下文独立评审）」范式，并与 Jim Quinn、Elise Ewing 共同署名 Google 开源仓库 google/elephant-goldfish-model 的系统架构规范（docs/designs/architecture.md）。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Google](../companies/Google.md) · 任职 / 隶属（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Google Elephant-Goldfish Model（EGM）拆解：大象起草与金鱼隔离 5 阶段规格评审架构及多宿主边界](../../blogs/google_elephant-goldfish-model%EF%BC%9AGoogle%20%E5%BC%80%E6%BA%90%E7%9A%84%E8%AE%BE%E8%AE%A1%E5%85%88%E8%A1%8C%E6%8A%80%E8%83%BD%E5%8C%85.md)

2026-11-15 · 来源：Google (GitHub: google/elephant-goldfish-model · egm.dev) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/google_elephant-goldfish-model%EF%BC%9AGoogle%20%E5%BC%80%E6%BA%90%E7%9A%84%E8%AE%BE%E8%AE%A1%E5%85%88%E8%A1%8C%E6%8A%80%E8%83%BD%E5%8C%85.md) · [微信原件](../../../../raw/214ae8fa01e165d9d9acf2c1d555f13da13ec9aec6ee19958181b02bf34a482b) · 固定版本 `digest-material-214ae8fa01e165d9d9acf2c1d555f13da13ec9aec6ee19958181b02bf34a482b@1`

> 如果你用 AI 写代码时反复遇到同一类问题——它写得很顺，却总在"我以为你之前说过"的地方出错——那多半不是模型不够聪明，而是它太清楚你们此前聊过什么。Google 开源的一套技能包 google/elephant-goldfish-model 专门处理这件事：写代码之前先把规格写清楚，并且让一个拿不到此前对话的审阅者去找毛病。

> 值得一看的理由很具体：Google 内部工程师在用，而且它把"做不到就停下来"写成了硬规则——这是大多数 AI 协作工具不会做的一步。

关联一手材料：

- EGM Architecture & System Lifecycle (docs/designs/architecture.md)（Google）· [原站](https://raw.githubusercontent.com/google/elephant-goldfish-model/main/docs/designs/architecture.md) · [本地原件](../../../../raw/b244b91d4588db4ef1c9409f4de57a8999b262525b38afc5ea92c6e55e49b3e3) · 版本 `digest-material-b244b91d4588db4ef1c9409f4de57a8999b262525b38afc5ea92c6e55e49b3e3@1`
  > The Elephant-Goldfish Model (EGM) is an implementation of Spec-Driven Development (SDD) based on Elephants, Goldfish, and the New Golden Age of Software Engineering. — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：Dave Rensin 发表于 Medium 的概念原型文章《Elephants, Goldfish, and the New Golden Age of Software Engineering》返回 HTTP 403 Forbidden，未能取回该文完整原文，仅通过仓库 README.md、docs/designs/architecture.md 引用及公开检索摘要间接印证核心理念。 [线索](https://medium.com/@drensin/elephants-goldfish-and-the-new-golden-age-of-software-engineering-c33641a48874)（关联：[《Google Elephant-Goldfish Model（EGM）拆解：大象起草与金鱼隔离 5 阶段规格评审架构及多宿主边界》](../../blogs/google_elephant-goldfish-model%EF%BC%9AGoogle%20%E5%BC%80%E6%BA%90%E7%9A%84%E8%AE%BE%E8%AE%A1%E5%85%88%E8%A1%8C%E6%8A%80%E8%83%BD%E5%8C%85.md)）
- `not_disclosed`：google/elephant-goldfish-model 全仓与 TESTING.md 仅提供 frontmatter 校验、链接完整性检查与少量 Claude/Codex 隔离探针，未披露对比同上下文自审在返工率、缺陷密度或 Token 成本上的受控消融评测数据。 [线索](https://github.com/google/elephant-goldfish-model/blob/main/TESTING.md)（关联：[《Google Elephant-Goldfish Model（EGM）拆解：大象起草与金鱼隔离 5 阶段规格评审架构及多宿主边界》](../../blogs/google_elephant-goldfish-model%EF%BC%9AGoogle%20%E5%BC%80%E6%BA%90%E7%9A%84%E8%AE%BE%E8%AE%A1%E5%85%88%E8%A1%8C%E6%8A%80%E8%83%BD%E5%8C%85.md)）

- [《Google Elephant-Goldfish Model（EGM）拆解：大象起草与金鱼隔离 5 阶段规格评审架构及多宿主边界》](../../blogs/google_elephant-goldfish-model%EF%BC%9AGoogle%20%E5%BC%80%E6%BA%90%E7%9A%84%E8%AE%BE%E8%AE%A1%E5%85%88%E8%A1%8C%E6%8A%80%E8%83%BD%E5%8C%85.md)：已穿透二次编译公众号（段燚的学习笔记，2026-11-15），直接拉取并核验 GitHub 仓库 google/elephant-goldfish-model 主分支（2026-11-30 更新，24,225 stars，Apache-2.0）之 README.md、docs/designs/architecture.md、skills/egm-review/SKILL.md、resources/execution\_instructions.md、docs/harnesses.md、TESTING.md 与项目官网 egm.dev 全文快照；补全核心维护者 Oliver Newth 与概念提出者 Dave Rensin 档案及与 Google 的隶属关系，同时显式保留 Dave Rensin Medium 原文 HTTP 403 未取回及仓库缺乏定量消融评测的证据缺口。
