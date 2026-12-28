---
title: "从 Skydive 到 Robot Harness：拆解 RUA 背后的第一性原理"
type: blog_digest
sector: "具身智能"
source: "RobotsHub (RBH)"
published_at: "2026-12-18"
raw_sha256: "e408d252b9a7a09fa6670c26f50b6729957e6d109aeacc4baa160f191074a132"
material_version: "digest-material-e408d252b9a7a09fa6670c26f50b6729957e6d109aeacc4baa160f191074a132@1"
origin_url: "https://mp.weixin.qq.com/s/vDZ1kT7-ioYkqLJCkcx2SQ"
trigger_source: "RobotsHub"
trigger_url: "https://mp.weixin.qq.com/s/vDZ1kT7-ioYkqLJCkcx2SQ"
trigger_title: "万字长文｜从Skydive到Robot Harness，深度拆解RUA背后的第一性原理"
user_comments: ""
status: "processed_with_gaps"
doc_kind: "research"
research_lens: "tech_arch"
origin_domain: "press"
stack_claims: [{"layer_id": "policy_architecture", "pattern_id": "hierarchical_fast_slow", "system": "RUA + Robot Harness 三闭环参考架构", "entity": "RobotsHub (综合 OpenRUA / Auriga / OpenSauce)", "mechanism": "拆分物理控制、任务决策与跨回合改进三类闭环，定义状态快照/动作提案/执行事件/验收记录四类消息，在执行入口校验 epoch、deadline 与前提，超时先按原请求号对账再决定重试", "metric_or_tradeoff": "满足 Δt ≤ (ε−e)/v 时间预算时可分离慢推理与快反馈；Auriga 同模型 RoboDojo 成功率 22.5% 升至 57.7%（移除臂端负担 76.2%）；OpenSauce v2 真机跨本体 30.0% 升至 94.4%", "source_url": "https://mp.weixin.qq.com/s/vDZ1kT7-ioYkqLJCkcx2SQ"}]
---

<a id="digest-e408d252b9a7a09f"></a>
# 从 Skydive 到 Robot Harness：拆解 RUA 背后的第一性原理

2026-12-18 · RobotsHub (RBH) · 有来源缺口

