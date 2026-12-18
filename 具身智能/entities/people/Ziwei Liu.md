# Ziwei Liu

[返回主体档案库](../README.md) · [返回赛道总览](../../赛道总览.md) · [单篇导读索引](../../blogs/README.md)

- 主体类别：👤 个人与学者 (People)
- 定位与说明：Ropedia Xperience 2 指导作者（Advisor），主导 Holi-World 与 SpatialBench 空间智能研究脉络 Ziwei Liu（刘子纬），NTU Associate Professor (Provost's Chair in AI)
- 关联账号与官方入口：
  - arXiv（Ziwei Liu）：[作者索引](https://arxiv.org/search/?query=Ziwei+Liu&searchtype=author) · 登记对象 `digest-publisher-0f6a98e2c53d051c808d8a68` — Ropedia Xperience 2 指导作者（Advisor），主导 Holi-World 与 SpatialBench 空间智能研究脉络
  - personal\_site（Ziwei Liu）：[机构／作者主页](https://liuziwei7.github.io/) · 登记对象 `digest-publisher-49719b0b553c710bfc137a5b` — Ziwei Liu（刘子纬），NTU Associate Professor (Provost's Chair in AI)

<!-- curated-profile:begin -->
南洋理工大学（NTU）计算机与数据科学学院副教授（Provost's Chair in AI）、MMLab@NTU（S-Lab）核心负责人。香港中文大学多媒体实验室博士毕业（师从汤晓鸥、王晓刚），曾任 CUHK 研究员（合作林达华）及 UC Berkeley 博士后（合作 Stella Yu）。研究覆盖三维视觉生成、长尾学习、多模态与具身智能，同时担任 Ropedia 学术顾问，并在 S-Lab 团队近期牵头了 COAP（arXiv:2610.12369）与 LEAP（arXiv:2611.36564）等具身智能体代码/形式化策略研究。
<!-- curated-profile:end -->

## 1. 关联实体网络（Verified Entity Ontology）

- → [Ropedia](../labs/Ropedia.md) · 任职 / 隶属 · Advisor（rule_verified/verified）
- → [MMLab@NTU（S-Lab）](../labs/MMLab%40NTU%EF%BC%88S-Lab%EF%BC%89.md) · 任职 / 隶属 · Associate Professor / Principal Investigator（rule_verified/verified）


## 2. 阅读笔记与原文 Highlight（Reading Highlights & Marginalia）

### 🖍️ 摘录与批注：《Ropedia Xperience 2 与 Maxinsights 路线对账…》（1 条）

关联文章：[《Ropedia Xperience 2 与 Maxinsights 路线对账（arXiv:2611.17060）：闭环仿真资产 vs 百万小时动态数采产线》](../../blogs/Ropedia%20Xperience%202_%20A%20Gold%20Standard%20for%20Scaling%20Physical%20AI%20Environments%20and%20Behaviors.md)

- 这篇感觉很吊，可以和Maxinsight的工程文做个对比，看看双方的路线定义和取舍

> 导读要点：观点：对照 Ropedia Xperience 2 与 Maxinsights 两条具身数据基建路线可见，手持 LiDAR 事后配准路线以 5 cm 阈值换取高保真静态 3DGS 场景资产，而 Maxinsights 凭借单趟硬同步穿戴、MaxSLAM（4.24 mm 误差）与 4 阶段自动质检把产能推向 45 万小时/月。


## 3. 收录文章与一手材料（Ingested Articles & Primary Sources）

### [LEAP（Lean-as-Policy）：南洋理工 S-Lab 用 Lean 4 可行动作集与区间认证实现执行前可验证机器人控制](../../blogs/Lean%20as%20Policy%EF%BC%9A%E9%9D%A2%E5%90%91%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6%E7%9A%84%E6%89%A7%E8%A1%8C%E5%89%8D%E5%8F%AF%E9%AA%8C%E8%AF%81%E7%AD%96%E7%95%A5%EF%BD%9C%E9%AA%8C%E5%AE%8C%E9%BB%8E%E6%9B%BC%E7%8C%9C%E6%83%B3%EF%BC%8CLean%E5%88%87%E5%85%A5%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD.md)

2026-11-30 · 来源：MMLab@NTU（S-Lab） · arXiv:2611.36564 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Lean%20as%20Policy%EF%BC%9A%E9%9D%A2%E5%90%91%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6%E7%9A%84%E6%89%A7%E8%A1%8C%E5%89%8D%E5%8F%AF%E9%AA%8C%E8%AF%81%E7%AD%96%E7%95%A5%EF%BD%9C%E9%AA%8C%E5%AE%8C%E9%BB%8E%E6%9B%BC%E7%8C%9C%E6%83%B3%EF%BC%8CLean%E5%88%87%E5%85%A5%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD.md) · [微信原件](../../../../raw/6a9f0c986eb4634c9275f45627b93ea2a6366872335b78b564f7823f8b7af658) · 固定版本 `digest-material-6a9f0c986eb4634c9275f45627b93ea2a6366872335b78b564f7823f8b7af658@1`

> 南洋理工大学 S-Lab 团队提出 LEAP（Lean as Policy）\[1\]，把机器人控制的顺序反了过来，让机器人“先想清楚所有能做的，再动手”。

> 现有的 VLA 模型、Code-as-Policies 和人类遥操作都只先给出一条具体动作，执行了才知道行不行；LEAP 则先用形式化语言 Lean 4 写出任务允许的全部动作集合，再从中选出一条，在机械臂运动前完成验证。

关联一手材料：

- LEAP: Lean as Policy for Verifiable Robot Control (arXiv:2611.36564v1)（MMLab@NTU（S-Lab））· [原站](https://arxiv.org/abs/2611.36564) · [本地原件](../../../../raw/38a14e253abc4495fdf4001d0e8de25178934d0c099e50bc7aa2f03f662b20af) · 版本 `digest-material-38a14e253abc4495fdf4001d0e8de25178934d0c099e50bc7aa2f03f662b20af@1`
  > 1LEAP defines all valid actions, picks one, and verifies it before execution. (a) VLA models, Code-as-Policies (CaP) and human teleoperators each output a single trajectory q ( t ) , whose validity is found only by running it. — 原文提取

### [Ropedia Xperience 2 拆解（arXiv:2611.17060）：KOSMO + HOMIE 两阶段米制配准与 3D 紧致检测短板](../../blogs/Ropedia%20Xperience%202%E5%8F%91%E5%B8%83%EF%BC%9A%E4%B8%8B%E4%B8%80%E4%BB%A3%E5%85%B7%E8%BA%AB%E6%95%B0%E6%8D%AE%E9%87%91%E6%A0%87%E5%87%86.md)

2026-11-13 · 来源：Ropedia Official Release · GitHub & HuggingFace (arXiv:2611.17060) · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Ropedia%20Xperience%202%E5%8F%91%E5%B8%83%EF%BC%9A%E4%B8%8B%E4%B8%80%E4%BB%A3%E5%85%B7%E8%BA%AB%E6%95%B0%E6%8D%AE%E9%87%91%E6%A0%87%E5%87%86.md) · [微信原件](../../../../raw/4868b8ab971fb4a3f92a278744162fbb8054fb9fa2632882c21e7399d72fd0e4) · 固定版本 `digest-material-4868b8ab971fb4a3f92a278744162fbb8054fb9fa2632882c21e7399d72fd0e4@1`

> 当前发布的1,589个场景覆盖12类真实空间，其中住宅内部场景有1,389个，占87.4%；卧室和客厅合计976个，占61.4%。整体采集共覆盖596处地点，其中443处为整户住宅（地点数量采用整体采集统计，与本次发布的场景数量分别计算）。

> 表现最好的模型Boxer，AP@0.25为24.69%，AP@0.5为6.09%。真实环境中的精确定位仍然困难，也凸显了更多开放真实场景数据的需求：让训练与评测覆盖更广泛的布局、遮挡和物体差异，并为模型提供可靠的三维标注。

关联一手材料：

- Ropedia Xperience 2: A Gold Standard for Scaling Physical AI Environments and Behaviors（Ropedia Research Team）· [原站](https://arxiv.org/abs/2611.17060) · [本地原件](../../../../raw/504378c6e2ed064fddeeac5b30f3574a8affa418723dcb5dc581ac8104cf7ff0) · 版本 `digest-material-504378c6e2ed064fddeeac5b30f3574a8affa418723dcb5dc581ac8104cf7ff0@2`
  > Large foundation models such as GPT-6 Astra and Claude Fable 5.1 have recently been shown to control robots directly from visual observations. They nevertheless remain brittle on long-horizon, contact-rich tasks in real-world environments. Further progress depends on two complementary resources: demonstrations of human behavior that supervise how tasks are performed, and interactive environments in which policies can be rolled out, evaluated, and improved in closed loop. — 原文提取

### [Ropedia Xperience 2 与 Maxinsights 路线对账（arXiv:2611.17060）：闭环仿真资产 vs 百万小时动态数采产线](../../blogs/Ropedia%20Xperience%202_%20A%20Gold%20Standard%20for%20Scaling%20Physical%20AI%20Environments%20and%20Behaviors.md)

2026-11-12 · 来源：arXiv:2611.17060 · Ropedia Xperience 2 · 状态：有来源缺口

[单篇导读（blogs/）](../../blogs/Ropedia%20Xperience%202_%20A%20Gold%20Standard%20for%20Scaling%20Physical%20AI%20Environments%20and%20Behaviors.md) · [微信原件](../../../../raw/504378c6e2ed064fddeeac5b30f3574a8affa418723dcb5dc581ac8104cf7ff0) · 固定版本 `digest-material-504378c6e2ed064fddeeac5b30f3574a8affa418723dcb5dc581ac8104cf7ff0@1`

> Large foundation models such as GPT-6 Astra and Claude Fable 5.1 have recently been shown to control robots directly from visual observations. They nevertheless remain brittle on long-horizon, contact-rich tasks in real-world environments. Further progress depends on two complementary resources: demonstrations of human behavior that supervise how tasks are performed, and interactive environments in which policies can be rolled out, evaluated, and improved in closed loop.

> Ropedia Xperience 2 is collected with a two-stage protocol that requires a single operator and no robot or motion-capture infrastructure on site. Each scene is first scanned once with a handheld 3D scanner, and its assigned tasks are then recorded with the HOMIE head-mounted recorder, so that one scan provides the spatial context for multiple recordings.

关联一手材料：

- Ropedia Xperience 2: A Gold Standard for Scaling Physical AI Environments and Behaviors（Ropedia Research Team）· [原站](https://arxiv.org/abs/2611.17060) · [本地原件](../../../../raw/504378c6e2ed064fddeeac5b30f3574a8affa418723dcb5dc581ac8104cf7ff0) · 版本 `digest-material-504378c6e2ed064fddeeac5b30f3574a8affa418723dcb5dc581ac8104cf7ff0@2`
  > Large foundation models such as GPT-6 Astra and Claude Fable 5.1 have recently been shown to control robots directly from visual observations. They nevertheless remain brittle on long-horizon, contact-rich tasks in real-world environments. Further progress depends on two complementary resources: demonstrations of human behavior that supervise how tasks are performed, and interactive environments in which policies can be rolled out, evaluated, and improved in closed loop. — 原文提取


## 4. 研究问题与待核查争议（Questions & Open Debates）

### 🔍 待核查缺口与证据边界（Open Gaps）

- `unavailable`：GitHub 官方仓库 WeichenFan/LEAP 当前（2026-11-30）仅包含 README 与 docs/assets，核心 Lean 4 物理定律库 LeapLib、LeapRuntime、区间求解器与 LEAP-Harness 框架源码尚标注为 Code coming soon，暂无法离线复现或审计全部 26 条执行定律与 112 条定理细节。 [线索](https://github.com/WeichenFan/LEAP)（关联：[《LEAP（Lean-as-Policy）：南洋理工 S-Lab 用 Lean 4 可行动作集与区间认证实现执行前可验证机器人控制》](../../blogs/Lean%20as%20Policy%EF%BC%9A%E9%9D%A2%E5%90%91%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6%E7%9A%84%E6%89%A7%E8%A1%8C%E5%89%8D%E5%8F%AF%E9%AA%8C%E8%AF%81%E7%AD%96%E7%95%A5%EF%BD%9C%E9%AA%8C%E5%AE%8C%E9%BB%8E%E6%9B%BC%E7%8C%9C%E6%83%B3%EF%BC%8CLean%E5%88%87%E5%85%A5%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD.md)）
- `not_disclosed`：论文 5.1 节空杯与装水玻璃杯对照明确标注为定性示意而非端到端认证执行（空杯抓法由操作者设定，满杯 6 cm 抬升与 3 cm Lean 检查后的夹爪开合度未经完整认证）；5.2 节 TianJi Marvin 双臂人形演示亦仅作定性展示，未披露成功率与试验次数。 [线索](https://arxiv.org/abs/2611.36564)（关联：[《LEAP（Lean-as-Policy）：南洋理工 S-Lab 用 Lean 4 可行动作集与区间认证实现执行前可验证机器人控制》](../../blogs/Lean%20as%20Policy%EF%BC%9A%E9%9D%A2%E5%90%91%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6%E7%9A%84%E6%89%A7%E8%A1%8C%E5%89%8D%E5%8F%AF%E9%AA%8C%E8%AF%81%E7%AD%96%E7%95%A5%EF%BD%9C%E9%AA%8C%E5%AE%8C%E9%BB%8E%E6%9B%BC%E7%8C%9C%E6%83%B3%EF%BC%8CLean%E5%88%87%E5%85%A5%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD.md)）
- `not_disclosed`：RoboDojo-Sim（73.8%）仅采用单一随机种子每任务 10 回合（共 420 回合）评测，而基线 COAP 为三随机种子均值；论文未系统披露三个公开仿真基准上的单回合平均求解墙钟耗时、LLM Formalizer Token 消耗与失败重规划次数分布。 [线索](https://arxiv.org/abs/2611.36564)（关联：[《LEAP（Lean-as-Policy）：南洋理工 S-Lab 用 Lean 4 可行动作集与区间认证实现执行前可验证机器人控制》](../../blogs/Lean%20as%20Policy%EF%BC%9A%E9%9D%A2%E5%90%91%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6%E7%9A%84%E6%89%A7%E8%A1%8C%E5%89%8D%E5%8F%AF%E9%AA%8C%E8%AF%81%E7%AD%96%E7%95%A5%EF%BD%9C%E9%AA%8C%E5%AE%8C%E9%BB%8E%E6%9B%BC%E7%8C%9C%E6%83%B3%EF%BC%8CLean%E5%88%87%E5%85%A5%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD.md)）
- `not_disclosed`：Hugging Face 首期（Batch 1）仅上线 126 / 1,589 场景（约 1.07 TB）且扫描与录制文件坐标系尚未预合并，余下约 1,463 个场景上线排期、商业授权报价及基于 Xperience 2 训练真机策略的成功率增益消融均未公开。 [线索](https://huggingface.co/datasets/ropedia-ai/Ropedia-Xperience-2)（关联：[《Ropedia Xperience 2 拆解（arXiv:2611.17060）：KOSMO + HOMIE 两阶段米制配准与 3D 紧致检测短板》](../../blogs/Ropedia%20Xperience%202%E5%8F%91%E5%B8%83%EF%BC%9A%E4%B8%8B%E4%B8%80%E4%BB%A3%E5%85%B7%E8%BA%AB%E6%95%B0%E6%8D%AE%E9%87%91%E6%A0%87%E5%87%86.md)）
- `conflict`：中文官微稿件将 500 题空间推理榜首 74.2% 写作 Gemini 3.8 Flash，与英文研究主页 ropedia.com/xperience/2-research/ 明确标注的 Gemini-2.5-Pro 存在型号不一致；且已有同题英文主稿（504378c6）在库，需避免重复建档。 [线索](https://ropedia.com/xperience/2-research/)（关联：[《Ropedia Xperience 2 拆解（arXiv:2611.17060）：KOSMO + HOMIE 两阶段米制配准与 3D 紧致检测短板》](../../blogs/Ropedia%20Xperience%202%E5%8F%91%E5%B8%83%EF%BC%9A%E4%B8%8B%E4%B8%80%E4%BB%A3%E5%85%B7%E8%BA%AB%E6%95%B0%E6%8D%AE%E9%87%91%E6%A0%87%E5%87%86.md)）
- `unavailable`：论文披露的项目主页（ropedia.com/xperience/2-research/）、GitHub 代码库（github.com/Ropedia/Ropedia-Xperience-2.git）与 Hugging Face 数据集（huggingface.co/datasets/ropedia-ai/Ropedia-Xperience-2）本次仅完成 arXiv 论文全文提取，未单独拉取项目页动态视频及数据集原始压缩包验证。 [线索](https://ropedia.com/xperience/2-research/)（关联：[《Ropedia Xperience 2 与 Maxinsights 路线对账（arXiv:2611.17060）：闭环仿真资产 vs 百万小时动态数采产线》](../../blogs/Ropedia%20Xperience%202_%20A%20Gold%20Standard%20for%20Scaling%20Physical%20AI%20Environments%20and%20Behaviors.md)）
- `not_disclosed`：论文未公开 Ropedia HOMIE Gen2 头戴四目系统与 HESAI KOSMO 手持扫描仪的硬件 BOM 成本、单场景平均扫描与清场耗时（分钟）、单小时可用训练数据总成本（\$/hour），亦未报告 4,230 条 HOMIE 录制经 Scan–HOMIE Registration 后的总体 PASS/WEAK/FAIL 通过率分布。 [线索](https://arxiv.org/abs/2611.17060)（关联：[《Ropedia Xperience 2 与 Maxinsights 路线对账（arXiv:2611.17060）：闭环仿真资产 vs 百万小时动态数采产线》](../../blogs/Ropedia%20Xperience%202_%20A%20Gold%20Standard%20for%20Scaling%20Physical%20AI%20Environments%20and%20Behaviors.md)）
- `not_disclosed`：论文 Section 5.2 展示了 Real-to-Sim、Human-Robot Retargeting、Virtual Teleoperation 与 Long-Horizon Trajectory Generation 的单场景闭环可行性，但尚未给出基于该批合成/重定向轨迹训练 VLA 或 WAM 策略在真实物理机器人上的成功率消融对比。 [线索](https://arxiv.org/abs/2611.17060)（关联：[《Ropedia Xperience 2 与 Maxinsights 路线对账（arXiv:2611.17060）：闭环仿真资产 vs 百万小时动态数采产线》](../../blogs/Ropedia%20Xperience%202_%20A%20Gold%20Standard%20for%20Scaling%20Physical%20AI%20Environments%20and%20Behaviors.md)）

- [《LEAP（Lean-as-Policy）：南洋理工 S-Lab 用 Lean 4 可行动作集与区间认证实现执行前可验证机器人控制》](../../blogs/Lean%20as%20Policy%EF%BC%9A%E9%9D%A2%E5%90%91%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8E%A7%E5%88%B6%E7%9A%84%E6%89%A7%E8%A1%8C%E5%89%8D%E5%8F%AF%E9%AA%8C%E8%AF%81%E7%AD%96%E7%95%A5%EF%BD%9C%E9%AA%8C%E5%AE%8C%E9%BB%8E%E6%9B%BC%E7%8C%9C%E6%83%B3%EF%BC%8CLean%E5%88%87%E5%85%A5%E5%85%B7%E8%BA%AB%E6%99%BA%E8%83%BD.md)：已由触发线索 SourceMind 公众号编译稿穿透至一手 arXiv 论文（2611.36564v1，2026-11-26 提交）、官方项目页 lean-as-policy.github.io 及 GitHub 仓库 WeichenFan/LEAP；核实核心源码目前处于 Code coming soon 尚未开源状态，并记录各评测集协议差异与定性演示边界。
- [《Ropedia Xperience 2 拆解（arXiv:2611.17060）：KOSMO + HOMIE 两阶段米制配准与 3D 紧致检测短板》](../../blogs/Ropedia%20Xperience%202%E5%8F%91%E5%B8%83%EF%BC%9A%E4%B8%8B%E4%B8%80%E4%BB%A3%E5%85%B7%E8%BA%AB%E6%95%B0%E6%8D%AE%E9%87%91%E6%A0%87%E5%87%86.md)：已穿透并实际抓回此前 arXiv 单篇入库时缺失的三大官方一手入口：ropedia.com/xperience/2-research/ 交互研究页、github.com/Ropedia/Ropedia-Xperience-2（Apache-2.0 配准 CLI）与 huggingface.co/datasets/ropedia-ai/Ropedia-Xperience-2（Batch 1 仅上线 126 场景 / 1.07 TB、CC BY-NC 4.0 协议且扫描与录制坐标系尚未在文件层合并），同时交叉核验 arXiv:2611.17060 与库内 Maxinsights / 2027 具身数据调研，暴露中文官微把 Gemini-2.5-Pro 改写为 Gemini 3.8 Flash 等口径偏差。
- [《Ropedia Xperience 2 与 Maxinsights 路线对账（arXiv:2611.17060）：闭环仿真资产 vs 百万小时动态数采产线》](../../blogs/Ropedia%20Xperience%202_%20A%20Gold%20Standard%20for%20Scaling%20Physical%20AI%20Environments%20and%20Behaviors.md)：归属与范围：已拉取 arXiv:2611.17060（2026-11-12 提交）HTML 全文与摘要元信息并入库本地原件，完整还原双设备硬件规格、50 µs 同步与 Umeyama 场景配准流水线、1,589 个释放扫描质量分布、三大空间基准（SpatialBench 几何/3D 目标检测/MMSI-Bench 空间推理）与四条机器人复用链路（Real-to-Sim、Human-Robot Retargeting、Virtual Teleoperation、Long-Horizon Trajectory Generation），并与本库已归档 Maxinsights 工程文献（Beyond 1M Hours 与 MaxSLAM）完成第一性原理路线对照。
