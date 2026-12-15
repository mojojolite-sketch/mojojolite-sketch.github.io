# Yusen Xie · Blog

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 定位与说明：—
- 关联账号与官方入口：
  - Personal Blog（Yusen Xie · Blog）：[机构／作者主页](https://yusenthebot.github.io/blog/) · 登记对象 `digest-publisher-bb29d3d4ae3e1bff58e5953f`

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Agentic Robot 这一年：从规则拼接到后训练与编排闭环](../../blogs/Agentic%20Robot%20%E8%BF%99%E4%B8%80%E5%B9%B4%EF%BC%9A%E4%BB%8E%E8%A7%84%E5%88%99%E6%8B%BC%E6%8E%A5%E5%88%B0%E5%90%8E%E8%AE%AD%E7%BB%83%E4%B8%8E%E7%BC%96%E6%8E%92%E9%97%AD%E7%8E%AF.md)

2026-12-11 · 来源：Yusen Xie (yusenthebot) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Agentic%20Robot%20%E8%BF%99%E4%B8%80%E5%B9%B4%EF%BC%9A%E4%BB%8E%E8%A7%84%E5%88%99%E6%8B%BC%E6%8E%A5%E5%88%B0%E5%90%8E%E8%AE%AD%E7%BB%83%E4%B8%8E%E7%BC%96%E6%8E%92%E9%97%AD%E7%8E%AF.md) · [微信原件](../../../../raw/f6122b3cd47df4fe9b1412524db6a8b0fb71fa04d929550cc6f1b79096e7dfe7) · 固定版本 `digest-material-f6122b3cd47df4fe9b1412524db6a8b0fb71fa04d929550cc6f1b79096e7dfe7@1`

> 站到年底回头看，这一年之所以会从“没人碰 Agentic Robot”一路反转到今天 RUA 突然爆火，背后是旧范式撞墙、通用模型跨过两个能力分水岭，以及开源小模型后训练把延迟压下来的共同结果。

> 把今年各条线最核心的实测结果摆在一张表里，也能一眼看清这套拼图里每一块目前真实走到了哪里（所有数字均取自对应论文原文或公开评测页，仿真与真机口径分开标明）：

关联一手材料：

- Agentic Robot 这一年：从规则拼接到后训练与编排闭环（Yusen Xie (yusenthebot)）· [原站](https://yusenthebot.github.io/blog/posts/agentic-robot-evolution/) · [本地原件](../../../../raw/8af6f810694a32724ca1d26d71c223f91aed2e2658a9abad228e5f33622219e7) · 版本 `digest-material-8af6f810694a32724ca1d26d71c223f91aed2e2658a9abad228e5f33622219e7@1`
  > 回到 2026 年年初的时候，具身智能行业里融资最疯狂的两条线，一个是视觉-语言-动作模型（Vision-Language-Action，VLA）主导公司的最后一波热潮，另一个则是各种世界模型（World Model）和世界动作模型（World Action Model，WAM）。 — 原文提取


## 2. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `conflict`：原文将 RoboDojo 双臂任务（48% vs 26%、修正 14.4% 步）与 RoboLab 10 项单臂任务（49/50 vs 46/50）的 GPT-6 Astra 对照归因于 NVIDIA Research 的 Astranomy；核查确认该组数据实出自独立报告《GPT 6 Astra as an Embodied Policy》(Su et al., 2026-09)，Astranomy (Yang et al., 2026-10) 实测基准为 RoboLab-120。 [线索](https://research.nvidia.com/labs/srl/projects/astranomy/index.html)（关联：[《Agentic Robot 这一年：从规则拼接到后训练与编排闭环》](../../blogs/Agentic%20Robot%20%E8%BF%99%E4%B8%80%E5%B9%B4%EF%BC%9A%E4%BB%8E%E8%A7%84%E5%88%99%E6%8B%BC%E6%8E%A5%E5%88%B0%E5%90%8E%E8%AE%AD%E7%BB%83%E4%B8%8E%E7%BC%96%E6%8E%92%E9%97%AD%E7%8E%AF.md)）
- `not_disclosed`：Waddle Labs 在 YC Paper Club 分享中的 Rollout Context 蓝笔抓放与预测编码 OOD 特征误差检测，目前缺少公开同行评审论文与大规模真机误报/漏报阈值校准数据。 [线索](https://www.youtube.com/watch?v=JPt21ArQ8Ec&t=1117s)（关联：[《Agentic Robot 这一年：从规则拼接到后训练与编排闭环》](../../blogs/Agentic%20Robot%20%E8%BF%99%E4%B8%80%E5%B9%B4%EF%BC%9A%E4%BB%8E%E8%A7%84%E5%88%99%E6%8B%BC%E6%8E%A5%E5%88%B0%E5%90%8E%E8%AE%AD%E7%BB%83%E4%B8%8E%E7%BC%96%E6%8E%92%E9%97%AD%E7%8E%AF.md)）
- `unavailable`：待收录原文直链在在线浏览工具中返回抓取受限，正文事实依据入库 full\_text、作者博客首页目录及对应上游论文页面完成交叉确认。 [线索](https://yusenthebot.github.io/blog/posts/agentic-robot-evolution/)（关联：[《Agentic Robot 这一年：从规则拼接到后训练与编排闭环》](../../blogs/Agentic%20Robot%20%E8%BF%99%E4%B8%80%E5%B9%B4%EF%BC%9A%E4%BB%8E%E8%A7%84%E5%88%99%E6%8B%BC%E6%8E%A5%E5%88%B0%E5%90%8E%E8%AE%AD%E7%BB%83%E4%B8%8E%E7%BC%96%E6%8E%92%E9%97%AD%E7%8E%AF.md)）
- `pending_verification`：实体关系入库跳过 (Yusen Xie --affiliated\_with--\> ZENO AI)：valid\_from 非法日期（需完整 YYYY-MM-DD）（关联：[《Agentic Robot 这一年：从规则拼接到后训练与编排闭环》](../../blogs/Agentic%20Robot%20%E8%BF%99%E4%B8%80%E5%B9%B4%EF%BC%9A%E4%BB%8E%E8%A7%84%E5%88%99%E6%8B%BC%E6%8E%A5%E5%88%B0%E5%90%8E%E8%AE%AD%E7%BB%83%E4%B8%8E%E7%BC%96%E6%8E%92%E9%97%AD%E7%8E%AF.md)）

- [《Agentic Robot 这一年：从规则拼接到后训练与编排闭环》](../../blogs/Agentic%20Robot%20%E8%BF%99%E4%B8%80%E5%B9%B4%EF%BC%9A%E4%BB%8E%E8%A7%84%E5%88%99%E6%8B%BC%E6%8E%A5%E5%88%B0%E5%90%8E%E8%AE%AD%E7%BB%83%E4%B8%8E%E7%BC%96%E6%8E%92%E9%97%AD%E7%8E%AF.md)：已通过博客索引与多篇一手论文（arXiv、NVIDIA Research、Anthropic 官方发布页）完成交叉核查。原帖直链在抓取端受限，正文以入库全文为准；交叉核查发现原帖将独立评测报告《GPT 6 Astra as an Embodied Policy》(Su et al., 2026) 的 RoboDojo/RoboLab 数据误归于 NVIDIA Research 的 Astranomy (Yang et al., 2026)，已在文末「交叉核查与口径边界」单列厘清。