[本地原件归档](../../../raw/e408d252b9a7a09fa6670c26f50b6729957e6d109aeacc4baa160f191074a132) · 固定材料版本 `digest-material-e408d252b9a7a09fa6670c26f50b6729957e6d109aeacc4baa160f191074a132@1` · [一手原站](https://mp.weixin.qq.com/s/vDZ1kT7-ioYkqLJCkcx2SQ)

## 观点

- 观点：==模型越来越强能缩减手写模板与工具包装，却无法仅靠内部计算观测物理后果或跨越时间延迟==；只要外部环境受信息不全、时间流逝、参考系与不可逆性约束，Robot Harness 就必须承接状态、许可、执行与独立验收四重责任。
- 定义：RobotsHub（RBH）从 Skydive 操作仿真机器人出发，对 RUA（Robot-Use Agent，沿用 Phillip Isola 视角）与 Robot Harness 进行的第一性原理架构推导。
- 背景与归属：微信公众号原创约 1.4 万字技术文章（2026-12-18，资料核对至 2026-12-17），未自行复跑引用实验。

<!-- primary-visual-gallery:begin -->
![触发稿配图 · 图01 RUA与Robot Harness在哪里相遇？](assets/auto_web_e408d252_fig1.webp)
![触发稿配图 · 图02 反馈如何回到下一次选择](assets/auto_web_e408d252_fig2.webp)
![触发稿配图 · 图03 同一目标，可以在不同层次使用机器人](assets/auto_web_e408d252_fig3.webp)
![触发稿配图 · 图04 学习策略和显式规划可以共用执行接口](assets/auto_web_e408d252_fig4.webp)
![触发稿配图 · 图05 模型请求如何重新成为模型的输入](assets/auto_web_e408d252_fig5.webp)
![触发稿配图 · 图06 一条请求，三个不同的完成条件 已受理](assets/auto_web_e408d252_fig6.webp)
![触发稿配图 · 图06 一条请求，三个不同的完成条件 运动结束](assets/auto_web_e408d252_fig7.webp)
![触发稿配图 · 图07 状态估计为何同时需要动作和观测](assets/auto_web_e408d252_fig8.webp)
![触发稿配图 · 图08 误差余量决定能容忍多久的延迟](assets/auto_web_e408d252_fig9.webp)
![触发稿配图 · 图10 慢决策何时会挡住快反馈？](assets/auto_web_e408d252_fig10.webp)
![触发稿配图 · 图11 三条反馈路径，三个可以改变的变量 物理控制](assets/auto_web_e408d252_fig11.webp)
![触发稿配图 · 图11 三条反馈路径，三个可以改变的变量 任务决策](assets/auto_web_e408d252_fig12.webp)
![触发稿配图 · 图11 三条反馈路径，三个可以改变的变量 能力改进](assets/auto_web_e408d252_fig13.webp)
![触发稿配图 · 图12 为什么取消必须传到执行端？](assets/auto_web_e408d252_fig14.webp)
![触发稿配图 · 图13 十项能力与三个闭环的关系](assets/auto_web_e408d252_fig15.webp)
![触发稿配图 · 图14 从目标到设备，再从证据回到目标](assets/auto_web_e408d252_fig16.webp)
![触发稿配图 · 图15 同一动作依赖哪一次观测？](assets/auto_web_e408d252_fig17.webp)
![触发稿配图 · 图16 两个项目给出了不同的时间条件](assets/auto_web_e408d252_fig18.webp)
![触发稿配图 · 图17 模型相同，改变执行条件](assets/auto_web_e408d252_fig19.webp)
![触发稿配图 · 图18 把外部验收和自我判断交叉起来](assets/auto_web_e408d252_fig20.webp)
<!-- primary-visual-gallery:end -->

## 主旨命题、机制定义与操作框架

文章首先切分三类技术回答的问题：显式规划与控制（给定模型约束下怎么动）、VLA（如 RT-2、OpenVLA、π₀ 由观测指令生成动作）与 RUA（现场怎样调用与组合能力）。三者可以叠加使用。在软件侧（如 OpenAI Codex agent loop），LLM Harness 组织上下文、权限与副作用；进入物理世界，则必须多处理四类硬约束：

- 信息有限与部分可观测：区分真实状态 x、观测 o 与基于动作历史修正的信念估计；保留“未知”，不要强压成否定；必要时采用主动感知换取区分信息。
- 时间有效性不等式：设总容许误差为 ε，标定与执行等其他误差上界为 e，相对速率上界为 v，则未做预测时观测到动作生效的总延迟需满足 `Δt ≤ (ε − e) / v`（教学模型 ε=5 mm）。这同时涵盖相机传输、排队、调度与设备响应，优化路径只有缩短延迟、重测或预测未来位置。
- 参考系、本体边界与不可逆过程：坐标必须绑参考系与时间；动作需落在“硬件可达集合”与“任务允许集合”交集内；轨迹不能只看终点而漏掉过程越界；已发出的物理动作无法靠软件回滚恢复，只能从确认的新状态重算。

## 三闭环、十特性与四类消息协议

为避免慢推理阻塞快反馈，同一份反馈按改变对象分走三条路：物理控制闭环（毫秒级改控制量，保局部目标不变）、任务决策闭环（秒至分钟级改计划/技能，保用户目标不变）、跨回合改进闭环（将轨迹修订为可复用技能或参数，经独立验证后再上线）。

| 层级分组 | 编号与工程特性 | 解决的失效模式 |
| --- | --- | --- |
| 反馈按时抵达 | 01 异步并发、02 多时间尺度协调、03 观测时效管理 | 防慢规划锁死快环、双环互相放大、积压帧冒充最新状态 |
| 多判断一致行动 | 04 控制权仲裁、05 部分可观测性、06 本体能力边界 | 拒绝任务取消后迟到的旧请求、避免未知被当失败、校验可达性与负载 |
| 沿物理作用验收 | 07 误差与接触反馈、08 过程约束、09 可中断与恢复、10 可验证与可追溯 | 区分“已请求停止”与“已停止”，防止规划与验证共用同一错误标定 |

参考架构进一步定义四种不可混存的信息：`状态快照`（对象/时刻/参考系/误差/来源）、`动作提案`（目的/资源/前提/期限/epoch）、`执行事件`（请求号/阶段/退出原因）与 `验收记录`（判据版本/证据/结论/缺口）。任务主循环在模型返回后须用当前快照重核前提，执行入口绑定 `epoch` 与 `deadline`；请求超时先按原 ID 对账，严禁盲目重发引发两次物理动作。

## 公开项目对照与评估准则

| 项目/论文 | 核心改变的变量 | 公开量化指标 | 口径边界 |
| --- | --- | --- | --- |
| HexaFuture SkyRUA | 网页接 RoboDojo，无代码运行可暂停仿真 | 验证电脑智能体可进入决策链 | 暂停时钟掩盖 Δt 延迟代价 |
| RoboParty skydive-RUA | 持续推进仿真时钟，6 组布局抓取测试 | 有效决策中位 688 ms，源帧到动作 1,272 ms；仅 2 次达 100 mm（1 次 99.831 mm 提前报完成） | 两耗时起止不同，不能相减拆模块 |
| OpenRUA (arXiv:2610.02459) | 终端直调原生 ROS 2 接口与文档 | 验证减少专用编排的可行性 | 需计入原生软件基础设施价值 |
| Auriga (arXiv:2611.01112) | 统一三维测量、动作预览、执行入口与偏差反馈 | 同模型 RoboDojo 22.5% 升至 57.7%（去臂端负担 76.2%） | 76.2% 属诊断条件；多机制并行难归因单项 |
| OpenSauce v2 (arXiv:2612.17072v2) | 拆分平台无关经验与环境接口，ARX LIFT3 迁至 AgileX NERO | 无技能 30.0% 升至有技能 94.4% | 由原团队适配，独立团队泛化待验 |

- 评估建议：把“外部证据确认完成”与“智能体自宣完成”分开计分；并列报告首次完成、自主恢复、最终自主完成与人工介入比例，同时通过单独注入观测/模型/执行延迟验证快慢回路是否解耦。
- 本工作台核查：原作者明确声明未复跑 RoboParty、Auriga 与 OpenSauce 实验，各表量化数字仅作对应项目口径参考。

---

## 原文摘录与一手信源存证

> 当AI能够使用机器人，哪些决策可以交给模型，哪些反馈等不起一次推理？从信息、时间与物理约束出发，推导一个机器人智能体的运行架构。
> — 原文摘录，文字段落 1；证据 `digest-material-e408d252b9a7a09fa6670c26f50b6729957e6d109aeacc4baa160f191074a132-excerpt-1@2`

> Skydive能读取电脑屏幕，借助点击、输入等操作完成用户交付的任务。一旦电脑能显示机器人的观测、接受对机器人的控制请求，同一套交互方式就有机会延伸到物理世界。已经有开发者让它通过网页编写程序、操作仿真机器人。
> — 原文摘录，文字段落 2；证据 `digest-material-e408d252b9a7a09fa6670c26f50b6729957e6d109aeacc4baa160f191074a132-excerpt-2@2`

一手材料：

- 万字长文｜从Skydive到Robot Harness，深度拆解RUA背后的第一性原理 · RobotsHub · [原站](https://mp.weixin.qq.com/s/vDZ1kT7-ioYkqLJCkcx2SQ) · [主体档案：RobotsHub](../entities/companies/RobotsHub.md) · [本地原件](../../../raw/e408d252b9a7a09fa6670c26f50b6729957e6d109aeacc4baa160f191074a132)
  材料版本 `digest-material-e408d252b9a7a09fa6670c26f50b6729957e6d109aeacc4baa160f191074a132@2`；获取方式 `local_archive`。
  > 当AI能够使用机器人，哪些决策可以交给模型，哪些反馈等不起一次推理？从信息、时间与物理约束出发，推导一个机器人智能体的运行架构。 — 原文提取
  > Skydive能读取电脑屏幕，借助点击、输入等操作完成用户交付的任务。一旦电脑能显示机器人的观测、接受对机器人的控制请求，同一套交互方式就有机会延伸到物理世界。已经有开发者让它通过网页编写程序、操作仿真机器人。 — 原文提取

归属与范围：本地已归档 RobotsHub 原创长文全文（56,282 bytes，落款 2026-12-17，约 1.4 万字，附 9 条一手文献索引）。全文完整保留三类技术路线对照、时间预算不等式、三闭环十特性矩阵、四类信息契约、伪代码控制流及 RoboParty/Auriga/OpenSauce 实验口径；原文声明未复跑各项目仿真或真机实验。

来源缺口：

- `pending_verification`：文中引用的 RoboParty（688 ms / 1,272 ms / 99.831 mm）、Auriga（22.5% 对比 57.7% 对比 76.2%）与 OpenSauce v2（30.0% 对比 94.4%）均为项目公开报告数值，原作者声明未复跑仿真或真机实验。
- `not_disclosed`：各项目（SkyRUA、RoboParty、OpenRUA、Auriga）的任务集、接口与时钟规则不统一，缺少固定模型、固定本体与固定预算下的逐项消融对照。

[返回赛道总览](../赛道总览.md#digest-e408d252b9a7a09f) · [返回导读索引](README.md) · [主体档案库](../entities/README.md)
