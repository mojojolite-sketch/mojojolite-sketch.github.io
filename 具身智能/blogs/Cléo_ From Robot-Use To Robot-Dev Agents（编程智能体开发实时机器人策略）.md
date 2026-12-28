---
title: "Cléo: From Robot-Use To Robot-Dev Agents（编程智能体开发实时机器人策略）"
type: blog_digest
sector: "具身智能"
source: "UC Berkeley · CMU · Magenta Labs (cleo.blog / arXiv:2612.07934)"
published_at: "2026-12-02"
raw_sha256: "2384ec074e3b7113efa6beba9c925e57611800b989a23badbf17305dcbac7141"
material_version: "digest-material-2384ec074e3b7113efa6beba9c925e57611800b989a23badbf17305dcbac7141@1"
origin_url: "https://cleo.blog/"
trigger_source: "SourceMind"
trigger_url: "https://mp.weixin.qq.com/s/p_bCV5qMZBHbFX7Oe9XzTg"
trigger_title: "伯克利发布Cléo：用编程智能体开发机器人策略｜45毫秒推理，真机能打冰球、装手电筒"
user_comments: ""
status: "processed_with_gaps"
doc_kind: "paper"
research_lens: "tech_arch"
origin_domain: "arxiv"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "Cléo (Robot-Dev Agent)", "entity": "UC Berkeley / CMU / Magenta Labs", "mechanism": "开发期由 GPT-6 Astra 或 Claude Opus 5.5 搭建仿真、读取特权状态生成示范并经仿真/真机 DAgger 双循环蒸馏学生策略；部署期由 π0.5 或 Qwen3.6-35B-A3B+NAT 高频执行，Qwen3.8-27B 异步下发语言技能指令", "metric_or_tradeoff": "单卡 RTX 5090 推理约 45 ms（π0.5）/ 83 ms（Qwen3.6+NAT），技能决策约 140 ms；仿真单次抓取累计推理耗时 0.32–0.61 s 对比 Astra 直接控制 74.2 s；未见物体真机抓取 V1 至 V6 由 18.3% 升至 88.3%", "source_url": "https://cleo.blog/"}]
---

<a id="digest-2384ec074e3b7113"></a>
# Cléo: From Robot-Use To Robot-Dev Agents（编程智能体开发实时机器人策略）

2026-12-02 · UC Berkeley · CMU · Magenta Labs (cleo.blog / arXiv:2612.07934) · 有来源缺口

