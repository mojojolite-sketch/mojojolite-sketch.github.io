# Noah Ziems

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 定位与说明：Resident @ Laude Institute，前 MIT CSAIL，Notre Dame 博士，DSPy 核心贡献者 维护 Ziems/tracepress 仓库（Apache-2.0）
- 关联账号与官方入口：
  - GitHub（Noah Ziems）：[账号主页](https://github.com/Ziems) · 登记对象 `digest-publisher-f87daa5f1da5ea87b75180b4` — 维护 Ziems/tracepress 仓库（Apache-2.0）
  - Personal Blog（Noah Ziems）：[机构／作者主页](https://noahziems.com/) · 登记对象 `digest-publisher-faeba77225bf592d5c0d1192` — Resident @ Laude Institute，前 MIT CSAIL，Notre Dame 博士，DSPy 核心贡献者

<!-- curated-profile:begin -->
Noah Ziems 为 AI 研究员与开源作者，圣母大学（University of Notre Dame）计算机博士，此前曾在 MIT CSAIL 师从 Omar Khattab 从事研究，现驻留学术成果转化机构 Laude Institute（Resident）。他是声明式语言模型编程框架 DSPy 的核心贡献者，于 2026 年 9 月至 11 月创建并持续维护开源 Agent 轨迹分析工具 tracepress（GitHub Ziems/tracepress，PyPI v0.2.4，Apache-2.0 协议），提出以层级化 LLM Map-Reduce 处理长程 Agent 轨迹的 Trace Science 范式。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → Laude Institute · 任职 / 隶属 · Resident（rule_verified/verified）
- → [MIT CSAIL](../../../%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD/entities/labs/MIT%20CSAIL.md) · 任职 / 隶属 · Researcher (prev)（曾任） [已离任/曾任]（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [tracepress 开源框架拆解：基于 DSPy 与层级 LLM Map-Reduce 的 GB 级 Agent 轨迹语义归因](../../blogs/%E3%80%8Ctracepress%E3%80%8D%E6%8A%8A4GB%E7%9A%84Agent%E8%BD%A8%E8%BF%B9%E5%8E%8B%E6%88%90%E6%95%B0%E6%8D%AE%E8%A1%A8%EF%BC%8C%E4%B8%80%E5%8F%A5%E8%AF%9D%E9%97%AE%E5%87%BA%E5%A4%B1%E8%B4%A5%E5%8E%9F%E5%9B%A0.md)

2026-11-27 · 来源：Noah Ziems · TracePress (GitHub / PyPI) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E3%80%8Ctracepress%E3%80%8D%E6%8A%8A4GB%E7%9A%84Agent%E8%BD%A8%E8%BF%B9%E5%8E%8B%E6%88%90%E6%95%B0%E6%8D%AE%E8%A1%A8%EF%BC%8C%E4%B8%80%E5%8F%A5%E8%AF%9D%E9%97%AE%E5%87%BA%E5%A4%B1%E8%B4%A5%E5%8E%9F%E5%9B%A0.md) · [微信原件](../../../../raw/fab00eec4c76c1e76856df81c295a7653228f2b784192214cc745ae4f4d79c0c) · 固定版本 `digest-material-fab00eec4c76c1e76856df81c295a7653228f2b784192214cc745ae4f4d79c0c@1`

> 一组 Opus 5 跑 Terminal-Bench 4.0 的公开轨迹，66 个任务、330 次尝试、大约 4 GB，其中一次名为 mvcc-lsm-compaction 的失败尝试被拆成 23 步。map 跑完，每一步都有一句摘要。第 2 步是读崩溃报告、列出精简后的 C++ 文件；第 11 步跑回归测试，通过；第 20 步跑了 2 万次随机差分检查，刷写和未刷写的可见性一致。23 句话连起来，这次失败做了什么、卡在哪，已经能读完。

> 学术血统能往前追到 Liana Patel 等人在 2024 年做的 LOTUS，那套语义算子的工作已经把「用语言模型做数据查询」的核心思路铺好了。DSPy 则提供了把模型调用写成可编译模块的语法。Ziems 的底气也在这里，他是 DSPy 的核心贡献者，这个框架每月下载量超过 500 万次，此前在 MIT CSAIL 师从 Omar Khattab，现在驻留在 Laude，博士读的是圣母大学。造工具的人和这套技术栈的关系，比一般的外围使用者深得多。

关联一手材料：

- Hierarchical Map Reduce for Trace Science（Noah Ziems）· [原站](https://noahziems.com/trace-science) · [本地原件](../../../../raw/796f3d7a48cc5247ae67754564ac4a8903e54783e33cad24cc250a06fb1b83f4) · 版本 `digest-material-796f3d7a48cc5247ae67754564ac4a8903e54783e33cad24cc250a06fb1b83f4@1`
  > November 25, 2026 TL;DR. I built tracepress, an open source tool that lets you extract information from gigabytes of agent traces at once by layering language model map and reduce operations into a hierarchy. You can write the — 原文提取
- Ziems/tracepress: LLM-powered map/reduce over agent traces（Noah Ziems）· [原站](https://github.com/Ziems/tracepress) · [本地原件](../../../../raw/d418c55c6db604234befa48c69cdab27de16a35d424572aa55324b9a7a19a781) · 版本 `digest-material-d418c55c6db604234befa48c69cdab27de16a35d424572aa55324b9a7a19a781@1`
  > \<p align="center"\> \<picture\> \<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Ziems/tracepress/main/assets/tracepress-wide-dark.png"\> \<img alt="TracePress. — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：Noah Ziems 原文未给出 tracepress 层级化 LLM Map-Reduce 与传统正则/grep 或人工抽样在召回率、误报率上的对照基准实验，亦未公布深度研究 Agent「论坛来源正确率不到一半」的精确百分比与样本数。 [线索](https://noahziems.com/trace-science)（关联：[《tracepress 开源框架拆解：基于 DSPy 与层级 LLM Map-Reduce 的 GB 级 Agent 轨迹语义归因》](../../blogs/%E3%80%8Ctracepress%E3%80%8D%E6%8A%8A4GB%E7%9A%84Agent%E8%BD%A8%E8%BF%B9%E5%8E%8B%E6%88%90%E6%95%B0%E6%8D%AE%E8%A1%A8%EF%BC%8C%E4%B8%80%E5%8F%A5%E8%AF%9D%E9%97%AE%E5%87%BA%E5%A4%B1%E8%B4%A5%E5%8E%9F%E5%9B%A0.md)）
- `pending_verification`：Ziems/tracepress README 提及 TypeSafe Jev 在 Who&When Pro 数据集上以约三分之一成本追平 GPT-6-luna，且全量 4 GB Terminal-Bench 4.0（330 次尝试）跑满的端到端成本曲线尚未在公开文档中给出独立实测数字。 [线索](https://github.com/Ziems/tracepress)（关联：[《tracepress 开源框架拆解：基于 DSPy 与层级 LLM Map-Reduce 的 GB 级 Agent 轨迹语义归因》](../../blogs/%E3%80%8Ctracepress%E3%80%8D%E6%8A%8A4GB%E7%9A%84Agent%E8%BD%A8%E8%BF%B9%E5%8E%8B%E6%88%90%E6%95%B0%E6%8D%AE%E8%A1%A8%EF%BC%8C%E4%B8%80%E5%8F%A5%E8%AF%9D%E9%97%AE%E5%87%BA%E5%A4%B1%E8%B4%A5%E5%8E%9F%E5%9B%A0.md)）

- [《tracepress 开源框架拆解：基于 DSPy 与层级 LLM Map-Reduce 的 GB 级 Agent 轨迹语义归因》](../../blogs/%E3%80%8Ctracepress%E3%80%8D%E6%8A%8A4GB%E7%9A%84Agent%E8%BD%A8%E8%BF%B9%E5%8E%8B%E6%88%90%E6%95%B0%E6%8D%AE%E8%A1%A8%EF%BC%8C%E4%B8%80%E5%8F%A5%E8%AF%9D%E9%97%AE%E5%87%BA%E5%A4%B1%E8%B4%A5%E5%8E%9F%E5%9B%A0.md)：穿透微信公众号「无尽前沿 Endless Frontier」（魏城，2026-11-27）二次编译稿，定位并归档 Noah Ziems 英文原博文（noahziems.com/trace-science）、Ziems/tracepress GitHub 仓库（v0.2.4，Apache-2.0）及官方模型/实时管线文档 4 份一手快照。核清核心数字口径边界：160 次调用/42.3 万（精确 422,993）tokens/67.0 秒/\$0.048108 对应 2 个指定任务（10 次尝试）的 step\_summary 阶段，10 次调用/1.2 万（精确 11,991）tokens/10.3 秒/\$0.001796 对应随后的 trace\_summary reduce 阶段（中文稿误述为缩小到单步摘要样例）；补充 GEPA 验证集准确率由 60.4% 升至 68.8%（513 次调用、459 秒、\$0.025）及 tracepress serve 使用 cloudpickle 需防跨主机未授权代码执行的安全边界。
