# Andrew Mager

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 定位与说明：—
- 关联账号与官方入口：—

<!-- curated-profile:begin -->
## 背景与核心定位
- 任职与经历：Uber Frontier Tech Labs 资深主任工程师（Staff Engineer），主导构建 Uber 内部 Software Factory Playbook 与企业级 Agent Skills 平台。
- 工程研究焦点：围绕规格驱动的智能体开发（spec-driven, agent-run development）推进多宿主技能标准化、Skill Workshop 生命周期编译、aifx 工具链集成与大规模技能评测闭环，为《How Uber Evals 1 Million Agent Skill Invocations a Month》（2026-11-23）第一署名作者。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Uber](../companies/Uber.md) · 任职 / 隶属 · Staff Engineer, Frontier Tech Labs（decision1_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Uber 工程博客：5,300 个 Agent Skills 与百万级月调用的跨宿主分发、盲判消融与降本治理](../../blogs/%E3%80%8CUber%E5%B7%A5%E7%A8%8B%E5%8D%9A%E5%AE%A2%E3%80%8DSkill%E4%B8%80%E5%B9%B4%E4%BB%8E1%E4%B8%AA%E6%B6%A8%E5%88%B05000%E4%B8%AA%EF%BC%8C%E6%9C%88%E8%B0%83%E7%99%BE%E4%B8%87%E6%AC%A1%E9%9D%A0%E7%9B%B2%E6%B5%8B%E8%AF%84%E8%B4%A8%E9%87%8F.md)

2026-11-30 · 来源：Uber Engineering Blog · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E3%80%8CUber%E5%B7%A5%E7%A8%8B%E5%8D%9A%E5%AE%A2%E3%80%8DSkill%E4%B8%80%E5%B9%B4%E4%BB%8E1%E4%B8%AA%E6%B6%A8%E5%88%B05000%E4%B8%AA%EF%BC%8C%E6%9C%88%E8%B0%83%E7%99%BE%E4%B8%87%E6%AC%A1%E9%9D%A0%E7%9B%B2%E6%B5%8B%E8%AF%84%E8%B4%A8%E9%87%8F.md) · [微信原件](../../../../raw/3242c33cc58f4461d3a7541cd4d02864a64f5d8e2fe05c32554e913e9d7d65f5) · 固定版本 `digest-material-3242c33cc58f4461d3a7541cd4d02864a64f5d8e2fe05c32554e913e9d7d65f5@1`

> 2025 年 10 月，Uber 的内部技能市场里躺着 1 个 skill。一年之后，这个数字变成了 5000 多个，写过 skill 的有几千人，agent 在一个月里调用它们超过 100 万次。

