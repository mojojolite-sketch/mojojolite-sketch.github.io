# tonyzhaozh (Tony Z. Zhao)

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 定位与说明：Action Chunking with Transformers 开源实现
- 关联账号与官方入口：
  - GitHub（tonyzhaozh (Tony Z. Zhao)）：[账号主页](https://github.com/tonyzhaozh) · 登记对象 `digest-publisher-df16193942053efbb6848e18` — Action Chunking with Transformers 开源实现

<!-- curated-profile:begin -->
## 背景与核心定位
- 账号归属与核心履历：本条目对应机器人学者及创业者 Tony Z. Zhao 的 GitHub 开源账号（[github.com/tonyzhaozh](https://github.com/tonyzhaozh)）。Zhao 本科毕业于加州大学伯克利分校 EECS（2021 年，曾随 [Sergey Levine](Sergey%20Levine.md) 与 Dan Klein 研究），后于 [Stanford University](../labs/Stanford%20University.md) IRIS Lab 攻读计算机科学博士（导师 [Chelsea Finn](Chelsea%20Finn.md)），并曾任 Google DeepMind 学生研究员及 Tesla Autopilot、Google X Intrinsic 实习生。
- 创业与研发主业：离开博士项目后与 Cheng Chi 联合创立家用机器人公司 Sunday Robotics 并担任 CEO，研发轮式家务机器人 Memo 及穿戴式 Skill Capture Glove 数采体系；在学术界作为核心创造者提出低成本双臂遥操作系统 ALOHA / Mobile ALOHA 与动作分块算法 ACT（[arXiv:2304.13705](https://arxiv.org/abs/2304.13705)），成为当代模仿学习与 Action Chunking 基础范式之一。
<!-- curated-profile:end -->

## 1. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [Robot Policies 八篇里程碑论文谱系拆解：从 DAgger/ACT 模仿学习到 RT-2/FAST/OpenVLA-OFT/MolmoAct](../../blogs/Robot%20Policies%EF%BC%9A%E4%BB%8E%20Imitation%20Learning%20%E5%88%B0%20Token%20VLA.md)

2026-11-24 · 来源：human five（Physical AI 课程实录整理 · 穿透 ACT / DAgger / RT-2 / FAST / OpenVLA-OFT / MolmoAct 八篇原论文） · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Robot%20Policies%EF%BC%9A%E4%BB%8E%20Imitation%20Learning%20%E5%88%B0%20Token%20VLA.md) · [微信原件](../../../../raw/67f2fa935195a16e5c94011ab4725501f78d42d6438377a308a1e67019492a70) · 固定版本 `digest-material-67f2fa935195a16e5c94011ab4725501f78d42d6438377a308a1e67019492a70@1`

> 今天我想介绍一下 Physical AI，主要讨论如何将你们已经学过的 Vision-Language Model（VLM）、Reinforcement Learning（RL）等技术与机器人结合起来，以及这些技术究竟是如何控制机器人的。

> Policy 输出目标 Action 的频率，通常远低于底层 Controller 实际运行的频率。

关联一手材料：

- Learning Fine-Grained Bimanual Manipulation with Low-Cost Hardware (ACT)（Stanford University）· [原站](https://arxiv.org/abs/2304.13705) · [本地原件](../../../../raw/9b4e085b591222103d922dfb190ed44500c740b7f7801a422394aea47dcedac8) · 版本 `digest-material-9b4e085b591222103d922dfb190ed44500c740b7f7801a422394aea47dcedac8@1`
  > Abstract:Fine manipulation tasks, such as threading cable ties or slotting a battery, are notoriously difficult for robots because they require precision, careful coordination of contact forces, and closed-loop visual feedback. — 原文提取


## 2. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：原课程授课讲师、所属高校课程编号及英文原版 PPT / 课堂录音 URL 未在微信转载稿（human five）中披露，公网检索亦未定位到可直采的原始课程页面；文中提到的 GPT-5 / GPT-5.4 多机器人协作演示与 PPT 中 Gemini Robotics 2 作为 Planner 的案例缺完整课程视频与实验配置日志。（关联：[《Robot Policies 八篇里程碑论文谱系拆解：从 DAgger/ACT 模仿学习到 RT-2/FAST/OpenVLA-OFT/MolmoAct》](../../blogs/Robot%20Policies%EF%BC%9A%E4%BB%8E%20Imitation%20Learning%20%E5%88%B0%20Token%20VLA.md)）
- `not_disclosed`：微信正文多处以定性示例替代原始论文量化基准（如未披露 ACT 实际动作块长 K=100、OpenVLA-OFT 在 LIBERO 76.5% 至 97.1% 与 26 倍吞吐提升、FAST 5 倍训练加速与 10k 小时扩展曲线），且原稿因 HTML 转写丢失全部行内 LaTeX 公式。（关联：[《Robot Policies 八篇里程碑论文谱系拆解：从 DAgger/ACT 模仿学习到 RT-2/FAST/OpenVLA-OFT/MolmoAct》](../../blogs/Robot%20Policies%EF%BC%9A%E4%BB%8E%20Imitation%20Learning%20%E5%88%B0%20Token%20VLA.md)）

- [《Robot Policies 八篇里程碑论文谱系拆解：从 DAgger/ACT 模仿学习到 RT-2/FAST/OpenVLA-OFT/MolmoAct》](../../blogs/Robot%20Policies%EF%BC%9A%E4%BB%8E%20Imitation%20Learning%20%E5%88%B0%20Token%20VLA.md)：触发线索为微信公众号 human five 于 2026-11-24 发布的《Robot Policies：从 Imitation Learning 到 Token VLA》（未披露原英文课程编号、讲师及原始 PPT/录音链接，且因微信 HTML 转写丢失行内 LaTeX 数学符号）。本工作台穿透核查并归档讲授脉络中 8 篇一手核心论文（ACT arXiv:2304.13705、DAgger arXiv:1011.0686、HG-DAgger arXiv:1810.02890、AMP arXiv:2104.02180、RT-2 arXiv:2307.15818、FAST arXiv:2501.09747、OpenVLA-OFT arXiv:2502.19645、MolmoAct arXiv:2508.07917），为各发布机构与代码仓补齐主页级 publisher\_accounts，补全缺失数学公式并联动站内 VLA 简史、RT-H、π0.5、MDP 五步闭环与 VLA 内部物理表征等已有导读；未公开的原始课堂录音/PPT 及定性省略的超参实验表保留规范缺口。
