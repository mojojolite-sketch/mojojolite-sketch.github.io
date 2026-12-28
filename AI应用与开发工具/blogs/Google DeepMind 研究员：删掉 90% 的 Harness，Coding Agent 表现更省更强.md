---
title: "Google DeepMind 研究员：删掉 90% 的 Harness，Coding Agent 表现更省更强"
type: blog_digest
sector: "AI应用与开发工具"
source: "智猩猩AI（整理 Philipp Schmid @ AI Engineer CODE 2026）"
published_at: "2026-12-20"
raw_sha256: "1945cbe5b817915e0de4dcc673ae5051eedc7f22406cd205db0e27dd0dab7655"
material_version: "digest-material-1945cbe5b817915e0de4dcc673ae5051eedc7f22406cd205db0e27dd0dab7655@1"
origin_url: "https://mp.weixin.qq.com/s/nDLZWDONG3n6NU9iO4jHIA"
trigger_source: "智猩猩AI"
trigger_url: "https://mp.weixin.qq.com/s/nDLZWDONG3n6NU9iO4jHIA"
trigger_title: "Google DeepMind研究员：我删掉了90%的Harness，Coding Agent反而表现更好 | 演讲全文"
user_comments: ""
status: "processed_with_gaps"
doc_kind: "dialogue"
research_lens: "tech_arch"
origin_domain: "press"
stack_claims: [{"layer_id": "context_retrieval", "pattern_id": "trajectory_compression", "system": "Single-Bash + view_media Harness", "entity": "Google DeepMind (Philipp Schmid)", "mechanism": "用单一异步子 Shell Bash 工具（附文件句柄追踪后台进程与文件系统充当规划/记忆）替代 read_file/edit_file 等 10–20 个专用工具，并辅以 view_media 读取图像", "metric_or_tradeoff": "350 任务上得分与复杂 Harness 相近，强模型（Gemini 4 Carbon）每次 Bash 平均串联 2.2–3.7 条命令（对比 Gemini 3.5 Flash 1.3–1.8 条），Token 最多省约 3 倍，部分任务成本降近一半", "source_url": "https://mp.weixin.qq.com/s/nDLZWDONG3n6NU9iO4jHIA"}]
---

<a id="digest-1945cbe5b817915e"></a>
# Google DeepMind 研究员：删掉 90% 的 Harness，Coding Agent 表现更省更强

2026-12-20 · 智猩猩AI（整理 Philipp Schmid @ AI Engineer CODE 2026） · 有来源缺口