> 分层随之而来。任何团队都能开一个 Domain 区域，自己指定审查人，一次同伴批准加一次 CI 检查就能发布，不必等中央小组。用得广的 skill 升到 Core，被推荐、被测试、由固定团队维护，平台团队审查每一处改动。再往上是 Always-on，约 100 个通用技能默认对所有人开启，新员工第一次打开 agent 就带着能用的工具，覆盖提 PR、代码审查、工具访问、数据分析和对话。质量标准随层级升高，发布速度随之下降。


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：Uber 官方博客正文未披露全公司月度 100 万次以上技能调用对应的绝对 Token 支出总额、各模型与代理宿主（Claude Code / Codex / OpenCode / 自研代理）分拆调用份额，以及罕见高风险工作流评测的量化精度指标。 [线索](https://www.uber.com/us/en/blog/optimizing-ubers-agent-skills/)（关联：[《Uber 工程博客：5,300 个 Agent Skills 与百万级月调用的跨宿主分发、盲判消融与降本治理》](../../blogs/%E3%80%8CUber%E5%B7%A5%E7%A8%8B%E5%8D%9A%E5%AE%A2%E3%80%8DSkill%E4%B8%80%E5%B9%B4%E4%BB%8E1%E4%B8%AA%E6%B6%A8%E5%88%B05000%E4%B8%AA%EF%BC%8C%E6%9C%88%E8%B0%83%E7%99%BE%E4%B8%87%E6%AC%A1%E9%9D%A0%E7%9B%B2%E6%B5%8B%E8%AF%84%E8%B4%A8%E9%87%8F.md)）
- `unavailable`：原文 Figure 3（2026 年 3–10 月分代理月度调用堆叠柱状图）与 Figure 13（各技能盲判消融胜率排名图）的逐项精确数值嵌于静态栅格图片内，纯文本抓取仅获得图注与正文提及的 87% 数据仓库查询胜率等核心锚点，未获取其余技能逐项百分比读数。 [线索](https://www.uber.com/us/en/blog/optimizing-ubers-agent-skills/)（关联：[《Uber 工程博客：5,300 个 Agent Skills 与百万级月调用的跨宿主分发、盲判消融与降本治理》](../../blogs/%E3%80%8CUber%E5%B7%A5%E7%A8%8B%E5%8D%9A%E5%AE%A2%E3%80%8DSkill%E4%B8%80%E5%B9%B4%E4%BB%8E1%E4%B8%AA%E6%B6%A8%E5%88%B05000%E4%B8%AA%EF%BC%8C%E6%9C%88%E8%B0%83%E7%99%BE%E4%B8%87%E6%AC%A1%E9%9D%A0%E7%9B%B2%E6%B5%8B%E8%AF%84%E8%B4%A8%E9%87%8F.md)）
- `pending_verification`：原文披露的默认 MCP 预载 50,000–70,000 tokens 及 50 行宽表查询从约 140 万降至约 900 tokens 的对比数据为 Uber 内部估算量级（原文注明 Token counts are our estimates），尚缺受控基准与外部独立复现数据。 [线索](https://www.uber.com/us/en/blog/optimizing-ubers-agent-skills/)（关联：[《Uber 工程博客：5,300 个 Agent Skills 与百万级月调用的跨宿主分发、盲判消融与降本治理》](../../blogs/%E3%80%8CUber%E5%B7%A5%E7%A8%8B%E5%8D%9A%E5%AE%A2%E3%80%8DSkill%E4%B8%80%E5%B9%B4%E4%BB%8E1%E4%B8%AA%E6%B6%A8%E5%88%B05000%E4%B8%AA%EF%BC%8C%E6%9C%88%E8%B0%83%E7%99%BE%E4%B8%87%E6%AC%A1%E9%9D%A0%E7%9B%B2%E6%B5%8B%E8%AF%84%E8%B4%A8%E9%87%8F.md)）

- [《Uber 工程博客：5,300 个 Agent Skills 与百万级月调用的跨宿主分发、盲判消融与降本治理》](../../blogs/%E3%80%8CUber%E5%B7%A5%E7%A8%8B%E5%8D%9A%E5%AE%A2%E3%80%8DSkill%E4%B8%80%E5%B9%B4%E4%BB%8E1%E4%B8%AA%E6%B6%A8%E5%88%B05000%E4%B8%AA%EF%BC%8C%E6%9C%88%E8%B0%83%E7%99%BE%E4%B8%87%E6%AC%A1%E9%9D%A0%E7%9B%B2%E6%B5%8B%E8%AF%84%E8%B4%A8%E9%87%8F.md)：已穿透抓取 Uber Engineering Blog 一手原文《How Uber Evals 1 Million Agent Skill Invocations a Month》（2026-11-23，Andrew Mager、Jason Varbedian、Uday Kiran Medisetty 联合署名），完整提取三段式加载、Git 三层治理（Domain/Core/Always-on）、aifx 六层配置合并、OpenTelemetry 12 项指标、Skill Workshop 规格编译与 Linter、5/80/15 评测集与 Minion/AES/devpods 洁净室环境、盲判消融、Code Mode 与四条降本杠杆、log-papercut 及 Fawkes 人机闭环；同步补充 Uber、Uber Engineering、三位作者及核心系统（aifx、Skill Workshop、Minion、Fawkes）的本体关系与架构声明（stack\_claims）。文中图表内逐月分柱读数、各技能盲判胜率逐项柱值及企业级总 Token 支出占比等未在正文文本披露项已如实登记为来源缺口。