[本地原件归档](../../../raw/2384ec074e3b7113efa6beba9c925e57611800b989a23badbf17305dcbac7141) · 固定材料版本 `digest-material-2384ec074e3b7113efa6beba9c925e57611800b989a23badbf17305dcbac7141@1` · [一手原站](https://cleo.blog/) · [触发线索（SourceMind）](https://mp.weixin.qq.com/s/p_bCV5qMZBHbFX7Oe9XzTg)

## 观点

- 观点：Cléo 通过把慢推理移至开发期、快策略留给运行时，==在零任务专项人类示范下兼顾大模型泛化与高频真机控制==，将抓取累计计算耗时压低约 200 倍。
- 定义：UC Berkeley、Carnegie Mellon University 与 Magenta Labs（Impossible Inc.）联合提出的 Robot-Dev Agents 框架（论文题为 From Robot-Use To Robot-Dev Agents，作者 Junyi Zhang、Wenli Xiao、Angjoo Kanazawa、Guanya Shi、Pieter Abbeel 等），利用编程智能体搭仿真、造数据并蒸馏实时策略。
- 背景与归属：项目官网（cleo.blog，arXiv:2612.07934）一手论文页面，属学术研究发布。

<!-- primary-visual-gallery:begin -->
![触发稿配图 · 图 2：原文范式图：RUA 在运行时通过动作或代码控制机器人；Robot-Dev Agent 开发环境与策略，再由策略实时控制机器人。](assets/auto_web_2384ec07_fig1.webp)
![触发稿配图 · 图 3：Cléo 的开发流程：真实场景进入仿真，教师生成示范，学生学习并部署；仿真与真实反馈分别补充数据、修正环境。](assets/auto_web_2384ec07_fig2.webp)
![触发稿配图 · 动态演示](assets/auto_web_2384ec07_fig3.webp)
![触发稿配图 · 图 4：抓取成功率随版本变化。每版仿真测试 70 次，真机测试 60 次；误差线与阴影表示 95% 置信区间。](assets/auto_web_2384ec07_fig4.webp)
![触发稿配图 · 图 5：成功仿真抓取的累计模型推理时间，纵轴为对数刻度；VLA 与 Astra 的计算耗时处于不同数量级。](assets/auto_web_2384ec07_fig5.webp)
![触发稿配图 · 图 6：按物体难度分组的真机抓取结果。每组每版 30 次测试，误差线为 95% Wilson 置信区间。](assets/auto_web_2384ec07_fig6.webp)
![触发稿配图 · 图 7：Qwen3.6-35B-A3B 与 NAT 动作表示的仿真抓取结果；每个版本测试 70 次。](assets/auto_web_2384ec07_fig7.webp)
<!-- primary-visual-gallery:end -->

## 主旨命题、机制定义与操作框架

既有 Robot-Use Agents（RUA，如 RoboCurve 直接下发夹爪末端执行器 EEF 位姿，或 CaP-X、RATs 编写控制代码）在运行时依赖前沿模型逐步推理，遇到改计划节点硬件必须等待，难以应付接冰球、对孔装配与施力操作。Cléo 提出 Robot-Dev Agent 范式，将深思熟虑的推理与实时 Robot Manipulation 解耦到不同阶段：

- 搭建仿真与教师生成数据：从真实场景单次观测出发，通过智能体驱动的 real2sim 重建环境与域随机化（DR），由 GPT-6 Astra 或 Claude Opus 5.5 读取仿真特权状态、暂停排查并编写控制器或运行强化学习 → 无需 ALOHA 式人工遥操作示范即可大规模生成训练数据 → ==开放特权状态使 Astra 仿真抓取成功率由 65.7% 升至 100%（70/70，95% Wilson CI 94.8%–100%）==。
- 学生策略与异步决策：学生仅依赖部署期可观测的相机图像与机器人状态，主方案采用行为克隆（BC / Behavior Cloning）后训练 π0.5（单卡 RTX 5090 约 45 ms/次）；备选方案微调 Qwen3.6-35B-A3B 输出 NAT（Causal Neural Action Tokenizers，NAT-style 动作 token，约 83 ms/动作块）。另设微调 Qwen3.8-27B 在独立 RTX 5090 上异步运行（约 140 ms/次），以自然语言向学生下发技能指令。
- 仿真与真机双迭代循环（Iterative Loops）：仿真循环无需占用真机，针对学生失败状态调用教师生成 DAgger 纠正数据（思路类似真机上的 ENPIRE 与 Robot Policy Self-Improvement）；真机循环则用于修正环境建模遗漏（例如真机杯子落出原范围时扩大仿真分布），随后重训学生。

## 量化基准、真机技能与物理局限

在跨未见物体抓取评测中，基础模型仿真与真机成功率均为 0%；每版仿真测 70 次、真机测 60 次（简单组 30 次：软玩具/dongle/乒乓球拍；困难组 30 次：钥匙/手镯/钳子）：

| 检查点 | 仿真抓取（70次） | 真机总体（60次） | 真机简单组（30次） | 真机困难组（30次） | Qwen3.6+NAT 仿真（70次） |
| --- | --- | --- | --- | --- | --- |
| Base | 0% | 0% | — | — | 0% |
| V1 | 14.3% | 18.3% | 16.7% | 20.0% | 25.7%（18/70） |
| V2 | — | — | 60.0% | 40.0% | 31.4%（22/70） |
| V3 | — | — | 90.0% | 33.3% | 64.3%（45/70） |
| V4 | — | — | 83.3% | 43.3% | 84.3%（59/70） |
| V5 | — | — | 93.3% | 60.0% | — |
| V6 | 94.3% | 88.3% | 96.7% | 80.0% | — |

- 推理耗时数量级差异：成功仿真抓取中，VLA 学生策略累计模型推理耗时仅 0.32–0.61 s（仿真单次约 25 ms，真机约 45 ms），而 Astra 经 RoboCurve 直接控制平均需 74.2 s（95% CI 47.9–109.0 s），相差超 100 倍（代表值约 200 倍）。
- 备选基座迭代：Qwen3.6-35B-A3B+NAT 仿真抓取至 V4 达 84.3%，已超过 Astra 直接控制仿真机器人的 65.7%。
- 真机技能覆盖：1× 自主速度完成人机与双臂桌面冰球对打、乒乓球拍拾取与连续颠球；毫米级工具头交接插销与手电筒装配拧亮；带力控拔笔帽、白板写“BAIR”、合笔帽与投笔入杯；以及六臂共享桌面无碰撞理杯堆叠。
- 两类显式局限：其一为形变建模失真，绳子与纸张在真机和仿真间表现显著偏离（绳子真机记录止于 14 s）；其二为高复杂度任务尚不能零样本求解，系鞋带与折盒子即便在仿真中仍需上下文参考视频与人工指导。原文同时未披露智能体开发的 Token 与仿真算力账单。

---

## 原文摘录与一手信源存证

> Junyi Zhang\[1\] 等来自 UC Berkeley、CMU 和 Impossible Inc. 旗下 Magenta Labs 的研究者推出了 Cléo\[2\]：让编程智能体在开发阶段搭仿真、生成示范并迭代训练策略，再把策略部署到真机上运行。他们把这套做法称为 Robot-Dev Agent。
> — 原文摘录，文字段落 1；证据 `digest-material-2384ec074e3b7113efa6beba9c925e57611800b989a23badbf17305dcbac7141-excerpt-1@1`

> 基于此，Cléo 不需要为当前任务采集人类示范，训练出的策略已经在真机上完成了跨物体抓取、打桌面冰球、装手电筒和六臂协作。
> — 原文摘录，文字段落 2；证据 `digest-material-2384ec074e3b7113efa6beba9c925e57611800b989a23badbf17305dcbac7141-excerpt-2@1`

一手材料：

- Cléo: From Robot-Use To Robot-Dev Agents · UC Berkeley / CMU / Magenta Labs · [原站](https://cleo.blog/) · [主体档案：UC Berkeley](../entities/companies/UC%20Berkeley.md) / [主体档案：Carnegie Mellon University (CMU)](../entities/labs/Carnegie%20Mellon%20University%20%28CMU%29.md) · [本地原件](../../../raw/d51139ea86b5a717e53f91950c3426a374d2295068f8049551a89c91f177f42f)
  材料版本 `digest-material-d51139ea86b5a717e53f91950c3426a374d2295068f8049551a89c91f177f42f@2`；获取方式 `http_full_text`。
  > TL;DR: Robots should be fast and reactive. Existing robot-use agents are not. Robot-dev agents develop the full-stack robot policy. — 原文提取
  > Six-arm cup sorting and stacking (1× autonomous). — 原文提取

归属与范围：已完整抓取项目官方博客 https://cleo.blog/ 一手全文（对应论文 arXiv:2612.07934，作者 Junyi Zhang、Wenli Xiao 等）。Cléo 将前沿编程智能体（GPT-6 Astra / Claude Opus 5.5）移出真机实时控制循环，转而在仿真中执行 real2sim、利用特权状态生成示范并迭代蒸馏学生策略（π0.5 或 Qwen3.6-35B-A3B+NAT），配合异步 Qwen3.8-27B 技能决策。官方博客还补充了 Qwen3.6+NAT V4 仿真成功率 84.3%（59/70）的最新检查点。原文披露了绳子、纸张形变仿真失真与系鞋带/折盒子仍需参考视频与人工指导的局限。

来源缺口：

- `not_disclosed`：原文未披露单个任务从 real2sim 到 V6 部署所需的编程智能体 API Token 成本、仿真算力时长与总开发耗时。
- `pending_verification`：绳子与纸张等柔性形变物体仍存在显著 sim-to-real 偏差，系鞋带与折盒子等复杂任务即使在仿真中仍依赖参考视频与人工指导，尚无法零样本完成。

[返回赛道总览](../赛道总览.md#digest-2384ec074e3b7113) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
