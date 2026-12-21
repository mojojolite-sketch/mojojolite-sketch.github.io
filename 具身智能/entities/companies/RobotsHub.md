# RobotsHub

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 定位与说明：Agentic Robotics 专题原创技术长文发布主体
- 关联账号与官方入口：
  - wechat（RobotsHub）：[机构入口](https://mp.weixin.qq.com/) · 登记对象 `digest-publisher-935e52013b75279ab6bbef81` — Agentic Robotics 专题原创技术长文发布主体

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [从 Skydive 到 Robot Harness：拆解 RUA 背后的第一性原理](../../blogs/%E4%BB%8E%20Skydive%20%E5%88%B0%20Robot%20Harness%EF%BC%9A%E6%8B%86%E8%A7%A3%20RUA%20%E8%83%8C%E5%90%8E%E7%9A%84%E7%AC%AC%E4%B8%80%E6%80%A7%E5%8E%9F%E7%90%86.md)

2026-12-18 · 来源：RobotsHub (RBH) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/%E4%BB%8E%20Skydive%20%E5%88%B0%20Robot%20Harness%EF%BC%9A%E6%8B%86%E8%A7%A3%20RUA%20%E8%83%8C%E5%90%8E%E7%9A%84%E7%AC%AC%E4%B8%80%E6%80%A7%E5%8E%9F%E7%90%86.md) · [微信原件](../../../../raw/e408d252b9a7a09fa6670c26f50b6729957e6d109aeacc4baa160f191074a132) · 固定版本 `digest-material-e408d252b9a7a09fa6670c26f50b6729957e6d109aeacc4baa160f191074a132@1`

> 当AI能够使用机器人，哪些决策可以交给模型，哪些反馈等不起一次推理？从信息、时间与物理约束出发，推导一个机器人智能体的运行架构。

> Skydive能读取电脑屏幕，借助点击、输入等操作完成用户交付的任务。一旦电脑能显示机器人的观测、接受对机器人的控制请求，同一套交互方式就有机会延伸到物理世界。已经有开发者让它通过网页编写程序、操作仿真机器人。

关联一手材料：

- 万字长文｜从Skydive到Robot Harness，深度拆解RUA背后的第一性原理（RobotsHub）· [原站](https://mp.weixin.qq.com/s/vDZ1kT7-ioYkqLJCkcx2SQ) · [本地原件](../../../../raw/e408d252b9a7a09fa6670c26f50b6729957e6d109aeacc4baa160f191074a132) · 版本 `digest-material-e408d252b9a7a09fa6670c26f50b6729957e6d109aeacc4baa160f191074a132@2`
  > 当AI能够使用机器人，哪些决策可以交给模型，哪些反馈等不起一次推理？从信息、时间与物理约束出发，推导一个机器人智能体的运行架构。 — 原文提取


## 2. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `pending_verification`：文中引用的 RoboParty（688 ms / 1,272 ms / 99.831 mm）、Auriga（22.5% 对比 57.7% 对比 76.2%）与 OpenSauce v2（30.0% 对比 94.4%）均为项目公开报告数值，原作者声明未复跑仿真或真机实验。（关联：[《从 Skydive 到 Robot Harness：拆解 RUA 背后的第一性原理》](../../blogs/%E4%BB%8E%20Skydive%20%E5%88%B0%20Robot%20Harness%EF%BC%9A%E6%8B%86%E8%A7%A3%20RUA%20%E8%83%8C%E5%90%8E%E7%9A%84%E7%AC%AC%E4%B8%80%E6%80%A7%E5%8E%9F%E7%90%86.md)）
- `not_disclosed`：各项目（SkyRUA、RoboParty、OpenRUA、Auriga）的任务集、接口与时钟规则不统一，缺少固定模型、固定本体与固定预算下的逐项消融对照。（关联：[《从 Skydive 到 Robot Harness：拆解 RUA 背后的第一性原理》](../../blogs/%E4%BB%8E%20Skydive%20%E5%88%B0%20Robot%20Harness%EF%BC%9A%E6%8B%86%E8%A7%A3%20RUA%20%E8%83%8C%E5%90%8E%E7%9A%84%E7%AC%AC%E4%B8%80%E6%80%A7%E5%8E%9F%E7%90%86.md)）

- [《从 Skydive 到 Robot Harness：拆解 RUA 背后的第一性原理》](../../blogs/%E4%BB%8E%20Skydive%20%E5%88%B0%20Robot%20Harness%EF%BC%9A%E6%8B%86%E8%A7%A3%20RUA%20%E8%83%8C%E5%90%8E%E7%9A%84%E7%AC%AC%E4%B8%80%E6%80%A7%E5%8E%9F%E7%90%86.md)：本地已归档 RobotsHub 原创长文全文（56,282 bytes，落款 2026-12-17，约 1.4 万字，附 9 条一手文献索引）。全文完整保留三类技术路线对照、时间预算不等式、三闭环十特性矩阵、四类信息契约、伪代码控制流及 RoboParty/Auriga/OpenSauce 实验口径；原文声明未复跑各项目仿真或真机实验。