[本地原件归档](../../../raw/1945cbe5b817915e0de4dcc673ae5051eedc7f22406cd205db0e27dd0dab7655) · 固定材料版本 `digest-material-1945cbe5b817915e0de4dcc673ae5051eedc7f22406cd205db0e27dd0dab7655@1` · [一手原站](https://mp.weixin.qq.com/s/nDLZWDONG3n6NU9iO4jHIA)

## 观点

- 观点：==强模型已将规划与编辑内化进后训练，单一 Bash 或 Code Mode 比 10–20 个专用工具更省 Token==，且交互轮次可由约 10 轮压缩至 2 轮。
- 定义：Google DeepMind 研究员 Philipp Schmid 在 AI Engineer CODE 2026（开发者大会，简称 Engineer CODE）分享的 Coding Agent Harness 简化实验，比较传统专用工具、单一 Bash 工具与 Code Mode 的效率差异。
- 背景与归属：智猩猩AI整理的演讲全文（2026-12-20），属一线模型实验室研究员的经验分享与自建评测。

<!-- primary-visual-gallery:begin -->
![触发稿配图](assets/auto_web_1945cbe5_fig1.webp)
![触发稿配图](assets/auto_web_1945cbe5_fig2.webp)
![触发稿配图](assets/auto_web_1945cbe5_fig3.webp)
![触发稿配图](assets/auto_web_1945cbe5_fig4.webp)
![触发稿配图](assets/auto_web_1945cbe5_fig5.webp)
![触发稿配图](assets/auto_web_1945cbe5_fig6.webp)
![触发稿配图](assets/auto_web_1945cbe5_fig7.webp)
![触发稿配图](assets/auto_web_1945cbe5_fig8.webp)
![触发稿配图](assets/auto_web_1945cbe5_fig9.webp)
![触发稿配图](assets/auto_web_1945cbe5_fig10.webp)
![触发稿配图](assets/auto_web_1945cbe5_fig11.webp)
![触发稿配图](assets/auto_web_1945cbe5_fig12.webp)
<!-- primary-visual-gallery:end -->

## 旧范式痛点与工程基线对照

在 Coding Agent 过去两年的演进中，工程界习惯通过不断堆叠外围 Harness（包裹在大模型外围的工具调用、状态管理与提示词脚手架）来弥补模型短板，但随着后训练验证器奖励推动模型自主学会工具组合，传统范式暴露出两条显著的工程基线短板：

1. 多工具逐轮单改放大轮次与 Token 成本：从约两年前的固定 Workflow（规划、搜索、反思）发展到塞满 10–20 个细粒度读写与编辑工具的 Coding Agent，强模型即便前期可并行读文件，到了代码修改阶段仍被迫逐轮调用单个编辑工具，单仓库修改需约 10 轮交互，Token 消耗膨胀至单一 Bash 方案的约 10 倍。
2. 臃肿系统提示词与冗余子模块拖累上下文：2025 年年中每次请求仍需携带大量显式系统规则，外加专门的规划、记忆与子 Agent 工具，但大量约束如今已被强模型默认内化，继续堆叠反而制造额外上下文开销。

针对这两处瓶颈，Philipp Schmid 提出「给模型一台计算机」的极简切入点：把工具箱收缩为单一 Bash 工具（在独立子 Shell 执行命令并附带说明与异步超时参数，超时返回本地文件句柄供查日志），用文件系统直接承担进度记录、状态管理与记忆功能，以命令行自调用替代专门的子 Agent 工具，并进一步迈向 Code Mode（在 Bash 之上引入 TypeScript 或 Python 代码抽象层，结合 MCP Server 返回的结构化输出，既能单次组合更多操作，又可在执行前静态审查命令安全性）。其代价转换在于：纯 Bash 执行 `cat screenshot.png` 只能得到无意义二进制数据，最小可行集仍需保留 `view_media` 图像补丁；且简化红利高度依赖强模型的命令串联能力，对弱模型收益微弱。

## 量化对照、能力分化与评估转向

在约 350 个任务（覆盖代码编写、知识工作与终端命令）及 DeepSeek 相关评测集上，Schmid 对比了不同工具配置与模型代际（以发布于约六个月前的前代轻量级模型 Gemini 3.5 Flash，简称 Gemini 3.5，对照新一代 Gemini 4 Carbon）：

| 对比维度 | 传统多工具 Harness | 单一 Bash（配 view_media） | 关键差异与边界 |
| --- | --- | --- | --- |
| 交互轮次（单仓库修改示例） | 约 10 轮（编辑多为逐轮单改） | 约 2 轮（内联 Python 脚本一次完成） | 传统方案 Token 约达单一 Bash 的 10 倍 |
| 350 任务得分（Gemini 4 Carbon） | 四方案得分接近 | 四方案得分接近 | 每题仅跑 1 次，细微差值含随机噪声 |
| 成本与缓存（Gemini 4 Carbon） | 额外开销较高 | 缓存命中率更高，部分任务成本降近一半 | 只看准确率会掩盖 Token 效率差距 |
| Gemini 3.5 Flash 命令密度 | 默认工具与仅 Bash 差别不大 | 每次 Bash 仅 1.3–1.8 条命令 | 弱模型仍习惯单轮只做一件事 |
| Gemini 4 Carbon 命令密度 | 已能并行读文件，但修改偏串行 | 每次 Bash 平均 2.2–3.7 条命令 | 会先用 ripgrep 定位，再批改脚本，Token 最多省约 3 倍 |

- 传统多工具逐轮单改瓶颈 → 切换为单一 Bash 并编写内联 Python 脚本批量修改 → ==交互由约 10 轮缩至 2 轮，部分任务成本降近一半==。
- 模型代际命令串联能力分化 → Gemini 4 Carbon 单次 Bash 平均串联 2.2–3.7 条命令，高于 Gemini 3.5 Flash 的 1.3–1.8 条 → ==强模型 Token 最多省约 3 倍，弱模型配置切换无显著增益==。

从 Gemini 4 Argon 到 Carbon 已出现「更强模型完成同任务所需 Token 更少」的趋势。Schmid 判断，2027 年的重要研究焦点正从单纯的任务完成率，转向「解决一项任务到底需要多少 Token」的单位效率评估。

## 交叉核查与口径边界

本工作台核查确认，350 任务四套 Harness 评测每题仅运行 1 次，演讲者未披露完整任务集明细、具体缓存命中率百分比与美元单价，且全部数据源自演讲者个人自建评测与单次展示案例。本工作台推断，随着强模型持续把工具编排与局部记忆内化进权重，每六个月重写一次极简 Harness 并转向带静态审计能力的 Code Mode，将成为工程团队压缩推理账单的常态做法。

---

## 原文摘录与一手信源存证

> 在AI Engineer CODE 2026上，Google DeepMind技术研究员Philipp Schmid带来了题为《I Deleted 90% of My Harness (And It Got Better)》的演讲，聚焦Coding Agent的Harness设计与简化。
> — 原文摘录，文字段落 1；证据 `digest-material-1945cbe5b817915e0de4dcc673ae5051eedc7f22406cd205db0e27dd0dab7655-excerpt-1@2`

> Philipp从模型后训练谈起：模型学习的不只是如何完成任务，还包括如何使用和组合工具。随着模型能力不断提升，过去需要多个专用工具才能完成的文件读写、代码修改、任务执行和进度管理，如今可能只靠一个Bash工具就能实现。
> — 原文摘录，文字段落 2；证据 `digest-material-1945cbe5b817915e0de4dcc673ae5051eedc7f22406cd205db0e27dd0dab7655-excerpt-2@2`

一手材料：

- Google DeepMind研究员：我删掉了90%的Harness，Coding Agent反而表现更好 | 演讲全文 · 智猩猩AI · [原站](https://mp.weixin.qq.com/s/nDLZWDONG3n6NU9iO4jHIA) · [主体档案：智猩猩AI](../entities/companies/%E6%99%BA%E7%8C%A9%E7%8C%A9AI.md) · [本地原件](../../../raw/1945cbe5b817915e0de4dcc673ae5051eedc7f22406cd205db0e27dd0dab7655)
  材料版本 `digest-material-1945cbe5b817915e0de4dcc673ae5051eedc7f22406cd205db0e27dd0dab7655@2`；获取方式 `local_archive`。
  > 在AI Engineer CODE 2026上，Google DeepMind技术研究员Philipp Schmid带来了题为《I Deleted 90% of My Harness (And It Got Better)》的演讲，聚焦Coding Agent的Harness设计与简化。 — 原文提取
  > Philipp从模型后训练谈起：模型学习的不只是如何完成任务，还包括如何使用和组合工具。随着模型能力不断提升，过去需要多个专用工具才能完成的文件读写、代码修改、任务执行和进度管理，如今可能只靠一个Bash工具就能实现。 — 原文提取

归属与范围：本地已归档智猩猩AI整理的 AI Engineer CODE 2026 演讲全文（16,140 bytes），完整覆盖 Philipp Schmid（Google DeepMind）关于单一 Bash 工具、Gemini 3.5 Flash 与 Gemini 4 Carbon 对照、350 任务四套 Harness 评测及 Code Mode 的论述。文中评测为单次运行结果，原演讲未披露完整任务集明细与失败方差。

来源缺口：

- `pending_verification`：约 350 个自建任务的四套 Harness 评测每题仅运行 1 次，演讲者明确承认分数细微差异可能受随机噪声影响，尚未补充多次运行置信区间与公开题目清单。
- `not_disclosed`：原文未披露四套 Harness 的完整美元单价、具体缓存命中率百分比以及 Code Mode 在真实生产权限隔离下的安全误拦率。

[返回赛道总览](../赛道总览.md#digest-1945cbe5b817915e) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
