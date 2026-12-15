# Weichen Fan

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 定位与说明：Weichen Fan，MMLab@NTU 在读博士生（导师 Ziwei Liu）
- 关联账号与官方入口：
  - github（Weichen Fan）：[账号主页](https://github.com/WeichenFan) · 登记对象 `digest-publisher-e6b7aadb3012b1a662297528`
  - personal\_site（Weichen Fan）：[机构／作者主页](https://weichenfan.github.io/Weichen/) · 登记对象 `digest-publisher-1391c5ddde818da3a576191b` — Weichen Fan，MMLab@NTU 在读博士生（导师 Ziwei Liu）

<!-- curated-profile:begin -->
南洋理工大学（NTU）计算机与数据科学学院 MMLab@NTU（S-Lab）二年级博士生，师从刘子纬（Ziwei Liu）教授；本科毕业于电子科技大学（UESTC），硕士毕业于新加坡国立大学（NUS）。主要研究方向涵盖视频生成、扩散模型与具身智能控制，主导提出了面向机器人可执行前验证的形式化策略框架 LEAP（arXiv:2611.36564），并作为共同一作参与了端到端视觉语言动作模型 NEO-VLA（From Pixels to Actions, arXiv 2026）的研发。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [MMLab@NTU（S-Lab）](../labs/MMLab%40NTU%EF%BC%88S-Lab%EF%BC%89.md) · 任职 / 隶属 · PhD Student（rule_verified/verified）


## 2. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [LEAP（Lean-as-Policy）：南洋理工 S-Lab 用 Lean 4 可行动作集与区间认证实现执行前可验证机器人控制](../../blogs/Lean%20as%20Policy%EF%BC%9A%E9%9D%A2%E5%90%91%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6%E7%9A%84%E6%89%A7%E8%A1%8C%E5%89%8D%E5%8F%AF%E9%AA%8C%E8%AF%81%E7%AD%96%E7%95%A5%EF%BD%9C%E9%AA%8C%E5%AE%8C%E9%BB%8E%E6%9B%BC%E7%8C%9C%E6%83%B3%EF%BC%8CLean%E5%88%87%E5%85%A5%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD.md)

2026-11-30 · 来源：MMLab@NTU（S-Lab） · arXiv:2611.36564 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Lean%20as%20Policy%EF%BC%9A%E9%9D%A2%E5%90%91%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6%E7%9A%84%E6%89%A7%E8%A1%8C%E5%89%8D%E5%8F%AF%E9%AA%8C%E8%AF%81%E7%AD%96%E7%95%A5%EF%BD%9C%E9%AA%8C%E5%AE%8C%E9%BB%8E%E6%9B%BC%E7%8C%9C%E6%83%B3%EF%BC%8CLean%E5%88%87%E5%85%A5%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD.md) · [微信原件](../../../../raw/6a9f0c986eb4634c9275f45627b93ea2a6366872335b78b564f7823f8b7af658) · 固定版本 `digest-material-6a9f0c986eb4634c9275f45627b93ea2a6366872335b78b564f7823f8b7af658@1`

> 南洋理工大学 S-Lab 团队提出 LEAP（Lean as Policy）\[1\]，把机器人控制的顺序反了过来，让机器人“先想清楚所有能做的，再动手”。

> 现有的 VLA 模型、Code-as-Policies 和人类遥操作都只先给出一条具体动作，执行了才知道行不行；LEAP 则先用形式化语言 Lean 4 写出任务允许的全部动作集合，再从中选出一条，在机械臂运动前完成验证。

关联一手材料：

- LEAP: Lean as Policy for Verifiable Robot Control (arXiv:2611.36564v1)（MMLab@NTU（S-Lab））· [原站](https://arxiv.org/abs/2611.36564) · [本地原件](../../../../raw/38a14e253abc4495fdf4001d0e8de25178934d0c099e50bc7aa2f03f662b20af) · 版本 `digest-material-38a14e253abc4495fdf4001d0e8de25178934d0c099e50bc7aa2f03f662b20af@1`
  > 1LEAP defines all valid actions, picks one, and verifies it before execution. (a) VLA models, Code-as-Policies (CaP) and human teleoperators each output a single trajectory q ( t ) , whose validity is found only by running it. — 原文提取
- WeichenFan/LEAP: Official Repository of LEAP（Weichen Fan / MMLab@NTU（S-Lab））· [原站](https://github.com/WeichenFan/LEAP) · [本地原件](../../../../raw/4083c3df84302d191e086c54b2505fa87e1e08f1822c792d2a6f92ee87c879b5) · 版本 `digest-material-4083c3df84302d191e086c54b2505fa87e1e08f1822c792d2a6f92ee87c879b5@1`
  > LEAP defines all valid actions, picks one, and verifies it before the robot moves. Vision-language-action models, code-as-policy agents and human teleoperators each produce a single trajectory, and whether it was right is found only by running it. — 原文提取


## 3. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：GitHub 官方仓库 WeichenFan/LEAP 当前（2026-11-30）仅包含 README 与 docs/assets，核心 Lean 4 物理定律库 LeapLib、LeapRuntime、区间求解器与 LEAP-Harness 框架源码尚标注为 Code coming soon，暂无法离线复现或审计全部 26 条执行定律与 112 条定理细节。 [线索](https://github.com/WeichenFan/LEAP)（关联：[《LEAP（Lean-as-Policy）：南洋理工 S-Lab 用 Lean 4 可行动作集与区间认证实现执行前可验证机器人控制》](../../blogs/Lean%20as%20Policy%EF%BC%9A%E9%9D%A2%E5%90%91%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6%E7%9A%84%E6%89%A7%E8%A1%8C%E5%89%8D%E5%8F%AF%E9%AA%8C%E8%AF%81%E7%AD%96%E7%95%A5%EF%BD%9C%E9%AA%8C%E5%AE%8C%E9%BB%8E%E6%9B%BC%E7%8C%9C%E6%83%B3%EF%BC%8CLean%E5%88%87%E5%85%A5%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD.md)）
- `not_disclosed`：论文 5.1 节空杯与装水玻璃杯对照明确标注为定性示意而非端到端认证执行（空杯抓法由操作者设定，满杯 6 cm 抬升与 3 cm Lean 检查后的夹爪开合度未经完整认证）；5.2 节 TianJi Marvin 双臂人形演示亦仅作定性展示，未披露成功率与试验次数。 [线索](https://arxiv.org/abs/2611.36564)（关联：[《LEAP（Lean-as-Policy）：南洋理工 S-Lab 用 Lean 4 可行动作集与区间认证实现执行前可验证机器人控制》](../../blogs/Lean%20as%20Policy%EF%BC%9A%E9%9D%A2%E5%90%91%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6%E7%9A%84%E6%89%A7%E8%A1%8C%E5%89%8D%E5%8F%AF%E9%AA%8C%E8%AF%81%E7%AD%96%E7%95%A5%EF%BD%9C%E9%AA%8C%E5%AE%8C%E9%BB%8E%E6%9B%BC%E7%8C%9C%E6%83%B3%EF%BC%8CLean%E5%88%87%E5%85%A5%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD.md)）
- `not_disclosed`：RoboDojo-Sim（73.8%）仅采用单一随机种子每任务 10 回合（共 420 回合）评测，而基线 COAP 为三随机种子均值；论文未系统披露三个公开仿真基准上的单回合平均求解墙钟耗时、LLM Formalizer Token 消耗与失败重规划次数分布。 [线索](https://arxiv.org/abs/2611.36564)（关联：[《LEAP（Lean-as-Policy）：南洋理工 S-Lab 用 Lean 4 可行动作集与区间认证实现执行前可验证机器人控制》](../../blogs/Lean%20as%20Policy%EF%BC%9A%E9%9D%A2%E5%90%91%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6%E7%9A%84%E6%89%A7%E8%A1%8C%E5%89%8D%E5%8F%AF%E9%AA%8C%E8%AF%81%E7%AD%96%E7%95%A5%EF%BD%9C%E9%AA%8C%E5%AE%8C%E9%BB%8E%E6%9B%BC%E7%8C%9C%E6%83%B3%EF%BC%8CLean%E5%88%87%E5%85%A5%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD.md)）

- [《LEAP（Lean-as-Policy）：南洋理工 S-Lab 用 Lean 4 可行动作集与区间认证实现执行前可验证机器人控制》](../../blogs/Lean%20as%20Policy%EF%BC%9A%E9%9D%A2%E5%90%91%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6%E7%9A%84%E6%89%A7%E8%A1%8C%E5%89%8D%E5%8F%AF%E9%AA%8C%E8%AF%81%E7%AD%96%E7%95%A5%EF%BD%9C%E9%AA%8C%E5%AE%8C%E9%BB%8E%E6%9B%BC%E7%8C%9C%E6%83%B3%EF%BC%8CLean%E5%88%87%E5%85%A5%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD.md)：已由触发线索 SourceMind 公众号编译稿穿透至一手 arXiv 论文（2611.36564v1，2026-11-26 提交）、官方项目页 lean-as-policy.github.io 及 GitHub 仓库 WeichenFan/LEAP；核实核心源码目前处于 Code coming soon 尚未开源状态，并记录各评测集协议差异与定性演示边界。
