# OpenRoboto

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：🏢 公司与产业主体 (Companies)
- 核心定位与说明：—
- 关联账号与官方入口：
  - Web（OpenRoboto）：[机构／作者主页](https://openroboto.ai/) · 登记对象 `digest-publisher-c6e73ff9d512c88a9e5fcee2`

<!-- curated-profile:begin -->
OpenRoboto（关联主体为 Botuo Technology，社区组织账号为 openroboto-ai）是运行在 Bittensor 去中心化网络上的第 80 号子网（SN80）具身智能开放竞赛与数据协议项目。其核心机制围绕开放机器人策略模型的持续迭代展开：矿工节点拉取基于 openpi 的 π0.5 基础模型或 VLA 权重进行微调并提交链上权重，由验证节点在标准化 MuJoCo 及 LIBERO 仿真基准（openroboto-evaluation）上执行可复现并行打分，仅当挑战模型超越现有基线时才触发模型迭代与代币激励分发。除主网模型竞赛外，OpenRoboto 亦推出基于真实工位数据的 Shift（OR-S1）采集计划并于 2026 年 11 月签约首个工业数据试点，同时开源了包括 `jev-robot-control` 在内的基准对比与可验证轨迹回放工具。
<!-- curated-profile:end -->

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [VLA 之外真有空位！只做判断的Jev，补上了机器人来不及推理的缺口](../../blogs/VLA%20%E4%B9%8B%E5%A4%96%E7%9C%9F%E6%9C%89%E7%A9%BA%E4%BD%8D%EF%BC%81%E5%8F%AA%E5%81%9A%E5%88%A4%E6%96%AD%E7%9A%84Jev%EF%BC%8C%E8%A1%A5%E4%B8%8A%E4%BA%86%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%9D%A5%E4%B8%8D%E5%8F%8A%E6%8E%A8%E7%90%86%E7%9A%84%E7%BC%BA%E5%8F%A3.md)

2026-10-24 · 来源：GitHub 开源实验与顶会论文集群（RomanSlack / Standard Agents / OpenRoboto AI / FiS-VLA / DualVLN / AR-VLA） · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/VLA%20%E4%B9%8B%E5%A4%96%E7%9C%9F%E6%9C%89%E7%A9%BA%E4%BD%8D%EF%BC%81%E5%8F%AA%E5%81%9A%E5%88%A4%E6%96%AD%E7%9A%84Jev%EF%BC%8C%E8%A1%A5%E4%B8%8A%E4%BA%86%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%9D%A5%E4%B8%8D%E5%8F%8A%E6%8E%A8%E7%90%86%E7%9A%84%E7%BC%BA%E5%8F%A3.md) · [微信原件](../../../../raw/ae417b072bad8d8943b067155969597ac25b25c843fe4644d784fe8b6010d06a) · 固定版本 `digest-material-ae417b072bad8d8943b067155969597ac25b25c843fe4644d784fe8b6010d06a@1`

> 在一个 Jev 无人机项目里，真正控制飞行姿态的是 500 Hz 的传统控制器，负责导航和安全反射的模块运行在 50 Hz，视觉感知约 15 Hz，而 Jev 只以大约 2.5 Hz 的频率出现。

> 它甚至提供了一个很现实的 shadow mode：先让 Jev 在旁边同步判断，但不真正改变机器人动作，只记录“如果刚才交给 Jev，它会选什么”。

关联一手材料：

