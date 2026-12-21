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
doc_kind: "engineering"
research_lens: "tech_arch"
stack_claims: [{"layer_id": "context_retrieval", "pattern_id": "trajectory_compression", "system": "Single-Bash + view_media Harness", "entity": "Google DeepMind (Philipp Schmid)", "mechanism": "用单一异步子 Shell Bash 工具（附文件句柄追踪后台进程与文件系统充当规划/记忆）替代 read_file/edit_file 等 10–20 个专用工具，并辅以 view_media 读取图像", "metric_or_tradeoff": "350 任务上得分与复杂 Harness 相近，强模型（Gemini 4 Carbon）每次 Bash 平均串联 2.2–3.7 条命令（对比 Gemini 3.5 Flash 1.3–1.8 条），Token 最多省约 3 倍，部分任务成本降近一半", "source_url": "https://mp.weixin.qq.com/s/nDLZWDONG3n6NU9iO4jHIA"}]
---

<a id="digest-1945cbe5b817915e"></a>
# Google DeepMind 研究员：删掉 90% 的 Harness，Coding Agent 表现更省更强

2026-12-20 · 智猩猩AI（整理 Philipp Schmid @ AI Engineer CODE 2026） · 有来源缺口

[本地原件归档](../../../raw/1945cbe5b817915e0de4dcc673ae5051eedc7f22406cd205db0e27dd0dab7655) · 固定材料版本 `digest-material-1945cbe5b817915e0de4dcc673ae5051eedc7f22406cd205db0e27dd0dab7655@1` · [一手原站](https://mp.weixin.qq.com/s/nDLZWDONG3n6NU9iO4jHIA)

## 观点

- ==观点==：强模型已把过去靠专用工具承担的规划、编辑与记忆能力内化进后训练，给模型一台计算机（单一 Bash 或 Code Mode）比塞满 10–20 个细粒度工具更省轮次与 Token。
- ==定义==：Philipp Schmid 在 AI Engineer CODE 2026 分享的 Coding Agent Harness 简化实验，比较传统专用工具、单一 Bash 工具与 Code Mode 的效率差异。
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

## 主旨命题、机制定义与操作框架

演讲围绕一个判断展开：模型在后训练中面对验证器奖励时，会自行摸索工具选择与组合方式，并未被硬编码规定调用顺序。随着能力演进，每六个月重写 Harness 时都应追问哪些组件只是历史包袱：

- 工具数量演进：从约两年前的固定 Workflow（规划、搜索、反思），到早期大量细粒度工具与 10–20 个工具的 Coding Agent，再收缩到单一 Bash 工具。
- 单一 Bash 的最小实现：子 Shell 执行命令并附带说明与异步超时参数，超时后返回本地文件句柄供查询日志；文件系统即可承担任务进度记录、状态管理与记忆功能，命令行自调用也能替代专门的子 Agent 工具。
- 系统提示词同步做减法：2025 年年中每次请求仍携带大量系统规则，如今很多约束模型已默认掌握，可大幅精简上下文开销。
- 迈向 Code Mode：在 Bash 之上引入 TypeScript 或 Python 代码抽象层，结合 MCP Server 返回的结构化输出，既能单次组合更多操作，又方便在执行前静态审查命令安全性。

## 量化对照、能力分化与评估转向

在约 350 个任务（覆盖代码编写、知识工作与终端命令）及 DeepSeek 相关评测集上，Schmid 对比了不同工具配置与模型代际：

| 对比维度 | 传统多工具 Harness | 单一 Bash（配 view_media） | 关键差异与边界 |
| --- | --- | --- | --- |
| 交互轮次（单仓库修改示例） | 约 10 轮（编辑多为逐轮单改） | 约 2 轮（内联 Python 脚本一次完成） | 传统方案 Token 约达单一 Bash 的 10 倍 |
| 350 任务得分（Gemini 4 Carbon） | 四方案得分接近 | 四方案得分接近 | 每题仅跑 1 次，细微差值含随机噪声 |
| 成本与缓存（Gemini 4 Carbon） | 额外开销较高 | 缓存命中率更高，部分任务成本降近一半 | 只看准确率会掩盖 Token 效率差距 |
| Gemini 3.5 Flash 命令密度 | 默认工具与仅 Bash 差别不大 | 每次 Bash 仅 1.3–1.8 条命令 | 弱模型仍习惯单轮只做一件事 |
| Gemini 4 Carbon 命令密度 | 已能并行读文件，但修改偏串行 | 每次 Bash 平均 2.2–3.7 条命令 | 会先用 ripgrep 定位，再批改脚本，Token 最多省约 3 倍 |

- 图像输入补丁：纯 Bash 执行 `cat screenshot.png` 只会塞入无意义二进制数据，因此最小可行集仍需额外保留 `view_media` 工具。
- 2027 研究焦点：从 Gemini 4 Argon 到 Carbon 已出现“更强模型完成同任务所需 Token 更少”的趋势，评估重点正从任务完成率转向“解决一项任务到底需要多少 Token”。
- 本工作台核查：350 任务四套 Harness 评测每题仅运行 1 次，演讲者未披露完整任务集明细、具体缓存命中率百分比与美元单价。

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