- Jev robot control: Jev vs GPT-6 Astra vs GPT-4.1 mini on xArm7（OpenRoboto AI (GitHub)）· [原站](https://github.com/openroboto-ai/jev-robot-control) · [本地原件](../../../../raw/28b258280e18e8a903a3a33a42aab596585ebe363b98f4123cda420f6cc36286) · 版本 `digest-material-28b258280e18e8a903a3a33a42aab596585ebe363b98f4123cda420f6cc36286@1`
  > Jev vs GPT-6 Astra vs GPT-4.1 mini: direct Cartesian control of an xArm7 in MuJoCo. — 原文提取


## 2. 核心研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `not_disclosed`：所有基于 TypeSafe Jev 的机器人实验（无人机、机械臂与自动驾驶模拟器）均运行于 MuJoCo、ManiSkill 或 Three.js 仿真环境中，尚未披露任何 Jev 参与闭环控制的物理真机成功率和长期稳定性实测数据。 [线索](https://github.com/openroboto-ai/jev-robot-control)（关联：[《VLA 之外真有空位！只做判断的Jev，补上了机器人来不及推理的缺口》](../../blogs/VLA%20%E4%B9%8B%E5%A4%96%E7%9C%9F%E6%9C%89%E7%A9%BA%E4%BD%8D%EF%BC%81%E5%8F%AA%E5%81%9A%E5%88%A4%E6%96%AD%E7%9A%84Jev%EF%BC%8C%E8%A1%A5%E4%B8%8A%E4%BA%86%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%9D%A5%E4%B8%8D%E5%8F%8A%E6%8E%A8%E7%90%86%E7%9A%84%E7%BC%BA%E5%8F%A3.md)）
- `pending_verification`：jev-drone 的 77.5 m 障碍通关记录与 jev-robot-control 的 xArm7 三模型对比均属于单次或单种子（seed 0）试验，缺乏多种子统计显著性评估与跨任务泛化基准。 [线索](https://github.com/RomanSlack/jev-drone)（关联：[《VLA 之外真有空位！只做判断的Jev，补上了机器人来不及推理的缺口》](../../blogs/VLA%20%E4%B9%8B%E5%A4%96%E7%9C%9F%E6%9C%89%E7%A9%BA%E4%BD%8D%EF%BC%81%E5%8F%AA%E5%81%9A%E5%88%A4%E6%96%AD%E7%9A%84Jev%EF%BC%8C%E8%A1%A5%E4%B8%8A%E4%BA%86%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%9D%A5%E4%B8%8D%E5%8F%8A%E6%8E%A8%E7%90%86%E7%9A%84%E7%BC%BA%E5%8F%A3.md)）
- `unavailable`：TypeSafe AI 官方发布博文（https://typesafe.ai/blog/introducing-system-one-models-and-jev）无法直接通过网页抓取工具读取完整正文，Jev 模型底层参数规模与 RLCD 训练细节主要依据第三方学术论文引用及官方 SDK 文档交叉核实。 [线索](https://typesafe.ai/blog/introducing-system-one-models-and-jev)（关联：[《VLA 之外真有空位！只做判断的Jev，补上了机器人来不及推理的缺口》](../../blogs/VLA%20%E4%B9%8B%E5%A4%96%E7%9C%9F%E6%9C%89%E7%A9%BA%E4%BD%8D%EF%BC%81%E5%8F%AA%E5%81%9A%E5%88%A4%E6%96%AD%E7%9A%84Jev%EF%BC%8C%E8%A1%A5%E4%B8%8A%E4%BA%86%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%9D%A5%E4%B8%8D%E5%8F%8A%E6%8E%A8%E7%90%86%E7%9A%84%E7%BC%BA%E5%8F%A3.md)）
- `unavailable`：一手获取失败：Fast-in-Slow: A Dual-System Foundation Model Unifying Fast Manipulation within Slow Reasoning (ValueError) [线索](https://fast-in-slow.github.io/)（关联：[《VLA 之外真有空位！只做判断的Jev，补上了机器人来不及推理的缺口》](../../blogs/VLA%20%E4%B9%8B%E5%A4%96%E7%9C%9F%E6%9C%89%E7%A9%BA%E4%BD%8D%EF%BC%81%E5%8F%AA%E5%81%9A%E5%88%A4%E6%96%AD%E7%9A%84Jev%EF%BC%8C%E8%A1%A5%E4%B8%8A%E4%BA%86%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%9D%A5%E4%B8%8D%E5%8F%8A%E6%8E%A8%E7%90%86%E7%9A%84%E7%BC%BA%E5%8F%A3.md)）

- [《VLA 之外真有空位！只做判断的Jev，补上了机器人来不及推理的缺口》](../../blogs/VLA%20%E4%B9%8B%E5%A4%96%E7%9C%9F%E6%9C%89%E7%A9%BA%E4%BD%8D%EF%BC%81%E5%8F%AA%E5%81%9A%E5%88%A4%E6%96%AD%E7%9A%84Jev%EF%BC%8C%E8%A1%A5%E4%B8%8A%E4%BA%86%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%9D%A5%E4%B8%8D%E5%8F%8A%E6%8E%A8%E7%90%86%E7%9A%84%E7%BC%BA%E5%8F%A3.md)：已完成对 9 项上游一手开源仓库与学术论文主页的穿透核查（含 RomanSlack/jev-drone、standardagents/jevpilot、FazalAAli/jev-robotics-demo、openroboto-ai/jev-robot-control、rokbenko/quackd、TarunTomar122/jev-askable-arm，以及 FiS-VLA、DualVLN、AR-VLA）。核实了各项实验的调用频率、耗时与成本账本，同时补充披露了上游仓库自带的仿真特权状态、单种子试验（n=1）及无物理真机闭环等实证边界。
